<script setup lang="ts">
/**
 * menu + gebruikersmenu · "Ontvouwen vanuit de knop" (catalogue standard). A disclosure (WAI-ARIA APG "show/hide"):
 * a button that shows and hides a group of links or buttons; Tab moves through them natively. Deliberately not an
 * ARIA `menu`, whose roving tabindex and arrow keys this component does not implement. The panel unfolds from the
 * corner under its button, in at most 200 ms, and folds away on the shorter reaction duration.
 *
 * The button is the host's: put one native `<button type="button">` in the `knop` slot. The component sets
 * `aria-expanded` and `aria-controls` on that button itself, because the state has to be announced on the element
 * the reader focuses, not on a wrapper. No `aria-haspopup`: that announces an ARIA menu, which this disclosure is not.
 *
 * Ported from Nutricompare resources/js/Components/Dropdown.vue (5c8c8e0b) without Tailwind and with Dutch names.
 * Change against the source: the wrapper only listens to `click`. The source also toggled on keydown Enter and
 * Space with `preventDefault`, on top of the click a native button already fires for those keys; that could toggle
 * twice or block a slotted link. A native button sends Enter and Space as a click, so one listener is enough.
 * Escape closes the panel and returns focus to the button (WCAG 2.4.3); a click on the screen behind or on an item
 * closes it too.
 */
import { onBeforeUnmount, onMounted, ref, useId, watch } from 'vue';
import { waarschuw } from '../ontwikkeling';

const props = withDefaults(
    defineProps<{
        /** The panel's edge that lines up with the button: `eind` (end, default) or `begin`. */
        uitlijning?: 'eind' | 'begin';
        /** Smallest width of the panel, a CSS length. Default 12rem (the stylesheet's). */
        breedte?: string;
    }>(),
    { uitlijning: 'eind', breedte: undefined },
);

/** Every change of the open state, so a caller can move focus into its own content when the panel opens. */
const emit = defineEmits<{ wissel: [open: boolean] }>();

defineSlots<{
    knop?: (scope: { open: boolean }) => unknown;
    default?: (scope: { sluit: () => void }) => unknown;
}>();

const open = ref(false);
const knopHouder = ref<HTMLElement | null>(null);
// useId(), not a random number: the server render and the hydrating browser must produce the same id.
const paneelId = `im-menu-${useId()}`;

function knop(): HTMLElement | null {
    return knopHouder.value?.querySelector<HTMLElement>('button:not([disabled]), [role="button"], a[href]') ?? null;
}

function zetStand(): void {
    const element = knop();
    if (element === null) {
        waarschuw('[a11y] Menu: de slot `knop` bevat geen bedienbaar element. Zet er een <button> in: de open of dichte stand moet worden gemeld op het element dat de lezer bedient. WCAG 2.1 AA, 4.1.2.');

        return;
    }
    element.setAttribute('aria-expanded', open.value ? 'true' : 'false');
    element.setAttribute('aria-controls', paneelId);
}

function wissel(): void {
    open.value = !open.value;
}

function sluit(): void {
    open.value = false;
}

function sluitMetEscape(event: KeyboardEvent): void {
    if (open.value && event.key === 'Escape') {
        open.value = false;
        knop()?.focus();
    }
}

onMounted(() => {
    document.addEventListener('keydown', sluitMetEscape);
    zetStand();
});

onBeforeUnmount(() => document.removeEventListener('keydown', sluitMetEscape));

watch(open, (waarde) => {
    zetStand();
    emit('wissel', waarde);
});

defineExpose({ sluit });
</script>

<template>
    <div class="im-menu">
        <div ref="knopHouder" @click="wissel">
            <slot name="knop" :open="open" />
        </div>
        <div v-show="open" class="im-menu-scherm" aria-hidden="true" @click="sluit" />
        <Transition name="im-ontvouw">
            <div
                v-show="open"
                :id="paneelId"
                class="im-menu-paneel"
                :class="uitlijning === 'begin' ? 'im-menu-paneel--begin' : 'im-menu-paneel--eind'"
                :style="breedte ? { minInlineSize: breedte } : undefined"
                @click="sluit"
            >
                <slot :sluit="sluit" />
            </div>
        </Transition>
    </div>
</template>
