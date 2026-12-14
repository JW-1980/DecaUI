<script setup lang="ts">
/**
 * kerncijfer · "Tegels die optillen" (catalogue standard), with "Het bedrag telt bij het eerste tonen op" as the
 * opt-in count-up. A labelled figure: the label carries the meaning, so the figure is never presented alone.
 * A tile that leads somewhere (`as="a"` with an `href`, `as="button"`, or a host link component) lifts 3px with the
 * level-2 shadow when pointed at or focused; a tile that does not lead anywhere does not move.
 *
 * With `telTot` a whole-number figure counts up to its value the first time the tile is shown on a page visit
 * (useCountUp): never during a server render or hydration, never under reduced motion, never again on a remount on
 * the same path, and a value that changes later is shown at once. The counting figure is `aria-hidden`; the exact
 * value is in the tile from the first frame.
 *
 * Ported from Nutricompare resources/js/Components/StatTile.vue (5c8c8e0b). Change against the source: the tile can
 * be a link or button and then lifts, as the catalogue standard asks; the source tile never lifted.
 * Attributes other than the props (`href`, `aria-*`, listeners) land on the tile.
 */
import { computed, type Component } from 'vue';
import { useCountUp } from '../immersief/countUp';

const props = withDefaults(
    defineProps<{
        waarde: string;
        label: string;
        /** Spoken instead of `waarde` when the visible value is a symbol a screen reader would read literally ("—"). */
        waardeLabel?: string;
        sub?: string;
        klein?: boolean;
        /** The value is words, not a figure: drawn in the body size so it wraps like text. */
        woorden?: boolean;
        /** The whole number `waarde` shows. Only then does the figure count up at its first showing. */
        telTot?: number;
        /** The element of the tile: `div` (default, does not lift), `a`, `button` or a host link component. */
        as?: string | Component;
    }>(),
    { waardeLabel: undefined, sub: undefined, klein: false, woorden: false, telTot: undefined, as: 'div' },
);

const getoond = useCountUp(() => props.waarde, { to: () => props.telTot, once: () => props.label });
const klikbaar = computed(() => props.as !== 'div');
</script>

<template>
    <component
        :is="as"
        class="im-cijfertegel"
        :class="{ 'im-cijfertegel--klikbaar': klikbaar, 'im-cijfertegel--klein': klein }"
        :type="as === 'button' ? 'button' : undefined"
    >
        <span class="im-cijfertegel__waarde" :class="{ 'im-cijfertegel__waarde--woorden': woorden }">
            <template v-if="waardeLabel"><span aria-hidden="true">{{ getoond }}</span><span class="im-sr-only">{{ waardeLabel }}</span></template>
            <span v-else-if="getoond !== waarde" class="im-tel"><span class="im-tel__teller" aria-hidden="true">{{ getoond }}</span><span class="im-tel__waarde">{{ waarde }}</span></span>
            <template v-else>{{ waarde }}</template>
        </span>
        <span class="im-cijfertegel__label">{{ label }}</span>
        <span v-if="sub" class="im-cijfertegel__sub">{{ sub }}</span>
    </component>
</template>
