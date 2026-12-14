/**
 * kopieerknop · "Vinkje tekenen" (see css/kopieerknop.css).
 *
 * One behaviour for every copy button. The value comes from an attribute on the button, or from the element a
 * selector attribute points at. On success the button's own icon makes way for a tick that draws itself; on
 * failure a cross. The button keeps its accessible name and its visible label: the outcome is spoken through
 * the announcer the host passes in (a page-level live region outside the button). After two seconds the button
 * is back at rest. When the clipboard is not available the source field is selected, or the text is offered in
 * a prompt, so it can still be copied by hand. Self-contained.
 *
 * @param {Document|HTMLElement} [root]
 * @param {object} [options]
 * @param {string[]} [options.waarde]  attributes that hold the text to copy (empty value: the page address)
 * @param {string[]} [options.doel]    attributes that hold a selector of the element to copy from
 * @param {(tekst: string) => void} [options.meld] announces the outcome to assistive technology
 * @param {object} [options.teksten]   { gelukt, mislukt, kopieerZelf, veldGeselecteerd }
 * @param {AbortSignal} [options.signal] aborting it removes the listener
 * @returns {() => void} cleanup that removes the listener
 *
 * Idempotent: a second call on the same root adds no listener; it updates the options and returns the same
 * cleanup. When nested roots
 * are both wired, one click is still handled (and announced) once.
 */
import { koppelEenmaal } from './basis.js';

const STANDAARD = {
    waarde: ['data-im-kopieer'],
    doel: ['data-im-kopieer-doel'],
    meld: null,
    teksten: {
        gelukt: 'Gekopieerd',
        mislukt: 'Kopiëren mislukt',
        kopieerZelf: 'Kopieer de tekst hieronder zelf:',
        veldGeselecteerd: 'De tekst is geselecteerd; kopieer hem zelf.',
    },
};

const NS = 'http://www.w3.org/2000/svg';

function teken(klasse, pad) {
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('class', klasse);
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    const path = document.createElementNS(NS, 'path');
    path.setAttribute('d', pad);
    path.setAttribute('pathLength', '1');
    svg.append(path);
    return svg;
}

/** Wrap the button's own icon and add the tick and the cross on the same spot. */
function kleedAan(knop) {
    if (knop.querySelector('.im-kopieerknop-i')) return;

    const vak = document.createElement('span');
    vak.className = 'im-kopieerknop-i';
    vak.setAttribute('aria-hidden', 'true');

    const eigen = [...knop.children].find((kind) => kind.tagName.toLowerCase() === 'svg');
    if (eigen) {
        eigen.replaceWith(vak);
        vak.append(eigen);
    } else {
        knop.prepend(vak);
    }
    vak.append(teken('im-kopieerknop-vink', 'M20 6 9 17l-5-5'), teken('im-kopieerknop-kruis', 'M18 6 6 18M6 6l12 12'));
}

/** Copy text; true when it reached the clipboard. Exported so the host has one copy routine. */
export async function naarKlembord(tekst) {
    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(tekst);
            return true;
        }
    } catch {
        // Fall through to the temporary text field.
    }

    const veld = document.createElement('textarea');
    veld.value = tekst;
    veld.setAttribute('readonly', '');
    veld.style.position = 'fixed';
    veld.style.opacity = '0';
    document.body.append(veld);
    veld.select();
    let gelukt = false;
    try {
        gelukt = document.execCommand('copy');
    } catch {
        gelukt = false;
    }
    veld.remove();
    return gelukt;
}

function lees(knop, options) {
    for (const naam of options.doel) {
        if (!knop.hasAttribute(naam)) continue;
        let doel = null;
        try {
            doel = document.querySelector(knop.getAttribute(naam));
        } catch {
            doel = null;
        }
        return { tekst: doel ? ('value' in doel ? doel.value : doel.textContent) : null, veld: doel };
    }
    for (const naam of options.waarde) {
        if (knop.hasAttribute(naam)) return { tekst: knop.getAttribute(naam) || window.location.href, veld: null };
    }
    return { tekst: null, veld: null };
}

const timers = new WeakMap();

function toonStand(knop, stand) {
    window.clearTimeout(timers.get(knop));
    knop.dataset.imStand = stand;
    timers.set(knop, window.setTimeout(() => {
        delete knop.dataset.imStand;
        timers.delete(knop);
    }, 2000));
}

/** The clipboard refused: leave the text ready to copy by hand. Returns the text to announce. */
function terugval(tekst, veld, options) {
    if (veld instanceof HTMLInputElement || veld instanceof HTMLTextAreaElement) {
        veld.focus();
        veld.select();
        return options.teksten.veldGeselecteerd;
    }
    if (tekst !== null) {
        window.prompt(options.teksten.kopieerZelf, tekst);
    }
    return options.teksten.mislukt;
}

const register = new WeakMap();
const behandeld = new WeakSet();
const optiesPerRoot = new WeakMap();

export function initKopieerknop(root = document, eigen = {}) {
    const { signal, ...rest } = eigen;
    const options = { ...STANDAARD, ...rest, teksten: { ...STANDAARD.teksten, ...(rest.teksten ?? {}) } };
    options.selector = [...options.waarde, ...options.doel].map((naam) => `[${naam}]`).join(', ');
    optiesPerRoot.set(root, options);
    root.querySelectorAll(options.selector).forEach(kleedAan);

    return koppelEenmaal(register, root, signal, (afbreken) => {
        root.addEventListener('click', (event) => klik(event, optiesPerRoot.get(root)), { signal: afbreken });
    });
}

async function klik(event, options) {
    const selector = options.selector;
    const knop = event.target.closest?.(selector);
    if (!knop || behandeld.has(event)) return;
    behandeld.add(event);

    kleedAan(knop);
    const { tekst, veld } = lees(knop, options);
    const gelukt = tekst !== null && await naarKlembord(String(tekst));
    toonStand(knop, gelukt ? 'gelukt' : 'fout');
    const bericht = gelukt ? (knop.dataset.imGelukt || options.teksten.gelukt) : terugval(tekst, veld, options);
    options.meld?.(bericht);
}
