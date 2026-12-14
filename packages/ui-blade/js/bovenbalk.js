/**
 * bovenbalk / paginakop · "Kop die bij scrollen loskomt" (see css/bovenbalk.css).
 * Marks every .im-bovenbalk with data-im-los once the page has scrolled, so its pre-drawn shadow fades in.
 *
 * Idempotent: a second call on the same root adds no scroll listener and returns the same cleanup. The cleanup
 * (or aborting `signal`) removes the listener; the bars keep their current mark.
 *
 * @param {ParentNode} [root]
 * @param {{ drempel?: number, signal?: AbortSignal }} [options]
 * @returns {() => void}
 */
import { koppelEenmaal } from './basis.js';

const register = new WeakMap();

export function initBovenbalk(root = document, { drempel = 10, signal } = {}) {
    return koppelEenmaal(register, root, signal, (afbreken) => {
        const werkBij = () => {
            const los = window.scrollY > drempel;
            root.querySelectorAll('.im-bovenbalk').forEach((balk) => balk.toggleAttribute('data-im-los', los));
        };
        window.addEventListener('scroll', werkBij, { passive: true, signal: afbreken });
        werkBij();
    });
}
