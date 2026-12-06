// Detailpaneel (rechterpaneel van de vaste indeling): zeven toestanden en acht immersieve varianten.
// Bestaand component in apps/web/src/app/Frame.tsx (nog niet in packages/ui). De figuren tonen het paneel in een
// afgebakend mini-appkader (container query: naast de inhoud vanaf 600 px kaderbreedte, anders eronder).
// Alle beweging gebruikt transform of opacity; alleen "Inhoud schuift mee" animeert de rastersporen van het kader.
import { variant, staat } from "../runtime.mjs";

const PAD = {
  info: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16v-4M12 8h.01",
  kruis: "M6 6l12 12M18 6L6 18",
  paneel: "M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM15 3v18M10 15l-3-3 3-3",
};
const ic = (n, k = "") => `<svg class="nw-dp-i${k}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${PAD[n]}"/></svg>`;

const EUR = (b) => `€ ${b}`;
const REGELS = [
  ["Naam", "Bakkerij De Gouden Korst B.V."],
  ["Soort", "Besloten vennootschap"],
  ["Uw rol", "Eigenaar"],
  ["Opslag", "Op deze computer, versleuteld"],
  ["Cijfers berekend op", "25-11-2026"],
];
const ACTIVITEIT = [
  ["25-11-2026", "Boeking 2026-0388 goedgekeurd door Sanne"],
  ["24-11-2026", "Bankafschrift geïmporteerd: 42 mutaties"],
  ["21-11-2026", "Factuur 2026-0143 verstuurd na bevestiging"],
  ["20-11-2026", "Voorstel van de assistent afgewezen"],
  ["19-11-2026", "Debiteur Studio Noord toegevoegd"],
  ["17-11-2026", "Periode oktober afgesloten"],
  ["14-11-2026", "Factuur 2026-0142 aangemaakt als concept"],
  ["12-11-2026", "Nieuwe scan ontvangen via de telefoon"],
  ["10-11-2026", "Rekeningschema bijgewerkt"],
];

const dl = (regels = REGELS) =>
  `<dl class="nw-dp-dl">${regels.map(([t, d], i) => `<div><dt>${t}</dt><dd data-dp-v="${i}">${d}</dd></div>`).join("")}</dl>`;
const activiteit = () =>
  `<h3 class="nw-dp-sub nw-dp-sub2">Recente activiteit</h3><ol class="nw-dp-act">${ACTIVITEIT.map(([d, t]) => `<li><time>${d}</time> ${t}</li>`).join("")}</ol>`;

const kaart = (inner, kop = "Administratie") => `<div class="nw-dp-kaart"><h3 class="nw-dp-sub">${kop}</h3>${inner}</div>`;

const skelet = (k = "") =>
  `<div class="nw-dp-skel${k}" aria-hidden="true"><i style="width:38%"></i><i style="width:82%"></i><i style="width:30%"></i><i style="width:64%"></i><i style="width:34%"></i><i style="width:74%"></i><i style="width:28%"></i><i style="width:52%"></i></div>`;

/** Het paneel zelf. `pre` maakt de id's uniek per figuur. */
const paneel = (pre, o = {}) => {
  const { lang = false, laden = false, verborgen = false, inhoud, klasse = "", voor = "", kopExtra = "", esc = true } = o;
  const midden = inhoud ?? kaart(dl() + (lang ? activiteit() : ""));
  return `<aside class="nw-dp-paneel${klasse}" id="${pre}-p" aria-labelledby="${pre}-t" data-dp-paneel${verborgen ? " hidden" : ""}${lang ? ' tabindex="0"' : ""}${laden ? ' aria-busy="true"' : ""}>${voor}<div class="nw-dp-kop"><h2 id="${pre}-t" class="nw-dp-titel" tabindex="-1">${ic("info", " nw-dp-i-blauw")}Details</h2>${kopExtra}<button type="button" class="nw-dp-sluit" data-dp-sluit aria-label="Paneel sluiten" title="Paneel sluiten">${ic("kruis")}</button></div><div class="nw-dp-inhoud" data-dp-inhoud>${midden}</div>${esc ? `<p class="nw-dp-esc">Druk op <kbd>Esc</kbd> om het paneel te sluiten</p>` : ""}</aside>`;
};

const hoofd = (pre) =>
  `<div class="nw-dp-main" role="group" aria-label="Pagina-inhoud (voorbeeld)"><h3 class="nw-dp-h">Overzicht</h3><div class="nw-dp-tegels"><div><span>Omzet dit jaar</span><b>${EUR("84.210,50")}</b></div><div><span>Openstaand</span><b>${EUR("6.480,25")}</b></div><div><span>Te beoordelen</span><b>4 voorstellen</b></div></div><div class="nw-dp-regels" aria-hidden="true"><i></i><i></i><i></i></div></div>`;

/** Het mini-appkader: bovenbalk met de knop, inhoud en paneel. */
const app = (pre, o = {}) => {
  const { open = true, klasse = "", kader = "", attrs = "", paneelOpties = {}, midden = hoofd(pre), geenPaneel = false, balk = "Overzicht", voor = "" } = o;
  const knop = geenPaneel
    ? ""
    : `<button type="button" class="nw-dp-toon" data-dp-toon aria-label="Details tonen"${open ? " hidden" : ""}>${ic("paneel")}<span>Details tonen</span></button>`;
  const p = geenPaneel ? "" : paneel(pre, { verborgen: !open, ...paneelOpties });
  return `<div class="nw-dp-kader${kader}"><div class="nw-dp-app${klasse}" data-dp-app data-open="${open}"${attrs}><div class="nw-dp-balk"><span class="nw-dp-pagina">${balk}</span>${knop}</div><div class="nw-dp-body">${midden}${voor}${p}</div></div></div>`;
};

const lijstHoofd = (pre) => {
  const rij = (i, nr, klant, b, status, datum, wijz, aan) =>
    `<li><button type="button" class="nw-dp-keuze" data-dp-kies="Factuur ${nr}|${klant}|${datum}|${EUR(b)}|${status}|${wijz}" aria-pressed="${aan}"><span class="nw-dp-keuze-t"><b>${nr}</b><span>${klant}</span></span><span class="nw-dp-keuze-b">${EUR(b)}</span></button></li>`;
  return `<div class="nw-dp-main" role="group" aria-label="Facturen (voorbeeld)"><h3 class="nw-dp-h">Facturen</h3><ul class="nw-dp-keuzes">${rij(0, "2026-0142", "Bakkerij Van Dam", "1.234,56", "Openstaand", "14-11-2026", "20-11-2026", true)}${rij(1, "2026-0143", "Studio Noord", "860,00", "Betaald", "16-11-2026", "21-11-2026", false)}${rij(2, "2026-0144", "Fietsenmaker Jansen", "2.450,75", "Concept", "19-11-2026", "24-11-2026", false)}</ul><p class="nw-dp-sr" role="status" data-dp-live></p></div>`;
};
const FACTUUR = [
  ["Klant", "Bakkerij Van Dam"],
  ["Factuurdatum", "14-11-2026"],
  ["Bedrag", EUR("1.234,56")],
  ["Status", `<span class="badge badge-aandacht" data-dp-v="4">Openstaand</span>`],
  ["Laatst gewijzigd", "20-11-2026"],
];
const factuurDl = () =>
  `<dl class="nw-dp-dl">${FACTUUR.map(([t, d], i) => `<div><dt>${t}</dt><dd${i === 3 ? "" : ` data-dp-v="${i + 1}"`}>${d}</dd></div>`).join("")}</dl>`;

const GREEP = (pre) =>
  `<div class="nw-dp-greep" role="separator" tabindex="0" aria-orientation="vertical" aria-label="Breedte van het paneel aanpassen" aria-controls="${pre}-p" aria-valuemin="200" aria-valuemax="360" aria-valuenow="264" aria-valuetext="264 pixels breed" data-dp-greep></div>`;

export const css = `
.states > .state:has(.nw-dp-vol), .im-grid > .im-state:has(.nw-dp-vol) { grid-column: 1 / -1; }
.nw-dp-sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
.nw-dp-kader { container-type: inline-size; width: 100%; min-width: 0; max-width: 100%; }
.nw-dp-smal { width: min(100%, 320px); }
.nw-dp-app { display: flex; flex-direction: column; height: 460px; max-width: 100%; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface); overflow: hidden; }
.nw-dp-i { width: 18px; height: 18px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.nw-dp-i-blauw { color: var(--primary); }
.nw-dp-balk { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 52px; padding: 4px 12px; border-bottom: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.nw-dp-pagina { flex: 1; min-width: 0; font-weight: 700; font-size: .9rem; overflow-wrap: anywhere; }
.nw-dp-toon { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 44px; min-width: 44px; padding: 0 12px; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-size: .85rem; font-weight: 600; cursor: pointer; }
.nw-dp-toon:hover { background: var(--surface-low); }
.nw-dp-smal .nw-dp-toon span { display: none; }
.nw-dp-toon[hidden], .nw-dp-paneel[hidden] { display: none !important; }
.nw-dp-body { position: relative; display: flex; flex-direction: column; flex: 1; min-height: 0; min-width: 0; }
.nw-dp-main { flex: 1; min-height: 0; min-width: 0; overflow: hidden; padding: 14px; }
.nw-dp-h { margin: 0 0 10px; font-size: 1rem; }
.nw-dp-tegels { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(120px, 100%), 1fr)); gap: 8px; }
.nw-dp-tegels > div { display: flex; flex-direction: column; gap: 2px; min-width: 0; padding: 8px 10px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); font-size: .78rem; color: var(--on-surface-variant); }
.nw-dp-tegels b { font-size: .9rem; color: var(--on-surface); white-space: nowrap; }
.nw-dp-regels { display: grid; gap: 8px; margin-top: 14px; }
.nw-dp-regels i { display: block; height: 10px; border-radius: 5px; background: var(--surface-container); }
.nw-dp-regels i:nth-child(2) { width: 80%; } .nw-dp-regels i:nth-child(3) { width: 58%; }
.nw-dp-paneel { flex: none; max-height: 45%; display: flex; flex-direction: column; min-width: 0; padding: 14px; overflow-y: auto; border-top: 1px solid var(--outline-variant); background: var(--surface-lowest); overflow-wrap: anywhere; }
.nw-dp-paneel:focus-visible { outline-offset: -3px; }
.nw-dp-kop { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 12px; padding-bottom: 8px; border-bottom: 1px solid var(--outline-variant); }
.nw-dp-titel { display: flex; align-items: center; gap: 8px; margin: 0; font-size: 1rem; font-weight: 700; }
.nw-dp-sluit { display: inline-flex; align-items: center; justify-content: center; flex: none; width: 44px; height: 44px; margin: -6px -8px -6px 0; padding: 0; border: 0; border-radius: 6px; background: transparent; color: var(--on-surface-variant); cursor: pointer; }
.nw-dp-sluit:hover { background: var(--surface-low); }
.nw-dp-inhoud { flex: 1; min-width: 0; }
.nw-dp-kaart { padding: 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); }
.nw-dp-sub { margin: 0 0 10px; font-size: .7rem; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: var(--on-surface-variant); }
.nw-dp-sub2 { margin-top: 16px; }
.nw-dp-dl { display: grid; gap: 10px; margin: 0; }
.nw-dp-dl dt { font-size: .8rem; color: var(--on-surface-variant); }
.nw-dp-dl dd { margin: 0; }
.nw-dp-act { margin: 0; padding: 0; list-style: none; display: grid; gap: 8px; font-size: .85rem; }
.nw-dp-act time { display: block; font-size: .75rem; color: var(--on-surface-variant); }
.nw-dp-esc { margin: 12px 0 0; padding-top: 8px; border-top: 1px solid var(--outline-variant); text-align: center; font-size: .78rem; color: var(--on-surface-variant); }
.nw-dp-esc kbd { padding: 1px 5px; border: 1px solid var(--outline); border-radius: 4px; font-family: var(--mono); font-size: .9em; }
.nw-dp-skel { display: grid; gap: 12px; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); }
.nw-dp-skel i { display: block; height: 11px; border-radius: 5px; background: var(--surface-container); }
.nw-dp-skel i:nth-child(odd) { height: 9px; opacity: .75; }
.in-beeld .nw-dp-skel-puls i, .im-actief .nw-dp-skel-puls i, .in-beeld .im-x-detailpaneel-laad[data-laadt="true"] .nw-dp-skel-laadt i, .im-actief .im-x-detailpaneel-laad[data-laadt="true"] .nw-dp-skel-laadt i { animation: nw-dp-puls 1.6s ease-in-out infinite; }
@keyframes nw-dp-puls { 50% { opacity: .45; } }
.nw-dp-neutraal { color: var(--on-surface-variant); background: var(--surface-low); border-color: var(--outline-variant); }
@container (min-width: 600px) {
  .nw-dp-app { height: 400px; }
  .nw-dp-body { flex-direction: row; }
  .nw-dp-paneel { width: clamp(210px, 36%, 300px); max-height: none; border-top: 0; border-left: 1px solid var(--outline-variant); }
}
.nw-dp-app.nw-dp-stapel .nw-dp-body { flex-direction: column; }
.nw-dp-app.nw-dp-stapel .nw-dp-paneel { width: auto; max-height: 45%; border-left: 0; border-top: 1px solid var(--outline-variant); }
.nw-dp-app.nw-dp-stapel { height: 460px; }
.nw-dp-zonder .nw-dp-app { height: 220px; }
@media (prefers-reduced-motion: reduce) { .nw-dp-app *, .nw-dp-app *::before, .nw-dp-app *::after { animation: none !important; transition: none !important; } }

/* 1. Schuift van de rand (standaard): transform en opacity, 240 ms */
.im-x-detailpaneel-schuif { --dp-dx: 0px; --dp-dy: 18px; }
@container (min-width: 600px) { .im-x-detailpaneel-schuif { --dp-dx: 28px; --dp-dy: 0px; } }
.im-x-detailpaneel-schuif .nw-dp-paneel { transition: transform .24s cubic-bezier(.2,.8,.2,1), opacity .2s ease-out; }
.im-x-detailpaneel-schuif[data-open="false"] .nw-dp-paneel { transform: translate(var(--dp-dx), var(--dp-dy)); opacity: 0; }

/* 2. Telefoon: lade van onderen */
.im-x-detailpaneel-lade-kader { width: min(100%, 340px); margin-inline: auto; }
.nw-dp-app.im-x-detailpaneel-lade { height: 460px; }
.im-x-detailpaneel-lade .nw-dp-paneel { position: absolute; left: 0; right: 0; bottom: 0; width: auto; max-height: 64%; padding-top: 24px; border: 0; border-radius: 16px 16px 0 0; box-shadow: 0 -2px 4px rgba(15,42,92,.05), 0 -12px 28px rgba(15,42,92,.14); transition: transform .26s cubic-bezier(.2,.8,.2,1); }
.im-x-detailpaneel-lade .nw-dp-paneel::before { content: ""; position: absolute; top: 8px; left: 50%; width: 36px; height: 4px; margin-left: -18px; border-radius: 2px; background: var(--outline); }
.im-x-detailpaneel-lade[data-open="false"] .nw-dp-paneel { transform: translateY(100%); }

/* 3. Inhoud schuift mee: de rastersporen van het kader */
.nw-dp-app.im-x-detailpaneel-duw .nw-dp-body { display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(0, 1fr) var(--dp-h, 0px); transition: grid-template-rows .26s cubic-bezier(.2,.8,.2,1), grid-template-columns .26s cubic-bezier(.2,.8,.2,1); }
.im-x-detailpaneel-duw[data-open="true"] { --dp-h: 190px; --dp-w: 270px; }
.im-x-detailpaneel-duw .nw-dp-paneel { padding: 0; max-height: none; min-height: 0; width: auto; border: 0; box-shadow: inset 0 1px var(--outline-variant); }
.im-x-detailpaneel-duw .nw-dp-paneel > * { margin-inline: 14px; min-width: 236px; }
.im-x-detailpaneel-duw .nw-dp-kop { margin-top: 14px; }
.im-x-detailpaneel-duw .nw-dp-esc { margin-bottom: 14px; }
@container (min-width: 600px) {
  .nw-dp-app.im-x-detailpaneel-duw .nw-dp-body { grid-template-rows: minmax(0, 1fr); grid-template-columns: minmax(0, 1fr) var(--dp-w, 0px); }
  .im-x-detailpaneel-duw .nw-dp-paneel { box-shadow: inset 1px 0 var(--outline-variant); }
}

/* 4. Skelet wordt inhoud */
.im-x-detailpaneel-laad .nw-dp-inhoud { display: grid; }
.im-x-detailpaneel-laad .nw-dp-inhoud > * { grid-area: 1 / 1; transition: opacity .2s ease-out; }
.im-x-detailpaneel-laad .nw-dp-skel { opacity: 0; pointer-events: none; position: relative; overflow: hidden; }
.im-x-detailpaneel-laad[data-laadt="true"] .nw-dp-skel { opacity: 1; }
.im-x-detailpaneel-laad[data-laadt="true"] .nw-dp-kaart { opacity: 0; }
.im-x-detailpaneel-laad .nw-dp-skel::after { content: ""; position: absolute; inset: 0; background: linear-gradient(100deg, transparent 30%, rgba(255,255,255,.55) 50%, transparent 70%); transform: translateX(-100%); }
.in-beeld .im-x-detailpaneel-laad[data-laadt="true"] .nw-dp-skel::after, .im-actief .im-x-detailpaneel-laad[data-laadt="true"] .nw-dp-skel::after { animation: im-x-detailpaneel-glij 1.3s ease-in-out infinite; }
@keyframes im-x-detailpaneel-glij { to { transform: translateX(100%); } }
.im-x-detailpaneel-laadvoet { margin-top: 12px; }

/* 5. Inhoud vloeit over bij selectie */
.nw-dp-keuzes { display: grid; gap: 6px; margin: 0; padding: 0; list-style: none; }
.nw-dp-keuze { display: flex; align-items: center; justify-content: space-between; gap: 8px; width: 100%; min-height: 44px; padding: 6px 10px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); color: var(--on-surface); font: inherit; font-size: .85rem; text-align: left; cursor: pointer; transition: background-color .15s ease-out, border-color .15s ease-out; }
.nw-dp-keuze:hover { background: var(--surface-low); }
.nw-dp-keuze[aria-pressed="true"] { border-color: var(--primary); background: var(--surface-low); box-shadow: inset 3px 0 var(--primary); }
.nw-dp-keuze-t { display: flex; flex-direction: column; min-width: 0; overflow-wrap: anywhere; }
.nw-dp-keuze-t span { font-size: .75rem; color: var(--on-surface-variant); }
.nw-dp-keuze-b { white-space: nowrap; font-weight: 600; }
.im-x-detailpaneel-wissel .nw-dp-inhoud { transition: opacity .14s ease-out; }
.im-x-detailpaneel-wissel .nw-dp-inhoud.nw-dp-wisselt { opacity: 0; }
.im-x-detailpaneel-wissel .badge { transition: background-color .2s, color .2s, border-color .2s; }

/* 6. Breedte aanpassen: alleen naast de inhoud */
.nw-dp-greep { display: none; }
@container (min-width: 600px) {
  .im-x-detailpaneel-breed .nw-dp-paneel { width: var(--dp-b, 264px); }
  .im-x-detailpaneel-breed .nw-dp-greep { display: block; position: relative; flex: none; width: 0; z-index: 2; cursor: col-resize; touch-action: none; }
}
.im-x-detailpaneel-breed .nw-dp-greep::before { content: ""; position: absolute; top: 0; bottom: 0; left: -22px; width: 44px; border-radius: 6px; }
.im-x-detailpaneel-breed .nw-dp-greep::after { content: ""; position: absolute; top: 50%; left: -2px; width: 4px; height: 36px; margin-top: -18px; border-radius: 2px; background: var(--outline); transition: background-color .15s ease-out, height .15s ease-out, margin-top .15s ease-out; }
.im-x-detailpaneel-breed .nw-dp-greep:hover::after, .im-x-detailpaneel-breed .nw-dp-greep.nw-dp-sleept::after { background: var(--primary); height: 52px; margin-top: -26px; }
.im-x-detailpaneel-breed .nw-dp-greep:focus-visible { outline: none; }
.im-x-detailpaneel-breed .nw-dp-greep:focus-visible::before { outline: 2px solid var(--secondary); outline-offset: -2px; }
.im-x-detailpaneel-breed .nw-dp-greep:focus-visible::after { background: var(--primary); }

/* 7. Kop komt los bij scrollen */
.im-x-detailpaneel-kop .nw-dp-paneel { padding: 0; }
.im-x-detailpaneel-kop .nw-dp-kop { position: sticky; top: 0; z-index: 1; margin: 0; padding: 12px 14px 8px; background: var(--surface-lowest); }
.im-x-detailpaneel-kop .nw-dp-kop::after { content: ""; position: absolute; left: 0; right: 0; top: 100%; height: 10px; background: linear-gradient(rgba(15,42,92,.12), transparent); opacity: 0; pointer-events: none; transition: opacity .16s ease-out; }
.im-x-detailpaneel-kop .nw-dp-paneel.im-x-detailpaneel-los .nw-dp-kop::after { opacity: 1; }
.im-x-detailpaneel-kop .nw-dp-inhoud { padding: 12px 14px 0; flex: none; }
.im-x-detailpaneel-kop .nw-dp-esc { margin: 12px 14px 14px; }

/* 8. Lichtstreep bij openen (decoratief) */
.im-x-detailpaneel-licht .nw-dp-paneel { position: relative; }
.im-x-detailpaneel-veeg { position: absolute; left: 0; right: 0; top: 0; height: 40px; overflow: hidden; pointer-events: none; }
.im-x-detailpaneel-veeg::before { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, color-mix(in srgb, var(--primary) 18%, transparent), transparent), linear-gradient(90deg, transparent, var(--primary) 50%, transparent); background-size: 100% 100%, 100% 2px; background-repeat: no-repeat; opacity: 0; transform: translateX(-100%); }
.im-x-detailpaneel-licht.nw-dp-speelt .im-x-detailpaneel-veeg::before { animation: im-x-detailpaneel-veeg 1s cubic-bezier(.4,0,.2,1) .1s 1 both; }
@keyframes im-x-detailpaneel-veeg { 0% { opacity: 0; transform: translateX(-100%); } 15% { opacity: 1; } 85% { opacity: 1; } 100% { opacity: 0; transform: translateX(100%); } }
`;

export const js = `(() => {
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const appVan = (el) => el.closest("[data-dp-app]");
  const zet = (a, open, focus = true) => {
    const p = a.querySelector("[data-dp-paneel]"), k = a.querySelector("[data-dp-toon]");
    if (!p || !k) return;
    const beweegt = a.hasAttribute("data-dp-beweeg") && !rustig;
    clearTimeout(a._dpT);
    if (open) {
      p.hidden = false; k.hidden = true;
      if (beweegt) void p.offsetWidth;
      a.dataset.open = "true";
      if (a.hasAttribute("data-dp-licht")) { a.classList.remove("nw-dp-speelt"); void a.offsetWidth; a.classList.add("nw-dp-speelt"); }
      if (focus) { const t = p.querySelector(".nw-dp-titel"); if (t) t.focus({ preventScroll: true }); }
    } else {
      a.dataset.open = "false";
      a.classList.remove("nw-dp-speelt");
      const klaar = () => { p.hidden = true; k.hidden = false; if (focus) k.focus(); };
      if (beweegt) a._dpT = setTimeout(klaar, 280); else klaar();
    }
  };
  const laad = (a) => {
    const p = a.querySelector("[data-dp-paneel]"), m = a.querySelector("[data-dp-melding]");
    if (!p || !m) return;
    clearTimeout(a._dpL);
    a.dataset.laadt = "true"; p.setAttribute("aria-busy", "true"); m.textContent = "Details laden\\u2026";
    a._dpL = setTimeout(() => { a.dataset.laadt = "false"; p.removeAttribute("aria-busy"); m.textContent = "Details geladen."; }, rustig ? 0 : 1100);
  };
  const KLEUR = { Openstaand: "badge badge-aandacht", Betaald: "badge badge-succes", Concept: "badge nw-dp-neutraal" };
  document.addEventListener("click", (e) => {
    const t = e.target; if (!t.closest) return;
    const s = t.closest("[data-dp-sluit]"); if (s) { zet(appVan(s), false); return; }
    const o = t.closest("[data-dp-toon]"); if (o) { zet(appVan(o), true); return; }
    const l = t.closest("[data-dp-laad]"); if (l) { laad(appVan(l)); return; }
    const k = t.closest("[data-dp-kies]");
    if (k) {
      const a = appVan(k), g = k.dataset.dpKies.split("|");
      a.querySelectorAll("[data-dp-kies]").forEach((b) => b.setAttribute("aria-pressed", String(b === k)));
      const inh = a.querySelector("[data-dp-inhoud]"), sub = a.querySelector("[data-dp-sub]"), live = a.querySelector("[data-dp-live]");
      const wissel = () => {
        if (sub) sub.textContent = g[0];
        inh.querySelectorAll("[data-dp-v]").forEach((d) => { d.textContent = g[d.dataset.dpV]; if (KLEUR[g[d.dataset.dpV]]) d.className = KLEUR[g[d.dataset.dpV]]; });
        inh.classList.remove("nw-dp-wisselt");
        if (live) live.textContent = "Details van " + g[0].toLowerCase() + " getoond.";
      };
      clearTimeout(a._dpW); inh.classList.add("nw-dp-wisselt");
      if (rustig) wissel(); else a._dpW = setTimeout(wissel, 130);
    }
  });
  document.addEventListener("keydown", (e) => {
    const t = e.target; if (!t.closest) return;
    if (e.key === "Escape") { const p = t.closest("[data-dp-paneel]"); if (p) { e.preventDefault(); zet(appVan(p), false); } return; }
    const g = t.closest("[data-dp-greep]"); if (!g) return;
    const a = appVan(g), v = +g.getAttribute("aria-valuenow");
    const stap = { ArrowLeft: 16, ArrowRight: -16, Home: -9999, End: 9999 }[e.key];
    if (e.key === "Enter") { e.preventDefault(); breedte(g, a, 264); return; }
    if (stap === undefined) return;
    e.preventDefault(); breedte(g, a, v + stap);
  });
  function breedte(g, a, px) {
    const max = Math.max(200, Math.min(360, Math.round(a.clientWidth * 0.6)));
    const v = Math.round(Math.min(max, Math.max(200, px)));
    a.style.setProperty("--dp-b", v + "px");
    g.setAttribute("aria-valuenow", String(v)); g.setAttribute("aria-valuemax", String(max)); g.setAttribute("aria-valuetext", v + " pixels breed");
  }
  let sleep = null;
  document.addEventListener("pointerdown", (e) => {
    const g = e.target.closest && e.target.closest("[data-dp-greep]"); if (!g) return;
    sleep = { g, a: appVan(g) }; g.setPointerCapture(e.pointerId); g.classList.add("nw-dp-sleept"); e.preventDefault(); g.focus();
  });
  document.addEventListener("pointermove", (e) => {
    if (!sleep) return;
    breedte(sleep.g, sleep.a, sleep.a.getBoundingClientRect().right - 1 - e.clientX);
  });
  const einde = () => { if (sleep) sleep.g.classList.remove("nw-dp-sleept"); sleep = null; };
  document.addEventListener("pointerup", einde); document.addEventListener("pointercancel", einde);
  document.addEventListener("dblclick", (e) => { const g = e.target.closest && e.target.closest("[data-dp-greep]"); if (g) breedte(g, appVan(g), 264); });
  document.addEventListener("scroll", (e) => {
    const p = e.target; if (p && p.matches && p.matches("[data-dp-paneel]")) p.classList.toggle("im-x-detailpaneel-los", p.scrollTop > 2);
  }, true);
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll("[data-dp-herspeel]").forEach((a) => {
      zet(a, false, false);
      setTimeout(() => zet(a, true, false), rustig ? 0 : (a.hasAttribute("data-dp-beweeg") ? 420 : 160));
    });
    e.target.querySelectorAll("[data-dp-laadherspeel]").forEach(laad);
  });
})();`;

export const sectie = {
  titel: "Detailpaneel (rechterpaneel)",
  kandidaat: false,
  bronbestand: "apps/web/src/app/Frame.tsx",
  exports: [],
  doel: "Het rechterpaneel van de vaste indeling met details bij het scherm, te sluiten en via *Details tonen* in de bovenbalk weer te openen. Een pagina vult het met `useDetails(inhoud)` (apps/web/src/app/Frame.tsx regel 679); is de inhoud `null`, dan is er geen paneel en geen knop. Het paneel staat standaard open, is niet modaal (geen focusval en geen doek) en verdwijnt bij afdrukken. Vanaf `xl` staat het rechts naast de inhoud met de breedte `--spacing-detailpaneel` (21,25 rem); daaronder staat het onder de inhoud met een maximale hoogte van 45% en op 320 px op volle breedte. Zolang het uitschuifmenu open is, maakt het product het paneel samen met de rest van de inhoud `inert` (Frame.tsx regel 884). Na sluiten krijgt de knop in de bovenbalk de focus terug (`openKnop`-ref). Nog geen component in packages/ui; nu zit het in Frame.tsx (regels 721, 802 en 877 tot en met 912) en gebruiken drie pagina's het via `useDetails` (DashboardPagina.tsx, GegevensImportPagina.tsx en BankMutatiesPagina.tsx; eigen telling 25-11). Zeven pagina's van de Hub (apps/web/src/gemeenschap/RoomPage.tsx, RoomsPage.tsx, AdminPage.tsx, AssistentPage.tsx, InboxPage.tsx, ThreadPage.tsx en BlockedPage.tsx) geven `details={` aan `ChatShell`, dat in ChatShell.tsx regel 142 een eigen, ander paneel bouwt (alleen vanaf `xl`, zonder Esc en zonder knop om het weer te openen). Onderscheid: de dialoog (variant *Zijpaneel*) is modaal; lijst-detail werkt binnen het hoofdgebied.",
  props: [
    ["inhoud (useDetails)", "ReactNode | null", "De inhoud van het paneel; de pagina zet haar via de hook `useDetails(inhoud)` en de hook zet haar bij het verlaten van de pagina terug op `null` (geen paneel, geen knop). Gebruik `useMemo`, anders wordt het paneel bij elke render opnieuw gezet"],
    ["detailsOpen", "boolean", "Interne toestand van `Frame`; standaard `true`. Sluiten zet haar op `false`, de knop *Details tonen* weer op `true`"],
    ["toonDetailsKnop", "boolean", "Prop van de bovenbalk: `Boolean(details) && !detailsOpen`; de knop met het pictogram `PanelRightOpen` en de tekst *Details tonen* (de tekst verdwijnt onder `sm`, de toegankelijke naam blijft)"],
    ["detailsKnopRef / onToonDetails", "RefObject<HTMLButtonElement | null> / () => void", "Bovenbalk: de ref waarmee de focus na het sluiten naar de knop gaat, en de handler die het paneel opent"],
    ["--spacing-detailpaneel", "21,25 rem", "Breedte vanaf `xl` (packages/ui/src/tokens.css regel 149); daaronder `w-full` met `max-h-[45%]`"],
    ["Teksten", "details.titel, details.sluiten, details.escHint, bovenbalk.detailsTonen", "*Details*, *Paneel sluiten*, *Druk op Esc om het paneel te sluiten* en *Details tonen* (apps/web/src/i18n/nl.ts)"],
  ],
  staten: [
    staat("Open met inhoud", app("nw-detailpaneel-a", { kader: " nw-dp-vol", attrs: "" }), "Standaard: het paneel staat rechts naast de inhoud (hier in het kader op bureaubladbreedte). *Paneel sluiten* of <kbd>Esc</kbd> in het paneel sluit het en zet de focus op de knop *Details tonen*; die knop opent het weer. Probeer het: de demo werkt."),
    staat("Gesloten met de knop Details tonen", app("nw-detailpaneel-b", { open: false }), "Alleen de knop in de bovenbalk blijft over (min. 44 px). Na het sluiten krijgt hij de focus; <b>Details tonen</b> opent het paneel opnieuw en zet de focus op de kop *Details* (het product doet dat nu nog niet: voorstel, zodat de focus niet op een verdwenen knop blijft staan)."),
    staat("Lange inhoud die zelf scrolt", app("nw-detailpaneel-c", { paneelOpties: { lang: true } }), "Het paneel scrolt als geheel; het hoofdgebied blijft staan. Een scrollgebied met <code>tabindex=&quot;0&quot;</code> is met het toetsenbord te bereiken (pijltjes, PageDown). In het product heeft het paneel nu geen <code>tabindex</code>: voorstel."),
    staat("Laden (voorstel)", app("nw-detailpaneel-d", { paneelOpties: { laden: true, inhoud: `<p class="nw-dp-sr" role="status">Details laden\u2026</p>${skelet(" nw-dp-skel-puls")}`, esc: false } }), "Zolang de pagina haar gegevens nog haalt, is <code>details</code> nu <code>null</code> en is er geen paneel. Dit is het voorstel: het paneel verschijnt direct met een skelet in de maat van de inhoud, <code>aria-busy</code> en een melding voor schermlezers. Het skelet pulseert alleen zolang het laadt."),
    staat("Tablet: onder de inhoud", app("nw-detailpaneel-e", { klasse: " nw-dp-stapel" }), "Onder `xl` (1280 px) staat het paneel onder de inhoud, over de volle breedte en hoogstens 45% van het gebied; wat niet past, scrolt in het paneel zelf. Boven en onder is dezelfde `aside` met dezelfde sluitknop. Het product zet het paneel `inert` zolang het uitschuifmenu open is (schermaudit SA-29), zodat niets erachter bedienbaar blijft."),
    staat("Telefoon (320 px)", app("nw-detailpaneel-f", { kader: " nw-dp-smal" }), "Volle breedte onder de inhoud. De knop *Details tonen* in de bovenbalk toont alleen het pictogram met de toegankelijke naam; sluit- en tonen-knop zijn 44 bij 44 px."),
    staat("Pagina zonder details", app("nw-detailpaneel-g", { geenPaneel: true, kader: " nw-dp-zonder", balk: "Facturen" }), "Zonder inhoud (`useDetails(null)`, of `breed ? paneel : null` in BankMutatiesPagina.tsx) bestaan het paneel en de knop niet; het hoofdgebied heeft de volle breedte."),
  ],
  verbeterpunten: [
    "Voorstel: één component `Detailpaneel` voor Frame en ChatShell. Nu bouwt ChatShell.tsx (regel 142) een eigen paneel zonder Esc, zonder knop om het weer te openen en onzichtbaar onder `xl`; zeven Hub-pagina's krijgen dat andere gedrag.",
    "Voorstel: de focus na *Details tonen* naar de kop van het paneel zetten en een scrollend paneel focusbaar maken (`tabindex=\"0\"`), zodat toetsenbordgebruikers noch de focus kwijtraken noch de lange inhoud mislopen.",
    "Voorstel: een laadtoestand met skelet en `aria-busy`, en een eenmalige binnenkomst van 240 ms (transform en opacity), zodat het paneel niet plotseling de inhoud verschuift zodra de gegevens er zijn.",
  ],
};

export const varianten = [
  variant("Schuift van de rand", app("im-x-detailpaneel-1", { klasse: " im-x-detailpaneel-schuif", attrs: " data-dp-beweeg data-dp-herspeel", kader: " nw-dp-vol" }), "Het paneel komt in 240 ms uit zijn rand (rechts, of onderaan als het eronder staat) met vervagen en een kleine verschuiving, en gaat er op dezelfde manier in terug. Alleen `transform` en `opacity`; het hoofdgebied springt pas als het paneel weg is. Geen doek, geen focusval. Sluiten met <kbd>Esc</kbd>, <b>Paneel sluiten</b> en tonen met de knop; <b>Opnieuw afspelen</b> sluit en opent het."),
  variant("Inhoud schuift mee", app("im-x-detailpaneel-3", { klasse: " im-x-detailpaneel-duw", attrs: " data-dp-beweeg data-dp-herspeel", kader: " nw-dp-vol" }), "Het paneel groeit in 260 ms open en het hoofdgebied schuift mee, in plaats van te springen. Dit animeert de rastersporen van het kader (een layoutbeweging op één klein kader) en is daarom alleen bij openen en sluiten actief; de tekst in het paneel houdt zijn breedte, zodat hij niet herschikt tijdens de beweging."),
  variant("Telefoon: lade van onderen", app("im-x-detailpaneel-2", { klasse: " im-x-detailpaneel-lade", kader: " im-x-detailpaneel-lade-kader", attrs: " data-dp-beweeg data-dp-herspeel" }), "Op een telefoon is het paneel een lade met een greeplijntje die over de onderkant van de inhoud komt en 260 ms omhoog schuift. Niet modaal: de inhoud erachter blijft zichtbaar en bereikbaar; geen doek en geen focusval. Dezelfde `aside`, dezelfde sluitknop en <kbd>Esc</kbd>."),
  variant("Skelet wordt inhoud", app("im-x-detailpaneel-4", { klasse: " im-x-detailpaneel-laad", attrs: ' data-laadt="false" data-dp-laadherspeel', paneelOpties: { inhoud: `<p class="nw-dp-sr" role="status" data-dp-melding></p>${skelet(" nw-dp-skel-laadt")}${kaart(dl())}`, esc: false, voor: "" } }).replace("</aside>", `<button type="button" class="btn btn-text im-x-detailpaneel-laadvoet" data-dp-laad>Details opnieuw laden</button></aside>`), "In rust staat de inhoud er. Bij <b>Details opnieuw laden</b> (en bij <b>Opnieuw afspelen</b>) verschijnt een skelet in de maat van de inhoud met een zachte glans die alleen loopt zolang het laadt, daarna vloeit het in 200 ms over in de echte inhoud. Het paneel meldt <code>aria-busy</code> en voor schermlezers *Details laden* en *Details geladen*."),
  variant("Inhoud vloeit over bij selectie", app("im-x-detailpaneel-5", { klasse: " im-x-detailpaneel-wissel", kader: " nw-dp-vol", midden: lijstHoofd("im-x-detailpaneel-5"), paneelOpties: { inhoud: kaart(factuurDl(), "Factuur").replace('<h3 class="nw-dp-sub">Factuur</h3>', '<h3 class="nw-dp-sub" data-dp-sub>Factuur 2026-0142</h3>') } }), "Kies een andere factuur: de inhoud van het paneel vloeit in 270 ms over (tekst, bedrag en de kleur van het statuslabel) op dezelfde plek, in plaats van te verdwijnen en terug te komen. Het paneel blijft open en houdt zijn plek; een verborgen melding leest de wissel voor."),
  variant("Breedte aanpassen", app("im-x-detailpaneel-6", { klasse: " im-x-detailpaneel-breed", kader: " nw-dp-vol", voor: "" , midden: hoofd("im-x-detailpaneel-6") + GREEP("im-x-detailpaneel-6") }), "Naast de inhoud (vanaf 600 px kaderbreedte; eronder valt er niets te slepen) heeft het paneel een greep van 44 px breed die bij aanwijzen en slepen blauw wordt. Sleep met muis of vinger, of gebruik <kbd>←</kbd> en <kbd>→</kbd>, <kbd>Home</kbd>, <kbd>End</kbd> en <kbd>Enter</kbd> (terug naar 264 px) op de gefocuste greep: <code>role=&quot;separator&quot;</code> met <code>aria-valuenow</code>. Breedte tussen 200 en 360 px."),
  variant("Kop komt los bij scrollen", app("im-x-detailpaneel-7", { klasse: " im-x-detailpaneel-kop", kader: " nw-dp-vol", paneelOpties: { lang: true } }), "De kop met de sluitknop blijft bovenaan staan terwijl de lange inhoud scrolt; pas zodra er gescrold is, komt hij met een zachte schaduwrand los van de inhoud (alleen `opacity`, 160 ms). Zo blijft <b>Paneel sluiten</b> altijd binnen bereik. Scroll in het paneel om het te zien."),
  variant("Lichtstreep bij openen", app("im-x-detailpaneel-8", { klasse: " im-x-detailpaneel-licht", attrs: " data-dp-herspeel data-dp-licht", kader: " nw-dp-vol", paneelOpties: { voor: `<span class="im-x-detailpaneel-veeg" aria-hidden="true"></span>` } }), "Decoratief accent: bij het openen met de knop (of met <b>Opnieuw afspelen</b>) strijkt één dunne lichtstreep met een zachte gloed in 1 seconde langs de bovenrand van het paneel en is dan weg. Eén keer per opening en niet bij het opnieuw in beeld komen, alleen `transform` en `opacity`, nooit eindeloos. Met <b>Opnieuw afspelen</b> sluit en opent het paneel om het te tonen."),
];
