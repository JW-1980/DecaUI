<script setup lang="ts">
/**
 * keuzerondjes · "Tegels met vinkpunt" (catalogue standard). The group around radios rendered as tiles
 * (`Keuzerondje` with `tegel`): a `<fieldset>` with a `<legend>`, two columns also at 320 px. The chosen tile takes
 * a border in the accent colour at once and its dot grows. The radios keep the native group, the arrow keys and
 * the focus; the tile draws the focus ring.
 *
 * Not in the Nutricompare source (it only has the single radio, Radio.vue): added because keuze.json names the tiles
 * as the standard of keuzerondjes.
 */
withDefaults(
    defineProps<{
        /** The question the group answers; the fieldset's accessible name. */
        legenda: string;
        /** Hide the legend visually (it stays the group's name). */
        legendaVerborgen?: boolean;
    }>(),
    { legendaVerborgen: false },
);

defineSlots<{ default?: () => unknown }>();
</script>

<template>
    <fieldset class="im-tegels">
        <legend :class="{ 'im-sr-only': legendaVerborgen }">{{ legenda }}</legend>
        <slot />
    </fieldset>
</template>
