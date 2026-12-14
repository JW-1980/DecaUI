<script setup lang="ts">
/**
 * keuzerondjes · one radio with the dot that grows when it is chosen ("alleen het punt groeit", the
 * "gelijktrekken" of the standard for a list without tile shape). For the catalogue standard "Tegels met vinkpunt"
 * put the radios in `Keuzetegels`, or pass `tegel` with a label: the whole tile is then the radio's label.
 *
 * `v-model` carries the chosen value of the group and `value` is this radio's own (the contract of a native
 * `<input type="radio" v-model>`); primitives compare by their text, as Vue's own v-model does. A caller that keeps
 * the state itself passes `checked` and listens to `change`, as on the native input.
 *
 * Attributes: `class` and `style` go to the wrapper (the tile when `tegel` is set, else `.im-punt`); every other
 * attribute (`id`, `name`, `disabled`, `aria-*`, `data-*`, listeners) goes to the native input. `invoerKlasse` adds
 * classes to the input. This replaces the Tailwind class split of Nutricompare resources/js/Components/Radio.vue
 * (5c8c8e0b). A caller's own `@change` runs after the group value was emitted, so it reads the new choice.
 */
import { computed, ref, useAttrs } from 'vue';

defineOptions({ inheritAttrs: false });

const props = withDefaults(
    defineProps<{
        modelValue?: unknown;
        value?: unknown;
        checked?: boolean;
        /** Render as a tile (`.im-tegel`, a `<label>`) with this text; use inside `Keuzetegels`. */
        tegel?: string;
        /** Second line of a tile. */
        tegelUitleg?: string;
        invoerKlasse?: string | string[] | Record<string, boolean>;
    }>(),
    { modelValue: undefined, value: undefined, checked: undefined, tegel: undefined, tegelUitleg: undefined, invoerKlasse: undefined },
);

const emit = defineEmits<{ 'update:modelValue': [waarde: unknown] }>();

const attrs = useAttrs();
const invoer = ref<HTMLInputElement | null>(null);

const zelfde = (a: unknown, b: unknown): boolean =>
    a === b || (a !== null && b !== null && a !== undefined && b !== undefined && typeof a !== 'object' && typeof b !== 'object' && String(a) === String(b));

/** Without `checked` and without a group value the radio is left to itself, as a native one would be. */
const isGekozen = computed(() => props.checked ?? (props.modelValue === undefined ? undefined : zelfde(props.modelValue, props.value)));

type Handler = (event: Event) => void;

const verdeeld = computed(() => {
    const { class: klasse, style, onChange, ...rest } = attrs;

    return { omhulsel: { class: klasse, style }, invoer: rest, onChange: onChange as Handler | Handler[] | undefined };
});

function kies(event: Event): void {
    emit('update:modelValue', props.value);
    const handlers = verdeeld.value.onChange;
    for (const handler of Array.isArray(handlers) ? handlers : handlers ? [handlers] : []) {
        handler(event);
    }
}

defineExpose({ invoer, focus: () => invoer.value?.focus() });
</script>

<template>
    <label v-if="tegel !== undefined" class="im-tegel" v-bind="verdeeld.omhulsel">
        <span class="im-punt">
            <input ref="invoer" v-bind="verdeeld.invoer" type="radio" :value="value" :checked="isGekozen" :class="invoerKlasse" @change="kies">
            <span aria-hidden="true" />
        </span>
        <span class="im-tegel-tekst">
            <span class="im-tegel-label">{{ tegel }}</span>
            <span v-if="tegelUitleg" class="im-tegel-uitleg">{{ tegelUitleg }}</span>
        </span>
    </label>
    <span v-else class="im-punt" v-bind="verdeeld.omhulsel">
        <input ref="invoer" v-bind="verdeeld.invoer" type="radio" :value="value" :checked="isGekozen" :class="invoerKlasse" @change="kies">
        <span aria-hidden="true" />
    </span>
</template>
