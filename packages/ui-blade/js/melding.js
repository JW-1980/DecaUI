/**
 * melding · "Succes met vonkjes" (see css/melding.css).
 *
 * Plays the sparks once per element. The host can hold the accent back while something else has the stage
 * (a modal, an overlay): pass `wacht`, a function that returns a promise which resolves when the stage is free.
 * Without motion preference nothing plays; the tick is simply there.
 *
 * @param {ParentNode} [root]
 * @param {{ selector?: string, wacht?: () => Promise<void> | void, overslaan?: () => boolean }} [options]
 */
import { minderBeweging } from './basis.js';

export function initMelding(root = document, { selector = '[data-im-vonken]', wacht, overslaan } = {}) {
    const nodes = [...root.querySelectorAll(selector)].filter((node) => node.dataset.imGestart !== 'ja');
    if (nodes.length === 0 || minderBeweging() || overslaan?.()) return;

    // One accent per screen: only the first one plays.
    const [node] = nodes;
    node.dataset.imGestart = 'ja';
    Promise.resolve(wacht?.()).then(() => node.classList.add('is-gestart'));
}
