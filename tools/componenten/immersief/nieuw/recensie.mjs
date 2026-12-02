// Component Recensie (één beoordeling met tekst): sobere toestanden plus acht immersieve varianten.
// Bestaat in Experthulp als BeoordelingLijst (Gedeeld2.tsx); voor de uitbreidingenwinkel is het een nieuw patroon.
// Ontwerpverkenning (status ONTWERP), geen implementatie in packages/ui (CLAUDE.md §2.1, §4.12).
// Alleen transform, opacity en grid-template-rows (zoals de uitklappers elders) worden geanimeerd.
import { variant, staat } from "../runtime.mjs";

const N = "nw-recensie-";
const X = "im-x-recensie-";
let teller = 0;
const nieuwId = (p) => `${N}${p}${++teller}`;

const PUNTEN = "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2";
const svgSter = (klas) => `<svg class="${N}st ${klas}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><polygon points="${PUNTEN}"/></svg>`;
// Alleen lezen: de sterren zijn verborgen voor hulpmiddelen; "4 van 5 sterren" staat altijd als tekst ernaast.
const sterren = (n) => `<span class="${N}sterren" aria-hidden="true">${[1, 2, 3, 4, 5].map((i) => svgSter(i <= n ? `${N}vol` : "")).join("")}</span>`;
// Twee lagen per ster (leeg eronder, gevuld erboven), zodat alleen de gevulde laag hoeft te bewegen.
const sterrenLaag = (n) =>
  `<span class="${N}sterren ${X}lagen" aria-hidden="true">${[1, 2, 3, 4, 5]
    .map((i) => `<span class="${X}laag">${svgSter("")}${i <= n ? svgSter(`${N}vol ${X}vul`).replace("<svg ", `<svg style="--i:${i - 1}" `) : ""}</span>`)
    .join("")}</span>`;
const vink = `<svg class="${N}ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;

const kop = (n, meta, lagen = false, stil = false) =>
  `<div class="${N}kop"><span class="${N}score">${lagen ? sterrenLaag(n) : sterren(n)}<span class="${N}sterrentekst${stil ? " sr-only" : ""}">${n} van 5 sterren</span></span><span class="${N}meta">${meta}</span></div>`;
const pil = (tekst, soort = "info", extra = "", icoon = "") => `<span class="${N}pil ${N}pil-${soort}" ${extra}>${icoon}${tekst}</span>`;
const pils = (...p) => (p.length ? `<div class="${N}pils">${p.join("")}</div>` : "");
const tekstblok = (t) => `<p class="${N}tekst">${t}</p>`;
const tk = (tekst, attr = "", extra = "") => `<button type="button" class="btn btn-text ${N}tk ${extra}" ${attr}>${tekst}</button>`;
const nuttig = (aantal) =>
  tk(`Nuttig <span class="${N}tel">(<span class="${N}n" data-rc-n>${aantal}</span>)</span>`, `data-rc-nuttig data-start="${aantal}" aria-pressed="false"`);
const meldenKnop = (paneelId, extra = "") => tk("Melden", `data-rc-melden aria-expanded="false" aria-controls="${paneelId}"`, extra);

const REDENEN = [
  ["spam", "Spam"],
  ["abuse", "Misbruik"],
  ["off_topic", "Off-topic"],
  ["illegal", "Onrechtmatig"],
  ["other", "Anders"],
  ["onjuiste_werkingsclaim", "Beschrijft een werking die de uitbreiding niet heeft"],
];
// Het meldpaneel: een vaste lijst (fieldset met legend), versturen pas na een keuze.
const paneel = (id, o = {}) => {
  const { open = false, gekozen = "", redenen = REDENEN } = o;
  const naam = nieuwId("reden");
  const radios = redenen
    .map(
      ([w, l]) =>
        `<label class="${N}radio"><input type="radio" name="${naam}" value="${w}" data-rc-radio${gekozen === w ? " checked" : ""}><span>${l}</span></label>`,
    )
    .join("");
  return `<div class="${N}paneel" id="${id}" data-rc-paneel${open ? " data-open data-start-open" : ""}><div class="${N}binnen"><fieldset class="${N}reden"><legend>Reden van de melding</legend><div class="${N}redenen">${radios}</div></fieldset><div class="${N}acties"><button type="button" class="btn btn-primary" data-rc-stuur${gekozen ? "" : " disabled"}>Melding versturen</button><button type="button" class="btn btn-text" data-rc-annuleer>Annuleren</button></div></div></div>`;
};
const gemeld = (reden = "", verborgen = true) =>
  `<p class="${N}gemeld" role="status" tabindex="-1" data-rc-gemeld${verborgen ? " hidden" : ""}>${vink}<span>Gemeld: <strong data-rc-reden>${reden}</strong>. Een moderator beoordeelt de recensie; je hoeft niets meer te doen.</span></p>`;

// De recensie zelf. `acties` staat onder de tekst; `na` komt onder de acties (meldpaneel, bevestiging).
const recensie = (o) => {
  const { n, meta, tekst, pils: p = "", acties = "", na = "", klas = "", lagen = false, attr = "", label, stil = false } = o;
  return `<article class="${N}r ${klas}" data-rc aria-label="${label ?? `Recensie, ${n} van 5 sterren`}" ${attr}>${kop(n, meta, lagen, stil)}${p}${tekst ? tekstblok(tekst) : ""}${acties ? `<div class="${N}acties">${acties}</div>` : ""}${na}</article>`;
};
const melden = (id, kl = "") => ({ knop: meldenKnop(id, kl), na: paneel(id) + gemeld() });
const telefoon = (inhoud) => `<div class="${N}tel-kader"><p class="${N}tel-kop">Telefoon · 320 px</p>${inhoud}</div>`;

const KENMERK = `Gebruikt deze uitbreiding (versie 2.x)`;
const kenmerkPil = (extra = "") => pil(KENMERK, "info", extra, vink);

const T1 = "Leest mijn bankafschriften zonder gedoe in.\nSinds de laatste update herkent hij ook de omschrijvingen van onze twee zakelijke rekeningen.";
const T2 = "Bespaart mij elke maand een uur. Ik controleer de voorstellen nog steeds zelf voordat er iets wordt geboekt.";
const T3 = "Werkte prima, maar de koppeling met de oude exportmap is in de nieuwe versie anders. Even zoeken geweest.";

export const css = `
.${N}r { container: nwrec / inline-size; position: relative; width: 100%; max-width: 560px; min-width: 0; margin: 0; padding: 12px 14px 4px; box-sizing: border-box; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
.${N}r [hidden] { display: none !important; }
.${N}kop { display: flex; flex-wrap: wrap; align-items: center; gap: 2px 8px; min-width: 0; }
.${N}score { display: inline-flex; align-items: center; gap: 8px; min-width: 0; }
.${N}sterren { display: inline-flex; flex: none; gap: 1px; }
.${N}st { width: 16px; height: 16px; fill: transparent; stroke: var(--outline); stroke-width: 1.6; stroke-linejoin: round; }
.${N}vol { fill: var(--primary); stroke: var(--primary); }
.${N}sterrentekst { font-size: .84rem; font-weight: 600; color: var(--on-surface); white-space: nowrap; }
.${N}meta { min-width: 0; font-size: .8rem; color: var(--on-surface-variant); overflow-wrap: break-word; }
.${N}zonderstip::before { display: none; }
.${N}meta::before { content: "·"; margin-right: 8px; }
@container nwrec (max-width: 360px) { .${N}kop { display: grid; gap: 2px; } .${N}meta::before { display: none; } }
.${N}pils { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
.${N}pil { display: inline-flex; align-items: center; gap: 6px; max-width: 100%; min-width: 0; padding: 2px 10px; border: 1px solid; border-radius: 999px; font-size: .78rem; font-weight: 600; line-height: 1.35; overflow-wrap: break-word; }
.${N}pil-info { background: var(--info-vlak); border-color: var(--info-rand); color: var(--info-tekst); }
.${N}pil-neutraal { background: var(--surface-container); border-color: var(--outline-variant); color: var(--on-surface); }
.${N}pil-aandacht { background: var(--aandacht-vlak); border-color: var(--aandacht-rand); color: var(--aandacht-tekst); }
.${N}ic { flex: none; width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
.${N}tekst { margin: 8px 0 0; font-size: .92rem; line-height: 1.5; color: var(--on-surface); white-space: pre-line; overflow-wrap: break-word; }
.${N}acties { display: flex; flex-wrap: wrap; align-items: center; gap: 0 4px; margin: 4px 0 0 -8px; }
.${N}tk { min-width: 44px; font-size: .88rem; }
.${N}tk[aria-pressed="true"] { background: var(--info-vlak); color: var(--info-tekst); }
.${N}tk[aria-pressed="true"]::before { content: "✓"; font-weight: 700; }
.${N}tel { font-variant-numeric: tabular-nums; }
.${N}n { display: inline-block; min-width: 1ch; }
.${N}leeg { border-style: dashed; background: transparent; }
.${N}leeg .${N}weg { margin: 8px 0 12px; font-size: .9rem; font-style: italic; color: var(--on-surface-variant); overflow-wrap: break-word; }
.${N}r[data-verborgen="1"] { border-style: dashed; background: var(--surface-low); }
.${N}r[data-verborgen="1"] .${N}tekst { color: var(--on-surface-variant); }
.${N}reden-regel { margin: 8px 0 0; font-size: .82rem; color: var(--on-surface-variant); overflow-wrap: break-word; }
.${N}oud { background: var(--surface-low); }
.${N}vlak { max-width: 560px; padding: 12px; border-color: transparent; border-radius: 6px; background: var(--surface-low); }
.${N}vlak .${N}st { width: 12px; height: 12px; }
.${N}vlak .${N}tekst { margin-top: 4px; font-size: .94rem; }
.${N}vlak .${N}meta::before { display: none; }
.${N}beheer { max-width: 560px; padding: 16px; display: grid; gap: 8px; border-radius: 8px; }
.${N}beheer-kop { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.${N}beheer-titel { flex: 1 1 14ch; min-width: 0; margin: 0; font-size: 1rem; font-weight: 600; color: var(--on-surface); overflow-wrap: break-word; }
.${N}beheer .${N}tekst, .${N}beheer .${N}reden-regel { margin: 0; }
.${N}beheer .btn { justify-self: start; }
.${N}vrij { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 8px; margin: 8px 0 12px; }
.${N}vrij .field { flex: 1 1 200px; min-width: 0; }
.${N}tip { margin: 6px 0 0; font-size: .8rem; color: var(--on-surface-variant); overflow-wrap: break-word; }
/* meldpaneel */
.${N}paneel { display: none; }
.${N}paneel[data-open] { display: block; }
.${N}binnen { min-height: 0; padding: 4px 2px 8px; }
.${N}reden { min-width: 0; margin: 0; padding: 0; border: 0; }
.${N}reden legend { margin: 0 0 2px; padding: 0; font-size: .88rem; font-weight: 700; color: var(--on-surface); }
.${N}redenen { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 210px), 1fr)); gap: 0 8px; }
.${N}radio { display: flex; align-items: center; gap: 10px; min-height: 44px; padding: 4px 8px; border-radius: 8px; font-size: .88rem; cursor: pointer; }
.${N}radio input { flex: none; width: 20px; height: 20px; margin: 0; accent-color: var(--primary); }
.${N}radio:hover { background: var(--surface-low); }
.${N}radio:has(input:checked) { background: var(--info-vlak); }
.${N}radio:has(input:focus-visible) { outline: 2px solid var(--secondary); outline-offset: -2px; }
.${N}binnen .${N}acties { margin-left: 0; margin-top: 6px; gap: 8px; }
.${N}gemeld { display: flex; align-items: flex-start; gap: 8px; margin: 6px 0 10px; padding: 8px 12px; border: 1px solid var(--info-rand); border-radius: 8px; background: var(--info-vlak); color: var(--info-tekst); font-size: .86rem; overflow-wrap: break-word; }
.${N}gemeld .${N}ic { margin-top: 3px; }
.${N}gemeld:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
/* telefoonkader */
.${N}tel-kader { width: 100%; max-width: 320px; margin-inline: auto; padding: 8px; box-sizing: border-box; border: 1px solid var(--outline-variant); border-radius: 18px; background: var(--surface-low); }
.${N}tel-kop { margin: 0 0 6px; text-align: center; font-size: .72rem; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; color: var(--on-surface-variant); }
.${N}tel-kader .${N}r { max-width: 100%; }
.states > .state:has(.${N}tel-kader) { min-width: 0; }
.states > .state:has(.${N}breed) { grid-column: 1 / -1; }

/* ---- Varianten ---- */
.${X}vak { display: grid; gap: 10px; width: 100%; max-width: 560px; min-width: 0; }
.${X}chev::after { content: ""; flex: none; width: 7px; height: 7px; margin-left: 2px; border-right: 2px solid currentColor; border-bottom: 2px solid currentColor; transform: translateY(-2px) rotate(45deg); transition: transform .2s cubic-bezier(.2,.8,.2,1); }
.${X}chev[aria-expanded="true"]::after { transform: translateY(1px) rotate(-135deg); }
/* 1 nuttig rolt één op */
.${X}rol .${X}rolt[data-richting="op"] { animation: ${X}op .16s cubic-bezier(.2,.8,.2,1) both; }
.${X}rol .${X}rolt[data-richting="neer"] { animation: ${X}neer .16s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}op { from { opacity: 0; transform: translateY(60%); } }
@keyframes ${X}neer { from { opacity: 0; transform: translateY(-60%); } }
/* 2 en 5: het paneel klapt open (hoogte en doorzichtigheid in één beweging) */
.${X}uit .${N}paneel { display: grid; grid-template-rows: 0fr; opacity: 0; visibility: hidden; transition: grid-template-rows .26s cubic-bezier(.2,.8,.2,1), opacity .22s ease, visibility 0s .26s; }
.${X}uit .${N}paneel[data-open] { grid-template-rows: 1fr; opacity: 1; visibility: visible; transition-delay: 0s; }
.${X}uit .${N}paneel > .${N}binnen { overflow: hidden; }
.${X}uit .${N}gemeld:not([hidden]) { animation: ${X}in .24s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}in { from { opacity: 0; transform: translateY(-4px); } }
/* 3 verwijderen krimpt weg */
.${X}kern { display: grid; grid-template-rows: 0fr; opacity: 0; transition: grid-template-rows .28s cubic-bezier(.2,.8,.2,1), opacity .2s ease; }
.${X}kern[data-open] { grid-template-rows: 1fr; opacity: 1; }
.${X}kern > .${X}kern-in { min-height: 0; overflow: hidden; }
.${X}terug { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; margin: 0; padding: 4px 8px 4px 14px; border: 1px dashed var(--outline); border-radius: 10px; font-size: .9rem; color: var(--on-surface); animation: ${X}in .24s cubic-bezier(.2,.8,.2,1) both; overflow-wrap: break-word; }
.${X}terug:focus-within { border-color: var(--secondary); }
.${X}terug p { margin: 0; flex: 1 1 14ch; min-width: 0; }
.${X}terug[hidden] { display: none; }
/* 4 sterren vullen zich bij verschijnen */
.${X}lagen { gap: 1px; }
.${X}laag { display: grid; }
.${X}laag > svg { grid-area: 1 / 1; }
.${X}vul { transform-box: fill-box; transform-origin: 50% 50%; animation: ${X}vul .22s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(var(--i) * 70ms); }
@keyframes ${X}vul { from { opacity: 0; transform: scale(.55); } }
/* 6 kenmerk met uitleg */
.${X}popvak .${N}r { min-height: 270px; }
.${X}popwrap { position: relative; display: inline-flex; max-width: 100%; min-width: 0; }
.${X}pilknop { position: relative; font: inherit; font-size: .78rem; font-weight: 600; cursor: pointer; text-align: left; }
.${X}pilknop::after { content: ""; position: absolute; inset: -10px -2px; }
.${X}pilknop:hover { background: var(--surface-lowest); }
.${X}i { flex: none; display: inline-grid; place-items: center; width: 16px; height: 16px; border: 1.5px solid currentColor; border-radius: 50%; font-size: .68rem; font-weight: 700; line-height: 1; }
.${X}pop { position: absolute; z-index: 3; left: 0; top: calc(100% + 8px); width: min(300px, calc(100cqw - 28px)); box-sizing: border-box; margin: 0; padding: 10px 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); box-shadow: 0 6px 18px rgba(15,42,92,.14); font-size: .84rem; line-height: 1.45; color: var(--on-surface); overflow-wrap: break-word; opacity: 0; visibility: hidden; transform: translateY(-4px) scale(.97); transform-origin: 16px 0; transition: opacity .22s ease, transform .22s cubic-bezier(.2,.8,.2,1), visibility 0s .22s; }
.${X}pop[data-open] { opacity: 1; visibility: visible; transform: none; transition-delay: 0s; }
@container nwrec (max-width: 420px) {
  .${X}popvak .${N}r { min-height: 0; }
  .${X}popwrap { display: flex; flex-direction: column; align-items: flex-start; }
  .${X}pop { position: static; display: none; width: 100%; margin-top: 8px; transform: none; transition: none; }
  .${X}pop[data-open] { display: block; animation: ${X}in .22s cubic-bezier(.2,.8,.2,1) both; }
}
/* 7 versiespoor */
.${X}spoor { display: grid; gap: 16px; width: 100%; max-width: 560px; min-width: 0; margin: 0; padding: 0; list-style: none; }
.${X}groep { position: relative; display: grid; gap: 8px; min-width: 0; padding-left: 22px; }
.${X}groep::before { content: ""; position: absolute; left: 5px; top: 18px; bottom: -16px; width: 2px; background: var(--outline-variant); }
.${X}groep:last-child::before { bottom: 0; }
.${X}groep > h4 { position: relative; display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 8px; margin: 0; font-size: .92rem; color: var(--on-surface); }
.${X}groep > h4::before { content: ""; position: absolute; left: -22px; top: 4px; width: 12px; height: 12px; box-sizing: border-box; border: 2px solid var(--primary); border-radius: 50%; background: var(--primary); }
.${X}groep.${X}oudgroep > h4::before { background: var(--surface-lowest); border-color: var(--outline); }
.${X}groep > h4 small { font-size: .78rem; font-weight: 400; color: var(--on-surface-variant); overflow-wrap: break-word; }
/* 8 uitgelichte recensie */
.${X}licht { overflow: hidden; box-shadow: inset 0 2px 0 rgba(49,107,243,.35); }
.${X}licht::after { content: ""; position: absolute; left: 0; top: 0; width: 100%; height: 2px; background: linear-gradient(90deg, transparent 0, rgba(49,107,243,.9) 40%, rgba(124,58,237,.5) 60%, transparent 100%); transform: translateX(-100%); animation: ${X}streep .9s cubic-bezier(.2,.8,.2,1) .15s 1 both; pointer-events: none; }
@keyframes ${X}streep { from { transform: translateX(-100%); } to { transform: translateX(100%); } }
@media (prefers-reduced-motion: reduce) {
  .${X}uit .${N}paneel, .${X}kern, .${X}pop, .${X}chev::after { transition: none; }
  .${X}pop[data-open], .${X}vul, .${X}terug, .${X}licht::after, .${X}rolt, .${X}uit .${N}gemeld { animation: none !important; }
}
`;

export const js = `(() => {
  const rc = (el) => el.closest("[data-rc]");
  const opnieuw = (el, klas) => { el.classList.remove(klas); void el.offsetWidth; el.classList.add(klas); };
  const zetPaneel = (p, open) => { p.toggleAttribute("data-open", open); if ("inert" in p) p.inert = !open; };
  let openPop = null;
  const sluitPop = (pop, terugNaar) => {
    if (openPop === pop) openPop = null;
    pop.removeAttribute("data-open"); pop.inert = true;
    const k = pop.parentElement && pop.parentElement.querySelector("[data-rc-pil]");
    if (k) { k.setAttribute("aria-expanded", "false"); if (terugNaar) k.focus(); }
  };
  document.querySelectorAll("[data-rc-paneel]").forEach((p) => { if ("inert" in p) p.inert = !p.hasAttribute("data-open"); });
  document.querySelectorAll("[data-rc-pop]").forEach((p) => { p.inert = true; });
  const verborgen = (art, v) => {
    art.dataset.verborgen = v ? "1" : "0";
    const b = art.querySelector("[data-rc-badge]");
    if (b) {
      b.className = "${N}pil " + (v ? "${N}pil-neutraal" : "${N}pil-info");
      const t = b.querySelector("[data-rc-badge-t]");
      if (t) t.textContent = v ? "Verborgen" : "Zichtbaar";
      const uit = b.querySelector("[data-rc-ic-uit]"), aan = b.querySelector("[data-rc-ic-aan]");
      if (uit) uit.hidden = !v;
      if (aan) aan.hidden = v;
    }
    const k = art.querySelector("[data-rc-verberg]");
    if (k) k.textContent = v ? "Weer tonen" : "Verbergen";
  };
  document.addEventListener("click", (e) => {
    const t = e.target instanceof Element ? e.target : null;
    if (!t) return;
    if (openPop && !t.closest("[data-rc-popwrap]")) sluitPop(openPop, false);
    const b = t.closest("button");
    if (!b) return;
    const art = rc(b);
    if (b.matches("[data-rc-nuttig]")) {
      const aan = b.getAttribute("aria-pressed") !== "true";
      b.setAttribute("aria-pressed", String(aan));
      const n = b.querySelector("[data-rc-n]");
      n.textContent = String(Number(b.dataset.start) + (aan ? 1 : 0));
      n.dataset.richting = aan ? "op" : "neer";
      opnieuw(n, "${X}rolt");
    } else if (b.matches("[data-rc-melden]")) {
      const p = document.getElementById(b.getAttribute("aria-controls"));
      const open = b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", String(open));
      zetPaneel(p, open);
      if (open) { const r = p.querySelector("input:checked, input"); if (r) r.focus({ preventScroll: true }); }
    } else if (b.matches("[data-rc-annuleer]")) {
      const p = b.closest("[data-rc-paneel]");
      const m = art && art.querySelector("[data-rc-melden]");
      zetPaneel(p, false);
      if (m) { m.setAttribute("aria-expanded", "false"); m.focus({ preventScroll: true }); }
    } else if (b.matches("[data-rc-stuur]")) {
      const p = b.closest("[data-rc-paneel]");
      const r = p.querySelector("input:checked");
      if (!r || !art) return;
      const g = art.querySelector("[data-rc-gemeld]");
      g.querySelector("[data-rc-reden]").textContent = r.nextElementSibling.textContent;
      zetPaneel(p, false);
      const m = art.querySelector("[data-rc-melden]");
      if (m) { m.hidden = true; m.setAttribute("aria-expanded", "false"); }
      g.hidden = false;
      g.focus({ preventScroll: true });
    } else if (b.matches("[data-rc-verberg]")) {
      verborgen(art, art.dataset.verborgen !== "1");
    } else if (b.matches("[data-rc-meer]")) {
      const p = document.getElementById(b.getAttribute("aria-controls"));
      const open = b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", String(open));
      zetPaneel(p, open);
      const l = b.querySelector("[data-rc-label]");
      if (l) l.textContent = open ? "Minder tonen" : "Lees verder";
    } else if (b.matches("[data-rc-weg]")) {
      const vak = b.closest("[data-rc-vak]");
      const kern = vak.querySelector("[data-rc-kern]");
      kern.removeAttribute("data-open");
      kern.inert = true; kern.setAttribute("aria-hidden", "true");
      const t2 = vak.querySelector("[data-rc-terug]");
      t2.hidden = false;
      t2.querySelector("button").focus({ preventScroll: true });
    } else if (b.matches("[data-rc-ongedaan]")) {
      const vak = b.closest("[data-rc-vak]");
      const kern = vak.querySelector("[data-rc-kern]");
      kern.setAttribute("data-open", "");
      kern.inert = false; kern.removeAttribute("aria-hidden");
      vak.querySelector("[data-rc-terug]").hidden = true;
      const w = vak.querySelector("[data-rc-weg]");
      if (w) w.focus({ preventScroll: true });
    } else if (b.matches("[data-rc-pil]")) {
      const pop = document.getElementById(b.getAttribute("aria-controls"));
      const open = b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", String(open));
      pop.toggleAttribute("data-open", open);
      pop.inert = !open;
      if (open) { if (openPop && openPop !== pop) sluitPop(openPop, false); openPop = pop; } else if (openPop === pop) openPop = null;
    }
  });
  document.addEventListener("input", (e) => {
    const i = e.target;
    if (!(i instanceof HTMLInputElement)) return;
    const w = i.closest("[data-rc-vrij]");
    const k = w && w.querySelector("button");
    if (k) k.disabled = i.value.trim().length < 5;
  });
  document.addEventListener("change", (e) => {
    const r = e.target;
    if (r instanceof HTMLInputElement && r.matches("[data-rc-radio]")) {
      const s = r.closest("[data-rc-paneel]").querySelector("[data-rc-stuur]");
      if (s) s.disabled = false;
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (openPop) { e.preventDefault(); sluitPop(openPop, true); }
  });
  // Opnieuw afspelen: de demo's gaan terug naar het begin.
  document.addEventListener("im-herspeel", (e) => {
    const fig = e.target;
    fig.querySelectorAll("[data-rc-nuttig]").forEach((b) => { b.setAttribute("aria-pressed", "false"); b.querySelector("[data-rc-n]").textContent = b.dataset.start; });
    fig.querySelectorAll("[data-rc-paneel]").forEach((p) => zetPaneel(p, p.hasAttribute("data-start-open")));
    fig.querySelectorAll("[data-rc-melden]").forEach((m) => { m.hidden = false; m.setAttribute("aria-expanded", "false"); });
    fig.querySelectorAll("[data-rc-meer]").forEach((m) => { m.setAttribute("aria-expanded", "false"); const l = m.querySelector("[data-rc-label]"); if (l) l.textContent = "Lees verder"; });
    fig.querySelectorAll("[data-rc-gemeld]").forEach((g) => { g.hidden = true; });
    fig.querySelectorAll("[data-rc-paneel] input").forEach((i) => { i.checked = false; });
    fig.querySelectorAll("[data-rc-paneel] [data-rc-stuur]").forEach((s) => { s.disabled = true; });
    fig.querySelectorAll("[data-rc-kern]").forEach((k) => { k.setAttribute("data-open", ""); k.inert = false; k.removeAttribute("aria-hidden"); });
    fig.querySelectorAll("[data-rc-vrij] input").forEach((i) => { i.value = ""; });
    fig.querySelectorAll("[data-rc-vrij] button").forEach((i) => { i.disabled = true; });
    fig.querySelectorAll("[data-rc-terug]").forEach((k) => { k.hidden = true; });
    fig.querySelectorAll("[data-rc-pop]").forEach((p) => sluitPop(p, false));
  });
})();`;

// ---- Toestanden -------------------------------------------------------------------------------------------------
const idMeld1 = "nw-recensie-p-a";
const idMeld2 = "nw-recensie-p-b";
const idMeld3 = "nw-recensie-p-c";
const idMeld4 = "nw-recensie-p-d";

const staten = [
  staat(
    "Gewone recensie (Experthulp)",
    recensie({ n: 4, stil: true, klas: `${N}vlak`, meta: `Hulpvrager · <time datetime="2026-11">november 2026</time>`, tekst: "Duidelijke uitleg, ik kon direct verder met mijn btw-aangifte.\nFijn dat de expert ook de volgende stap noemde." }),
    "Zoals `BeoordelingLijst` nu toont: een gevuld vlak zonder rand, alleen sterpictogrammen met *4 van 5 sterren* als `aria-label` (hier visueel verborgen), rol en maand zonder naam, de tekst met behouden regeleinden. Alleen lezen.",
  ),
  staat(
    "Met kenmerk Gebruikt deze uitbreiding",
    recensie({
      n: 5,
      klas: `${N}breed`,
      meta: `marloes_b · <time datetime="2026-11">november 2026</time>`,
      pils: pils(kenmerkPil()),
      tekst: T1,
      acties: nuttig(12) + meldenKnop(idMeld1),
      na: paneel(idMeld1) + gemeld(),
    }),
    "Nieuw patroon voor de winkel (PLUGINPLATFORM-FO §8.2 en §8.5): Hub-naam, maand, kenmerk, *Nuttig* en *Melden*. Er is geen *Niet nuttig*. Probeer *Nuttig* en *Melden*.",
  ),
  staat(
    "Over een oudere hoofdversie",
    recensie({
      n: 3,
      meta: `j.vandenberg · <time datetime="2026-03">maart 2026</time>`,
      pils: pils(pil("Over versie 1.x", "neutraal"), pil("Huidige hoofdversie is 2.x", "neutraal")),
      tekst: T3,
      acties: nuttig(4) + meldenKnop(idMeld2),
      na: paneel(idMeld2) + gemeld(),
    }),
    "De recensie draagt de hoofdversie waarop zij is geschreven; de huidige hoofdversie staat erbij zodat het verschil in woorden blijft, niet alleen in kleur.",
  ),
  staat(
    "Door de schrijver verwijderd",
    `<article class="${N}r ${N}leeg" data-rc aria-label="Verwijderde recensie"><div class="${N}kop"><span class="${N}meta ${N}zonderstip">Recensie · <time datetime="2026-11">november 2026</time></span></div><p class="${N}weg">Deze recensie is door de schrijver verwijderd.</p></article>`,
    "Voorstel: een gestippelde plaatshouder zonder sterren, tekst of acties, zodat de lijst niet verspringt en de gebruiker ziet wat er gebeurd is.",
  ),
  staat(
    "Door beheer verborgen (beheerweergave)",
    `<article class="${N}r ${N}beheer" data-rc data-verborgen="1" aria-label="Beoordeling in beheer, verborgen"><div class="${N}beheer-kop"><h4 class="${N}beheer-titel">Over een hulpvrager · 2 van 5 sterren</h4><span class="${N}pil ${N}pil-neutraal" data-rc-badge><svg class="${N}ic" data-rc-ic-uit viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 3l18 18M10.6 6.2A9.6 9.6 0 0 1 12 6c5 0 8.5 4 9.5 6a12 12 0 0 1-2.6 3.4M6.5 7.6A12 12 0 0 0 2.5 12c1 2 4.5 6 9.5 6 1.5 0 2.8-.4 4-.9"/></svg><svg class="${N}ic" data-rc-ic-aan hidden viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2.5 12c1-2 4.5-6 9.5-6s8.5 4 9.5 6c-1 2-4.5 6-9.5 6s-8.5-4-9.5-6z"/><circle cx="12" cy="12" r="2.6"/></svg><span data-rc-badge-t>Verborgen</span></span></div><p class="${N}tekst">Dit is een reactie die niet te controleren is.</p><p class="${N}reden-regel">Gemeld op 14-11-2026 10:42: Dit is een persoonlijke opmerking over mij, geen beoordeling van de hulp.</p><button type="button" class="btn btn-secondary" data-rc-verberg>Weer tonen</button></article>`,
    "Zoals `AdminBeoordelingen`: kop *Over een hulpvrager · 2 van 5 sterren* als tekst (geen sterpictogrammen, geen maand), een badge met oogpictogram, de vrije tekst van de melding met datum en tijd (zoals `datumTijd` die schrijft) en een secundaire knop *Weer tonen* of *Verbergen*. De datum en de redentekst zijn verzonnen voorbeelden.",
  ),
  staat(
    "Melden: reden uit de vaste lijst",
    recensie({
      n: 4,
      meta: `ruud_k · <time datetime="2026-10">oktober 2026</time>`,
      pils: pils(kenmerkPil()),
      tekst: T2,
      acties: nuttig(7) + meldenKnop(idMeld3),
      na: paneel(idMeld3, { open: true, gekozen: "spam" }) + gemeld(),
    }),
    "*Nieuw patroon voor de winkel*: Experthulp kent alleen de vrije melding hieronder. De zes redenen van de server (`spam`, `abuse`, `off_topic`, `illegal`, `other` en voor uitbreidingen `onjuiste_werkingsclaim`) staan hier als echte keuzerondjes in een fieldset; versturen kan pas na een keuze. De winkel-client toont nog geen recensies.",
  ),
  staat(
    "Melden in Experthulp (vrije tekst)",
    `<article class="${N}r ${N}beheer ${N}breed" data-rc aria-label="Eigen beoordeling melden"><div class="${N}beheer-kop"><h4 class="${N}beheer-titel">Als hulpvrager · 2 van 5 sterren</h4></div><p class="${N}tekst">Dit is een reactie die niet te controleren is.</p><p class="${N}reden-regel">november 2026</p><div class="${N}vrij" data-rc-vrij><div class="field"><label for="nw-recensie-vrij-a">Wat klopt er niet?</label><input class="input" id="nw-recensie-vrij-a" type="text" maxlength="300" autocomplete="off"></div><button type="button" class="btn btn-primary" disabled>Melden</button><button type="button" class="btn btn-text">Annuleren</button></div></article>`,
    "Zoals `MijnBeoordelingen`: de beoordeelde meldt zijn eigen beoordeling met een vrije tekst (*Wat klopt er niet?*, 5 tot 300 tekens); *Melden* blijft uit tot er vijf tekens staan. Dit is het echte meldpad van Experthulp; de lijst met redenen hierboven is er niet.",
  ),
  staat(
    "Gemeld (bevestiging)",
    recensie({
      n: 4,
      meta: `ruud_k · <time datetime="2026-10">oktober 2026</time>`,
      pils: pils(kenmerkPil(), pil("Gemeld", "aandacht")),
      tekst: T2,
      acties: nuttig(7),
      na: gemeld("Spam", false),
    }),
    "*Nieuw patroon voor de winkel*. Voorstel: na het melden vervangt een bevestiging in woorden de knop *Melden*, met de gekozen reden; de zin over een moderator is een voorstel en staat niet in de code. Een recensie zegt nooit iets over veiligheid; melden gaat over de recensie, niet over de uitbreiding. Experthulp toont na melden alleen de badge *Gemeld* (`MijnBeoordelingen`).",
  ),
  staat(
    "Telefoon: kop boven, acties onder",
    telefoon(
      recensie({
        n: 5,
        meta: `marloes_b · <time datetime="2026-11">november 2026</time>`,
        pils: pils(kenmerkPil()),
        tekst: T1,
        acties: nuttig(12) + meldenKnop(idMeld4),
        na: paneel(idMeld4) + gemeld(),
      }),
    ),
    "Op een smalle kolom (container query) staan sterren en maand boven de tekst en de acties eronder als tekstknoppen van 44 px; op een brede kolom (zie *Met kenmerk*) staat de maand achter de sterren op één regel.",
  ),
];

// ---- Varianten --------------------------------------------------------------------------------------------------
const idA = "im-x-recensie-p-a";
const idB = "im-x-recensie-p-b";
const idC = "im-x-recensie-p-c";
const idD = "im-x-recensie-p-d";
const idPop = "im-x-recensie-pop-a";
const lang = "Ik gebruik deze uitbreiding sinds de zomer voor al mijn bankafschriften.\nHet inlezen gaat snel en de voorstellen zijn bijna altijd goed. Ik controleer ze zelf voordat er iets wordt geboekt.";
const langRest = "Wat ik mis is een duidelijke melding als een rekening niet in het schema staat; nu moet ik dat zelf zien.\nVerder een prima uitbreiding, zeker voor een kleine administratie met twee rekeningen.";

export const varianten = [
  variant(
    "Nuttig rolt één op",
    `<div class="${X}vak ${X}rol">${(() => { const m = melden(nieuwId("m")); return telefoon(recensie({ n: 5, meta: `marloes_b · <time datetime="2026-11">november 2026</time>`, pils: pils(kenmerkPil()), tekst: T1, acties: nuttig(12) + m.knop, na: m.na })); })()}</div>`,
    "Tik op *Nuttig*: het aantal rolt in 160 ms een stap omhoog, tik nogmaals en het rolt terug. De telling staat ook als tekst in de knop en de knop toont *✓* en een lichte achtergrond, niet alleen kleur. Eén per lid. De rustigste vorm, bedoeld voor elke recensie in een lijst.",
  ),
  variant(
    "Melden klapt open met de vaste redenen",
    `<div class="${X}vak ${X}uit">${telefoon(
      recensie({
        n: 4,
        meta: `ruud_k · <time datetime="2026-10">oktober 2026</time>`,
        pils: pils(kenmerkPil()),
        tekst: T2,
        acties: nuttig(7) + meldenKnop(idA, X + "chev"),
        na: paneel(idA) + gemeld(),
      }),
    )}</div>`,
    "*Melden* klapt de lijst met redenen open (hoogte en doorzichtigheid in één beweging van 260 ms, het pijltje draait mee). Kies een reden, verstuur, en op dezelfde plek verschijnt de bevestiging. *Annuleren* sluit en geeft de focus terug.",
  ),
  variant(
    "Verwijderen krimpt weg met ongedaan maken",
    `<div class="${X}vak" data-rc-vak><div class="${X}kern" data-rc-kern data-open><div class="${X}kern-in">${recensie({
      n: 4,
      meta: `Jouw recensie · <time datetime="2026-11">november 2026</time>`,
      pils: pils(kenmerkPil()),
      tekst: "Handig, maar ik hoop op een filter per rekening.",
      acties: tk("Verwijderen", "data-rc-weg"),
    })}</div></div><div class="${X}terug" data-rc-terug hidden><p role="status">Je recensie is verwijderd.</p>${tk("Ongedaan maken", "data-rc-ongedaan")}</div>${(() => { const m = melden(nieuwId("m")); return recensie({ n: 5, meta: `marloes_b · <time datetime="2026-11">november 2026</time>`, tekst: "Leest mijn bankafschriften zonder gedoe in.", acties: nuttig(12) + m.knop, na: m.na }); })()}</div>`,
    "Verwijder je eigen recensie: de kaart krimpt in 280 ms weg, de recensie eronder schuift omhoog en op de plek verschijnt *Ongedaan maken*. Er verdwijnt niets stilzwijgend en de focus gaat mee naar de knop.",
  ),
  variant(
    "Sterren vullen zich bij verschijnen",
    `<div class="${X}vak">${recensie({ n: 5, lagen: true, meta: `marloes_b · <time datetime="2026-11">november 2026</time>`, tekst: "Leest mijn bankafschriften zonder gedoe in." })}${recensie({ n: 4, lagen: true, meta: `ruud_k · <time datetime="2026-10">oktober 2026</time>`, tekst: "Bespaart mij elke maand een uur." })}${recensie({ n: 2, lagen: true, meta: `j.vandenberg · <time datetime="2026-03">maart 2026</time>`, tekst: "Na de update werkte mijn exportmap niet meer." })}</div>`,
    "De gevulde sterren verschijnen één voor één met een kleine schaal, samen in hoogstens 570 ms, alleen wanneer de lijst voor het eerst in beeld komt en nooit bij sorteren of bladeren. De waarde staat direct als tekst; met *Alle animaties uit* staan alle sterren meteen.",
  ),
  variant(
    "Lees verder klapt zacht open",
    `<div class="${X}vak ${X}uit">${telefoon(
      recensie({
        n: 4,
        meta: `ruud_k · <time datetime="2026-10">oktober 2026</time>`,
        pils: pils(kenmerkPil()),
        tekst: lang,
        na: `<div class="${N}paneel" id="${idB}" data-rc-paneel><div class="${N}binnen">${tekstblok(langRest)}</div></div><div class="${N}acties">${tk(`<span data-rc-label>Lees verder</span>`, `data-rc-meer aria-expanded="false" aria-controls="${idB}"`, X + "chev")}${nuttig(7)}</div>`,
      }),
    )}</div>`,
    "Lange recensies (tot 2.000 tekens) tonen eerst een deel; *Lees verder* klapt de rest open in één vloeiende beweging en de knop wordt *Minder tonen*. Niets is afgekapt met een verloop of een puntjesregel.",
  ),
  variant(
    "Kenmerk met uitleg die uit de pil komt",
    `<div class="${X}vak ${X}popvak">${recensie({
      n: 5,
      meta: `marloes_b · <time datetime="2026-11">november 2026</time>`,
      pils: `<div class="${N}pils"><span class="${X}popwrap" data-rc-popwrap><button type="button" class="${N}pil ${N}pil-info ${X}pilknop" data-rc-pil aria-expanded="false" aria-controls="${idPop}">${vink}<span>${KENMERK}</span><span class="${X}i" aria-hidden="true">i</span></button><div class="${X}pop" id="${idPop}" data-rc-pop role="note"><strong>Wat dit kenmerk wel en niet zegt</strong><br>Het zegt alleen dat de schrijver een exemplaar van versie 2.x heeft gedownload en geïnstalleerd. Het zegt niets over hoelang of hoe vaak de uitbreiding is gebruikt, en nooit iets over de veiligheid ervan.</div></span></div>`,
      tekst: T1,
      acties: nuttig(12) + meldenKnop("im-x-recensie-p-e"),
      na: paneel("im-x-recensie-p-e") + gemeld(),
    })}</div>`,
    "De pil is een knop: de uitleg groeit in 220 ms uit de pil (vervagen en een kleine schaal vanuit de hoek), Escape of een tik ernaast sluit hem en de focus keert terug. Op een smalle kaart (onder ongeveer 420 px) klapt de uitleg in de stroom open onder de pil, zodat niets over de tekst eronder valt. De uitleg volgt PLUGINPLATFORM-FO §8.3 punt 5 en P3.",
  ),
  variant(
    "Versiespoor per hoofdversie",
    `<ol class="${X}spoor"><li class="${X}groep"><h4>Versie 2.x <small>huidige hoofdversie</small></h4>${recensie({
      n: 5,
      meta: `marloes_b · <time datetime="2026-11">november 2026</time>`,
      pils: pils(kenmerkPil()),
      tekst: "Leest mijn bankafschriften zonder gedoe in.",
    })}${recensie({ n: 4, meta: `ruud_k · <time datetime="2026-10">oktober 2026</time>`, pils: pils(kenmerkPil()), tekst: "Bespaart mij elke maand een uur." })}</li><li class="${X}groep ${X}oudgroep"><h4>Versie 1.x <small>oudere hoofdversie</small></h4>${recensie({
      n: 3,
      klas: `${N}oud`,
      meta: `j.vandenberg · <time datetime="2026-03">maart 2026</time>`,
      pils: pils(pil("Over versie 1.x", "neutraal")),
      tekst: T3,
    })}</li></ol>`,
    "Recensies staan onder hun hoofdversie op een dunne lijn: een gevulde stip voor de huidige en een holle voor een oudere, met de versie in woorden. Geen beweging; het laat in één blik zien welke recensie over welke versie gaat.",
  ),
  variant(
    "Uitgelichte recensie met één lichtstreep",
    `<div class="${X}vak">${recensie({
      n: 5,
      klas: X + "licht",
      meta: `marloes_b · <time datetime="2026-11">november 2026</time>`,
      pils: pils(pil("Meest nuttig", "info"), kenmerkPil()),
      tekst: T1,
      acties: nuttig(48) + meldenKnop("im-x-recensie-p-f"),
      na: paneel("im-x-recensie-p-f") + gemeld(),
    })}</div>`,
    "Decoratief accent voor de meest nuttige recensie bovenaan een detailpagina: één zachte lichtstreep loopt eenmaal over de bovenrand (0,9 s) en laat een rustige lijn staan. Hoogstens één per scherm; niet voor lijsten.",
  ),
];

export const sectie = {
  titel: "Recensie (één beoordeling met tekst)",
  doel:
    "Eén beoordeling van een lid: sterren (alleen lezen, met de tekst *n van 5 sterren*), rol en maand zonder naam, de tekst met behouden regeleinden, en voor uitbreidingen ook de versie, het kenmerk *Gebruikt deze uitbreiding*, *Nuttig* en *Melden*. Nu gebouwd in 4 bestanden via `BeoordelingLijst` (apps/web/src/gemeenschap/experthulp/GidsPage.tsx, HulpVragenPage.tsx, Prikbord.tsx, Beoordelen.tsx) en nog eens los in MijnBeoordelingen.tsx en AdminBeoordelingen.tsx (verbergen of tonen). Voor de uitbreidingenwinkel bestaat de server (ExtensionReviewController: sterren 1 tot 5, recensiebewijs, reacties, melden) maar toont de client nog geen recensies; daar is het een nieuw patroon.",
  kandidaat: false,
  bronbestand: "apps/web/src/gemeenschap/experthulp/Gedeeld2.tsx",
  exports: ["BeoordelingLijst"],
  props: [
    ["beoordeling", "Beoordelingssamenvatting | null | undefined", "De samenvatting met `comments` (`score`, `comment`, `month`); zonder toelichtingen toont het component niets."],
    ["van", "'hulpvrager' | 'expert'", "Welke rol de schrijver had; bepaalt de tekst *Hulpvrager · maand* of *Expert · maand*. Er staat nooit een naam."],
    ["Voorstel: versie", "string (hoofdversie)", "Niet in de code: *Over versie 1.x* bij een oudere hoofdversie van een uitbreiding."],
    ["Voorstel: gebruikt", "boolean", "Niet in de code: het kenmerk *Gebruikt deze uitbreiding (versie 2.x)* bij een geldig recensiebewijs."],
    ["Voorstel: nuttig, onNuttig", "number, () => void", "Niet in de code: één stem per lid, terug te nemen; er komt geen *Niet nuttig* (PLUGINPLATFORM-FO §8.2)."],
    ["Voorstel: onMelden", "(reden) => void", "Niet in de code voor de winkel: de reden komt uit de vaste lijst van de server; elke knop minstens 44 px."],
    ["Voorstel: status", "'zichtbaar' | 'verwijderd' | 'verborgen' | 'gemeld'", "Niet in de code: plaatshouder, beheerbadge of bevestiging, altijd met tekst."],
  ],
  staten,
  verbeterpunten: [
    "Voorstel: één `Recensie` voor de rij in `BeoordelingLijst`, `MijnBeoordelingen` en `AdminBeoordelingen`, zodat sterren, maand, tekst en meldstatus overal gelijk zijn.",
    "Voorstel: de winkel de recensies laten tonen met dezelfde bouwsteen (versie, kenmerk, *Nuttig*, *Melden*); de server is er al, de client niet (`winkel.recensiesTekst` is alleen uitleg).",
    "Voorstel: de sterren altijd met de tekst *n van 5 sterren* en nooit een oordeel over veiligheid; alle acties als tekstknoppen van 44 px, onder de tekst op een telefoon.",
  ],
};
