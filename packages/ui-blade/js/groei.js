/**
 * grafiek · grows once in view. Marks [data-im-groei] holders with .im-in-beeld when
 * they scroll into view (groei.css). Without IntersectionObserver, with reduced motion or on the same route the
 * end state is there at once; so it is for content inserted after this ran.
 *
 * Returns a cleanup that stops watching (holders not yet in view then show their end state at once, because
 * the animation only runs under .im-in-beeld). Aborting `signal` does the same.
 */
import { minderBeweging, zelfdeRoute } from './basis.js';

export function initGroei(root = document, { signal } = {}) {
    // A holder that an earlier call already watches is skipped, so calling this twice adds no second observer.
    const nodes = [...root.querySelectorAll('[data-im-groei]')].filter((node) => node.dataset.imGroeiWacht === undefined && !node.classList.contains('im-in-beeld'));
    if (nodes.length === 0 || minderBeweging() || zelfdeRoute() || !('IntersectionObserver' in window) || signal?.aborted) {
        return () => {};
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                delete entry.target.dataset.imGroeiWacht;
                entry.target.classList.add('im-in-beeld');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    nodes.forEach((node) => {
        node.dataset.imGroeiWacht = '';
        observer.observe(node);
    });
    const opruimen = () => {
        observer.disconnect();
        nodes.forEach((node) => delete node.dataset.imGroeiWacht);
    };
    signal?.addEventListener('abort', opruimen, { once: true });

    return opruimen;
}
