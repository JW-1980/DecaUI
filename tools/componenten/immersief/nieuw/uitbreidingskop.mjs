// Bestaand component Detailkop van een uitbreiding (apps/web/src/paginas/winkel/WinkelDetail.tsx, functie DetailInhoud):
// terug, naam met pillen, uitgever, metadata en de installeerknop die uit staat met een slot en een lijst redenen.
// Ontwerpverkenning voor de catalogus (status ONTWERP, CLAUDE.md §2.1 en §4.12). De teksten komen uit
// apps/web/src/i18n/nl-winkel.ts; de voorbeeldgegevens zijn verzonnen. Installeren is een handeling van een mens:
// geen enkele variant installeert iets of toont "automatisch bijwerken".
import { variant, staat } from "../runtime.mjs";

const N = "nw-uitbreidingskop-";
const X = "im-x-uitbreidingskop-";
let teller = 0;
const nieuwId = (p) => `${N}${p}${++teller}`;

const NAAM = "Kassakoppeling Noord";
const UITGEVER = "Noord Kassasystemen B.V.";
const ADMIN = "Bakkerij Van Dijk";
const REDEN_CATALOGUS = "De catalogus is verlopen. Installeren en bijwerken kan pas weer als Boekhouder een geldige catalogus van het register heeft opgehaald.";
const REDEN_LABEL = "Het privacylabel is nog niet beschikbaar";
const INGETROKKEN = `Deze uitbreiding is ingetrokken op <span class="${N}datum">14-11-2026</span>. Zij kan niet meer worden geïnstalleerd.`;

const ico = {
  slot: `<svg class="${N}ik ${N}slot" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="5" y="11" width="14" height="9" rx="2"/><path class="${N}beugel" d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`,
  terug: `<svg class="${N}ik" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M15 6l-6 6 6 6"/></svg>`,
  omlaag: `<svg class="${N}ik ${N}pijl" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 9l6 6 6-6"/></svg>`,
  vink: `<svg class="${N}ik" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12l5 5 9-10"/></svg>`,
  waarschuwing: `<svg class="${N}ik" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3l10 18H2zM12 10v5M12 18v.01"/></svg>`,
  info: `<svg class="${N}ik" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/></svg>`,
  kruis: `<svg class="${N}ik" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M15 9l-6 6M9 9l6 6"/></svg>`,
};
const pil = (toon, tekst, icoon) => `<span class="badge badge-${toon} ${N}pil">${ico[icoon]}${tekst}</span>`;

/** Melding zoals de app haar toont: pictogram, titel en daaronder een eventuele uitleg. */
const melding = ({ toon, titel, label = "", binnen = "", id = "", cls = "", rol = true }) => {
  const icoon = toon === "kritiek" ? "kruis" : toon === "aandacht" ? "waarschuwing" : "info";
  const r = rol ? (toon === "info" ? ' role="status"' : ' role="alert"') : "";
  return `<div${id ? ` id="${id}"` : ""} class="${N}melding ${N}m-${toon} ${cls}"${r}><div class="${N}mkop"><span class="${N}mi" aria-hidden="true">${ico[icoon]}</span>${label ? `<span class="${N}mlabel">${label}</span>` : ""}<p class="${N}mt">${titel}</p></div>${binnen ? `<div class="${N}mb">${binnen}</div>` : ""}</div>`;
};

const redenLijst = (items = [REDEN_CATALOGUS, REDEN_LABEL]) => `<ul class="${N}redenen">${items.map((r) => `<li>${r}</li>`).join("")}</ul>`;

const terugNav = `<nav aria-label="Waar u bent"><button type="button" class="btn btn-text ${N}terug">${ico.terug}<span>Terug naar de winkel</span></button></nav>`;

/**
 * De detailkop. o.s: te | blok | geinst | intrek. o.id: eigen id-voorvoegsel (voor de aria-verwijzing naar de melding).
 * o.aria: aria-disabled in plaats van disabled; o.knopPlus: extra inhoud in de knop; o.onder: inhoud onder de knop;
 * o.metaPlus: extra in de metadatarij; o.meldingen: eigen meldingen; o.terug: false laat de terugknop weg; o.cls.
 */
const kop = (o = {}) => {
  const { s = "te", aria = false, knopPlus = "", onder = "", metaPlus = "", cls = "", terug = true, instAttr = "", pillenPlus = "" } = o;
  const kid = o.id || nieuwId("k");
  const rid = `${kid}-r`;
  const uit = s !== "te";
  const pillen = [
    s === "intrek" && pil("kritiek", "Ingetrokken", "kruis"),
    s === "geinst" && pil("succes", "Geïnstalleerd", "vink"),
    s === "geinst" && pil("info", "Update beschikbaar", "info"),
  ].filter(Boolean).join("");
  const knop = `<button type="button" class="btn btn-primary ${N}inst" data-uk-actie="inst" data-uk-inst${uit ? (aria ? ' aria-disabled="true"' : " disabled") : ""}${s === "blok" ? ` aria-describedby="${rid}"` : ""}${instAttr}>${uit ? ico.slot : ""}<span>Installeren in ${ADMIN}</span>${knopPlus}</button>`;
  const meldingen = o.meldingen !== undefined ? o.meldingen
    : s === "blok" ? `<div id="${rid}">${melding({ toon: "aandacht", titel: "Installeren is niet mogelijk", binnen: redenLijst() })}</div>`
    : s === "intrek" ? melding({ toon: "kritiek", label: "Ingetrokken", titel: INGETROKKEN })
    : "";
  return `<div class="${N}kop ${cls}" id="${kid}">
${terug ? terugNav : ""}
<header class="${N}header">
<div class="${N}rij1"><h4 class="${N}h" id="${kid}-h">${NAAM}</h4>${pillenPlus || pillen}</div>
<p class="${N}uitgever">Uitgever: ${UITGEVER}</p>
<div class="${N}meta">${pil("neutraal", "Niveau: Gecontroleerd", "info")}${pil("aandacht", "Gevarenklasse Hoog", "waarschuwing")}<span class="${N}mono">Versie 1.4.2</span><span class="${N}tekst">Laatste beoordeling: <span class="${N}datum">12-11-2026</span></span>${metaPlus}</div>
<div class="${N}actie">${knop}</div>${onder}
</header>
${meldingen}
</div>`;
};

// Plekken van de andere componenten op de pagina (privacylabel, versietabel, "Over deze uitbreiding").
const stub = (titel, regels = 3) => `<div class="card compact ${N}stub"><h5>${titel}</h5>${Array.from({ length: regels }, (_, i) => `<span class="${N}lijn" style="width:${[92, 70, 82, 56][i % 4]}%"></span>`).join("")}</div>`;
const pagina = (kopHtml) => `<div class="${N}pagina">${kopHtml}<div class="${N}grid"><div class="${N}kolom">${stub("Privacylabel (eigen component)", 4)}${stub("Versies (tabel)", 3)}</div><div class="${N}kolom">${stub("Over deze uitbreiding", 4)}${stub("Recensies", 2)}</div></div></div>`;

export const css = `
.${N}kop { container-type: inline-size; width: 100%; min-width: 0; display: grid; gap: 12px; }
.${N}kop > * { min-width: 0; }
.${N}ik { width: 18px; height: 18px; flex: none; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.${N}pil .${N}ik { width: 12px; height: 12px; }
.${N}terug { justify-self: start; }
.${N}header { display: grid; gap: 8px; }
.${N}rij1 { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.${N}h { margin: 0; font-size: 1.5rem; line-height: 1.2; font-weight: 700; color: var(--on-surface); overflow-wrap: anywhere; }
.${N}uitgever { margin: 0; color: var(--on-surface-variant); }
.${N}meta { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.${N}mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: .84rem; color: var(--on-surface-variant); white-space: nowrap; }
.${N}tekst { font-size: .9rem; color: var(--on-surface-variant); }
.${N}datum { white-space: nowrap; }
.${N}actie { padding-top: 4px; min-width: 0; }
.${N}inst { max-width: 100%; text-align: left; }
.${N}inst[aria-disabled="true"] { cursor: not-allowed; }
.${N}inst[aria-disabled="true"].btn-primary { background: var(--disabled); color: var(--on-disabled); }
.${N}melding { border: 1px solid; border-left-width: 4px; border-radius: 8px; padding: 12px 14px; color: var(--on-surface); position: relative; }
.${N}m-aandacht { background: var(--aandacht-vlak); border-color: var(--aandacht-rand); }
.${N}m-kritiek { background: var(--kritiek-vlak); border-color: var(--kritiek-rand); }
.${N}m-info { background: var(--info-vlak); border-color: var(--info-rand); }
.${N}m-succes { background: var(--succes-vlak); border-color: var(--succes-rand); }
.${N}mkop { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.${N}mi { flex: none; width: 32px; height: 32px; border-radius: 50%; display: grid; place-items: center; background: color-mix(in srgb, var(--surface-lowest) 70%, transparent); }
.${N}m-aandacht .${N}mi { color: var(--aandacht-tekst); }
.${N}m-kritiek .${N}mi { color: var(--kritiek-tekst); }
.${N}m-info .${N}mi { color: var(--info-tekst); }
.${N}m-succes .${N}mi { color: var(--succes-tekst); }
.${N}mlabel { font-size: .72rem; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; }
.${N}mt { margin: 0; flex: 1 1 12rem; min-width: 0; font-weight: 600; }
.${N}mb { margin-top: 8px; font-size: .9rem; }
.${N}redenen { margin: 0; padding-left: 20px; display: grid; gap: 4px; }
.${N}pagina { container-type: inline-size; width: 100%; min-width: 0; }
.${N}grid { display: grid; gap: 14px; margin-top: 16px; }
.${N}kolom { display: grid; gap: 14px; align-content: start; min-width: 0; }
.${N}stub h5 { margin: 0 0 10px; font-size: .9rem; color: var(--on-surface-variant); }
.${N}lijn { display: block; height: 9px; border-radius: 5px; background: var(--surface-high); margin-top: 8px; max-width: 100%; }
.${N}sk1, .${N}sk2 { width: 100%; }
.${N}sk1 { height: 96px; margin-bottom: 12px; }
.${N}sk2 { height: 256px; }
.${N}leeg { display: flex; flex-direction: column; align-items: center; text-align: center; padding: 28px 12px; gap: 6px; }
.${N}leegicoon { display: grid; place-items: center; width: 48px; height: 48px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); color: var(--on-surface-variant); margin-bottom: 6px; }
.${N}leeg h5 { margin: 0; font-size: 1.1rem; }
.${N}leeg p { margin: 0; max-width: 28rem; color: var(--on-surface-variant); }
.${N}telefoon { width: 100%; max-width: 320px; margin-inline: auto; border: 1px solid var(--outline); border-radius: 22px; padding: 14px 12px; background: var(--surface); }
.states > .state:has(.${N}pagina), .im-grid > .im-state:has(.${X}breed) { grid-column: 1 / -1; }
@container (min-width: 760px) { .${N}grid { grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); } }
/* Voorstel, alleen in de toestand Telefoonbreedte: de knop volle breedte en de gegevens als lijst. */
.${N}telefoon .${N}inst { width: 100%; justify-content: flex-start; }
.${N}telefoon .${N}meta > .${N}tekst, .${N}telefoon .${N}meta > .${N}mono { flex-basis: 100%; }
.${N}kop :focus-visible, .${X}scroll:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }

/* Variant: kop die bij scrollen loskomt (standaard) */
.${X}scroll { position: relative; width: 100%; max-height: 300px; overflow: auto; overscroll-behavior: contain; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface); }
.${X}inhoud { padding: 12px; display: grid; gap: 12px; }
.${X}vast { position: sticky; top: 0; height: 0; z-index: 3; }
.${X}balk { position: absolute; left: 0; right: 0; top: 0; display: flex; align-items: center; gap: 10px; padding: 6px 12px; background: color-mix(in srgb, var(--surface-lowest) 99%, transparent); border-bottom: 1px solid var(--outline-variant); box-shadow: 0 8px 16px -12px rgba(15, 42, 92, .35); transform: translateY(-100%); opacity: 0; visibility: hidden; transition: transform .22s cubic-bezier(.2, .8, .2, 1), opacity .22s ease, visibility 0s linear .22s; }
.${X}los .${X}balk { transform: none; opacity: 1; visibility: visible; transition-delay: 0s; }
.${X}balknaam { flex: 1 1 auto; min-width: 0; font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.${X}balk .btn { flex: none; padding: 0 12px; }
.${X}scroll { container-type: inline-size; }
@container (max-width: 460px) { .${X}lang { display: none; } }
.${X}hint { margin: 0; text-align: center; font-size: .78rem; color: var(--on-surface-variant); }

/* Variant: slot dat opengaat (accent) en statuswissel */
.${X}slotknop { position: relative; isolation: isolate; overflow: hidden; }
.${X}slotknop.btn.btn-primary { background: var(--disabled); color: var(--on-disabled); transition: color .25s ease; }
.${X}slotknop::before { content: ""; position: absolute; inset: 0; z-index: -1; background: var(--primary); opacity: 0; transition: opacity .25s ease; }
[data-aan] .${X}slotknop.btn.btn-primary { color: var(--on-primary); }
[data-aan] .${X}slotknop::before { opacity: 1; }
[data-aan] .${X}slotknop:hover::before { background: var(--primary-container); }
.${X}slotknop .${N}beugel { transform-origin: 8px 11px; transition: transform .28s cubic-bezier(.2, .8, .2, 1); }
[data-aan] .${X}slotknop .${N}beugel { transform: translate(1px, -3px) rotate(-24deg); }
.${X}lagen { display: grid; }
.${X}laag { grid-area: 1 / 1; min-width: 0; transition: opacity .22s ease, transform .22s cubic-bezier(.2, .8, .2, 1), visibility 0s linear .22s; }
.${X}laag[data-uit] { opacity: 0; transform: translateY(-4px); visibility: hidden; pointer-events: none; }
.${X}laag:not([data-uit]) { transition-delay: 0s; }
.${X}bedien { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; margin-top: 8px; }
.${X}bedien .btn[aria-pressed="true"] { background: var(--surface-container); border-color: var(--primary); }
.${X}uitkomst { margin: 0; font-size: .86rem; color: var(--on-surface-variant); min-height: 1.4em; }

/* Variant: redenen met teller */
.${X}teller { flex: none; display: inline-grid; place-items: center; min-width: 24px; height: 24px; padding: 0 6px; border-radius: 12px; background: color-mix(in srgb, var(--on-disabled) 16%, transparent); font-size: .78rem; font-weight: 700; overflow: hidden; }
.${X}getal { display: inline-block; }
.${X}rol { animation: ${X}rol .2s cubic-bezier(.2, .8, .2, 1); }
@keyframes ${X}rol { from { transform: translateY(70%); opacity: 0; } to { transform: none; opacity: 1; } }
.${X}lijst { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
.${X}reden { display: grid; grid-template-columns: 28px minmax(0, 1fr); gap: 4px 10px; align-items: start; }
.${X}nr { position: relative; width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; border: 1px solid var(--aandacht-rand); background: var(--surface-lowest); font-size: .8rem; font-weight: 700; color: var(--aandacht-tekst); }
.${X}nr .${N}ik { position: absolute; width: 14px; height: 14px; opacity: 0; transform: scale(.6); transition: opacity .18s ease, transform .18s ease; }
.${X}nr span { transition: opacity .18s ease; }
.${X}reden[data-klaar] .${X}nr { border-color: var(--succes-rand); background: var(--succes-vlak); color: var(--succes-tekst); }
.${X}reden[data-klaar] .${X}nr .${N}ik { opacity: 1; transform: none; }
.${X}reden[data-klaar] .${X}nr span { opacity: 0; }
.${X}redentekst { margin: 0; font-size: .9rem; }
.${X}redentekst:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; border-radius: 4px; }
.${X}reden[data-klaar] .${X}redentekst { color: var(--on-surface-variant); }
.${X}reden .btn { grid-column: 2; justify-self: start; padding: 0 8px; }
.${X}reden [hidden] { display: none; }

/* Variant: beoordeling klapt uit */
.${X}meer { display: inline-flex; align-items: center; gap: 4px; min-height: 44px; padding: 0 6px; border: 0; background: transparent; color: var(--primary); font: inherit; font-size: .9rem; font-weight: 600; cursor: pointer; border-radius: 6px; }
.${X}meer:hover { background: var(--surface-low); }
.${X}meer .${N}pijl { transition: transform .22s cubic-bezier(.2, .8, .2, 1); }
.${X}meer[aria-expanded="true"] .${N}pijl { transform: rotate(180deg); }
.${X}paneel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .26s cubic-bezier(.2, .8, .2, 1); }
.${X}paneel > div { min-height: 0; overflow: hidden; opacity: 0; visibility: hidden; transition: opacity .22s ease, visibility 0s linear .22s; }
.${X}paneel[data-open] { grid-template-rows: 1fr; }
.${X}paneel[data-open] > div { opacity: 1; visibility: visible; transition-delay: 0s; }
.${X}uitleg { margin: 4px 0 0; padding: 12px 14px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); display: grid; gap: 8px; }
.${X}uitleg dl { margin: 0; display: grid; grid-template-columns: minmax(0, max-content) minmax(0, 1fr); gap: 4px 12px; font-size: .9rem; }
@container (max-width: 460px) { .${X}uitleg dl { grid-template-columns: minmax(0, 1fr); gap: 0; } .${X}uitleg dd { margin-bottom: 6px; } }
.${X}uitleg dt { color: var(--on-surface-variant); }
.${X}uitleg dd { margin: 0; overflow-wrap: anywhere; }
.${X}uitleg p { margin: 0; font-size: .86rem; color: var(--on-surface-variant); }

/* Variant: geweigerde klik leidt naar de reden */
.${X}wijsvak { position: relative; border-radius: 8px; }
.${X}wijsvak:focus-visible, .${X}wijsvak:focus { outline: 2px solid var(--secondary); outline-offset: 3px; }
.${X}schud { animation: ${X}schud .28s ease-in-out 1; }
@keyframes ${X}schud { 0%, 100% { transform: none; } 25% { transform: translateX(-3px); } 75% { transform: translateX(3px); } }
.${X}flits::after { content: ""; position: absolute; inset: -4px; border-radius: 12px; border: 2px solid var(--secondary); opacity: 0; pointer-events: none; animation: ${X}flits .7s ease-out 1; }
@keyframes ${X}flits { 0% { opacity: 0; } 25% { opacity: 1; } 100% { opacity: 0; } }

/* Variant: vooruitblik op de stappen */
.${X}stappen { list-style: none; margin: 4px 0 0; padding: 0; display: flex; flex-wrap: wrap; align-items: center; gap: 8px 6px; font-size: .86rem; color: var(--on-surface-variant); }
.${X}stap { display: inline-flex; align-items: center; gap: 8px; }
.${X}stap + .${X}stap::before { content: ""; width: 24px; border-top: 1px dashed var(--outline); margin-right: 2px; }
.${X}sn { width: 24px; height: 24px; border-radius: 50%; border: 1px solid var(--outline); display: grid; place-items: center; font-weight: 700; font-size: .75rem; color: var(--primary); background: var(--surface-lowest); }
.${X}voet { margin: 6px 0 0; font-size: .84rem; color: var(--on-surface-variant); }

/* Variant: statuswissel */
.${X}seg { margin: 0 0 4px; padding: 0; border: 0; min-width: 0; }
.${X}seg legend { padding: 0; margin-bottom: 6px; font-size: .78rem; font-weight: 700; color: var(--on-surface-variant); }
.${X}segrij { display: flex; flex-wrap: wrap; gap: 6px; }
.${X}seg label { position: relative; display: inline-flex; align-items: center; min-height: 44px; padding: 0 12px; border: 1px solid var(--outline); border-radius: 22px; background: var(--surface-lowest); color: var(--on-surface); font-size: .86rem; cursor: pointer; transition: background-color .18s ease, border-color .18s ease; }
.${X}seg input { position: absolute; inset: 0; opacity: 0; margin: 0; cursor: pointer; }
.${X}seg label:has(input:checked) { background: var(--surface-container); border-color: var(--primary); font-weight: 600; }
.${X}seg label:has(input:focus-visible) { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${X}pillenvak { display: grid; }
.${X}pillenvak > span.${X}pl { grid-area: 1 / 1; display: inline-flex; flex-wrap: wrap; gap: 6px; align-items: center; transition: opacity .2s ease; }
.${X}pl[data-uit] { opacity: 0; visibility: hidden; position: absolute; pointer-events: none; }
.${X}ikvak { display: inline-flex; width: 18px; overflow: hidden; transition: width .2s ease, opacity .2s ease; }
[data-aan] .${X}ikvak { width: 0; opacity: 0; margin-right: -8px; }
.${X}regio { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .24s cubic-bezier(.2, .8, .2, 1); }
.${X}regio[data-open] { grid-template-rows: 1fr; }
.${X}regio > div { min-height: 0; overflow: hidden; }

/* Variant: lichtvlek op de kop */
.${X}spot { position: relative; isolation: isolate; overflow: hidden; border: 1px solid var(--outline-variant); border-radius: 14px; padding: 16px; background: var(--surface-lowest); width: 100%; }
.${X}spot::before { content: ""; position: absolute; inset: 0; z-index: -1; background: radial-gradient(280px circle at var(--mx, 50%) var(--my, 30%), rgba(49, 107, 243, .13), transparent 70%); opacity: 0; transition: opacity .25s ease; }
.${X}spot:hover::before, .${X}spot:focus-within::before { opacity: 1; }

.${X}sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0; }
@media (prefers-reduced-motion: reduce) {
  .${X}balk, .${X}laag, .${X}paneel, .${X}paneel > div, .${X}regio, .${X}slotknop::before, .${X}slotknop .${N}beugel, .${X}rol, .${X}schud, .${X}flits::after { transition: none !important; animation: none !important; }
}
`;

export const js = `(() => {
  const NS = "${N}", XS = "${X}";
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const alle = (w, s) => Array.from(w.querySelectorAll(s));

  // Kop die bij scrollen loskomt: alleen de scrollstand lezen, daarna één klasse zetten.
  document.addEventListener("scroll", (e) => {
    const s = e.target;
    if (!s || !s.matches || !s.matches("[data-uk-scroll]") || s._ukRaf) return;
    s._ukRaf = requestAnimationFrame(() => { s._ukRaf = 0; s.classList.toggle(XS + "los", s.scrollTop > 90); });
  }, { capture: true, passive: true });

  // Slot dat opengaat.
  const zetSlot = (fig, aan) => {
    const knop = fig.querySelector("[data-uk-inst]");
    const wissel = fig.querySelector("[data-uk-actie=oplos]");
    const uitkomst = fig.querySelector("[data-uk-uitkomst]");
    fig.toggleAttribute("data-aan", aan);
    knop.disabled = !aan;
    if (aan) knop.removeAttribute("aria-describedby"); else knop.setAttribute("aria-describedby", fig.dataset.ukReden);
    alle(fig, "[data-uk-laag]").forEach((l) => l.toggleAttribute("data-uit", (l.dataset.ukLaag === "aan") !== aan));
    if (wissel) wissel.setAttribute("aria-pressed", String(aan));
    if (uitkomst) uitkomst.textContent = aan ? "Installeren is nu mogelijk. U beslist zelf wanneer." : "";
  };

  // Redenen met teller.
  const zetTeller = (fig) => {
    const open = alle(fig, "[data-uk-reden]").filter((r) => !r.hasAttribute("data-klaar")).length;
    const getal = fig.querySelector("[data-uk-getal]");
    const sr = fig.querySelector("[data-uk-srtel]");
    if (getal.textContent !== String(open)) {
      getal.textContent = String(open);
      getal.classList.remove(XS + "rol"); void getal.offsetWidth; getal.classList.add(XS + "rol");
    }
    if (sr) sr.textContent = open === 1 ? " (1 reden)" : " (" + open + " redenen)";
    const uitkomst = fig.querySelector("[data-uk-uitkomst]");
    if (uitkomst) uitkomst.textContent = open === 0 ? "" : open === 1 ? "Nog 1 reden: installeren blijft uit." : "Nog " + open + " redenen: installeren blijft uit.";
  };

  // Statuswissel.
  const STAND = {
    te: { aan: true, laag: "", pillen: "", regio: false },
    blok: { aan: false, laag: "blok", pillen: "", regio: true },
    geinst: { aan: false, laag: "", pillen: "geinst", regio: false },
    intrek: { aan: false, laag: "intrek", pillen: "intrek", regio: true },
  };
  const zetStand = (fig, naam) => {
    const st = STAND[naam];
    const knop = fig.querySelector("[data-uk-inst]");
    fig.toggleAttribute("data-aan", st.aan);
    knop.disabled = !st.aan;
    if (naam === "blok") knop.setAttribute("aria-describedby", fig.dataset.ukReden); else knop.removeAttribute("aria-describedby");
    alle(fig, "[data-uk-pl]").forEach((p) => p.toggleAttribute("data-uit", p.dataset.ukPl !== st.pillen));
    alle(fig, "[data-uk-laag]").forEach((l) => l.toggleAttribute("data-uit", l.dataset.ukLaag !== st.laag));
    const regio = fig.querySelector("[data-uk-regio]");
    if (regio) regio.toggleAttribute("data-open", st.regio);
    const uitkomst = fig.querySelector("[data-uk-uitkomst]");
    if (uitkomst) uitkomst.textContent = "";
  };

  document.addEventListener("click", (e) => {
    const doel = e.target.closest ? e.target.closest("[data-uk-actie]") : null;
    if (!doel) return;
    const fig = doel.closest("[data-uk]");
    if (!fig) return;
    const actie = doel.dataset.ukActie;
    const soort = fig.dataset.uk;
    if (actie === "oplos") zetSlot(fig, doel.getAttribute("aria-pressed") !== "true");
    else if (actie === "inst") {
      if (doel.getAttribute("aria-disabled") === "true") {
        // Geweigerde klik: korte schud, de reden krijgt de focus en een rand die kort oplicht.
        const reden = fig.querySelector("[data-uk-wijs]");
        if (!rustig) {
          doel.classList.remove(XS + "schud"); void doel.offsetWidth; doel.classList.add(XS + "schud");
          if (reden) { reden.classList.remove(XS + "flits"); void reden.offsetWidth; reden.classList.add(XS + "flits"); }
        }
        if (reden) reden.focus({ preventScroll: true });
        return;
      }
      const uitkomst = fig.querySelector("[data-uk-uitkomst]");
      if (uitkomst && (soort === "slot" || soort === "wissel" || soort === "scroll")) uitkomst.textContent = "In de app opent hier stap 1 van 2: Toestaan. In dit voorbeeld wordt niets geïnstalleerd.";
    } else if (actie === "vernieuw") {
      const rij = doel.closest("[data-uk-reden]");
      if (!rij) return;
      rij.setAttribute("data-klaar", "");
      alle(rij, "[data-uk-klaarpil]").forEach((p) => { p.hidden = false; });
      doel.hidden = true;
      zetTeller(fig);
      const tekst = rij.querySelector("[data-uk-redentekst]");
      if (tekst) tekst.focus({ preventScroll: true });
    } else if (actie === "meer") {
      const open = doel.getAttribute("aria-expanded") !== "true";
      doel.setAttribute("aria-expanded", String(open));
      const paneel = fig.querySelector("#" + doel.getAttribute("aria-controls"));
      if (paneel) paneel.toggleAttribute("data-open", open);
    }
  });

  document.addEventListener("change", (e) => {
    const r = e.target;
    if (!r.matches || !r.matches("[data-uk-stand]")) return;
    const fig = r.closest("[data-uk=wissel]");
    if (fig) zetStand(fig, r.value);
  });

  // Opnieuw afspelen: elke variant terug naar zijn beginstand.
  document.addEventListener("im-herspeel", (e) => {
    alle(e.target, "[data-uk]").forEach((fig) => {
      const soort = fig.dataset.uk;
      if (soort === "slot") zetSlot(fig, false);
      else if (soort === "teller") {
        alle(fig, "[data-uk-reden]").forEach((r) => {
          r.removeAttribute("data-klaar");
          alle(r, "[data-uk-klaarpil]").forEach((p) => { p.hidden = true; });
          alle(r, "[data-uk-actie=vernieuw]").forEach((b) => { b.hidden = false; });
        });
        zetTeller(fig);
      } else if (soort === "uitleg") {
        alle(fig, "[data-uk-actie=meer]").forEach((b) => b.setAttribute("aria-expanded", "false"));
        alle(fig, "[data-uk-paneel]").forEach((p) => p.removeAttribute("data-open"));
      } else if (soort === "wissel") {
        const eerste = fig.querySelector("[data-uk-stand=te]");
        if (eerste) eerste.checked = true;
        zetStand(fig, "te");
      } else if (soort === "scroll") {
        const s = fig.querySelector("[data-uk-scroll]");
        if (!s) return;
        s.scrollTop = 0;
        const u = fig.querySelector("[data-uk-uitkomst]");
        if (u) u.textContent = "";
        if (!rustig) setTimeout(() => s.scrollTo({ top: 170, behavior: "smooth" }), 350);
      }
    });
  });
})();`;

export const sectie = {
  titel: "Detailkop van een uitbreiding",
  doel: "De kop van de detailpagina van één uitbreiding in de winkel: een terugknop, de naam met pillen (*Ingetrokken*, *Geïnstalleerd*, *Update beschikbaar*), de uitgever, het niveau, de gevarenklasse, de versie in een vaste letter, de datum van de laatste beoordeling en de knop *Installeren in {administratie}*. Die knop staat uit, met een slot en een lijst redenen, zolang er blokkades zijn, het privacylabel ontbreekt, de uitbreiding is ingetrokken of al geïnstalleerd is; de redenen staan in een melding waar de knop met `aria-describedby` naar wijst. Installeren is altijd een handeling van een mens: de knop opent alleen de stappen *Toestaan* en *Installeren*. Bestaand in de app (apps/web/src/paginas/winkel/WinkelDetail.tsx, functie DetailInhoud; `WinkelDetail` is het enige export), nog niet in packages/ui en tot nu zonder catalogussectie. Het staat in 1 bestand; andere detailpagina's bouwen hun eigen kop met een eigen h1 (bijvoorbeeld apps/web/src/paginas/dossier/DossierDetail.tsx en apps/web/src/paginas/FactuurPagina.tsx). Het onderscheidt zich van de Paginakop (generiek, zonder uitleg bij een uitgeschakelde hoofdactie) en van de uitbreidingstegel (de kaart in de lijst). De velden *waardering* en *gebruik* zijn in de gegevens aanwezig maar nog niet gebouwd; ze staan hier dus niet in beeld, en de recensies bestaan nog niet (alleen een uitleg).",
  kandidaat: false,
  bronbestand: "apps/web/src/paginas/winkel/WinkelDetail.tsx",
  exports: ["WinkelDetail"],
  props: [
    ["administratieId", "number", "Verplicht (WinkelDetail). De administratie waarvoor het detail wordt opgehaald."],
    ["administratieNaam", "string", "Verplicht. Staat in de knop: *Installeren in {administratie}*."],
    ["uitbreidingId", "string", "Verplicht (WinkelDetail). Welke uitbreiding; het detail komt via de poort `uitbreidingenDetail`."],
    ["onTerug", "() => void", "Verplicht (WinkelDetail). De tekstknop *Terug naar de winkel*, in een `nav` met label *Waar u bent*."],
    ["onInstalleer", "(versie: string) => void", "Verplicht. Krijgt de versie van de kaart; de knop is alleen actief als `magInstalleren`, geen blokkades, wel een privacylabel, niet ingetrokken en nog niet geïnstalleerd."],
    ["detail (DetailInhoud)", "UitbreidingDetail", "Intern component. Kaart (naam, uitgever, niveau, hoogste klasse, versie, beoordeeld op, ingetrokken, installatie, update), `blokkades`, `privacylabel`, `magInstalleren`, `labelMelding`, `versies`."],
    ["Toestanden", "laden · geen recht · fout · inhoud", "Laden: skelet in een `Laden`-gebied. Geen recht (`geweigerd`): kaart met slot en *U mag dit niet bekijken of beheren*. Andere fout: `LaadFout` met opnieuw proberen. Inhoud: de kop en de melding(en) hierboven."],
    ["Pillen", "Ingetrokken · Geïnstalleerd · Update beschikbaar", "Statuslabels naast de naam. Ingetrokken geeft daarnaast een kritieke melding met de datum, of zonder datum de korte tekst."],
    ["Redenen", "detail.blokkades + ontbrekend privacylabel", "Staan als lijst in een melding (toon *aandacht*, bij ontbrekend recht *info*) met titel *Installeren is niet mogelijk* of, onder het minimum voor uw versie, *Niet beschikbaar voor uw versie*."],
    ["Indeling", "xl:grid-cols-[2fr_1fr]", "Onder de kop links het privacylabel en de versies, rechts *Over deze uitbreiding* en de recensies; op smalle breedte alles onder elkaar."],
  ],
  staten: [
    staat("Te installeren", pagina(kop({ s: "te" })), "De knop is actief: een mens mag installeren. Dat opent de stappen *Toestaan* en *Installeren*; er wordt niets automatisch geïnstalleerd of bijgewerkt. Onder de kop staan de plekken van het privacylabel, de versietabel en *Over deze uitbreiding* (eigen componenten); vanaf een brede kolom staan ze naast elkaar (in de app `xl:grid-cols-[2fr_1fr]`, hier een containerquery). In de app is de naam een `h1`; in de catalogus een `h4`."),
    staat("Geblokkeerd met redenen", kop({ s: "blok" }), "De knop is uit, met een slot, en `aria-describedby` wijst naar de melding met de redenen (de blokkades van de catalogus en een ontbrekend privacylabel). De melding noemt wat er mis is; wat de gebruiker kan doen staat in de reden zelf."),
    staat("Al geïnstalleerd, update beschikbaar", kop({ s: "geinst" }), "De pillen *Geïnstalleerd* en *Update beschikbaar* staan naast de naam; de knop is uit en er is geen melding. De kop zelf biedt geen bijwerkactie. In de code wijst `aria-describedby` alleen naar een melding als er redenen zijn; bij een installatie zonder melding bestaat die verwijzing dan niet (zie de verbeterpunten)."),
    staat("Ingetrokken", kop({ s: "intrek" }), "Een kritieke pil en een kritieke melding met de datum (*Deze uitbreiding is ingetrokken op …*). Zonder datum staat er de korte tekst zonder datum. De knop is uit; een ingetrokken uitbreiding kan niet meer worden geïnstalleerd."),
    staat("Laden (skelet)", `<div class="${N}kop">${terugNav}<div role="status" aria-live="polite" aria-busy="true"><span class="sr-only">De catalogus wordt opgehaald…</span><div class="skeleton ${N}sk1"></div><div class="skeleton ${N}sk2"></div></div></div>`, "De terugknop staat er al; daaronder een skelet in de maat van de kop en van de inhoud, in een gebied dat het laden aankondigt (`role=status`, `aria-busy`)."),
    staat("Geen recht (slot)", `<div class="${N}kop">${terugNav}<div class="card"><div class="${N}leeg"><span class="${N}leegicoon" aria-hidden="true">${ico.slot}</span><h5>U mag dit niet bekijken of beheren</h5><p>Uw rol heeft hier geen recht voor. Vraag de eigenaar van de administratie om het recht Uitbreidingen — Beheren of Gebruiken.</p></div></div></div>`, "Bij de foutcode `geweigerd` toont de pagina geen kop, maar een lege toestand met een slot. Andere fouten tonen de laadfout met *Opnieuw proberen*."),
    staat("Telefoonbreedte (320 px)", `<div class="${N}telefoon">${kop({ s: "blok" })}</div>`, "Alles staat onder elkaar. *Voorstel:* de knop wordt volle breedte en de gegevens lopen als lijst; de code toont de knop nu op zijn natuurlijke breedte met de gegevens als doorlopende rij. De aanraakdoelen zijn 44 px hoog."),
  ],
  verbeterpunten: [
    "Voorstel: de kop als gedeeld component in packages/ui (naam, pillen, metadata, hoofdactie met uitleg bij uit), zodat andere detailpagina's de uitleg bij een uitgeschakelde hoofdactie niet opnieuw bouwen.",
    "Voorstel: `aria-describedby` alleen zetten als de verwijzing bestaat. Nu wordt het gezet zodra er redenen zijn, ook bij een al geïnstalleerde of ingetrokken uitbreiding, terwijl het blok met de redenen dan niet wordt getoond (de verwijzing wijst dan nergens naartoe).",
    "Voorstel: een uitgeschakelde knop met `aria-disabled` in plaats van `disabled`, zodat toetsenbord- en schermlezergebruikers erop kunnen komen en bij een klik naar de reden worden geleid; op smalle breedte de knop volle breedte en de metadata als lijst.",
  ],
};

const wissel = (tekst, pressed = false) => `<button type="button" class="btn btn-secondary" data-uk-actie="oplos" aria-pressed="${pressed}">${tekst}</button>`;

// 1. Standaard: kop die bij scrollen loskomt.
const scrollKop = () => {
  const kid = nieuwId("sk");
  const vul = `<div class="${N}grid">${stub("Privacylabel (eigen component)", 4)}${stub("Versies (tabel)", 3)}${stub("Over deze uitbreiding", 4)}</div>`;
  return `<div class="${X}breed" data-uk="scroll" style="width:100%"><div class="${X}scroll" data-uk-scroll tabindex="0" role="region" aria-label="Voorbeeldpagina van een uitbreiding; scroll om de kop los te zien komen">
<div class="${X}vast"><div class="${X}balk"><span class="${X}balknaam">${NAAM}</span><button type="button" class="btn btn-primary ${N}inst" data-uk-actie="inst" aria-label="Installeren in ${ADMIN}"><span>Installeren</span><span class="${X}lang">&nbsp;in ${ADMIN}</span></button></div></div>
<div class="${X}inhoud">${kop({ s: "te", id: kid })}${vul}</div></div><p class="${X}hint">Scroll in het kader: de naam en de installeerknop blijven in beeld.</p><p class="${X}uitkomst" data-uk-uitkomst aria-live="polite"></p></div>`;
};

// 2. Accent: slot dat opengaat.
const slotKop = () => {
  const kid = nieuwId("sl");
  const rid = `${kid}-r`;
  const knopHtml = `<button type="button" class="btn btn-primary ${N}inst ${X}slotknop" data-uk-actie="inst" data-uk-inst disabled aria-describedby="${rid}">${ico.slot}<span>Installeren in ${ADMIN}</span></button>`;
  const lagen = `<div class="${X}lagen">
<div class="${X}laag" data-uk-laag="uit" id="${rid}">${melding({ toon: "aandacht", titel: "Installeren is niet mogelijk", binnen: redenLijst() })}</div>
<div class="${X}laag" data-uk-laag="aan" data-uit>${melding({ toon: "succes", titel: "Installeren is nu mogelijk", binnen: "De blokkade is opgeheven. Installeren begint pas als u het zelf kiest.", rol: false })}</div></div>`;
  return `<div data-uk="slot" data-uk-reden="${rid}" style="width:100%">${kop({ s: "te", id: kid, terug: false, meldingen: lagen, instAttr: "" }).replace(/<button type="button" class="btn btn-primary [^"]*"[^>]*data-uk-inst[^>]*>[\s\S]*?<\/button>/, knopHtml)}
<div class="${X}bedien">${wissel("Voorbeeld: blokkade opgelost")}</div><p class="${X}uitkomst" data-uk-uitkomst aria-live="polite"></p></div>`;
};

// 3. Redenen met teller.
const tellerKop = () => {
  const kid = nieuwId("tl");
  const rid = `${kid}-r`;
  const reden = (nr, tekst, actie) => `<li class="${X}reden" data-uk-reden><span class="${X}nr" aria-hidden="true"><span>${nr}</span>${ico.vink}</span><p class="${X}redentekst" data-uk-redentekst tabindex="-1">${tekst} <span class="badge badge-succes" data-uk-klaarpil hidden>Opgelost</span></p>${actie ? `<button type="button" class="btn btn-text" data-uk-actie="vernieuw">Catalogus vernieuwen</button>` : ""}</li>`;
  const meld = `<div id="${rid}">${melding({ toon: "aandacht", titel: "Installeren is niet mogelijk", binnen: `<ol class="${X}lijst">${reden(1, REDEN_CATALOGUS, true)}${reden(2, REDEN_LABEL, false)}</ol>` })}</div>`;
  const plus = `<span class="${X}teller" aria-hidden="true"><span class="${X}getal" data-uk-getal>2</span></span><span class="${X}sr" data-uk-srtel> (2 redenen)</span>`;
  return `<div data-uk="teller" style="width:100%">${kop({ s: "blok", id: kid, terug: false, knopPlus: plus, meldingen: meld })}<p class="${X}uitkomst" data-uk-uitkomst aria-live="polite">Nog 2 redenen: installeren blijft uit.</p></div>`;
};

// 4. Beoordeling klapt uit.
const uitleg = () => {
  const kid = nieuwId("ul");
  const pid = `${kid}-p`;
  const plus = `<button type="button" class="${X}meer" data-uk-actie="meer" aria-expanded="false" aria-controls="${pid}"><span>Meer over de beoordeling</span>${ico.omlaag}</button>`;
  const paneel = `<div class="${X}paneel" id="${pid}" data-uk-paneel><div><div class="${X}uitleg"><dl><dt>Niveau</dt><dd>Gecontroleerd</dd><dt>Gevarenklasse</dt><dd>Hoog</dd><dt>Laatste beoordeling</dt><dd><span class="${N}datum">12-11-2026</span></dd></dl><p>Aantallen en waarderingen zeggen iets over nut, niets over veiligheid. Kijk voor veiligheid naar het niveau en de rechten.</p></div></div></div>`;
  return `<div data-uk="uitleg" style="width:100%">${kop({ s: "te", id: kid, terug: false, onder: paneel, metaPlus: plus })}</div>`;
};

// 5. Geweigerde klik leidt naar de reden.
const weiger = () => {
  const kid = nieuwId("wg");
  const rid = `${kid}-r`;
  const meld = `<div id="${rid}" class="${X}wijsvak" tabindex="-1" data-uk-wijs>${melding({ toon: "aandacht", titel: "Installeren is niet mogelijk", binnen: redenLijst() })}</div>`;
  return `<div data-uk="weiger" style="width:100%">${kop({ s: "blok", id: kid, terug: false, aria: true, meldingen: meld })}<p class="${X}voet">Kies de knop: de reden krijgt de focus. De knop blijft bereikbaar met het toetsenbord.</p></div>`;
};

// 6. Vooruitblik op de stappen.
const stappen = () => {
  const kid = nieuwId("st");
  const onder = `<ol class="${X}stappen" aria-label="Stappen van het installeren"><li class="${X}stap"><span class="${X}sn" aria-hidden="true">1</span><span>Toestaan</span></li><li class="${X}stap"><span class="${X}sn" aria-hidden="true">2</span><span>Installeren</span></li></ol><p class="${X}voet">Eerst ziet u wat de uitbreiding mag zien en doen. Pas na Installeren wordt zij aan uw administratie toegevoegd.</p>`;
  return `<div style="width:100%">${kop({ s: "te", id: kid, terug: false, onder })}</div>`;
};

// 7. Statuswissel in de kop.
const statuswissel = () => {
  const kid = nieuwId("sw");
  const rid = `${kid}-r`;
  const naam = `${N}sw${teller}`;
  const optie = (w, t, aan) => `<label><input type="radio" name="${naam}" value="${w}" data-uk-stand="${w}"${aan ? " checked" : ""}><span>${t}</span></label>`;
  const keuze = `<fieldset class="${X}seg"><legend>Voorbeeldstand van de uitbreiding</legend><div class="${X}segrij">${optie("te", "Te installeren", true)}${optie("blok", "Geblokkeerd", false)}${optie("geinst", "Geïnstalleerd", false)}${optie("intrek", "Ingetrokken", false)}</div></fieldset>`;
  const pillenvak = `<span class="${X}pillenvak"><span class="${X}pl" data-uk-pl="geinst" data-uit>${pil("succes", "Geïnstalleerd", "vink")}${pil("info", "Update beschikbaar", "info")}</span><span class="${X}pl" data-uk-pl="intrek" data-uit>${pil("kritiek", "Ingetrokken", "kruis")}</span></span>`;
  const lagen = `<div class="${X}regio" data-uk-regio><div><div class="${X}lagen">
<div class="${X}laag" data-uk-laag="blok" data-uit id="${rid}">${melding({ toon: "aandacht", titel: "Installeren is niet mogelijk", binnen: redenLijst() })}</div>
<div class="${X}laag" data-uk-laag="intrek" data-uit>${melding({ toon: "kritiek", label: "Ingetrokken", titel: INGETROKKEN })}</div></div></div></div>`;
  const knopHtml = `<button type="button" class="btn btn-primary ${N}inst ${X}slotknop" data-uk-actie="inst" data-uk-inst><span class="${X}ikvak">${ico.slot}</span><span>Installeren in ${ADMIN}</span></button>`;
  const html = kop({ s: "te", id: kid, terug: false, pillenPlus: pillenvak, meldingen: lagen }).replace(/<button type="button" class="btn btn-primary [^"]*"[^>]*data-uk-inst[^>]*>[\s\S]*?<\/button>/, knopHtml);
  return `<div data-uk="wissel" data-uk-reden="${rid}" data-aan style="width:100%">${keuze}${html}<p class="${X}uitkomst" data-uk-uitkomst aria-live="polite"></p></div>`;
};

// 8. Lichtvlek op de kop.
const spot = () => `<div class="${X}spot" data-im-spot>${kop({ s: "blok", terug: false })}</div>`;

export const varianten = [
  variant("Kop die bij scrollen loskomt", scrollKop(), "Standaard (familie *optillen*): in rust beweegt niets; pas bij scrollen komt een compacte balk met de naam en de installeerknop los (200 ms, alleen `transform` en `opacity`), zodat de hoofdactie bereikbaar blijft. Dezelfde regel als de Paginakop. De balk is met het toetsenbord bereikbaar zodra hij zichtbaar is; op smalle breedte staat er *Installeren* en blijft de naam leesbaar."),
  variant("Slot dat opengaat", slotKop(), "Accent (familie *toestand*): valt de blokkade weg, dan gaat het slot open, kleurt de knop zacht om naar primair en vloeit de melding op dezelfde plek over (250 ms). Kies *Voorbeeld: blokkade opgelost*. Installeren begint daarna nog steeds pas met een klik van een mens."),
  variant("Redenen met teller", tellerKop(), "Familie *getal*: de knop toont hoeveel redenen er nog zijn en de redenen zijn genummerd. Kies *Catalogus vernieuwen* bij de eerste reden: het nummer wordt een vinkje en de teller rolt naar 1. De tweede reden kan de gebruiker niet zelf oplossen, dus de knop blijft uit."),
  variant("Beoordeling klapt uit", uitleg(), "Familie *uitklappen*: *Meer over de beoordeling* laat in één vloeiende beweging het niveau, de gevarenklasse en de datum van de laatste beoordeling zien, met de regel dat aantallen en waarderingen iets zeggen over nut en niets over veiligheid. Bedienbaar met toetsenbord (`aria-expanded`, `aria-controls`)."),
  variant("Geweigerde klik leidt naar de reden", weiger(), "Familie *fout*: de knop is `aria-disabled` in plaats van `disabled`, dus bereikbaar met het toetsenbord. Een klik schudt hem kort (280 ms), geeft de reden de focus en laat haar rand kort oplichten; zonder bewegingsvoorkeur blijft alleen de focus. Kies *Installeren in …*."),
  variant("Vooruitblik op de stappen", stappen(), "Familie *invoerhulp*, zonder beweging: onder de knop staan de twee stappen die erna komen, *Toestaan* en *Installeren*, met één zin dat er pas wordt geïnstalleerd na Installeren. Zo is vooraf duidelijk dat de knop niets in één klik doet."),
  variant("Statuswissel in de kop", statuswissel(), "Familie *toestand*: wisselt de status, dan vloeien de pillen, het slot in de knop en de melding op dezelfde plek over in plaats van te verdwijnen en terug te komen. Kies een *Voorbeeldstand*; een echte status volgt altijd uit de gegevens, nooit uit een klik van de gebruiker."),
  variant("Lichtvlek op de kop", spot(), "Decoratief accent (familie *sfeer*): een zachte blauwe lichtvlek volgt de aanwijzer over de kop; met het toetsenbord of een tik is zij er ook. Alleen `opacity` beweegt. Volgens het bewegingsbudget nooit een standaard en niet voor invoer- of boekschermen."),
];
