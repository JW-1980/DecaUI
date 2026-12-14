/**
 * toast · "Stapel met diepte" (see css/toast.css).
 *
 * One stack for every short notice. A new toast slides in front; older ones lie behind it and are inert until
 * the stack fans out on hover or focus, which also pauses every timer (WCAG 2.2.1). At most three are kept.
 * The stack holds a polite live region that is in the page before any text arrives: render
 * <div class="im-toaststapel" data-im-toaststapel><div data-im-toast-beleefd aria-live="polite"></div></div>
 * early in <body>, or let this module mount it. Errors sit next to that region, not inside it. Only success and info close by themselves (5 s); an error gets role="alert" and stays, and so does a toast
 * with a link or action, which always has a close button.
 * Self-contained: adopt server-rendered notices with adopteer(), or create one with toon().
 *
 * The close button's label defaults to standaardTeksten.meldingSluiten (teksten.js). A host with other texts
 * sets its own default once with stelToastIn({ sluitLabel }) (initImmersief() does that from its `teksten`), or
 * passes sluitLabel per call.
 */
import { standaardTeksten } from './teksten.js';

const DUUR = 5000;
const MAX = 3;
let stapel = null;
let beleefd = null;
let volgnummer = 0;
const timers = new Map();
let standaardSluitLabel = standaardTeksten.meldingSluiten;

/**
 * Set the stack-wide defaults.
 * @param {{ sluitLabel?: string }} instellingen
 */
export function stelToastIn({ sluitLabel } = {}) {
    if (typeof sluitLabel === 'string' && sluitLabel.trim() !== '') standaardSluitLabel = sluitLabel;
}

function houder() {
    if (stapel?.isConnected) return stapel;

    stapel = document.querySelector('[data-im-toaststapel]');
    if (!stapel) {
        stapel = document.createElement('div');
        stapel.className = 'im-toaststapel';
        stapel.dataset.imToaststapel = '';
        // Early in the page, right after a skip link when there is one: not at the end of <body>.
        const anker = document.querySelector('.im-sla-over-link');
        if (anker?.parentElement === document.body) {
            anker.after(stapel);
        } else {
            document.body.prepend(stapel);
        }
    }
    // Two regions in one visual stack: ordinary notices in a polite live region, errors (role="alert") next to
    // it, so an alert is not announced a second time by a surrounding live region.
    beleefd = stapel.querySelector('[data-im-toast-beleefd]');
    if (!beleefd) {
        beleefd = document.createElement('div');
        beleefd.dataset.imToastBeleefd = '';
        beleefd.append(...stapel.childNodes);
        stapel.append(beleefd);
    }
    beleefd.setAttribute('aria-live', 'polite');
    stapel.removeAttribute('aria-live');
    if (stapel.dataset.imKlaar === 'ja') return stapel;
    stapel.dataset.imKlaar = 'ja';

    const open = () => {
        stapel.classList.add('is-open');
        orden();
        timers.forEach((timer) => timer.pauze());
    };
    const dicht = () => {
        if (stapel.matches(':hover') || stapel.contains(document.activeElement)) return;
        stapel.classList.remove('is-open');
        orden();
        timers.forEach((timer) => timer.verder());
    };
    stapel.addEventListener('pointerenter', open);
    stapel.addEventListener('pointerleave', dicht);
    stapel.addEventListener('focusin', open);
    stapel.addEventListener('focusout', () => window.setTimeout(dicht, 0));
    stapel.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape') return;
        const toast = event.target.closest?.('.im-toast');
        if (toast) sluit(toast);
    });

    return stapel;
}

/** Toasts oldest first, across both regions. */
function opVolgorde() {
    return [...stapel.querySelectorAll('.im-toast:not(.is-weg)')].sort((a, b) => Number(a.dataset.imVolg ?? 0) - Number(b.dataset.imVolg ?? 0));
}

/** The newest toast is in front (place 0); the ones behind it are inert while the stack is closed. */
function orden() {
    if (!stapel) return;
    const toasts = opVolgorde();
    const open = stapel.classList.contains('is-open');
    toasts.forEach((toast, index) => {
        const plek = toasts.length - 1 - index;
        toast.style.setProperty('--im-plek', String(plek));
        toast.style.zIndex = String(index + 1);
        const achter = plek > 0 && !open;
        toast.toggleAttribute('data-im-achter', achter);
        toast.inert = achter;
    });
}

function klok(toast, duur) {
    let rest = duur;
    let start = 0;
    let id = 0;
    const timer = {
        verder() {
            if (id !== 0 || rest <= 0) return;
            start = Date.now();
            id = window.setTimeout(() => sluit(toast), rest);
        },
        pauze() {
            if (id === 0) return;
            window.clearTimeout(id);
            id = 0;
            rest -= Date.now() - start;
        },
    };
    timers.set(toast, timer);
    if (!stapel?.classList.contains('is-open')) timer.verder();
}

export function sluit(toast) {
    if (!toast.isConnected || toast.classList.contains('is-weg')) return;
    timers.get(toast)?.pauze();
    timers.delete(toast);
    const hadFocus = toast.contains(document.activeElement);
    toast.classList.add('is-weg');
    orden();
    // Gone when the exit has finished; the timeout covers reduced motion and a hidden tab, where no event comes.
    let weg = false;
    const ruim = () => {
        if (weg) return;
        weg = true;
        toast.remove();
        if (stapel && stapel.querySelector('.im-toast') === null) stapel.classList.remove('is-open');
        if (hadFocus) stapel?.querySelector('.im-toast button, .im-toast a')?.focus();
    };
    toast.addEventListener('transitionend', (event) => {
        if (event.target === toast) ruim();
    });
    window.setTimeout(ruim, 400);
}

/** True for a toast that carries its own link or action (the close button does not count). */
function heeftActie(toast) {
    return [...toast.querySelectorAll('a[href], button')].some((node) => !node.matches('[data-im-toast-sluit]'));
}

function sluitknop(toast, label) {
    const knop = document.createElement('button');
    knop.type = 'button';
    knop.className = 'im-toast-sluit';
    knop.dataset.imToastSluit = '';
    knop.setAttribute('aria-label', label);
    knop.textContent = '×';
    knop.addEventListener('click', () => sluit(toast));
    toast.append(knop);
}

function plaats(toast, duur) {
    houder();
    const doel = toast.getAttribute('role') === 'alert' ? stapel : beleefd;
    toast.dataset.imVolg = String(++volgnummer);
    if (toast.parentElement !== doel) doel.append(toast);
    const toasts = opVolgorde();
    toasts.slice(0, Math.max(0, toasts.length - MAX)).forEach(sluit);
    orden();
    if (duur > 0) klok(toast, duur);
}

/**
 * Take a notice that the server rendered into the stack.
 * @param {HTMLElement} toast
 * @param {{ duur?: number, sluitknop?: string, tekst?: string, sluitLabel?: string }} [options]
 *        duur in ms for success and info; an error ([role="alert"] or [data-im-soort="fout"]) and a toast with a
 *        link or action never close by themselves. tekst: selector of the text node holder, whose text is put
 *        back after mounting so the live region announces it.
 */
export function adopteer(toast, { duur = DUUR, sluitknop: sluitSelector = '', tekst = '', sluitLabel = standaardSluitLabel } = {}) {
    toast.classList.add('im-toast');
    const fout = toast.getAttribute('role') === 'alert' || toast.dataset.imSoort === 'fout';
    // The polite region announces it; a second role="status" inside it would be read twice.
    if (!fout) toast.removeAttribute('role');

    const eigenKnop = sluitSelector !== '' ? toast.querySelector(sluitSelector) : null;
    if (eigenKnop) {
        eigenKnop.dataset.imToastSluit = '';
        eigenKnop.addEventListener('click', () => sluit(toast));
    }
    const blijft = fout || heeftActie(toast);
    if (blijft && !eigenKnop) sluitknop(toast, sluitLabel);

    plaats(toast, blijft ? 0 : duur);

    const houderTekst = tekst !== '' ? toast.querySelector(tekst) : null;
    if (houderTekst) {
        const kinderen = [...houderTekst.childNodes];
        houderTekst.replaceChildren();
        window.setTimeout(() => houderTekst.append(...kinderen), 60);
    }
}

/**
 * Show a new notice.
 * @param {string} tekst
 * @param {{ duur?: number, sluitLabel?: string, sleutel?: string, soort?: 'succes'|'info'|'fout' }} [options]
 *        sleutel: a new toast with the same key replaces the previous one instead of stacking.
 *        soort 'fout': role="alert", stays until closed.
 * @returns {HTMLElement}
 */
export function toon(tekst, { duur = DUUR, sluitLabel = standaardSluitLabel, sleutel = '', soort = 'info' } = {}) {
    const doel = houder();
    if (sleutel !== '') {
        doel.querySelectorAll(`.im-toast[data-im-sleutel="${CSS.escape(sleutel)}"]`).forEach((oud) => {
            timers.get(oud)?.pauze();
            timers.delete(oud);
            oud.remove();
        });
    }

    const toast = document.createElement('div');
    toast.className = 'im-toast';
    toast.dataset.imSoort = soort;
    if (soort === 'fout') toast.setAttribute('role', 'alert');
    if (sleutel !== '') toast.dataset.imSleutel = sleutel;

    const inhoud = document.createElement('span');
    inhoud.style.flex = '1';
    toast.append(inhoud);
    sluitknop(toast, sluitLabel);
    plaats(toast, soort === 'fout' ? 0 : duur);
    // The text arrives after the toast is in the live region, so it is announced once.
    inhoud.textContent = tekst;

    return toast;
}
