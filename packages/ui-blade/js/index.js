/**
 * One entry for the whole package. Every module can also be imported on its own (js/<component>.js).
 *
 * initImmersief() wires the components that work on markup alone (attributes and classes from the README).
 * It does not adopt server-rendered notices into the toast stack (adopteer) and does not show toasts (toon):
 * those need the host's own markup or event, so the host calls them itself.
 */
import { initActiedialoog } from './actiedialoog.js';
import { markeerZelfdeRoute } from './basis.js';
import { initBovenbalk } from './bovenbalk.js';
import { initGroei } from './groei.js';
import { initKerncijfer } from './kerncijfer.js';
import { initKopieerknop } from './kopieerknop.js';
import { initMelding } from './melding.js';
import { initTeller } from './teller.js';
import { maakMelder, standaardTeksten } from './teksten.js';

export { initActiedialoog, vraagBevestiging } from './actiedialoog.js';
export { markeerZelfdeRoute, minderBeweging, zelfdeRoute } from './basis.js';
export { wissel, zetStand } from './bewaarstatus.js';
export { initBovenbalk } from './bovenbalk.js';
export { initGroei } from './groei.js';
export { initKerncijfer } from './kerncijfer.js';
export { initKopieerknop, naarKlembord } from './kopieerknop.js';
export { initMelding } from './melding.js';
export { initTeller, rollCounter } from './teller.js';
export { adopteer, sluit, toon } from './toast.js';
export { maakMelder, standaardTeksten } from './teksten.js';

/**
 * @param {object} [opties]
 * @param {Partial<typeof standaardTeksten>} [opties.teksten] host texts (language, wording)
 * @param {(bericht: string) => void} [opties.meld] announcer for the copy button (default: maakMelder())
 * @param {object} [opties.actiedialoog] extra options for initActiedialoog (attribuut, knopKlasse, …)
 * @param {object} [opties.kopieerknop] extra options for initKopieerknop (waarde, doel)
 * @param {object} [opties.melding] extra options for initMelding (wacht, overslaan)
 * @param {string} [opties.taal] locale of the counting key figure (default nl-NL)
 */
export function initImmersief(opties = {}) {
    const t = { ...standaardTeksten, ...(opties.teksten ?? {}) };

    markeerZelfdeRoute();
    initActiedialoog(document, {
        ...(opties.actiedialoog ?? {}),
        teksten: { titel: t.bevestigTitel, bevestig: t.bevestig, annuleer: t.annuleer },
    });
    initKopieerknop(document, {
        ...(opties.kopieerknop ?? {}),
        meld: opties.meld ?? maakMelder(),
        teksten: { gelukt: t.gekopieerd, mislukt: t.kopierenMislukt, kopieerZelf: t.kopieerZelf, veldGeselecteerd: t.veldGeselecteerd },
    });
    initBovenbalk();
    initTeller();
    initGroei();
    initKerncijfer(document, { taal: opties.taal ?? 'nl-NL' });
    initMelding(document, opties.melding ?? {});
}
