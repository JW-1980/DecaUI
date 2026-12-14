/**
 * The texts the components of this package put on the page themselves. These are the Dutch defaults; no component
 * reads the page language or a translation helper. A host passes its own texts in one of two ways:
 *
 *  - for the whole application: `app.use(immersiefTeksten, { sluiten: 'Close', ... })` (or `provideTeksten()` in a
 *    parent component), which overrides only the keys it names;
 *  - for one component: the prop of that text (`sluitLabel`, `vorigeLabel`, ...), which wins over both.
 *
 * Keys that @boekhouder/ui-blade also has (`gekopieerd`, `kopierenMislukt`, `kopieerZelf`) carry the same Dutch
 * default as its `standaardTeksten`, so a page that uses both packages says the same thing.
 * `{naam}` in a text is a placeholder that the component fills in (`vulIn`).
 */
import { inject, provide, type App, type InjectionKey } from 'vue';

export interface Teksten {
    /** Accessible name of the close button of a dialog. */
    sluiten: string;
    /** Name of the pagination landmark. */
    paginering: string;
    /** Accessible name of the step to the previous page. */
    vorigePagina: string;
    /** Accessible name of the step to the next page. */
    volgendePagina: string;
    /** Accessible name of a page number: `{nummer}`. */
    pagina: string;
    /** Written warning of a bar that is nearly at its limit. */
    bijnaVol: string;
    /** Written warning of a bar at its limit. */
    vol: string;
    /** The state of a switch in words. */
    aan: string;
    uit: string;
    /** Label of the copy button. */
    kopieer: string;
    gekopieerd: string;
    kopierenMislukt: string;
    kopieerZelf: string;
    /** Accessible name of the read-only field that holds the text to copy by hand. */
    kopieerVeld: string;
    /** "Stap {stap} van {totaal}" in the eyebrow of a wizard and as the value text of its bar. */
    wizardStand: string;
    /** Announced on every step change: `{stap}`, `{totaal}`, `{titel}`. */
    wizardAankondiging: string;
    /** Name of the step list and of the bar of a wizard. */
    wizardVoortgang: string;
    wizardTerug: string;
    wizardVolgende: string;
    /** Said after the title of a completed step. */
    stapAfgerond: string;
    /** Said after the title of a step with errors. */
    stapFout: string;
}

export const standaardTeksten: Readonly<Teksten> = Object.freeze({
    sluiten: 'Venster sluiten',
    paginering: 'Paginering',
    vorigePagina: 'Vorige pagina',
    volgendePagina: 'Volgende pagina',
    pagina: 'Pagina {nummer}',
    bijnaVol: 'Bijna aan de limiet',
    vol: 'Limiet bereikt',
    aan: 'Aan',
    uit: 'Uit',
    kopieer: 'Kopiëren',
    gekopieerd: 'Gekopieerd',
    kopierenMislukt: 'Kopiëren mislukt',
    kopieerZelf: 'Kopiëren lukt niet automatisch. Kopieer de tekst hieronder zelf:',
    kopieerVeld: 'Te kopiëren tekst',
    wizardStand: 'Stap {stap} van {totaal}',
    wizardAankondiging: 'Stap {stap} van {totaal}: {titel}',
    wizardVoortgang: 'Voortgang',
    wizardTerug: 'Terug',
    wizardVolgende: 'Volgende',
    stapAfgerond: 'afgerond',
    stapFout: 'vraagt je aandacht',
});

export const tekstenSleutel: InjectionKey<Readonly<Teksten>> = Symbol('immersiefTeksten');

function samengevoegd(eigen: Partial<Teksten> | undefined): Readonly<Teksten> {
    return Object.freeze({ ...standaardTeksten, ...(eigen ?? {}) });
}

/** Vue plugin: `app.use(immersiefTeksten, { ... })`. */
export const immersiefTeksten = {
    install(app: App, eigen?: Partial<Teksten>): void {
        app.provide(tekstenSleutel, samengevoegd(eigen));
    },
};

/** For a part of the component tree: call in the setup of a parent component. */
export function provideTeksten(eigen: Partial<Teksten>): void {
    provide(tekstenSleutel, samengevoegd({ ...useTeksten(), ...eigen }));
}

/** The texts in force for the calling component: the provided ones, else the Dutch defaults. */
export function useTeksten(): Readonly<Teksten> {
    return inject(tekstenSleutel, standaardTeksten);
}

/** Fills `{naam}` placeholders; an unknown placeholder stays as it is. */
export function vulIn(tekst: string, waarden: Record<string, string | number>): string {
    return tekst.replace(/\{(\w+)\}/g, (geheel: string, naam: string) => (naam in waarden ? String(waarden[naam]) : geheel));
}
