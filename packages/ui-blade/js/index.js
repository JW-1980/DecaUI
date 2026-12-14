/**
 * One entry for the whole package. Every module can also be imported on its own (js/<component>.js).
 *
 * initImmersief() wires the components that work on markup alone (attributes and classes from the README).
 * It does not adopt server-rendered notices into the toast stack (adopteer), does not show toasts (toon) and does
 * not update a "Stil bijwerkend" notice (werkMeldingBij): those need the host's own markup, event or outcome, so
 * the host calls them itself. It does set the toast stack's close label from `teksten`.
 *
 * Idempotent: calling it again adds no second listener (every init function is guarded per root). It returns one
 * cleanup that removes every listener and observer it added; aborting `opties.signal` does the same. Use that when
 * the host swaps page content without a full page load (Turbo, Livewire navigation, htmx) and calls it again.
 */
import { initActiedialoog } from './actiedialoog.js';
import { markeerZelfdeRoute, samen } from './basis.js';
import { initBeoordeling } from './beoordeling.js';
import { initBovenbalk } from './bovenbalk.js';
import { initGroei } from './groei.js';
import { initKerncijfer } from './kerncijfer.js';
import { initKopieerknop } from './kopieerknop.js';
import { initMelding } from './melding.js';
import { initTabbladen } from './tabbladen.js';
import { initTeller } from './teller.js';
import { stelToastIn } from './toast.js';
import { maakMelder, standaardTeksten } from './teksten.js';

export { initActiedialoog, vraagBevestiging } from './actiedialoog.js';
export { koppelEenmaal, markeerZelfdeRoute, minderBeweging, samen, zelfdeRoute } from './basis.js';
export { initBeoordeling } from './beoordeling.js';
export { wissel, zetStand } from './bewaarstatus.js';
export { initBovenbalk } from './bovenbalk.js';
export { initGroei } from './groei.js';
export { initKerncijfer } from './kerncijfer.js';
export { initKopieerknop, naarKlembord } from './kopieerknop.js';
export { initMelding, werkMeldingBij } from './melding.js';
export { initTabbladen } from './tabbladen.js';
export { initTeller, rollCounter } from './teller.js';
export { adopteer, sluit, stelToastIn, toon } from './toast.js';
export { maakMelder, standaardTeksten } from './teksten.js';

/**
 * @param {object} [opties]
 * @param {Partial<typeof standaardTeksten>} [opties.teksten] host texts (language, wording)
 * @param {(bericht: string) => void} [opties.meld] announcer for the copy button (default: maakMelder())
 * @param {object} [opties.actiedialoog] extra options for initActiedialoog (attribuut, knopKlasse, …)
 * @param {object} [opties.kopieerknop] extra options for initKopieerknop (waarde, doel)
 * @param {object} [opties.melding] extra options for initMelding (wacht, overslaan)
 * @param {string} [opties.taal] locale of the counting key figure (default nl-NL)
 * @param {AbortSignal} [opties.signal] aborting it runs the returned cleanup
 * @returns {() => void} cleanup
 */
export function initImmersief(opties = {}) {
    const t = { ...standaardTeksten, ...(opties.teksten ?? {}) };
    const { signal } = opties;

    markeerZelfdeRoute();
    stelToastIn({ sluitLabel: t.meldingSluiten });

    return samen(
        initActiedialoog(document, {
            ...(opties.actiedialoog ?? {}),
            signal,
            teksten: { titel: t.bevestigTitel, bevestig: t.bevestig, annuleer: t.annuleer },
        }),
        initKopieerknop(document, {
            ...(opties.kopieerknop ?? {}),
            signal,
            meld: opties.meld ?? maakMelder(),
            teksten: { gelukt: t.gekopieerd, mislukt: t.kopierenMislukt, kopieerZelf: t.kopieerZelf, veldGeselecteerd: t.veldGeselecteerd },
        }),
        initBovenbalk(document, { signal }),
        initTabbladen(document, { signal }),
        initBeoordeling(document, {
            signal,
            woorden: t.beoordelingWoorden,
            tekst: (score) => t.beoordelingScore.replace('{score}', String(score)),
            leeg: t.beoordelingLeeg,
        }),
        initTeller(document, { signal }),
        initGroei(document, { signal }),
        initKerncijfer(document, { taal: opties.taal ?? 'nl-NL', signal }),
        initMelding(document, { ...(opties.melding ?? {}), signal }),
    );
}
