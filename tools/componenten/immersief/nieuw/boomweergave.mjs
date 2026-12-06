// Kandidaat-component Boomweergave (role=tree): hiërarchische lijst die in- en uitklapt.
// Ontwerp, geen implementatie in packages/ui (CLAUDE.md §2.1). Toetsenbord volgens het APG-patroon Treeview.
// RGS-codes en -namen komen uit data/rgs/rgs-taxonomie-structuur.csv (RGS 3.8, status geverifieerd); alleen
// de hoofdletters van de namen op niveau 1 zijn aangepast. De mappen zijn verzonnen voorbeeldnamen.
import { variant, staat } from "../runtime.mjs";

const N = "nw-boomweergave-";
const X = "im-x-boomweergave-";
let teller = 0;
const esc = (w) => String(w ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

// [code, naam, kinderen?]
const rgs = [
  ["B", "Balans", [
    ["BMva", "Materiële vaste activa", [
      ["BMvaBei", "Inventaris", [["BMvaBeiVvp", "Verkrijgings- of vervaardigingsprijs"], ["BMvaBeiCae", "Cumulatieve afschrijvingen en waardeverminderingen"]]],
      ["BMvaTev", "Automobielen en overige transportmiddelen"],
    ]],
    ["BVor", "Vorderingen", [["BVorDeb", "Vorderingen op handelsdebiteuren", [["BVorDebHad", "Handelsdebiteuren nominaal"]]]]],
    ["BLim", "Liquide middelen", [
      ["BLimKas", "Kasmiddelen", [["BLimKasKas", "Kas"]]],
      ["BLimBan", "Tegoeden bij banken", [["BLimBanRba", "Rekening-courant bank"], ["BLimBanSpa", "(Bedrijfs)spaarrekening"]]],
    ]],
    ["BSch", "Kortlopende schulden", [
      ["BSchCre", "Schulden aan leveranciers en handelskredieten", [["BSchCreHac", "Handelscrediteuren nominaal"]]],
      ["BSchBep", "Belastingen en premies sociale verzekeringen", [["BSchBepBtw", "Te betalen Omzetbelasting"], ["BSchBepLhe", "Te betalen Loonheffing"]]],
    ]],
  ]],
  ["W", "Winst- en verliesrekening", [
    ["WOmz", "Netto-omzet", [["WOmzNod", "Opbrengsten uit het verlenen van diensten"], ["WOmzNoo", "Overige netto-omzet"]]],
    ["WBed", "Overige bedrijfskosten", [["WBedHui", "Huisvestingskosten"], ["WBedAut", "Autokosten en andere vervoermiddelen"], ["WBedKan", "Kantoorkosten"]]],
  ]],
];
// Mappen: [null, naam, kinderen?]; sleutel is het pad ("Dossier 2026/Facturen").
const m = (naam, k) => [null, naam, k];
const mappen = [
  m("Dossier 2026", [
    m("Jaarwerk", [m("Jaarrekening"), m("Aangiften", [m("Btw", [m("Kwartaal 1"), m("Kwartaal 2")]), m("Inkomstenbelasting")])]),
    m("Facturen", [m("Inkoop", [m("2026", [m("Januari"), m("Februari"), m("Maart")])]), m("Verkoop")]),
    m("Correspondentie"),
  ]),
  m("Dossier 2025", [m("Jaarwerk"), m("Facturen")]),
];

// Zachte afbreekpunten op een lettergreepgrens voor lange woorden op 320 px (geen breuk midden in een woord).
const zacht = (t) => t.replace("spaarrekening", "spaar&shy;rekening").replace("Correspondentie", "Corres&shy;pondentie").replace("Inkomstenbelasting", "Inkomsten&shy;belasting").replace("waardeverminderingen", "waarde&shy;verminderingen").replace("handelskredieten", "handels&shy;kredieten");
const pijl = `<span class="${N}pijl" aria-hidden="true"><svg viewBox="0 0 16 16" focusable="false"><path d="M6 3.5 10.5 8 6 12.5"/></svg></span>`;
const blad = `<span class="${N}pijl ${N}blad" aria-hidden="true"></span>`;
const map = `<svg class="${N}map" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M2.5 5.5a1.5 1.5 0 0 1 1.5-1.5h3.6l1.8 2h6.6a1.5 1.5 0 0 1 1.5 1.5v7a1.5 1.5 0 0 1-1.5 1.5H4a1.5 1.5 0 0 1-1.5-1.5z"/></svg>`;

/**
 * Bouwt één boom. Opties: label, open (sleutels), gekozen, focus (statische focusring), zoom (sleutel van de
 * ingezoomde wortel), diep (maximaal zichtbare niveaus op een smal scherm), altijd (ook breed inzoomen),
 * extra ({ sleutel: html }), tellers (aantal onderdelen tonen), uit (uitvoerregel), kaderCls, cls, attrs.
 */
const boom = (knopen, o = {}) => {
  const { label, open = [], gekozen = null, focus = null, zoom = null, diep = 4, altijd = false, extra = {}, klassen = {}, tellers = false, uit = false, uitvoor = "Gekozen: ", kaderCls = "", cls = "", attrs = "", terugTekst = "" } = o;
  const b = ++teller;
  const pre = `${N}${b}-`;
  const opn = new Set(open);
  const tabDoel = focus ?? zoom ?? gekozen ?? (knopen[0] && (knopen[0][0] ?? knopen[0][1]));
  let n = 0;
  let gekozenTekst = "";
  const render = (lijst, niveau, pad) =>
    lijst.map(([code, naam, kids], i) => {
      const sleutel = code ?? (pad ? pad + "/" : "") + naam;
      const id = `${pre}${++n}`;
      const isOpen = kids && (opn.has(sleutel) || sleutel === zoom);
      const sel = sleutel === gekozen;
      if (sel) gekozenTekst = [code, naam].filter(Boolean).join(" ");
      const tel = tellers && kids ? `<span class="badge badge-neutraal ${N}tel">${kids.length}<span class="${N}sr"> onderdelen</span></span>` : "";
      return `<li role="treeitem" id="${id}" aria-labelledby="${id}-l" aria-level="${niveau}" aria-setsize="${lijst.length}" aria-posinset="${i + 1}" aria-selected="${sel}"${kids ? ` aria-expanded="${isOpen ? "true" : "false"}"` : ""} tabindex="${sleutel === tabDoel ? 0 : -1}"${sleutel === zoom ? " data-bw-wortel" : ""}${code ? ` data-bw-code="${code}"` : ""}${sleutel === focus || klassen[sleutel] ? ` class="${[sleutel === focus ? N + "focus" : "", klassen[sleutel] ?? ""].join(" ").trim()}"` : ""} style="--n:${niveau};--i:${i}"><span class="${N}rij">${kids ? pijl : blad}${code ? "" : map}<span class="${N}tekst" id="${id}-l">${code ? `<span class="${N}code">${code}</span>` : ""}<span class="${N}naam">${zacht(esc(naam))}</span></span>${extra[sleutel] ?? ""}${tel}</span>${kids ? `<ul role="group">${render(kids, niveau + 1, sleutel)}</ul>` : ""}</li>`;
    }).join("");
  const items = render(knopen, 1, "");
  let zoomNiveau = 0;
  if (zoom) zoomNiveau = (zoom.match(/\//g) || []).length + 1;
  const titel = `${pre}t`;
  const terug = `<button type="button" class="${N}terug" data-bw-terug${zoom ? "" : " hidden"}><svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M10 3.5 5.5 8 10 12.5"/></svg><span data-bw-terugtekst>${esc(terugTekst)}</span></button>`;
  return `<div class="${N}kader ${kaderCls}"><p class="${N}titel" id="${titel}">${esc(label)}</p>${terug}<ul role="tree" class="${N}boom${zoom ? ` ${N}zoom` : ""} ${cls}" lang="nl" aria-labelledby="${titel}" data-bw-boom data-bw-diep="${diep}"${altijd ? " data-bw-altijd" : ""}${zoom ? ` style="--basis:${zoomNiveau}"` : ""} ${attrs}>${items}</ul>${uit ? `<p class="note ${N}uit" data-bw-uit data-bw-uitvoor="${esc(uitvoor)}" aria-live="polite">${gekozenTekst ? esc(uitvoor + gekozenTekst) : "Nog niets gekozen."}</p>` : ""}</div>`;
};

const kbd = (t) => `<kbd class="${N}kbd">${t}</kbd>`;

export const css = `
.${N}kader { container: nwbw / inline-size; width: 100%; min-width: 0; text-align: left; }
.${N}titel { margin: 0 0 6px; font-size: .78rem; font-weight: 700; color: var(--on-surface-variant); text-transform: uppercase; letter-spacing: .04em; }
.${N}boom, .${N}boom [role="group"] { list-style: none; margin: 0; padding: 0; }
.${N}boom { --stap: 16px; --basis: 1; font-size: .92rem; hyphens: manual; overflow-wrap: break-word; }
@container nwbw (max-width: 420px) { .${N}boom { --stap: 12px; } }
@container nwbw (max-width: 300px) { .${N}boom { font-size: .86rem; } .${N}rij { gap: 4px; padding-right: 4px; } .${N}pijl { width: 22px; } .${N}blad { width: 12px; } .${X}vlag { position: absolute; top: 4px; right: 4px; } }
.${N}boom li { margin: 0; }
.${N}boom li:focus { outline: none; }
.${N}rij { position: relative; display: flex; align-items: center; gap: 6px; min-height: 44px; padding: 4px 8px 4px calc((var(--n) - var(--basis)) * var(--stap) + 2px); border-radius: 6px; color: var(--on-surface); line-height: 1.3; cursor: pointer; transition: background-color .2s; }
.${N}rij:hover { background: var(--surface-low); }
.${N}pijl { flex: none; display: grid; place-items: center; width: 28px; height: 28px; border-radius: 6px; color: var(--on-surface-variant); }
.${N}pijl svg, .${N}terug svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.${N}pijl svg { transition: transform .25s cubic-bezier(.2,.8,.2,1); }
.${N}blad::before { content: ""; width: 4px; height: 4px; border-radius: 50%; background: var(--outline-variant); }
[aria-expanded="true"] > .${N}rij .${N}pijl svg { transform: rotate(90deg); }
[aria-expanded="false"] > [role="group"] { display: none; }
.${N}map { flex: none; width: 18px; height: 18px; fill: var(--surface-container); stroke: var(--secondary); stroke-width: 1.3; }
.${N}tekst { flex: 1; min-width: 0; display: flex; flex-wrap: wrap; align-items: baseline; column-gap: 8px; }
.${N}code { flex: none; font-family: var(--mono); font-size: .76rem; color: var(--on-surface-variant); }
.${N}naam { flex: 1 1 11em; min-width: 0; }
.${N}tel { flex: none; font-variant-numeric: tabular-nums; }
.${N}boom [aria-selected="true"] > .${N}rij { background: var(--surface-container); color: var(--primary); box-shadow: inset 3px 0 0 var(--primary); font-weight: 600; }
.${N}boom [aria-selected="true"] > .${N}rij .${N}code { color: var(--primary); }
.${N}boom li:focus-visible > .${N}rij, .${N}boom:not(:focus-within) .${N}focus > .${N}rij { outline: 2px solid var(--secondary); outline-offset: -2px; }
.${N}terug { display: flex; align-items: center; gap: 8px; width: 100%; min-height: 44px; margin: 0 0 4px; padding: 0 8px; border: 0; border-bottom: 1px solid var(--outline-variant); background: transparent; color: var(--primary); font: inherit; font-weight: 600; text-align: left; cursor: pointer; }
.${N}terug:hover { background: var(--surface-low); }
.${N}terug[hidden] { display: none; }
.${N}zoom li[role="treeitem"]:not([data-bw-wortel]):not(:has([data-bw-wortel])):not([data-bw-wortel] li) { display: none; }
.${N}zoom li:has([data-bw-wortel]) > .${N}rij { display: none; }
.${N}zoom [data-bw-wortel] > .${N}rij { font-weight: 700; }
[data-bw-weg] { display: none; }
.${N}boom mark { background: var(--aandacht-vlak); color: inherit; border-radius: 3px; box-shadow: 0 0 0 1px var(--aandacht-rand); }
.${N}uit { margin: 8px 4px 0; }
.${N}sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.${N}kbd { display: inline-block; min-width: 1.6em; padding: 0 5px; border: 1px solid var(--outline-variant); border-bottom-width: 2px; border-radius: 4px; background: var(--surface-lowest); font: .74rem var(--mono); text-align: center; }
.${N}toetsen { display: flex; flex-wrap: wrap; gap: 4px 12px; margin: 8px 4px 0; padding: 0; list-style: none; font-size: .78rem; color: var(--on-surface-variant); }
.${N}leeg { padding: 18px 14px; border: 1px dashed var(--outline-variant); border-radius: 8px; text-align: center; }
.${N}leeg p { margin: 0 0 4px; }
.${N}leeg .btn { margin-top: 10px; }
.${N}telefoon { width: 100%; max-width: 320px; margin: 0 auto; border: 1px solid var(--outline-variant); border-radius: 20px; background: var(--surface); overflow: hidden; }
.${N}telkop { display: flex; align-items: center; min-height: 48px; padding: 0 14px; border-bottom: 1px solid var(--outline-variant); background: var(--surface-lowest); font-weight: 700; color: var(--on-surface); }
.${N}telinhoud { padding: 10px 8px 12px; background: var(--surface-lowest); }
.${N}scroll { max-height: 250px; overflow: auto; overscroll-behavior: contain; border-top: 1px solid var(--outline-variant); border-bottom: 1px solid var(--outline-variant); }
@media (prefers-reduced-motion: reduce) { .${N}rij, .${N}pijl svg { transition: none; } }

/* ---- Varianten ---- */
.${X}vol { width: 100%; min-width: 0; }
/* 1 hulplijnen met pad */
.${X}lijn [role="group"] { position: relative; }
.${X}lijn [role="group"]::before { content: ""; position: absolute; top: 0; bottom: 12px; left: calc((var(--n) - var(--basis)) * var(--stap) + 15.5px); width: 1px; background: var(--outline-variant); transform-origin: top; animation: ${X}groei .5s cubic-bezier(.2,.8,.2,1) both; }
.${X}lijn li:has([aria-selected="true"]) > [role="group"]::before { width: 2px; background: linear-gradient(180deg, #316bf3, #00288e); }
.${X}lijn li:has([aria-selected="true"]) > .${N}rij .${N}pijl { color: var(--secondary); }
.${X}lijn li:has([aria-selected="true"]) > .${N}rij .${N}naam { color: var(--primary); }
@keyframes ${X}groei { from { transform: scaleY(0); } to { transform: scaleY(1); } }
/* 2 lade met cascade */
.${X}lade { position: relative; }
.${X}achter { padding: 12px 14px 10px; }
.${X}achter .${X}doc { display: flex; gap: 10px; align-items: center; padding: 10px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); font-size: .82rem; color: var(--on-surface-variant); }
.${X}achter .${X}doc span { flex: none; width: 34px; height: 44px; border-radius: 4px; border: 1px solid var(--outline-variant); background: repeating-linear-gradient(180deg, #fff 0 6px, #e5eeff 6px 7px); }
.${X}vel { margin-top: 4px; padding: 8px 10px 12px; border-top: 1px solid var(--outline-variant); border-radius: 18px 18px 0 0; background: var(--surface-lowest); animation: ${X}omhoog .45s cubic-bezier(.2,.8,.2,1) both; }
.${X}greep { width: 36px; height: 4px; margin: 0 auto 8px; border-radius: 999px; background: var(--outline-variant); }
.${X}vel h4 { margin: 0 4px 8px; font-size: .95rem; }
.${X}vel .btn { width: 100%; margin-top: 10px; }
.${X}vel .${N}titel { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.${X}cascade [aria-expanded="true"] > [role="group"] > li { animation: ${X}in .38s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(var(--i) * 45ms); }
.${X}cascade .${N}pijl svg { transition-timing-function: cubic-bezier(.3,1.5,.5,1); transition-duration: .4s; }
@keyframes ${X}in { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
@keyframes ${X}omhoog { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
/* 3 pad boven de boom */
.${X}pad { margin: 0 0 8px; padding: 8px 10px; border: 1px solid #d5e0fb; border-radius: 10px; background: linear-gradient(90deg, #f3f6ff, #fff); }
.${X}pad ol { display: flex; flex-wrap: wrap; align-items: center; gap: 2px 4px; margin: 0; padding: 0; list-style: none; font-size: .8rem; color: var(--on-surface-variant); }
.${X}pad li { display: inline-flex; align-items: center; gap: 4px; min-width: 0; }
.${X}pad li + li::before { content: "\\203A"; color: var(--outline); }
.${X}pad li:last-child { color: var(--primary); font-weight: 700; }
.${X}pad .${X}nieuw { animation: ${X}kruim .35s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}kruim { from { opacity: 0; transform: translateX(-8px); } to { opacity: 1; transform: none; } }
/* 4 zoeken en markeren */
.${X}zoek { margin-bottom: 8px; }
.${X}zoek label { display: block; margin-bottom: 4px; font-size: .82rem; font-weight: 600; }
.${X}zoek .input { background: var(--surface-lowest); }
.${X}treffers { margin: 4px 2px 0; }
.${X}zoekboom mark { animation: ${X}markeer .5s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}markeer { from { opacity: .3; } to { opacity: 1; } }
/* 5 glijdende selectie */
.${X}glij .${N}kader { position: relative; }
.${X}merk { position: absolute; left: 0; right: 0; top: 0; height: 44px; border: 1px solid #c9d7fb; border-radius: 8px; background: linear-gradient(90deg, #e3ebff, #f3f6ff); box-shadow: inset 3px 0 0 var(--primary); opacity: 0; pointer-events: none; transition: transform .45s cubic-bezier(.2,.8,.2,1), opacity .25s; }
.${X}glij .${N}boom { position: relative; }
.${X}glij .${N}boom [aria-selected="true"] > .${N}rij { background: transparent; box-shadow: none; }
/* 6 diepte als lagen */
.${X}laag .${N}rij { padding-left: 4px; }
.${X}laag [role="group"] { margin: 2px 0 4px 12px; border-left: 1px solid #c9d7fb; border-radius: 0 8px 8px 0; background: rgba(49,107,243,.045); transition: background-color .3s, border-color .3s; }
@container nwbw (max-width: 420px) { .${X}laag [role="group"] { margin-left: 8px; } }
.${X}laag [role="group"]:has(> li > .${N}rij:hover), .${X}laag [role="group"]:has(> li:focus-visible) { border-left-color: var(--secondary); background: rgba(49,107,243,.08); }
/* 7 inzoomen op de telefoon */
.${X}drill [aria-expanded] > .${N}rij .${N}pijl { order: 3; margin-left: auto; }
.${X}drill [aria-expanded] > .${N}rij .${N}pijl svg { transform: none; }
.${X}drill .${N}zoom [data-bw-wortel] > .${N}rij { font-size: 1rem; border-bottom: 1px solid var(--outline-variant); border-radius: 6px 6px 0 0; }
.${X}drill .${N}zoom [data-bw-wortel] > .${N}rij .${N}pijl { display: none; }
.${X}drill .${N}rij { animation: ${X}schuif-in .32s cubic-bezier(.2,.8,.2,1) both; }
.${X}drill [data-richting="uit"] .${N}rij { animation-name: ${X}schuif-uit; }
@keyframes ${X}schuif-in { from { opacity: 0; transform: translateX(22px); } to { opacity: 1; transform: none; } }
@keyframes ${X}schuif-uit { from { opacity: 0; transform: translateX(-22px); } to { opacity: 1; transform: none; } }
/* 8 voorstel van de assistent */
.${X}ai { margin-bottom: 10px; padding: 10px 12px; border: 1px solid var(--info-rand); border-radius: 10px; background: linear-gradient(135deg, #f3f6ff, #f7f4ff); font-size: .86rem; }
.${X}ai p { margin: 4px 0; }
.${X}ai .${X}knoppen { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
.${X}ai .btn { flex: 1 1 140px; }
.${X}voorstel > .${N}rij::after { content: ""; position: absolute; inset: 1px; border: 2px solid #7fa3f5; border-radius: 6px; pointer-events: none; opacity: 0; animation: ${X}ring 1.4s cubic-bezier(.2,.8,.2,1) 2 both; }
.${X}voorstel > .${N}rij { box-shadow: inset 0 0 0 1px #c9d7fb; }
.${X}vlag { flex: none; }
@keyframes ${X}ring { 0% { opacity: .9; transform: scale(1); } 100% { opacity: 0; transform: scale(1.04, 1.25); } }
@media (prefers-reduced-motion: reduce) { .${X}merk { transition: none; } }
`;

// Gedrag als gewone functie; de generator krijgt de broncode als tekst (geen globals, event delegation).
function kern() {
  const ITEM = '[role="treeitem"]';
  const rij = (li) => li.querySelector(":scope > ." + "nw-boomweergave-rij");
  const groep = (li) => li.querySelector(':scope > [role="group"]');
  const boomVan = (el) => el.closest("[data-bw-boom]");
  const kaderVan = (b) => b.closest(".nw-boomweergave-kader");
  const alle = (b) => [...b.querySelectorAll(ITEM)];
  const zichtbaar = (b) => alle(b).filter((li) => rij(li).getClientRects().length > 0);
  const ouder = (li) => (li.parentElement.getAttribute("role") === "group" ? li.parentElement.closest(ITEM) : null);
  const deel = (li, c) => { const e = li.querySelector(":scope > .nw-boomweergave-rij .nw-boomweergave-" + c); return e ? e.textContent.replace(/\u00ad/g, "").trim() : ""; };
  const meld = (b, type) => b.dispatchEvent(new CustomEvent(type, { bubbles: true }));
  const open = (li) => li.getAttribute("aria-expanded") === "true";

  function inBeeld(li) {
    const r = rij(li).getBoundingClientRect();
    const sc = li.closest(".nw-boomweergave-scroll");
    if (sc) {
      const s = sc.getBoundingClientRect();
      if (r.top < s.top) sc.scrollTop -= s.top - r.top;
      else if (r.bottom > s.bottom) sc.scrollTop += r.bottom - s.bottom;
    } else if (r.top < 0) window.scrollBy(0, r.top - 8);
    else if (r.bottom > innerHeight) window.scrollBy(0, r.bottom - innerHeight + 8);
  }
  function zet(b, li, focus = true) {
    for (const x of alle(b)) x.tabIndex = x === li ? 0 : -1;
    if (focus) { li.focus({ preventScroll: true }); inBeeld(li); }
  }
  function zoom(b, li, richting) {
    b.querySelectorAll("[data-bw-wortel]").forEach((x) => x.removeAttribute("data-bw-wortel"));
    b.dataset.richting = richting;
    const knop = kaderVan(b).querySelector("[data-bw-terug]");
    if (!li) {
      b.classList.remove("nw-boomweergave-zoom");
      b.style.removeProperty("--basis");
      if (knop) knop.hidden = true;
    } else {
      li.setAttribute("data-bw-wortel", "");
      li.setAttribute("aria-expanded", "true");
      b.classList.add("nw-boomweergave-zoom");
      b.style.setProperty("--basis", li.getAttribute("aria-level"));
      if (knop) {
        const o = ouder(li);
        knop.hidden = false;
        knop.querySelector("[data-bw-terugtekst]").textContent = Number(b.dataset.bwDiep) > 1
          ? "Terug naar de hele boom" : o ? "Terug naar " + deel(o, "naam") : "Terug naar het overzicht";
      }
    }
    meld(b, "bw-wijzig");
  }
  function terug(b) {
    const w = b.querySelector("[data-bw-wortel]");
    if (!w) return;
    zoom(b, Number(b.dataset.bwDiep) > 1 ? null : ouder(w), "uit");
    w.setAttribute("aria-expanded", "false");
    zet(b, w);
  }
  function klap(b, li, nieuw) {
    if (!groep(li)) return;
    if (!nieuw && li.hasAttribute("data-bw-wortel")) { terug(b); return; }
    li.setAttribute("aria-expanded", String(nieuw));
    if (nieuw) {
      const diep = Number(b.dataset.bwDiep || 0);
      const smal = b.hasAttribute("data-bw-altijd") || kaderVan(b).clientWidth < 420;
      const basis = Number(b.style.getPropertyValue("--basis") || 1);
      if (diep && smal && Number(li.getAttribute("aria-level")) - basis + 1 >= diep) { zoom(b, li, "in"); return; }
    }
    meld(b, "bw-wijzig");
  }
  function kies(b, li) {
    for (const x of alle(b)) x.setAttribute("aria-selected", x === li ? "true" : "false");
    const fig = b.closest("figure");
    const uit = fig && fig.querySelector("[data-bw-uit]");
    if (uit) uit.textContent = (uit.dataset.bwUitvoor || "Gekozen: ") + [deel(li, "code"), deel(li, "naam")].filter(Boolean).join(" ");
    meld(b, "bw-kies");
  }

  document.addEventListener("keydown", (e) => {
    const li = e.target;
    if (!(li instanceof Element) || !li.matches(ITEM)) return;
    const b = boomVan(li);
    if (!b) return;
    const lijst = zichtbaar(b), i = lijst.indexOf(li);
    let doel = null;
    switch (e.key) {
      case "ArrowDown": doel = lijst[i + 1]; break;
      case "ArrowUp": doel = lijst[i - 1]; break;
      case "Home": doel = lijst[0]; break;
      case "End": doel = lijst[lijst.length - 1]; break;
      case "ArrowRight":
        if (groep(li)) { if (!open(li)) klap(b, li, true); else doel = groep(li).querySelector(ITEM); }
        break;
      case "ArrowLeft":
        if (li.hasAttribute("data-bw-wortel")) terug(b);
        else if (groep(li) && open(li)) klap(b, li, false);
        else { const o = ouder(li); if (o && rij(o).getClientRects().length) doel = o; }
        break;
      case "Enter": case " ": kies(b, li); break;
      case "*": for (const s of li.parentElement.children) if (groep(s) && !open(s)) { s.setAttribute("aria-expanded", "true"); } meld(b, "bw-wijzig"); break;
      default: {
        if (e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey || !/\S/.test(e.key)) return;
        const c = e.key.toLocaleLowerCase("nl");
        const rest = [...lijst.slice(i + 1), ...lijst.slice(0, i + 1)];
        doel = rest.find((x) => deel(x, "naam").toLocaleLowerCase("nl").startsWith(c) || deel(x, "code").toLowerCase().startsWith(c));
        if (!doel) return;
      }
    }
    e.preventDefault();
    if (doel) zet(b, doel);
  });

  document.addEventListener("click", (e) => {
    const t = e.target instanceof Element ? e.target : null;
    if (!t) return;
    const r = t.closest(".nw-boomweergave-rij");
    if (r) {
      const li = r.closest(ITEM), b = li && boomVan(li);
      if (!b) return;
      if (t.closest(".nw-boomweergave-pijl") && groep(li)) klap(b, li, !open(li));
      else { kies(b, li); if (groep(li) && !open(li)) klap(b, li, true); }
      zet(b, li);
      return;
    }
    const tk = t.closest("[data-bw-terug]");
    if (tk) { const b = tk.closest(".nw-boomweergave-kader").querySelector("[data-bw-boom]"); terug(b); return; }
    const neem = t.closest("[data-bw-neem]");
    if (neem) {
      const fig = neem.closest("figure"), li = fig && fig.querySelector('[data-bw-code="' + neem.dataset.bwNeem + '"]');
      if (li) { const b = boomVan(li); kies(b, li); zet(b, li); }
      return;
    }
    const zelf = t.closest("[data-bw-zelf]");
    if (zelf) { const fig = zelf.closest("figure"), li = fig && fig.querySelector('[data-bw-boom] [tabindex="0"]'); if (li) zet(boomVan(li), li); }
  });

  // Variant: pad boven de boom volgt de focus.
  const pad = (b, li) => {
    const fig = b.closest("figure"), ol = fig && fig.querySelector("[data-bw-pad] ol");
    if (!ol) return;
    const keten = [];
    for (let x = li; x; x = ouder(x)) keten.unshift(deel(x, "naam"));
    const oud = [...ol.children].map((x) => x.textContent);
    ol.textContent = "";
    keten.forEach((naam, k) => {
      const el = document.createElement("li");
      el.textContent = naam;
      if (oud[k] !== naam) el.className = "im-x-boomweergave-nieuw";
      ol.appendChild(el);
    });
  };
  document.addEventListener("focusin", (e) => {
    const li = e.target instanceof Element && e.target.matches(ITEM) ? e.target : null;
    const b = li && boomVan(li);
    if (b && b.hasAttribute("data-bw-metpad")) pad(b, li);
  });

  // Variant: zoeken en markeren.
  const markeer = (span, q) => {
    if (!span) return false;
    if (span.dataset.orig === undefined) span.dataset.orig = span.textContent.replace(/\u00ad/g, "");
    const t = span.dataset.orig, k = q ? t.toLocaleLowerCase("nl").indexOf(q) : -1;
    span.textContent = "";
    if (k < 0) { span.textContent = t; return false; }
    const mk = document.createElement("mark");
    mk.textContent = t.slice(k, k + q.length);
    span.append(t.slice(0, k), mk, t.slice(k + q.length));
    return true;
  };
  const zoek = (inp) => {
    const fig = inp.closest("figure"), b = fig && fig.querySelector("[data-bw-boom]");
    if (!b) return;
    const q = inp.value.trim().toLocaleLowerCase("nl");
    const items = alle(b);
    if (q && !b._stand) b._stand = items.map((li) => li.getAttribute("aria-expanded"));
    const zien = new Set();
    let n = 0;
    for (const li of items) {
      const r = rij(li);
      const a = markeer(r.querySelector(".nw-boomweergave-naam"), q), c = markeer(r.querySelector(".nw-boomweergave-code"), q);
      if (q && (a || c)) { n++; for (let x = li; x; x = ouder(x)) zien.add(x); }
    }
    items.forEach((li, k) => {
      if (!q) { li.removeAttribute("data-bw-weg"); if (b._stand && b._stand[k] !== null) li.setAttribute("aria-expanded", b._stand[k]); return; }
      li.toggleAttribute("data-bw-weg", !zien.has(li));
      if (groep(li)) li.setAttribute("aria-expanded", String([...groep(li).querySelectorAll(ITEM)].some((x) => zien.has(x))));
    });
    if (!q) b._stand = null;
    const uit = fig.querySelector("[data-bw-treffers]");
    if (uit) uit.textContent = !q ? "Typ om te zoeken in alle niveaus." : n === 0 ? "Geen rubriek gevonden." : n === 1 ? "1 rubriek gevonden." : n + " rubrieken gevonden.";
    const doel = b.querySelector('[tabindex="0"]');
    if (doel && !rij(doel).getClientRects().length) { const eerste = zichtbaar(b)[0]; if (eerste) zet(b, eerste, false); }
  };
  document.addEventListener("input", (e) => { const t = e.target; if (t instanceof HTMLInputElement && t.hasAttribute("data-bw-zoek")) zoek(t); });

  // Variant: glijdende selectiemarkering (eerst meten, dan schrijven).
  const glij = (fig) => {
    const merk = fig.querySelector(".im-x-boomweergave-merk"), b = fig.querySelector("[data-bw-boom]");
    if (!merk || !b) return;
    const li = b.querySelector('[aria-selected="true"]');
    const kr = merk.parentElement.getBoundingClientRect();
    const r = li ? rij(li).getBoundingClientRect() : null;
    if (!r || !r.height) { merk.style.opacity = "0"; return; }
    merk.style.height = r.height + "px";
    merk.style.transform = "translateY(" + (r.top - kr.top).toFixed(1) + "px)";
    merk.style.opacity = "1";
  };
  const glijFigs = [...document.querySelectorAll("[data-bw-glij]")].map((x) => x.closest("figure")).filter(Boolean);
  const glijIo = new IntersectionObserver((it) => { for (const x of it) if (x.isIntersecting) glij(x.target); });
  glijFigs.forEach((f) => glijIo.observe(f));
  let gepland = false;
  addEventListener("resize", () => { if (gepland) return; gepland = true; requestAnimationFrame(() => { gepland = false; glijFigs.forEach(glij); }); }, { passive: true });

  // Gebeurtenissen van de boom naar de varianten.
  const naWijziging = (e) => {
    const fig = e.target.closest("figure");
    if (!fig) return;
    if (fig.querySelector("[data-bw-glij]")) requestAnimationFrame(() => glij(fig));
    const knop = fig.querySelector("[data-bw-opslaan]"), b = fig.querySelector("[data-bw-boom]");
    if (knop && b && e.type === "bw-kies") {
      const li = b.querySelector('[aria-selected="true"]');
      if (li) knop.textContent = "Opslaan in " + deel(li, "naam");
    }
  };
  document.addEventListener("bw-kies", naWijziging);
  document.addEventListener("bw-wijzig", naWijziging);
  document.addEventListener("im-herspeel", (e) => { if (e.target.querySelector && e.target.querySelector("[data-bw-glij]")) glij(e.target); });
  document.querySelectorAll("[data-bw-zoek]").forEach((inp) => { if (inp.value) zoek(inp); });
}

export const js = `(${kern.toString()})();`;

const toetsen = `<ul class="${N}toetsen" aria-label="Toetsen">
<li>${kbd("↑")} ${kbd("↓")} vorige, volgende</li><li>${kbd("→")} openen of naar eerste kind</li><li>${kbd("←")} sluiten of naar ouder</li><li>${kbd("Home")} ${kbd("End")} eerste, laatste</li><li>${kbd("Enter")} kiezen</li><li>letter: springen</li><li>${kbd("*")} broers openen</li></ul>`;

const rgsLabel = "Rekeningschema (RGS)";

export const sectie = {
  titel: "Boomweergave",
  doel: "Hiërarchische lijst die in- en uitklapt (`role=tree`), bijvoorbeeld de RGS-indeling van het rekeningschema of de mappen van een dossier. Eén knoop is gekozen; het toetsenbord volgt het APG-patroon Treeview (één tabstop, pijltjes binnen de boom). Nog geen component in packages/ui en komt in onze software nog niet voor: in deze sessie 0 bestanden met `role=\"tree\"` of `aria-level` in apps, packages en server. Opgenomen omdat de inventaris (docs/COMPONENTEN-STANDAARDISATIE.md, hoofdstuk 8) vijf bronfamilies uit de markt noemt (rekeningschema, kostenplaatsen, mappen). Anders dan de boomtabel (kolommen en saldi), de lijst (vlak) en de uitklapper (losse secties). De codes en namen komen uit data/rgs/rgs-taxonomie-structuur.csv (RGS 3.8); het is een selectie.",
  kandidaat: true,
  props: [
    ["knopen", "{ id: string; label: string; code?: string; kinderen?: Knoop[] }[]", "De boom. Een knoop met kinderen klapt in en uit (`aria-expanded`)."],
    ["label", "string", "Zichtbare en toegankelijke naam van de boom (`aria-labelledby`)."],
    ["uitgeklapt", "string[]", "Optioneel: id's van de open knopen; standaard alles dicht."],
    ["onUitklap", "(id: string, open: boolean) => void", "Voorstel: melding bij openen of sluiten, voor een gecontroleerde boom."],
    ["geselecteerd", "string | null", "Optioneel: id van de gekozen knoop; één tegelijk (`aria-selected`)."],
    ["onKies", "(id: string) => void", "Optioneel: bij Enter, spatie, klik of tik op een knoop."],
    ["maxNiveaus", "number", "Voorstel, standaard 4: op een smal scherm (onder 420 px) zoomt de boom daarna in met een terug-kop."],
    ["leeg", "ReactNode", "Voorstel: inhoud als er geen knopen zijn (tekst en een actie)."],
  ],
  staten: [
    staat("Ingeklapt", boom(rgs, { label: rgsLabel }), "Alleen de hoofdniveaus; de pijl wijst naar rechts. Eén tabstop: de eerste knoop."),
    staat("Eén tak uitgeklapt", boom(rgs, { label: rgsLabel, open: ["B", "BLim"] }), "Inspringen 16 px per niveau, 12 px in een smal kader. Klik op de pijl of op `→` opent."),
    staat("Geselecteerde knoop", boom(rgs, { label: rgsLabel, open: ["B", "BLim"], gekozen: "BLimBan", uit: true }), "De gekozen knoop heeft `aria-selected=\"true\"`, een balk links en vette tekst; niet alleen kleur."),
    staat("Focus met pijltjestoetsen", boom(rgs, { label: rgsLabel, open: ["B", "W"], focus: "BLim" }) + toetsen, "De focusring staat op de rij. Probeer het: tab naar de boom en gebruik de pijltjes."),
    staat("Leeg", `<div class="${N}kader"><p class="${N}titel">Mappen in dit dossier</p><div class="${N}leeg"><p><strong>Nog geen mappen</strong></p><p class="note">Maak een map om documenten te ordenen.</p><button type="button" class="btn btn-secondary">Map toevoegen</button></div></div>`, "Zonder knopen geen lege `role=tree`, maar een uitleg met een actie."),
    staat("Telefoon: terug-kop na vier niveaus", `<div class="${N}telefoon"><div class="${N}telkop">Dossier</div><div class="${N}telinhoud">${boom(mappen, { label: "Mappen", open: ["Dossier 2026", "Dossier 2026/Facturen", "Dossier 2026/Facturen/Inkoop"], zoom: "Dossier 2026/Facturen/Inkoop/2026", terugTekst: "Terug naar de hele boom", uit: true })}</div></div>`, "Op 320 px zijn hoogstens vier niveaus zichtbaar; een dieper niveau opent met een terug-kop. `←` op de bovenste knoop gaat ook terug."),
  ],
  verbeterpunten: [
    "Eén boom met het APG-toetsenbord (één tabstop, pijltjes, Home/End, letter, `*`) in plaats van losse uitklappers per scherm: voorspelbaar voor schermlezers en toetsenbordgebruikers.",
    "Het rekeningschema (RGS) en de dossiermappen zijn diep; een vaste regel voor inspringen (16/12 px) en inzoomen na vier niveaus houdt de boom leesbaar op een telefoon.",
    "De boom kiest alleen een knoop; saldi en kolommen horen in de boomtabel, zodat bedragen uit de rekenkern niet in een tweede component worden nagebouwd.",
  ],
};

const tel = (titel, inhoud) => `<div class="${N}telefoon"><div class="${N}telkop">${titel}</div>${inhoud}</div>`;

export const varianten = [
  variant("Hulplijnen met het pad", `<div class="${X}vol">${boom(rgs, { label: rgsLabel, open: ["B", "BLim", "BLimKas"], gekozen: "BLimKasKas", cls: `${X}lijn`, uit: true })}</div>`, "Elke open tak tekent een dunne lijn omlaag; de lijnen naar de gekozen knoop kleuren blauw. Kies een andere knoop en het pad verspringt."),
  variant("Lade: map kiezen op de telefoon", tel("Scan opslaan", `<div class="${X}lade"><div class="${X}achter"><div class="${X}doc"><span aria-hidden="true"></span>Bon kantoorartikelen.jpg</div></div><section class="${X}vel" aria-labelledby="${X}lade-kop"><div class="${X}greep" aria-hidden="true"></div><h4 id="${X}lade-kop">Kies een map</h4><div class="${N}scroll">${boom(mappen, { label: "Mappen", open: ["Dossier 2026", "Dossier 2026/Facturen"], gekozen: "Dossier 2026/Facturen/Inkoop", cls: `${X}cascade` })}</div><button type="button" class="btn btn-primary" data-bw-opslaan>Opslaan in Inkoop</button></section></div>`), "Onderlade op de telefoon; kinderen schuiven één voor één in bij openen en de pijl draait met een kleine veer. Alleen opslaan in een map; er wordt niets geboekt."),
  variant("Pad boven de boom", `<div class="${X}vol"><nav class="${X}pad" aria-label="Pad naar de knoop met focus" data-bw-pad><ol><li>Balans</li><li>Liquide middelen</li><li>Kasmiddelen</li><li>Kas</li></ol></nav>${boom(rgs, { label: rgsLabel, open: ["B", "BLim", "BLimKas"], gekozen: "BLimKasKas", attrs: "data-bw-metpad" })}</div>`, "Het pad volgt de focus: met de pijltjes door de boom lopen en het nieuwe stukje schuift in. Handig in een diep schema."),
  variant("Zoeken in alle niveaus", `<div class="${X}vol"><div class="${X}zoek"><label for="${X}zoek">Zoek in het rekeningschema</label><input class="input" id="${X}zoek" type="search" value="bank" autocomplete="off" data-bw-zoek aria-describedby="${X}treffers"><p class="note ${X}treffers" id="${X}treffers" data-bw-treffers aria-live="polite">Typ om te zoeken in alle niveaus.</p></div>${boom(rgs, { label: rgsLabel, cls: `${X}zoekboom` })}</div>`, "Typ een deel van een naam of code: alleen treffers en hun ouders blijven staan, de takken klappen open en het woord wordt gemarkeerd. Leegmaken zet de boom terug."),
  variant("Glijdende selectie", `<div class="${X}vol ${X}glij" data-bw-glij>${boom(rgs, { label: rgsLabel, open: ["B", "BLim", "BSch"], gekozen: "BLimBan", uit: true }).replace(`<ul role="tree"`, `<span class="${X}merk" aria-hidden="true"></span><ul role="tree"`)}</div>`, "Eén markering glijdt naar de gekozen knoop, ook als takken erboven openen of sluiten. Alleen `transform` beweegt."),
  variant("Diepte als lagen", `<div class="${X}vol">${boom(mappen, { label: "Mappen", open: ["Dossier 2026", "Dossier 2026/Facturen", "Dossier 2026/Facturen/Inkoop"], gekozen: "Dossier 2026/Facturen/Inkoop/2026", cls: `${X}laag`, tellers: true })}</div>`, "Elk niveau is een lichte laag met een lijn links, die bij aanwijzen of focus blauw wordt. Het aantal onderdelen staat naast elke map."),
  variant("Telefoon: stap voor stap inzoomen", tel("Mappen", `<div class="${N}telinhoud ${X}drill">${boom(mappen, { label: "Mappen", zoom: "Dossier 2026", diep: 1, altijd: true, terugTekst: "Terug naar het overzicht", uit: true })}</div>`), "Elke map opent als een eigen scherm dat van rechts inschuift; de terug-kop gaat één niveau omhoog en schuift van links. De boomniveaus blijven voor schermlezers gelijk."),
  variant("Voorstel van de assistent", `<div class="${X}vol"><div class="${X}ai"><p><span class="badge badge-info">Voorstel van de assistent</span></p><p>Inkoopfactuur van Kantoorvakhandel Zuid: printpapier en toner.</p><p>Voorgestelde rubriek: <strong>WBedKan Kantoorkosten</strong>. Jij kiest; er wordt niets geboekt.</p><div class="${X}knoppen"><button type="button" class="btn btn-primary" data-bw-neem="WBedKan">Voorstel overnemen</button><button type="button" class="btn btn-secondary" data-bw-zelf>Zelf kiezen</button></div></div>${boom(rgs, { label: rgsLabel, open: ["W", "WBed"], extra: { WBedKan: `<span class="badge badge-info ${X}vlag">Voorstel</span>` }, klassen: { WBedKan: `${X}voorstel` }, uit: true, uitvoor: "Door jou gekozen: " })}<p class="note">Nog niet geboekt; boeken blijft een eigen handeling.</p></div>`, "De assistent wijst een rubriek aan met een zachte ring die twee keer oplicht; hij noemt geen bedrag en kiest niet zelf. Overnemen of zelf kiezen is jouw handeling."),
];
