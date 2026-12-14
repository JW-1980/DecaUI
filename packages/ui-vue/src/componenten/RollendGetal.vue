<script setup lang="ts">
/**
 * teller + meldingencentrum · "Rollend getal" (catalogue standard). A figure that rolls to its new value: up when
 * the number rose, down when it fell. It shows `tekst` and nothing else, so what it renders is always the exact
 * value; the roll is only the way the old text leaves and the new one arrives. The first value is placed without
 * movement. Whether it is read out is the host's choice: put it inside the host's own accessible name, or mark the
 * host element `aria-hidden` (Teller does).
 *
 * Ported unchanged in behaviour from Nutricompare resources/js/immersive/RollingNumber.vue (5c8c8e0b); prop renamed
 * to `tekst`.
 */
import { ref, watch } from 'vue';

const props = defineProps<{
    /** What is shown: `3`, `12`, `9+`. */
    tekst: string;
}>();

type Richting = 'omhoog' | 'omlaag';

const richting = ref<Richting>('omhoog');

/** The number a text stands for; a capped text such as `9+` counts as above its figure. */
function grootte(tekst: string): number {
    const getal = Number.parseFloat(tekst.replace(/[^\d.-]/g, ''));
    if (Number.isNaN(getal)) {
        return 0;
    }

    return /\+\s*$/.test(tekst) ? getal + 0.5 : getal;
}

// Before the re-render, so the leaving and the entering span read the new direction.
watch(
    () => props.tekst,
    (nieuw, oud) => {
        richting.value = grootte(nieuw) >= grootte(oud) ? 'omhoog' : 'omlaag';
    },
    { flush: 'sync' },
);
</script>

<template>
    <span class="im-rol" :data-im-richting="richting">
        <Transition name="im-rol">
            <span :key="tekst">{{ tekst }}</span>
        </Transition>
    </span>
</template>
