<script setup lang="ts">
/**
 * dialoog · "Schalen vanuit de knop" (catalogue standard). A modal window on a native `<dialog>`: the browser gives
 * the focus trap, the inert page and the return of focus. The window grows out of the control that opened it and
 * shrinks back into it (openerOrigin); without an identifiable opener it scales about its own centre. Without motion
 * window and veil only fade.
 *
 * Ported from Nutricompare resources/js/Components/Modal.vue (5c8c8e0b) without Tailwind, without `trans()` and with
 * Dutch prop names. Changes against the source:
 *  - the native `<dialog>` is closed when the leave transition has ended (`@after-leave`), not after a fixed 200 ms
 *    timer, so it follows the token durations a host sets;
 *  - Escape is handled through the dialog's own `cancel` event, not a document-wide keydown listener, so only the
 *    top-most dialog reacts; a dialog that may not be closed keeps itself open;
 *  - the scroll lock restores the value the page had, not an empty string;
 *  - the opener watcher is released when the dialog unmounts.
 * `gesloten` fires once the `<dialog>` has really closed. Until then the page behind it is inert; a caller whose
 * opener no longer exists moves focus on `gesloten`, not on `sluit`.
 */
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { openerCentre, scaleFromOpener, watchOpeners } from '../immersief/openerOrigin';
import { waarschuw } from '../ontwikkeling';
import { useTeksten } from '../teksten';

const props = withDefaults(
    defineProps<{
        open?: boolean;
        /** False for a dialog the reader has to answer: no close button, Escape and the veil do nothing. */
        sluitbaar?: boolean;
        /** Id of the element (usually the dialog's heading) that names it. Wins over `ariaLabel`. */
        ariaLabelledby?: string;
        /** Literal accessible name, for a dialog with no visible heading. */
        ariaLabel?: string;
        /** `alertdialog` for a question the reader must answer before anything else (a destructive confirmation). */
        rol?: 'dialog' | 'alertdialog';
        /**
         * The control this dialog opens from, for the origin of its scale. Leave it out and the control the reader
         * just pressed is used; pass `null` for a dialog nothing on screen opened (shown on load, by a timer).
         */
        opener?: HTMLElement | null;
        /** Largest width of the window, a CSS length. Default 42rem (the stylesheet's). */
        breedte?: string;
        /** Accessible name of the close button; the provided or default text when left out. */
        sluitLabel?: string;
    }>(),
    {
        open: false,
        sluitbaar: true,
        ariaLabelledby: undefined,
        ariaLabel: undefined,
        rol: 'dialog',
        opener: undefined,
        breedte: undefined,
        sluitLabel: undefined,
    },
);

const emit = defineEmits<{ sluit: []; gesloten: [] }>();

defineSlots<{ default?: () => unknown }>();

const teksten = useTeksten();

/**
 * `aria-labelledby` wins when both are supplied and `aria-label` is then left out: with both, `aria-label` silently
 * overrides the visible heading (WCAG 4.1.2).
 */
const label = computed(() => (props.ariaLabelledby !== undefined ? undefined : props.ariaLabel));

const dialoog = ref<HTMLDialogElement | null>(null);
const venster = ref<HTMLElement | null>(null);
/** The window is shown (drives the transitions). */
const toon = ref(props.open);
/** The content is rendered: from opening until the dialog has really closed. */
const inhoud = ref(props.open);
let vorigeOverflow: string | null = null;
let stopOpeners: (() => void) | null = null;

/** A nameless dialog is announced only as "dialog". A name is not invented here: the caller is told in development. */
function waarschuwZonderNaam(): void {
    if (props.ariaLabelledby !== undefined || props.ariaLabel !== undefined) {
        return;
    }
    waarschuw('[a11y] Dialoog geopend zonder toegankelijke naam. Geef `aria-labelledby` (id van de kop) of `aria-label`. WCAG 2.1 AA, 4.1.2.');
}

function vergrendelScroll(): void {
    if (vorigeOverflow === null) {
        vorigeOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
    }
}

function geefScrollVrij(): void {
    if (vorigeOverflow !== null) {
        document.body.style.overflow = vorigeOverflow;
        vorigeOverflow = null;
    }
}

function toonModaal(): void {
    if (dialoog.value !== null && !dialoog.value.open) {
        dialoog.value.showModal();
    }
}

watch(
    () => props.open,
    (open) => {
        if (open) {
            waarschuwZonderNaam();
            // Before focus moves into the dialog: afterwards the opener is no longer what the reader pressed last.
            const midden = openerCentre({ opener: props.opener });
            vergrendelScroll();
            inhoud.value = true;
            toon.value = true;
            toonModaal();
            void nextTick(() => scaleFromOpener(venster.value, midden));
        } else {
            geefScrollVrij();
            toon.value = false;
        }
    },
);

/** The window has left: only now close the native dialog, so the leave transition was seen. */
function naVertrek(): void {
    if (props.open) {
        return;
    }
    dialoog.value?.close();
    inhoud.value = false;
    emit('gesloten');
}

function sluit(): void {
    if (props.sluitbaar) {
        emit('sluit');
    }
}

/** Escape: the browser would close the dialog at once, without the transition and without telling the caller. */
function opAnnuleren(event: Event): void {
    event.preventDefault();
    if (props.open) {
        sluit();
    }
}

onMounted(() => {
    stopOpeners = watchOpeners();
    // A dialog mounted already open never runs the watcher above.
    if (props.open) {
        waarschuwZonderNaam();
        vergrendelScroll();
        toonModaal();
    }
});

onBeforeUnmount(() => {
    stopOpeners?.();
    stopOpeners = null;
    geefScrollVrij();
    if (dialoog.value?.open) {
        dialoog.value.close();
    }
});
</script>

<template>
    <dialog
        ref="dialoog"
        class="im-dialoog"
        :role="rol"
        aria-modal="true"
        :aria-labelledby="ariaLabelledby"
        :aria-label="label"
        @cancel="opAnnuleren"
    >
        <div class="im-dialoog-houder">
            <Transition name="im-sluier">
                <div v-show="toon" class="im-sluier" data-im-sluier @click="sluit" />
            </Transition>
            <Transition name="im-venster" @after-leave="naVertrek">
                <div
                    v-show="toon"
                    ref="venster"
                    class="im-venster"
                    :style="breedte ? { '--im-venster-breedte': breedte } : undefined"
                >
                    <button
                        v-if="sluitbaar"
                        type="button"
                        class="im-venster-sluit"
                        :aria-label="sluitLabel ?? teksten.sluiten"
                        @click="sluit"
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
                            <path d="M6 18 18 6M6 6l12 12" />
                        </svg>
                    </button>
                    <slot v-if="inhoud" />
                </div>
            </Transition>
        </div>
    </dialog>
</template>
