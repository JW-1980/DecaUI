// Twee varianten met diepte voor Tooltip en uitlegpopover (ontwerpverkenning, geen implementatie in packages/ui).
// 1 Zwevende tooltip: knoppen op niveau 1 die bij aanwijzen naar niveau 2 oplichten, bel op niveau 3 met pijl.
// 2 Uitleg boven een sluier: de uitlegpopover legt de rest van de kaart onder een sluier; het veld ligt op niveau 2.
import { diepte } from "../runtime.mjs";

const D = "im-d-tooltip-";

const svg = {
  pen: `<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M4 16l1-4 8.5-8.5 3 3L8 15z"/><path d="M12 5l3 3"/></svg>`,
  kopie: `<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><rect x="7" y="7" width="9" height="9" rx="1.5"/><path d="M13 7V5a1.5 1.5 0 0 0-1.5-1.5H5A1.5 1.5 0 0 0 3.5 5v6.5A1.5 1.5 0 0 0 5 13h2"/></svg>`,
  prullenbak: `<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M4 6h12M8 6V4h4v2M6 6l.7 10h6.6L14 6"/></svg>`,
  info: `<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><circle cx="10" cy="10" r="8"/><path d="M10 9v5M10 6.2v.1"/></svg>`,
  kruis: `<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M4 4l8 8M12 4l-8 8"/></svg>`,
};

const knop = (id, label, icoon) =>
  `<span class="${D}w" data-dt-w><button type="button" class="${D}knop" aria-describedby="${id}" aria-label="${label}">${icoon}</button><span class="${D}bel" role="tooltip" id="${id}">${label}. <span class="${D}bel-i">__UITLEG__</span></span></span>`;
const rij = (id, label, icoon, uitleg, vast = false, plek = "") =>
  knop(id, label, icoon).replace("__UITLEG__", uitleg).replace(`class="${D}w"`, `class="${D}w${vast ? " " + D + "vast" : ""}${plek ? " " + plek : ""}"`);

export const css = `
.${D}scene { position: relative; width: 100%; min-width: 0; min-height: 190px; display: flex; align-items: center; justify-content: center; padding: 12px 6px; }

/* ---- Variant 1: zwevende tooltip ---- */
.${D}tafel { width: 100%; max-width: 330px; min-width: 0; padding: 62px 12px 14px; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface-low); box-shadow: inset 0 2px 4px rgba(15,42,92,.08); }
.${D}tafel-t { margin: 14px 0 0; font-size: .78rem; font-weight: 700; color: var(--on-surface-variant); text-align: center; }
.${D}balk { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; }
.${D}w { position: relative; display: inline-block; }
.${D}knop { position: relative; display: inline-grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); color: var(--primary); cursor: pointer; box-shadow: 0 1px 2px rgba(15,42,92,.10), 0 1px 3px rgba(15,42,92,.08); transition: transform .24s cubic-bezier(.2,.8,.2,1); }
.${D}knop::after { content: ""; position: absolute; inset: -1px; border-radius: inherit; box-shadow: 0 2px 4px rgba(15,42,92,.10), 0 4px 12px rgba(15,42,92,.14); opacity: 0; transition: opacity .24s ease; pointer-events: none; }
.${D}w:hover > .${D}knop, .${D}w:focus-within > .${D}knop, .${D}w.${D}vast > .${D}knop { transform: translateY(-2px); }
.${D}w:hover > .${D}knop::after, .${D}w:focus-within > .${D}knop::after, .${D}w.${D}vast > .${D}knop::after { opacity: 1; }
.${D}knop:active { transform: translateY(0); }
.${D}knop:active::after { opacity: 0; }
.${D}knop svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
.${D}knop:focus-visible, .${D}veld:focus-visible, .${D}term:focus-visible, .${D}sluit:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${D}bel { position: absolute; z-index: 5; left: 50%; --x: -50%; bottom: calc(100% + 12px); width: max-content; max-width: min(210px, 62vw); box-sizing: border-box; padding: 9px 11px; border: 1px solid transparent; border-radius: 8px; background: var(--on-surface); color: var(--surface-lowest); font-size: .8rem; font-weight: 600; line-height: 1.4; text-align: left; box-shadow: 0 4px 8px rgba(15,42,92,.10), 0 12px 28px rgba(15,42,92,.16); visibility: hidden; opacity: 0; transform: translate(var(--x), 6px) scale(.96); transform-origin: 50% 100%; transition: opacity .2s ease, visibility .2s, transform .3s cubic-bezier(.2,.8,.2,1); overflow-wrap: break-word; }
.${D}bel::before { content: ""; position: absolute; left: -8px; right: -8px; bottom: -14px; height: 14px; }
.${D}bel::after { content: ""; position: absolute; left: 50%; bottom: -5px; width: 8px; height: 8px; margin-left: -4px; background: var(--on-surface);  transform: rotate(45deg); border-radius: 0 0 2px 0; }
.${D}eerst > .${D}bel { left: 0; --x: 0px; transform-origin: 22px 100%; }
.${D}eerst > .${D}bel::after { left: 22px; }
.${D}laatst > .${D}bel { left: auto; right: 0; --x: 0px; transform-origin: calc(100% - 22px) 100%; }
.${D}laatst > .${D}bel::after { left: auto; right: 22px; margin-left: 0; margin-right: -4px; }
.${D}bel-i { display: block; margin-top: 2px; font-weight: 500; opacity: .85; }
.${D}w:hover > .${D}bel, .${D}w:focus-within > .${D}bel, .${D}scene:not([data-dt-weg]):not([data-dt-aan]) .${D}w.${D}vast > .${D}bel { visibility: visible; opacity: 1; transform: translate(var(--x), 0) scale(1); }
.${D}scene[data-dt-weg] .${D}bel { visibility: hidden; opacity: 0; }
.${D}scene[data-dt-weg] .${D}knop { transform: none; }
.${D}scene[data-dt-weg] .${D}knop::after { opacity: 0; }
.${D}scene[data-dt-aan] .${D}w.${D}vast:not(:hover):not(:focus-within) > .${D}bel { visibility: hidden; opacity: 0; }
.${D}scene[data-dt-aan] .${D}w.${D}vast:not(:hover):not(:focus-within) > .${D}knop { transform: none; }
.${D}scene[data-dt-aan] .${D}w.${D}vast:not(:hover):not(:focus-within) > .${D}knop::after { opacity: 0; }

/* ---- Variant 2: uitleg boven een sluier ---- */
.${D}kaart { position: relative; isolation: isolate; width: 100%; max-width: 340px; min-width: 0; padding: 14px; border: 1px solid var(--outline-variant); border-radius: 14px; background: var(--surface-lowest); box-shadow: 0 1px 2px rgba(15,42,92,.08), 0 1px 3px rgba(15,42,92,.08); }
.${D}kaart::after { content: ""; position: absolute; inset: 0; z-index: 1; border-radius: inherit; background: linear-gradient(color-mix(in srgb, var(--surface-lowest) 32%, transparent), color-mix(in srgb, var(--surface-lowest) 32%, transparent)), rgba(15,42,92,.10); opacity: 0; transition: opacity .3s ease; pointer-events: none; }
.${D}kaart[data-open]::after { opacity: 1; }
.${D}kaart-t { margin: 0 0 10px; font-size: .95rem; }
.${D}veldrij { position: relative; margin-top: 10px; }
.${D}kaart[data-open] .${D}veldrij.${D}hoog { z-index: 2; }
.${D}lab { display: flex; align-items: center; flex-wrap: wrap; gap: 2px 4px; margin-bottom: 4px; font-size: .78rem; font-weight: 700; color: var(--on-surface-variant); }
.${D}term { position: relative; display: inline-flex; align-items: center; gap: 4px; min-height: 28px; padding: 0 4px; border: 0; border-radius: 6px; background: transparent; color: var(--primary); font: inherit; font-weight: 700; cursor: pointer; text-decoration: underline dotted; text-underline-offset: 4px; }
.${D}term::before { content: ""; position: absolute; inset: -8px -4px; }
.${D}term svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
.${D}veld { white-space: nowrap; display: block; box-sizing: border-box; width: 100%; min-height: 44px; padding: 10px 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); color: var(--on-surface); font-size: .9rem; box-shadow: inset 0 2px 3px rgba(15,42,92,.08); }
.${D}veld { position: relative; transition: transform .3s cubic-bezier(.2,.8,.2,1); }
.${D}veld::after { content: ""; position: absolute; inset: -1px; border-radius: inherit; box-shadow: 0 2px 4px rgba(15,42,92,.10), 0 4px 12px rgba(15,42,92,.14); opacity: 0; transition: opacity .3s ease; pointer-events: none; }
.${D}kaart[data-open] .${D}hoog .${D}veld { background: var(--surface-lowest); border-color: var(--primary); box-shadow: none; transform: translateY(-2px); }
.${D}kaart[data-open] .${D}hoog .${D}veld::after { opacity: 1; }
.${D}paneel { position: absolute; z-index: 4; left: 0; right: 0; top: calc(100% + 12px); box-sizing: border-box; padding: 12px 44px 12px 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); color: var(--on-surface); font-size: .84rem; line-height: 1.45; box-shadow: 0 4px 8px rgba(15,42,92,.08), 0 12px 28px rgba(15,42,92,.14); transform-origin: 28px -8px; animation: ${D}uit .34s cubic-bezier(.2,.8,.2,1) both; }
.${D}paneel[hidden] { display: none; }
.${D}paneel::before { content: ""; position: absolute; top: -6px; left: 22px; width: 10px; height: 10px; background: var(--surface-lowest); border-left: 1px solid var(--outline-variant); border-top: 1px solid var(--outline-variant); transform: rotate(45deg); border-radius: 2px 0 0 0; box-shadow: -2px -2px 4px rgba(15,42,92,.06); }
.${D}paneel strong { display: block; margin-bottom: 4px; font-size: .88rem; }
.${D}paneel span { display: block; color: var(--on-surface-variant); }
.${D}sluit { position: absolute; top: 0; right: 0; display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 0; border-radius: 8px; background: transparent; color: var(--on-surface-variant); cursor: pointer; }
.${D}sluit:hover { background: var(--surface-low); color: var(--on-surface); }
.${D}sluit svg { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; }
.${D}ruimte { height: 128px; }
.${D}onder { display: block; margin-top: 10px; min-height: 44px; padding: 10px 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); font-size: .9rem; box-shadow: inset 0 2px 3px rgba(15,42,92,.08); }
/* Donker thema: het paneel (niveau 3) is een lichter vlak met een lichte bovenrand, want een schaduw valt daar weg. */
:root[data-theme="dark"] .${D}paneel { background: var(--surface-high); border-top-color: color-mix(in srgb, var(--on-surface) 28%, var(--outline-variant)); }
:root[data-theme="dark"] .${D}paneel::before { background: var(--surface-high); border-left-color: color-mix(in srgb, var(--on-surface) 28%, var(--outline-variant)); border-top-color: color-mix(in srgb, var(--on-surface) 28%, var(--outline-variant)); }
@keyframes ${D}uit { from { opacity: 0; transform: translateY(-6px) scale(.96); } to { opacity: 1; transform: none; } }
@media (max-width: 380px) { .${D}ruimte { height: 158px; } .${D}scene { padding: 8px 0; } .${D}kaart { padding: 12px; } .${D}tafel { padding-left: 8px; padding-right: 8px; } }
@media (prefers-reduced-motion: reduce) { .${D}bel, .${D}knop, .${D}knop::after, .${D}kaart::after, .${D}veld, .${D}veld::after { transition: none; } .${D}paneel { animation: none; } }
`;

export const js = `(() => {
  const S = ".${D}scene";
  const scene = (el) => (el && el.closest ? el.closest(S) : null);
  const open = new Set();
  const hover = new Set();
  const zet = (sc, aan, terug) => {
    const k = sc.querySelector("[data-dt-knop]");
    if (!k) return;
    if (aan) open.add(sc); else open.delete(sc);
    const p = sc.querySelector("[data-dt-paneel]");
    const kaart = sc.querySelector(".${D}kaart");
    k.setAttribute("aria-expanded", String(aan));
    if (p) p.hidden = !aan;
    if (kaart) { if (aan) kaart.setAttribute("data-open", ""); else kaart.removeAttribute("data-open"); }
    if (!aan && terug) k.focus({ preventScroll: true });
  };
  const registreer = () => document.querySelectorAll("${"." + D}scene [data-dt-knop][aria-expanded='true']").forEach((k) => open.add(scene(k)));
  registreer();
  document.addEventListener("DOMContentLoaded", registreer);
  document.addEventListener("click", (e) => {
    const t = e.target;
    open.forEach((o) => { if (!(scene(t) === o && t.closest && t.closest("[data-dt-knop],[data-dt-paneel]"))) zet(o, false, false); });
    const sc = scene(t);
    if (!sc) return;
    const k = sc.querySelector("[data-dt-knop]");
    if (!k) { sc.removeAttribute("data-dt-weg"); return; }
    if (e.target.closest("[data-dt-knop]")) zet(sc, k.getAttribute("aria-expanded") !== "true", false);
    else if (e.target.closest("[data-dt-sluit]")) zet(sc, false, true);
    else if (!e.target.closest("[data-dt-paneel]")) zet(sc, false, false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    hover.forEach((h) => {
      if (h.querySelector(".${D}w:hover, .${D}w:focus-within")) h.setAttribute("data-dt-weg", ""); else hover.delete(h);
    });
    const sc = scene(e.target);
    if (!sc) return;
    const k = sc.querySelector("[data-dt-knop]");
    if (k) { if (k.getAttribute("aria-expanded") === "true") zet(sc, false, true); }
    else sc.setAttribute("data-dt-weg", "");
  });
  const aan = (e) => {
    const sc = scene(e.target);
    if (!sc || sc.querySelector("[data-dt-knop]")) return;
    const w = e.target.closest("[data-dt-w]");
    if (w && e.relatedTarget && w.contains(e.relatedTarget)) return;
    hover.add(sc);
    sc.removeAttribute("data-dt-weg");
    if (e.target.closest("[data-dt-w]")) sc.setAttribute("data-dt-aan", "");
  };
  document.addEventListener("pointerover", aan);
  document.addEventListener("focusin", aan);
  document.addEventListener("im-herspeel", (e) => {
    const sc = e.target && e.target.querySelector ? e.target.querySelector(S) : null;
    if (!sc) return;
    sc.removeAttribute("data-dt-weg");
    sc.removeAttribute("data-dt-aan");
    if (sc.querySelector("[data-dt-knop]")) { zet(sc, false, false); requestAnimationFrame(() => zet(sc, true, false)); }
  });
})();`;

const v1 = `<div class="${D}scene"><div class="${D}tafel"><div class="${D}balk">${rij(`${D}t1`, "Factuur bewerken", svg.pen, "Alleen mogelijk zolang het een concept is.", false, D + "eerst")}${rij(`${D}t2`, "Factuur dupliceren", svg.kopie, "De kopie wordt een nieuw concept.", true)}${rij(`${D}t3`, "Factuur verwijderen", svg.prullenbak, "Een verstuurde factuur corrigeer je met een creditnota.", false, D + "laatst")}</div><p class="${D}tafel-t">Factuur F-2026-0142 · concept</p></div></div>`;

const v2 = `<div class="${D}scene"><div class="${D}kaart" data-open><h5 class="${D}kaart-t">Inkoopfactuur boeken</h5>
<div class="${D}veldrij"><span class="${D}lab">Leverancier</span><span class="${D}veld">Van Dijk Kantoorartikelen</span></div>
<div class="${D}veldrij ${D}hoog"><span class="${D}lab"><button type="button" class="${D}term" data-dt-knop aria-expanded="true" aria-controls="${D}p1">Kostenplaats${svg.info}</button></span><span class="${D}veld">Verkoop &amp; marketing</span><div class="${D}paneel" id="${D}p1" role="group" aria-label="Kostenplaats" data-dt-paneel><strong>Kostenplaats</strong><span>Een afdeling of project waaraan je kosten toerekent. Handig voor een overzicht per afdeling; niet verplicht.</span><button type="button" class="${D}sluit" data-dt-sluit aria-label="Uitleg sluiten">${svg.kruis}</button></div></div>
<div class="${D}ruimte"></div>
</div></div>`;

export const varianten = [
  diepte("Zwevende tooltip", v1, "De knoppen liggen op niveau 1 en tillen bij aanwijzen of focus op naar niveau 2; de bel zweeft op niveau 3 met een pijl en een zachte schaduw van boven. De schaduw staat vooraf op een laag die alleen in helderheid verandert. Escape sluit de bel (WCAG 1.4.13). Gebruik dit voor korte beschrijvingen bij pictogramknoppen."),
  diepte("Uitleg boven een sluier", v2, "Een uitlegpopover legt de rest van de kaart onder een lichte sluier: het veld ligt op niveau 2 en het paneel op niveau 3, terwijl de andere velden verzonken blijven. Klik buiten het paneel, op de sluitknop of Escape sluit; de focus keert terug naar de term. Gebruik dit voor langere uitleg die je bewust opent."),
];
