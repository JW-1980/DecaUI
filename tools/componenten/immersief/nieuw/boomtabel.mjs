// Kandidaat-component Boomtabel (rubrieken met subtotalen, role="treegrid"). Ontwerp, geen implementatie in
// packages/ui (§2.1). De bedragen en subtotalen zijn vaste voorbeeldtekst: in het product komen ze uit de
// rekenkern (I5); het script rekent niets, het klapt alleen in en uit.
import { variant, staat } from "../runtime.mjs";

// Verzonnen winst-en-verliesrekening. Elk subtotaal is de som van zijn regels (met de hand nagerekend in hele
// centen); `p` is het aandeel in de bovenliggende rubriek in procenten, alleen voor de staafjes.
const BOOM = [
  { id: "opb", naam: "Opbrengsten", a: "128.450,00", b: "117.320,00", d: ["+", "11.130,00"], kids: [
    { id: "dien", naam: "Omzet diensten", a: "96.200,00", b: "88.100,00", d: ["+", "8.100,00"], p: 75, kids: [
      { id: "adv", naam: "Advies", a: "61.400,00", b: "55.900,00", d: ["+", "5.500,00"], p: 64 },
      { id: "trn", naam: "Training", a: "34.800,00", b: "32.200,00", d: ["+", "2.600,00"], p: 36 },
    ] },
    { id: "prod", naam: "Omzet producten", a: "32.250,00", b: "29.220,00", d: ["+", "3.030,00"], p: 25 },
  ] },
  { id: "kos", naam: "Kosten", a: "84.310,00", b: "80.440,00", d: ["+", "3.870,00"], kids: [
    { id: "pers", naam: "Personeels&shy;kosten", a: "52.600,00", b: "49.800,00", d: ["+", "2.800,00"], p: 62, kids: [
      { id: "loon", naam: "Lonen en salarissen", a: "44.100,00", b: "41.900,00", d: ["+", "2.200,00"], p: 84 },
      { id: "soc", naam: "Sociale lasten", a: "8.500,00", b: "7.900,00", d: ["+", "600,00"], p: 16 },
    ] },
    { id: "huis", naam: "Huisvestings&shy;kosten", a: "18.900,00", b: "19.140,00", d: ["−", "240,00"], p: 22 },
    { id: "ov", naam: "Overige bedrijfs&shy;kosten", a: "12.810,00", b: "11.500,00", d: ["+", "1.310,00"], p: 15 },
  ] },
  { id: "bel", naam: "Belastingen over het resultaat", kids: [{ id: "bel-leeg", melding: "Geen rekeningen met boekingen in dit overzicht." }] },
  { id: "res", naam: "Resultaat na belastingen", a: "44.140,00", b: "36.880,00", d: ["+", "7.260,00"], tot: true },
];

const KOP = { a: "Bedrag", b: "Vorig jaar", d: "Verschil" };
const geen = `<span aria-hidden="true">—</span><span class="sr-only">geen bedrag</span>`;
const eur = (v) => `<span class="nw-boomtabel-bd">€&nbsp;${v}</span>`;
const verschil = (d) => `<span class="nw-boomtabel-bd">${d[0]}&nbsp;€&nbsp;${d[1]}</span>`;
const chip = (d) => `<span class="im-x-boomtabel-chip${d[0] === "−" ? " im-x-boomtabel-neer" : ""}"><b aria-hidden="true">▲</b>${d[0]}&nbsp;€&nbsp;${d[1]}<span class="sr-only">${d[0] === "−" ? " lager dan vorig jaar" : " hoger dan vorig jaar"}</span></span>`;
const waarde = (n, k, o) => (n[k] == null ? geen : k === "d" ? (o.chip ? chip(n.d) : verschil(n.d)) : eur(n[k]));

function rijen(nodes, lvl, ouder, o, verborgen, uit) {
  nodes.forEach((n, i) => {
    const heeft = !!n.kids;
    const open = heeft && o.open.includes(n.id);
    const kls = [n.tot ? "nw-boomtabel-tot" : "", n.melding ? "nw-boomtabel-leeg" : "", o.focus === n.id && o.toonFocus ? "nw-boomtabel-toon-focus" : "", o.pad && o.pad.includes(n.id) ? (o.pad[o.pad.length - 1] === n.id ? "im-x-boomtabel-hier" : "im-x-boomtabel-oppad") : ""].filter(Boolean).join(" ");
    const tab = o.focus === n.id || (!o.focus && lvl === 1 && i === 0) ? 0 : -1;
    const attr = `role="row" aria-level="${lvl}" aria-posinset="${i + 1}" aria-setsize="${nodes.length}"${heeft ? ` aria-expanded="${open}"` : ""} data-bt-id="${n.id}"${ouder ? ` data-bt-ouder="${ouder}"` : ""} style="--n:${lvl}" tabindex="${tab}"${kls ? ` class="${kls}"` : ""}${verborgen ? " hidden" : ""}`;
    if (n.melding) {
      uit.push(`<tr ${attr}><td role="gridcell" colspan="${o.kol.length + 1}"><span class="nw-boomtabel-in">${n.melding}</span></td></tr>`);
      return;
    }
    const det = o.kol.slice(1).map((k) => `<span>${KOP[k]} ${n[k] == null ? "—" : k === "d" ? (o.chip ? chip(n.d) : verschil(n.d)) : eur(n[k])}</span>`).join(" ");
    const cellen = o.kol.map((k, j) => `<td role="gridcell" class="nw-boomtabel-b${j ? " nw-boomtabel-x" : ""}">${waarde(n, k, o)}${o.staaf && j === 0 && n.p ? `<span class="im-x-boomtabel-staaf" aria-hidden="true"><i style="--p:${n.p / 100}"></i></span>` : ""}</td>`).join("");
    uit.push(`<tr ${attr}><th role="rowheader" scope="row"><span class="nw-boomtabel-in"><span class="nw-boomtabel-pijl" aria-hidden="true"></span><span class="nw-boomtabel-t">${n.naam}</span></span>${det ? `<span class="nw-boomtabel-det">${det}</span>` : ""}</th>${cellen}</tr>`);
    if (heeft) rijen(n.kids, lvl + 1, n.id, o, verborgen || !open, uit);
  });
}

/** Bouwt een boomtabel. o: { label, open, kol, focus, toonFocus, boor, staaf, chip, pad, scroll, wrap } */
function tabel(opt = {}) {
  const o = { label: "Winst-en-verliesrekening 2026", open: [], kol: ["a", "b"], ...opt };
  const kop = `<thead><tr role="row"><th role="columnheader" scope="col">Omschrijving</th>${o.kol.map((k, j) => `<th role="columnheader" scope="col" class="nw-boomtabel-b${j ? " nw-boomtabel-x" : ""}">${KOP[k]}</th>`).join("")}</tr></thead>`;
  const body = BOOM.map((n, i) => {
    const uit = [];
    rijen([n], 1, null, o, false, uit);
    // posinset en setsize gelden voor het hele eerste niveau, niet per tbody.
    uit[0] = uit[0].replace('aria-posinset="1" aria-setsize="1"', `aria-posinset="${i + 1}" aria-setsize="${BOOM.length}"`).replace(/tabindex="-?\d"/, `tabindex="${o.focus ? (o.focus === n.id ? 0 : -1) : i === 0 ? 0 : -1}"`);
    return `<tbody>${uit.join("")}</tbody>`;
  }).join("");
  const t = `<table class="nw-boomtabel" role="treegrid" aria-label="${o.label}" data-bt${o.boor ? " data-bt-boor" : ""}>${kop}${body}</table>`;
  return `<div class="nw-boomtabel-wrap${o.wrap ? " " + o.wrap : ""}" lang="nl">${o.scroll ? `<div class="nw-boomtabel-scroll">${t}</div>` : t}</div>`;
}

const toetsen = `<p class="nw-boomtabel-toets"><span><kbd>↑</kbd> <kbd>↓</kbd> vorige of volgende regel</span><span><kbd>→</kbd> uitklappen, dan naar de cellen</span><span><kbd>←</kbd> inklappen of naar de rubriek</span><span><kbd>Enter</kbd> in- of uitklappen</span><span><kbd>Home</kbd> <kbd>End</kbd> eerste of laatste regel</span></p>`;

export const css = `
.states > .state:has(.nw-boomtabel-vol), .im-grid > .im-state:has(.nw-boomtabel-vol) { grid-column: 1 / -1; }
.nw-boomtabel-wrap { --stap: 16px; container-type: inline-size; width: 100%; min-width: 0; }
.nw-boomtabel-scroll { max-height: 322px; overflow: auto; overscroll-behavior: contain; scrollbar-width: thin; border: 1px solid var(--outline-variant); border-radius: 8px; }
.nw-boomtabel-scroll::after { content: ""; position: sticky; bottom: 0; z-index: 3; display: block; height: 18px; margin-top: -18px; background: linear-gradient(rgb(26 43 82 / 0), rgb(26 43 82 / .1)); opacity: 0; transition: opacity .25s ease; pointer-events: none; }
.nw-boomtabel-scroll.nw-boomtabel-meer::after { opacity: 1; }
.nw-boomtabel { width: 100%; border-collapse: separate; border-spacing: 0; font-size: .86rem; background: var(--surface-lowest); color: var(--on-surface); }
.nw-boomtabel th, .nw-boomtabel td { height: 44px; padding: 6px 10px; border-bottom: 1px solid var(--outline-variant); text-align: left; vertical-align: middle; font-weight: 400; }
.nw-boomtabel thead th { height: 36px; padding-block: 0; background: var(--surface-lowest); color: var(--on-surface-variant); font-size: .74rem; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; }
.nw-boomtabel-scroll thead th { position: sticky; top: 0; z-index: 2; box-shadow: 0 1px 0 var(--outline-variant); border-bottom: 0; }
.nw-boomtabel .nw-boomtabel-b { width: 1%; text-align: right; white-space: nowrap; font-variant-numeric: tabular-nums; }
.nw-boomtabel-bd { white-space: nowrap; }
.nw-boomtabel tbody tr[aria-expanded] { cursor: pointer; }
.nw-boomtabel tbody tr > * { transition: background-color .2s ease; }
.nw-boomtabel tbody tr:hover > * { background: var(--surface-low); }
.nw-boomtabel tr[aria-expanded] > *, .nw-boomtabel tr[aria-level="1"] > * { font-weight: 600; }
.nw-boomtabel tr[aria-level="1"][aria-expanded="true"] > * { background: #f5f8ff; }
.nw-boomtabel tbody tr:focus-visible, .nw-boomtabel tbody :is(th, td):focus-visible, .nw-boomtabel:not(:focus-within) .nw-boomtabel-toon-focus { outline: 2px solid var(--secondary); outline-offset: -2px; }
.nw-boomtabel tbody tr:focus-visible > *, .nw-boomtabel:not(:focus-within) .nw-boomtabel-toon-focus > * { background: #eef3ff; }
.nw-boomtabel-in { display: flex; align-items: center; gap: 6px; min-width: 0; padding-inline-start: calc((var(--n) - 1) * var(--stap)); }
.nw-boomtabel-pijl { flex: none; display: grid; place-items: center; width: 16px; height: 16px; color: var(--on-surface-variant); }
.nw-boomtabel-pijl::before { content: ""; width: 6px; height: 6px; border-right: 2px solid currentColor; border-bottom: 2px solid currentColor; transform: translateX(-1px) rotate(-45deg); transition: transform .28s cubic-bezier(.2,.8,.2,1); }
.nw-boomtabel tr[aria-expanded="true"] .nw-boomtabel-pijl::before { transform: translateY(-1px) rotate(45deg); }
.nw-boomtabel tr:not([aria-expanded]) .nw-boomtabel-pijl::before { content: none; }
.nw-boomtabel-t { min-width: 0; overflow-wrap: normal; }
.nw-boomtabel-det { display: none; flex-wrap: wrap; gap: 0 10px; margin-top: 2px; padding-inline-start: calc((var(--n) - 1) * var(--stap) + 22px); color: var(--on-surface-variant); font-size: .76rem; font-weight: 400; }
.nw-boomtabel-det > span { white-space: nowrap; }
/* Heel smal: de detailregel springt niet mee in, zodat label en bedrag op een regel blijven; een chip mag onder het label. */
@container (max-width: 289px) { .nw-boomtabel-wrap .nw-boomtabel :is(th, td) { padding-inline: 5px; } .nw-boomtabel-wrap .nw-boomtabel-det { padding-inline-start: 8px; gap: 0 8px; font-size: .7rem; } .nw-boomtabel-det > span:has(.im-x-boomtabel-chip) { white-space: normal; } }
.nw-boomtabel-tot > * { border-top: 2px solid var(--on-surface); border-bottom: 0; font-weight: 700 !important; }
.nw-boomtabel-leeg td { color: var(--on-surface-variant); font-style: italic; }
.nw-boomtabel-leeg .nw-boomtabel-in { padding-inline-start: calc((var(--n) - 1) * var(--stap) + 22px); }
@container (max-width: 459px) {
  .nw-boomtabel { --stap: 10px; }
  .nw-boomtabel .nw-boomtabel-x { display: none; }
  .nw-boomtabel-det { display: flex; padding-inline-start: calc((var(--n) - 1) * var(--stap) + 10px); }
  .nw-boomtabel-leeg .nw-boomtabel-in { padding-inline-start: calc((var(--n) - 1) * var(--stap) + 10px); }
  .nw-boomtabel th, .nw-boomtabel td { padding-inline: 8px; }
}
@container (max-width: 239px) {
  .nw-boomtabel { --stap: 6px; font-size: .8rem; }
  .nw-boomtabel th, .nw-boomtabel td { padding-inline: 4px; }
  .nw-boomtabel-in { gap: 3px; }
  .nw-boomtabel-pijl { width: 12px; }
  .nw-boomtabel thead th { font-size: .68rem; letter-spacing: 0; }
  .nw-boomtabel-det { padding-inline-start: calc((var(--n) - 1) * var(--stap)); font-size: .72rem; }
}
.nw-boomtabel-toets { display: flex; flex-wrap: wrap; gap: 4px 14px; margin: 10px 0 0; color: var(--on-surface-variant); font-size: .76rem; }
.nw-boomtabel-toets kbd { display: inline-block; min-width: 22px; padding: 1px 5px; border: 1px solid var(--outline-variant); border-bottom-width: 2px; border-radius: 4px; background: var(--surface-low); font: inherit; font-weight: 600; text-align: center; color: var(--on-surface); }

/* Gedeelde intrede van nieuw zichtbare regels (alleen in de varianten). */
@keyframes im-x-boomtabel-in { from { opacity: 0; transform: translateY(-6px); } }
@keyframes im-x-boomtabel-schuif { from { opacity: 0; transform: translateX(16px); } }
.im-x-boomtabel :is(.nw-boomtabel-wrap) { width: 100%; }
.im-x-boomtabel { width: 100%; min-width: 0; }
.im-x-boomtabel tr.nw-boomtabel-nieuw > * { animation: im-x-boomtabel-in .42s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(var(--i, 0) * 45ms); }

/* 1. Lijnen per niveau */
.im-x-boomtabel-lijn tbody th { position: relative; }
.im-x-boomtabel-lijn tr:not([aria-level="1"]) > th .nw-boomtabel-in::before { content: ""; position: absolute; top: 0; bottom: 0; left: 10px; width: calc((var(--n) - 1) * var(--stap)); background: repeating-linear-gradient(90deg, transparent 0 7px, #c3d1f3 7px 8px, transparent 8px var(--stap)); transform-origin: top; pointer-events: none; }
.im-x-boomtabel-lijn tr.nw-boomtabel-nieuw .nw-boomtabel-in::before { animation: im-x-boomtabel-groei .5s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(var(--i, 0) * 45ms); }
.im-x-boomtabel-lijn tr[aria-expanded="true"] > th { box-shadow: inset 3px 0 0 #a9bdf2; }
@container (max-width: 459px) { .im-x-boomtabel-lijn tr:not([aria-level="1"]) > th .nw-boomtabel-in::before { left: 8px; } }
@keyframes im-x-boomtabel-groei { from { transform: scaleY(0); } }

/* 2. Spoor naar de rubriek */
.im-x-boomtabel-pad { display: flex; flex-wrap: wrap; align-items: center; gap: 2px 6px; min-height: 36px; margin: 0 0 8px; padding: 6px 10px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); color: var(--on-surface-variant); font-size: .8rem; }
.im-x-boomtabel-pad span { animation: im-x-boomtabel-in .35s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(var(--i, 0) * 60ms); }
.im-x-boomtabel-pad span + span::before { content: "›"; margin-right: 6px; color: var(--outline); }
.im-x-boomtabel-pad span:last-child { color: var(--primary); font-weight: 600; }
.im-x-boomtabel-sw tr > * { transition: background-color .3s ease, box-shadow .3s ease; }
.im-x-boomtabel-sw tr.im-x-boomtabel-oppad > * { background: #f5f8ff; }
.im-x-boomtabel-sw tr.im-x-boomtabel-oppad > :first-child { box-shadow: inset 3px 0 0 #b4c6f3; }
.im-x-boomtabel-sw tr.im-x-boomtabel-hier > * { background: #eaf0ff; }
.im-x-boomtabel-sw tr.im-x-boomtabel-hier > :first-child { box-shadow: inset 3px 0 0 var(--secondary); }

/* 3 en 4. Telefoonkader */
.im-x-boomtabel-tel, .im-x-boomtabel-plak { width: 100%; max-width: 320px; margin: 0 auto; padding: 8px 4px 12px; border: 1px solid var(--outline-variant); border-radius: 22px; background: var(--surface-lowest); }
.im-x-boomtabel-tel::before, .im-x-boomtabel-plak::before { content: ""; display: block; width: 56px; height: 4px; margin: 2px auto 8px; border-radius: 2px; background: var(--outline-variant); }
.im-x-boomtabel-balk { display: flex; align-items: center; gap: 4px; min-height: 44px; margin-bottom: 4px; padding: 0 4px; border-bottom: 1px solid var(--outline-variant); }
.im-x-boomtabel-balk strong { min-width: 0; font-size: .9rem; }
.im-x-boomtabel-terug { display: inline-flex; align-items: center; gap: 4px; min-width: 44px; min-height: 44px; padding: 0 8px; border: 0; border-radius: 8px; background: transparent; color: var(--primary); font: inherit; font-size: .84rem; font-weight: 600; cursor: pointer; }
.im-x-boomtabel-terug[hidden] { display: none; }
.im-x-boomtabel-terug:hover { background: var(--surface-low); }
.im-x-boomtabel-tel .nw-boomtabel-wrap { --stap: 0px; }
.im-x-boomtabel-tel .nw-boomtabel { --stap: 0px; }
.im-x-boomtabel-tel tr.im-x-boomtabel-kop > * { background: var(--surface-low); font-size: .92rem; }
.im-x-boomtabel-tel tr.im-x-boomtabel-kop .nw-boomtabel-pijl::before { transform: translateX(1px) rotate(135deg); }
.im-x-boomtabel-tel tr.nw-boomtabel-nieuw > * { animation-name: im-x-boomtabel-schuif; animation-duration: .38s; animation-delay: calc(var(--i, 0) * 35ms); }
.im-x-boomtabel-tel.im-x-boomtabel-terugwaarts tr.nw-boomtabel-nieuw > * { animation-name: im-x-boomtabel-terug; }
@keyframes im-x-boomtabel-terug { from { opacity: 0; transform: translateX(-16px); } }
.im-x-boomtabel-plak .nw-boomtabel-scroll { max-height: 330px; border: 0; border-radius: 0 0 14px 14px; }
.im-x-boomtabel-plak tbody tr[aria-level="1"] > * { position: sticky; top: 36px; z-index: 1; background: #f3f6ff; box-shadow: 0 1px 0 var(--outline-variant); }
.im-x-boomtabel-plak tbody tr[aria-level="1"]:hover > * { background: var(--surface-low); }
.im-x-boomtabel-plak tbody tr.nw-boomtabel-tot > * { position: static; background: var(--surface-lowest); box-shadow: none; }

/* 5. Aandeel in de rubriek */
.im-x-boomtabel-staaf { display: block; height: 3px; margin-top: 5px; overflow: hidden; border-radius: 2px; background: var(--surface-container); }
.im-x-boomtabel-staaf i { display: block; height: 100%; border-radius: inherit; background: linear-gradient(90deg, #8aa6ee, #316bf3); transform: scaleX(var(--p)); transform-origin: right; }
.im-x-boomtabel-aandeel tr.nw-boomtabel-nieuw .im-x-boomtabel-staaf i { animation: im-x-boomtabel-staaf .7s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(var(--i, 0) * 50ms + 150ms); }
@keyframes im-x-boomtabel-staaf { from { transform: scaleX(0); } }

/* 6. Vergelijken met vorig jaar */
.im-x-boomtabel-chip { display: inline-flex; align-items: center; gap: 5px; padding: 2px 8px; border: 1px solid var(--info-rand); border-radius: 999px; background: var(--info-vlak); color: var(--info-tekst); font-size: .78rem; font-weight: 600; white-space: nowrap; }
.im-x-boomtabel-chip b { font-size: .55rem; }
.im-x-boomtabel-chip.im-x-boomtabel-neer { border-color: var(--outline-variant); background: var(--surface-low); color: var(--on-surface-variant); }
.im-x-boomtabel-chip.im-x-boomtabel-neer b { transform: rotate(180deg); }
.im-x-boomtabel-verg tr.nw-boomtabel-nieuw .im-x-boomtabel-chip { animation: im-x-boomtabel-schuif .45s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(var(--i, 0) * 45ms + 120ms); }
.im-x-boomtabel-verg thead .nw-boomtabel-x:last-child { color: var(--secondary); }

/* 7. Niveau kiezen */
.im-x-boomtabel-nivk { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; margin: 0 0 10px; }
.im-x-boomtabel-nivk > span { color: var(--on-surface-variant); font-size: .8rem; font-weight: 600; }
.im-x-boomtabel-niv { position: relative; display: inline-grid; grid-template-columns: repeat(3, minmax(0, 1fr)); max-width: 100%; padding: 3px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-low); }
.im-x-boomtabel-niv::before { content: ""; position: absolute; top: 3px; bottom: 3px; left: 3px; width: calc((100% - 6px) / 3); border: 1px solid #c3d1f3; border-radius: 7px; background: var(--surface-lowest); transform: translateX(calc(var(--k, 1) * 100%)); transition: transform .45s cubic-bezier(.2,.8,.2,1); }
.im-x-boomtabel-niv button { position: relative; z-index: 1; min-height: 44px; padding: 0 12px; border: 0; border-radius: 7px; background: transparent; color: var(--on-surface-variant); font: inherit; font-size: .84rem; font-weight: 600; cursor: pointer; }
.im-x-boomtabel-niv button[aria-pressed="true"] { color: var(--primary); }
.im-x-boomtabel-nivw tr.nw-boomtabel-nieuw > * { animation-name: im-x-boomtabel-schuif; }
@container (max-width: 299px) { .im-x-boomtabel-niv { width: 100%; } .im-x-boomtabel-niv button { padding: 0 4px; font-size: .8rem; } }
.im-x-boomtabel-nivw { container-type: inline-size; }

/* 8. Zoeken in de boom */
.im-x-boomtabel-zk label { display: block; margin-bottom: 4px; font-size: .82rem; font-weight: 600; }
.im-x-boomtabel-zk .input { max-width: 360px; }
.im-x-boomtabel-zs { min-height: 1.4em; margin: 6px 0 8px; color: var(--on-surface-variant); font-size: .8rem; }
.im-x-boomtabel-zk mark { padding: 0 1px; border-radius: 3px; background: #dfe8ff; color: inherit; box-shadow: inset 0 -2px 0 #9db4ee; }
.im-x-boomtabel-zk tr.nw-boomtabel-nieuw mark { animation: im-x-boomtabel-mark .6s ease both; }
@keyframes im-x-boomtabel-mark { from { background: transparent; box-shadow: inset 0 0 0 transparent; } }
`;

export const js = `(() => {
  const rijen = (t) => [...t.querySelectorAll("tbody tr[aria-level]")];
  const zichtbaar = (t) => rijen(t).filter((r) => !r.hidden);
  const ouder = (t, r) => (r.dataset.btOuder ? t.querySelector('tr[data-bt-id="' + r.dataset.btOuder + '"]') : null);
  const naam = (r) => { const s = r.querySelector(".nw-boomtabel-t"); return s ? s.textContent.replace(/\\u00ad/g, "") : ""; };
  const speel = (lijst) => {
    lijst.forEach((r) => r.classList.remove("nw-boomtabel-nieuw"));
    if (!lijst.length) return;
    void lijst[0].offsetWidth;
    lijst.forEach((r, i) => { r.style.setProperty("--i", Math.min(i, 8)); r.classList.add("nw-boomtabel-nieuw"); });
  };
  // Zichtbaarheid volgt uit de uitklapstand van de voorouders (de rijen staan in boomvolgorde).
  const herbereken = (t) => {
    const stand = new Map(), nieuw = [];
    for (const r of rijen(t)) {
      const o = r.dataset.btOuder ? stand.get(r.dataset.btOuder) : null;
      // Met een actief zoekfilter (t._btFilter) is de zichtbaarheid de doorsnede van filter en uitklapstand.
      const zicht = (!o || (o.zicht && o.r.getAttribute("aria-expanded") === "true")) && (!t._btFilter || t._btFilter.has(r));
      if (zicht && r.hidden) nieuw.push(r);
      r.hidden = !zicht;
      stand.set(r.dataset.btId, { r, zicht });
    }
    meer(t);
    return nieuw;
  };
  // Schaduw onderaan een begrensde scrollhoogte, alleen zolang er nog meer te scrollen valt.
  const meer = (t) => { const s = t.closest(".nw-boomtabel-scroll"); if (s) s.classList.toggle("nw-boomtabel-meer", s.scrollTop + s.clientHeight < s.scrollHeight - 1); };
  const roving = (t, el) => { t.querySelectorAll('tbody [tabindex="0"]').forEach((x) => { x.tabIndex = -1; }); el.tabIndex = 0; };
  const herstel = (t) => { const h = t.querySelector('tbody [tabindex="0"]'); if (!h || h.closest("tr").hidden) { const z = zichtbaar(t)[0]; if (z) roving(t, z); } };
  const schuif = (el) => {
    const s = el.closest(".nw-boomtabel-scroll"); if (!s) return;
    const a = s.getBoundingClientRect(), b = el.getBoundingClientRect(), k = s.querySelector("thead").getBoundingClientRect().height;
    const plak = el.closest(".im-x-boomtabel-plak") && el.closest("tr").getAttribute("aria-level") !== "1" ? 44 : 0;
    if (b.top < a.top + k + plak) s.scrollTop -= a.top + k + plak - b.top; else if (b.bottom > a.bottom) s.scrollTop += b.bottom - a.bottom;
  };
  const focus = (t, el) => { roving(t, el); el.focus({ preventScroll: true }); schuif(el); };
  const boor = (t, kop, terugwaarts) => {
    const keten = new Set(); for (let x = kop; x; x = ouder(t, x)) keten.add(x);
    const zicht = [];
    for (const r of rijen(t)) {
      const z = kop ? r === kop || r.dataset.btOuder === kop.dataset.btId : !r.dataset.btOuder;
      r.hidden = !z; r.classList.toggle("im-x-boomtabel-kop", r === kop);
      if (r.hasAttribute("aria-expanded")) r.setAttribute("aria-expanded", String(keten.has(r)));
      if (z) zicht.push(r);
    }
    const w = t.closest(".im-x-boomtabel-tel");
    if (w) {
      w.classList.toggle("im-x-boomtabel-terugwaarts", !!terugwaarts);
      const knop = w.querySelector("[data-bt-terug]"), o = kop && ouder(t, kop);
      knop.hidden = !kop;
      knop.setAttribute("aria-label", "Terug naar " + (o ? naam(o) : "alle rubrieken"));
    }
    speel(zicht); herstel(t); meer(t);
  };
  const zet = (t, r, open) => {
    if (!r.hasAttribute("aria-expanded") || (r.getAttribute("aria-expanded") === "true") === open) return;
    if (t.hasAttribute("data-bt-boor")) { boor(t, open ? r : ouder(t, r), !open); return; }
    r.setAttribute("aria-expanded", String(open));
    speel(herbereken(t)); herstel(t);
  };
  const wissel = (t, r) => zet(t, r, r.getAttribute("aria-expanded") !== "true");

  document.addEventListener("keydown", (e) => {
    const el = e.target, t = el.closest && el.closest("table[data-bt]");
    if (!t) return;
    const rij = el.closest("tbody tr[aria-level]"); if (!rij) return;
    const z = zichtbaar(t), i = z.indexOf(rij), opRij = el === rij, cellen = [...rij.cells], ci = opRij ? -1 : cellen.indexOf(el);
    let doel = null;
    switch (e.key) {
      case "ArrowDown": case "ArrowUp": {
        const n = z[i + (e.key === "ArrowDown" ? 1 : -1)];
        if (n) doel = opRij ? n : n.cells[Math.min(ci, n.cells.length - 1)];
        break;
      }
      case "ArrowRight":
        if (opRij) { if (rij.getAttribute("aria-expanded") === "false") wissel(t, rij); else doel = cellen[0]; }
        else doel = cellen[ci + 1] || null;
        break;
      case "ArrowLeft":
        if (opRij) { if (rij.getAttribute("aria-expanded") === "true") wissel(t, rij); else doel = ouder(t, rij); }
        else doel = ci === 0 ? rij : cellen[ci - 1];
        break;
      case "Home": doel = opRij ? z[0] : cellen[0]; break;
      case "End": doel = opRij ? z[z.length - 1] : cellen[cellen.length - 1]; break;
      case "Enter": case " ": wissel(t, rij); break;
      default: return;
    }
    e.preventDefault();
    if (doel && !doel.closest("tr").hidden) focus(t, doel);
    else if (rij.hidden) { const v = zichtbaar(t)[0]; if (v) focus(t, v); }
    else if (opRij) focus(t, rij);
  });

  document.addEventListener("click", (e) => {
    const doel = e.target.closest ? e.target : e.target.parentElement;
    if (!doel) return;
    const terug = doel.closest("[data-bt-terug]");
    if (terug) {
      const t = terug.closest(".im-x-boomtabel-tel").querySelector("table[data-bt]"), kop = t.querySelector("tr.im-x-boomtabel-kop");
      if (kop) { boor(t, ouder(t, kop), true); focus(t, zichtbaar(t)[0]); }
      return;
    }
    const niv = doel.closest("[data-bt-niveau]");
    if (niv) {
      const w = niv.closest(".im-x-boomtabel-nivw"), t = w.querySelector("table[data-bt]"), n = Number(niv.dataset.btNiveau);
      w.querySelectorAll("[data-bt-niveau]").forEach((b) => b.setAttribute("aria-pressed", String(b === niv)));
      niv.parentElement.style.setProperty("--k", n - 1);
      rijen(t).forEach((r) => { if (r.hasAttribute("aria-expanded")) r.setAttribute("aria-expanded", String(Number(r.getAttribute("aria-level")) < n)); });
      speel(herbereken(t)); herstel(t);
      return;
    }
    const t = doel.closest("table[data-bt]"); if (!t) return;
    const rij = doel.closest("tbody tr[aria-level]"); if (!rij) return;
    wissel(t, rij);
    if (!rij.hidden) focus(t, rij); else { const v = zichtbaar(t)[0]; if (v) focus(t, v); }
  });

  // Spoor: de keten van de regel onder de aanwijzer of met focus.
  const spoor = (e) => {
    const w = e.target.closest && e.target.closest(".im-x-boomtabel-sw"); if (!w) return;
    const r = e.target.closest("tbody tr[aria-level]"); if (!r || r === w._hier || !r.querySelector(".nw-boomtabel-t")) return;
    w._hier = r;
    const t = r.closest("table");
    w.querySelectorAll(".im-x-boomtabel-oppad, .im-x-boomtabel-hier").forEach((x) => x.classList.remove("im-x-boomtabel-oppad", "im-x-boomtabel-hier"));
    const keten = []; for (let x = r; x; x = ouder(t, x)) keten.unshift(x);
    keten.forEach((x) => x.classList.add(x === r ? "im-x-boomtabel-hier" : "im-x-boomtabel-oppad"));
    w.querySelector(".im-x-boomtabel-pad").replaceChildren(...keten.map((x, i) => { const s = document.createElement("span"); s.textContent = naam(x); s.style.setProperty("--i", i); return s; }));
  };
  document.addEventListener("focusin", spoor);
  document.addEventListener("pointerover", spoor, { passive: true });

  // Zoeken: treffers en hun voorouders blijven zichtbaar; de treffer krijgt een markering.
  const markeer = (s, q) => {
    const org = s.dataset.btTekst; let plat = ""; const idx = [];
    for (let i = 0; i < org.length; i++) if (org[i] !== "\\u00ad") { idx.push(i); plat += org[i]; }
    const p = q ? plat.toLocaleLowerCase("nl").indexOf(q) : -1;
    if (p < 0) { s.textContent = org; return false; }
    const van = idx[p], tot = idx[p + q.length - 1] + 1, m = document.createElement("mark");
    m.textContent = org.slice(van, tot);
    s.replaceChildren(org.slice(0, van), m, org.slice(tot));
    return true;
  };
  const zoek = (inp, stil) => {
    const w = inp.closest(".im-x-boomtabel-zk"), t = w.querySelector("table[data-bt]"), q = inp.value.trim().toLocaleLowerCase("nl"), rs = rijen(t);
    const st = w.querySelector(".im-x-boomtabel-zs");
    rs.forEach((r) => { if (r.hasAttribute("aria-expanded") && r.dataset.btWas == null) r.dataset.btWas = r.getAttribute("aria-expanded"); });
    const treffers = rs.filter((r) => { const s = r.querySelector(".nw-boomtabel-t"); if (!s) return false; if (s.dataset.btTekst == null) s.dataset.btTekst = s.textContent; return markeer(s, q); });
    if (!q) {
      rs.forEach((r) => { if (r.dataset.btWas != null) { r.setAttribute("aria-expanded", r.dataset.btWas); delete r.dataset.btWas; } });
      t._btFilter = null;
      const n = herbereken(t); if (!stil) speel(n); herstel(t); st.textContent = ""; return;
    }
    const toon = new Set(); treffers.forEach((r) => { for (let x = r; x; x = ouder(t, x)) toon.add(x); });
    t._btFilter = toon;
    const nieuw = [];
    rs.forEach((r) => {
      const z = toon.has(r); if (z && r.hidden) nieuw.push(r); r.hidden = !z;
      if (r.hasAttribute("aria-expanded")) r.setAttribute("aria-expanded", String(z && rs.some((k) => toon.has(k) && k.dataset.btOuder === r.dataset.btId)));
    });
    if (!stil) speel(nieuw); herstel(t);
    st.textContent = treffers.length ? treffers.length + (treffers.length === 1 ? " regel" : " regels") + " gevonden voor \\u2018" + inp.value.trim() + "\\u2019." : "Geen regels gevonden voor \\u2018" + inp.value.trim() + "\\u2019.";
  };
  document.addEventListener("input", (e) => { if (e.target.matches && e.target.matches("[data-bt-zoek]")) zoek(e.target); });
  document.addEventListener("scroll", (e) => { const s = e.target; if (s.classList && s.classList.contains("nw-boomtabel-scroll")) meer(s.querySelector("table[data-bt]")); }, { capture: true, passive: true });
  const start = () => { document.querySelectorAll("[data-bt-zoek]").forEach((i) => zoek(i, true)); document.querySelectorAll(".nw-boomtabel-scroll table[data-bt]").forEach(meer); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();

  // Opnieuw afspelen: de zichtbare regels onder de rubrieken komen opnieuw binnen.
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll("table[data-bt]").forEach((t) => speel(zichtbaar(t).filter((r) => t.hasAttribute("data-bt-boor") || r.getAttribute("aria-level") !== "1")));
  });
})();`;

export const sectie = {
  titel: "Boomtabel",
  doel: "Tabel met rijen in niveaus (rubriek, groep, rekening) die in- en uitklappen, met het subtotaal op elke rubriekregel, als `role=\"treegrid\"` volgens het APG-patroon. Voor de balans, de winst-en-verliesrekening en het rekeningschema met saldi. Nog geen component in packages/ui en het patroon komt in onze software nog niet voor: 0 bestanden met `treegrid` of `aria-level` in apps, packages en server (eigen telling); opgenomen omdat vier bronfamilies uit de markt (balans, winst-en-verliesrekening, grootboekschema) het standaardiseren. Nu bouwt `SectieBlok` in apps/web/src/paginas/RapportOnderdelen.tsx (gebruikt door apps/web/src/paginas/BalansPagina.tsx en apps/web/src/paginas/ResultatenrekeningPagina.tsx) elke rubriek als vaste `<tbody>` met kop, voorlopige RGS-groepen met subtotaal en een totaalregel, zonder inklappen; alleen per rekening klapt de drill-down naar de boekingen open. De bedragen en subtotalen komen uit de rekenkern (I5); het component rekent niets.",
  props: [
    ["rijen", "{ id: string; cellen: ReactNode[]; kinderen?: Rij[]; subtotaal?: boolean; totaal?: boolean; melding?: string }[]", "De boom. Een rij met `kinderen` krijgt `aria-expanded`; de bedragen in `cellen` zijn de opgemaakte uitkomsten van de rekenkern, ook het subtotaal van de rubriek. `melding` vult een lege rubriek met één regel tekst."],
    ["kolommen", "{ kop: string; soort: 'tekst' | 'bedrag'; smal?: 'houden' | 'detail' }[]", "De kolommen. De eerste kolom is de omschrijving (`rowheader`). Onder 460px containerbreedte blijven de omschrijving en de eerste bedragkolom staan; kolommen met `smal: 'detail'` (standaard voor de rest) schuiven als detailregel onder de omschrijving."],
    ["uitgeklapt", "string[]", "Id's die bij het openen uitgeklapt zijn. Standaard leeg: alle rubrieken ingeklapt, met hun subtotaal zichtbaar."],
    ["onWissel", "(id: string, open: boolean) => void", "Meldt in- of uitklappen, zodat het scherm de stand kan onthouden. Gecontroleerd gebruik samen met `uitgeklapt`."],
    ["label", "string", "Toegankelijke naam van de tabel (`aria-label`), bijvoorbeeld *Winst-en-verliesrekening 2026*."],
    ["vasteKop", "boolean", "Kop blijft staan bij scrollen binnen een begrensde hoogte. Standaard uit."],
    ["legeTekst", "string", "Tekst in een lege rubriek. Standaard *Geen rekeningen met boekingen in dit overzicht.* (`rapport.geenRekeningen`)."],
    ["Toetsenbord", "↑ ↓ → ← Home End Enter", "Eén tabstop (rovende tabindex). Pijl omhoog en omlaag gaan per regel; rechts klapt uit en gaat daarna naar de cellen; links klapt in of gaat naar de rubriek; Enter wisselt; Home en End gaan naar de eerste of laatste zichtbare regel."],
  ],
  staten: [
    staat("Alle rubrieken ingeklapt", tabel({ wrap: "nw-boomtabel-vol" }), "Vier regels met het subtotaal per rubriek uit de rekenkern. Een tik op de regel of *Enter* klapt de rubriek uit; het pijltje draait mee."),
    staat("Eén rubriek uitgeklapt", tabel({ open: ["opb"], wrap: "nw-boomtabel-vol" }), "De groepen onder *Opbrengsten* springen een niveau in; de rubriekregel houdt zijn subtotaal en krijgt een zachte achtergrond. Op desktop staan alle kolommen naast elkaar."),
    staat("Twee niveaus diep", tabel({ open: ["kos", "pers"], wrap: "nw-boomtabel-vol", scroll: true }), "Rubriek, groep en rekening met `aria-level` 1 tot 3. Bij een begrensde hoogte blijft de kop staan (`vasteKop`)."),
    staat("Lege rubriek", tabel({ open: ["bel"] }), "Een rubriek zonder boekingen toont een streepje (*geen bedrag* voor de schermlezer) en één meldregel. Smal: alleen omschrijving en bedrag; *Vorig jaar* staat als detailregel eronder."),
    staat("Focus en pijltjestoetsen", tabel({ open: ["kos"], focus: "pers", toonFocus: true }) + toetsen, "De regel met focus krijgt een rand van 2px. Probeer het: pijl rechts klapt *Personeelskosten* uit, pijl links gaat terug naar *Kosten*."),
  ],
  verbeterpunten: [
    "Eén boomtabel voor balans, winst-en-verliesrekening en rekeningschema in plaats van de vaste `tbody`-blokken van `SectieBlok`: dezelfde inspringing, dezelfde subtotaalregel en dezelfde lege melding op elk rapport.",
    "Echte treegrid-semantiek (`aria-level`, `aria-expanded`, `aria-posinset`) en het APG-toetsenbord met één tabstop, zodat een lang rapport met de pijltjes te lezen is in plaats van met tientallen tabstops.",
    "Vaste afspraak voor smalle schermen: omschrijving en één bedragkolom, de rest als detailregel. De subtotalen blijven uit de rekenkern komen (I5); het component telt niets op en de drill-down naar boekingen blijft een eigen actie per rekening.",
  ],
};

const tel = (titel) => `<div class="im-x-boomtabel-balk"><button type="button" class="im-x-boomtabel-terug" data-bt-terug hidden aria-label="Terug naar alle rubrieken"><span aria-hidden="true">‹</span> Terug</button><strong>${titel}</strong></div>`;

export const varianten = [
  variant(
    "Lijnen per niveau",
    `<div class="im-x-boomtabel im-x-boomtabel-lijn">${tabel({ open: ["opb", "dien"], wrap: "nw-boomtabel-vol" })}</div>`,
    "Dunne hulplijnen per niveau verbinden de regels met hun rubriek. Bij uitklappen groeien de lijnen van boven naar beneden en schuiven de regels een voor een binnen; de open rubriek krijgt een lichte rand links.",
  ),
  variant(
    "Spoor naar de rubriek",
    `<div class="im-x-boomtabel im-x-boomtabel-sw"><p class="im-x-boomtabel-pad"><span>Kosten</span><span>Personeelskosten</span><span>Sociale lasten</span></p>${tabel({ open: ["kos", "pers"], pad: ["kos", "pers", "soc"] })}</div>`,
    "De regel met focus of onder de aanwijzer licht op, met een zachter spoor langs elke bovenliggende rubriek. Erboven staat het pad, zodat je in een diepe boom weet waar je bent.",
  ),
  variant(
    "Doorklikken op de telefoon",
    `<div class="im-x-boomtabel im-x-boomtabel-tel">${tel("Winst-en-verlies 2026")}${tabel({ boor: true })}</div>`,
    "Op een telefoon toont de boom één niveau tegelijk. Een tik op een rubriek schuift naar de regels eronder, met de rubriek en haar subtotaal als kop; *Terug* of een tik op de kop gaat een niveau omhoog. De pijltjestoetsen werken hetzelfde.",
  ),
  variant(
    "Vaste rubriekkoppen",
    `<div class="im-x-boomtabel im-x-boomtabel-plak">${tabel({ open: ["opb", "kos", "bel"], scroll: true })}</div>`,
    "Een lange, volledig uitgeklapte boom in een telefoonkader. Bij scrollen blijft de rubriek met haar subtotaal bovenaan staan tot de volgende rubriek haar plaats inneemt.",
  ),
  variant(
    "Aandeel in de rubriek",
    `<div class="im-x-boomtabel im-x-boomtabel-aandeel">${tabel({ open: ["kos", "pers"], staaf: true, wrap: "nw-boomtabel-vol" })}</div>`,
    "Onder elk bedrag een staafje van 3px met het aandeel in de rubriek erboven; het groeit mee bij uitklappen. Het bedrag zelf blijft de informatie; het aandeel komt mee uit de rekenkern en het staafje is voor de schermlezer verborgen.",
  ),
  variant(
    "Vergelijken met vorig jaar",
    `<div class="im-x-boomtabel im-x-boomtabel-verg">${tabel({ open: ["opb", "kos"], kol: ["a", "b", "d"], chip: true, wrap: "nw-boomtabel-vol" })}</div>`,
    "Een kolom *Verschil* met een rustig label en een pijl; hoger of lager staat ook in tekst, niet alleen in de richting van de pijl. Kosten die stijgen kleuren niet rood: de boom oordeelt niet. Smal staat het verschil in de detailregel.",
  ),
  variant(
    "Niveau kiezen",
    `<div class="im-x-boomtabel im-x-boomtabel-nivw"><div class="im-x-boomtabel-nivk"><span id="im-x-boomtabel-niv-l">Uitklappen tot</span><div class="im-x-boomtabel-niv" role="group" aria-labelledby="im-x-boomtabel-niv-l" style="--k:1"><button type="button" data-bt-niveau="1" aria-pressed="false">Rubrieken</button><button type="button" data-bt-niveau="2" aria-pressed="true">Groepen</button><button type="button" data-bt-niveau="3" aria-pressed="false">Alles</button></div></div>${tabel({ open: ["opb", "kos", "bel"], wrap: "nw-boomtabel-vol" })}</div>`,
    "Een schuifkeuze klapt de hele boom tot een niveau open: alleen rubrieken, met groepen, of alles. Het blokje glijdt naar de keuze en de nieuwe regels schuiven van links binnen.",
  ),
  variant(
    "Zoeken in de boom",
    `<div class="im-x-boomtabel im-x-boomtabel-zk"><label for="im-x-boomtabel-zoek">Zoek een rekening of groep</label><input class="input" id="im-x-boomtabel-zoek" type="search" value="kosten" autocomplete="off" data-bt-zoek><p class="im-x-boomtabel-zs" role="status"></p>${tabel({ wrap: "nw-boomtabel-vol" })}</div>`,
    "Typen filtert de boom: treffers blijven staan met hun rubriek erboven, de rest verdwijnt en het gevonden woord krijgt een zachte markering. Leeg het veld en de boom komt terug in de stand van daarvoor.",
  ),
];
