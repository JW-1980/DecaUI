<script setup lang="ts">
/**
 * wizard · "Panelen schuiven met de richting" (catalogue standard). The frame of a multi-step flow in one form: the
 * flow's name with "Stap X van Y", a bar, the named step list, the step heading and one footer row with the way back
 * and the step's own actions. The new step's panel comes in from the side the reader is heading to; a step back
 * comes from the other side. The first panel does not move.
 *
 * Host-neutral: the component holds no wizard state. The host passes the steps, the current step and which steps are
 * completed, have errors or may be visited, and answers the events `volgende`, `terug`, `ga-naar` and `verzend`.
 * Ported from Nutricompare resources/js/Components/Wizard/WizardShell.vue (5c8c8e0b) without its `useWizard`
 * composable, its draft notice, its server-error mapping, Tailwind and `trans()`; a host puts its own notices in the
 * `meldingen` slot.
 *
 * Accessibility, carried here so no flow has to repeat it:
 *  - the step list is a `<nav>` with an `<ol>` and `aria-current="step"`; a completed step and a step with errors say
 *    so in words, not only with a glyph or a colour; steps that may be visited are buttons;
 *  - a step change is announced once: when focus was inside the wizard, focus moves to the new heading (the pressed
 *    control no longer exists), which is described by "Stap X van Y"; otherwise "Stap X van Y: titel" goes to a
 *    polite live region that is in the page, empty, from the start. Never both, so nothing is read twice. A step
 *    restored on page load does not pull focus and announces nothing;
 *  - when `geblokkeerd` changes (the host counts every refused step) focus goes to the first field with
 *    `aria-invalid="true"`, else to an element with `data-im-foutoverzicht`, else to the heading (WCAG 3.3.1);
 *    `focusEersteFout()` does the same on request;
 *  - Enter in a field submits the form: on the last step `verzend`, before it `volgende`.
 */
import { computed, nextTick, ref, useId, watch } from 'vue';
import { useTeksten, vulIn } from '../teksten';

export interface WizardStap {
    id: string;
    titel: string;
    uitleg?: string;
}

const props = withDefaults(
    defineProps<{
        stappen: ReadonlyArray<WizardStap>;
        /** Id of the current step. */
        huidig: string;
        /** Small capitals line naming the flow ("Nieuwe factuur"). */
        naam: string;
        /** Label of the last step's primary button. */
        verzendLabel: string;
        /** Ids of completed steps. */
        voltooid?: ReadonlyArray<string>;
        /** Ids of steps with errors. */
        metFouten?: ReadonlyArray<string>;
        /** Ids of steps the reader may jump to with the step list. */
        bezoekbaar?: ReadonlyArray<string>;
        /** A step is being checked or the flow is being sent: the buttons are disabled and announced as busy. */
        bezig?: boolean;
        /** Disables only the last step's primary button (a frozen record). */
        verzendenUit?: boolean;
        /** A counter the host raises every time a step is refused; each change moves focus to the first error. */
        geblokkeerd?: number;
        /** Rank of the step heading; the page's own `<h1>` sits above it. */
        kopNiveau?: 2 | 3;
        /** Extra classes for the back button and the primary button, for the host's own button style. */
        knopKlasse?: string;
        hoofdknopKlasse?: string;
    }>(),
    {
        voltooid: () => [],
        metFouten: () => [],
        bezoekbaar: () => [],
        bezig: false,
        verzendenUit: false,
        geblokkeerd: 0,
        kopNiveau: 2,
        knopKlasse: undefined,
        hoofdknopKlasse: undefined,
    },
);

const emit = defineEmits<{ volgende: []; terug: []; 'ga-naar': [id: string]; verzend: [] }>();

defineSlots<{
    [naam: `stap-${string}`]: (scope: { stap: WizardStap }) => unknown;
    /** Notices above the step (a draft notice, an error summary with `data-im-foutoverzicht`). */
    meldingen?: () => unknown;
    /** Secondary actions before the primary button (Annuleren). */
    secundair?: () => unknown;
}>();

const teksten = useTeksten();
const uid = useId();
const naamId = `im-wizard-${uid}-naam`;
const standId = `im-wizard-${uid}-stand`;
const kopId = `im-wizard-${uid}-kop`;
const wortel = ref<HTMLElement | null>(null);
const kop = ref<HTMLElement | null>(null);
const paneel = ref<HTMLElement | null>(null);

const index = computed(() => Math.max(0, props.stappen.findIndex((stap) => stap.id === props.huidig)));
const huidigeStap = computed<WizardStap>(() => props.stappen[index.value] ?? { id: props.huidig, titel: '' });
const positie = computed(() => index.value + 1);
const totaal = computed(() => props.stappen.length);
const isLaatste = computed(() => index.value === totaal.value - 1);
const vorige = computed(() => (index.value > 0 ? props.stappen[index.value - 1] : undefined));
const volgende = computed(() => (isLaatste.value ? undefined : props.stappen[index.value + 1]));
const stand = computed(() => vulIn(teksten.wizardStand, { stap: positie.value, totaal: totaal.value }));
const aankondigingTekst = computed(() => vulIn(teksten.wizardAankondiging, { stap: positie.value, totaal: totaal.value, titel: huidigeStap.value.titel }));
const procent = computed(() => (totaal.value > 0 ? Math.min(100, Math.round((positie.value / totaal.value) * 100)) : 0));

/** Which way the reader moved, for the panel's entrance. Set before the re-render, so the new panel reads it. */
const richting = ref<'vooruit' | 'terug' | undefined>(undefined);
watch(
    index,
    (nieuw, oud) => {
        richting.value = nieuw >= oud ? 'vooruit' : 'terug';
    },
    { flush: 'sync' },
);

function verminderdeBeweging(): boolean {
    return typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** What the live region says: empty until a step change that did not move focus. */
const aankondiging = ref('');

/**
 * A new step: when focus was inside the wizard (read before the pressed control is removed), the heading takes it and
 * the live region stays quiet; otherwise the live region says where the reader is now.
 */
watch(
    () => props.huidig,
    () => {
        const actief = typeof document === 'undefined' ? null : document.activeElement;
        if (actief === null || wortel.value === null || !wortel.value.contains(actief)) {
            aankondiging.value = aankondigingTekst.value;

            return;
        }
        aankondiging.value = '';
        void nextTick(() => {
            wortel.value?.scrollIntoView?.({ block: 'start', behavior: verminderdeBeweging() ? 'auto' : 'smooth' });
            kop.value?.focus({ preventScroll: true });
        });
    },
    { flush: 'pre' },
);

function focusEersteFout(): void {
    const ongeldig = paneel.value?.querySelector<HTMLElement>('[aria-invalid="true"]');
    if (ongeldig) {
        ongeldig.focus();

        return;
    }
    const overzicht = wortel.value?.querySelector<HTMLElement>('[data-im-foutoverzicht]');
    if (overzicht) {
        overzicht.tabIndex = -1;
        overzicht.focus();

        return;
    }
    kop.value?.focus();
}

watch(
    () => props.geblokkeerd,
    () => void nextTick(focusEersteFout),
);

function opVerzenden(): void {
    if (props.bezig) {
        return;
    }
    if (isLaatste.value) {
        if (!props.verzendenUit) {
            emit('verzend');
        }

        return;
    }
    emit('volgende');
}

type Stand = 'huidig' | 'fout' | 'klaar' | 'open';

function stapStand(id: string): Stand {
    if (id === props.huidig) {
        return 'huidig';
    }
    if (props.metFouten.includes(id)) {
        return 'fout';
    }

    return props.voltooid.includes(id) ? 'klaar' : 'open';
}

function kanBezoeken(id: string): boolean {
    return id !== props.huidig && props.bezoekbaar.includes(id);
}

defineExpose({ focusEersteFout });
</script>

<template>
    <section ref="wortel" class="im-wizard" :aria-labelledby="`${naamId} ${kopId}`">
        <form novalidate @submit.prevent="opVerzenden">
            <p class="im-wizard-kop">
                <span :id="naamId" class="im-wizard-naam">{{ naam }}</span>
                <span :id="standId" class="im-wizard-stand" data-im-wizard-stand>{{ stand }}</span>
            </p>

            <nav :aria-label="teksten.wizardVoortgang">
                <span
                    class="im-voortgang"
                    role="progressbar"
                    :aria-label="teksten.wizardVoortgang"
                    :aria-valuenow="positie"
                    aria-valuemin="1"
                    :aria-valuemax="totaal"
                    :aria-valuetext="stand"
                >
                    <span class="im-vulling" :style="{ '--im-waarde': `${procent}%` }" />
                </span>

                <ol class="im-wizard-stappen">
                    <li
                        v-for="(stap, i) in stappen"
                        :key="stap.id"
                        :aria-current="stapStand(stap.id) === 'huidig' ? 'step' : undefined"
                        :data-im-stap="stapStand(stap.id)"
                    >
                        <component
                            :is="kanBezoeken(stap.id) ? 'button' : 'span'"
                            :type="kanBezoeken(stap.id) ? 'button' : undefined"
                            class="im-wizard-stap"
                            @click="kanBezoeken(stap.id) ? emit('ga-naar', stap.id) : undefined"
                        >
                            <span v-if="stapStand(stap.id) === 'klaar'" aria-hidden="true">✓</span>
                            <span v-else-if="stapStand(stap.id) === 'fout'" aria-hidden="true">!</span>
                            <span v-else aria-hidden="true">{{ i + 1 }}.</span>
                            <span>{{ stap.titel }}</span>
                            <span v-if="metFouten.includes(stap.id)" class="im-sr-only" data-im-stap-fout>({{ teksten.stapFout }})</span>
                            <span v-else-if="stapStand(stap.id) === 'klaar'" class="im-sr-only">({{ teksten.stapAfgerond }})</span>
                        </component>
                    </li>
                </ol>

                <p class="im-sr-only" aria-live="polite" data-im-wizard-aankondiging>{{ aankondiging }}</p>
            </nav>

            <component :is="`h${kopNiveau}`" :id="kopId" ref="kop" tabindex="-1" class="im-wizard-titel" :aria-describedby="standId">
                {{ huidigeStap.titel }}
            </component>

            <p v-if="huidigeStap.uitleg" class="im-wizard-uitleg">{{ huidigeStap.uitleg }}</p>

            <slot name="meldingen" />

            <div ref="paneel" :key="huidigeStap.id" class="im-paneel" :data-im-richting="richting" :data-im-wizard-stap="huidigeStap.id">
                <slot :name="`stap-${huidigeStap.id}`" :stap="huidigeStap" />
            </div>

            <div class="im-wizard-voet">
                <button
                    v-if="vorige !== undefined"
                    type="button"
                    class="im-druk"
                    :class="knopKlasse"
                    :disabled="bezig"
                    data-im-wizard-terug
                    @click="emit('terug')"
                >
                    <span aria-hidden="true">&larr;</span>
                    {{ teksten.wizardTerug }}
                    <span class="im-sr-only">: {{ vorige.titel }}</span>
                </button>
                <span v-else aria-hidden="true" />

                <div class="im-wizard-acties">
                    <slot name="secundair" />
                    <button
                        type="submit"
                        class="im-druk"
                        :class="hoofdknopKlasse"
                        :disabled="bezig || (isLaatste && verzendenUit)"
                        :aria-busy="bezig ? 'true' : undefined"
                        data-im-wizard-hoofdknop
                    >
                        <template v-if="isLaatste">{{ verzendLabel }}</template>
                        <template v-else>
                            {{ teksten.wizardVolgende }}
                            <span v-if="volgende !== undefined" class="im-sr-only">: {{ volgende.titel }}</span>
                        </template>
                    </button>
                </div>
            </div>
        </form>
    </section>
</template>
