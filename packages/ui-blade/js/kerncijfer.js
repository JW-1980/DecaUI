/**
 * kerncijfer · the count-up of "Tegels die optillen": keuze.json lets the amount count up once at its first
 * showing (the tile itself lifts in css/kerncijfer.css). A [data-im-tel] whose text is a whole number, plain or
 * with the thousands separator of `taal` ("1.234" for nl-NL, "1,234" for en-US), counts up once from zero. The
 * text is read and written with the same locale, so pass the locale the server formatted the number in; a number
 * with the separator of another locale is left alone (it could be a decimal). Amounts, percentages and words stay
 * as they are: an amount never rolls (budget rule 9). A number below 10 does not count up either.
 *
 * The exact value stays in the page for assistive technology (a visually hidden span, class `srKlasse`); only an
 * aria-hidden copy moves. A number that has already been on screen never drops back to zero to count up again.
 * That decides which numbers count:
 *
 * - A number below the first viewport counts up when it is about to scroll into view (it starts a quarter of a
 *   viewport before the edge). This works with the usual module script.
 * - A number inside the first viewport counts up only when this function runs before the first contentful
 *   paint, so the final value was never painted. A module script (`<script type="module">`, deferred) normally
 *   runs after that paint; then such a number simply keeps its final value. To count it up as well, the host has
 *   to call initKerncijfer from a render-blocking classic script placed right after the last tile, with its own
 *   non-module bundle of this file. This package does not ship such a bundle.
 * - Not under reduced motion and not on a page reached from the same route (budget rule 5).
 *
 * @param {ParentNode} [root]
 * @param {{ taal?: string, srKlasse?: string, signal?: AbortSignal }} [options]
 * @returns {() => void} cleanup: stops watching and cancels a running count (the number shows its final value)
 */
import { minderBeweging, zelfdeRoute } from './basis.js';

const DUUR = 600;

function alGetekend() {
    try {
        return performance.getEntriesByType('paint').some((entry) => entry.name === 'first-contentful-paint');
    } catch {
        return true;
    }
}

function inBeeld(node) {
    const rect = node.getBoundingClientRect();
    return rect.bottom > 0 && rect.top < window.innerHeight;
}

export function initKerncijfer(root = document, { taal = 'nl-NL', srKlasse = 'im-sr-only', signal } = {}) {
    const lopend = new Set();
    const kandidaten = [];
    let observer = null;
    const opruimen = () => {
        observer?.disconnect();
        kandidaten.forEach(([node]) => delete node.dataset.imTelWacht);
        lopend.forEach((stop) => stop());
        lopend.clear();
    };
    if (minderBeweging() || zelfdeRoute() || signal?.aborted) {
        return opruimen;
    }
    signal?.addEventListener('abort', opruimen, { once: true });

    const format = new Intl.NumberFormat(taal);
    // The thousands separator of this locale ("." for nl-NL, "," for en-US, a narrow space for fr-FR).
    const groep = format.formatToParts(1234567).find((part) => part.type === 'group')?.value ?? '';
    const veilig = groep.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const heelGetal = groep === '' ? /^\d+$/ : new RegExp(`^\\d{1,3}(${veilig}\\d{3})*$|^\\d+$`);
    const getekend = alGetekend();

    const tel = (node, text, target) => {
        const exact = document.createElement('span');
        exact.className = srKlasse;
        exact.textContent = text;
        const moving = document.createElement('span');
        moving.setAttribute('aria-hidden', 'true');
        moving.style.fontVariantNumeric = 'tabular-nums';
        moving.textContent = format.format(0);
        node.replaceChildren(exact, moving);

        const start = performance.now();
        let frame = 0;
        const stop = () => {
            window.cancelAnimationFrame(frame);
            moving.textContent = text;
            lopend.delete(stop);
        };
        const step = (now) => {
            const progress = Math.min(1, (now - start) / DUUR);
            const eased = 1 - (1 - progress) ** 3;
            if (progress < 1) {
                moving.textContent = format.format(Math.round(target * eased));
                frame = window.requestAnimationFrame(step);
            } else {
                stop();
            }
        };
        lopend.add(stop);
        frame = window.requestAnimationFrame(step);
    };

    root.querySelectorAll('[data-im-tel]').forEach((node) => {
        // Already counted, or already watched by an earlier call.
        if (node.dataset.imDoel !== undefined || node.dataset.imTelWacht !== undefined) {
            return;
        }
        const text = node.textContent.trim();
        if (!heelGetal.test(text)) {
            return;
        }
        const target = Number(groep === '' ? text : text.split(groep).join(''));
        if (target < 10) {
            return;
        }
        if (inBeeld(node)) {
            if (getekend) {
                return;
            }
            node.dataset.imDoel = String(target);
            tel(node, text, target);
            return;
        }
        node.dataset.imTelWacht = '';
        kandidaten.push([node, text, target]);
    });

    if (kandidaten.length > 0 && !('IntersectionObserver' in window)) {
        kandidaten.splice(0).forEach(([node]) => delete node.dataset.imTelWacht);
    }
    if (kandidaten.length > 0) {
        const wacht = new Map(kandidaten.map(([node, text, target]) => [node, [text, target]]));
        observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                observer.unobserve(entry.target);
                const [text, target] = wacht.get(entry.target);
                delete entry.target.dataset.imTelWacht;
                entry.target.dataset.imDoel = String(target);
                // Scrolled in faster than the margin: its final value may have been painted already; leave it.
                if (!inBeeld(entry.target)) tel(entry.target, text, target);
            });
        }, { rootMargin: '0px 0px 25% 0px' });
        kandidaten.forEach(([node]) => observer.observe(node));
    }

    return opruimen;
}
