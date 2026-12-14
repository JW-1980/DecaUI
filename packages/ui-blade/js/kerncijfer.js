/**
 * kerncijfer · "Optellen bij het eerste tonen". A [data-im-tel] whose text is a whole number (with Dutch
 * thousands separators, for example "1.234") counts up once from zero. Amounts, percentages and words stay as
 * they are: an amount never rolls. A number below 10 does not count up either.
 *
 * The exact value stays in the page for assistive technology (a visually hidden span, class `srKlasse`); only an
 * aria-hidden copy moves. A tile never shows its final value and then drops to zero: only tiles in the first
 * viewport count up, and only when this runs before the page has painted. Everything else simply shows the
 * final value.
 *
 * @param {ParentNode} [root]
 * @param {{ taal?: string, srKlasse?: string }} [options]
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

export function initKerncijfer(root = document, { taal = 'nl-NL', srKlasse = 'im-sr-only' } = {}) {
    if (minderBeweging() || zelfdeRoute() || alGetekend()) {
        return;
    }

    const format = new Intl.NumberFormat(taal);

    root.querySelectorAll('[data-im-tel]').forEach((node) => {
        if (node.dataset.imDoel !== undefined) {
            return;
        }
        const text = node.textContent.trim();
        if (!/^\d{1,3}(\.\d{3})*$|^\d+$/.test(text)) {
            return;
        }
        const target = Number(text.replace(/\./g, ''));
        const rect = node.getBoundingClientRect();
        if (target < 10 || rect.bottom <= 0 || rect.top >= window.innerHeight) {
            return;
        }
        node.dataset.imDoel = String(target);

        const exact = document.createElement('span');
        exact.className = srKlasse;
        exact.textContent = text;
        const moving = document.createElement('span');
        moving.setAttribute('aria-hidden', 'true');
        moving.style.fontVariantNumeric = 'tabular-nums';
        moving.textContent = format.format(0);
        node.replaceChildren(exact, moving);

        const start = performance.now();
        const step = (now) => {
            const progress = Math.min(1, (now - start) / DUUR);
            const eased = 1 - (1 - progress) ** 3;
            moving.textContent = progress < 1 ? format.format(Math.round(target * eased)) : text;
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    });
}
