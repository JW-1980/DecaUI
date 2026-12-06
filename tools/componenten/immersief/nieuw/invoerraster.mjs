// Kandidaat-component Invoerraster (bewerkbare regels in een tabel). Ontwerp, geen implementatie in packages/ui (§2.1).
// De bedragen in de totaalregel komen in het product uit de rekenkern (I1, I5); deze demo rekent niets zelf uit.
import { variant, staat } from "../runtime.mjs";

const E = (s) => `€&nbsp;${s}`;
const prul = `<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><path d="M4 6h12M8 6V4h4v2m-6 0 1 10h6l1-10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const plus = `<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" focusable="false"><path d="M10 4v12M4 10h12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
const slot = `<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><rect x="4" y="9" width="12" height="8" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M7 9V6.5a3 3 0 0 1 6 0V9" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`;
const chev = `<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const R1 = { oms: "Advieswerk oktober", aantal: "12", prijs: "95,00", btw: "21", bedrag: E("1.140,00") };
const R2 = { oms: "Reiskosten", aantal: "1", prijs: "42,50", btw: "21", bedrag: E("42,50") };
const LEEG = { oms: "", aantal: "", prijs: "", btw: "21", bedrag: `<span aria-hidden="true">&mdash;</span><span class="sr-only">nog geen bedrag</span>` };

const cl = (id, t, n, extra = "") => `<label class="nw-ir-cl" for="${id}">${t}<span class="sr-only">${extra}, regel ${n}</span></label>`;
const btwSel = (id, w, attr = "") =>
  `<select class="input" id="${id}" data-g${attr}><option value="21"${w === "21" ? " selected" : ""}>21%</option><option value="9"${w === "9" ? " selected" : ""}>9%</option></select>`;

// Eén bewerkbare factuurregel. o.fout = { veld, tekst } koppelt een foutrij; o.val zet de controle van variant 5 aan.
const rij = (p, n, r, o = {}) => {
  const q = `${p}-${n}`;
  const inv = (veld) => (o.fout && o.fout.veld === veld ? ` aria-invalid="true" aria-describedby="${q}-f${veld[0]}"` : "");
  const chk = (veld) => (o.val ? ` data-ir-check="${veld}"` : "");
  const ro = o.kern ? " readonly" : "";
  const streep = o.val ? `<i class="im-x-invoerraster-streep" aria-hidden="true"></i>` : "";
  const foutrij = o.val
    ? `<tr class="nw-ir-foutrij"><td colspan="6"><p class="nw-ir-fout" id="${q}-fa"${o.fout && o.fout.veld === "aantal" ? "" : " hidden"}>Regel ${n}, aantal: voer een aantal in, bijvoorbeeld 12 of 12,5.</p><p class="nw-ir-fout" id="${q}-fp" hidden>Regel ${n}, prijs: voer een bedrag in, bijvoorbeeld 95,00.</p></td></tr>`
    : o.fout
      ? `<tr class="nw-ir-foutrij"><td colspan="6"><p class="nw-ir-fout" id="${q}-f${o.fout.veld[0]}">${o.fout.tekst}</p></td></tr>`
      : "";
  return `<tr class="nw-ir-rij${o.nieuw ? " is-nieuw" : ""}${o.rust ? " is-rust" : ""}${o.fout ? " heeft-fout" : ""}"${o.weg ? " hidden data-ir-weg-wacht" : ""}>`
    + `<td class="nw-ir-oms vol">${cl(q + "-o", "Omschrijving", n)}<input class="input" id="${q}-o" value="${r.oms}" autocomplete="off"${ro}${o.nieuw ? ' placeholder="Bijv. Advieswerk"' : ""}></td>`
    + `<td>${cl(q + "-a", "Aantal", n)}<input class="input" id="${q}-a" inputmode="decimal" autocomplete="off" value="${r.aantal}"${ro} data-g${chk("aantal")}${inv("aantal")}>${streep}</td>`
    + `<td>${cl(q + "-p", "Prijs", n, " in euro")}<div class="group"><span class="addon" aria-hidden="true">€</span><input class="input" id="${q}-p" inputmode="decimal" autocomplete="off" value="${r.prijs}"${ro} data-g${chk("prijs")}${inv("prijs")}></div>${streep}</td>`
    + `<td>${cl(q + "-b", "Btw", n)}${btwSel(q + "-b", r.btw, o.kern ? " data-ir-kern-sel" : "")}</td>`
    + `<td class="nw-ir-bedrag"><span class="nw-ir-cl">Bedrag</span><span class="nw-ir-bd">${r.bedrag}</span></td>`
    + `<td class="nw-ir-actie vol">${o.kern ? "" : `<button type="button" class="btn btn-text nw-ir-weg" data-ir-weg aria-label="Regel ${n} verwijderen${r.oms ? ": " + r.oms : ""}">${prul}<span class="nw-ir-wt">Verwijderen</span></button>`}</td></tr>${foutrij}`;
};
const leesRij = (r) =>
  `<tr><td class="vol"><span class="nw-ir-cl">Omschrijving</span>${r.oms}</td><td><span class="nw-ir-cl">Aantal</span>${r.aantal}</td><td><span class="nw-ir-cl">Prijs</span><span class="nw-ir-bd">${E(r.prijs)}</span></td><td><span class="nw-ir-cl">Btw</span>${r.btw}%</td><td class="nw-ir-bedrag"><span class="nw-ir-cl">Bedrag</span><span class="nw-ir-bd">${r.bedrag}</span></td></tr>`;

const kop = (lees) =>
  `<thead><tr><th scope="col">Omschrijving</th><th scope="col">Aantal</th><th scope="col">Prijs</th><th scope="col">Btw</th><th scope="col" class="amount">Bedrag</th>${lees ? "" : `<th scope="col"><span class="sr-only">Acties</span></th>`}</tr></thead>`;

// Totalen: in het product een ReactNode uit de rekenkern. Hier vaste, met de hand nagerekende uitkomsten (per regel HALF_UP).
const tot = (excl, btw, totaal, bron = "Totalen berekend door de rekenkern.", k = false) =>
  `<dl class="nw-ir-tot"><div><dt>Totaal excl. btw</dt><dd${k ? ' data-ir-k="0"' : ""}>${excl}</dd></div><div><dt>Btw</dt><dd${k ? ' data-ir-k="1"' : ""}>${btw}</dd></div><div class="eind"><dt>Totaal</dt><dd${k ? ' data-ir-k="2"' : ""}>${totaal}</dd></div></dl><p class="nw-ir-bron">${bron}</p>`;
const T2 = tot(E("1.182,50"), E("248,33"), E("1.430,83"));
const toeKnop = `<button type="button" class="btn btn-secondary" data-ir-toe>${plus}Regel toevoegen</button>`;
const ongedaan = (tekst = "", verborgen = true, loop = false) =>
  `<div class="nw-ir-ongedaan"${verborgen ? " hidden" : ""}><span data-ir-tekst>${tekst}</span><button type="button" class="btn btn-text" data-ir-terug>Ongedaan maken</button>${loop ? `<i class="im-x-invoerraster-loop" aria-hidden="true"></i>` : ""}</div>`;

const raster = (p, rijen, { lees = false, vol = true, cls = "", attr = "", voor = "", voet, toe = true, tussen = lees ? "" : ongedaan() } = {}) =>
  `<div class="nw-ir nw-ir-f${vol ? " nw-ir-vol" : ""}${lees ? " is-lees" : ""}${cls ? " " + cls : ""}" data-ir${attr}>${voor}`
  + `<table class="table nw-ir-t"><caption class="sr-only">Factuurregels</caption>${kop(lees)}<tbody>${rijen}</tbody></table>${tussen}`
  + `<div class="nw-ir-voet">${toe && !lees ? toeKnop : ""}<div class="nw-ir-som">${voet ?? T2}</div></div>`
  + (lees ? "" : `<template class="nw-ir-sjab">${rij(p, "__N__", LEEG, { nieuw: true })}</template>`)
  + `<p class="sr-only" role="status" data-ir-status></p></div>`;

const breedTot = tot(E("1.140,00"), E("239,40"), E("1.379,40"));

export const css = `
.nw-ir { container: nwir / inline-size; width: 100%; min-width: 0; text-align: left; }
.states > .state:has(.nw-ir-vol), .im-grid > .im-state:has(.nw-ir-vol) { grid-column: 1 / -1; }
.nw-ir-t { table-layout: fixed; }
.nw-ir-t th { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.nw-ir-t td { position: relative; padding: 6px; vertical-align: top; min-width: 0; }
.nw-ir-t th:first-child, .nw-ir-t td:first-child { padding-left: 10px; }
.nw-ir-f th:nth-child(2) { width: 84px; } .nw-ir-f th:nth-child(3) { width: 136px; } .nw-ir-f th:nth-child(4) { width: 96px; } .nw-ir-f th:nth-child(5) { width: 118px; } .nw-ir-f th:nth-child(6) { width: 56px; }
.nw-ir-t .input { min-width: 0; }
.nw-ir-t .group .input { padding: 0 8px; } .nw-ir-t .addon { padding: 0 9px; }
.nw-ir-cl { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.nw-ir-t td.nw-ir-bedrag { text-align: right; padding-right: 10px; }
.nw-ir-bd { display: inline-block; line-height: 44px; white-space: nowrap; font-variant-numeric: tabular-nums; }
.is-lees .nw-ir-t td { padding-top: 10px; padding-bottom: 10px; } .is-lees .nw-ir-bd { line-height: inherit; }
.nw-ir-weg { width: 44px; padding: 0 !important; color: var(--on-surface-variant); }
.nw-ir-weg:hover { color: var(--error); } .nw-ir-wt { display: none; }
.nw-ir-t tr.is-nieuw > td:first-child { box-shadow: inset 3px 0 0 var(--secondary); }
.nw-ir-t tr[hidden], .nw-ir-ongedaan[hidden], .nw-ir-fout[hidden] { display: none !important; }
.nw-ir-t [aria-invalid="true"] { border-color: var(--kritiek-tekst); background: var(--kritiek-vlak); }
.nw-ir-t .group:has([aria-invalid="true"]) { border-color: var(--kritiek-tekst); }
.nw-ir-t .group [aria-invalid="true"] { background: var(--kritiek-vlak); }
.nw-ir-t tr.nw-ir-foutrij td { padding: 0 10px 8px; border-bottom: 1px solid var(--outline-variant); }
.nw-ir-t tr:has(+ .nw-ir-foutrij) td { border-bottom: 0; }
.nw-ir-t tr.nw-ir-foutrij:not(:has(.nw-ir-fout:not([hidden]))) td { padding: 0; }
.nw-ir-fout { margin: 4px 0 0; color: var(--kritiek-tekst); font-size: .8rem; font-weight: 600; }
.nw-ir-voet { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: 12px; margin-top: 12px; }
.nw-ir-som { margin-left: auto; min-width: min(260px, 100%); }
.nw-ir-tot { margin: 0; display: grid; gap: 4px; font-variant-numeric: tabular-nums; font-size: .9rem; }
.nw-ir-tot > div { display: flex; justify-content: space-between; gap: 16px; }
.nw-ir-tot dt { color: var(--on-surface-variant); } .nw-ir-tot dd { margin: 0; white-space: nowrap; font-weight: 600; }
.nw-ir-tot .eind { border-top: 1px solid var(--outline-variant); padding-top: 6px; font-size: 1rem; font-weight: 700; }
.nw-ir-tot .eind dt { color: var(--on-surface); }
.nw-ir-tot.is-oud dd { color: var(--on-surface-variant); }
.nw-ir-bron { margin: 6px 0 0; font-size: .76rem; color: var(--on-surface-variant); text-align: right; }
.nw-ir-ongedaan { position: relative; overflow: hidden; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 8px; margin-top: 10px; padding: 0 4px 0 12px; border: 1px solid var(--info-rand); border-radius: 8px; background: var(--info-vlak); color: var(--info-tekst); font-size: .86rem; }
.nw-ir-slot { display: flex; gap: 10px; align-items: flex-start; margin-bottom: 10px; }
.nw-ir-slot svg { flex: none; margin-top: 2px; } .nw-ir-slot p { margin: 0; }
.nw-ir-smal { max-width: 340px; margin: 0 auto; }
@container nwir (max-width: 679px) {
  .nw-ir-t, .nw-ir-t tbody, .nw-ir-t td { display: block; width: auto; }
  .nw-ir-t thead { display: none; }
  .nw-ir-t tr { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px 12px; margin: 0 0 10px; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
  .nw-ir-t td, .nw-ir-t td:first-child, .is-lees .nw-ir-t td { padding: 0; border: 0; }
  .nw-ir-t .vol { grid-column: 1 / -1; }
  .nw-ir-cl { position: static; display: block; width: auto; height: auto; clip: auto; overflow: visible; white-space: normal; margin: 0 0 4px; font-size: .78rem; font-weight: 600; color: var(--on-surface-variant); }
  .nw-ir-t td.nw-ir-bedrag { text-align: left; } .nw-ir-bd { font-weight: 600; }
  .nw-ir-actie { justify-self: end; } .nw-ir-weg { width: auto; padding: 0 10px !important; } .nw-ir-wt { display: inline; }
  .nw-ir-t tr.is-nieuw { border-color: var(--secondary); } .nw-ir-t tr.is-nieuw > td:first-child { box-shadow: none; }
  .nw-ir-t tr.nw-ir-foutrij { display: block; margin: -6px 0 12px; padding: 0 4px; border: 0; background: none; }
  .nw-ir-t tr.nw-ir-foutrij td { padding: 0; border: 0; }
  .nw-ir-t tr.heeft-fout { border-color: var(--kritiek-rand); }
  .nw-ir-som { width: 100%; }
  .nw-ir-t td.nw-ir-actie:empty { display: none; }
}

/* 1 Focusrij en kolomlicht */
.im-x-invoerraster-licht td { isolation: isolate; }
.im-x-invoerraster-licht tbody td::before { content: ""; position: absolute; inset: 0; z-index: -1; background: linear-gradient(90deg, rgba(49,107,243,.09), rgba(49,107,243,.04)); opacity: 0; transition: opacity .35s cubic-bezier(.2,.8,.2,1); pointer-events: none; }
.im-x-invoerraster-licht tbody tr:focus-within td::before, .im-x-invoerraster-licht table:not(:focus-within) tr.is-rust td::before { opacity: 1; }
.im-x-invoerraster-licht tbody tr > td:first-child::after { content: ""; position: absolute; left: 0; top: 6px; bottom: 6px; width: 3px; border-radius: 3px; background: linear-gradient(#316bf3, #00288e); transform: scaleY(0); transition: transform .4s cubic-bezier(.2,.8,.2,1); }
.im-x-invoerraster-licht tbody tr:focus-within > td:first-child::after, .im-x-invoerraster-licht table:not(:focus-within) tr.is-rust > td:first-child::after { transform: none; }
.im-x-invoerraster-licht th { position: relative; transition: color .3s; }
.im-x-invoerraster-licht th::after { content: ""; position: absolute; left: 8px; right: 8px; bottom: -1px; height: 2px; border-radius: 2px; background: var(--secondary); transform: scaleX(0); transition: transform .4s cubic-bezier(.2,.8,.2,1); }
.im-x-invoerraster-licht table:has(tbody td:nth-child(1):focus-within) th:nth-child(1),
.im-x-invoerraster-licht table:has(tbody td:nth-child(2):focus-within) th:nth-child(2),
.im-x-invoerraster-licht table:has(tbody td:nth-child(3):focus-within) th:nth-child(3),
.im-x-invoerraster-licht table:has(tbody td:nth-child(4):focus-within) th:nth-child(4),
.im-x-invoerraster-licht table:not(:focus-within) th:nth-child(2) { color: var(--primary); }
.im-x-invoerraster-licht table:has(tbody td:nth-child(1):focus-within) th:nth-child(1)::after,
.im-x-invoerraster-licht table:has(tbody td:nth-child(2):focus-within) th:nth-child(2)::after,
.im-x-invoerraster-licht table:has(tbody td:nth-child(3):focus-within) th:nth-child(3)::after,
.im-x-invoerraster-licht table:has(tbody td:nth-child(4):focus-within) th:nth-child(4)::after,
.im-x-invoerraster-licht table:not(:focus-within) th:nth-child(2)::after { transform: none; }
.im-x-invoerraster-tip { display: flex; align-items: center; gap: 8px; margin: 0 0 10px; color: var(--on-surface-variant); font-size: .8rem; }
.im-x-invoerraster-tip::before { content: ""; flex: none; width: 3px; height: 16px; border-radius: 3px; background: var(--secondary); }
@container nwir (max-width: 679px) { .im-x-invoerraster-licht tbody tr:focus-within, .im-x-invoerraster-licht table:not(:focus-within) tr.is-rust { border-color: var(--secondary); } .im-x-invoerraster-licht tbody tr > td:first-child::after { left: -12px; top: -12px; bottom: auto; height: 100%; } }

/* 2 Invliegen en ongedaan maken */
.im-x-invoerraster-in > td > * { animation: im-x-invoerraster-in .45s cubic-bezier(.2,.8,.2,1) both; }
.im-x-invoerraster-in > td:nth-child(2) > * { animation-delay: .04s; } .im-x-invoerraster-in > td:nth-child(3) > * { animation-delay: .08s; } .im-x-invoerraster-in > td:nth-child(n+4) > * { animation-delay: .12s; }
@keyframes im-x-invoerraster-in { from { opacity: 0; transform: translateY(-8px); } }
.im-x-invoerraster-uit > td > * { animation: im-x-invoerraster-uit .3s cubic-bezier(.4,0,1,1) forwards; }
@keyframes im-x-invoerraster-uit { to { opacity: 0; transform: translateX(18px); } }
.im-x-invoerraster-loop { position: absolute; left: 0; right: 0; bottom: 0; height: 3px; background: linear-gradient(90deg, #316bf3, #00288e); transform-origin: left center; }
.nw-ir-ongedaan.loopt .im-x-invoerraster-loop { animation: im-x-invoerraster-loop 7s linear forwards; }
.nw-ir-ongedaan.loopt:is(:hover, :focus-within) .im-x-invoerraster-loop { animation-play-state: paused; }
@keyframes im-x-invoerraster-loop { from { transform: scaleX(1); } to { transform: scaleX(0); } }
.im-x-invoerraster-schuif:not([hidden]) { animation: im-x-invoerraster-in .4s cubic-bezier(.2,.8,.2,1) both; }

/* 3 Totaal uit de rekenkern */
.im-x-invoerraster-kern .nw-ir-som { padding: 10px 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: linear-gradient(135deg, #f6f8ff, #eef3ff); }
.im-x-invoerraster-kern .nw-ir-tot dd { display: inline-block; }
.im-x-invoerraster-kern input[readonly] { background: transparent; border-style: dashed; color: var(--on-surface-variant); }
.im-x-invoerraster-kern .group:has(input[readonly]) { border-style: dashed; background: transparent; }
.im-x-invoerraster-kern .group input[readonly] { border: 0; }
.im-x-invoerraster-kern .is-rekent dd { opacity: .45; transition: opacity .2s; }
.im-x-invoerraster-kern .nw-ir-bron { display: flex; align-items: center; justify-content: flex-end; gap: 6px; }
.im-x-invoerraster-kern .nw-ir-bron::before { content: ""; width: 12px; height: 12px; border-radius: 50%; border: 2px solid var(--succes-tekst); background: var(--succes-vlak); }
.im-x-invoerraster-kern .rekent .nw-ir-bron::before { border-color: var(--surface-container) var(--surface-container) var(--secondary) var(--secondary); background: none; animation: im-x-invoerraster-draai .7s linear infinite; }
.im-x-invoerraster-kern .oud .nw-ir-bron::before { border-color: var(--aandacht-tekst); background: var(--aandacht-vlak); }
@keyframes im-x-invoerraster-draai { to { transform: rotate(360deg); } }
.im-x-invoerraster-flip { animation: im-x-invoerraster-flip .5s cubic-bezier(.2,.8,.2,1); color: var(--primary); }
@keyframes im-x-invoerraster-flip { from { opacity: 0; transform: translateY(-7px); } }

/* 4 Spreadsheetnavigatie */
.im-x-invoerraster-nav { position: relative; }
.im-x-invoerraster-kader { position: absolute; left: 0; top: 0; z-index: 2; border: 2px solid var(--secondary); border-radius: 9px; box-shadow: 0 0 0 4px rgba(49,107,243,.13); pointer-events: none; opacity: 0; transition: transform .32s cubic-bezier(.2,.8,.2,1), opacity .25s; }
.im-x-invoerraster-kader.aan { opacity: 1; }
.im-x-invoerraster-toetsen { display: flex; flex-wrap: wrap; gap: 6px 12px; margin: 0 0 10px; color: var(--on-surface-variant); font-size: .8rem; }
.im-x-invoerraster-toetsen kbd { display: inline-block; min-width: 22px; margin-right: 4px; padding: 1px 6px; border: 1px solid var(--outline); border-bottom-width: 2px; border-radius: 5px; background: var(--surface-lowest); font: 600 .74rem var(--mono); text-align: center; }

/* 5 Foutbegeleiding */
.im-x-invoerraster-streep { position: absolute; left: 8px; right: 8px; top: 48px; height: 2px; border-radius: 2px; background: var(--kritiek-tekst); transform: scaleX(0); transform-origin: left center; transition: transform .45s cubic-bezier(.2,.8,.2,1); }
.im-x-invoerraster-val td:has([aria-invalid="true"]) .im-x-invoerraster-streep { transform: none; }
.im-x-invoerraster-sam { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; margin: 0 0 10px; padding: 4px 6px 4px 12px; border: 1px solid var(--kritiek-rand); border-radius: 8px; background: var(--kritiek-vlak); color: var(--kritiek-tekst); font-size: .86rem; font-weight: 600; }
.im-x-invoerraster-sam.goed { border-color: var(--succes-rand); background: var(--succes-vlak); color: var(--succes-tekst); }
.im-x-invoerraster-sam p { margin: 0; } .im-x-invoerraster-sam ul { display: contents; list-style: none; }
.im-x-invoerraster-sam .btn { color: var(--kritiek-tekst); text-decoration: underline; }
@container nwir (max-width: 679px) { .im-x-invoerraster-streep { left: 0; right: 0; top: auto; bottom: -3px; } }

/* 6 en 7 Telefoon */
.im-x-invoerraster-tel { position: relative; overflow: hidden; width: 100%; max-width: 340px; margin: 0 auto; border: 1px solid var(--outline-variant); border-radius: 22px; background: var(--surface-low); text-align: left; }
.im-x-invoerraster-tel .tk { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 14px 16px 10px; }
.im-x-invoerraster-tel .tk strong { font-size: .95rem; white-space: nowrap; }
.im-x-invoerraster-tel ul { list-style: none; margin: 0; padding: 0 10px; display: grid; gap: 8px; }
.im-x-invoerraster-tel li { min-width: 0; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface-lowest); }
.im-x-invoerraster-tel .tv { padding: 12px 16px 16px; }
.im-x-invoerraster-tel .tv .nw-ir-tot { font-size: .86rem; }
.im-x-invoerraster-tel .tv .btn { width: 100%; margin-top: 10px; }
.im-x-invoerraster-som { display: grid; grid-template-columns: minmax(0, 1fr) auto 18px; align-items: center; gap: 2px 10px; width: 100%; min-height: 56px; padding: 8px 12px; border: 0; border-radius: 12px; background: none; color: var(--on-surface); font: inherit; text-align: left; cursor: pointer; }
.im-x-invoerraster-som .o, .im-x-invoerraster-rg .o { font-weight: 600; overflow-wrap: break-word; min-width: 0; }
.im-x-invoerraster-pan[hidden], .im-x-invoerraster-lade[hidden], .im-x-invoerraster-scrim[hidden] { display: none; }
.im-x-invoerraster-som .d, .im-x-invoerraster-rg .d { grid-column: 1; font-size: .78rem; color: var(--on-surface-variant); }
.im-x-invoerraster-som .o, .im-x-invoerraster-rg .o { grid-column: 1 / 3; }
.im-x-invoerraster-som .b, .im-x-invoerraster-rg .b { grid-row: 2; grid-column: 2; font-weight: 600; white-space: nowrap; font-variant-numeric: tabular-nums; }
.im-x-invoerraster-som .d, .im-x-invoerraster-rg .d { grid-row: 2; }
.im-x-invoerraster-som svg { grid-row: 1 / 3; grid-column: 3; color: var(--primary); transition: transform .35s cubic-bezier(.2,.8,.2,1); }
.im-x-invoerraster-som[aria-expanded="true"] svg { transform: rotate(180deg); }
.im-x-invoerraster-tel h4 { margin: 0; font-size: inherit; }
.im-x-invoerraster-tel li:has([aria-expanded="true"]) { border-color: var(--secondary); box-shadow: 0 0 0 3px rgba(49,107,243,.1); }
.im-x-invoerraster-pan { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; padding: 2px 12px 12px; }
.im-x-invoerraster-pan:not([hidden]) { animation: im-x-invoerraster-in .4s cubic-bezier(.2,.8,.2,1) both; }
.im-x-invoerraster-pan .vol { grid-column: 1 / -1; } .im-x-invoerraster-pan .field { min-width: 0; }
.im-x-invoerraster-oud { color: var(--aandacht-tekst) !important; font-weight: 600; }
.im-x-invoerraster-rg { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 2px 10px; padding: 10px 6px 10px 12px; }
.im-x-invoerraster-rg .btn { grid-column: 1 / -1; justify-self: end; margin: 2px -2px -4px 0; }
.im-x-invoerraster-scrim { position: absolute; inset: 0; z-index: 3; background: rgba(15,23,42,.32); }
.im-x-invoerraster-scrim:not([hidden]) { animation: im-x-invoerraster-vaag .3s ease-out both; }
@keyframes im-x-invoerraster-vaag { from { opacity: 0; } }
.im-x-invoerraster-lade { position: absolute; left: 0; right: 0; bottom: 0; z-index: 4; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; padding: 8px 16px 16px; border-radius: 20px 20px 0 0; background: var(--surface-lowest); box-shadow: 0 -8px 24px rgba(0,40,142,.14); }
.im-x-invoerraster-lade:not([hidden]) { animation: im-x-invoerraster-op .42s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-x-invoerraster-op { from { transform: translateY(100%); } }
.im-x-invoerraster-lade .greep { grid-column: 1 / -1; justify-self: center; width: 40px; height: 4px; border-radius: 4px; background: var(--outline-variant); }
.im-x-invoerraster-lade h4, .im-x-invoerraster-lade .vol { grid-column: 1 / -1; }
.im-x-invoerraster-lade .acties { grid-column: 1 / -1; display: flex; gap: 8px; } .im-x-invoerraster-lade .acties .btn { flex: 1; }
.im-x-invoerraster-ladeframe { min-height: 470px; }

/* 8 Memoriaal met balans */
.nw-ir-m th:nth-child(1) { width: 310px; } .nw-ir-m td:nth-child(3) .input, .nw-ir-m td:nth-child(4) .input { text-align: right; } .nw-ir-m th:nth-child(3), .nw-ir-m th:nth-child(4) { width: 132px; } .nw-ir-m th:nth-child(5) { width: 56px; }
.im-x-invoerraster-ai { display: flex; flex-wrap: wrap; align-items: center; gap: 0 6px; margin-top: 6px; padding: 2px 2px 2px 10px; border: 1px dashed #7c3aed66; border-radius: 8px; background: linear-gradient(135deg, #f5f3ff, #eef2ff); color: #5b21b6; font-size: .78rem; }
.im-x-invoerraster-ai[hidden] { display: none; }
.im-x-invoerraster-ai .btn { color: #5b21b6; }
.im-x-invoerraster-waag { display: flex; align-items: center; gap: 12px; margin-right: auto; color: var(--succes-tekst); font-size: .86rem; font-weight: 600; }
.im-x-invoerraster-waag svg { flex: none; overflow: visible; }
.im-x-invoerraster-waag.oud { color: var(--aandacht-tekst); } .im-x-invoerraster-waag.oud .balk { animation: none; opacity: .45; }
.im-x-invoerraster-waag .balk { transform-box: view-box; transform-origin: 32px 14px; animation: im-x-invoerraster-waag 1.6s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-x-invoerraster-waag { 0% { transform: rotate(9deg); } 45% { transform: rotate(-3deg); } 75% { transform: rotate(1deg); } 100% { transform: none; } }
@media (prefers-reduced-motion: reduce) { .im-x-invoerraster-kader { transition: none; } }
`;

export const js = `(() => {
  const P = "im-x-invoerraster";
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const OUD = "Gewijzigd: de totalen volgen na herberekening door de rekenkern (niet in deze demo).";
  const status = (r, t) => { const s = r.querySelector("[data-ir-status]"); if (s) s.textContent = t; };
  const oud = (r, t) => {
    r.dataset.irAfwijk = "1";
    const d = r.querySelector(".nw-ir-tot"), b = r.querySelector(".nw-ir-bron");
    if (d) d.classList.add("is-oud"); if (b) b.textContent = t || OUD;
    const s = r.querySelector(".nw-ir-som"); if (s) { s.classList.remove("rekent"); s.classList.add("oud"); }
    const w = r.querySelector("." + P + "-waag"); if (w) { w.classList.add("oud"); w.querySelector("span").textContent = "Wacht op de rekenkern"; }
  };
  const herstart = (el, k) => { el.classList.remove(k); void el.offsetWidth; el.classList.add(k); };
  const anim = (r) => r.hasAttribute("data-ir-anim") && !rustig;
  const definitief = (r) => { const tr = r.querySelector("tr[data-ir-weg-wacht]"); if (tr) { const f = tr.nextElementSibling; if (f && f.classList.contains("nw-ir-foutrij")) f.remove(); tr.remove(); } };
  const weg = (knop) => {
    const r = knop.closest("[data-ir]"), tr = knop.closest("tr");
    definitief(r);
    const naam = (tr.querySelector("input") || {}).value || "";
    tr.setAttribute("data-ir-weg-wacht", "");
    const klaar = () => { tr.hidden = true; tr.classList.remove(P + "-uit"); };
    if (anim(r)) { tr.classList.add(P + "-uit"); tr.addEventListener("animationend", klaar, { once: true }); } else klaar();
    const m = r.querySelector(".nw-ir-ongedaan");
    const fr = tr.nextElementSibling; if (fr && fr.classList.contains("nw-ir-foutrij")) fr.hidden = true;
    m.querySelector("[data-ir-tekst]").textContent = naam.trim() ? "Regel \\u2018" + naam.trim() + "\\u2019 is verwijderd." : "Lege regel is verwijderd.";
    m.hidden = false; herstart(m, "loopt");
    m.querySelector("[data-ir-terug]").focus({ preventScroll: true });
    if (r.querySelector("[data-ir-check]")) controleer(r); else oud(r);
  };
  const terug = (knop) => {
    const r = knop.closest("[data-ir]"), tr = r.querySelector("tr[data-ir-weg-wacht]"), m = knop.closest(".nw-ir-ongedaan");
    m.hidden = true; m.classList.remove("loopt");
    if (!tr) return;
    tr.hidden = false; tr.removeAttribute("data-ir-weg-wacht");
    const fr = tr.nextElementSibling; if (fr && fr.classList.contains("nw-ir-foutrij")) fr.hidden = false;
    if (anim(r)) herstart(tr, P + "-in");
    const i = tr.querySelector("input"); if (i) i.focus({ preventScroll: true });
    status(r, "De regel is teruggezet."); if (r.querySelector("[data-ir-check]")) controleer(r); else oud(r);
  };
  const toe = (knop) => {
    const r = knop.closest("[data-ir]"), t = r.querySelector("template.nw-ir-sjab"), tb = r.querySelector("tbody");
    const k = (Number(r.dataset.irN) || 100) + 1; r.dataset.irN = String(k);
    const n = tb.querySelectorAll("tr.nw-ir-rij:not([hidden])").length + 1;
    tb.insertAdjacentHTML("beforeend", t.innerHTML.split("-__N__-").join("-" + k + "-").split("__N__").join(String(n)));
    const rijen = tb.querySelectorAll("tr.nw-ir-rij"), nieuw = rijen[rijen.length - 1];
    if (anim(r)) nieuw.classList.add(P + "-in");
    nieuw.querySelector("input").focus({ preventScroll: true });
    status(r, "Regel " + n + " toegevoegd. Een lege regel telt niet mee in het totaal.");
  };
  // Variant 3: vooraf door de rekenkern berekende uitkomsten; de demo rekent zelf niet.
  const kern = (r) => {
    if (r.dataset.irAfwijk) { oud(r); return; }
    const sel = r.querySelectorAll("[data-ir-kern-sel]"), sleutel = Array.from(sel, (s) => s.value).join("-");
    const tabel = JSON.parse(r.dataset.irKern), uit = tabel[sleutel], som = r.querySelector(".nw-ir-som");
    som.classList.remove("oud"); som.classList.add("rekent"); r.querySelector(".nw-ir-tot").classList.add("is-rekent");
    r.querySelector(".nw-ir-bron").textContent = "De rekenkern rekent\\u2026";
    clearTimeout(r._irT);
    r._irT = setTimeout(() => {
      som.classList.remove("rekent"); r.querySelector(".nw-ir-tot").classList.remove("is-rekent", "is-oud");
      r.querySelectorAll("[data-ir-k]").forEach((dd) => { const w = uit[Number(dd.dataset.irK)]; if (dd.textContent !== w) { dd.textContent = w; if (!rustig) herstart(dd, P + "-flip"); } });
      r.querySelector(".nw-ir-bron").textContent = "Bijgewerkt door de rekenkern.";
      status(r, "Totaal bijgewerkt: " + uit[2] + ".");
    }, rustig ? 0 : 550);
  };
  // Variant 4: kader dat naar de cel met focus glijdt; eerst meten, dan schrijven.
  const kader = (w, el) => {
    const k = w.querySelector("." + P + "-kader"), td = el.closest("td"); if (!k || !td) return;
    const a = w.getBoundingClientRect(), b = td.getBoundingClientRect();
    k.style.width = b.width + 4 + "px"; k.style.height = b.height + 4 + "px";
    k.style.transform = "translate(" + (b.left - a.left - 2) + "px," + (b.top - a.top - 2) + "px)";
    k.classList.add("aan");
  };
  // Variant 5: controle van de invoer als tekst (geen rekenwerk).
  const REGEL = { aantal: /^\\d{1,6}(,\\d{1,4})?$/, prijs: /^(\\d{1,3}(\\.\\d{3})+|\\d{1,9})(,\\d{1,2})?$/ };
  const controleer = (r) => {
    const fouten = [];
    r.querySelectorAll("tr.nw-ir-rij:not([hidden]) [data-ir-check]").forEach((i) => {
      const soort = i.dataset.irCheck, p = r.querySelector("#" + i.id.slice(0, -1) + "f" + soort[0]);
      const ok = !i.value.trim() || REGEL[soort].test(i.value.trim());
      if (ok) { i.removeAttribute("aria-invalid"); i.removeAttribute("aria-describedby"); } else { i.setAttribute("aria-invalid", "true"); i.setAttribute("aria-describedby", p.id); fouten.push(i); }
      p.hidden = ok;
    });
    r.querySelectorAll("tr.nw-ir-rij").forEach((tr) => tr.classList.toggle("heeft-fout", !!tr.querySelector("[aria-invalid=true]")));
    const sam = r.querySelector("." + P + "-sam"), ul = sam.querySelector("ul");
    ul.textContent = "";
    fouten.forEach((i) => { const li = document.createElement("li"), b = document.createElement("button"); b.type = "button"; b.className = "btn btn-text"; b.dataset.irGa = i.id; b.textContent = "Naar " + i.closest("td").querySelector(".nw-ir-cl").firstChild.textContent.toLowerCase() + ", regel " + i.id.split("-").slice(-2, -1)[0]; li.appendChild(b); ul.appendChild(li); });
    sam.classList.toggle("goed", !fouten.length);
    sam.querySelector("p").textContent = fouten.length ? fouten.length + (fouten.length === 1 ? " fout" : " fouten") + " in de regels." : "Geen fouten meer.";
    oud(r, fouten.length ? "Niet berekend: los eerst de fouten op." : OUD);
  };
  const tekst = (li) => li.querySelector("[data-ir-veld=aantal]").value + " \\u00d7 \\u20ac\\u00a0" + li.querySelector("[data-ir-veld=prijs]").value + " \\u00b7 " + li.querySelector("[data-ir-veld=btw]").value + "%";
  const sluitLade = (f, terugNaar) => {
    f.querySelector("." + P + "-lade").hidden = true; f.querySelector("." + P + "-scrim").hidden = true;
    f.querySelectorAll("[data-ir-inert]").forEach((el) => { el.inert = false; });
    const k = terugNaar || f._irOpener; if (k) k.focus({ preventScroll: true });
  };
  document.addEventListener("click", (e) => {
    const t = e.target.closest ? e.target : e.target.parentElement; if (!t || !t.closest("[data-ir]")) return;
    let k;
    if ((k = t.closest("[data-ir-weg]"))) return weg(k);
    if ((k = t.closest("[data-ir-terug]"))) return terug(k);
    if ((k = t.closest("[data-ir-toe]"))) return toe(k);
    if ((k = t.closest("[data-ir-ga]"))) { const i = k.closest("[data-ir]").querySelector("#" + k.dataset.irGa); if (i) i.focus({ preventScroll: true }); return; }
    if ((k = t.closest("[data-ir-kaart]"))) {
      const ul = k.closest("ul"), open = k.getAttribute("aria-expanded") !== "true";
      ul.querySelectorAll("[data-ir-kaart]").forEach((b) => { const zelf = b === k && open; b.setAttribute("aria-expanded", String(zelf)); ul.querySelector("#" + b.getAttribute("aria-controls")).hidden = !zelf; });
      return;
    }
    if ((k = t.closest("[data-ir-open]"))) {
      const f = k.closest("[data-ir]"), li = k.closest("li"), lade = f.querySelector("." + P + "-lade");
      f._irOpener = k; f._irLi = li;
      ["oms", "aantal", "prijs", "btw"].forEach((v) => { lade.querySelector("[data-ir-veld=" + v + "]").value = li.dataset[v]; });
      lade.querySelector("h4").textContent = "Regel " + li.dataset.nr + " wijzigen";
      f.querySelectorAll("[data-ir-inert]").forEach((el) => { el.inert = true; });
      f.querySelector("." + P + "-scrim").hidden = false; lade.hidden = false;
      lade.querySelector("input").focus({ preventScroll: true });
      return;
    }
    if ((k = t.closest("[data-ir-sluit]")) || t.classList.contains(P + "-scrim")) { sluitLade(t.closest("[data-ir]")); return; }
    if ((k = t.closest("[data-ir-pas]"))) {
      const f = k.closest("[data-ir]"), li = f._irLi, lade = f.querySelector("." + P + "-lade"); let anders = false;
      ["oms", "aantal", "prijs", "btw"].forEach((v) => { const w = lade.querySelector("[data-ir-veld=" + v + "]").value.trim(); if (w !== li.dataset[v]) { anders = anders || v !== "oms"; li.dataset[v] = w; } });
      li.querySelector(".o").textContent = li.dataset.oms || "Zonder omschrijving";
      li.querySelector(".d").textContent = li.dataset.aantal + " \\u00d7 \\u20ac\\u00a0" + li.dataset.prijs + " \\u00b7 " + li.dataset.btw + "%";
      li.querySelector("[data-ir-open]").setAttribute("aria-label", "Regel " + li.dataset.nr + " wijzigen: " + (li.dataset.oms || "zonder omschrijving"));
      if (anders) { const b = li.querySelector(".b"); b.textContent = "Wordt herberekend"; b.classList.add(P + "-oud"); oud(f); }
      status(f, "Regel " + li.dataset.nr + " bijgewerkt.");
      sluitLade(f);
      return;
    }
    if ((k = t.closest("[data-ir-ai]"))) {
      const td = k.closest("td"), i = td.querySelector("input"), r = k.closest("[data-ir]");
      i.value = k.dataset.w; k.closest("." + P + "-ai").hidden = true; i.focus({ preventScroll: true });
      status(r, "Voorstel overgenomen: rekening " + k.dataset.w + ". Controleer de regel; boeken doet u zelf.");
    }
  });
  document.addEventListener("input", (e) => {
    const t = e.target, r = t.closest && t.closest("[data-ir]"); if (!r) return;
    if (t.matches("[data-ir-kaarten] [data-ir-veld]")) {
      const li = t.closest("li"); li.querySelector(".d").textContent = tekst(li);
      if (t.dataset.irVeld === "oms") li.querySelector(".o").textContent = t.value || "Zonder omschrijving";
      else { const b = li.querySelector(".b"); b.textContent = "Wordt herberekend"; b.classList.add(P + "-oud"); oud(r); }
      return;
    }
    if (t.matches("[data-ir-kern-sel]")) return;
    if (t.matches("[data-ir-check]")) return;
    if (t.matches("[data-g]") && !t.closest("." + P + "-lade")) oud(r);
  });
  document.addEventListener("change", (e) => {
    const t = e.target, r = t.closest && t.closest("[data-ir]"); if (!r) return;
    if (t.matches("[data-ir-kern-sel]")) kern(r);
    else if (t.matches("[data-ir-check]")) controleer(r);
  });
  document.addEventListener("focusin", (e) => {
    const w = e.target.closest && e.target.closest("[data-ir-nav]");
    if (w && e.target.matches("input, select") && e.target.closest("tbody")) kader(w, e.target);
  });
  document.addEventListener("focusout", (e) => {
    const w = e.target.closest && e.target.closest("[data-ir-nav]");
    if (w && !w.contains(e.relatedTarget)) w.querySelector("." + P + "-kader").classList.remove("aan");
  });
  document.addEventListener("keydown", (e) => {
    const t = e.target;
    const lade = t.closest && t.closest("." + P + "-lade");
    if (lade) {
      if (e.key === "Escape") { e.preventDefault(); sluitLade(lade.closest("[data-ir]")); return; }
      if (e.key === "Tab") { const f = lade.querySelectorAll("input, select, button"), eerst = f[0], laatst = f[f.length - 1];
        if (e.shiftKey && t === eerst) { e.preventDefault(); laatst.focus(); } else if (!e.shiftKey && t === laatst) { e.preventDefault(); eerst.focus(); } }
      return;
    }
    const w = t.closest && t.closest("[data-ir-nav]"); if (!w || !t.matches("input, select") || !t.closest("tbody")) return;
    const omlaag = e.key === "ArrowDown" || (e.key === "Enter" && !e.shiftKey), omhoog = e.key === "ArrowUp" || (e.key === "Enter" && e.shiftKey);
    if (!omlaag && !omhoog) return;
    if (t.tagName === "SELECT" && e.key !== "Enter") return;
    const td = t.closest("td"), tr = td.parentElement, idx = Array.prototype.indexOf.call(tr.children, td);
    let doel = omlaag ? tr.nextElementSibling : tr.previousElementSibling;
    while (doel && (doel.hidden || !doel.classList.contains("nw-ir-rij"))) doel = omlaag ? doel.nextElementSibling : doel.previousElementSibling;
    if (!doel) return;
    e.preventDefault();
    const veld = doel.children[idx] && doel.children[idx].querySelector("input, select"); if (veld) veld.focus({ preventScroll: true });
  });
  document.addEventListener("animationend", (e) => {
    if (e.animationName !== P + "-loop") return;
    const m = e.target.closest(".nw-ir-ongedaan"), r = m.closest("[data-ir]");
    if (m.contains(document.activeElement)) {
      let v = r.querySelector("tr[data-ir-weg-wacht]"); v = v && v.nextElementSibling;
      while (v && (v.hidden || !v.classList.contains("nw-ir-rij"))) v = v.nextElementSibling;
      const doel = (v && v.querySelector("input")) || r.querySelector("[data-ir-toe]") || r.querySelector("tbody input");
      if (doel) doel.focus({ preventScroll: true });
    }
    m.hidden = true; m.classList.remove("loopt"); definitief(r); status(r, "De regel is definitief verwijderd.");
  });
  document.addEventListener("im-herspeel", (e) => {
    const fig = e.target;
    fig.querySelectorAll("[data-ir-kern]").forEach(kern);
    fig.querySelectorAll("[data-ir-nav]").forEach((w) => { const i = w.querySelector("tbody input"); if (i) i.focus({ preventScroll: true }); });
  });
  if (typeof ResizeObserver === "function") {
    const ro = new ResizeObserver((items) => { for (const it of items) { const k = it.target.querySelector("." + P + "-kader"); if (k) k.classList.remove("aan"); } });
    document.querySelectorAll("[data-ir-nav]").forEach((w) => ro.observe(w));
  }
})();`;

// Variant 3: uitkomsten die de rekenkern zou geven voor de vier combinaties van btw-tarief (regel 1-regel 2).
const KERN = {
  "21-21": [E("1.182,50"), E("248,33"), E("1.430,83")],
  "21-9": [E("1.182,50"), E("243,23"), E("1.425,73")],
  "9-21": [E("1.182,50"), E("111,53"), E("1.294,03")],
  "9-9": [E("1.182,50"), E("106,43"), E("1.288,93")],
};

// Telefoonvarianten
const telKop = `<div class="tk"><strong>Factuur 2026-0042</strong><span class="badge badge-neutraal">Concept</span></div>`;
const telVoet = (extra = "") => `<div class="tv"${extra}>${tot(E("1.182,50"), E("248,33"), E("1.430,83"))}</div>`;
const veldT = (id, label, w, veld, attr = "", cls = "") =>
  `<div class="field${cls ? " " + cls : ""}"><label class="label" for="${id}">${label}</label><input class="input" id="${id}" value="${w}" autocomplete="off" data-ir-veld="${veld}"${attr}></div>`;
const selT = (id, w) =>
  `<div class="field"><label class="label" for="${id}">Btw</label><select class="input" id="${id}" data-ir-veld="btw"><option value="21"${w === "21" ? " selected" : ""}>21%</option><option value="9"${w === "9" ? " selected" : ""}>9%</option></select></div>`;
const kaart = (n, r, open) => {
  const q = `im-x-invoerraster-6-${n}`;
  return `<li><h4><button type="button" class="im-x-invoerraster-som" data-ir-kaart aria-expanded="${open}" aria-controls="${q}"><span class="o">${r.oms}</span><span class="b">${r.bedrag}</span>${chev}<span class="d">${r.aantal} × ${E(r.prijs)} · ${r.btw}%</span></button></h4>`
    + `<div class="im-x-invoerraster-pan" id="${q}"${open ? "" : " hidden"}>${veldT(q + "-o", "Omschrijving", r.oms, "oms", "", "vol")}${veldT(q + "-a", "Aantal", r.aantal, "aantal", ' inputmode="decimal"')}${veldT(q + "-p", "Prijs in euro", r.prijs, "prijs", ' inputmode="decimal"')}${selT(q + "-b", r.btw)}</div></li>`;
};
const ladeRij = (n, r) =>
  `<li class="im-x-invoerraster-rg" data-nr="${n}" data-oms="${r.oms}" data-aantal="${r.aantal}" data-prijs="${r.prijs}" data-btw="${r.btw}"><span class="o">${r.oms}</span><span class="b">${r.bedrag}</span><span class="d">${r.aantal} × ${E(r.prijs)} · ${r.btw}%</span><button type="button" class="btn btn-text" data-ir-open aria-haspopup="dialog" aria-label="Regel ${n} wijzigen: ${r.oms}">Wijzigen</button></li>`;

// Memoriaal
const memRij = (n, rek, oms, debet, credit, ai = false) => {
  const q = `im-x-invoerraster-8-${n}`;
  const geld = (id, label, w) => `${cl(id, label, n, " in euro")}<div class="group"><span class="addon" aria-hidden="true">€</span><input class="input" id="${id}" inputmode="decimal" autocomplete="off" value="${w}" data-g></div>`;
  return `<tr class="nw-ir-rij"><td class="vol">${cl(q + "-r", "Rekening", n)}<input class="input" id="${q}-r" value="${rek}" autocomplete="off"${ai ? ' placeholder="Kies een rekening"' : ""}>${ai ? `<div class="im-x-invoerraster-ai"><span>Voorstel van de assistent: 2000 Crediteuren</span><button type="button" class="btn btn-text" data-ir-ai data-w="2000 Crediteuren" aria-label="Voorstel overnemen: rekening 2000 Crediteuren">Overnemen</button></div>` : ""}</td>`
    + `<td class="vol">${cl(q + "-o", "Omschrijving", n)}<input class="input" id="${q}-o" value="${oms}" autocomplete="off"></td><td>${geld(q + "-d", "Debet", debet)}</td><td>${geld(q + "-c", "Credit", credit)}</td>`
    + `<td class="nw-ir-actie vol"><button type="button" class="btn btn-text nw-ir-weg" data-ir-weg aria-label="Regel ${n} verwijderen: ${oms}">${prul}<span class="nw-ir-wt">Verwijderen</span></button></td></tr>`;
};
const waag = `<div class="im-x-invoerraster-waag"><svg viewBox="0 0 64 34" width="64" height="34" aria-hidden="true" focusable="false"><path d="M32 14v16M24 31h16" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><g class="balk"><path d="M6 14h52" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M6 14l-5 9h10zM58 14l-5 9h10z" fill="currentColor" opacity=".25" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></g><circle cx="32" cy="14" r="3" fill="currentColor"/></svg><span>In balans</span></div>`;

export const sectie = {
  titel: "Invoerraster (bewerkbare regels)",
  doel: "Een tabel waarin de gebruiker regels invoert en wijzigt (factuurregels, memoriaal, budget, betaalrun), met regel toevoegen, regel verwijderen met ongedaan maken, een fout per cel en een totaalregel die uit de rekenkern komt. Anders dan *Tabel* en *Datatabel* (alleen weergave) en de variant *Inline wijzigen* van *Gegevenslijst* (losse velden) is elke cel hier een invoerveld. Nog geen component in packages/ui; nu bouwt elk scherm zijn eigen regels. Eigen telling (25-11-2026, regex over apps/web/src en packages/*/src): 27 bestanden hebben een invoerveld (`Invoerveld`, `Bedragveld`, `Keuzelijst`, `input`, `select` of `textarea`; selectievakjes en keuzerondjes niet meegeteld) in een tabelcel, 9 daarvan in een losse `<td>` en de rest in `TabelCel` uit `./gedeeld`. Voorbeelden: apps/web/src/paginas/FactuurPagina.tsx (creditregels) en apps/web/src/paginas/BudgetPagina.tsx (een bedrag per maand en een verwijderknop per rekening). Het duidelijkste geval van bewerkbare regels is het memoriaal in apps/web/src/paginas/BoekenPagina.tsx (rekening, omschrijving, debet en credit met `leesBedrag`), dat nu een lijst van `fieldset`-kaarten is en geen tabel. De totalen in de voorbeelden zijn vaste, nagerekende uitkomsten: het component rekent niets en toont wat de rekenkern teruggeeft.",
  props: [
    ["kolommen", "{ sleutel; label; soort: 'tekst' | 'aantal' | 'bedrag' | 'keuze' | 'alleenTonen'; breedte?; opties? }[]", "De kolommen. Een kolom `alleenTonen` (bijv. het regelbedrag uit de kern) is geen invoerveld. Het label wordt kolomkop en, op een telefoon, het zichtbare veldlabel."],
    ["regels", "{ id; waarden: Record<string, string> }[]", "De regels. Bedragen en aantallen zijn tekst (`\"95,00\"`), nooit een float (I1); de pagina zet ze om met `leesBedrag`."],
    ["onWijzig", "(id, sleutel, waarde: string) => void", "Wordt bij elke wijziging aangeroepen; de pagina laat de rekenkern opnieuw rekenen."],
    ["onRegelToevoegen", "() => void", "Knop *Regel toevoegen*; de focus gaat naar het eerste veld van de nieuwe regel."],
    ["onRegelVerwijderen", "(id) => void", "Verwijderknop per regel (44×44px, naam met het regelnummer en de omschrijving). Het raster toont *Ongedaan maken* tot de volgende handeling."],
    ["fouten", "Record<string, Record<string, string>>", "Fout per cel (regel-id, sleutel). De cel krijgt `aria-invalid` en `aria-describedby` naar de foutregel onder de regel."],
    ["totaal", "ReactNode", "De totaalregel uit de rekenkern (bijv. excl. btw, btw, totaal). Het raster rekent niet zelf; bij een fout toont de pagina *niet berekend*."],
    ["alleenLezen", "boolean | string", "Afgesloten periode (I4): de cellen worden tekst, toevoegen en verwijderen verdwijnen; een tekst legt uit dat corrigeren met een wijzigingsboeking gaat."],
    ["bijschrift", "string", "Verplichte naam van de tabel (`<caption>`), voor schermlezers."],
    ["Responsief", "container", "Vanaf een container van 680px een raster met kolomkoppen; daaronder is elke regel een kaart met de velden onder elkaar en zichtbare labels."],
  ],
  staten: [
    staat("Twee regels", raster("nw-invoerraster-a", rij("nw-invoerraster-a", 1, R1) + rij("nw-invoerraster-a", 2, R2)), "Elke cel is een invoerveld met een eigen label (`Aantal, regel 1`); het regelbedrag en de totalen komen uit de rekenkern. Probeer *Regel toevoegen* en de prullenbak."),
    staat("Nieuwe lege regel", raster("nw-invoerraster-b", rij("nw-invoerraster-b", 1, R1) + rij("nw-invoerraster-b", 2, R2) + rij("nw-invoerraster-b", 3, LEEG, { nieuw: true })), "De nieuwe regel staat onderaan met een blauwe balk links; na *Regel toevoegen* staat de echte focus in *Omschrijving* (hier niet nagebootst, zodat er geen tweede focusring is). Een lege regel telt niet mee; het totaal blijft gelijk."),
    staat("Fout in een cel", raster("nw-invoerraster-c", rij("nw-invoerraster-c", 1, { ...R1, aantal: "12,5,0", bedrag: `<span aria-hidden="true">&mdash;</span><span class="sr-only">niet berekend</span>` }, { fout: { veld: "aantal", tekst: "Regel 1, aantal: voer een aantal in, bijvoorbeeld 12 of 12,5." } }) + rij("nw-invoerraster-c", 2, R2), { voet: `<dl class="nw-ir-tot is-oud"><div><dt>Totaal excl. btw</dt><dd>&mdash;</dd></div><div><dt>Btw</dt><dd>&mdash;</dd></div><div class="eind"><dt>Totaal</dt><dd>&mdash;</dd></div></dl><p class="nw-ir-bron">Niet berekend: los eerst de fout in regel 1 op.</p>` }), "De cel krijgt een rode rand en `aria-invalid`; de foutregel onder de regel noemt regel en veld. Zolang er een fout is, toont het raster geen totaal."),
    staat("Regel verwijderd, ongedaan maken", raster("nw-invoerraster-d", rij("nw-invoerraster-d", 1, R1) + rij("nw-invoerraster-d", 2, R2, { weg: true }), { tussen: ongedaan("Regel \u2018Reiskosten\u2019 is verwijderd.", false), voet: breedTot }), "Na verwijderen blijft *Ongedaan maken* staan tot de volgende handeling; het totaal is dat van de rekenkern zonder de regel. De knop zet de regel terug op zijn plek."),
    staat("Alleen lezen (afgesloten periode)", raster("nw-invoerraster-e", leesRij(R1) + leesRij(R2), { lees: true, voor: `<div class="alert alert-info nw-ir-slot">${slot}<p><strong>Oktober 2026 is afgesloten.</strong> Regels wijzigen kan niet meer; corrigeer met een wijzigingsboeking.</p></div>` }), "In een afgesloten periode (I4) zijn de cellen tekst; toevoegen en verwijderen ontbreken. Het slot en de tekst zeggen waarom, niet alleen de kleur."),
    staat("Telefoonvorm (kaarten)", `<div class="nw-ir-smal">${raster("nw-invoerraster-f", rij("nw-invoerraster-f", 1, R1) + rij("nw-invoerraster-f", 2, R2), { vol: false })}</div>`, "Onder een container van 680px wordt elke regel een kaart: omschrijving over de volle breedte, daaronder aantal en prijs, btw en bedrag, en *Verwijderen* met tekst."),
  ],
  verbeterpunten: [
    "Eén component vervangt de losse tabellen met invoervelden in de cellen van 27 bestanden (eigen telling, zie boven): dezelfde labels per cel (`Aantal, regel 2`), dezelfde verwijderknop en hetzelfde toetsenbordgedrag op elk scherm.",
    "Fouten per cel met `aria-invalid`, een foutregel die regel en veld noemt en *niet berekend* in de totaalregel zijn standaard, zodat geen scherm een totaal toont naast een ongeldige regel.",
    "Het raster rekent nooit zelf: bedragen blijven tekst (I1) en de totaalregel is een `ReactNode` uit de rekenkern (I5); een afgesloten periode zet het hele raster op alleen lezen (I4).",
  ],
};

export const varianten = [
  variant(
    "Focusrij en kolomlicht",
    raster("im-x-invoerraster-1", rij("im-x-invoerraster-1", 1, R1, { rust: true }) + rij("im-x-invoerraster-1", 2, R2), { cls: "im-x-invoerraster-licht", voor: `<p class="im-x-invoerraster-tip">Klik in een cel: de regel en de kolomkop lichten op.</p>` }),
    "De regel met de focus krijgt een zachte blauwe band en een balk links, en de kolomkop van het actieve veld kleurt mee met een onderstreep. In rust staat de laatst gebruikte regel (hier regel 1, kolom *Aantal*) gemarkeerd. Werkt met tik en toetsenbord; op een telefoon licht de kaart op.",
  ),
  variant(
    "Invliegen en ongedaan maken",
    raster("im-x-invoerraster-2", rij("im-x-invoerraster-2", 1, R1) + rij("im-x-invoerraster-2", 2, R2), { attr: " data-ir-anim", tussen: ongedaan("", true, true), voor: `<p class="im-x-invoerraster-tip">Voeg een regel toe of verwijder er een: de regel schuift in of glijdt weg.</p>` }),
    "Een nieuwe regel schuift cel voor cel in; een verwijderde regel glijdt weg en *Ongedaan maken* blijft zeven seconden staan met een aflopende lijn. De lijn staat stil zolang de muis of de focus op de melding staat (WCAG 2.2.1). Daarna is de regel definitief weg en gaat de focus naar de volgende regel of naar *Regel toevoegen*.",
  ),
  variant(
    "Totaal uit de rekenkern",
    raster("im-x-invoerraster-3", rij("im-x-invoerraster-3", 1, R1, { kern: true }) + rij("im-x-invoerraster-3", 2, R2, { kern: true }), { cls: "im-x-invoerraster-kern", attr: ` data-ir-kern='${JSON.stringify(KERN)}'`, toe: false, voet: tot(E("1.182,50"), E("248,33"), E("1.430,83"), "Bijgewerkt door de rekenkern.", true) }),
    "Kies een ander btw-tarief: het totaalblok toont kort dat de rekenkern rekent en de cijfers die veranderen schuiven zacht in. In deze demo is alleen het tarief te wijzigen en zijn de uitkomsten vooraf per regel HALF_UP berekend. De wachttijd van 0,55 s is alleen voor de demo: in het product verschijnt de bezig-toestand alleen zolang een echte aanroep van de rekenkern loopt (§3.11).",
  ),
  variant(
    "Spreadsheetnavigatie",
    `<div class="nw-ir-vol im-x-invoerraster-nav" data-ir-nav style="width:100%"><p class="im-x-invoerraster-toetsen" id="im-x-invoerraster-4-uitleg"><span><kbd>↑</kbd><kbd>↓</kbd>vorige of volgende regel</span><span><kbd>Enter</kbd>omlaag</span><span><kbd>Shift</kbd><kbd>Enter</kbd>omhoog</span></p>${raster("im-x-invoerraster-4", rij("im-x-invoerraster-4", 1, R1) + rij("im-x-invoerraster-4", 2, R2) + rij("im-x-invoerraster-4", 3, { oms: "Licentie boekhoudpakket", aantal: "1", prijs: "29,00", btw: "21", bedrag: E("29,00") }), { voet: tot(E("1.211,50"), E("254,42"), E("1.465,92")) })}<span class="im-x-invoerraster-kader" aria-hidden="true"></span></div>`,
    "Met de pijltoetsen en Enter gaat de focus naar dezelfde kolom in de regel erboven of eronder, zoals in een spreadsheet; een kader glijdt mee naar de actieve cel. Tab blijft gewoon van veld naar veld gaan.",
  ),
  variant(
    "Foutbegeleiding",
    raster("im-x-invoerraster-5", rij("im-x-invoerraster-5", 1, { ...R1, aantal: "12,5,0", bedrag: `<span aria-hidden="true">&mdash;</span><span class="sr-only">niet berekend</span>` }, { val: true, fout: { veld: "aantal" } }) + rij("im-x-invoerraster-5", 2, R2, { val: true }), { cls: "im-x-invoerraster-val", toe: false, voor: `<div class="im-x-invoerraster-sam"><p role="status">1 fout in de regels.</p><ul><li><button type="button" class="btn btn-text" data-ir-ga="im-x-invoerraster-5-1-a">Naar aantal, regel 1</button></li></ul></div>`, voet: `<dl class="nw-ir-tot is-oud"><div><dt>Totaal excl. btw</dt><dd>&mdash;</dd></div><div><dt>Btw</dt><dd>&mdash;</dd></div><div class="eind"><dt>Totaal</dt><dd>&mdash;</dd></div></dl><p class="nw-ir-bron">Niet berekend: los eerst de fouten op.</p>` }),
    "Na het verlaten van een aantal of prijs controleert het raster de schrijfwijze; een rode lijn tekent zich onder de cel en de foutenbalk bovenaan telt mee, met een knop die naar de cel springt. Herstel *12,5,0* naar *12* om de balk groen te zien worden.",
  ),
  variant(
    "Telefoon: uitklapbare regelkaarten",
    `<div class="im-x-invoerraster-tel" data-ir data-ir-kaarten>${telKop}<ul>${kaart(1, R1, true)}${kaart(2, R2, false)}</ul>${telVoet()}<p class="sr-only" role="status" data-ir-status></p></div>`,
    "Op een telefoon is elke regel een kaart met een samenvatting (aantal × prijs · btw en het bedrag). Tik op de kaart om de velden uit te klappen; er is steeds één kaart open, met `aria-expanded`. Een wijziging zet het bedrag op *wordt herberekend*.",
  ),
  variant(
    "Telefoon: wijzigen in een onderlade",
    `<div class="im-x-invoerraster-tel im-x-invoerraster-ladeframe" data-ir data-ir-lade>${telKop}<ul data-ir-inert>${ladeRij(1, R1)}${ladeRij(2, R2)}</ul><div data-ir-inert>${telVoet()}</div><div class="im-x-invoerraster-scrim" hidden></div><div class="im-x-invoerraster-lade" role="dialog" aria-modal="true" aria-labelledby="im-x-invoerraster-7-t" hidden><span class="greep" aria-hidden="true"></span><h4 id="im-x-invoerraster-7-t">Regel wijzigen</h4>${veldT("im-x-invoerraster-7-o", "Omschrijving", "", "oms", "", "vol")}${veldT("im-x-invoerraster-7-a", "Aantal", "", "aantal", ' inputmode="decimal"')}${veldT("im-x-invoerraster-7-p", "Prijs in euro", "", "prijs", ' inputmode="decimal"')}<div class="vol">${selT("im-x-invoerraster-7-b", "21")}</div><div class="acties"><button type="button" class="btn btn-secondary" data-ir-sluit>Annuleren</button><button type="button" class="btn btn-primary" data-ir-pas>Toepassen</button></div></div><p class="sr-only" role="status" data-ir-status></p></div>`,
    "De regels staan als rustige lijst; *Wijzigen* opent een onderlade met de velden (`role=dialog`, focus in de lade, Esc sluit, de focus gaat terug naar de knop). Toepassen werkt de samenvatting bij en vraagt de rekenkern om het bedrag.",
  ),
  variant(
    "Memoriaal met balans",
    `<div class="nw-ir nw-ir-m nw-ir-vol" data-ir><table class="table nw-ir-t"><caption class="sr-only">Memoriaalregels</caption><thead><tr><th scope="col">Rekening</th><th scope="col">Omschrijving</th><th scope="col" class="amount">Debet</th><th scope="col" class="amount">Credit</th><th scope="col"><span class="sr-only">Acties</span></th></tr></thead><tbody>${memRij(1, "6200 Kantoorbehoeften en schrijfgerei", "Kantoorartikelen 2026-118", "2.000,00", "") + memRij(2, "1302 Te vorderen BTW", "Btw 2026-118", "420,00", "") + memRij(3, "", "Kantoorhuis Noord 2026-118", "", "2.420,00", true)}</tbody></table>${ongedaan()}<div class="nw-ir-voet">${waag}<div class="nw-ir-som"><dl class="nw-ir-tot"><div><dt>Debet</dt><dd>${E("2.420,00")}</dd></div><div><dt>Credit</dt><dd>${E("2.420,00")}</dd></div><div class="eind"><dt>Verschil</dt><dd>${E("0,00")}</dd></div></dl><p class="nw-ir-bron">Berekend door de rekenkern. Boeken doet u zelf.</p></div></div><p class="sr-only" role="status" data-ir-status></p></div>`,
    "Een memoriaal met debet en credit; een weegschaal komt rustig tot stilstand als de rekenkern meldt dat de post in balans is, met de tekst *In balans* erbij. De assistent stelt voor regel 3 alleen een rekening voor, nooit een bedrag; overnemen vult het veld en boeken blijft een handeling van u.",
  ),
];
