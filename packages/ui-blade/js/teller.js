/**
 * teller · "Rollend getal". Follows every element that matches `selector`: when another script changes the
 * text, the new number rolls in from the side of the change. Only numeric changes move. Safe to call again
 * for content inserted later: an element is wired once.
 *
 * Returns a cleanup that disconnects the observers of this call and unmarks their elements, so a later call can
 * wire them again. Aborting `signal` does the same.
 *
 * Host requirement: the element does not announce its own changes. When the change matters to someone using a
 * screen reader, the host puts role="status" (or aria-live="polite") on the element or on a holder around it.
 */
import { minderBeweging } from './basis.js';

function readNumber(text) {
    const value = Number.parseInt(String(text).replace(/[^\d-]/g, ''), 10);

    return Number.isNaN(value) ? null : value;
}

export function rollCounter(node, previous, next) {
    if (previous === null || next === null || previous === next || minderBeweging()) {
        return;
    }

    const className = next > previous ? 'im-rol-op' : 'im-rol-neer';
    node.classList.remove('im-rol-op', 'im-rol-neer');
    // Force a reflow so the same animation can play again on quick successive changes.
    void node.offsetWidth;
    node.classList.add(className);
    node.addEventListener('animationend', () => node.classList.remove(className), { once: true });
}

export function initTeller(root = document, { selector = '[data-im-teller]', signal } = {}) {
    const gekoppeld = [];
    const opruimen = () => {
        gekoppeld.splice(0).forEach(([node, observer]) => {
            observer.disconnect();
            delete node.dataset.imCounter;
        });
    };
    if (signal?.aborted) return opruimen;
    signal?.addEventListener('abort', opruimen, { once: true });

    root.querySelectorAll(selector).forEach((node) => {
        if (node.dataset.imCounter === 'on') {
            return;
        }
        node.dataset.imCounter = 'on';
        if (getComputedStyle(node).display === 'inline') {
            node.style.display = 'inline-block';
        }

        let previous = readNumber(node.textContent);
        const observer = new MutationObserver(() => {
            const next = readNumber(node.textContent);
            rollCounter(node, previous, next);
            previous = next;
        });
        observer.observe(node, { childList: true, characterData: true, subtree: true });
        gekoppeld.push([node, observer]);
    });

    return opruimen;
}
