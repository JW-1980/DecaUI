/**
 * melding · the standard "Stil bijwerkend" and the accent "Succes met vonkjes" (see css/melding.css).
 *
 * werkMeldingBij(): the standard. A notice whose outcome is decided again on every keystroke (for example
 * "debet and credit differ" / "are equal") changes tone, icon and text in place; css/melding.css lets its colours
 * shift softly. It is deliberately not a live region, so a screen reader does not speak on every key; the field
 * the person is typing in should carry its own description (aria-describedby pointing at the notice) when the
 * outcome matters. The package decides nothing: the host computes the outcome and passes tone and texts.
 *
 * initMelding(): the accent. Plays the sparks once per element. The host can hold the accent back while
 * something else has the stage (a modal, an overlay): pass `wacht`, a function that returns a promise which
 * resolves when the stage is free. Without motion preference nothing plays; the tick is simply there.
 */
import { minderBeweging } from './basis.js';

const TEKENS = { succes: '✓', aandacht: '!', fout: '!', info: 'i' };

/**
 * @param {HTMLElement} melding an element with class im-melding
 * @param {{ soort?: 'succes'|'aandacht'|'fout'|'info', titel?: string, tekst?: string }} uitkomst
 *        fields left out stay as they are
 */
export function werkMeldingBij(melding, { soort, titel, tekst } = {}) {
    if (soort !== undefined) {
        if (!(soort in TEKENS)) throw new RangeError(`Onbekende soort melding: ${soort}`);
        melding.dataset.imSoort = soort;
        const teken = melding.querySelector('.im-melding-teken');
        if (teken) teken.textContent = TEKENS[soort];
    }
    const titelNode = melding.querySelector('.im-melding-titel');
    if (titel !== undefined && titelNode) titelNode.textContent = titel;
    const tekstNode = melding.querySelector('.im-melding-tekst');
    if (tekst !== undefined && tekstNode) tekstNode.textContent = tekst;
}

/**
 * @param {ParentNode} [root]
 * @param {{ selector?: string, wacht?: () => Promise<void> | void, overslaan?: () => boolean, signal?: AbortSignal }} [options]
 * @returns {() => void} cleanup: an accent that is still waiting for `wacht` does not start
 */
export function initMelding(root = document, { selector = '[data-im-vonken]', wacht, overslaan, signal } = {}) {
    let afgebroken = false;
    const opruimen = () => {
        afgebroken = true;
    };
    signal?.addEventListener('abort', opruimen, { once: true });

    const nodes = [...root.querySelectorAll(selector)].filter((node) => node.dataset.imGestart !== 'ja');
    if (nodes.length === 0 || minderBeweging() || overslaan?.() || signal?.aborted) return opruimen;

    // One accent per screen: only the first one plays.
    const [node] = nodes;
    node.dataset.imGestart = 'ja';
    Promise.resolve(wacht?.()).then(() => {
        if (!afgebroken) node.classList.add('is-gestart');
    });

    return opruimen;
}
