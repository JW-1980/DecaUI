// Sectie Expertkaart (bestaand onderdeel zonder eigen sectie): het aanbod van een expert in de gids en in het profiel van
// Experthulp. Bron: ExpertProfielKop (apps/web/src/gemeenschap/experthulp/GidsPage.tsx), Aanbodkaart en Prijsopgave
// (experthulp/Aanbod.tsx), AanbodAfbeelding en BeoordelingRegel (experthulp/Gedeeld2.tsx), euro (experthulp/geld.ts).
// De toestanden tonen wat de app nu doet; de varianten zijn een laag erop. Alle namen en bedragen zijn verzonnen en staan
// als vaste tekst: de prijzen komen in het product van de server en worden alleen opgemaakt, nooit berekend. Er staat
// geen aanbevolen of beste expert in: de volgorde komt van de server. Afbeeldingen staan hier als initialen, omdat de
// app ze met het token ophaalt.
import { variant, staat } from "../runtime.mjs";

const N = "nw-expertkaart-";
const X = "im-x-expertkaart-";

const ico = (pad, k) =>
  `<svg class="${k}" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${pad}</svg>`;
const IC = {
  ster: `<svg class="${N}ster" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"/></svg>`,
  persoon: ico(`<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>`, `${N}pers`),
  tag: ico(`<path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z"/><circle cx="7.5" cy="7.5" r=".6"/>`, `${N}ic`),
  schild: ico(`<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>`, `${N}ic`),
  headset: ico(`<path d="M3 13v-1a9 9 0 0 1 18 0v1"/><path d="M3 13h3v5H4a1 1 0 0 1-1-1zM21 13h-3v5h2a1 1 0 0 0 1-1z"/>`, `${N}ic`),
  chevron: ico(`<path d="M6 9l6 6 6-6"/>`, `${X}chev`),
  sluit: ico(`<path d="M6 6l12 12M18 6L6 18"/>`, `${N}ic`),
};

const eur = (s) => `<span class="${N}bedrag">€ ${s}</span>`;
const del = (s) => `<del class="${N}bedrag">€ ${s}</del>`;

// Verzonnen experts. Het product geeft de diensten, de beoordeling en de afbeelding mee (ExpertAanbod).
const EX = {
  sanne: {
    i: "SV",
    naam: "Sanne de Vries",
    kop: "Btw-aangifte en kwartaalafsluiting",
    diensten: ["Btw-aangifte", "Jaarrekening", "Loonadministratie", "Kwartaalafsluiting", "Bankboekingen", "Facturatie", "Kasstaten"],
    rating: ["4,7", "(23 beoordelingen)"],
    beroep: "Boekhouder · NBA",
    pitch: "Ik help zzp'ers en kleine bv's met een rustige, begrijpelijke btw-aangifte en een nette kwartaalafsluiting. Stuur je vraag gerust vooraf mee.",
  },
  omar: { i: "OA", naam: "Omar Aksoy", kop: "Administratie voor zzp'ers", diensten: ["Bankboekingen", "Facturatie"], rating: null, beroep: "Administratiekantoor" },
  mirjam: {
    i: "MB",
    naam: "Mirjam Bakker",
    kop: "Winstcijfers en fiscale planning",
    diensten: ["Inkomstenbelasting", "Fiscale planning", "Jaarwerk", "Vennootschapsbelasting"],
    rating: ["4,9", "(1 beoordeling)"],
    beroep: "Belastingadviseur · NOB",
  },
};

// Vaste voorbeeldprijzen per 15, 30 en 60 minuten, incl. btw. Alleen weergave; er wordt niets gerekend.
const PRIJS = {
  gewoon: { m15: "31,25", m30: "62,50", m60: "125,00", excl: "103,31" },
  voor: { m15: "31,25", m30: "62,50", m60: "125,00" },
  na: { m15: "26,56", m30: "53,13", m60: "106,25", excl: "87,81" },
};

const kortingBadge = (sleutel = "") =>
  `<span class="badge badge-succes ${N}korting" ${sleutel}>${IC.tag}<span>15\u00a0% korting tot <span class="${N}datum">31-12-2026</span></span></span>`;
const doorgestreept = () =>
  `<p class="${N}zonder">Zonder korting: ${del(PRIJS.voor.m15)} · ${del(PRIJS.voor.m30)} · ${del(PRIJS.voor.m60)} <span class="${N}nw">(15, 30 en 60 minuten)</span></p>`;

const afbeelding = (e, groot, leeg) =>
  leeg
    ? `<span class="${N}afb ${groot ? `${N}afb-groot` : ""}" aria-hidden="true">${IC.persoon}</span>`
    : `<span class="${N}afb ${groot ? `${N}afb-groot` : ""}" aria-hidden="true"><b>${e.i}</b></span>`;

const beoordeling = (e) =>
  e.rating
    ? `<span class="${N}beo">${IC.ster}<span class="${N}cijfer">${e.rating[0]}</span><span class="${N}beo-n">${e.rating[1]}</span></span>`
    : `<span class="${N}beo ${N}beo-geen">Nog geen beoordelingen</span>`;

const chips = (lijst) => `<ul class="${N}chips" aria-label="Diensten">${lijst.map((d) => `<li>${d}</li>`).join("")}</ul>`;

/**
 * De kop van een expert (ExpertProfielKop). `o`: compact (standaard waar), korting, geenAfb, kopHtml (vervangt de
 * kopregel, voor een link), diensten (vervangt de chips), extra (na de chips), geenRating (waar = geen beoordeling).
 */
const kop = (key, o = {}) => {
  const e = EX[key];
  const compact = o.compact !== false;
  const lijst = e.diensten.slice(0, compact ? 3 : 10);
  const rating = o.geenRating ? beoordeling({ rating: null }) : beoordeling(e);
  return `<div class="${N}kop">${afbeelding(e, !compact, o.geenAfb)}<div class="${N}tekst"><p class="${N}kopregel">${o.kopHtml ?? e.kop}</p><p class="${N}naam">${e.naam}</p><p>${rating}</p>${
    o.korting ? `<div class="${N}kortingblok">${kortingBadge()}${doorgestreept()}</div>` : ""
  }${o.diensten ?? chips(lijst)}${o.extra ?? ""}</div></div>`;
};

const statusBadge = (st) =>
  st === "beschikbaar"
    ? `<span class="badge badge-succes">Nu beschikbaar</span>`
    : st === "bezet"
      ? `<span class="badge badge-aandacht">Bezet</span>`
      : `<span class="badge badge-neutraal">Afwezig</span>`;

const knop = (naam) => `<a class="btn btn-primary ${N}hulp" href="#/gemeenschap/experthulp/vragen/1" aria-label="Hulp vragen aan ${naam}">${IC.headset}Hulp vragen</a>`;
const nietBoekbaar = `<p class="${N}niet">Nu niet beschikbaar voor Experthulp</p>`;

/** Prijsopgave (Prijsopgave in Aanbod.tsx): prijs vooraf, altijd inclusief btw. */
const opgave = (korting = false) => {
  const p = korting ? PRIJS.na : PRIJS.gewoon;
  return `<div class="${N}opgave"><p class="${N}opgave-t">${eur(korting ? PRIJS.na.m60 : PRIJS.gewoon.m60)} per 60 minuten <span class="${N}klein">(incl. btw)</span></p><p class="${N}dim">${eur(p.excl)} per 60 minuten excl. btw, per minuut naar rato</p><p class="${N}dim">15 min ${eur(p.m15)} · 30 min ${eur(p.m30)} · 60 min ${eur(p.m60)} (incl. btw)</p><p class="${N}dim">Eerste 10 minuten gratis kennismaken</p></div>`;
};

/** Het aanbod onder de kop (Aanbodkaart): naam, beschikbaarheid, beroep, kanalen, prijzen en de knop. */
const aanbod = (key, st = "beschikbaar", korting = false) => {
  const e = EX[key];
  return `<div class="${N}aanbod"><div class="${N}akop"><h4>${e.naam}</h4>${statusBadge(st)}</div><p class="${N}beroep">${e.beroep}</p><p><span class="badge badge-succes">${IC.schild}Beroepsorganisatie gecontroleerd</span></p><p class="${N}dim">Chat · Video — Vooruitbetaald tegoed, Achteraf met betaallink</p>${opgave(korting)}${
    st === "beschikbaar" ? knop(e.naam) : nietBoekbaar
  }</div>`;
};

/** Een kaart rond de kop van een expert. */
const kaart = (key, o = {}) => {
  const e = EX[key];
  return `<article class="${N}kaart ${o.klasse ?? ""}" aria-label="${e.naam}"${o.attr ?? ""}>${o.voor ?? ""}${kop(key, o)}${o.na ?? ""}</article>`;
};
const lijst = (items) => `<ul class="${N}lijst">${items.map((h) => `<li>${h}</li>`).join("")}</ul>`;

export const css = `
.states > .state:has(.${N}vol), .im-grid > .im-state:has(.${X}breed) { grid-column: 1 / -1; }
.${N}kaart { position: relative; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; width: 100%; min-width: 0; max-width: 100%; padding: 16px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); color: var(--on-surface); text-align: left; }
.${N}smal { width: 100%; max-width: 420px; min-width: 0; margin-inline: auto; }
.${N}gids { gap: 12px; }
.${N}gidsnaam { margin: 0; font-size: 1.05rem; font-weight: 600; }
.${N}gids p { margin: 0; }
.${N}gidslijst { display: grid; margin: 0; padding: 0; list-style: none; border-top: 1px solid var(--outline-variant); }
.${N}gidslijst > li { min-width: 0; padding-top: 12px; margin-top: 12px; border-top: 1px solid var(--outline-variant); }
.${N}gidslijst > li:first-child { margin-top: 0; border-top: 0; }
.${N}gidslijst { padding-top: 12px; }
.${N}wrap { container-type: inline-size; width: 100%; min-width: 0; }
.${N}kop { display: flex; gap: 12px; min-width: 0; }
.${N}afb { flex: none; display: inline-flex; align-items: center; justify-content: center; width: 48px; height: 48px; border-radius: 8px; background: var(--info-vlak); color: var(--primary); font-size: .85rem; }
.${N}afb b { font-weight: 700; letter-spacing: .02em; }
.${N}afb-groot { width: 64px; height: 64px; font-size: 1.05rem; }
.${N}pers { width: 24px; height: 24px; color: var(--on-surface-variant); }
.${N}afb-groot .${N}pers { width: 32px; height: 32px; }
.${N}afb:has(.${N}pers) { background: var(--surface-container); }
.${N}tekst { flex: 1; min-width: 0; display: grid; gap: 4px; align-content: start; }
.${N}tekst > p, .${N}tekst > ul, .${N}tekst > div { margin: 0; }
.${N}kopregel { font-size: 1rem; font-weight: 600; line-height: 1.35; overflow-wrap: anywhere; }
.${N}naam { font-size: .85rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.${N}beo { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 4px; font-size: .85rem; }
.${N}beo-geen { color: var(--on-surface-variant); }
.${N}ster { flex: none; width: 14px; height: 14px; fill: var(--primary); stroke: none; }
.${N}cijfer { font-weight: 600; font-variant-numeric: tabular-nums; }
.${N}beo-n { color: var(--on-surface-variant); }
.${N}kortingblok { display: grid; gap: 4px; justify-items: start; }
.${N}korting { white-space: normal; max-width: 100%; line-height: 1.35; }
.${N}ic { flex: none; width: 14px; height: 14px; }
.${N}zonder { margin: 0; font-size: .85rem; line-height: 1.5; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.${N}bedrag { white-space: nowrap; font-variant-numeric: tabular-nums; }
.${N}nw { white-space: normal; }
.${N}datum { white-space: nowrap; }
.${N}chips { display: flex; flex-wrap: wrap; gap: 4px; padding: 0; list-style: none; }
.${N}chips li { padding: 2px 8px; border-radius: 6px; background: var(--surface-container); font-size: .8rem; line-height: 1.4; overflow-wrap: anywhere; }
.${N}aanbod { display: grid; gap: 8px; min-width: 0; padding-top: 12px; border-top: 1px solid var(--outline-variant); }
.${N}aanbod > p, .${N}aanbod > div { margin: 0; }
.${N}kaart > .${N}aanbod:first-child { padding-top: 0; border-top: 0; }
.${N}akop { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.${N}akop h4 { flex: 1; min-width: 0; margin: 0; font-size: 1.05rem; overflow-wrap: anywhere; }
.${N}beroep { font-size: .92rem; }
.${N}dim { margin: 0; font-size: .85rem; line-height: 1.5; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.${N}opgave { display: grid; gap: 4px; }
.${N}opgave-t { margin: 0; font-size: 1rem; font-weight: 600; }
.${N}klein { font-size: .85rem; font-weight: 400; color: var(--on-surface-variant); }
.${N}niet { margin: 0; font-size: .85rem; color: var(--on-surface-variant); }
.${N}hulp { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 44px; width: 100%; box-sizing: border-box; text-decoration: none; }
@media (min-width: 560px) { .${N}hulp { width: auto; justify-self: start; } }
.${N}kaart a:focus-visible, .${N}kaart button:focus-visible, .${N}kaart input:focus-visible + span, .${X}seg button:focus-visible, .${X}vorm button:focus-visible, .${X}lade button:focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; border-radius: 4px; }
.${N}sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.${N}lijst { display: grid; gap: 12px; margin: 0; padding: 0; list-style: none; }
.${N}lijst > li { min-width: 0; }
@container (min-width: 720px) { .${N}lijst-2 { grid-template-columns: 1fr 1fr; } }
.${N}twee { display: grid; gap: 12px; }
@container (min-width: 720px) { .${N}twee { grid-template-columns: 1fr 1fr; align-items: start; } .${N}twee > .${N}kaart { height: 100%; } }
.${N}pitch { margin: 0; font-size: .92rem; line-height: 1.5; overflow-wrap: anywhere; }
.${N}rij { display: grid; gap: 12px; }
@container (min-width: 720px) { .${N}rij { grid-template-columns: 1fr 1fr; align-items: start; } }

/* variant 1: optillen als geheel klikbaar (familie optillen; kandidaat-standaard) */
.${X}lift { isolation: isolate; cursor: pointer; transition: transform .18s cubic-bezier(.2,.8,.2,1), border-color .18s; }
.${X}lift::before { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit; box-shadow: 0 1px 2px rgba(15,42,92,.10), 0 8px 18px rgba(15,42,92,.14); opacity: 0; transition: opacity .18s; pointer-events: none; }
.${X}link { color: inherit; text-decoration: none; }
.${X}link::after { content: ""; position: absolute; inset: 0; border-radius: inherit; }
.${X}lift:hover, .${X}lift:focus-within, .${X}lift:active { transform: translateY(-3px); border-color: var(--outline); }
.${X}lift:hover::before, .${X}lift:focus-within::before, .${X}lift:active::before { opacity: 1; }
.${X}lift:active { transform: translateY(-1px); transition-duration: .1s; }
.${X}lift:hover .${X}link { text-decoration: underline; }
.${X}lift:has(.${X}link:focus-visible) { outline: 2px solid var(--primary); outline-offset: 2px; }
.${X}link:focus-visible { outline: none; }

/* variant 2: de duur kiezen laat de prijs oplichten (familie getal) */
.${X}duur { display: grid; gap: 8px; margin: 0; padding: 0; border: 0; min-width: 0; }
.${X}duur legend { padding: 0; margin-bottom: 4px; font-size: .85rem; font-weight: 600; }
.${X}opties { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; max-width: 360px; }
.${X}opties label { position: relative; display: flex; min-width: 0; }
.${X}opties input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.${X}opties span { display: inline-flex; width: 100%; align-items: center; justify-content: center; box-sizing: border-box; min-width: 44px; min-height: 44px; padding: 0 10px; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-lowest); font-weight: 600; transition: background-color .15s, border-color .15s, color .15s; }
.${X}opties input:checked + span { background: var(--info-vlak); border-color: var(--info-rand); color: var(--info-tekst); }
.${X}uitkomst { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 8px; margin: 0; padding: 8px 12px; border-radius: 8px; background: var(--surface-low); font-size: 1rem; }
.${X}uitkomst del { color: var(--on-surface-variant); font-size: .85rem; }
.${X}uitkomst strong { font-variant-numeric: tabular-nums; }
.${X}licht { animation: ${X}op .8s cubic-bezier(.2,.8,.2,1); }
@keyframes ${X}op { 0% { background: color-mix(in srgb, var(--primary) 22%, var(--surface-low)); } 100% { background: var(--surface-low); } }

/* variant 3: doorstrepen tekenen zich eenmalig (familie inhoud verschijnt) */
.${X}streep del { text-decoration: none; position: relative; }
.${X}streep del::after { content: ""; position: absolute; left: 0; right: 0; top: 52%; height: 1px; background: currentColor; transform-origin: left; animation: ${X}teken .3s cubic-bezier(.2,.8,.2,1) both; }
.${X}streep del:nth-of-type(2)::after { animation-delay: .12s; }
.${X}streep del:nth-of-type(3)::after { animation-delay: .24s; }
@keyframes ${X}teken { from { transform: scaleX(0); } to { transform: scaleX(1); } }

/* variant 4: meer diensten klappen uit (familie uitklappen) */
.${X}dmeer { justify-self: start; display: inline-flex; align-items: center; gap: 4px; min-height: 44px; padding: 0 8px; border: 0; border-radius: 6px; background: transparent; color: var(--primary); font: inherit; font-size: .85rem; font-weight: 600; cursor: pointer; }
.${X}dmeer:hover { background: var(--surface-low); }
.${X}chev { width: 16px; height: 16px; transition: transform .25s cubic-bezier(.2,.8,.2,1); }
.${X}dmeer[aria-expanded="true"] .${X}chev { transform: rotate(180deg); }
.${X}rest { display: grid; grid-template-rows: 0fr; opacity: 0; visibility: hidden; transition: grid-template-rows .25s cubic-bezier(.2,.8,.2,1), opacity .25s, visibility 0s linear .25s; }
.${X}rest > div { min-height: 0; overflow: hidden; }
.${X}dmeer[aria-expanded="true"] + .${X}rest { grid-template-rows: 1fr; opacity: 1; visibility: visible; transition-delay: 0s; }

/* variant 5: beschikbaarheid wisselt op dezelfde plek (familie toestand) */
.${X}slot { display: grid; margin: 0; }
.${X}stand { grid-area: 1 / 1; display: grid; gap: 8px; align-content: start; justify-items: start; min-width: 0; transition: opacity .2s, transform .2s cubic-bezier(.2,.8,.2,1), visibility 0s; }
.${X}stand > p { margin: 0; }
.${X}slot[data-stand="beschikbaar"] > :not([data-s="beschikbaar"]), .${X}slot[data-stand="bezet"] > :not([data-s="bezet"]), .${X}slot[data-stand="afwezig"] > :not([data-s="afwezig"]) { opacity: 0; visibility: hidden; transform: translateY(4px); transition: opacity .2s, transform .2s, visibility 0s linear .2s; }
.${X}wissel { justify-self: start; min-height: 44px; padding: 0 8px; border: 0; border-radius: 6px; background: transparent; color: var(--primary); font: inherit; font-size: .85rem; font-weight: 600; cursor: pointer; }
.${X}wissel:hover { background: var(--surface-low); }

/* variant 6: de prijsopgave schuift uit de kaart (familie overlay) */
.${X}lade { position: relative; display: grid; }
.${X}lade > * { grid-area: 1 / 1; min-width: 0; }
.${X}lade > .${N}kaart { transition: opacity .25s; }
.${X}lade[data-open="true"] > .${N}kaart { opacity: .35; }
.${X}open { justify-self: start; min-height: 44px; padding: 0 14px; font: inherit; }
.${X}blad { position: relative; align-self: end; z-index: 2; display: flex; flex-direction: column; gap: 8px; box-sizing: border-box; padding: 16px; overflow: auto; border: 1px solid var(--outline); border-radius: 10px; background: var(--surface-lowest); box-shadow: 0 -4px 18px rgba(15,42,92,.16); opacity: 0; visibility: hidden; transform: translateY(16px); transform-origin: bottom center; transition: opacity .25s, transform .25s cubic-bezier(.2,.8,.2,1), visibility 0s linear .25s; }
.${X}lade[data-open="true"] .${X}blad { opacity: 1; visibility: visible; transform: none; transition-delay: 0s; }
.${X}blad h4 { margin: 0; font-size: 1.05rem; }
.${X}blad .${N}hulp { margin-top: 4px; }
.${X}sluit { align-self: flex-end; display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0 12px; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-weight: 600; cursor: pointer; }

/* variant 7: compact en volledig wisselen met een glijdende markering (familie actieve plek) */
.${X}seg { position: relative; justify-self: start; display: inline-grid; grid-template-columns: 1fr 1fr; padding: 3px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); max-width: 100%; }
.${X}seg::before { content: ""; position: absolute; top: 3px; bottom: 3px; left: 3px; width: calc(50% - 3px); border-radius: 6px; background: var(--surface-lowest); box-shadow: 0 0 0 1px var(--outline-variant); transition: transform .25s cubic-bezier(.2,.8,.2,1); }
.${X}seg[data-stand="volledig"]::before { transform: translateX(100%); }
.${X}seg button { position: relative; min-height: 44px; min-width: 96px; padding: 0 16px; border: 0; background: transparent; color: var(--on-surface-variant); font: inherit; font-weight: 600; cursor: pointer; }
.${X}seg button[aria-pressed="true"] { color: var(--primary); }
.${X}vorm { display: grid; gap: 12px; }
.${X}vouw { display: grid; grid-template-rows: 0fr; opacity: 0; visibility: hidden; transition: grid-template-rows .25s cubic-bezier(.2,.8,.2,1), opacity .25s, visibility 0s linear .25s; }
.${X}vouw > div { min-height: 0; overflow: hidden; display: grid; gap: 12px; }
.${X}vorm[data-stand="volledig"] .${X}vouw { grid-template-rows: 1fr; opacity: 1; visibility: visible; transition-delay: 0s; }
.${X}vouw-na { margin-top: -12px; transition: grid-template-rows .25s cubic-bezier(.2,.8,.2,1), opacity .25s, margin-top .25s, visibility 0s linear .25s; }
.${X}vorm[data-stand="volledig"] .${X}vouw-na { margin-top: 0; }
.${X}vorm .${N}afb { transition: width .25s cubic-bezier(.2,.8,.2,1), height .25s cubic-bezier(.2,.8,.2,1); }
.${X}vorm[data-stand="volledig"] .${N}afb { width: 64px; height: 64px; }

/* variant 8: eenmalige lichtrand rond de korting (familie sfeer, decoratief) */
@property --${X}hoek { syntax: "<angle>"; inherits: false; initial-value: 0deg; }
.${X}rand { position: relative; padding: 8px 12px; border-radius: 8px; border: 1px solid color-mix(in srgb, var(--succes-rand) 55%, var(--outline-variant)); background: var(--surface-lowest); }
.${X}rand::before { content: ""; position: absolute; inset: -1px; border-radius: inherit; padding: 1px; background: conic-gradient(from var(--${X}hoek), transparent 0deg, transparent 240deg, color-mix(in srgb, var(--primary) 30%, transparent) 290deg, var(--primary) 340deg, transparent 360deg); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0); pointer-events: none; opacity: 0; animation: ${X}rond .6s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}rond { 0% { --${X}hoek: 0deg; opacity: 0; } 15% { opacity: 1; } 85% { opacity: 1; } 100% { --${X}hoek: 360deg; opacity: 0; } }

@media (prefers-reduced-motion: reduce) {
  .${X}lift, .${X}lift::before, .${X}chev, .${X}rest, .${X}stand, .${X}blad, .${X}seg::before, .${X}vouw, .${X}vorm .${N}afb, .${X}lade > .${N}kaart { transition: none !important; }
  .${X}licht, .${X}streep del::after, .${X}rand::before { animation: none !important; }
}
`;

export const js = `(() => {
  const fig = (el) => el.closest(".im-state, .state") || document;
  const prijzen = { "15": ["€\\u00a031,25", "€\\u00a026,56"], "30": ["€\\u00a062,50", "€\\u00a053,13"], "60": ["€\\u00a0125,00", "€\\u00a0106,25"] };
  // variant 2: duur kiezen
  document.addEventListener("change", (e) => {
    const r = e.target.closest && e.target.closest("[data-ek-duur]");
    if (!r || !r.checked) return;
    const u = fig(r).querySelector("[data-ek-uit]");
    if (!u) return;
    const p = prijzen[r.value];
    u.querySelector("[data-ek-m]").textContent = r.value + " minuten";
    u.querySelector("del").textContent = p[0];
    u.querySelector("strong").textContent = p[1];
    u.classList.remove("${X}licht");
    void u.offsetWidth;
    u.classList.add("${X}licht");
  });
  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest("button");
    if (!t) return;
    // variant 4: diensten uitklappen
    if (t.hasAttribute("data-ek-meer")) {
      const open = t.getAttribute("aria-expanded") !== "true";
      t.setAttribute("aria-expanded", String(open));
      t.querySelector("[data-ek-tekst]").textContent = open ? "Minder diensten" : "+ 4 diensten";
    }
    // variant 5: beschikbaarheid wisselen
    if (t.hasAttribute("data-ek-wissel")) {
      const slot = fig(t).querySelector("[data-ek-slot]");
      const rij = ["beschikbaar", "bezet", "afwezig"];
      const nu = rij[(rij.indexOf(slot.dataset.stand) + 1) % 3];
      slot.dataset.stand = nu;
      const volgende = rij[(rij.indexOf(nu) + 1) % 3];
      t.textContent = "Ververs: wordt " + (volgende === "beschikbaar" ? "beschikbaar" : volgende);
    }
    // variant 6: prijsopgave openen en sluiten
    if (t.hasAttribute("data-ek-open") || t.hasAttribute("data-ek-sluit")) {
      const lade = t.closest("[data-ek-lade]");
      if (!lade) return;
      const open = t.hasAttribute("data-ek-open");
      lade.dataset.open = String(open);
      const kaart = lade.querySelector(".${N}kaart");
      const blad = lade.querySelector("[data-ek-blad]");
      const opener = lade.querySelector("[data-ek-open]");
      opener.setAttribute("aria-expanded", String(open));
      if (open) { kaart.setAttribute("inert", ""); blad.querySelector("[data-ek-sluit]").focus(); }
      else { kaart.removeAttribute("inert"); opener.focus(); }
    }
    // variant 7: compact of volledig
    if (t.hasAttribute("data-ek-vorm")) {
      const wortel = t.closest("[data-ek-wortel]");
      const stand = t.dataset.ekVorm;
      wortel.dataset.stand = stand;
      wortel.querySelectorAll("[data-ek-vorm]").forEach((b) => b.setAttribute("aria-pressed", String(b === t)));
      const seg = wortel.querySelector("[data-ek-seg]");
      if (seg) seg.dataset.stand = stand;
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const lade = e.target.closest && e.target.closest("[data-ek-lade][data-open='true']");
    if (lade) lade.querySelector("[data-ek-sluit]").click();
  });
  // opnieuw afspelen: de lade en de stand terug naar rust
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll && e.target.querySelectorAll("[data-ek-lade][data-open='true'] [data-ek-sluit]").forEach((b) => b.click());
  });
})();`;

// ---------- toestanden ----------
const s1 = staat(
  "Compact in een lijst",
  `<div class="${N}smal"><article class="${N}kaart ${N}gids" aria-label="Voorbeeldvermelding in de gids"><div><p class="${N}gidsnaam">Van Dijk Administratie</p><p class="${N}dim">Utrecht · Boekhouding</p></div><ul class="${N}gidslijst" aria-label="Experts">${["sanne", "mirjam", "omar"].map((k, i) => `<li>${kop(k, { geenAfb: k === "omar" })}</li>`).join("")}</ul></article></div>`,
  "Zo staat de expert in de gidsvermelding (`ExpertProfielKop` met `compact`): een lijst met hoogstens *drie* koppen onder elkaar, gescheiden door een lijn, zonder eigen kaartrand en zonder link. Elke kop heeft links een afbeelding van 48 px, daarnaast de kopregel, de naam, de beoordeling en hoogstens *drie* diensten, ook als er meer zijn. De chips wikkelen; op 320 px blijft de tekst naast de afbeelding staan."
);
const s2 = staat(
  "Volledig met prijsopgave",
  `<div class="${N}vol ${N}wrap"><div class="${N}twee"><article class="${N}kaart" aria-label="Sanne de Vries">${kop("sanne", { compact: false })}<p class="${N}pitch">${EX.sanne.pitch}</p></article><article class="${N}kaart" aria-label="Aanbod van Sanne de Vries">${aanbod("sanne")}</article></div></div>`,
  "Het profiel toont de kop met afbeelding van 64 px en alle diensten (tot tien), de eigen tekst en daaronder het aanbod (`Aanbodkaart` met `Prijsopgave`): prijs per 60 minuten *inclusief btw*, de prijs exclusief btw met de afrekenwijze, de voorbeelden voor 15, 30 en 60 minuten, de gratis kennismaking en de knop *Hulp vragen*. De bedragen komen van de server en worden alleen opgemaakt."
);
const s3 = staat(
  "Met korting en doorgestreepte prijzen",
  `<div class="${N}smal">${kaart("sanne", { korting: true })}</div>`,
  "Bij een korting staat een groen label met het percentage en de einddatum (`kortingTekst`), en daaronder *Zonder korting:* met de oorspronkelijke voorbeeldprijzen doorgestreept (`<del>`). Het euroteken blijft bij het bedrag. Zonder einddatum staat er alleen het percentage. De getoonde prijzen komen van de server; de app rekent de korting niet zelf uit."
);
const s4 = staat(
  "Geen beoordelingen en geen afbeelding",
  `<div class="${N}smal">${kaart("omar", { geenAfb: true, geenRating: true })}</div>`,
  "Zonder beoordelingen staat *Nog geen beoordelingen* in plaats van de sterren. Zonder afbeelding, of als het ophalen met het token mislukt, staat er een neutraal persoonspictogram in dezelfde maat (de afbeelding is decoratief en heeft geen eigen tekst). De kaart verspringt niet."
);
const s5 = staat(
  "Nu beschikbaar tegenover niet beschikbaar",
  `<div class="${N}vol ${N}wrap"><div class="${N}twee"><article class="${N}kaart" aria-label="Aanbod van Sanne de Vries">${aanbod("sanne", "beschikbaar")}</article><article class="${N}kaart" aria-label="Aanbod van Mirjam Bakker">${aanbod("mirjam", "bezet")}</article></div></div>`,
  "Een beschikbare expert heeft een groen label *Nu beschikbaar* en de knop *Hulp vragen*. Is de expert bezet (oranje) of afwezig (grijs), dan vervalt de knop en staat er *Nu niet beschikbaar voor Experthulp*. De status staat altijd in tekst, nooit alleen in kleur."
);

export const sectie = {
  titel: "Expertkaart (aanbod van een expert)",
  kandidaat: false,
  bronbestand: "apps/web/src/gemeenschap/experthulp/GidsPage.tsx",
  exports: ["ExpertProfielKop", "Aanbodkaart", "Prijsopgave"],
  doel: "Het aanbod van één expert van Experthulp: afbeelding of logo, kopregel, naam, beoordelingsregel, een korting als label met de oorspronkelijke prijzen doorgestreept en de diensten als chips; compact in de gidslijst (afbeelding 48 px, hoogstens drie diensten) en volledig in het profiel (64 px, tot tien diensten, met `Aanbodkaart` en `Prijsopgave`). De kaart is al een component in de app, maar nog niet in `packages/ui`: `ExpertProfielKop` staat in `apps/web/src/gemeenschap/experthulp/GidsPage.tsx` en wordt daar twee keer gebruikt (lijst en profiel); `Aanbodkaart` en `Prijsopgave` staan in `apps/web/src/gemeenschap/experthulp/Aanbod.tsx` en worden gebruikt in `GidsPage.tsx`, `apps/web/src/gemeenschap/organisatie/AanbodStap.tsx` (`Aanbodkaart`) en `apps/web/src/gemeenschap/experthulp/HulpVragenPage.tsx` (`Prijsopgave`); `AanbodAfbeelding` en `BeoordelingRegel` staan in `experthulp/Gedeeld2.tsx`. Bedragen komen van de server en worden alleen opgemaakt (`euro` in `experthulp/geld.ts`, hele centen). De kaart is niet de avatar (alleen de afbeelding), niet de gidsvermelding (de praktijk met meerdere experts) en niet de algemene kaart.",
  props: [
    ["aanbod", "ExpertAanbod", "Het gegeven waaruit de kaart wordt gebouwd: `expert` (naam), `headline`, `pitch`, `services`, `image_url`, `rating`, `discount_percent`, `discount_until`, `examples_incl_cents`, `examples_before_discount_incl_cents`, `availability` en de prijsvelden. Alle bedragen zijn hele centen van de server."],
    ["compact", "boolean (standaard false)", "Alleen bij `ExpertProfielKop`: compact toont een afbeelding van 48 px en hoogstens drie diensten, anders 64 px en tot tien."],
    ["metKnop", "boolean (standaard true)", "Alleen bij `Aanbodkaart`: toont de knop *Hulp vragen* (beschikbaar) of de tekst *Nu niet beschikbaar voor Experthulp*. In de aanbodstap van een organisatie staat hij uit."],
    ["pad en naam (afbeelding)", "string | null, string | null", "`AanbodAfbeelding`: het afbeeldingspad wordt met het token opgehaald en getoond als object-URL; zonder pad of bij een fout een neutraal pictogram. `grootte` is 56 px, in de kop 48 of 64."],
    ["beoordeling", "Beoordelingssamenvatting | null", "`BeoordelingRegel`: *4,7 (23 beoordelingen)*, *(1 beoordeling)* bij één, of *Nog geen beoordelingen* zonder beoordelingen."],
    ["korting (afgeleid)", "string | null", "`kortingTekst(aanbod)`: *15\u00a0% korting tot 31-12-2026* of alleen het percentage; `null` zonder korting. Alleen dan staan de doorgestreepte prijzen voor 15, 30 en 60 minuten onder *Zonder korting:*."],
  ],
  staten: [s1, s2, s3, s4, s5],
  verbeterpunten: [
    "Voorstel: `ExpertProfielKop`, `Aanbodkaart` en `Prijsopgave` samen met `AanbodAfbeelding` en `BeoordelingRegel` verhuizen naar `packages/ui` als één kaart met een prop voor compact of volledig, zodat de gids, het profiel en de aanbodstap dezelfde opbouw en maten delen.",
    "Voorstel: de compacte kaart als geheel klikbaar maken met één echte link (uitgerekt met `::after`) en een zachte optilling, zodat de lijst op een telefoon een groot raakvlak heeft en toetsenbord en schermlezer één duidelijke link per kaart krijgen.",
    "Voorstel: de bedragen in één opmaakfunctie met vaste tekst voor *incl. btw* houden en de doorgestreepte prijzen met `<del>` en een leesbare tekst als *Zonder korting* laten staan, zodat een schermlezer de korting niet alleen uit doorstreping hoeft af te leiden.",
  ],
};

// ---------- varianten ----------
const v1 = variant(
  "Optillen als geheel klikbaar",
  `<div class="${N}smal">${kaart("sanne", {
    klasse: `${X}lift`,
    kopHtml: `<a class="${X}link" href="#/gemeenschap/gids/van-dijk-administratie">${EX.sanne.kop}</a>`,
  })}</div>`,
  "De kopregel is de enige link en is over de hele kaart uitgerekt; daarom tilt de kaart één stap op: 3 px omhoog met een tweelaagse schaduw die alleen in `opacity` verschijnt (180 ms). Het werkt ook met het toetsenbord (`:focus-within` met zichtbare focusrand) en met een tik (1 px). In rust ligt de kaart stil. Niets volgt de aanwijzer. Voorstel, nu niet in het product: de compacte kop heeft daar geen link. Familie *optillen*: de kandidaat-standaard."
);
const v2 = variant(
  "Duur kiezen toont de prijs",
  `<div class="${N}smal">${kaart("sanne", {
    korting: true,
    extra: `<fieldset class="${X}duur"><legend>Duur kiezen</legend><div class="${X}opties">${["15", "30", "60"]
      .map((m) => `<label><input type="radio" name="im-x-expertkaart-v2-duur" value="${m}" data-ek-duur${m === "30" ? " checked" : ""}><span>${m} min</span></label>`)
      .join("")}</div><p class="${X}uitkomst" role="status" data-ek-uit><span data-ek-m>30 minuten</span> <del>€ 62,50</del> <strong>€ 53,13</strong> <span class="${N}klein">(incl. btw)</span></p></fieldset>`,
  })}</div>`,
  "Kies 15, 30 of 60 minuten en het voorbeeldbedrag eronder licht 800 ms zacht op en wordt in een `role=\"status\"` voorgelezen. Het bedrag rolt niet en wordt niet berekend: het staat vast per keuze, zoals de server het meegeeft. De keuzerondjes zijn gewone radioknoppen in een `fieldset` met `legend` en hebben een raakvlak van 44 px. Voorstel, nu niet in het product: duur kiezen bestaat daar niet. Familie *getal* (bedrag licht op)."
);
const v3 = variant(
  "Doorstrepen tekenen zich",
  `<div class="${N}smal">${kaart("sanne", { korting: true, klasse: `${X}streep` })}</div>`,
  "Bij het eerste tonen van de korting worden de drie oorspronkelijke prijzen na elkaar doorgestreept: elke streep tekent zich in 300 ms van links naar rechts, met 120 ms tussen de prijzen (samen minder dan 600 ms). Het speelt één keer en niet bij bladeren; de eindtoestand is gelijk aan de toestand *Met korting*. Zonder bewegingsruimte staan de strepen er meteen. Gebruik *Opnieuw afspelen* om het te zien. Familie *inhoud verschijnt*."
);
const v4 = variant(
  "Meer diensten klappen uit",
  `<div class="${N}smal">${kaart("sanne", {
    diensten: `${chips(EX.sanne.diensten.slice(0, 3))}<button type="button" class="${X}dmeer" data-ek-meer aria-expanded="false" aria-controls="im-x-expertkaart-v4-rest"><span data-ek-tekst>+ 4 diensten</span>${IC.chevron}</button><div class="${X}rest" id="im-x-expertkaart-v4-rest"><div>${chips(EX.sanne.diensten.slice(3))}</div></div>`,
  })}</div>`,
  "De compacte kaart toont drie diensten, zoals de lijst nu doet; een knop *+ 4 diensten* klapt de rest in 250 ms uit (hoogte en doorzichtigheid samen, de pijl draait) zonder de lijst te verlaten. Dicht is de rest ook voor het toetsenbord verborgen (`visibility`). De knop heeft `aria-expanded` en `aria-controls`. Voorstel, nu niet in het product. Familie *uitklappen*."
);
const stand = (st, e) =>
  `<div class="${X}stand" data-s="${st}">${statusBadge(st)}${st === "beschikbaar" ? knop(e.naam) : nietBoekbaar}</div>`;
const v5 = variant(
  "Beschikbaarheid wisselt op dezelfde plek",
  `<div class="${N}smal">${kaart("mirjam", {
    extra: `<div class="${X}slot" role="status" data-ek-slot data-stand="beschikbaar">${["beschikbaar", "bezet", "afwezig"].map((s) => stand(s, EX.mirjam)).join("")}</div><button type="button" class="${X}wissel" data-ek-wissel>Ververs: wordt bezet</button>`,
  })}</div>`,
  "Wordt een expert bezet of weer beschikbaar, dan vloeit het label met de knop of de tekst op zijn plek over (200 ms, alleen `opacity` en `transform`) en leest een schermlezer de nieuwe stand voor; de kaart verspringt niet omdat de standen op elkaar liggen. De knop *Ververs* is alleen een demo van een nieuwe stand. Voorstel, nu niet in het product. Familie *toestand*."
);
const v6 = variant(
  "Prijsopgave schuift uit de kaart",
  `<div class="${X}lade ${N}smal" data-ek-lade data-open="false">${kaart("sanne", {
    extra: `<button type="button" class="btn btn-secondary ${X}open" data-ek-open aria-expanded="false" aria-controls="im-x-expertkaart-v6-blad">Prijzen bekijken</button>`,
  })}<div class="${X}blad" id="im-x-expertkaart-v6-blad" role="region" aria-label="Prijsopgave van Sanne de Vries" data-ek-blad><button type="button" class="${X}sluit" data-ek-sluit>${IC.sluit}Sluiten</button><h4>Prijsopgave</h4>${opgave()}${knop("Sanne de Vries")}</div></div>`,
  "Op een telefoon past de volledige prijsopgave niet naast de kop. De knop *Prijzen bekijken* schuift hem als blad over de onderkant van de kaart, even hoog als zijn inhoud (250 ms, vervagen en 16 px omhoog); de kaart erachter is dan gedimd en niet bedienbaar, de focus gaat naar *Sluiten* en *Esc* sluit en zet de focus terug. Het blad scrolt zelf als het te hoog is. Voorstel, nu niet in het product. Familie *overlay*."
);
const v7 = variant(
  "Compact en volledig wisselen",
  `<div class="${N}smal ${X}vorm" data-ek-wortel data-stand="compact"><div class="${X}seg" data-ek-seg data-stand="compact" role="group" aria-label="Weergave"><button type="button" data-ek-vorm="compact" aria-pressed="true">Compact</button><button type="button" data-ek-vorm="volledig" aria-pressed="false">Volledig</button></div>${kaart("sanne", {
    extra: `<div class="${X}vouw"><div>${chips(EX.sanne.diensten.slice(3))}</div></div>`,
    na: `<div class="${X}vouw ${X}vouw-na"><div><p class="${N}pitch">${EX.sanne.pitch}</p></div></div>`,
  })}</div>`,
  "Eén kaart in twee maten, met een schakelaar waarvan de markering naar de gekozen stand glijdt (250 ms, alleen `transform`): *Volledig* laat de afbeelding groeien van 48 naar 64 px en klapt de eigen tekst en de overige diensten open. Zo ziet een ontwerper de compacte en de volledige vorm naast elkaar; in het product is dat nu twee plekken. Familie *actieve plek*."
);
const v8 = variant(
  "Eenmalige lichtrand rond de korting",
  `<div class="${N}smal">${kaart("sanne", {
    kopHtml: EX.sanne.kop,
    korting: false,
    extra: `<div class="${X}rand ${N}kortingblok">${kortingBadge()}${doorgestreept()}</div>`,
  })}</div>`,
  "Bij het eerste tonen loopt één lichtstreep in 600 ms eenmaal langs het kader om de korting en dooft dan; daarna staat alles stil. Het kader blijft met een zachte groene rand zichtbaar. Puur decoratief; gebruik het hoogstens op één kaart per scherm en alleen waar het niveau *Rijk* geldt (`docs/IMMERSIEF-BEELDTAAL.md`). Het suggereert geen aanbevolen expert: de volgorde blijft die van de server. Familie *sfeer*."
);

export const varianten = [v1, v2, v3, v4, v5, v6, v7, v8];
