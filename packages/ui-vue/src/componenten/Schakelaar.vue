<script setup lang="ts">
/**
 * schakelaar · "Standtekst die meeschuift" (catalogue standard). An on/off switch: a `<button role="switch">` with
 * `aria-checked`, a track and a knob that slides with a transform, and beside it the state in words ("Aan"/"Uit")
 * that slides along, so the state never hangs on the track colour alone. The words are `aria-hidden`:
 * `aria-checked` already says it.
 *
 * `labelVerborgen` makes `label` the switch's own accessible name and drops the row (visible label, description,
 * state in words), for a switch inside a row or a table cell whose own text already says what it switches;
 * `labelledby` then names it with text already on the page.
 *
 * Ported from Nutricompare resources/js/Components/Toggle.vue (5c8c8e0b) without Tailwind and `trans()`. Change
 * against the source: `class` and `style` go to the row, every other attribute (`data-*`, `aria-*`, `name`,
 * listeners) to the switch itself. The source put all attributes on the row and needed a `testId` prop to reach the
 * switch; that prop is gone.
 */
import { computed, useAttrs, useId } from 'vue';
import { useTeksten } from '../teksten';

defineOptions({ inheritAttrs: false });

const props = withDefaults(
    defineProps<{
        modelValue: boolean;
        label: string;
        uitleg?: string;
        uitgeschakeld?: boolean;
        labelVerborgen?: boolean;
        /** Id of an element on the page that names the switch; used with `labelVerborgen`. */
        labelledby?: string;
        /** Id of text outside the component that explains the switch; announced after its own description. */
        describedby?: string;
        /** Id of the error message for this switch, while there is one; announced last. */
        foutId?: string;
        /** A change is being saved: announced as busy. Pair it with `uitgeschakeld` to stop a second press. */
        bezig?: boolean;
        /** The state in words; the provided or default texts when left out. */
        aanTekst?: string;
        uitTekst?: string;
    }>(),
    {
        uitleg: undefined,
        uitgeschakeld: false,
        labelVerborgen: false,
        labelledby: undefined,
        describedby: undefined,
        foutId: undefined,
        bezig: false,
        aanTekst: undefined,
        uitTekst: undefined,
    },
);

const emit = defineEmits<{ 'update:modelValue': [waarde: boolean] }>();

const teksten = useTeksten();
const attrs = useAttrs();
const uid = useId();
const labelId = `im-schakel-label-${uid}`;
const uitlegId = `im-schakel-uitleg-${uid}`;

const verdeeld = computed(() => {
    const { class: klasse, style, ...rest } = attrs;

    return { rij: { class: klasse, style }, knop: rest };
});

/** Own description first, then the caller's text, then the error: the order a reader needs them in. */
const beschrevenDoor = computed(() => {
    const ids = [!props.labelVerborgen && props.uitleg ? uitlegId : undefined, props.describedby, props.foutId].filter(
        (id): id is string => typeof id === 'string' && id !== '',
    );

    return ids.length > 0 ? ids.join(' ') : undefined;
});

function wissel(): void {
    if (!props.uitgeschakeld) {
        emit('update:modelValue', !props.modelValue);
    }
}
</script>

<template>
    <div class="im-schakel" :class="{ 'im-schakel--los': labelVerborgen }" v-bind="verdeeld.rij">
        <div v-if="!labelVerborgen">
            <div :id="labelId" class="im-schakel-label">{{ label }}</div>
            <div v-if="uitleg" :id="uitlegId" class="im-schakel-uitleg">{{ uitleg }}</div>
        </div>

        <span v-if="!labelVerborgen" class="im-stand" :data-im-aan="modelValue ? 'true' : 'false'" aria-hidden="true">
            <span class="im-stand__uit">{{ uitTekst ?? teksten.uit }}</span>
            <span class="im-stand__aan">{{ aanTekst ?? teksten.aan }}</span>
        </span>

        <button
            v-bind="verdeeld.knop"
            type="button"
            role="switch"
            class="im-schakel-knop"
            :aria-checked="modelValue ? 'true' : 'false'"
            :aria-labelledby="labelVerborgen ? labelledby : labelId"
            :aria-label="labelVerborgen && !labelledby ? label : undefined"
            :aria-describedby="beschrevenDoor"
            :aria-busy="bezig ? 'true' : undefined"
            :disabled="uitgeschakeld"
            @click="wissel"
        >
            <span class="im-schakel-baan" aria-hidden="true">
                <span class="im-schakel-bol" />
            </span>
        </button>
    </div>
</template>
