// Aanvullende immersieve varianten van Schakelaar (kandidaat-component). Klassen: .im-x-schakelaar-
// Bouwt op de catalogusklassen .nw-sw, .nw-spoor en .nw-knop; data-im-wissel wisselt aria-checked.
import { variant } from "../runtime.mjs";

const p = "im-x-schakelaar-";
const zacht = "cubic-bezier(.2,.8,.2,1)";

export const css = `
.${p}sw .nw-knop { transition: transform .4s ${zacht}; }
.${p}sw .nw-spoor { transition: background-color .4s ${zacht}, border-color .4s ${zacht}; }
/* 1. Standtekst */
.${p}stand { position: relative; display: inline-grid; min-width: 2.6em; color: var(--on-surface-variant); font-size: .85rem; }
.${p}stand > span { grid-area: 1 / 1; transition: opacity .35s ease, transform .45s ${zacht}; }
.${p}stand .${p}aan { opacity: 0; transform: translateY(6px); color: var(--primary); font-weight: 600; }
.${p}sw[aria-checked="true"] .${p}stand .${p}aan { opacity: 1; transform: none; }
.${p}sw[aria-checked="true"] .${p}stand .${p}uit { opacity: 0; transform: translateY(-6px); }
/* 2. Pictogram in de knop */
.${p}ico .nw-knop { position: relative; width: 18px; height: 18px; margin-left: 1px; }
.${p}ico .nw-spoor { width: 46px; height: 26px; }
.${p}ico[aria-checked="true"] .nw-knop { transform: translateX(20px); }
.${p}ico .nw-knop::before, .${p}ico .nw-knop::after { position: absolute; inset: 0; display: grid; place-items: center; font-size: .66rem; font-weight: 800; line-height: 1; transition: opacity .3s ease, transform .45s ${zacht}; }
.${p}ico .nw-knop::before { content: "✕"; color: var(--outline); }
.${p}ico .nw-knop::after { content: "✓"; color: var(--primary); opacity: 0; transform: rotate(-90deg) scale(.6); }
.${p}ico[aria-checked="true"] .nw-knop::before { opacity: 0; transform: rotate(90deg) scale(.6); }
.${p}ico[aria-checked="true"] .nw-knop::after { opacity: 1; transform: none; }
/* 3. Opgeslagen */
.${p}rij { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; }
.${p}opgeslagen { display: inline-flex; align-items: center; gap: 4px; font-size: .78rem; color: var(--succes-tekst); opacity: 0; transform: translateX(-4px); transition: opacity .4s ease, transform .45s ${zacht}; }
.${p}opgeslagen.${p}zie { opacity: 1; transform: none; }
.${p}opgeslagen svg { width: 14px; height: 14px; }
.${p}opgeslagen path { stroke-dasharray: 16; stroke-dashoffset: 16; }
.${p}opgeslagen.${p}zie path { stroke-dashoffset: 0; transition: stroke-dashoffset .45s ${zacht} .1s; }
/* 4. Uitgeschakeld */
.${p}vak { display: grid; justify-items: start; gap: 6px; max-width: 320px; text-align: left; }
.${p}vak .nw-sw[aria-disabled="true"] { opacity: .55; cursor: not-allowed; }
.${p}reden { display: inline-flex; align-items: center; gap: 6px; font-size: .8rem; color: var(--on-surface-variant); }
.${p}reden button { display: inline-grid; place-items: center; width: 24px; height: 24px; padding: 0; border: 1px solid var(--outline); border-radius: 50%; background: #fff; color: var(--primary); font: 700 .72rem var(--font); cursor: pointer; position: relative; }
.${p}reden button::after { content: ""; position: absolute; inset: -10px; }
.${p}waarom { margin: 0; padding: 8px 10px; border-radius: 6px; background: var(--surface-low); font-size: .8rem; overflow-wrap: anywhere; opacity: 0; transform: translateY(-3px); transition: opacity .4s ease, transform .45s ${zacht}; }
.${p}sw:focus-visible ~ .${p}waarom, .${p}vak.${p}toon .${p}waarom { opacity: 1; transform: none; }
/* 5. Groep */
.${p}groep { width: 100%; max-width: 320px; margin: 0; padding: 8px 12px; border: 1px solid var(--outline-variant); border-radius: 10px; text-align: left; }
.${p}groep legend { padding: 0 4px; font-weight: 700; font-size: .86rem; }
.${p}kind { display: block; padding-left: 22px; }
.${p}groep .nw-sw-tekst { text-align: left; }
.${p}kind .nw-sw { transition-delay: calc(var(--i) * 90ms); }
.${p}kind .nw-knop, .${p}kind .nw-spoor { transition-delay: calc(var(--i) * 90ms); }
@media (prefers-reduced-motion: reduce) { .${p}sw .nw-knop, .${p}sw .nw-spoor, .${p}stand > span, .${p}ico .nw-knop::before, .${p}ico .nw-knop::after, .${p}opgeslagen, .${p}opgeslagen path, .${p}waarom, .${p}kind .nw-sw { transition: none !important; } }
`;

export const js = `
(() => {
  const P = "${p}";
  document.addEventListener("click", (e) => {
    const sw = e.target.closest && e.target.closest("." + P + "bewaar");
    if (sw) {
      const o = sw.closest("." + P + "rij").querySelector("." + P + "opgeslagen");
      o.classList.remove(P + "zie"); void o.offsetWidth; o.classList.add(P + "zie");
      o.querySelector("span").textContent = "Opgeslagen: " + (sw.getAttribute("aria-checked") === "true" ? "aan" : "uit");
      clearTimeout(o._t); o._t = setTimeout(() => o.classList.remove(P + "zie"), 2200);
    }
    const r = e.target.closest && e.target.closest("[data-" + P + "reden]");
    if (r) { const v = r.closest("." + P + "vak"); v.classList.toggle(P + "toon"); r.setAttribute("aria-expanded", String(v.classList.contains(P + "toon"))); }
    const dis = e.target.closest && e.target.closest("." + P + "vak .nw-sw[aria-disabled=true]");
    if (dis) { const v = dis.closest("." + P + "vak"); v.classList.add(P + "toon"); const b = v.querySelector("[data-" + P + "reden]"); if (b) b.setAttribute("aria-expanded", "true"); }
    const hoofd = e.target.closest && e.target.closest("[data-" + P + "hoofd]");
    if (hoofd) {
      const aan = hoofd.getAttribute("aria-checked") === "true";
      hoofd.closest("." + P + "groep").querySelectorAll("." + P + "kind .nw-sw").forEach((k) => { k.setAttribute("aria-checked", String(aan)); k.classList.toggle("im-aan", aan); });
    }
    const kind = e.target.closest && e.target.closest("." + P + "kind .nw-sw");
    if (kind) {
      const g = kind.closest("." + P + "groep"), kids = [...g.querySelectorAll("." + P + "kind .nw-sw")];
      const h = g.querySelector("[data-" + P + "hoofd]");
      h.setAttribute("aria-checked", String(kids.some((k) => k.getAttribute("aria-checked") === "true")));
    }
  });
})();
`;

const sw = (label, aan, { extra = "", attr = "", wissel = true, na = "" } = {}) =>
  `<button type="button" role="switch" class="nw-sw ${p}sw ${extra}" aria-checked="${aan}"${wissel ? " data-im-wissel" : ""}${attr}><span class="nw-spoor" aria-hidden="true"><span class="nw-knop"></span></span><span class="nw-sw-tekst">${label}</span>${na}</button>`;

export const varianten = [
  variant(
    "Standtekst die meeschuift",
    sw("Automatisch indelen", false, { na: `<span class="${p}stand" aria-hidden="true"><span class="${p}uit">Uit</span><span class="${p}aan">Aan</span></span>` }),
    "Naast de schakelaar wisselen Uit en Aan met een korte verticale overgang, in dezelfde maat als de standaardstand. De stand staat dus altijd als tekst, niet alleen in kleur."
  ),
  variant(
    "Pictogram in de knop",
    sw("Namen tonen", true, { extra: `${p}ico` }),
    "In de knop draait een kruisje rustig weg en een vinkje in; een extra aanwijzing naast kleur en positie. Het spoor is iets hoger zodat het pictogram leesbaar blijft."
  ),
  variant(
    "Opslaan bevestigd",
    `<div class="${p}rij">${sw("Herinneringen per e-mail", true, { extra: `${p}bewaar` })}<span class="${p}opgeslagen" role="status" aria-live="polite"><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2.5 7.5l3 3 6-7" fill="none" stroke="#047857" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span></span></span></div>`,
    "Na elke wissel tekent zich een klein vinkje met Opgeslagen: aan of uit, dat na een paar seconden rustig weer vervaagt. Voor instellingen die direct worden bewaard."
  ),
  variant(
    "Uitgeschakeld met reden",
    `<div class="${p}vak">${sw("Cloudsync", false, { wissel: false, attr: ` aria-disabled="true" aria-describedby="${p}w4"` })}<span class="${p}reden">Niet beschikbaar <button type="button" data-${p}reden aria-expanded="false" aria-controls="${p}w4" aria-label="Waarom niet beschikbaar?">?</button></span><p class="${p}waarom" id="${p}w4">Alleen beschikbaar met een cloudwerkomgeving.</p></div>`,
    "De schakelaar blijft met Tab bereikbaar (aria-disabled), zodat de reden kan worden voorgelezen; bij focus op de schakelaar, of na een klik op het vraagteken (opnieuw klikken sluit), schuift de uitleg zacht in. De stand verandert niet."
  ),
  variant(
    "Hoofdschakelaar met groep",
    `<fieldset class="${p}groep"><legend>Meldingen</legend>${sw("Alle meldingen", true, { attr: ` data-${p}hoofd` })}${["Btw-deadlines", "Openstaande facturen", "Bankimport"].map((n, i) => `<span class="${p}kind" style="--i:${i + 1}">${sw(n, true)}</span>`).join("")}</fieldset>`,
    "De hoofdschakelaar zet de drie onderliggende schakelaars mee, die na elkaar omklappen in een rustige golf; staat er nog één aan, dan blijft de hoofdschakelaar aan. Voor een groep verwante instellingen."
  ),
];
