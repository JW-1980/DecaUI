<script setup lang="ts">
/**
 * selectievakje · "Tekenend vinkje" (catalogue standard). A native checkbox whose tick draws itself when it is
 * ticked, in at most 200 ms; unticking does not move, a partly chosen box (`indeterminate`) shows a dash.
 *
 * `v-model` is a boolean for one box, or an array for a group: with `v-model="gekozen"` and a `value` on each box Vue
 * adds and removes that value (the native `<input type="checkbox" v-model="array">` contract).
 *
 * Attributes: `class` and `style` place the control in its row and go to the wrapper `.im-vink`, which is the box
 * the row lays out; every other attribute (`id`, `name`, `disabled`, `aria-*`, `data-*`, listeners) goes to the
 * native input. `invoerKlasse` adds classes to the input itself. This replaces the source's split of Tailwind
 * classes by pattern (Nutricompare resources/js/Components/Checkbox.vue, 5c8c8e0b), which only worked for Tailwind.
 * The component's root is the wrapper; a caller that has to move focus to the box uses the exposed `focus()`.
 */
import { computed, ref, useAttrs } from 'vue';

defineOptions({ inheritAttrs: false });

const props = withDefaults(
    defineProps<{
        modelValue?: boolean | unknown[];
        value?: unknown;
        /** Partly chosen: a box that stands for a group of which some are chosen. */
        indeterminate?: boolean;
        invoerKlasse?: string | string[] | Record<string, boolean>;
    }>(),
    { modelValue: false, value: undefined, indeterminate: false, invoerKlasse: undefined },
);

const emit = defineEmits<{ 'update:modelValue': [waarde: boolean | unknown[]] }>();

const attrs = useAttrs();
const invoer = ref<HTMLInputElement | null>(null);

const verdeeld = computed(() => {
    const { class: klasse, style, ...rest } = attrs;

    return { omhulsel: { class: klasse, style }, invoer: rest };
});

const gekozen = computed({
    get: () => props.modelValue,
    set: (waarde) => emit('update:modelValue', waarde),
});

defineExpose({ invoer, focus: () => invoer.value?.focus() });
</script>

<template>
    <span class="im-vink" v-bind="verdeeld.omhulsel">
        <input
            ref="invoer"
            v-bind="verdeeld.invoer"
            v-model="gekozen"
            type="checkbox"
            :value="value"
            :indeterminate.prop="indeterminate"
            :class="invoerKlasse"
        >
        <svg viewBox="0 0 16 16" aria-hidden="true"><path pathLength="1" d="M4 8.4l2.6 2.6L12 5.4" /></svg>
    </span>
</template>
