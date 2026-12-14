/**
 * beoordeling · "Woord bij de score" (see css/beoordeling.css).
 *
 * Writes the word ([data-im-beoordeling-woord]) and the sentence ([data-im-beoordeling-tekst]) of every
 * [data-im-beoordeling] group for the checked star, now and on every change. The fill itself is CSS. No motion.
 *
 * A host that changes the checked star by script (a "clear" button, a framework model) fires no change event:
 * it dispatches a bubbling `im:beoordeling` event from inside the group (for example
 * `input.dispatchEvent(new Event('im:beoordeling', { bubbles: true }))`) and the word and sentence are written again.
 *
 * Idempotent per root; returns a cleanup that removes the listener. Aborting `signal` does the same.
 *
 * @param {ParentNode} [root]
 * @param {{ woorden?: string[], tekst?: (score: number) => string, leeg?: string, signal?: AbortSignal }} [options]
 *        woorden: index 1 to 5 (index 0 unused); tekst: the sentence for a score; leeg: the sentence without one.
 *        The defaults are the Dutch texts of teksten.js.
 * @returns {() => void}
 */
import { koppelEenmaal } from './basis.js';
import { standaardTeksten } from './teksten.js';

const register = new WeakMap();
const optiesPerRoot = new WeakMap();

function werkBij(groep, options) {
    const gekozen = groep.querySelector('input[type="radio"]:checked');
    const score = gekozen ? Number.parseInt(gekozen.value, 10) : 0;
    const geldig = Number.isInteger(score) && score >= 1 && score <= 5;
    groep.querySelectorAll('[data-im-beoordeling-woord]').forEach((woord) => {
        const nieuw = geldig ? (options.woorden[score] ?? '') : '';
        if (woord.textContent !== nieuw) woord.textContent = nieuw;
    });
    groep.querySelectorAll('[data-im-beoordeling-tekst]').forEach((tekst) => {
        // Only a real change is written, so the live region does not repeat itself.
        const nieuw = geldig ? options.tekst(score) : options.leeg;
        if (tekst.textContent !== nieuw) tekst.textContent = nieuw;
    });
}

export function initBeoordeling(root = document, eigen = {}) {
    const { signal, ...rest } = eigen;
    const options = {
        woorden: standaardTeksten.beoordelingWoorden,
        tekst: (score) => standaardTeksten.beoordelingScore.replace('{score}', String(score)),
        leeg: standaardTeksten.beoordelingLeeg,
        ...rest,
    };
    optiesPerRoot.set(root, options);
    const groepen = root instanceof Element && root.matches('[data-im-beoordeling]')
        ? [root, ...root.querySelectorAll('[data-im-beoordeling]')]
        : [...root.querySelectorAll('[data-im-beoordeling]')];
    groepen.forEach((groep) => werkBij(groep, options));

    return koppelEenmaal(register, root, signal, (afbreken) => {
        root.addEventListener('change', (event) => {
            const groep = event.target instanceof HTMLInputElement && event.target.type === 'radio'
                ? event.target.closest('[data-im-beoordeling]')
                : null;
            if (groep && (groep === root || root.contains(groep))) werkBij(groep, optiesPerRoot.get(root));
        }, { signal: afbreken });
        root.addEventListener('im:beoordeling', (event) => {
            const groep = event.target instanceof Element ? event.target.closest('[data-im-beoordeling]') : null;
            if (groep && (groep === root || root.contains(groep))) werkBij(groep, optiesPerRoot.get(root));
        }, { signal: afbreken });
    });
}
