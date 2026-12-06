// Chip met diepte: twee varianten op de filterchip van nieuw/chip.mjs (zelfde maat: 36 px hoog, pil, 0,88 rem).
import { diepte } from "../runtime.mjs";

const D = "im-d-chip-";
const stip = (l, aan = false, n = "") =>
  `<button type="button" class="${D}c" aria-pressed="${aan}" data-im-wissel data-im-d-chip><span class="${D}v" aria-hidden="true">✓</span><span class="${D}l">${l}</span>${n ? `<span class="${D}n">${n}</span>` : ""}</button>`;
const rij = (label, items) => `<ul class="${D}rij" aria-label="${label}">${items.map((i) => `<li class="${D}li">${i}</li>`).join("")}</ul>`;

export const css = `
.${D}pod { width: 100%; max-width: 340px; min-width: 0; padding: 14px 10px 26px; }
.${D}rij { display: flex; flex-wrap: wrap; gap: 12px 10px; min-width: 0; max-width: 100%; margin: 0; padding: 0; list-style: none; }
.${D}li { display: flex; min-width: 0; max-width: 100%; }
.${D}c { position: relative; isolation: isolate; display: inline-flex; align-items: center; gap: 6px; min-width: 0; max-width: 100%; min-height: 36px; padding: 0 12px; border: 1px solid var(--outline); border-radius: 999px; background: var(--surface-lowest); color: var(--on-surface); font: inherit; font-size: .88rem; font-weight: 500; line-height: 1.2; cursor: pointer;
  transition: transform .25s cubic-bezier(.2,.8,.2,1), background-color .25s, border-color .25s, color .25s; }
.${D}c::before { content: ""; position: absolute; inset: -4px -2px; }
.${D}c::after { content: ""; position: absolute; inset: -1px; z-index: -1; border-radius: inherit; pointer-events: none; opacity: 0; transition: opacity .25s cubic-bezier(.2,.8,.2,1); }
.${D}l { min-width: 0; overflow-wrap: break-word; }
.${D}v { display: none; flex: none; font-weight: 700; }
.${D}c[aria-pressed="true"] .${D}v { display: inline; }
.${D}n { flex: none; min-width: 20px; padding: 1px 6px; white-space: nowrap; border-radius: 999px; background: var(--surface-high); color: var(--on-surface-variant); font-size: .74rem; font-weight: 700; text-align: center; font-variant-numeric: tabular-nums; }
.${D}c[aria-pressed="true"] .${D}n { background: var(--primary); color: #fff; }
.${D}c:focus-visible { outline: 3px solid var(--secondary); outline-offset: 3px; }
.${D}status { margin: 14px 0 0; min-height: 1.3em; font-size: .8rem; color: var(--on-surface-variant); }
/* 1. Opgetild en ingedrukt: rust niveau 1, aanwijzen niveau 2, gekozen blijft iets opgetild, klikken drukt in */
.${D}op .${D}c { box-shadow: 0 1px 2px rgba(15,42,92,.12), 0 1px 3px rgba(15,42,92,.08); }
.${D}op .${D}c::after { box-shadow: 0 2px 4px rgba(15,42,92,.12), 0 4px 12px rgba(15,42,92,.16); }
.${D}op .${D}c:hover, .${D}op .${D}c:focus-visible { transform: translateY(-1px); }
.${D}op .${D}c:hover::after, .${D}op .${D}c:focus-visible::after { opacity: 1; }
.${D}op .${D}c[aria-pressed="true"] { transform: translateY(-2px); background: var(--surface-container); border-color: #6f93ec; color: var(--primary);
  box-shadow: 0 2px 4px rgba(15,42,92,.12), 0 4px 12px rgba(15,42,92,.14); }
.${D}op .${D}c:active { transform: translateY(1px); box-shadow: inset 0 2px 3px rgba(15,42,92,.2); transition-duration: .06s; }
.${D}op .${D}c:active::after { opacity: 0; transition: none; }
.${D}op .${D}c.${D}demo { animation: ${D}til 2.4s cubic-bezier(.2,.8,.2,1) .5s 1 backwards; }
.${D}op .${D}c.${D}demo::after { animation: ${D}schaduw 2.4s cubic-bezier(.2,.8,.2,1) .5s 1 backwards; }
@keyframes ${D}til { 0%, 100% { transform: none; } 25%, 50% { transform: translateY(-1px); } 62%, 76% { transform: translateY(1px); } }
@keyframes ${D}schaduw { 0%, 100% { opacity: 0; } 25%, 50% { opacity: 1; } 60%, 78% { opacity: 0; } }
/* 2. Verzonken goot: ongekozen chips liggen in de goot, een gekozen chip komt eruit omhoog */
.${D}goot { padding: 12px 10px 14px; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface-low); box-shadow: inset 0 2px 4px rgba(15,42,92,.1), inset 0 1px 1px rgba(15,42,92,.08); }
.${D}goot .${D}c { background: var(--surface-low); border-color: var(--outline-variant); color: var(--on-surface-variant); box-shadow: inset 0 1px 2px rgba(15,42,92,.12); }
.${D}goot .${D}c::after { box-shadow: 0 2px 4px rgba(15,42,92,.12), 0 4px 12px rgba(15,42,92,.14); }
.${D}goot .${D}c:hover:not([aria-pressed="true"]) { color: var(--on-surface); border-color: var(--outline); }
.${D}goot .${D}c[aria-pressed="true"] { transform: translateY(-3px); background: var(--surface-lowest); border-color: #6f93ec; color: var(--primary); }
.${D}goot .${D}c[aria-pressed="true"]::after { opacity: 1; }
/* oppakken: iets groter en de hogere schaduw van niveau 3, ook voor een ongekozen chip */
.${D}goot .${D}c:active { transform: translateY(-2px) scale(1.03); }
.${D}goot .${D}c[aria-pressed="true"]:active { transform: translateY(-4px) scale(1.03); }
.${D}goot .${D}c:active::after { box-shadow: 0 4px 8px rgba(15,42,92,.1), 0 12px 28px rgba(15,42,92,.14); opacity: 1; }
/* Donker thema: de schaduw valt weg, dus de hoogte blijft zichtbaar als lichtere rand en lichter vlak */
:root[data-theme="dark"] .${D}op .${D}c { border-color: var(--outline); }
:root[data-theme="dark"] .${D}goot { border-color: var(--outline); }
:root[data-theme="dark"] .${D}goot .${D}c[aria-pressed="true"] { background: var(--surface-container); }
:root[data-theme="dark"] .${D}c[aria-pressed="true"], :root[data-theme="dark"] .${D}op .${D}c[aria-pressed="true"], :root[data-theme="dark"] .${D}goot .${D}c[aria-pressed="true"] { border-color: var(--primary); }
@media (prefers-reduced-motion: reduce) { .${D}c, .${D}c::after { transition: none; } .${D}demo, .${D}demo::after { animation: none !important; } }
`;

export const js = `
(() => {
  // Een klik meldt het aantal gekozen filters in tekst, zodat de diepte nooit het enige teken is.
  const tel = (fig) => {
    const s = fig.querySelector(".${D}status");
    if (!s) return;
    const n = fig.querySelectorAll('.${D}c[aria-pressed="true"]').length;
    s.textContent = n === 0 ? "Geen filters gekozen: " + (fig.querySelector("[data-leeg]") || {dataset: {}}).dataset.leeg + " worden getoond." : n === 1 ? "1 filter gekozen." : n + " filters gekozen.";
  };
  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest("[data-im-d-chip]");
    const fig = k && k.closest("figure");
    if (fig) requestAnimationFrame(() => tel(fig));
  });
  document.addEventListener("im-herspeel", (e) => {
    const fig = e.target;
    if (!fig.querySelector || !fig.querySelector(".${D}status")) return;
    fig.querySelectorAll(".${D}demo").forEach((el) => { el.classList.remove("${D}demo"); void el.offsetWidth; el.classList.add("${D}demo"); });
  });
})();
`;

export const varianten = [
  diepte(
    "Opgetild en ingedrukt",
    `<div class="${D}pod ${D}op" data-leeg="alle facturen">${rij("Filter op status", [stip("Concept", false, "4").replace(`class="${D}c"`, `class="${D}c ${D}demo"`), stip("Openstaand", true, "7"), stip("Betaald", false, "12"), stip("Verlopen", false, "2")])}<p class="${D}status" role="status">1 filter gekozen.</p></div>`,
    "In rust ligt elke chip op niveau 1 met een korte contactschaduw. Bij aanwijzen of focus komt hij 1 px omhoog met de brede schaduw van niveau 2; een gekozen chip blijft 2 px opgetild, met vinkje en tekst. Klikken drukt de chip 1 px in met een binnenschaduw. De hogere schaduw staat vooraf op een pseudo-element, alleen transform en opacity bewegen. De keuze staat ook als tekst onder de chips. Gebruik dit voor filterchips in lijsten en rapporten.",
  ),
  diepte(
    "Verzonken goot",
    `<div class="${D}pod" data-leeg="alle documenten"><div class="${D}goot">${rij("Filter op soort", [stip("Verkoop", true), stip("Inkoop"), stip("Creditnota", false, "3"), stip("Offerte")])}</div><p class="${D}status" role="status">1 filter gekozen.</p></div>`,
    "De filterbalk is een verzonken goot met een binnenschaduw bovenaan. Ongekozen chips liggen vlak in de goot, een gekozen chip komt 3 px omhoog uit de goot met niveau 2 en een lichter vlak, vinkje en tekst. Bij het indrukken wordt een chip iets groter en krijgt hij de hogere schaduw van niveau 3, als opgepakt. Alleen transform en opacity bewegen. De keuze staat ook als tekst onder de goot. Gebruik dit voor een filterbalk boven een tabel.",
  ),
];
