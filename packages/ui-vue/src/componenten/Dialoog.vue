<script lang="ts">
/**
 * Module state (one per page, not per instance): the scroll lock shared by every open dialog, counted, so the value
 * the page had before the first dialog comes back only when the last one lets go, in whatever order they close.
 */
const scrollslot = { aantal: 0, bewaard: '' };
</script>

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
 *  - a native `close` that did not come from this component (a second Escape that the browser no longer lets the
 *    page cancel, `dialog.close()` from elsewhere) is not left unanswered: a dialog that may not be closed opens
 *    itself again, any other asks the caller with `sluit` and, when the caller keeps `open` true, releases the
 *    scroll lock and its content so the page is not left locked behind a dialog that is gone;
 *  - the native dialog is opened after its content has rendered, and focus then goes to the slot's `[autofocus]`
 *    element, else the first focusable element of the content, else the close button, else the dialog (which carries
 *    `tabindex="-1"` for that last step). A
 *    destructive dialog puts its safe choice first or marks it `autofocus`;
 *  - the scroll lock is counted over all open dialogs, so nested dialogs that close in any order give back the value
 *    the page had before the first one, not an empty string;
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
/** This dialog holds one of the counted scroll locks. */
let vergrendeld = false;
/** The component is unmounting: a `close` event from then on is its own. (After its own leave `open` is false.) */
let sluitZelf = false;
let stopOpeners: (() => void) | null = null;

/** A nameless dialog is announced only as "dialog". A name is not invented here: the caller is told in development. */
function waarschuwZonderNaam(): void {
    if (props.ariaLabelledby !== undefined || props.ariaLabel !== undefined) {
        return;
    }
    waarschuw('[a11y] Dialoog geopend zonder toegankelijke naam. Geef `aria-labelledby` (id van de kop) of `aria-label`. WCAG 2.1 AA, 4.1.2.');
}

function vergrendelScroll(): void {
    if (vergrendeld) {
        return;
    }
    vergrendeld = true;
    if (scrollslot.aantal === 0) {
        scrollslot.bewaard = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
    }
    scrollslot.aantal += 1;
}

function geefScrollVrij(): void {
    if (!vergrendeld) {
        return;
    }
    vergrendeld = false;
    scrollslot.aantal = Math.max(0, scrollslot.aantal - 1);
    if (scrollslot.aantal === 0) {
        document.body.style.overflow = scrollslot.bewaard;
    }
}

const FOCUSBAAR = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** First focus inside the window: `[autofocus]`, the first focusable content, the close button, the dialog. */
function zetBeginFocus(): void {
    const houder = venster.value;
    if (houder === null) {
        return;
    }
    const sluitknop = houder.querySelector<HTMLElement>('.im-venster-sluit');
    const inhoudsdoelen = Array.from(houder.querySelectorAll<HTMLElement>(FOCUSBAAR)).filter((element) => element !== sluitknop);
    const doel = houder.querySelector<HTMLElement>('[autofocus]') ?? inhoudsdoelen[0] ?? sluitknop ?? dialoog.value;
    doel?.focus();
}

function toonModaal(): void {
    if (dialoog.value !== null && !dialoog.value.open) {
        dialoog.value.showModal();
    }
}

/** Opens the native dialog once its content is in the document, so the content's focus target exists. */
async function openNatief(): Promise<void> {
    await nextTick();
    if (!props.open || dialoog.value === null || dialoog.value.open) {
        return;
    }
    dialoog.value.showModal();
    zetBeginFocus();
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
            void openNatief().then(() => scaleFromOpener(venster.value, midden));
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

/**
 * The native dialog closed without this component closing it. The `close` event is not cancelable, so the state is
 * put right afterwards: never an `open` dialog that is not on screen while the page behind it stays locked.
 */
async function opNatiefSluiten(): Promise<void> {
    // Closed by this component, or a stale event for a dialog that is open again: nothing to put right.
    if (sluitZelf || !props.open || dialoog.value === null || dialoog.value.open) {
        return;
    }
    if (!props.sluitbaar) {
        toonModaal();
        zetBeginFocus();

        return;
    }
    emit('sluit');
    await nextTick();
    if (props.open && dialoog.value !== null && !dialoog.value.open) {
        // The caller did not respond: the window is gone, so its lock and content go too.
        geefScrollVrij();
        toon.value = false;
        inhoud.value = false;
        emit('gesloten');
    }
}

onMounted(() => {
    stopOpeners = watchOpeners();
    // A dialog mounted already open never runs the watcher above.
    if (props.open) {
        waarschuwZonderNaam();
        vergrendelScroll();
        toonModaal();
        zetBeginFocus();
    }
});

onBeforeUnmount(() => {
    stopOpeners?.();
    stopOpeners = null;
    geefScrollVrij();
    // Stays set: a `close` event the browser delivers after the unmount is this component's own.
    sluitZelf = true;
    if (dialoog.value?.open) {
        dialoog.value.close();
    }
});
</script>

<template>
    <dialog
        ref="dialoog"
        class="im-dialoog"
        tabindex="-1"
        :role="rol"
        aria-modal="true"
        :aria-labelledby="ariaLabelledby"
        :aria-label="label"
        @cancel="opAnnuleren"
        @close="opNatiefSluiten"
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
