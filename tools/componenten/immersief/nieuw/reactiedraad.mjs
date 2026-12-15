// Component Reactiedraad (REACTIEDRAAD-1): een gesprek als boom van reacties met type, status, label, verwijderen en een
// schrijfveld. Het bestaat in packages/ui (componenten/Reactiedraad.tsx); de toestanden hieronder (leeg, laden, fout,
// alleen-lezen, schrijven) spiegelen dat component. De acht immersieve varianten zijn ontwerpvoorbeelden uit de
// kandidaatfase met het voorbeeld van een recensie van een uitbreiding (server/chat ExtensionReviewController::comment
// met parent_id en is_publisher, ExtensionReviewService met MAX_DEPTH = 2); de standaardvariant *Antwoordveld klapt uit*
// en het accent *Telefoon: draad als volgend scherm* zijn in het component gebouwd (Tailwind-transition en animaties.css, anim-reactie-scherm).
import { variant, staat } from "../runtime.mjs";

const N = "nw-reactiedraad-";
const B = "nw-reactiedraad-b-";
const X = "im-x-reactiedraad-";
let teller = 0;

const MAX_TEKST = "Op deze reactie kun je niet meer antwoorden: het maximum van drie niveaus is bereikt.";

// Verzonnen voorbeeld: uitbreiding Bankregels Plus (id kaskracht.bankregels) van uitgever Kaskracht.
const REC = { naam: "marieke_b", datum: "november 2026", iso: "2026-11", sterren: 4, tekst: "Scheelt me elke week een half uur bij het koppelen van bankmutaties aan facturen. Jammer dat een regel nog niet voor twee rekeningen tegelijk kan." };
const UIT = { naam: "tom_kaskracht", uitgever: "Kaskracht", datum: "13 nov 2026", iso: "2026-11-13", tekst: "Dank voor je recensie. Regels voor meerdere rekeningen staan op onze lijst; we noemen het in de wijzigingen zodra het er is." };
const LID = { naam: "jvandijk", datum: "14 nov 2026", iso: "2026-11-14", tekst: "Herkenbaar. Met twee zakelijke rekeningen loop ik er ook tegenaan." };
const DRIE = { naam: "marieke_b", datum: "15 nov 2026", iso: "2026-11-15", tekst: "Fijn, dan wacht ik dat af." };
const OOK = { naam: "sbakker", datum: "16 nov 2026", iso: "2026-11-16", tekst: "Bij mij werkt het met één rekening prima." };

const ster = (n) => `<span class="${N}sterren" role="img" aria-label="${n} van 5 sterren"><span aria-hidden="true">${"★".repeat(n)}${"☆".repeat(5 - n)}</span></span>`;

const ic = {
  pijl: '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path d="M3.5 6l4.5 4.5L12.5 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  verder: '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path d="M6 3.5l4.5 4.5L6 12.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  terug: '<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false"><path d="M10 3.5L5.5 8l4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  schild: '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path d="M8 1.8l5 1.9v3.9c0 3.1-2.1 5.6-5 6.6-2.9-1-5-3.5-5-6.6V3.7z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M5.8 8l1.5 1.5 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  vink: '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path class="im-x-reactiedraad-vinkpad" d="M3 8.5l3.2 3.2L13 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};

// Schrijfveld. o: { pre, op, waarde, fout, bezig, klap, open, invoeg }
const schrijf = (id, o) => {
  const { op, waarde = "", fout = "", bezig = false, klap = false, open = false, doel = "", niveau = 0 } = o;
  const lengte = [...waarde.replace(/&[a-z]+;/g, "x")].length;
  const form = `<form class="${N}schrijf" novalidate data-rd-form${doel ? ` data-rd-doel="${doel}" data-rd-niveau="${niveau}" data-rd-op="${op}"` : ""}${bezig ? ' aria-busy="true"' : ""}>
<label class="label" for="${id}-veld">Je antwoord op ${op}</label>
<textarea class="${N}veld" id="${id}-veld" rows="3" maxlength="2000" aria-describedby="${id}-hulp${fout ? ` ${id}-fout` : ""}"${fout ? ' aria-invalid="true"' : ""}${bezig ? " readonly" : ""}>${waarde}</textarea>
<p class="${N}fout error" id="${id}-fout"${fout ? "" : " hidden"}>${fout}</p>
<div class="${N}voet"><p class="hint" id="${id}-hulp">Geen links of e-mailadressen. <span class="${N}teller" data-rd-teller>${lengte} / 2000</span></p>
<div class="${N}knoppen"><button type="button" class="btn btn-text" data-rd="annuleer"${bezig ? " disabled" : ""}>Annuleren</button><button type="submit" class="btn btn-primary ${N}plaats"${bezig ? " disabled" : ""}>${bezig ? `<span class="${N}spin" aria-hidden="true"></span>Plaatsen…` : "Plaatsen"}</button></div></div>
<p class="sr-only" role="status" data-rd-status>${bezig ? "Je antwoord wordt geplaatst." : ""}</p>
</form>`;
  if (!klap) return form;
  return `<div class="${X}klap${open ? ` ${X}open ${X}klaar` : ""}" id="${id}-schrijf"${open ? "" : " hidden"}><div>${form}</div></div>`;
};

// Eén reactie met haar antwoorden. ctx: { pre, kijker, opties }
const reactie = (knoop, niveau, ouder, ctx) => {
  const id = `${ctx.pre}${++teller}`;
  const { d = {}, weg = false, kinderen = [], schrijfOpen = null, metSchrijf = false, tak = false, verder = false, meld = false, verwijder = false, uitgelicht = false, laatSchrijf = null } = knoop;
  const eigen = !weg && d.naam === ctx.kijker;
  const licht = uitgelicht && !!d.uitgever;
  // FO (PARTNERGIDS-FO §8.1 via PLUGINPLATFORM-FO §8.1): alleen de naam van de uitgever, geen gebruikersnaam.
  const naam = licht ? d.uitgever : d.naam;
  const srNiveau = `<span class="sr-only">Niveau ${niveau}${ouder ? `, antwoord op ${ouder}` : ", recensie"}. </span>`;
  const label = d.uitgever ? ` <span class="badge badge-info ${N}label">Uitgever<span class="sr-only"> namens ${d.uitgever}</span></span>` : "";
  const jij = eigen ? ` <span class="badge badge-neutraal">Jij</span>` : "";
  const kop = weg
    ? `<p class="${N}kop" id="${id}-kop">${srNiveau}<span class="${N}anoniem">Verwijderde reactie</span></p>`
    : `<p class="${N}kop" id="${id}-kop">${srNiveau}${licht ? `<span class="sr-only">Reactie van ${d.uitgever}</span>` : `<strong>${d.naam}</strong>`}${label}${jij}${niveau === 1 && d.sterren ? ster(d.sterren) : ""}<time datetime="${d.iso}">${d.datum}</time></p>`;
  const lichtKop = licht ? `<p class="${X}namens" aria-hidden="true">${ic.schild}Reactie van ${d.uitgever}</p>` : "";
  const tekst = `<p class="${N}tekst" lang="nl">${weg ? "(verwijderd)" : d.tekst}</p>`;
  let acties = "";
  let onder = "";
  let naAntw = "";
  if (!weg) {
    const reageer =
      niveau >= 3
        ? `<button type="button" class="${N}actie" aria-disabled="true" aria-describedby="${id}-max">Reageren<span class="sr-only"> op ${naam}</span></button>`
        : `<button type="button" class="${N}actie" data-rd="reageer"${metSchrijf ? ` aria-expanded="${schrijfOpen ? "true" : "false"}" aria-controls="${id}-schrijf"` : ""}>Reageren<span class="sr-only"> op ${naam}</span></button>`;
    const meldKnop = eigen
      ? ""
      : `<button type="button" class="${N}actie" data-rd="meld"${meld ? ` aria-expanded="false" aria-controls="${id}-meld"` : ""}>Melden<span class="sr-only">: reactie van ${naam}</span></button>`;
    const verwijderKnop = eigen
      ? `<button type="button" class="${N}actie ${N}gevaar" data-rd="verwijder"${verwijder ? ` aria-expanded="false" aria-controls="${id}-weg"` : ""}>Verwijderen<span class="sr-only">: je reactie</span></button>`
      : "";
    acties = `<div class="${N}acties">${reageer}${meldKnop}${verwijderKnop}</div>${niveau >= 3 ? `<p class="${N}reden" id="${id}-max">${MAX_TEKST}</p>` : ""}`;
    if (metSchrijf && niveau < 3) onder += schrijf(id, { op: d.naam, klap: true, open: !!schrijfOpen, doel: `${id}-antw`, niveau: niveau + 1, ...(schrijfOpen || {}) });
    if (laatSchrijf) naAntw = schrijf(id, { op: d.naam, doel: `${id}-antw`, niveau: niveau + 1, ...laatSchrijf });
    if (meld)
      onder += `<div class="${X}klap" id="${id}-meld" hidden><div><form class="${X}meldform" novalidate data-rd-meldform><fieldset class="${X}redenen" aria-describedby="${id}-mfout"><legend>Waarom meld je deze reactie?</legend>${[
        ["spam", "Spam"],
        ["abuse", "Misbruik"],
        ["off_topic", "Off-topic"],
        ["illegal", "Onrechtmatig"],
        ["onjuiste_werkingsclaim", "Beschrijft een werking die de uitbreiding niet heeft"],
        ["other", "Anders"],
      ]
        .map(([w, t]) => `<label class="${X}reden"><input type="radio" name="${id}-reden" value="${w}"> <span>${t}</span></label>`)
        .join("")}</fieldset><label class="label" for="${id}-toel">Toelichting (niet verplicht)</label><textarea class="${N}veld ${X}toel" id="${id}-toel" rows="2" maxlength="500" aria-describedby="${id}-mfout"></textarea><p class="${N}fout error" id="${id}-mfout" hidden></p><div class="${N}knoppen"><button type="button" class="btn btn-text" data-rd="meld-annuleer">Annuleren</button><button type="submit" class="btn btn-primary">Melding versturen</button></div></form></div></div>`;
    if (verwijder)
      onder += `<div class="${X}klap" id="${id}-weg" hidden><div><div class="${X}bevestig" role="group" aria-labelledby="${id}-wegvraag"><p id="${id}-wegvraag"><strong>Je reactie verwijderen?</strong> De antwoorden eronder blijven staan; jouw tekst en naam niet.</p><div class="${N}knoppen"><button type="button" class="btn btn-text" data-rd="weg-annuleer">Annuleren</button><button type="button" class="btn btn-danger" data-rd="weg-ja">Verwijderen</button></div></div></div></div>`;
  }
  let antw = "";
  if (kinderen.length || metSchrijf || laatSchrijf) {
    const lijst = `<ul class="${N}antw" id="${id}-antw" aria-label="Antwoorden op ${weg ? "de verwijderde reactie" : d.naam}">${kinderen.map((k) => reactie(k, niveau + 1, weg ? "een verwijderde reactie" : d.naam, ctx)).join("")}</ul>`;
    if (verder && kinderen.length) {
      antw = `<button type="button" class="${X}verder" data-rd="verder" aria-expanded="false" aria-controls="${ctx.paneel}">${kinderen.length === 1 ? "1 antwoord" : `${kinderen.length} antwoorden`} lezen<span class="sr-only"> op ${d.naam}</span>${ic.verder}</button>`;
    } else if (tak && kinderen.length) {
      const n = kinderen.length === 1 ? "1 antwoord" : `${kinderen.length} antwoorden`;
      antw = `<button type="button" class="${X}tak" data-rd="tak" data-rd-aantal="${n}" aria-expanded="true" aria-controls="${id}-tak">${ic.pijl}<span data-rd-taktekst>${n} verbergen</span></button><div class="${X}klap ${X}open ${X}klaar" id="${id}-tak"><div>${lijst}</div></div>`;
    } else if (kinderen.length || !(verder || tak)) {
      antw = lijst;
    }
  }
  const lichtCls = uitgelicht && d.uitgever ? ` ${X}uitgelicht` : "";
  return `<li class="${N}item${d.uitgever ? ` ${N}van-uitgever` : ""}${weg ? ` ${N}weg` : ""}" data-niveau="${niveau}"><article class="${N}reactie${lichtCls}" aria-labelledby="${id}-kop" tabindex="-1">${lichtKop}${kop}${tekst}${acties}</article>${onder}${antw}${naAntw}</li>`;
};

const draad = (root, { label = "Recensie en reacties", kijker = "marieke_b", pre = N, cls = "", v = "", leeg = false, paneel = "", eind = "", niveau = 1, ouder = "" } = {}) => {
  const ctx = { pre, kijker, paneel };
  return `<section class="${N}draad ${cls}"${v ? ` data-rd-v="${v}"` : ""} aria-label="${label}"><ul class="${N}lijst">${reactie(root, niveau, ouder, ctx)}</ul>${leeg ? `<p class="${N}leeg">Nog geen reacties. Reageer als eerste.</p>` : ""}${eind}</section>`;
};

// Sjabloon voor een nieuw geplaatst antwoord (het script zet de tekst met textContent en geeft unieke id's).
const sjabloon = (kijker) =>
  `<template data-rd-sjabloon><li class="${N}item" data-niveau="0"><article class="${N}reactie" tabindex="-1"><p class="${N}kop"><span class="sr-only" data-rd-sr></span><strong>${kijker}</strong> <span class="badge badge-neutraal">Jij</span><time datetime="2026-11-25">zojuist</time></p><p class="${N}tekst" lang="nl"></p><div class="${N}acties"><button type="button" class="${N}actie" data-rd-max>Reageren<span class="sr-only"> op ${kijker}</span></button><button type="button" class="${N}actie ${N}gevaar">Verwijderen<span class="sr-only">: je reactie</span></button></div><p class="${N}reden" data-rd-reden hidden>${MAX_TEKST}</p></article></li></template>`;

export const css = `
/* Echte component (REACTIEDRAAD-1): toestanden leeg, laden, fout, alleen-lezen en schrijven */
.${B}sec { display: flex; flex-direction: column; gap: 12px; min-width: 0; }
.${B}boven { display: flex; justify-content: flex-end; }
.${B}lijst { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px; }
.${B}lijst .${B}lijst { margin-top: 8px; margin-left: 8px; padding-left: 14px; border-left: 2px solid var(--outline-variant); gap: 8px; }
.${B}lijst .${B}vlak { margin-left: 0; padding-left: 0; border-left: 0; }
.${B}li { min-width: 0; }
.${B}kaart { display: flex; gap: 10px; min-width: 0; padding: 10px 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
.${B}accent { border: 2px solid var(--primary); background: var(--info-vlak); }
.${B}weg { border-style: dashed; background: var(--surface-low); }
.${B}init { flex: none; display: inline-grid; place-items: center; width: 32px; height: 32px; border-radius: 50%; background: var(--surface-high); color: var(--on-surface); font-size: .72rem; font-weight: 700; }
.${B}accent .${B}init { background: var(--primary); color: var(--on-primary); }
.${B}inh { min-width: 0; flex: 1; }
.${B}kop { display: flex; flex-wrap: wrap; align-items: center; gap: 2px 8px; margin: 0; font-size: .8rem; color: var(--on-surface-variant); }
.${B}kop strong { color: var(--on-surface); font-size: .9rem; }
.${B}pillen { display: flex; flex-wrap: wrap; gap: 6px; margin: 4px 0 0; }
.${B}plat { display: flex; align-items: center; gap: 4px; margin: 6px 0 0; font-size: .78rem; color: var(--on-surface-variant); }
.${B}tekst { margin: 6px 0 0; font-size: .9rem; line-height: 1.5; overflow-wrap: anywhere; }
.${B}wegtekst { color: var(--on-surface-variant); font-style: italic; margin-top: 4px; }
.${B}acties { display: flex; flex-wrap: wrap; gap: 0 2px; margin-top: 2px; }
.${B}rij { display: flex; flex-wrap: wrap; gap: 8px; }
.${B}schrijf { display: flex; flex-direction: column; gap: 10px; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
.${B}schrijftitel { margin: 0; font-weight: 700; }
.${B}soort { margin: 0; padding: 0; border: 0; min-width: 0; }
.${B}soort legend { padding: 0; margin-bottom: 4px; font-size: .78rem; font-weight: 700; color: var(--on-surface-variant); }
.${B}chips { display: flex; flex-wrap: wrap; gap: 8px; }
.${B}chip { min-height: 44px; font-size: .82rem; }
.${B}chip[aria-pressed="true"] { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }
.${B}voet { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; }

.${N}draad { container-type: inline-size; width: 100%; min-width: 0; max-width: 100%; text-align: left; }
.${N}lijst, .${N}antw { list-style: none; margin: 0; padding: 0; }
.${N}antw { margin: 2px 0 0; padding-left: 22px; border-left: 2px solid var(--outline-variant); position: relative; }
.${N}antw:empty { display: none; }
.${N}item { min-width: 0; }
.${N}item + .${N}item { margin-top: 6px; }
.${N}reactie { min-width: 0; padding-top: 6px; border-radius: 8px; }
.${N}reactie:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${N}reactie:focus:not(:focus-visible) { outline: none; }
.${N}kop { display: flex; flex-wrap: wrap; align-items: center; gap: 2px 8px; margin: 0; font-size: .85rem; }
.${N}kop strong { overflow-wrap: anywhere; }
.${N}kop time { font-size: .76rem; color: var(--on-surface-variant); white-space: nowrap; }
.${N}anoniem { color: var(--on-surface-variant); font-weight: 600; }
.${N}sterren { color: #8a5a00; letter-spacing: 1px; font-size: .82rem; white-space: nowrap; }
.${N}tekst { margin: 4px 0 0; font-size: .88rem; line-height: 1.5; overflow-wrap: break-word; }
.${N}weg > .${N}reactie .${N}tekst { color: var(--on-surface-variant); font-style: italic; }
.${N}acties { display: flex; flex-wrap: wrap; gap: 0 2px; margin-top: 2px; }
.${N}actie { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0 10px; border: 0; border-radius: 6px; background: transparent; color: var(--primary); font: inherit; font-size: .82rem; font-weight: 600; cursor: pointer; }
.${N}actie:hover { background: var(--surface-low); }
.${N}actie:focus-visible { outline: 2px solid var(--secondary); outline-offset: -2px; }
.${N}actie[aria-disabled="true"] { color: var(--on-surface-variant); cursor: not-allowed; background: transparent; text-decoration: line-through; text-decoration-thickness: 1px; }
.${N}gevaar { color: var(--kritiek-tekst); }
.${N}reden { margin: 0 0 4px 10px; font-size: .76rem; color: var(--on-surface-variant); }
.${N}reden[hidden] { display: none; }
.${N}leeg { margin: 10px 0 0; padding: 10px 12px; border: 1px dashed var(--outline-variant); border-radius: 8px; font-size: .82rem; color: var(--on-surface-variant); }
.${N}schrijf { display: flex; flex-direction: column; gap: 6px; margin: 6px 0 4px; min-width: 0; }
.${N}veld { width: 100%; min-height: 84px; padding: 10px 12px; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-low); color: var(--on-surface); font: inherit; font-size: .88rem; line-height: 1.45; resize: vertical; }
.${N}veld:focus-visible { outline: 2px solid var(--secondary); outline-offset: 1px; }
.${N}veld[aria-invalid="true"] { border-color: var(--error); }
.${N}veld[readonly] { color: var(--on-surface-variant); }
.${N}fout[hidden] { display: none; }
.${N}voet { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px 10px; }
.${N}teller { white-space: nowrap; font-variant-numeric: tabular-nums; }
.${N}knoppen { display: flex; flex-wrap: wrap; gap: 8px; margin-left: auto; }
.${N}spin { width: 14px; height: 14px; border: 2px solid currentColor; border-right-color: transparent; border-radius: 50%; animation: im-x-reactiedraad-draai .8s linear infinite; }
@keyframes im-x-reactiedraad-draai { to { transform: rotate(360deg); } }
.${N}apart { margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--outline-variant); }
.${N}apart-kop { margin: 0; font-size: .74rem; font-weight: 700; color: var(--on-surface-variant); text-transform: uppercase; letter-spacing: .05em; }
@container (max-width: 420px) { .${N}antw { padding-left: 10px; } }
.states > .state:has(.${N}vol), .im-grid > .im-state:has(.${N}vol) { grid-column: 1 / -1; }

/* Varianten: gedeeld uitklappen (hoogte en doorzichtigheid, 250 ms) */
.${X}klap { display: grid; grid-template-rows: 0fr; opacity: 0; transition: grid-template-rows .25s cubic-bezier(.2,.8,.2,1), opacity .25s cubic-bezier(.2,.8,.2,1); }
.${X}klap > * { overflow: hidden; min-height: 0; }
.${X}klap.${X}open { grid-template-rows: 1fr; opacity: 1; }
.${X}klap.${X}klaar > * { overflow: visible; }
.${X}klap[hidden] { display: none; }
/* 1. Antwoord glijdt in */
.${X}nieuw > .${N}reactie { position: relative; animation: im-x-reactiedraad-in .2s cubic-bezier(.2,.8,.2,1) backwards; }
.${X}nieuw > .${N}reactie::before { content: ""; position: absolute; inset: 0 -6px; z-index: -1; border-radius: 8px; background: var(--info-vlak); opacity: 0; animation: im-x-reactiedraad-licht 1.4s ease-out; pointer-events: none; }
.${X}invoeg .${N}reactie { isolation: isolate; }
@keyframes im-x-reactiedraad-in { from { opacity: 0; transform: translateY(-6px); } }
@keyframes im-x-reactiedraad-licht { 0%, 30% { opacity: 1; } 100% { opacity: 0; } }
/* 3. Takken inklappen */
.${X}tak { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0 10px; border: 0; border-radius: 6px; background: transparent; color: var(--on-surface-variant); font: inherit; font-size: .8rem; font-weight: 600; cursor: pointer; }
.${X}tak:hover { background: var(--surface-low); color: var(--primary); }
.${X}tak:focus-visible { outline: 2px solid var(--secondary); outline-offset: -2px; }
.${X}tak svg { transition: transform .2s cubic-bezier(.2,.8,.2,1); }
.${X}tak[aria-expanded="false"] svg { transform: rotate(-90deg); }
/* 4. Draadlijn licht op */
.${X}lijn .${N}antw::before { content: ""; position: absolute; left: -2px; top: 0; bottom: 0; width: 2px; border-radius: 1px; background: #316bf3; transform: scaleY(0); transform-origin: top; transition: transform .2s cubic-bezier(.2,.8,.2,1); pointer-events: none; }
.${X}lijn .${N}antw:hover::before, .${X}lijn .${N}antw:focus-within::before { transform: scaleY(1); }
.${X}lijn .${N}reactie { padding: 6px 8px 0; margin: 0 -8px; transition: background-color .15s; }
.${X}lijn .${N}reactie:hover, .${X}lijn .${N}reactie:focus-within { background: var(--surface-low); }
/* 5. Uitgever uitgelicht */
.${X}uitgelicht { margin: 4px 0 2px; padding: 8px 12px 2px; border: 1px solid var(--info-rand); background: var(--info-vlak); border-radius: 10px; }
.${X}namens { display: flex; align-items: center; gap: 6px; margin: 0 0 4px; font-size: .74rem; font-weight: 700; color: var(--info-tekst); letter-spacing: .02em; }
.${X}uitgelicht .${N}label { display: none; }
.${X}regel { margin: 10px 0 0; font-size: .76rem; color: var(--on-surface-variant); }
/* 6. Telefoon: draad als volgend scherm */
.${X}tel { position: relative; width: 100%; max-width: 330px; min-height: 470px; margin: 0 auto; overflow: hidden; border: 1px solid var(--outline-variant); border-radius: 20px; background: var(--surface-lowest); }
.${X}telbalk { display: flex; align-items: center; gap: 4px; min-height: 48px; padding: 0 12px; border-bottom: 1px solid var(--outline-variant); font-size: .86rem; font-weight: 700; }
.${X}telbalk span { min-width: 0; overflow-wrap: anywhere; }
.${X}telinh { padding: 4px 12px 12px; }
.${X}verder { display: inline-flex; align-items: center; gap: 4px; min-height: 44px; margin-top: 2px; padding: 0 10px; border: 1px solid var(--outline-variant); border-radius: 999px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-size: .8rem; font-weight: 600; cursor: pointer; }
.${X}verder:hover { background: var(--surface-low); }
.${X}verder:focus-visible, .${X}terug:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${X}paneel { position: absolute; inset: 0; overflow: auto; background: var(--surface-lowest); visibility: hidden; transform: translateX(100%); transition: transform .25s cubic-bezier(.2,.8,.2,1), visibility 0s linear .25s; }
.${X}paneel.${X}open { visibility: visible; transform: none; transition: transform .25s cubic-bezier(.2,.8,.2,1), visibility 0s; }
.${X}terug { display: inline-flex; align-items: center; gap: 2px; min-height: 44px; min-width: 44px; padding: 0 8px 0 4px; margin-left: -6px; border: 0; border-radius: 6px; background: transparent; color: var(--primary); font: inherit; font-size: .84rem; font-weight: 600; cursor: pointer; }
.${X}citaat { margin: 8px 0 4px; padding: 6px 10px; border-left: 3px solid var(--outline); background: var(--surface-low); border-radius: 0 6px 6px 0; font-size: .8rem; color: var(--on-surface-variant); }
.${X}citaat strong { color: var(--on-surface); }
/* 7. Melden met reden */
.${X}meldform { display: flex; flex-direction: column; gap: 6px; margin: 4px 0 6px; padding: 10px 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); }
.${X}redenen { margin: 0; padding: 0; border: 0; min-width: 0; }
.${X}redenen legend { padding: 0; margin-bottom: 2px; font-size: .82rem; font-weight: 600; }
.${X}reden { display: flex; align-items: center; gap: 8px; min-height: 44px; font-size: .84rem; cursor: pointer; }
.${X}reden input { width: 18px; height: 18px; margin: 0; flex: none; accent-color: var(--primary); }
.${X}reden input:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${X}toel { min-height: 60px; }
.${X}gemeld { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0 10px; color: var(--succes-tekst); font-size: .82rem; font-weight: 600; }
.${X}gemeld .im-x-reactiedraad-vinkpad { stroke-dasharray: 16; stroke-dashoffset: 0; animation: im-x-reactiedraad-teken .2s ease-out backwards; }
@keyframes im-x-reactiedraad-teken { from { stroke-dashoffset: 16; } }
/* 8. Verwijderd vloeit over */
.${X}bevestig { margin: 4px 0 6px; padding: 10px 12px; border: 1px solid var(--kritiek-rand); border-radius: 8px; background: var(--kritiek-vlak); font-size: .84rem; }
.${X}bevestig p { margin: 0 0 6px; }
.${X}vervaag > .${N}reactie > .${N}kop, .${X}vervaag > .${N}reactie > .${N}tekst, .${X}vervaag > .${N}reactie > .${N}acties { opacity: 0; transition: opacity .15s ease-in; }
.${X}vloei > .${N}reactie > .${N}kop, .${X}vloei > .${N}reactie > .${N}tekst { animation: im-x-reactiedraad-vloei .18s ease-out backwards; }
@keyframes im-x-reactiedraad-vloei { from { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .${N}spin { animation-duration: 2s; }
  .${X}klap, .${X}paneel, .${X}paneel.${X}open, .${X}tak svg, .${X}lijn .${N}antw::before, .${X}vervaag > .${N}reactie > * { transition: none !important; }
  .${X}nieuw > .${N}reactie, .${X}nieuw > .${N}reactie::before, .${X}gemeld .im-x-reactiedraad-vinkpad, .${X}vloei > .${N}reactie > * { animation: none !important; }
}
`;

// Gedrag van de varianten. Alles via event delegation binnen de figuur; gebruikerstekst gaat alleen via textContent.
function gedrag() {
  const LINK = /(https?:\/\/|www\.|\b[a-z0-9-]+\.(nl|com|net|org|eu|io|be|de)\b|[^\s@]+@[^\s@]+\.[a-z]{2,})/i;
  let volg = 0;
  // Dezelfde controles als ExtensionReviewController::cleanBody (NFKC, trimmen, 1–2000 tekens, geen links).
  const controleer = (ruw) => {
    const t = ruw.normalize("NFKC").replace(/[^\S\n]+/g, " ").trim();
    if (!t) return [null, "Schrijf een reactie."];
    if ([...t].length > 2000) return [null, "Een reactie is hoogstens 2000 tekens."];
    if (LINK.test(t)) return [null, "Een reactie mag geen links of e-mailadressen bevatten."];
    return [t, null];
  };
  const openKlap = (el) => {
    el.hidden = false;
    requestAnimationFrame(() => {
      el.classList.add("im-x-reactiedraad-open");
      setTimeout(() => el.classList.contains("im-x-reactiedraad-open") && el.classList.add("im-x-reactiedraad-klaar"), 260);
    });
  };
  const sluitKlap = (el) => {
    el.classList.remove("im-x-reactiedraad-open", "im-x-reactiedraad-klaar");
    setTimeout(() => { if (!el.classList.contains("im-x-reactiedraad-open")) el.hidden = true; }, 260);
  };
  const toonFout = (veld, fout, tekst) => {
    fout.textContent = tekst || "";
    fout.hidden = !tekst;
    if (tekst) {
      veld.setAttribute("aria-invalid", "true");
      if (!(veld.getAttribute("aria-describedby") || "").includes(fout.id)) veld.setAttribute("aria-describedby", ((veld.getAttribute("aria-describedby") || "") + " " + fout.id).trim());
    } else veld.removeAttribute("aria-invalid");
  };
  const opener = (draad, klap) => draad.querySelector('[aria-controls="' + klap.id + '"]');

  const plaats = (form, draad) => {
    const veld = form.querySelector("textarea");
    const fout = form.querySelector(".nw-reactiedraad-fout");
    const [tekst, melding] = controleer(veld.value);
    if (melding) { toonFout(veld, fout, melding); veld.focus({ preventScroll: true }); return; }
    toonFout(veld, fout, "");
    const knop = form.querySelector(".nw-reactiedraad-plaats");
    const status = form.querySelector("[data-rd-status]");
    knop.disabled = true;
    form.setAttribute("aria-busy", "true");
    knop.textContent = "";
    const spin = document.createElement("span");
    spin.className = "nw-reactiedraad-spin";
    spin.setAttribute("aria-hidden", "true");
    knop.append(spin, "Plaatsen…");
    status.textContent = "Je antwoord wordt geplaatst.";
    setTimeout(() => {
      const doel = draad.querySelector("#" + form.dataset.rdDoel);
      const sj = draad.querySelector("template[data-rd-sjabloon]");
      if (!doel || !sj) return;
      const li = sj.content.firstElementChild.cloneNode(true);
      const niveau = Number(form.dataset.rdNiveau);
      const id = "im-x-reactiedraad-n" + ++volg;
      li.dataset.niveau = String(niveau);
      li.classList.add("im-x-reactiedraad-nieuw");
      const art = li.querySelector("article");
      const kop = li.querySelector(".nw-reactiedraad-kop");
      kop.id = id + "-kop";
      art.setAttribute("aria-labelledby", kop.id);
      li.querySelector("[data-rd-sr]").textContent = "Niveau " + niveau + ", antwoord op " + form.dataset.rdOp + ". ";
      li.querySelector(".nw-reactiedraad-tekst").textContent = tekst;
      const max = li.querySelector("[data-rd-max]");
      if (niveau >= 3) {
        const reden = li.querySelector("[data-rd-reden]");
        reden.id = id + "-max";
        reden.hidden = false;
        max.setAttribute("aria-disabled", "true");
        max.setAttribute("aria-describedby", reden.id);
      }
      doel.append(li);
      veld.value = "";
      const tel = form.querySelector("[data-rd-teller]");
      if (tel) tel.textContent = "0 / 2000";
      knop.textContent = "Plaatsen";
      knop.disabled = false;
      form.removeAttribute("aria-busy");
      status.textContent = "Je antwoord is geplaatst.";
      const klap = form.closest(".im-x-reactiedraad-klap");
      if (klap) {
        const o = opener(draad, klap);
        sluitKlap(klap);
        if (o) o.setAttribute("aria-expanded", "false");
      }
      art.focus({ preventScroll: true });
    }, 700);
  };

  document.addEventListener("input", (e) => {
    const veld = e.target.closest && e.target.closest("[data-rd-v] .nw-reactiedraad-schrijf textarea");
    if (!veld) return;
    const tel = veld.form && veld.form.querySelector("[data-rd-teller]");
    if (tel) tel.textContent = [...veld.value].length + " / 2000";
    if (veld.getAttribute("aria-invalid") === "true") {
      const [, melding] = controleer(veld.value);
      if (!melding) toonFout(veld, veld.form.querySelector(".nw-reactiedraad-fout"), "");
    }
  });

  document.addEventListener("submit", (e) => {
    const draad = e.target.closest && e.target.closest("[data-rd-v]");
    if (!draad) return;
    e.preventDefault();
    const form = e.target;
    if (form.matches("[data-rd-form]")) { plaats(form, draad); return; }
    if (form.matches("[data-rd-meldform]")) {
      const fout = form.querySelector(".nw-reactiedraad-fout");
      const toel = form.querySelector("textarea");
      const keuze = form.querySelector("input[type=radio]:checked");
      let melding = "";
      if (!keuze) melding = "Kies een reden voor de melding.";
      else if (toel.value.trim().length > 500) melding = "De toelichting is hoogstens 500 tekens.";
      fout.textContent = melding;
      fout.hidden = !melding;
      if (melding) { (keuze ? toel : form.querySelector("input[type=radio]")).focus({ preventScroll: true }); return; }
      const klap = form.closest(".im-x-reactiedraad-klap");
      const knop = opener(draad, klap);
      sluitKlap(klap);
      if (knop) {
        const gemeld = document.createElement("span");
        gemeld.className = "im-x-reactiedraad-gemeld";
        gemeld.setAttribute("role", "status");
        gemeld.tabIndex = -1;
        gemeld.innerHTML = '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path class="im-x-reactiedraad-vinkpad" d="M3 8.5l3.2 3.2L13 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        gemeld.append("Gemeld; de moderatie kijkt ernaar");
        knop.replaceWith(gemeld);
        gemeld.focus({ preventScroll: true });
      }
    }
  });

  document.addEventListener("click", (e) => {
    const knop = e.target.closest && e.target.closest("[data-rd]");
    if (!knop) return;
    const draad = knop.closest("[data-rd-v]");
    if (!draad) return;
    const soort = knop.dataset.rd;
    const v = draad.dataset.rdV;
    const klapVan = (k) => draad.querySelector("#" + k.getAttribute("aria-controls"));
    if (soort === "reageer" && knop.hasAttribute("aria-controls")) {
      const klap = klapVan(knop);
      const open = knop.getAttribute("aria-expanded") !== "true";
      knop.setAttribute("aria-expanded", String(open));
      if (open) { openKlap(klap); klap.querySelector("textarea").focus({ preventScroll: true }); } else sluitKlap(klap);
    } else if (soort === "annuleer") {
      const klap = knop.closest(".im-x-reactiedraad-klap");
      if (!klap) { const f = knop.closest("form"); f.querySelector("textarea").value = ""; return; }
      const o = opener(draad, klap);
      sluitKlap(klap);
      if (o) { o.setAttribute("aria-expanded", "false"); o.focus({ preventScroll: true }); }
    } else if (soort === "tak") {
      const klap = klapVan(knop);
      const open = knop.getAttribute("aria-expanded") !== "true";
      knop.setAttribute("aria-expanded", String(open));
      knop.querySelector("[data-rd-taktekst]").textContent = knop.dataset.rdAantal + (open ? " verbergen" : " tonen");
      if (open) openKlap(klap); else sluitKlap(klap);
    } else if (soort === "verder" && v === "tel") {
      const paneel = klapVan(knop);
      knop.setAttribute("aria-expanded", "true");
      paneel.removeAttribute("inert");
      paneel.classList.add("im-x-reactiedraad-open");
      paneel.querySelector(".im-x-reactiedraad-terug").focus({ preventScroll: true });
    } else if (soort === "terug") {
      const paneel = knop.closest(".im-x-reactiedraad-paneel");
      paneel.classList.remove("im-x-reactiedraad-open");
      paneel.setAttribute("inert", "");
      const o = draad.querySelector('[aria-controls="' + paneel.id + '"]');
      if (o) { o.setAttribute("aria-expanded", "false"); o.focus({ preventScroll: true }); }
    } else if ((soort === "meld" || soort === "verwijder") && knop.hasAttribute("aria-controls")) {
      const klap = klapVan(knop);
      const open = knop.getAttribute("aria-expanded") !== "true";
      knop.setAttribute("aria-expanded", String(open));
      if (open) { openKlap(klap); const eerst = klap.querySelector("input, button"); if (eerst) eerst.focus({ preventScroll: true }); } else sluitKlap(klap);
    } else if (soort === "meld-annuleer" || soort === "weg-annuleer") {
      const klap = knop.closest(".im-x-reactiedraad-klap");
      const o = opener(draad, klap);
      sluitKlap(klap);
      if (o) { o.setAttribute("aria-expanded", "false"); o.focus({ preventScroll: true }); }
    } else if (soort === "weg-ja") {
      const klap = knop.closest(".im-x-reactiedraad-klap");
      const li = klap.closest(".nw-reactiedraad-item");
      const art = li.querySelector(":scope > .nw-reactiedraad-reactie");
      klap.remove();
      li.classList.add("im-x-reactiedraad-vervaag");
      setTimeout(() => {
        const kop = art.querySelector(".nw-reactiedraad-kop");
        const sr = kop.querySelector(".sr-only");
        kop.textContent = "";
        if (sr) kop.append(sr);
        const anon = document.createElement("span");
        anon.className = "nw-reactiedraad-anoniem";
        anon.textContent = "Verwijderde reactie";
        kop.append(anon);
        art.querySelector(".nw-reactiedraad-tekst").textContent = "(verwijderd)";
        art.querySelector(".nw-reactiedraad-acties").remove();
        li.classList.remove("im-x-reactiedraad-vervaag");
        li.classList.add("nw-reactiedraad-weg", "im-x-reactiedraad-vloei");
        const status = draad.querySelector("[data-rd-status-draad]");
        if (status) status.textContent = "Je reactie is verwijderd. De antwoorden eronder blijven staan.";
        art.focus({ preventScroll: true });
      }, 160);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const draad = e.target.closest && e.target.closest("[data-rd-v]");
    if (!draad) return;
    const paneel = e.target.closest(".im-x-reactiedraad-paneel.im-x-reactiedraad-open");
    if (paneel) { paneel.querySelector(".im-x-reactiedraad-terug").click(); return; }
    const klap = e.target.closest(".im-x-reactiedraad-klap.im-x-reactiedraad-open");
    if (!klap || klap.id.endsWith("-tak")) return;
    const o = opener(draad, klap);
    sluitKlap(klap);
    if (o) { o.setAttribute("aria-expanded", "false"); o.focus({ preventScroll: true }); }
  });
}

export const js = `(${gedrag.toString()})();`;

const srStatus = `<p class="sr-only" role="status" data-rd-status-draad></p>`;

// Toestanden van het echte component (packages/ui/src/componenten/Reactiedraad.tsx, REACTIEDRAAD-1): leeg, laden, fout,
// alleen-lezen en schrijven. De opmaak spiegelt het component; de voorbeeldgegevens volgen docs/BRONNENFORUM-FO.md §5.
const svg = (d) => `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}</svg>`;
const PICTO = {
  vraag: svg('<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>'),
  foutmelding: svg('<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>'),
  "betere-bron": svg('<path d="M9 17H7A5 5 0 0 1 7 7h2"/><path d="M15 7h2a5 5 0 1 1 0 10h-2"/><line x1="8" x2="16" y1="12" y2="12"/>'),
  opmerking: svg('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'),
  schild: svg('<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>'),
  vink: svg('<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>'),
  klok: svg('<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>'),
  antwoord: svg('<polyline points="15 10 20 15 15 20"/><path d="M4 4v7a4 4 0 0 0 4 4h12"/>'),
  plus: svg('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M12 7v6"/><path d="M9 10h6"/>'),
};
const TYPE = { vraag: ["info", "Vraag"], foutmelding: ["kritiek", "Foutmelding"], "betere-bron": ["aandacht", "Betere bron"], opmerking: ["neutraal", "Opmerking"] };
const STAT = { open: ["neutraal", "Open", "klok"], beantwoord: ["succes", "Beantwoord", "vink"] };
const pil = (toon, tekst, picto) => `<span class="badge badge-${toon}">${picto}${tekst}</span>`;

// Eén reactie. o: { naam, init, rol, datum, iso, type, status, label, tekst, weg, acties, ouder, plat, niveau, kinderen, extra }
const rk = (o) => {
  const { naam, init, rol = "", datum, iso, type = "opmerking", status = "", label = "", tekst, weg = false, acties = [], ouder = "", plat = false, niveau = 1, kinderen = "", extra = "", antwoord = false } = o;
  const [toon, woord] = TYPE[type];
  const st = status ? STAT[status] : null;
  const srNiv = `<span class="sr-only">Niveau ${niveau}${ouder ? `, antwoord op ${ouder}` : ", begin van een gesprek"}. </span>`;
  const kop = weg
    ? `<p class="${B}kop">${srNiv}<time datetime="${iso}">${datum}</time></p>`
    : `<p class="${B}kop">${srNiv}<strong>${naam}</strong>${rol ? `<span>${rol}</span>` : ""}<time datetime="${iso}">${datum}</time></p>
<p class="${B}pillen">${pil(toon, woord, PICTO[type])}${st ? pil(st[0], st[1], PICTO[st[2]]) : ""}${label ? pil("info", label, PICTO.schild) : ""}${antwoord ? pil("succes", "Gemarkeerd als antwoord", PICTO.vink) : ""}</p>`;
  const knoppen = acties.length
    ? `<div class="${B}acties">${acties.map((a) => `<button type="button" class="${N}actie">${a}</button>`).join("")}</div>`
    : "";
  return `<li class="${B}li"><article class="${B}kaart${label && !weg ? ` ${B}accent` : ""}${weg ? ` ${B}weg` : ""}" aria-label="Reactie van ${weg ? "een verwijderde reactie" : naam}"><span class="${B}init" aria-hidden="true">${weg ? "–" : init}</span><div class="${B}inh">${kop}${plat && ouder ? `<p class="${B}plat">${PICTO.antwoord}Antwoord op ${ouder}</p>` : ""}${weg ? `<p class="${B}tekst ${B}wegtekst">Verwijderd door de schrijver</p>` : `<p class="${B}tekst" lang="nl">${tekst}</p>`}${knoppen}</div></article>${extra}${kinderen}</li>`;
};
const lijst = (inh, label, cls = "") => `<ul class="${B}lijst${cls ? ` ${cls}` : ""}" aria-label="${label}">${inh}</ul>`;

const RUUD = { naam: "Ruud Peters", init: "RP" };
const EVA = { naam: "Eva de Boer", init: "EB" };
const AI = { naam: "Boekhouder AI", init: "BA", rol: "Medewerker" };
const MAAK = ["Beantwoorden", "Melden"];

const chips = (actief, uit = false) =>
  `<div class="${B}chips" role="group" aria-label="Soort bijdrage">${[["vraag", "Vraag"], ["foutmelding", "Foutmelding over de bron"], ["betere-bron", "Betere bron"], ["opmerking", "Opmerking"]]
    .map(([k, t]) => `<button type="button" class="btn btn-secondary ${B}chip" aria-pressed="${k === actief}"${uit ? " disabled" : ""}>${PICTO[k]}${t}</button>`)
    .join("")}</div>`;
const veld = (id, o = {}) => {
  const { label = "Je vraag of opmerking", waarde = "", fout = "", bezig = false, soort = "vraag", titel = "" } = o;
  return `<form class="${B}schrijf" id="${id}" novalidate${bezig ? ' aria-busy="true"' : ""}>${titel ? `<p class="${B}schrijftitel">${titel}</p>` : ""}<fieldset class="${B}soort"${bezig ? " disabled" : ""}><legend>Soort bijdrage</legend>${chips(soort, bezig)}</fieldset>
<label class="label" for="${id}-v">${label}</label>
<textarea class="${N}veld" id="${id}-v" rows="3" maxlength="2000"${fout ? ` aria-invalid="true" aria-describedby="${id}-f"` : ""}${bezig ? " readonly" : ""}>${waarde}</textarea>
${fout ? `<p class="${N}fout error" id="${id}-f" role="alert">${fout}</p>` : ""}
<p class="hint"><span class="${N}teller">${[...waarde].length} / 2000</span></p>
<div class="${B}voet"><button type="button" class="btn btn-text"${bezig ? " disabled" : ""}>Annuleren</button><button type="submit" class="btn btn-primary"${bezig ? ' disabled aria-busy="true"' : ""}>${bezig ? `<span class="${N}spin" aria-hidden="true"></span>Plaatsen…` : "Plaatsen"}</button></div></form>`;
};

const gesprek = (acties, extraAchter = "") =>
  lijst(
    rk({
      ...RUUD, datum: "28-11-2026", iso: "2026-11-28", type: "vraag", status: "beantwoord", niveau: 1,
      tekst: "Hoort een dienst aan een Belgische klant met verlegde btw ook in 3b?",
      acties: acties ? [...MAAK] : [],
      kinderen: lijst(
        rk({
          ...AI, datum: "28-11-2026", iso: "2026-11-28", label: "Medewerker Boekhouder AI", antwoord: true, niveau: 2, ouder: "Ruud Peters",
          tekst: "Ja, diensten waarbij de btw naar de afnemer in een ander EU-land is verlegd, horen in rubriek 3b.",
          acties: acties ? ["Beantwoorden", "Melden"] : [],
          kinderen: lijst(
            rk({
              ...RUUD, datum: "28-11-2026", iso: "2026-11-28", niveau: 3, ouder: "Boekhouder AI", tekst: "Duidelijk, dank.",
              acties: acties ? ["Beantwoorden", "Markeren als antwoord", "Melden"] : [],
              kinderen: lijst(
                rk({
                  ...EVA, datum: "29-11-2026", iso: "2026-11-29", niveau: 4, ouder: "Ruud Peters", tekst: "Staat dat ook in de toelichting van 2026?",
                  acties: acties ? ["Beantwoorden", "Melden"] : [],
                  kinderen: lijst(
                    rk({ ...AI, label: "Medewerker Boekhouder AI", datum: "29-11-2026", iso: "2026-11-29", niveau: 5, ouder: "Eva de Boer", plat: true, tekst: "Ja, in hoofdstuk 3 van de toelichting.", acties: acties ? ["Beantwoorden", "Melden"] : [] }) +
                      rk({ ...EVA, datum: "29-11-2026", iso: "2026-11-29", niveau: 6, ouder: "Boekhouder AI", plat: true, tekst: "Dank, dan pas ik mijn bron aan.", acties: acties ? ["Beantwoorden", "Melden"] : [] }) +
                      rk({ ...RUUD, datum: "29-11-2026", iso: "2026-11-29", niveau: 6, ouder: "Boekhouder AI", plat: true, weg: true, tekst: "", acties: [] }),
                    "Antwoorden op Eva de Boer",
                    `${B}vlak`,
                  ),
                }),
                "Antwoorden op Ruud Peters",
              ),
            }),
            "Antwoorden op Boekhouder AI",
          ),
        }),
        "Antwoorden op Ruud Peters",
      ),
    }) +
      rk({ ...EVA, datum: "25-11-2026", iso: "2026-11-25", type: "betere-bron", status: "open", niveau: 1, tekst: "In de toelichting van 2026 staat dit in paragraaf 3.2; wellicht die exact noemen?", acties: acties ? ["Beantwoorden", "Melden", "Als opgelost markeren"] : [] }) +
      extraAchter,
    "Gesprekken",
  );

const staten = [
  staat(
    "Leeg",
    `<section class="${B}sec" aria-label="Gesprek"><div class="empty"><span class="empty-icon" aria-hidden="true">${PICTO.plus.replaceAll('width="12" height="12"', 'width="22" height="22"')}</span><h4>Nog geen gesprek over deze bron</h4><p>Stel een vraag of meld een fout; anderen kunnen meelezen en antwoorden.</p><button type="button" class="btn btn-primary">Nieuw gesprek</button></div></section>`,
    "Geen gesprek: de uitleg en één vervolgactie. Met `onNieuwGesprek` of `onPlaatsen` staat de knop er; zonder schrijfrecht (`alleenLezen`) ontbreekt hij en staat er alleen de uitleg. De knop roept `onNieuwGesprek` aan en klapt het schrijfveld uit.",
  ),
  staat(
    "Laden",
    `<section class="${B}sec" aria-label="Gesprek"><div role="status" aria-busy="true" aria-live="polite"><span class="sr-only">Het gesprek wordt geladen…</span><div class="skeletons" aria-hidden="true"><div class="skeleton" style="height:78px"></div><div class="skeleton" style="height:62px;margin-left:24px"></div><div class="skeleton" style="height:78px"></div></div></div></section>`,
    "Een skelet met een live-regio *Het gesprek wordt geladen…* (`laden`). De glans staat uit bij de animatieschakelaar.",
  ),
  staat(
    "Fout",
    `<section class="${B}sec" aria-label="Gesprek"><div class="alert alert-kritiek" role="alert"><strong>Het gesprek kon niet worden geladen</strong><p>De server antwoordt niet. Controleer je verbinding en probeer het opnieuw.</p><p><button type="button" class="btn btn-secondary">Opnieuw proberen</button></p></div></section>`,
    "`fout` met uitleg en `onOpnieuw`. De lijst blijft weg tot het opnieuw lukt; er staat geen verzonnen terugval.",
  ),
  staat(
    "Alleen-lezen (zonder account)",
    `<section class="${B}sec" aria-label="Gesprek">${gesprek(false)}<div class="alert alert-info" role="status"><strong>Doe mee aan het gesprek</strong><p>Met een account kun je een vraag stellen, een fout melden of een betere bron aandragen. Je kunt het gesprek zonder account wel lezen.</p><p class="${B}rij"><button type="button" class="btn btn-primary">Inloggen</button><button type="button" class="btn btn-secondary">Account maken</button></p></div></section>`,
    "`alleenLezen`: geen Beantwoorden, Melden of Markeren en geen schrijfveld; wel de volledige draad. De melding is een slot (`alleenLezenSlot`) met `onInloggen` en `onAccountMaken`. Let ook op *Antwoord op …* bij de platte antwoorden na drie niveaus en op de verwijderde reactie.",
  ),
  staat(
    "Schrijven",
    `<section class="${B}sec" aria-label="Gesprek"><div class="${B}boven"><button type="button" class="btn btn-secondary" aria-expanded="true">${PICTO.plus}Nieuw gesprek</button></div>${veld(`${B}nw`, { titel: "Nieuw gesprek beginnen", waarde: "Welke rubriek hoort bij een dienst aan een Duitse klant?", fout: "Plaatsen is niet gelukt. Geen verbinding. Je tekst staat nog in het veld; probeer het opnieuw." })}${gesprek(true)}<div class="${N}apart"><p class="${N}apart-kop">Bezig met plaatsen</p>${veld(`${B}bz`, { label: "Je antwoord op Eva de Boer", waarde: "Goed idee, ik pas de bron aan.", bezig: true, soort: "opmerking" })}</div></section>`,
    "Het schrijfveld (`onPlaatsen`) met de soort bijdrage als keuzeknoppen. Bij een fout blijft de tekst staan en staat de fout bij het veld; tijdens het plaatsen is alles uit (knop met ring, veld alleen-lezen, geen tweede klik). Beantwoorden klapt het veld uit direct onder de reactie (hoogte en doorzichtigheid, 250 ms). Boven de grens van drie niveaus loopt de draad plat door.",
  ),
];

// Varianten
const v1 = draad(
  { d: REC, kinderen: [{ d: UIT, laatSchrijf: { waarde: "Dank, ik houd de wijzigingen in de gaten." } }] },
  { cls: `${X}invoeg`, v: "invoeg", pre: `${X}a`, label: "Draad met een antwoord dat wordt geplaatst", eind: sjabloon("marieke_b") },
);

const v2 = draad(
  { d: REC, metSchrijf: true, kinderen: [{ d: UIT, metSchrijf: true }, { d: LID, metSchrijf: true }] },
  { v: "uitklap", pre: `${X}b`, kijker: "sbakker", label: "Draad waarin het antwoordveld uitklapt", eind: sjabloon("sbakker") },
);

const v3 = draad(
  { d: REC, tak: true, kinderen: [{ d: UIT, tak: true, kinderen: [{ d: DRIE }] }, { d: LID }] },
  { v: "tak", pre: `${X}c`, kijker: "sbakker", label: "Draad met inklapbare takken" },
);

const v4 = draad(
  { d: REC, kinderen: [{ d: UIT, kinderen: [{ d: DRIE }] }, { d: LID }] },
  { cls: `${X}lijn`, pre: `${X}d`, kijker: "sbakker", label: "Draad waarvan de lijn oplicht" },
);

const v5 = draad(
  { d: REC, kinderen: [{ d: UIT, uitgelicht: true }, { d: LID }] },
  { pre: `${X}e`, kijker: "sbakker", label: "Draad met het antwoord van de uitgever uitgelicht", eind: `<p class="${X}regel">De uitgever reageert één keer per recensie (PLUGINPLATFORM-FO §8.1).</p>` },
);

const paneel = `${X}paneel1`;
const v6 = `<div class="${X}tel" data-rd-v="tel"><div class="${X}telbalk"><span>Bankregels Plus · Recensies</span></div><div class="${X}telinh">${draad(
  { d: REC, kinderen: [{ d: UIT }, { d: LID, verder: true, kinderen: [{ d: OOK }] }] },
  { pre: `${X}f`, kijker: "marieke_b", paneel, label: "Recensie en reacties op de telefoon" },
)}</div><div class="${X}paneel" id="${paneel}" role="region" aria-label="Antwoorden op jvandijk" inert><div class="${X}telbalk"><button type="button" class="${X}terug" data-rd="terug">${ic.terug}Terug<span class="sr-only"> naar de draad</span></button></div><div class="${X}telinh"><p class="${X}citaat"><strong>jvandijk</strong> · ${LID.tekst}</p>${draad(
  { d: OOK },
  { pre: `${X}g`, kijker: "marieke_b", label: "Antwoord op jvandijk", niveau: 3, ouder: "jvandijk" },
)}</div></div></div>`;

const v7 = draad(
  { d: REC, meld: true, kinderen: [{ d: UIT, meld: true }, { d: LID, meld: true }] },
  { v: "meld", pre: `${X}h`, kijker: "sbakker", label: "Draad waarin je een reactie meldt" },
);

const v8 = draad(
  { d: REC, kinderen: [{ d: LID, verwijder: true, kinderen: [{ d: OOK }] }, { d: UIT }] },
  { v: "weg", pre: `${X}i`, kijker: "jvandijk", label: "Draad waarin je je eigen reactie verwijdert", eind: srStatus },
);

export const sectie = {
  titel: "Reactiedraad",
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/Reactiedraad.tsx",
  exports: ["Reactiedraad", "REACTIEDRAAD_MAX_INSPRINGING"],
  doel:
    "Een gesprek als boom van reacties met type (*Vraag*, *Foutmelding*, *Betere bron*, *Opmerking*) en status (*Open*, *Beantwoord*, *Verwerkt*) als pil met pictogram en woord, een herkomstlabel, verwijderen door de schrijver en een schrijfveld met de soort bijdrage. Hoogstens drie niveaus inspringing; daarna gaat de draad plat door met *Antwoord op …*. Het component haalt zelf niets op en bewaart niets: de aanroeper levert de reacties en bepaalt wat plaatsen, melden, oplossen en markeren als antwoord betekenen. Gebruik het onder een bron (docs/BRONNENFORUM-FO.md §5, app en website), onder een recensie van een uitbreiding of in een intern gesprek; niet voor een live gesprek (*chatbericht*) of gebeurtenissen (*tijdlijn*). Bestaat in packages/ui als `Reactiedraad` (packages/ui/src/componenten/Reactiedraad.tsx, tests in Reactiedraad.test.tsx). De server van de uitbreidingsrecensies kent de reactieboom al (`ExtensionReviewController::comment` met `parent_id`, `ExtensionReviewService` met `MAX_DEPTH`); er is nog geen aanroep in `packages/chat-client`, dus dat scherm sluit het component pas aan als die taak is opgepakt. Verwante platte draden: reviewnotities in apps/web/src/paginas/PraktijkControledossier.tsx, `Reactiekaart` in apps/web/src/gemeenschap/experthulp/Prikbord.tsx en citaat-antwoorden (`reply_to`) in apps/web/src/gemeenschap/RoomPage.tsx en ThreadPage.tsx.",
  props: [
    ["reacties", "Reactie[]", "Plat, met `id`, `ouderId` (`null` is het begin van een gesprek), `auteur { naam, rol?, initiaal }`, `op` (tekst of Date), `tekst`, `type`, `status?`, `label?`, `verwijderd?`, `isAntwoord?`, `magWissen?`. Type ook *Notitie* en *Feedback*, status ook *Opgelost* (intern gesprek, BRON-INGANG-1). Het component bouwt de boom; een onbekende ouder of een kring laat geen reactie verdwijnen en een dubbel id telt één keer."],
    ["laden / fout / onOpnieuw", "boolean / string | null / () => void", "Toestanden *laden* (skelet met live-regio) en *fout* (uitleg met *Opnieuw proberen*)."],
    ["alleenLezen / alleenLezenSlot / onInloggen / onAccountMaken", "boolean / ReactNode / () => void", "Zonder account: geen acties en geen schrijfveld. Het slot vervangt de standaardmelding *Doe mee aan het gesprek* met *Inloggen* en *Account maken*."],
    ["onPlaatsen", "(bijdrage: { tekst, type, ouderId }) => void | Promise<void>", "Zonder deze prop is er geen schrijfveld. Een belofte die weigert of een gegooide fout houdt de tekst in het veld en toont de fout; slagen sluit het veld. Spaties aan de randen vallen weg en een lege tekst wordt geweigerd (*Schrijf eerst een tekst.*)."],
    ["onBeantwoorden / onOplossen / onMelden / onMarkeerAlsAntwoord", "(reactie: Reactie) => void", "Een knop verschijnt alleen als de callback er is, niet bij een verwijderde reactie en niet bij `alleenLezen`. *Oplossen* alleen op het begin van een gesprek dat niet *Verwerkt* is; *Markeren als antwoord* alleen op een antwoord dat het nog niet is. De aanroeper bepaalt wie dat mag."],
    ["onHeropenen / onWissen", "(reactie: Reactie) => void / (reactie: Reactie) => void | Promise<void>", "*Heropenen* alleen op het begin van een gesprek met status *Opgelost*. *Wissen* alleen op een reactie met `magWissen`, eerst met een bevestiging ter plaatse (*Definitief wissen* of *Annuleren*); een weigering toont de fout bij de reactie (BRON-INGANG-1)."],
    ["typen / typeBijAntwoord / nieuwGesprekExtra / nieuwGesprekLabel", "ReactieType[] / boolean / ReactNode / string", "De soorten waaruit het schrijfveld kiest (de eerste is de standaard); met `typeBijAntwoord={false}` kiest een antwoord geen soort en toont het geen soortpil. Extra invoer in het schrijfveld van een nieuw gesprek (bijvoorbeeld *Wie ziet dit*) en het label van het tekstveld (BRON-INGANG-1)."],
    ["onNieuwGesprek", "() => void", "*Nieuw gesprek* bovenaan (of in de lege toestand). Met `onPlaatsen` klapt ook het schrijfveld uit."],
    ["gebruikersnaam / schrijfHulp / maxLengte", "string / ReactNode / number", "*als {naam}* boven het veld, een waarschuwing eronder (bijvoorbeeld *Openbaar op de website*) en de maximale lengte (standaard 2000)."],
    ["volgorde", "'oudste-eerst' | 'nieuwste-eerst'", "Volgorde van de gesprekken; antwoorden staan altijd oudste eerst."],
    ["volgendScherm", "boolean", "Accent *Telefoon: draad als volgend scherm*: antwoorden op een antwoord openen als eigen scherm met *Terug*; de focus gaat mee en terug."],
    ["Toetsenbord en schermlezer", "Tab, Enter, Escape", "Geneste lijsten met een naam (*Antwoorden op …*) en per reactie *Niveau n, antwoord op …*; Escape sluit een schrijfveld (niet tijdens het plaatsen) en zet de focus terug op de knop; alle knoppen zijn minstens 44 px."],
  ],
  staten,
  verbeterpunten: [
    "Eén component voor het intern gesprek in de app (§8 van het FO) en, als Blade-component met dezelfde toestanden, voor de website; elke plek krijgt anders een eigen inspringing en eigen regels voor het maximum.",
    "Niveau en verband zijn voor een schermlezer hoorbaar (geneste lijsten met een naam en een verborgen *Niveau n, antwoord op …*); dat hoort in het component, niet per scherm.",
    "Gebruikt de bestaande componenten Knop (ook als keuzeknop met `gedrukt`), Statuslabel, Tekstvak, Melding, LegeToestand, FoutToestand en Laden. Er bestaan nog geen Avatar en Chip in packages/ui: de initiaal staat tijdelijk in het component zelf en de keuzeknoppen zijn `Knop` met `gedrukt`; zodra die componenten er zijn, vervangen ze dit.",
  ],
};

export const varianten = [
  variant(
    "Antwoord glijdt in",
    v1,
    "Na *Plaatsen* controleert het veld dezelfde regels als de server, toont kort *bezig* en het antwoord glijdt op zijn plek in (200 ms) met een licht dat uitdooft. Focus gaat naar het nieuwe antwoord. Probeer ook een tekst met `www.`.",
  ),
  variant(
    "Antwoordveld klapt uit",
    v2,
    "*Reageren* klapt het schrijfveld direct onder de reactie uit (hoogte en doorzichtigheid, 250 ms) met `aria-expanded`; focus in het veld, *Annuleren* of Escape sluit en zet de focus terug op de knop.",
  ),
  variant(
    "Takken inklappen",
    v3,
    "Een tak met antwoorden is in en uit te klappen; de knop noemt het aantal en het pijltje draait mee. Handig bij lange draden op een telefoon.",
  ),
  variant(
    "Draadlijn licht op",
    v4,
    "Bij aanwijzen of focus in een tak tekent de lijn links van die tak zich blauw (200 ms) en krijgt de reactie een zachte achtergrond: zo is te zien waar een antwoord bij hoort. Werkt ook met Tab.",
  ),
  variant(
    "Uitgever uitgelicht",
    v5,
    "Het antwoord van de uitgever ligt een tonaal niveau hoger met een schild en *Reactie van Kaskracht* (FO §8.5). Volgens het FO staat er alleen de naam van de uitgever, niet de gebruikersnaam van de vertegenwoordiger (PARTNERGIDS-FO §8.1, dataminimalisatie); de server geeft die gebruikersnaam nu wel mee in `author`. Geen beweging; alleen vorm en tekst.",
  ),
  variant(
    "Telefoon: draad als volgend scherm",
    v6,
    "Op een telefoon wordt een diepere tak geen smalle kolom maar een volgend scherm dat van rechts inschuift (250 ms), met de reactie als citaat bovenaan en *Terug*. Focus gaat mee en terug; Escape sluit.",
  ),
  variant(
    "Melden met reden",
    v7,
    "*Melden* klapt de redenen van Hub uit plus *Beschrijft een werking die de uitbreiding niet heeft*. Zonder reden de fout van de server; na versturen tekent op de plek van de knop een vinkje met *Gemeld*.",
  ),
  variant(
    "Verwijderd vloeit over",
    v8,
    "De schrijver bevestigt eerst; daarna vloeien naam en tekst op dezelfde plek over in *(verwijderd)* en blijft het antwoord eronder staan. De server kent geen ongedaan maken, dus de vraag komt vooraf.",
  ),
];
