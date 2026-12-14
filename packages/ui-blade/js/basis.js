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

/**
 * Wire a behaviour once per root and return a function that removes it again.
 *
 * Every init function of this package goes through here, so calling it twice on the same root adds no second
 * listener: the second call returns the cleanup of the first. `opzet(signal)` receives an AbortSignal; listeners
 * registered with `{ signal }` and observers disconnected on its `abort` event are removed by the cleanup. The
 * host may pass its own `signal` as well: aborting it runs the cleanup. An already aborted signal wires nothing.
 *
 * @param {WeakMap<object, () => void>} register one per module
 * @param {object} root
 * @param {AbortSignal|undefined} signal the host's signal (optional)
 * @param {(signal: AbortSignal) => void} opzet
 * @returns {() => void} cleanup; calling it more than once is harmless
 */
export function koppelEenmaal(register, root, signal, opzet) {
    const bestaand = register.get(root);
    if (bestaand) return bestaand;

    const controller = new AbortController();
    const opruimen = () => {
        if (register.get(root) === opruimen) register.delete(root);
        controller.abort();
    };
    if (signal?.aborted) return opruimen;

    register.set(root, opruimen);
    signal?.addEventListener('abort', opruimen, { once: true, signal: controller.signal });
    opzet(controller.signal);
    return opruimen;
}

/** Combine cleanups into one. */
export function samen(...opruimers) {
    return () => opruimers.forEach((opruimen) => opruimen?.());
}
