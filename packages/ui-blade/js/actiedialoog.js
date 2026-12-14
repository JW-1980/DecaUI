/**
 * actiedialoog · "Venster uit zijn knop" (see css/actiedialoog.css).
 *
 * One shared confirmation window for every form or submit button that carries a confirm text. It replaces
 * window.confirm: a native <dialog> (focus trap, Escape and an inert page come from the browser) that grows
 * out of the button that was pressed and is a bottom sheet on a phone. Focus returns to that button on cancel.
 *
 * Without JavaScript the form submits as it always did. Self-contained: no host helpers, texts come in as options.
 *
 * A question is treated as destructive unless its form or button carries the "safe" attribute: the window then
 * opens with focus on Cancel and the confirm button in the danger style.
 *
 * @param {object} [options]
 * @param {string} [options.attribuut]   attribute holding the question, on the <form> or on its submit button
 * @param {string} [options.veiligAttribuut] attribute that marks a harmless question (focus starts on confirm)
 * @param {object} [options.teksten]     { titel, bevestig, annuleer }
 * @param {string} [options.knopKlasse]  class for the cancel button
 * @param {string} [options.bevestigKlasse] class for the confirm button of a harmless question
 * @param {string} [options.gevaarKlasse] class for the confirm button of a destructive question
 * @param {(form: HTMLFormElement) => boolean} [options.overslaan] return true to let a submit through unasked
 *                                        (for example a form the host already marked as submitting)
 * @param {AbortSignal} [options.signal]  aborting it removes the listener (same as calling the returned cleanup)
 * @returns {() => void} cleanup that removes the listener
 *
 * Idempotent: a second call on the same root adds no listener; it updates the options and returns the same
 * cleanup. All roots share one set of confirmed forms, so nested roots (document and a section) ask once.
 */
import { koppelEenmaal } from './basis.js';

const STANDAARD = {
    attribuut: 'data-im-bevestig',
    veiligAttribuut: 'data-im-veilig',
    teksten: { titel: 'Weet je het zeker?', bevestig: 'Bevestigen', annuleer: 'Annuleren' },
    knopKlasse: '',
    bevestigKlasse: '',
    gevaarKlasse: '',
    overslaan: null,
};

let volgnummer = 0;
let gedeeld = null;
// Forms whose confirmed submit is being dispatched right now. Shared by every root: the mark is set just before
// requestSubmit() and removed right after it (the submit event is dispatched synchronously), so any listener
// that sees the re-dispatched event lets it through.
const bevestigd = new WeakSet();
const register = new WeakMap();
const optiesPerRoot = new WeakMap();

function bouw(options) {
    volgnummer += 1;
    const id = `im-actiedialoog-${volgnummer}`;
    const dialoog = document.createElement('dialog');
    dialoog.className = 'im-actiedialoog';
    dialoog.setAttribute('aria-labelledby', `${id}-titel`);
    dialoog.setAttribute('aria-describedby', `${id}-tekst`);

    const titel = document.createElement('h2');
    titel.className = 'im-actiedialoog-titel';
    titel.id = `${id}-titel`;

    const tekst = document.createElement('p');
    tekst.className = 'im-actiedialoog-tekst';
    tekst.id = `${id}-tekst`;

    const knoppen = document.createElement('div');
    knoppen.className = 'im-actiedialoog-knoppen';

    const annuleer = document.createElement('button');
    annuleer.type = 'button';
    annuleer.className = options.knopKlasse;
    annuleer.textContent = options.teksten.annuleer;

    const bevestig = document.createElement('button');
    bevestig.type = 'button';

    knoppen.append(annuleer, bevestig);
    dialoog.append(titel, tekst, knoppen);
    // A click in the window is not a click "outside" the panel the question came from (a menu that closes on an
    // outside click listens on the document).
    dialoog.addEventListener('click', (event) => event.stopPropagation());
    document.body.append(dialoog);

    return { dialoog, titel, tekst, annuleer, bevestig };
}

const zichtbaar = (element) => element.getClientRects().length > 0 && getComputedStyle(element).visibility !== 'hidden';

/**
 * Focus goes back to the button that asked. When that button is hidden by now (its menu closed), the visible
 * control that opens its panel ([aria-controls] pointing at an ancestor) gets focus instead.
 */
function geefFocusTerug(bron) {
    if (!(bron instanceof HTMLElement) || !bron.isConnected) return;
    if (zichtbaar(bron)) {
        bron.focus();
        return;
    }
    for (let ouder = bron.parentElement; ouder; ouder = ouder.parentElement) {
        if (ouder.id === '') continue;
        const opener = document.querySelector(`[aria-controls~="${CSS.escape(ouder.id)}"]`);
        if (opener instanceof HTMLElement && zichtbaar(opener)) {
            opener.focus();
            return;
        }
    }
}

/** Ask the question; resolves true on confirm and false on cancel, Escape or a click on the veil. */
function vraag(delen, options, bericht, bron, { veilig = false, bevestigTekst = '' } = {}) {
    const { dialoog, titel, tekst, annuleer, bevestig } = delen;

    return new Promise((resolve) => {
        titel.textContent = options.teksten.titel;
        tekst.textContent = bericht;
        bevestig.className = !veilig && options.gevaarKlasse !== '' ? options.gevaarKlasse : options.bevestigKlasse;
        // The confirm button repeats what the pressed button said, so it is clear what is about to happen.
        const eigenTekst = bevestigTekst !== '' ? bevestigTekst : (bron instanceof HTMLButtonElement ? bron.textContent.trim().replace(/\s+/g, ' ') : '');
        bevestig.textContent = eigenTekst !== '' && eigenTekst.length <= 40 ? eigenTekst : options.teksten.bevestig;

        let uitkomst = false;
        const klaar = () => {
            dialoog.removeEventListener('close', klaar);
            bevestig.removeEventListener('click', ja);
            annuleer.removeEventListener('click', nee);
            dialoog.removeEventListener('click', sluier);
            if (!uitkomst) geefFocusTerug(bron);
            resolve(uitkomst);
        };
        const ja = () => {
            uitkomst = true;
            dialoog.close();
        };
        const nee = () => dialoog.close();
        // Only a click outside the window closes it: a click in the window's own padding also has the dialog as
        // its target, so the pointer position decides.
        const sluier = (event) => {
            if (event.target !== dialoog) return;
            const vak = dialoog.getBoundingClientRect();
            const binnen = event.clientX >= vak.left && event.clientX <= vak.right && event.clientY >= vak.top && event.clientY <= vak.bottom;
            if (!binnen) dialoog.close();
        };

        dialoog.addEventListener('close', klaar);
        bevestig.addEventListener('click', ja);
        annuleer.addEventListener('click', nee);
        dialoog.addEventListener('click', sluier);

        dialoog.showModal();

        // "Uit zijn knop": the window scales from the centre of the button that asked.
        if (bron instanceof HTMLElement) {
            const van = bron.getBoundingClientRect();
            const naar = dialoog.getBoundingClientRect();
            if (naar.width > 0 && naar.height > 0) {
                dialoog.style.setProperty('--im-oorsprong-x', `${van.left + van.width / 2 - naar.left}px`);
                dialoog.style.setProperty('--im-oorsprong-y', `${van.top + van.height / 2 - naar.top}px`);
            }
        }

        (veilig ? bevestig : annuleer).focus();
    });
}

function metStandaard(eigen) {
    return { ...STANDAARD, ...eigen, teksten: { ...STANDAARD.teksten, ...(eigen.teksten ?? {}) } };
}

/**
 * Ask a question from a script. Resolves true on confirm, false otherwise. Uses the options of initActiedialoog
 * when that ran; falls back to window.confirm in a browser without <dialog>.
 *
 * @param {string} bericht
 * @param {{ bron?: HTMLElement|null, veilig?: boolean, bevestigTekst?: string }} [keuze]
 * @returns {Promise<boolean>}
 */
export function vraagBevestiging(bericht, keuze = {}) {
    if (typeof HTMLDialogElement === 'undefined') {
        return Promise.resolve(window.confirm(bericht));
    }
    gedeeld ??= { options: metStandaard({}), delen: null };
    gedeeld.delen ??= bouw(gedeeld.options);
    if (gedeeld.delen.dialoog.open) {
        return Promise.resolve(false);
    }

    return vraag(gedeeld.delen, gedeeld.options, bericht, keuze.bron ?? null, keuze);
}

export function initActiedialoog(root = document, eigen = {}) {
    const { signal, ...rest } = eigen;
    optiesPerRoot.set(root, metStandaard(rest));
    gedeeld = { options: optiesPerRoot.get(root), delen: gedeeld?.delen ?? null };

    return koppelEenmaal(register, root, signal, (afbreken) => root.addEventListener('submit', (event) => {
        const options = optiesPerRoot.get(root);
        const form = event.target;
        if (!(form instanceof HTMLFormElement)) return;

        const knop = event.submitter instanceof HTMLElement ? event.submitter : null;
        const drager = knop?.hasAttribute(options.attribuut) ? knop : (form.hasAttribute(options.attribuut) ? form : null);
        if (!drager) return;

        if (bevestigd.has(form)) return;

        if (typeof options.overslaan === 'function' && options.overslaan(form)) return;

        const bericht = drager.getAttribute(options.attribuut) || options.teksten.titel;

        // A browser without <dialog> keeps the old native question.
        if (typeof HTMLDialogElement === 'undefined' || typeof form.requestSubmit !== 'function') {
            if (!window.confirm(bericht)) event.preventDefault();
            return;
        }

        event.preventDefault();
        event.stopImmediatePropagation();

        gedeeld.delen ??= bouw(options);
        if (gedeeld.delen.dialoog.open) return;

        const bron = knop ?? form.querySelector('[type="submit"], button:not([type])');
        const veilig = drager.hasAttribute(options.veiligAttribuut) || form.hasAttribute(options.veiligAttribuut);

        vraag(gedeeld.delen, options, bericht, bron, { veilig }).then((ja) => {
            if (!ja || !form.isConnected) return;
            // The submit event of requestSubmit is dispatched synchronously; when validation stops it, no event
            // comes, and the mark must not stay behind for a later attempt.
            bevestigd.add(form);
            try {
                if (knop?.isConnected) {
                    form.requestSubmit(knop);
                } else {
                    form.requestSubmit();
                }
            } finally {
                bevestigd.delete(form);
            }
            // When the page stays (a script handled the submit, or validation stopped it), focus goes back to
            // the button that asked instead of being lost on <body>.
            window.setTimeout(() => {
                if (document.activeElement === document.body || document.activeElement === null) geefFocusTerug(bron);
            }, 0);
        });
    }, { capture: true, signal: afbreken }));
}
