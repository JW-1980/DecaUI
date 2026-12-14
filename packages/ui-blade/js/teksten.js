/**
 * The texts that the modules of this package put on the page themselves. These are the Dutch defaults; a host
 * passes its own (other language, other wording) to the init functions, for example through initImmersief() in
 * index.js. No module reads the page language or a translation helper itself.
 */
export const standaardTeksten = Object.freeze({
    bevestigTitel: 'Weet je het zeker?',
    bevestig: 'Bevestigen',
    annuleer: 'Annuleren',
    gekopieerd: 'Gekopieerd',
    kopierenMislukt: 'Kopiëren mislukt',
    kopieerZelf: 'Kopiëren lukt niet automatisch. Kopieer de tekst hieronder zelf:',
    veldGeselecteerd: 'Kopiëren lukt niet automatisch. De tekst is geselecteerd; kopieer hem met Ctrl+C of Cmd+C.',
    meldingSluiten: 'Melding sluiten',
    beoordelingWoorden: Object.freeze(['', 'Onvoldoende', 'Matig', 'Voldoende', 'Goed', 'Uitstekend']),
    beoordelingScore: '{score} van 5 sterren',
    beoordelingLeeg: 'Kies 1 tot en met 5 sterren.',
});

/**
 * Returns a function that speaks a message through one persistent live region of the page (an element with
 * aria-live="polite" that is in the page from the start). Without such an element the message is dropped.
 *
 * @param {string} [selector]
 * @returns {(bericht: string) => void}
 */
export function maakMelder(selector = '[data-im-melder]') {
    return (bericht) => {
        const regio = document.querySelector(selector);
        if (!regio) return;
        regio.textContent = '';
        window.setTimeout(() => {
            regio.textContent = bericht;
        }, 60);
    };
}
