/**
 * tabbladen · "Glijdende onderstreping" (see css/tabbladen.css).
 *
 * For every [data-im-tabbladen] holder in `root`: adds the underline (.im-tabbladen-streep) and keeps it under
 * the selected tab ([role="tab"][aria-selected="true"]) or the current link (a[aria-current="page"]). For a real
 * tablist it also runs the tabs: a click or Enter/Space selects, the arrow keys, Home and End move between tabs
 * (and select, as in the ARIA authoring practices for tabs with automatic activation), only the selected tab is
 * in the tab order, and the panels named by aria-controls are shown or hidden.
 *
 * On a change the underline first stretches over the old and the new tab, then shrinks onto the new one; under
 * reduced motion it jumps. It follows resizes (ResizeObserver) so it stays under its tab.
 *
 * Idempotent per holder; returns a cleanup that removes listeners, observers and the underline (the static
 * underline of the CSS takes over again). Aborting `signal` does the same.
 *
 * @param {ParentNode} [root]
 * @param {{ signal?: AbortSignal }} [options]
 * @returns {() => void}
 */
import { koppelEenmaal, minderBeweging, samen } from './basis.js';

const register = new WeakMap();
const INZET = 12;

/** A CSS time ("140ms", "0.14s") in milliseconds. */
function inMs(waarde, standaard) {
    const tekst = String(waarde).trim();
    const getal = Number.parseFloat(tekst);
    if (Number.isNaN(getal)) return standaard;
    return tekst.endsWith('ms') ? getal : (tekst.endsWith('s') ? getal * 1000 : getal);
}

function zetStreep(streep, tab) {
    if (!tab) {
        streep.style.setProperty('--im-streep-b', '0');
        return;
    }
    const inzet = Math.min(INZET, tab.offsetWidth / 4);
    streep.style.setProperty('--im-streep-x', `${tab.offsetLeft + inzet}px`);
    streep.style.setProperty('--im-streep-b', String(Math.max(0, tab.offsetWidth - 2 * inzet)));
}

function koppel(holder, signal) {
    return koppelEenmaal(register, holder, signal, (afbreken) => {
        const lijst = holder.querySelector('[role="tablist"]') ?? holder.querySelector('nav');
        if (!lijst) return;
        const isTablist = lijst.getAttribute('role') === 'tablist';
        const tabs = () => [...lijst.querySelectorAll(isTablist ? '[role="tab"]' : 'a')];
        const gekozen = () => tabs().find((tab) => (isTablist ? tab.getAttribute('aria-selected') === 'true' : tab.getAttribute('aria-current') === 'page')) ?? null;

        const streep = document.createElement('span');
        streep.className = 'im-tabbladen-streep';
        streep.setAttribute('aria-hidden', 'true');
        lijst.append(streep);
        holder.classList.add('is-gekoppeld');
        zetStreep(streep, gekozen());

        let timer = 0;
        afbreken.addEventListener('abort', () => {
            window.clearTimeout(timer);
            streep.remove();
            holder.classList.remove('is-gekoppeld');
        });

        const resize = new ResizeObserver(() => {
            if (!streep.classList.contains('is-glijdend')) zetStreep(streep, gekozen());
        });
        resize.observe(lijst);
        afbreken.addEventListener('abort', () => resize.disconnect());

        if (!isTablist) return;

        // Exactly one tab is selected and in the tab order; its panel is the only one shown.
        const markeer = (nieuw) => tabs().forEach((tab) => {
            const ja = tab === nieuw;
            tab.setAttribute('aria-selected', ja ? 'true' : 'false');
            tab.setAttribute('tabindex', ja ? '0' : '-1');
            const paneel = document.getElementById(tab.getAttribute('aria-controls') ?? '');
            if (paneel) paneel.hidden = !ja;
        });
        const eerst = gekozen() ?? tabs()[0] ?? null;
        markeer(eerst);
        zetStreep(streep, eerst);

        const kies = (nieuw) => {
            const oud = gekozen();
            if (!nieuw || nieuw === oud) return;
            markeer(nieuw);

            window.clearTimeout(timer);
            if (minderBeweging() || !oud) {
                streep.classList.remove('is-glijdend');
                zetStreep(streep, nieuw);
                return;
            }
            // Step 1: stretch over both tabs. Step 2: shrink onto the new one.
            const links = Math.min(oud.offsetLeft, nieuw.offsetLeft);
            const rechts = Math.max(oud.offsetLeft + oud.offsetWidth, nieuw.offsetLeft + nieuw.offsetWidth);
            const inzet = Math.min(INZET, oud.offsetWidth / 4, nieuw.offsetWidth / 4);
            streep.classList.add('is-glijdend');
            streep.style.setProperty('--im-streep-x', `${links + inzet}px`);
            streep.style.setProperty('--im-streep-b', String(rechts - links - 2 * inzet));
            const stap = inMs(getComputedStyle(streep).getPropertyValue('--immersie-duur-reactie'), 140);
            timer = window.setTimeout(() => {
                zetStreep(streep, nieuw);
                timer = window.setTimeout(() => streep.classList.remove('is-glijdend'), stap);
            }, stap);
        };

        lijst.addEventListener('click', (event) => {
            const tab = event.target.closest?.('[role="tab"]');
            if (tab && lijst.contains(tab) && tab.getAttribute('aria-disabled') !== 'true') kies(tab);
        }, { signal: afbreken });

        lijst.addEventListener('keydown', (event) => {
            const lijstTabs = tabs().filter((tab) => tab.getAttribute('aria-disabled') !== 'true');
            const nu = lijstTabs.indexOf(event.target);
            if (nu === -1) return;
            const verticaal = lijst.getAttribute('aria-orientation') === 'vertical';
            const vorige = verticaal ? 'ArrowUp' : 'ArrowLeft';
            const volgende = verticaal ? 'ArrowDown' : 'ArrowRight';
            let doel = null;
            if (event.key === volgende) doel = lijstTabs[(nu + 1) % lijstTabs.length];
            else if (event.key === vorige) doel = lijstTabs[(nu - 1 + lijstTabs.length) % lijstTabs.length];
            else if (event.key === 'Home') doel = lijstTabs[0];
            else if (event.key === 'End') doel = lijstTabs[lijstTabs.length - 1];
            if (!doel) return;
            event.preventDefault();
            doel.focus();
            kies(doel);
        }, { signal: afbreken });
    });
}

export function initTabbladen(root = document, { signal } = {}) {
    const holders = [];
    if (root instanceof Element && root.matches('[data-im-tabbladen]')) holders.push(root);
    holders.push(...root.querySelectorAll('[data-im-tabbladen]'));
    return samen(...holders.map((holder) => koppel(holder, signal)));
}
