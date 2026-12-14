/**
 * @boekhouder/ui-vue: the immersive standard components as Vue 3 primitives. Source-distributed: the host's own
 * bundler compiles these `.vue` and `.ts` files (with @vitejs/plugin-vue or an equivalent). Import the styles
 * separately: `import '@boekhouder/ui-vue/css'` (all) or the per-component sheets under `@boekhouder/ui-vue/css/`.
 */
export { default as Tabbladen } from './componenten/Tabbladen.vue';
export { default as Dialoog } from './componenten/Dialoog.vue';
export { default as Menu } from './componenten/Menu.vue';
export { default as Wizard } from './componenten/Wizard.vue';
export { default as Voortgangsbalk } from './componenten/Voortgangsbalk.vue';
export { default as Selectievakje } from './componenten/Selectievakje.vue';
export { default as Keuzerondje } from './componenten/Keuzerondje.vue';
export { default as Keuzetegels } from './componenten/Keuzetegels.vue';
export { default as Schakelaar } from './componenten/Schakelaar.vue';
export { default as Paginering } from './componenten/Paginering.vue';
export { default as Kopieerknop } from './componenten/Kopieerknop.vue';
export { default as Kerncijfer } from './componenten/Kerncijfer.vue';
export { default as RollendGetal } from './componenten/RollendGetal.vue';
export { default as Teller } from './componenten/Teller.vue';
export { default as SkeletWissel } from './componenten/SkeletWissel.vue';

export type { Tabblad } from './componenten/Tabbladen.vue';
export type { WizardStap } from './componenten/Wizard.vue';
export type { PaginaLink } from './componenten/Paginering.vue';

export {
    INDICATOR_MEMORY_MS,
    measureIndicator,
    recallIndicator,
    rememberIndicator,
    useSlidingIndicator,
    type IndicatorBox,
    type IndicatorShape,
    type SlidingIndicator,
    type SlidingIndicatorOptions,
} from './immersief/slidingIndicator';
export {
    OPENER_GESTURE_MS,
    ORIGIN_MARGIN_PX,
    openerCentre,
    scaleFromOpener,
    watchOpeners,
    type OpenerOptions,
    type Point,
} from './immersief/openerOrigin';
export { countable, firstShow, useCountUp, writeLike, type CountUpOptions } from './immersief/countUp';
export { immersiefTeksten, provideTeksten, standaardTeksten, tekstenSleutel, useTeksten, vulIn, type Teksten } from './teksten';
