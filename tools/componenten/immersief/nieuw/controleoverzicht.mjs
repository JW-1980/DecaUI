// Kandidaat-component Controleoverzicht vóór verzenden. Ontwerp, geen implementatie in packages/ui (§2.1).
// Toont precies wat wordt verzonden, de uitkomst van de controles en de menselijke bevestiging (I7, I8, I9).
// De demo verzendt niets; alle gegevens en bedragen zijn verzonnen.
import { variant, staat } from "../runtime.mjs";

const N = "nw-controleoverzicht";
const X = "im-x-controleoverzicht";

const ic = {
  ok: `<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><circle cx="10" cy="10" r="8.5" fill="currentColor" opacity=".14"/><path d="M6 10.4l2.7 2.7L14.2 7.4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  let: `<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><path d="M10 2.5l8 14.5H2z" fill="currentColor" opacity=".14" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M10 8v4M10 14.6v.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  blok: `<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><path d="M7 2h6l5 5v6l-5 5H7l-5-5V7z" fill="currentColor" opacity=".14" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M7.5 7.5l5 5M12.5 7.5l-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  slot: `<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" focusable="false"><rect x="4" y="9" width="12" height="8" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M7 9V6.5a3 3 0 0 1 6 0V9" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>`,
};
const uitkomstTekst = { ok: "In orde", let: "Waarschuwing", blok: "Blokkeert" };

const bedr = (v) => `<span class="${N}-bedrag">€&nbsp;${v}</span>`;
const blok = (id, titel, rijen, wijzig = true) =>
  `<section class="${N}-blok" data-co-blokje aria-labelledby="${id}"><div class="${N}-blokkop"><h5 id="${id}">${titel}</h5>${
    wijzig ? `<button type="button" class="btn btn-text ${N}-wijzig" data-co-wijzig="${titel}">Wijzigen<span class="sr-only">: ${titel}</span></button>` : ""
  }</div><dl>${rijen.map(([t, w, m]) => `<div class="${N}-rij${m ? " " + m : ""}"><dt>${t}</dt><dd>${w}</dd></div>`).join("")}</dl></section>`;
const controle = (u, code, naam, uitleg = "") =>
  `<li class="${N}-c is-${u}"><span class="${N}-ci">${ic[u]}</span><span class="${N}-ct"><span><span class="${N}-code">${code}</span> ${naam} <span class="${N}-cu">${uitkomstTekst[u]}</span></span>${uitleg ? `<small>${uitleg}</small>` : ""}</span></li>`;

// Rubriekbedragen in hele euro (P16, data/belasting/btw-controlepunten.csv); totaal is 5a min 5b (P20).
// Met centen = true staat 5b bewust niet afgerond (toestand met de waarschuwing P16).
const aangifte = (id, wijzig = true, centen = false) =>
  blok(id + "-b1", "Aangifte", [
    ["Soort", "Aangifte omzetbelasting"],
    ["Tijdvak", "3e kwartaal 2026"],
    ["Omzetbelastingnummer", `<span class="${N}-mono">123456782B01</span>`],
  ], wijzig) +
  blok(id + "-b2", "Bedragen", [
    ["1a Hoog tarief, omzet", bedr("18.400"), `${N}-b`],
    ["1a Hoog tarief, btw", bedr("3.864"), `${N}-b`],
    ["5a Verschuldigde btw", bedr("3.864"), `${N}-b`],
    ["5b Voorbelasting", bedr(centen ? "1.212,40" : "1.212"), `${N}-b`],
    ["Totaal: 5a min 5b", bedr(centen ? "2.651,60" : "2.652"), `${N}-b ${N}-totaal`],
  ], wijzig);

const okLijst = [
  controle("ok", "P06", "Rubriek 3b gelijk aan ICP-totaal"),
  controle("ok", "P20", "Totaal klopt"),
];

/** Het hele overzicht. o.staat: open | let | blok | bezig | klaar. */
const overzicht = (o) => {
  const id = o.id;
  const blokkeert = o.staat === "blok", bezig = o.staat === "bezig", klaar = o.staat === "klaar";
  const badge = blokkeert ? ["kritiek", "Geblokkeerd"] : bezig ? ["info", "Bezig"] : klaar ? ["succes", "Verzonden"] : ["neutraal", "Concept"];
  const telling = o.telling ?? (blokkeert ? "20 van 21 in orde, 1 blokkeert" : o.staat === "let" ? "20 van 21 in orde, 1 waarschuwing" : "21 van 21 in orde");
  const controles = o.controles ?? okLijst;
  const knopTekst = o.knop ?? "Indienen bij de Belastingdienst";
  const hulp = blokkeert
    ? "Indienen kan niet: 1 blokkerende controle staat open. Herstel die eerst."
    : bezig
      ? "Bezig met verzenden. Sluit de app niet af."
      : "Er wordt niets verzonden zonder uw bevestiging.";
  const knopInhoud = bezig
    ? `<span class="${N}-spin" aria-hidden="true"></span>Bezig met verzenden…`
    : blokkeert || o.staat !== "aan" ? `${ic.slot}<span>${knopTekst}</span>` : `<span>${knopTekst}</span>`;
  const voet = klaar
    ? ""
    : `<div class="${N}-voet" data-co-form>${o.voorVoet ?? ""}<label class="${N}-bevestig${blokkeert ? " is-uit" : ""}"><input type="checkbox" data-co-bevestig${bezig || o.staat === "aan" ? " checked" : ""}${blokkeert || bezig ? " disabled" : ""} aria-describedby="${id}-h"><span>${o.bevestig ?? "Ik heb dit overzicht gecontroleerd en wil de aangifte nu indienen"}</span></label><button type="button" class="btn btn-primary ${N}-knop${o.knopKlasse ? " " + o.knopKlasse : ""}" data-co-knop${o.staat === "aan" ? "" : " disabled"}${bezig ? ' aria-busy="true"' : ""} aria-describedby="${id}-h">${knopInhoud}</button><p class="${N}-hulp" id="${id}-h">${hulp}</p>${o.naVoet ?? ""}</div>`;
  const resultaat = `<div class="${N}-klaar" data-co-klaar${klaar ? "" : " hidden"}><div class="alert alert-succes" role="${klaar ? "status" : "group"}" aria-labelledby="${id}-k"><strong id="${id}-k" tabindex="-1">Verzonden op 28 oktober 2026 om 14:32</strong><dl class="${N}-kenmerk"><div><dt>Berichtkenmerk</dt><dd><span class="${N}-mono">BD-2026-K3-7F21C9</span></dd></div><div><dt>Status</dt><dd>Ontvangen</dd></div></dl></div>${klaar ? "" : `<button type="button" class="btn btn-secondary" data-co-terug>Voorbeeld herstellen</button>`}</div>`;
  return `<section class="${N}${o.klasse ? " " + o.klasse : ""}" data-co${blokkeert ? " data-co-blok" : ""} aria-labelledby="${id}-t"${bezig ? ' aria-busy="true"' : ""}>
<header class="${N}-kop"><h4 id="${id}-t">${o.titel ?? "Btw-aangifte 3e kwartaal 2026"}</h4><span class="badge badge-${badge[0]}" data-co-badge>${badge[1]}</span></header>
<p class="${N}-uitleg">${o.uitleg ?? (klaar ? "Dit is precies wat is verzonden." : "Dit is precies wat wordt verzonden. Controleer elk blok; wijzigen kan tot u bevestigt.")}</p>
${o.voorBlokken ?? ""}<div class="${N}-blokken">${o.blokken ?? aangifte(id, !klaar && !bezig, o.centen).replaceAll(bezig ? "data-co-wijzig=" : "\u0000", "disabled data-co-wijzig=")}</div>
<section class="${N}-controles" aria-labelledby="${id}-c"><div class="${N}-ckop"><h5 id="${id}-c">Controles</h5><span class="${N}-telling">${telling}</span></div>${o.voorControles ?? ""}<ul class="${N}-clijst">${controles.join("")}</ul></section>
${o.naControles ?? ""}${voet}${resultaat}<p class="${N}-melding" role="status" data-co-melding></p></section>`;
};
const breed = (html) => html.replace('<figure class="state">', `<figure class="state ${N}-fig">`);

const factuurBlokken = (id) =>
  blok(id + "-f1", "Ontvanger", [
    ["Klant", "Bakkerij De Gouden Korst B.V."],
    ["E-mail", `<span class="${N}-pad">admin@korst.example</span>`],
  ]) +
  blok(id + "-f2", "Factuur", [
    ["Nummer", "2026-0142"],
    ["Vervaldatum", "14 december 2026"],
    ["Totaal", bedr("1.452,00"), `${N}-b ${N}-totaal`],
  ]) +
  blok(id + "-f3", "Bijlagen", [
    ["PDF", "factuur-2026-0142.pdf"],
    ["E-factuur", "UBL, Peppol BIS 3.0"],
  ]);

// Variant 7: 21 segmenten, één blokkeert.
const segmenten = Array.from({ length: 21 }, (_, i) => `<i class="${i === 5 ? "is-blok" : ""}" style="--i:${i}"></i>`).join("");

export const css = `
.states:has(> .${N}-fig) { grid-template-columns: repeat(auto-fit, minmax(min(360px, 100%), 1fr)) !important; }
.im-grid:has(.${N}) { grid-template-columns: repeat(auto-fit, minmax(min(360px, 100%), 1fr)); }
.${N} { container-type: inline-size; width: 100%; min-width: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; text-align: left; }
.${N} h4, .${N} h5 { margin: 0; }
.${N} h4 { font-size: 1rem; }
.${N} h5 { font-size: .88rem; }
.${N}-kop { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px 10px; }
.${N}-uitleg, .${N}-hulp { margin: 0; max-width: 65ch; color: var(--on-surface-variant); font-size: .86rem; }
.${N}-blokken { display: grid; gap: 10px; }
.${N}-blok { min-width: 0; padding: 4px 12px 8px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); }
.${N}-blokkop { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 44px; }
.${N}-wijzig { margin-right: -8px; }
.${N}-wijzig[hidden] { display: none; }
.${N}-blok dl { margin: 0; }
.${N}-rij { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0 12px; padding: 6px 0; border-top: 1px solid var(--outline-variant); font-size: .86rem; }
.${N}-rij dt { color: var(--on-surface-variant); }
.${N}-rij dd { margin: 0; min-width: 0; text-align: right; margin-left: auto; }
.${N}-totaal { border-top: 2px solid var(--on-surface); font-weight: 700; }
.${N}-totaal dt { color: var(--on-surface); }
.${N}-bedrag { white-space: nowrap; font-variant-numeric: tabular-nums; font-weight: 600; }
.${N}-mono { font-family: var(--mono); font-size: .84rem; white-space: nowrap; }
.${N}-pad { overflow-wrap: anywhere; }
.${N}-controles { padding: 4px 12px 10px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); }
.${N}-ckop { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 2px 10px; min-height: 40px; }
.${N}-telling { font-size: .8rem; color: var(--on-surface-variant); font-variant-numeric: tabular-nums; }
.${N}-clijst { margin: 0; padding: 0; list-style: none; display: grid; gap: 6px; }
.${N}-c { display: flex; gap: 8px; align-items: flex-start; font-size: .86rem; }
.${N}-ci { flex: none; display: inline-flex; margin-top: 1px; }
.${N}-c.is-ok .${N}-ci { color: var(--succes-tekst); }
.${N}-c.is-let .${N}-ci { color: var(--aandacht-tekst); }
.${N}-c.is-blok .${N}-ci { color: var(--kritiek-tekst); }
.${N}-ct { display: grid; gap: 2px; min-width: 0; }
.${N}-ct small { color: var(--on-surface-variant); font-size: .8rem; max-width: 65ch; }
.${N}-code { font-family: var(--mono); font-size: .78rem; color: var(--on-surface-variant); }
.${N}-cu { display: inline-block; margin-left: 4px; padding: 0 6px; border: 1px solid var(--outline-variant); border-radius: 5px; font-size: .7rem; font-weight: 600; color: var(--on-surface-variant); white-space: nowrap; }
.${N}-c.is-let .${N}-cu { color: var(--aandacht-tekst); border-color: var(--aandacht-rand); background: var(--aandacht-vlak); }
.${N}-c.is-blok .${N}-cu { color: var(--kritiek-tekst); border-color: var(--kritiek-rand); background: var(--kritiek-vlak); }
.${N}-voet { display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px; }
.${N}-voet > * { min-width: 0; }
.${N}-voet[hidden], .${N}-klaar[hidden] { display: none; }
.${N}-bevestig { display: flex; align-items: flex-start; gap: 10px; min-height: 44px; padding: 10px 12px; border: 1px solid var(--outline-variant); border-radius: 8px; cursor: pointer; font-size: .9rem; }
.${N}-bevestig input { flex: none; width: 20px; height: 20px; margin: 1px 0 0; accent-color: var(--primary); }
.${N}-bevestig:has(input:checked) { border-color: var(--secondary); background: var(--info-vlak); }
.${N}-bevestig.is-uit { cursor: not-allowed; color: var(--on-surface-variant); background: var(--surface-low); }
.${N}-knop { width: 100%; }
.${N}-knop svg { flex: none; }
.${N}-spin { width: 16px; height: 16px; border-radius: 50%; border: 2px solid currentColor; border-right-color: transparent; animation: ${N}-draai .9s linear infinite; }
@keyframes ${N}-draai { to { transform: rotate(360deg); } }
.${N}-klaar { display: grid; gap: 8px; justify-items: start; }
.${N}-klaar .alert { width: 100%; }
.${N}-klaar strong:focus { outline: none; }
.${N}-kenmerk { margin: 6px 0 0; display: flex; flex-wrap: wrap; gap: 4px 24px; font-size: .86rem; }
.${N}-kenmerk dt { font-size: .76rem; font-weight: 600; }
.${N}-kenmerk dd { margin: 0; color: var(--on-surface); }
.${N}-melding { margin: 0; font-size: .8rem; color: var(--on-surface-variant); max-width: 65ch; }
.${N}-melding:empty { display: none; }
@container (min-width: 560px) {
  .${N}-blokken { grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); }
  .${N}-voet { grid-template-columns: minmax(0, 1fr) auto; align-items: center; }
  .${N}-voet > :not(.${N}-bevestig, .${N}-knop) { grid-column: 1 / -1; }
  .${N}-knop { width: auto; }
}

/* 1 Bedrag overtypen om te bevestigen */
.${X}-over { display: grid; gap: 4px; padding: 10px 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); transition: border-color .3s, background .3s; }
.${X}-over label { font-size: .86rem; font-weight: 600; }
.${X}-over-veld { display: flex; align-items: center; gap: 6px; }
.${X}-over-veld > span { font-weight: 600; font-variant-numeric: tabular-nums; }
.${X}-over .input { width: 100%; max-width: 14ch; min-height: 44px; font-variant-numeric: tabular-nums; font-weight: 600; }
.${X}-over-hint { margin: 0; font-size: .8rem; color: var(--on-surface-variant); }
.${X}-over-stand { display: inline-flex; align-items: center; gap: 4px; font-size: .8rem; color: var(--on-surface-variant); }
.${X}-over-stand svg { flex: none; opacity: 0; transform: scale(.6); transition: opacity .25s, transform .3s cubic-bezier(.2,.8,.2,1.4); }
.${X}-over.is-gelijk { border-color: var(--succes-rand); background: var(--surface-lowest); }
.${X}-over.is-gelijk .${X}-over-stand { color: var(--succes-tekst); }
.${X}-over.is-gelijk .${X}-over-stand svg { opacity: 1; transform: none; }

/* 2 Controles lopen af */
.${X}-loop .${N}-c { animation: ${X}-in .45s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(var(--i, 0) * 140ms); }
.${X}-loop .${N}-ci svg { animation: ${X}-vink .5s cubic-bezier(.2,.8,.2,1.4) both; animation-delay: calc(var(--i, 0) * 140ms + 160ms); }
.${X}-balk { height: 4px; border-radius: 4px; background: var(--surface-container); overflow: hidden; margin-bottom: 8px; }
.${X}-balk i { display: block; height: 100%; background: linear-gradient(90deg, #00288e, #316bf3); transform-origin: left; animation: ${X}-groei 1.1s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}-in { from { opacity: 0; transform: translateY(6px); } }
@keyframes ${X}-vink { from { opacity: 0; transform: scale(.4); } }
@keyframes ${X}-groei { from { transform: scaleX(0); } }

/* 3 en 4 Telefoon */
.${X}-tel { width: min(100%, 340px); margin: 0 auto; border: 1px solid var(--outline-variant); border-radius: 22px; background: var(--surface); padding: 8px; }
.${X}-scherm { position: relative; height: 520px; overflow: auto; overscroll-behavior: contain; border-radius: 16px; background: var(--surface-lowest); border: 1px solid var(--outline-variant); }
.${X}-scherm > .${N} { padding: 14px 12px 0; }
.${X}-balkkop { position: sticky; top: 0; z-index: 2; display: flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 12px; background: rgba(255,255,255,.88); backdrop-filter: blur(8px); border-bottom: 1px solid var(--outline-variant); font-weight: 600; font-size: .9rem; }
.${X}-vast .${N}-voet { position: sticky; bottom: 0; z-index: 2; margin: 0 -12px; padding: 10px 12px 12px; background: rgba(255,255,255,.92); backdrop-filter: blur(10px); border-top: 1px solid var(--outline-variant); box-shadow: 0 -8px 20px -14px rgba(0,40,142,.35); }
.${X}-vast .${N}-voet { grid-template-columns: 1fr; }
.${X}-vast .${N}-knop { width: 100%; }
.${X}-vast .${N}-bevestig { font-size: .84rem; padding: 8px 10px; }
.${X}-stappen .${N}-blokken, .${X}-stappen .${N}-controles, .${X}-stappen .${N}-voet { display: none; }
.${X}-stappen[data-stap="1"] .${N}-blokken > :nth-child(1), .${X}-stappen[data-stap="2"] .${N}-blokken > :nth-child(2) { display: block; animation: ${X}-schuif .35s cubic-bezier(.2,.8,.2,1) both; }
.${X}-stappen[data-stap="1"] .${N}-blokken, .${X}-stappen[data-stap="2"] .${N}-blokken { display: grid; grid-template-columns: 1fr; }
.${X}-stappen .${N}-blokken > * { display: none; }
.${X}-stappen[data-stap="3"] .${N}-controles { display: block; animation: ${X}-schuif .35s cubic-bezier(.2,.8,.2,1) both; }
.${X}-stappen[data-stap="3"] .${N}-voet { display: grid; grid-template-columns: 1fr; }
.${X}-stappen[data-stap="3"] .${N}-knop { width: 100%; }
.${X}-stappen .${N}-voet[hidden] { display: none; }
.${X}-stippen { display: flex; gap: 6px; margin: 0; padding: 0; list-style: none; }
.${X}-stippen li { flex: 1; height: 4px; border-radius: 4px; background: var(--surface-container); position: relative; overflow: hidden; }
.${X}-stippen li::after { content: ""; position: absolute; inset: 0; background: var(--secondary); transform: scaleX(0); transform-origin: left; transition: transform .45s cubic-bezier(.2,.8,.2,1); }
.${X}-stippen li.is-af::after, .${X}-stippen li[aria-current="step"]::after { transform: scaleX(1); }
.${X}-stapnav { display: flex; gap: 8px; justify-content: space-between; align-items: center; }
.${X}-stapnav[hidden] { display: none; }
.${X}-stapnav .btn { flex: 1; }
.${X}-stapnav .btn[hidden] { display: none; }
.${X}-staplabel { font-size: .8rem; color: var(--on-surface-variant); }
@keyframes ${X}-schuif { from { opacity: 0; transform: translateX(14px); } }

/* 5 Spot en vervallen bevestiging */
.${X}-spot .${N}-blok { position: relative; isolation: isolate; transition: border-color .3s, transform .35s cubic-bezier(.2,.8,.2,1); }
.${X}-spot .${N}-blok::before { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit; opacity: 0; background: radial-gradient(260px circle at var(--mx) var(--my), rgba(49,107,243,.13), transparent 70%); transition: opacity .35s; }
.${X}-spot .${N}-blok:is(:hover, :focus-within)::before { opacity: 1; }
.${X}-spot .${N}-blok:focus-within { border-color: var(--secondary); }
.${X}-spot .${N}-blok.is-gewijzigd { border-color: var(--aandacht-rand); animation: ${X}-tik .5s cubic-bezier(.2,.8,.2,1); }
.${X}-spot .${N}-blok.is-gewijzigd .${N}-blokkop h5::after { content: " · gewijzigd"; font-weight: 500; color: var(--aandacht-tekst); }
.${X}-spot .${N}-wijzig svg { transition: transform .3s cubic-bezier(.2,.8,.2,1); }
.${X}-spot .${N}-wijzig:is(:hover, :focus-visible) svg { transform: translateX(3px); }
@keyframes ${X}-tik { 40% { transform: translateY(-2px); } }

/* 6 Vingerafdruk van precies deze inhoud */
.${X}-vinger { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; padding: 8px 12px; border: 1px solid var(--info-rand); border-radius: 8px; background: linear-gradient(135deg, #f3f6ff, #eef2ff); font-size: .84rem; }
.${X}-hash { display: inline-flex; flex-wrap: wrap; gap: 4px; font-family: var(--mono); font-size: .8rem; }
.${X}-hash span { padding: 1px 5px; border-radius: 4px; background: var(--surface-lowest); border: 1px solid var(--info-rand); animation: ${X}-in .4s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(var(--i) * 90ms); }
.${X}-bericht summary { display: flex; align-items: center; min-height: 44px; cursor: pointer; color: var(--primary); font-weight: 600; font-size: .86rem; }
.${X}-bericht pre { margin: 0; max-height: 140px; overflow: auto; padding: 10px; border-radius: 6px; background: var(--surface-low); border: 1px solid var(--outline-variant); font-size: .74rem; white-space: pre; }
.${X}-code { display: grid; gap: 4px; }
.${X}-code label { font-size: .84rem; font-weight: 600; }
.${X}-code .input { max-width: 12ch; font-family: var(--mono); letter-spacing: .2em; }

/* 7 Blokkade met route naar herstel */
.${X}-seg { display: grid; grid-template-columns: repeat(21, minmax(0, 1fr)); gap: 3px; margin-bottom: 8px; }
.${X}-seg i { height: 8px; border-radius: 2px; background: var(--succes-rand); animation: ${X}-in .3s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(var(--i) * 35ms); }
.${X}-seg i.is-blok { background: var(--kritiek-tekst); animation: ${X}-in .3s cubic-bezier(.2,.8,.2,1) both, ${X}-puls 1.4s ease-in-out .9s 2; }
@keyframes ${X}-puls { 50% { opacity: .35; } }
.${X}-route { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 6px; }

/* 8 Verzendmoment als tijdlijn */
.${X}-tl { margin: 0; padding: 0; list-style: none; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4px; }
.${X}-tl li { position: relative; display: grid; justify-items: center; gap: 4px; text-align: center; font-size: .76rem; color: var(--on-surface-variant); }
.${X}-tl li::before { content: ""; position: absolute; top: 11px; right: 50%; width: 100%; height: 2px; background: var(--outline-variant); }
.${X}-tl li:first-child::before { display: none; }
.${X}-tl li::after { content: ""; position: absolute; top: 11px; right: 50%; width: 100%; height: 2px; background: var(--secondary); transform: scaleX(0); transform-origin: left; transition: transform .5s cubic-bezier(.2,.8,.2,1); }
.${X}-tl li:first-child::after { display: none; }
.${X}-tl b { position: relative; z-index: 1; display: grid; place-items: center; width: 24px; height: 24px; border-radius: 50%; border: 2px solid var(--outline-variant); background: var(--surface-lowest); font-size: .72rem; transition: border-color .3s, background .3s, color .3s; }
.${X}-tl li.klaar { color: var(--on-surface); }
.${X}-tl li.klaar::after { transform: scaleX(1); }
.${X}-tl li.klaar b { border-color: var(--secondary); background: var(--secondary); color: #fff; animation: ${X}-vink .4s cubic-bezier(.2,.8,.2,1.4); }
@media (prefers-reduced-motion: reduce) {
  .${N}-spin { animation: none !important; border-right-color: currentColor; opacity: .6; }
  .${X}-over, .${X}-over-stand svg { transition: none; }
}
`;

export const js = `(() => {
  const N = "${N}";
  const wortel = (el) => el && el.closest && el.closest("[data-co]");
  const zeg = (r, t) => { const m = r.querySelector("[data-co-melding]"); if (m) m.textContent = t; };
  const bewaar = (r) => { if (r._co == null) r._co = r.innerHTML; };
  // Overgetypt bedrag naar hele centen (geen floating point): "2.652", "2652" en "2652,00" zijn gelijk.
  const centen = (t) => {
    const m = /^(?:€\\s*)?([0-9]{1,3}(?:\\.[0-9]{3})*|[0-9]+)(?:,([0-9]{1,2}))?$/.exec(String(t).trim());
    if (!m) return -1;
    return Number(m[1].replaceAll(".", "")) * 100 + Number((m[2] || "0").padEnd(2, "0"));
  };
  const gereed = (r) => {
    if (r.hasAttribute("data-co-blok")) return false;
    const v = r.querySelector("[data-co-bevestig]");
    if (v && !v.checked) return false;
    const c = r.querySelector("[data-co-code]");
    if (c && !/^[0-9]{6}$/.test(c.value)) return false;
    const o = r.querySelector("[data-co-overtyp]");
    if (o && centen(o.value) !== Number(o.dataset.coVerwacht)) return false;
    return true;
  };
  const slot = '${ic.slot.replaceAll("'", "\\'")}';
  const werkBij = (r) => {
    const k = r.querySelector("[data-co-knop]");
    if (!k || r._bezig) return;
    const ok = gereed(r);
    k.disabled = !ok;
    const s = k.querySelector("svg");
    if (ok && s) s.remove();
    if (!ok && !s) k.insertAdjacentHTML("afterbegin", slot);
  };
  const verzend = (r) => {
    if (r._bezig || !gereed(r)) return;
    bewaar(r);
    r._bezig = true;
    r.setAttribute("aria-busy", "true");
    const k = r.querySelector("[data-co-knop]");
    r.querySelectorAll("[data-co-form] input, [data-co-wijzig]").forEach((e) => { e.disabled = true; });
    if (k) { k.disabled = true; k.setAttribute("aria-busy", "true"); k.innerHTML = '<span class="' + N + '-spin" aria-hidden="true"></span>Bezig met verzenden…'; }
    const b = r.querySelector("[data-co-badge]");
    if (b) { b.className = "badge badge-info"; b.textContent = "Bezig"; }
    zeg(r, "Bezig met verzenden. Dit is een voorbeeld: er wordt niets verzonden.");
    const stappen = Array.from(r.querySelectorAll("[data-co-tl] li:not(.klaar)"));
    stappen.forEach((li, i) => setTimeout(() => li.classList.add("klaar"), 650 * (i + 1)));
    setTimeout(() => {
      const f = r.querySelector("[data-co-form]"), kl = r.querySelector("[data-co-klaar]");
      if (f) f.hidden = true;
      r.querySelectorAll("[data-co-wijzig]").forEach((w) => { w.hidden = true; });
      r.querySelectorAll("[data-co-nav]").forEach((w) => { w.hidden = true; });
      if (b) { b.className = "badge badge-succes"; b.textContent = "Verzonden"; }
      r.removeAttribute("aria-busy");
      if (kl) { kl.hidden = false; const h = kl.querySelector("[tabindex='-1']"); if (h) h.focus({ preventScroll: true }); }
      zeg(r, "Verzonden met kenmerk BD-2026-K3-7F21C9 (voorbeeld).");
      r._bezig = false;
    }, Math.max(1300, 650 * (stappen.length + 1)));
  };
  document.addEventListener("change", (e) => {
    const r = wortel(e.target);
    if (!r || !e.target.matches("[data-co-bevestig]")) return;
    bewaar(r);
    werkBij(r);
  });
  document.addEventListener("input", (e) => {
    const r = wortel(e.target);
    if (!r || !e.target.matches("[data-co-code], [data-co-overtyp]")) return;
    bewaar(r);
    const o = e.target.closest("[data-co-overvak]");
    if (o) {
      const gelijk = centen(e.target.value) === Number(e.target.dataset.coVerwacht);
      e.target.setAttribute("aria-invalid", String(!gelijk && e.target.value.trim() !== ""));
      if (o.classList.contains("is-gelijk") !== gelijk) {
        o.classList.toggle("is-gelijk", gelijk);
        const st = o.querySelector("[data-co-overstand]");
        if (st) st.lastChild.textContent = gelijk ? "Gelijk aan het totaal" : "Nog niet gelijk aan het totaal";
      }
    }
    werkBij(r);
  });
  const toonStap = (r, n) => {
    const max = Number(r.dataset.max || 3);
    n = Math.min(max, Math.max(1, n));
    r.dataset.stap = String(n);
    r.querySelectorAll("[data-co-stip]").forEach((li, i) => {
      li.classList.toggle("is-af", i + 1 < n);
      if (i + 1 === n) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
    });
    const lab = r.querySelector("[data-co-staplabel]");
    if (lab) lab.textContent = "Stap " + n + " van " + max;
    const v = r.querySelector("[data-co-vorige]"), w = r.querySelector("[data-co-volgende]");
    if (v) v.disabled = n === 1;
    if (w) w.hidden = n === max;
    const doel = r.querySelectorAll("[data-co-blokje]")[n - 1] || r.querySelector("." + N + "-controles");
    const h = doel && doel.querySelector("h5");
    if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
    const scherm = r.closest("[data-co-scherm]");
    if (scherm) scherm.scrollTop = 0;
  };
  document.addEventListener("click", (e) => {
    const t = e.target.closest ? e.target : e.target.parentElement;
    const r = wortel(t);
    if (!r) return;
    const k = t.closest("[data-co-knop]");
    if (k) { verzend(r); return; }
    const w = t.closest("[data-co-wijzig]");
    if (w) {
      bewaar(r);
      const v = r.querySelector("[data-co-bevestig]");
      if (v) v.checked = false;
      werkBij(r);
      const bl = w.closest("[data-co-blokje]");
      if (bl) bl.classList.add("is-gewijzigd");
      zeg(r, "Voorbeeld: hier opent het blok " + w.dataset.coWijzig + ". Na een wijziging vervalt uw bevestiging en lopen de controles opnieuw.");
      return;
    }
    if (t.closest("[data-co-terug]")) {
      if (r._co != null) { r.innerHTML = r._co; r.removeAttribute("aria-busy"); r._bezig = false; if (r.dataset.max) toonStap(r, 1); }
      const v = r.querySelector("[data-co-bevestig]");
      if (v) v.focus({ preventScroll: true });
      return;
    }
    if (t.closest("[data-co-volgende]")) { bewaar(r); toonStap(r, Number(r.dataset.stap) + 1); return; }
    if (t.closest("[data-co-vorige]")) { toonStap(r, Number(r.dataset.stap) - 1); return; }
    if (t.closest("[data-co-icp]")) { zeg(r, "Voorbeeld: hier opent de opgaaf ICP over hetzelfde tijdvak."); return; }
    const hc = t.closest("[data-co-hercontrole]");
    if (hc && hc.getAttribute("aria-busy") !== "true") {
      hc.setAttribute("aria-busy", "true");
      zeg(r, "Bezig met opnieuw controleren…");
      setTimeout(() => {
        hc.removeAttribute("aria-busy");
        zeg(r, "Opnieuw gecontroleerd: P06 blokkeert nog. Indienen blijft uit tot rubriek 3b en de opgaaf ICP gelijk zijn.");
      }, 900);
    }
  });
})();`;

// Toestanden
const t1 = breed(staat("Alles in orde, wacht op bevestiging", overzicht({ id: `${N}-1`, staat: "open" }),
  "Alle 21 controles zijn in orde. De knop blijft op slot tot de gebruiker het vakje aanvinkt (I7). Vink aan en klik: de demo verzendt niets."));
const t2 = breed(staat("Controle met waarschuwing", overzicht({
  id: `${N}-2`, staat: "let",
  controles: [...okLijst, controle("let", "P16", "Afgeronde bedragen", "Rubriek 5b is niet op hele euro afgerond. Rond af of kijk of dat klopt; indienen blijft mogelijk.")],
  centen: true,
}), "Een waarschuwing houdt het indienen niet tegen, maar staat met tekst en vorm in de lijst, niet alleen met kleur."));
const t3 = breed(staat("Blokkerende controle", overzicht({
  id: `${N}-3`, staat: "blok",
  controles: [controle("blok", "P06", "Rubriek 3b gelijk aan ICP-totaal", "Rubriek 3b en het totaal van de opgaaf ICP verschillen. Herstel dit eerst."), okLijst[1]],
}), "I8 en I9: bij een blokkade zijn vakje en knop uit en zegt de hulptekst waarom. Wijzigen blijft kunnen."));
const t4 = breed(staat("Bezig met verzenden", overzicht({ id: `${N}-4`, staat: "bezig" }),
  "Alles staat vast terwijl het bericht onderweg is: `aria-busy`, geen tweede klik, geen wijzigen."));
const t5 = breed(staat("Verzonden met kenmerk", overzicht({ id: `${N}-5`, staat: "klaar" }),
  "Na verzenden toont het overzicht wat is verzonden, met berichtkenmerk en status. Kenmerk en tijd zijn verzonnen. Het product kent ook de uitkomst *Onbekend of het bericht is aangekomen* (`BtwXbrlKaart.tsx`); die vraagt een eigen toestand zonder automatisch opnieuw indienen."));

export const sectie = {
  titel: "Controleoverzicht vóór verzenden",
  doel: "Laat vóór het verzenden van een aangifte, factuur of deponering precies zien wat er wordt verzonden, in blokken met elk een wijzig-knop, met daaronder de uitkomst van de controles en een bevestiging door een mens (I7). Een blokkerende controle zet de bevestiging uit (I8, I9). Anders dan de gegevenslijst (geen bevestiging), de actiedialoog (één korte vraag) en het briefdocument. Nog geen component in packages/ui; nu bouwt apps/web/src/paginas/BtwIndienen.tsx een eigen stap *Controleren en zelf indienen* met een los vakje en een slotknop. apps/web/src/paginas/BtwXbrlKaart.tsx heeft al een eigen bevestiging met de SHA-256 van het bericht, een verse code, het berichtkenmerk en de uitkomst *Onbekend of het bericht is aangekomen* (variant 6 sluit daarop aan). Telling (grep op 25-11-2026: .tsx-bestanden in apps/web/src met type=checkbox en het woord indienen of verzenden): 21 bestanden, onder meer apps/web/src/paginas/DocumentVerzenden.tsx en apps/web/src/paginas/IndienenPagina.tsx; niet nageteld welke daarvan ook een overzicht tonen.",
  kandidaat: true,
  props: [
    ["titel", "string", "Kop van het overzicht, bijvoorbeeld *Btw-aangifte 3e kwartaal 2026*."],
    ["blokken", "{ titel: string; inhoud: ReactNode; onWijzig?: () => void }[]", "De blokken met precies de inhoud die wordt verzonden. Met `onWijzig` krijgt het blok rechts boven een knop *Wijzigen* met de bloktitel in de toegankelijke naam."],
    ["controles", "{ code?: string; uitkomst: 'ok' | 'waarschuwing' | 'blokkade'; tekst: string; uitleg?: string }[]", "Uitkomst van de controles uit de rekenkern (bijv. de 21 punten van `data/belasting/btw-controlepunten.csv`). Een blokkade zet vakje en knop uit."],
    ["bevestigTekst", "string", "Tekst naast het verplichte vakje, bijvoorbeeld *Ik heb dit overzicht gecontroleerd en wil de aangifte nu indienen*."],
    ["knopTekst", "string", "Tekst op de verzendknop. Zonder bevestiging staat er een slot voor."],
    ["onBevestig", "() => void", "Wordt alleen aangeroepen na het vinkje en zonder blokkade; er is geen pad dat zonder mens verzendt."],
    ["bezig", "boolean", "Zet alles vast met `aria-busy` en toont *Bezig met verzenden…*."],
    ["fout", "string", "Foutmelding als verzenden mislukt; de inhoud blijft staan en niets wordt automatisch herhaald."],
    ["resultaat", "{ moment: string; kenmerk: string; status: string }", "Na verzenden: tijdstip, berichtkenmerk en status (bijv. *Ontvangen* of *Verzonden, zonder ontvangstbewijs*)."],
    ["Toetsenbord", "Tab, Spatie", "Volgorde: wijzig-knoppen per blok, vakje, verzendknop. Na verzenden krijgt de uitkomst de focus."],
  ],
  staten: [t1, t2, t3, t4, t5],
  verbeterpunten: [
    "Eén plek voor de regel *eerst controleren, dan een mens bevestigen*: nu bouwt elk verzendscherm zijn eigen vakje en slotknop, waardoor I7 per scherm opnieuw moet worden bewezen.",
    "De blokkade uit de rekenkern (I8, I9) zet de knop altijd op dezelfde manier uit, met de reden in tekst en een verwijzing via `aria-describedby`, in plaats van per scherm een eigen melding.",
    "Op 320 px staan de blokken onder elkaar met de wijzig-knop rechts boven en de verzendknop over de volle breedte; op desktop blijft de lopende tekst onder 65 tekens breed.",
  ],
};

// Varianten
const v1 = variant("Totaal overtypen om te bevestigen", overzicht({
  id: `${X}-1`, staat: "open", knop: "Aangifte indienen",
  voorVoet: `<div class="${X}-over" data-co-overvak><label for="${X}-1-bedrag">Typ het totaal over dat u aangeeft</label><div class="${X}-over-veld"><span aria-hidden="true">€</span><input class="input" id="${X}-1-bedrag" data-co-overtyp data-co-verwacht="265200" inputmode="decimal" autocomplete="off" spellcheck="false" aria-describedby="${X}-1-oh ${X}-1-os"></div><p class="${X}-over-hint" id="${X}-1-oh">Het totaal staat hierboven bij <em>Totaal: 5a min 5b</em>.</p><span class="${X}-over-stand" id="${X}-1-os" data-co-overstand aria-live="polite">${ic.ok}<span>Nog niet gelijk aan het totaal</span></span></div>`,
}), "De bevestiging is een handeling over precies wat er gaat: de gebruiker typt het totaal van de aangifte over (2.652, 2652 of 2652,00) en vinkt het vakje aan; pas als beide kloppen gaat de knop van het slot. Vasthouden is geen bevestiging voor verzenden (docs/ANIMATIES-FO.md §7.1, I7). Het bedrag wordt in hele centen vergeleken. Wijzigen laat het vinkje vervallen.");

const loopCtrl = [
  ["P01", "BTW-bedrag per tarief"], ["P05", "Btw-totaal gelijk aan som btw-regels"], ["P06", "Rubriek 3b gelijk aan ICP-totaal"], ["P20", "Totaal klopt"],
].map(([c, n], i) => controle("ok", c, n).replace(`class="${N}-c is-ok"`, `class="${N}-c is-ok" style="--i:${i}"`));
const v2 = variant("Controles lopen af", overzicht({
  id: `${X}-2`, staat: "open", controles: [...loopCtrl, `<li class="${N}-c" style="--i:4"><span class="${N}-ct"><small>en 17 andere controles in orde</small></span></li>`],
  telling: `<span data-im-tel="21" data-im-prefix="" data-im-decimalen="0">21</span> van 21 in orde`,
  voorControles: `<div class="${X}-balk" aria-hidden="true"><i></i></div>`,
  klasse: `${X}-loop`,
}), "De controles komen één voor één binnen met een vinkje en de teller loopt op tot 21; daarna staat alles stil. Met ↻ speelt het opnieuw.");

const v3 = variant("Telefoon: vaste bevestigbalk", `<div class="${X}-tel"><div class="${X}-scherm" data-co-scherm><div class="${X}-balkkop" aria-hidden="true">Factuur versturen</div>${overzicht({
  id: `${X}-3`, staat: "open", klasse: `${X}-vast`, titel: "Factuur 2026-0142", blokken: factuurBlokken(`${X}-3`),
  controles: [controle("ok", "", "Factuurnummer is uniek"), controle("ok", "", "E-factuur is geldig"), controle("ok", "", "Totaal klopt met de regels")],
  telling: "3 van 3 in orde", knop: "Factuur versturen",
  bevestig: "Ik heb deze factuur en de bijlagen gecontroleerd",
  uitleg: "Dit is precies wat naar de klant gaat.",
})}</div></div>`, "Op de telefoon scrolt de inhoud onder een vaste balk met vakje en knop over de volle breedte, zodat bevestigen altijd binnen duimbereik is. De balk vervaagt de inhoud eronder licht.");

const v4 = variant("Telefoon: stap voor stap", `<div class="${X}-tel"><div class="${X}-scherm" data-co-scherm>${overzicht({
  id: `${X}-4`, staat: "open", klasse: `${X}-stappen`, titel: "Jaarrekening 2025 deponeren",
  uitleg: "Loop de blokken door; bevestigen kan bij de laatste stap.",
  blokken: blok(`${X}-4-d1`, "Onderneming", [["Naam", "Studio Veldkamp B.V."], ["KvK-nummer", `<span class="${N}-mono">12345678</span>`]]) +
    blok(`${X}-4-d2`, "Jaarrekening", [["Boekjaar", "2025"], ["Vastgesteld op", "12 juni 2026"], ["Balanstotaal", bedr("84.310,00"), `${N}-b ${N}-totaal`]]),
  controles: [controle("ok", "", "Validatie van het bericht zonder fouten"), controle("ok", "", "Vaststellingsdatum ingevuld")],
  telling: "2 van 2 in orde", knop: "Deponeren bij de KvK", bevestig: "Ik heb de jaarrekening gecontroleerd en wil haar deponeren",
  voorBlokken: `<ol class="${X}-stippen" aria-label="Voortgang"><li data-co-stip aria-current="step"><span class="sr-only">Onderneming</span></li><li data-co-stip><span class="sr-only">Jaarrekening</span></li><li data-co-stip><span class="sr-only">Controles en bevestigen</span></li></ol><div class="${X}-stapnav" data-co-nav><button type="button" class="btn btn-secondary" data-co-vorige disabled>Vorige</button><span class="${X}-staplabel" data-co-staplabel aria-live="polite">Stap 1 van 3</span><button type="button" class="btn btn-primary" data-co-volgende>Volgende</button></div>`,
}).replace(`class="${N} ${X}-stappen"`, `class="${N} ${X}-stappen" data-stap="1" data-max="3"`)}</div></div>`, "Schermvullend op de telefoon: één blok per stap met een voortgangsbalk; vakje en knop verschijnen pas bij de laatste stap. Gegevens zijn verzonnen.");

const v5 = variant("Wijzigen laat de bevestiging vervallen", overzicht({
  id: `${X}-5`, staat: "aan", klasse: `${X}-spot`,
}).replaceAll(`class="${N}-blok"`, `class="${N}-blok" data-im-spot`).replaceAll(">Wijzigen<span", `>Wijzigen <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg><span`),
"Het vakje staat al aan. Een zacht licht volgt aanwijzer of focus per blok; wie op *Wijzigen* klikt, ziet het blok gemarkeerd en het vinkje vervallen: bevestigen geldt alleen voor precies deze inhoud.");

const hash = "3f9a 1c07 b2e4 58d1 0a6c e93f".split(" ").map((h, i) => `<span style="--i:${i}">${h}</span>`).join("");
const v6 = variant("Vingerafdruk en verse code", overzicht({
  id: `${X}-6`, staat: "open",
  bevestig: "Ik bevestig het bericht met deze vingerafdruk",
  voorVoet: `<div class="${X}-vinger"><span>SHA-256 van het bericht</span><span class="${X}-hash">${hash}</span></div><details class="${X}-bericht"><summary>Bericht tonen</summary><pre>&lt;xbrli:xbrl&gt;\n  &lt;!-- voorbeeld, ingekort --&gt;\n  &lt;bd-i:VATIdentificationNumberNLFiscalEntityDivision&gt;123456782B01&lt;/…&gt;\n&lt;/xbrli:xbrl&gt;</pre></details><div class="${X}-code"><label for="${X}-6-code">Verse code (tweede factor)</label><input class="input" id="${X}-6-code" data-co-code inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}" aria-describedby="${X}-6-h"></div>`,
}), "De bevestiging hoort bij precies deze bytes: de vingerafdruk staat erbij en het bericht is in te zien. De knop gaat pas open na het vinkje en zes cijfers van een verse code. Vingerafdruk en bericht zijn verzonnen.");

const v7 = variant("Blokkade met route naar herstel", overzicht({
  id: `${X}-7`, staat: "blok",
  voorControles: `<div class="${X}-seg" role="img" aria-label="20 controles in orde, 1 blokkeert">${segmenten}</div>`,
  controles: [controle("blok", "P06", "Rubriek 3b gelijk aan ICP-totaal", "Rubriek 3b en het totaal van de opgaaf ICP verschillen. Herstel dit eerst.") +
    `<li class="${X}-route"><button type="button" class="btn btn-secondary" data-co-icp>Naar de opgaaf ICP</button><button type="button" class="btn btn-text" data-co-hercontrole>Opnieuw controleren</button></li>`],
}), "Eenentwintig segmenten tonen de stand in één oogopslag; het blokkerende segment knippert twee keer en staat dan stil. Naast de blokkade staat de route naar herstel; *Opnieuw controleren* verandert in de demo niets aan de uitkomst.");

const v8 = variant("Verzendmoment als tijdlijn", overzicht({
  id: `${X}-8`, staat: "open",
  naControles: `<ol class="${X}-tl" data-co-tl aria-label="Verloop van het verzenden"><li class="klaar"><b aria-hidden="true">1</b>Gecontroleerd</li><li><b aria-hidden="true">2</b>Verzonden</li><li><b aria-hidden="true">3</b>Ontvangstbewijs</li></ol>`,
}), "Boven de knop staat het verloop: gecontroleerd, verzonden, ontvangstbewijs. Na vinkje en klik vullen de stappen zich één voor één en verschijnt het kenmerk. De demo verzendt niets.");

export const varianten = [v1, v2, v3, v4, v5, v6, v7, v8];
