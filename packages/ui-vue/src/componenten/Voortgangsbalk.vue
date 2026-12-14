<script setup lang="ts">
/**
 * voortgangsbalk · "Aandacht bij bijna vol" (catalogue standard). A determinate bar: the fill slides with a
 * transform, the bar itself has no entrance. The value reaches assistive technology through `aria-valuenow` and
 * `aria-valuetext`, never through colour alone.
 *
 * `waarschuwVanaf` is for a bar that measures a limit (a quota, a budget): from that percentage the fill takes the
 * attention tone and a written line beneath it says so. Leave it out for a bar that measures progress towards
 * something wanted (a wizard, an upload): that must not warn when it is nearly done.
 *
 * Ported from Nutricompare resources/js/Components/ProgressBar.vue (5c8c8e0b) without Tailwind and `trans()`.
 * Attributes other than the props land on the bar (`role="progressbar"`), as in the source.
 */
import { computed } from 'vue';
import { useTeksten } from '../teksten';

defineOptions({ inheritAttrs: false });

const props = withDefaults(
    defineProps<{
        /** 0–100. A value outside that range is clamped; a value that is not a number is an empty bar. */
        procent: number;
        /** Accessible name of the bar. */
        label: string;
        /** 0–100: from this percentage the bar warns that the limit is near. */
        waarschuwVanaf?: number;
        /** The written warning; the provided or default text ("Bijna aan de limiet", "Limiet bereikt") when left out. */
        waarschuwTekst?: string;
    }>(),
    { waarschuwVanaf: undefined, waarschuwTekst: undefined },
);

const teksten = useTeksten();

/** Never `NaN` in ARIA: a division by zero upstream or a value not yet loaded is an empty bar. */
const waarde = computed(() => (Number.isFinite(props.procent) ? Math.min(100, Math.max(0, Math.round(props.procent))) : 0));
const waarschuwt = computed(() => props.waarschuwVanaf !== undefined && waarde.value >= props.waarschuwVanaf);
const waarschuwing = computed(() => props.waarschuwTekst ?? (waarde.value >= 100 ? teksten.vol : teksten.bijnaVol));
</script>

<template>
    <span
        v-bind="$attrs"
        class="im-voortgang"
        role="progressbar"
        :aria-valuenow="waarde"
        aria-valuemin="0"
        aria-valuemax="100"
        :aria-label="label"
        :aria-valuetext="waarschuwt ? `${waarde}% · ${waarschuwing}` : undefined"
    >
        <span class="im-vulling" :class="{ 'im-vulling--bijna-vol': waarschuwt }" :style="{ '--im-waarde': `${waarde}%` }" />
    </span>
    <span v-if="waarschuwt" class="im-voortgang-waarschuwing" data-im-waarschuwing>{{ waarschuwing }}</span>
</template>
