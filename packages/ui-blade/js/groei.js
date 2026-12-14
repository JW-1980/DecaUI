/**
 * grafiek, beoordeling, percentage · grows once in view. Marks [data-im-groei] holders with .im-in-beeld when
 * they scroll into view (groei.css). Without IntersectionObserver, with reduced motion or on the same route the
 * end state is there at once; so it is for content inserted after this ran.
 */
import { minderBeweging, zelfdeRoute } from './basis.js';

export function initGroei(root = document) {
    const nodes = root.querySelectorAll('[data-im-groei]');
    if (nodes.length === 0 || minderBeweging() || zelfdeRoute() || !('IntersectionObserver' in window)) {
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('im-in-beeld');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    nodes.forEach((node) => observer.observe(node));
}
