/**
 * Helpers shared by the immersive components: no dependency on the host.
 */
export const minderBeweging = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * True when this page was reached from the same route: a filter, a sort or the next page of a list (full page
 * loads). Motion that belongs to the first showing of a screen (growing bars and stars, counting up) does not
 * play again then (animation budget, rule 5).
 */
export function zelfdeRoute() {
    try {
        const from = new URL(document.referrer);

        return from.origin === window.location.origin && from.pathname === window.location.pathname;
    } catch {
        return false;
    }
}

/**
 * Put .im-zelfde-route on <html> when this page was reached from the same route, so CSS can drop the growth of
 * the first showing as well (voortgangsbalk.css). Call once, early.
 */
export function markeerZelfdeRoute(root = document.documentElement) {
    root.classList.toggle('im-zelfde-route', zelfdeRoute());
}
