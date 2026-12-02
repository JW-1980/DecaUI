// Kandidaat-component Systeembalk: een paginabrede balk boven in de app voor een toestand van het systeem
// (werkomgevingsmodus, nieuwe versie, beveiligingsmelding, offline). Ontwerp, geen implementatie in packages/ui (§2.1).
import { variant, staat } from "../runtime.mjs";

const P = {
  koffer: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  wissel: '<path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 21v-5h5"/><path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5"/>',
  schild: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4M12 16h.01"/>',
  pijl: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
  wifiUit: '<path d="M8.5 16a5 5 0 0 1 7 0"/><path d="M5 12.5a10 10 0 0 1 4.2-2.4"/><path d="M2 9a15 15 0 0 1 4.4-2.8"/><path d="M12 20h.01"/><path d="m3 3 18 18"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
  kruis: '<path d="M18 6 6 18M6 6l12 12"/>',
  neer: '<path d="m6 9 6 6 6-6"/>',
  vink: '<path d="M20 6 9 17l-5-5"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  stapel: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
};
const ic = (n, cls = "") =>
  `<svg class="nw-systeembalk-ic ${cls}" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[n]}</svg>`;
const kop = (titel = "Boekhouder") =>
  `<div class="nw-systeembalk-kop"><span class="nw-systeembalk-logo" aria-hidden="true"></span><b>${titel}</b><span class="nw-systeembalk-avatar" aria-hidden="true">MV</span></div>`;
const inhoud = (titel) =>
  `<div class="nw-systeembalk-inhoud"><b>${titel}</b><span class="nw-systeembalk-regel" style="width:70%"></span><span class="nw-systeembalk-regel" style="width:45%"></span></div>`;
const app = (binnen, cls = "") => `<div class="nw-systeembalk-app ${cls}">${binnen}</div>`;
const tel = (binnen, cls = "") => app(`<div class="nw-systeembalk-telkop">${ic("menu")}<b>Start</b></div>${binnen}`, `nw-systeembalk-tel ${cls}`);
/** De balk zelf. rol: status (info, offline) of alert (aandacht, kritiek). */
const balk = (toon, icoon, tekst, acties = "", { rol = "status", cls = "", extra = "", attr = "" } = {}) =>
  `<div class="nw-systeembalk nw-systeembalk-${toon} ${cls}" role="${rol}"${attr}>${ic(icoon, "nw-systeembalk-teken")}<div class="nw-systeembalk-tekst">${tekst}</div>${acties ? `<div class="nw-systeembalk-acties">${acties}</div>` : ""}${extra}</div>`;
const k = (tekst, soort = "secondary", attr = "") => `<button type="button" class="btn btn-${soort}" ${attr}>${tekst}</button>`;
const sluit = (attr = "", label = "Melding sluiten") => `<button type="button" class="nw-systeembalk-sluit" aria-label="${label}" ${attr}>${ic("kruis")}</button>`;
const modusTekst = (klant = "Bakkerij De Korenschoof BV") =>
  `<strong>Werkomgevingsmodus</strong> <span>Van Dijk Accountants</span> <span aria-hidden="true">·</span> <span>Accountant</span> <span aria-hidden="true">·</span> <span>Klant: <strong>${klant}</strong></span>`;
const wisselLink = (attr = "") => `<a class="btn btn-secondary nw-systeembalk-link" href="#systeembalk" ${attr}>${ic("wissel")}Wisselen</a>`;
const versieTekst = "<strong>Er is een nieuwe versie.</strong> Herlaad de pagina om de nieuwe versie te gebruiken. Niet-opgeslagen invoer gaat dan verloren.";
const apparaat = "Er is een apparaat aan uw account toegevoegd: <strong>Laptop Marieke</strong>, op 24-11-2026 om 09:12.";
const details = (id, open = false) =>
  `<div class="nw-systeembalk-details" id="${id}"${open ? "" : " hidden"}><p>Vingerafdruk: <code>7F3A 91C2 E04B 5D18</code></p><p>Was u dit niet? Neem dan direct contact op met de beheerder van uw werkomgeving.</p></div>`;
const detailKnop = (id, open = false) =>
  `<button type="button" class="btn btn-text nw-systeembalk-uitklap" data-nw-syb-open aria-expanded="${open}" aria-controls="${id}">Details${ic("neer")}</button>`;
const offlineTekst = "<strong>U bent offline.</strong> Wijzigingen worden lokaal bewaard en gesynchroniseerd zodra er weer verbinding is.";

export const css = `
.states:has(.nw-systeembalk-app:not(.nw-systeembalk-tel)) > .state, .im-grid:has(.nw-systeembalk-app) > .im-state { grid-column: 1 / -1; }
.nw-systeembalk-app { container-type: inline-size; position: relative; display: flex; flex-direction: column; width: 100%; min-width: 0; min-height: 170px; border: 1px solid var(--outline-variant); border-radius: 10px; overflow: hidden; background: var(--surface); text-align: left; }
.nw-systeembalk-kop, .nw-systeembalk-telkop { display: flex; align-items: center; gap: 10px; min-height: 44px; padding: 0 14px; border-bottom: 1px solid var(--outline-variant); background: var(--surface-lowest); font-size: .9rem; }
.nw-systeembalk-logo { width: 18px; height: 18px; border-radius: 5px; background: linear-gradient(135deg, #00288e, #316bf3); }
.nw-systeembalk-avatar { display: grid; place-items: center; width: 28px; height: 28px; margin-left: auto; border-radius: 50%; background: var(--surface-container); color: var(--primary); font-size: .7rem; font-weight: 700; }
.nw-systeembalk-telkop .nw-systeembalk-ic { color: var(--primary); width: 18px; height: 18px; }
.nw-systeembalk-inhoud { flex: 1; display: grid; gap: 8px; align-content: start; padding: 12px 14px; }
.nw-systeembalk-inhoud b { font-size: .9rem; }
.nw-systeembalk-regel { display: block; height: 8px; border-radius: 4px; background: var(--surface-container); }
.nw-systeembalk { position: relative; display: flex; flex-wrap: wrap; align-items: center; gap: 6px 12px; padding: 6px 8px 6px 14px; border-bottom: 1px solid; font-size: .85rem; line-height: 1.4; color: var(--on-surface); }
.nw-systeembalk[hidden] { display: none; }
.nw-systeembalk-ic { flex: none; width: 16px; height: 16px; }
.nw-systeembalk-tekst { flex: 1 1 240px; min-width: 0; overflow-wrap: anywhere; }
.nw-systeembalk-acties { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-left: auto; }
.nw-systeembalk .btn { position: relative; min-height: 36px; padding: 0 12px; font-size: .82rem; }
.nw-systeembalk .btn::after { content: ""; position: absolute; inset: -4px 0; }
.nw-systeembalk-link { text-decoration: none; }
.nw-systeembalk-sluit { display: inline-grid; place-items: center; width: 44px; height: 44px; margin: -6px 0; border: 0; border-radius: 6px; background: transparent; color: inherit; cursor: pointer; }
.nw-systeembalk-sluit:hover { background: rgba(11,28,48,.06); }
.nw-systeembalk-info { background: #eef2ff; border-color: rgba(0,40,142,.3); }
.nw-systeembalk-info .nw-systeembalk-teken { color: var(--primary); }
.nw-systeembalk-aandacht { background: var(--aandacht-vlak); border-color: var(--aandacht-rand); }
.nw-systeembalk-aandacht .nw-systeembalk-teken { color: var(--aandacht-tekst); }
.nw-systeembalk-kritiek { background: var(--kritiek-vlak); border-color: var(--kritiek-rand); }
.nw-systeembalk-kritiek .nw-systeembalk-teken { color: var(--kritiek-tekst); }
.nw-systeembalk-offline { background: var(--surface-low); border-color: var(--outline-variant); }
.nw-systeembalk-offline .nw-systeembalk-teken { color: var(--on-surface-variant); }
.nw-systeembalk-uitklap .nw-systeembalk-ic { transition: transform .3s cubic-bezier(.2,.8,.2,1); }
.nw-systeembalk-uitklap[aria-expanded="true"] .nw-systeembalk-ic { transform: rotate(180deg); }
.nw-systeembalk-details { flex: 1 0 100%; max-height: 120px; overflow: auto; padding: 4px 0 4px 28px; font-size: .82rem; }
.nw-systeembalk-details[hidden] { display: none; }
.nw-systeembalk-details p { margin: 0 0 4px; }
.nw-systeembalk-modus::after { content: ""; position: absolute; inset: 0; z-index: 2; border: 3px solid var(--primary); border-radius: inherit; pointer-events: none; }
.nw-systeembalk-sticky { position: sticky; top: 0; z-index: 1; }
.nw-systeembalk-samen { display: inline-flex; align-items: center; gap: 4px; }
.nw-systeembalk-samen i { width: 8px; height: 8px; border-radius: 50%; background: var(--kritiek-tekst); }
.nw-systeembalk-samen i:nth-child(2) { background: var(--aandacht-tekst); }
.nw-systeembalk-samen i:nth-child(3) { background: var(--outline); }
.nw-systeembalk-lijst { flex: 1 0 100%; display: grid; gap: 6px; padding: 2px 0 4px; }
.nw-systeembalk-lijst[hidden] { display: none; }
.nw-systeembalk-lijst .nw-systeembalk { border: 1px solid; border-radius: 8px; }
.nw-systeembalk-tel { max-width: 340px; min-height: 340px; margin: 0 auto; border-color: var(--outline); border-radius: 22px; }
.nw-systeembalk-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@container (max-width: 559px) {
  .nw-systeembalk { padding: 8px 6px 10px 12px; max-height: 33cqh; overflow: auto; }
  .nw-systeembalk-tekst { flex-basis: calc(100% - 80px); }
  .nw-systeembalk-teken { align-self: flex-start; margin-top: 3px; }
  .nw-systeembalk-acties { flex: 1 0 100%; margin-left: 0; padding-left: 28px; }
  .nw-systeembalk-acties .btn { flex: 1 1 0; min-height: 44px; }
  .nw-systeembalk-acties .nw-systeembalk-sluit { flex: none; margin: 0; }
}
@media print { .nw-systeembalk { display: none; } }

/* Varianten */
.im-x-systeembalk-rand::after { content: ""; position: absolute; inset: 0; z-index: 3; border-radius: inherit; padding: 3px; background: linear-gradient(135deg, #00288e, #316bf3 45%, #7c3aed 75%, #0051d5); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0); pointer-events: none; animation: im-x-systeembalk-rand .9s cubic-bezier(.2,.8,.2,1); }
@keyframes im-x-systeembalk-rand { from { opacity: 0; transform: scale(1.02); } }
.im-x-systeembalk-klant { display: inline-block; }
.im-x-systeembalk-klant.im-x-systeembalk-nieuw { animation: im-x-systeembalk-omhoog .42s cubic-bezier(.2,.8,.2,1); }
@keyframes im-x-systeembalk-omhoog { from { transform: translateY(10px); opacity: 0; } }
.im-x-systeembalk-modusbalk { background: linear-gradient(90deg, #eef2ff, #f3f0ff); }
.im-x-systeembalk-deck { position: relative; display: grid; padding-bottom: 12px; }
.im-x-systeembalk-deck > .nw-systeembalk { transition: transform .45s cubic-bezier(.2,.8,.2,1), opacity .45s; }
.im-x-systeembalk-deck:not(.im-x-systeembalk-open) > .nw-systeembalk:nth-of-type(n+2) { position: absolute; left: 0; right: 0; top: 0; height: 100%; overflow: hidden; pointer-events: none; }
.im-x-systeembalk-deck:not(.im-x-systeembalk-open) > .nw-systeembalk:nth-of-type(2) { z-index: -1; transform: translateY(6px) scaleX(.97); }
.im-x-systeembalk-deck:not(.im-x-systeembalk-open) > .nw-systeembalk:nth-of-type(3) { z-index: -2; transform: translateY(12px) scaleX(.94); }
.im-x-systeembalk-deck:not(.im-x-systeembalk-open) > .nw-systeembalk:nth-of-type(n+2) > * { visibility: hidden; }
.im-x-systeembalk-deck { isolation: isolate; }
.im-x-systeembalk-open { padding-bottom: 0; }
.im-x-systeembalk-open > .nw-systeembalk:nth-of-type(n+2) { animation: im-x-systeembalk-uit .45s cubic-bezier(.2,.8,.2,1) backwards; }
.im-x-systeembalk-open > .nw-systeembalk:nth-of-type(3) { animation-delay: .08s; }
@keyframes im-x-systeembalk-uit { from { transform: translateY(-60%); opacity: 0; } }
.im-x-systeembalk-teller { display: inline-grid; place-items: center; min-width: 22px; height: 22px; padding: 0 6px; border-radius: 999px; background: var(--kritiek-tekst); color: #fff; font-size: .72rem; font-weight: 700; }
.im-x-systeembalk-rol { display: inline-flex; height: 1.4em; overflow: hidden; font-variant-numeric: tabular-nums; font-weight: 700; vertical-align: bottom; }
.im-x-systeembalk-rol > span { display: inline-flex; flex-direction: column; transition: transform .7s cubic-bezier(.2,.8,.2,1); }
.im-x-systeembalk-rol > span > span { height: 1.4em; line-height: 1.4em; }
.im-x-systeembalk-rol > span:nth-child(3) { transition-delay: .08s; } .im-x-systeembalk-rol > span:nth-child(5) { transition-delay: .16s; }
.im-x-systeembalk-gerold .im-x-systeembalk-rol > span { transform: translateY(-1.4em); }
.im-x-systeembalk-versie { transition: background-color .5s, border-color .5s; }
.im-x-systeembalk-gerold.im-x-systeembalk-versie { background: var(--succes-vlak); border-color: var(--succes-rand); }
.im-x-systeembalk-gerold .nw-systeembalk-teken { color: var(--succes-tekst); }
.im-x-systeembalk-voortgang { position: absolute; left: 0; bottom: -1px; width: 100%; height: 2px; background: linear-gradient(90deg, #f59e0b, #b45309); transform-origin: left; animation: im-x-systeembalk-laad 1.6s cubic-bezier(.2,.8,.2,1) backwards; }
@keyframes im-x-systeembalk-laad { from { transform: scaleX(0); } }
.im-x-systeembalk-gerold .im-x-systeembalk-voortgang { opacity: 0; transition: opacity .4s; }
.im-x-systeembalk-schild { position: relative; display: inline-grid; place-items: center; }
.im-x-systeembalk-schild::after { content: ""; position: absolute; inset: -6px; border-radius: 50%; border: 2px solid var(--kritiek-rand); opacity: 0; animation: im-x-systeembalk-ring 1.4s cubic-bezier(.2,.8,.2,1) .2s 2; }
@keyframes im-x-systeembalk-ring { 0% { transform: scale(.6); opacity: .9; } 100% { transform: scale(1.6); opacity: 0; } }
.im-x-systeembalk-groepen code { display: inline-block; animation: im-x-systeembalk-omhoog .4s cubic-bezier(.2,.8,.2,1) backwards; }
.im-x-systeembalk-groepen code:nth-child(2) { animation-delay: .06s; } .im-x-systeembalk-groepen code:nth-child(3) { animation-delay: .12s; } .im-x-systeembalk-groepen code:nth-child(4) { animation-delay: .18s; }
.im-x-systeembalk-code { display: flex; flex-wrap: wrap; align-items: end; gap: 6px; flex: 1 0 100%; padding-left: 28px; }
.im-x-systeembalk-code[hidden] { display: none; }
.im-x-systeembalk-code .field { flex: 1 1 160px; max-width: 220px; }
.im-x-systeembalk-code .input { min-height: 40px; font-family: var(--mono); letter-spacing: .2em; }
.im-x-systeembalk-weg { animation: im-x-systeembalk-weg .45s cubic-bezier(.2,.8,.2,1) forwards; }
@keyframes im-x-systeembalk-weg { to { transform: translateY(-8px); opacity: 0; } }
.im-x-systeembalk-terug { margin: 10px 14px 0; align-self: flex-start; }
.im-x-systeembalk-terug[hidden] { display: none; }
@property --im-x-systeembalk-p { syntax: "<number>"; inherits: false; initial-value: 1; }
.im-x-systeembalk-aftel { position: relative; display: inline-grid; place-items: center; width: 26px; height: 26px; flex: none; }
.im-x-systeembalk-aftel::before { content: ""; position: absolute; inset: 0; border-radius: 50%; background: conic-gradient(var(--secondary) calc(var(--im-x-systeembalk-p) * 360deg), var(--surface-container) 0); -webkit-mask: radial-gradient(circle 10px, transparent 97%, #000); mask: radial-gradient(circle 10px, transparent 97%, #000); transition: --im-x-systeembalk-p 1s linear; }
.im-x-systeembalk-aftel .nw-systeembalk-ic { width: 12px; height: 12px; color: var(--on-surface-variant); }
.im-x-systeembalk-zoekt::before { animation: nw-systeembalk-draai 1s linear infinite; background: conic-gradient(var(--secondary) 90deg, var(--surface-container) 0); }
@keyframes nw-systeembalk-draai { to { transform: rotate(360deg); } }
.im-x-systeembalk-inschuif { animation: im-x-systeembalk-in .55s cubic-bezier(.2,.8,.2,1) .15s backwards; transition: transform .4s cubic-bezier(.2,.8,.2,1), opacity .4s; }
@keyframes im-x-systeembalk-in { from { transform: translateY(-100%); opacity: 0; } }
.im-x-systeembalk-inschuif.im-x-systeembalk-dicht { transform: translateY(-100%); opacity: 0; }
.im-x-systeembalk-pil { display: inline-flex; align-items: center; gap: 6px; min-height: 36px; margin-left: auto; padding: 0 10px; border: 1px solid var(--aandacht-rand); border-radius: 999px; background: var(--aandacht-vlak); color: var(--aandacht-tekst); font: inherit; font-size: .78rem; font-weight: 600; cursor: pointer; position: relative; transition: transform .35s cubic-bezier(.2,.8,.2,1), opacity .35s; }
.im-x-systeembalk-pil::after { content: ""; position: absolute; inset: -4px; }
.im-x-systeembalk-pil[hidden] { display: inline-flex; visibility: hidden; opacity: 0; transform: scale(.6); }
.nw-systeembalk-tel.im-x-systeembalk-hoog { min-height: 440px; }
.im-x-systeembalk-vol { position: absolute; inset: 0; z-index: 4; display: flex; flex-direction: column; gap: 8px; padding: 16px; background: var(--surface-lowest); transform: translateY(100%); visibility: hidden; transition: transform .45s cubic-bezier(.2,.8,.2,1), visibility 0s .45s; overflow: auto; }
.im-x-systeembalk-vol.im-x-systeembalk-zicht { transform: none; visibility: visible; transition: transform .45s cubic-bezier(.2,.8,.2,1); }
.im-x-systeembalk-vol h4 { display: flex; align-items: center; gap: 8px; margin: 0; padding-right: 40px; font-size: 1rem; color: var(--kritiek-tekst); }
.im-x-systeembalk-vol p { margin: 0; font-size: .85rem; }
.im-x-systeembalk-vol .nw-systeembalk-sluit { position: absolute; top: 8px; right: 8px; margin: 0; }
.im-x-systeembalk-vol .btn { width: 100%; }
.im-x-systeembalk-vol dl { display: grid; grid-template-columns: auto 1fr; gap: 4px 10px; margin: 0; padding: 10px; border: 1px solid var(--outline-variant); border-radius: 8px; font-size: .82rem; }
.im-x-systeembalk-vol dt { color: var(--on-surface-variant); }
.im-x-systeembalk-vol dd { margin: 0; overflow-wrap: anywhere; }
.im-x-systeembalk-keuze { width: min(100%, 440px); display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px; padding: 4px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
@media (max-width: 420px) { .im-x-systeembalk-keuze { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.im-x-systeembalk-keuze button { min-width: 0; padding: 0 4px; min-height: 44px; border: 0; border-radius: 7px; background: transparent; color: var(--on-surface-variant); font: inherit; font-size: .82rem; font-weight: 600; cursor: pointer; transition: background-color .3s, color .3s; }
.im-x-systeembalk-keuze button[aria-pressed="true"] { background: var(--primary); color: #fff; }
.im-x-systeembalk-toon { overflow: hidden; isolation: isolate; transition: border-color .45s; }
.im-x-systeembalk-laag { position: absolute; inset: 0; z-index: -1; opacity: 0; transition: opacity .45s cubic-bezier(.2,.8,.2,1); }
.im-x-systeembalk-toon[data-toon="info"] .im-x-systeembalk-laag-info, .im-x-systeembalk-toon[data-toon="aandacht"] .im-x-systeembalk-laag-aandacht, .im-x-systeembalk-toon[data-toon="kritiek"] .im-x-systeembalk-laag-kritiek, .im-x-systeembalk-toon[data-toon="offline"] .im-x-systeembalk-laag-offline { opacity: 1; }
.im-x-systeembalk-laag-info { background: linear-gradient(90deg, #eef2ff, #f3f0ff); } .im-x-systeembalk-laag-aandacht { background: var(--aandacht-vlak); } .im-x-systeembalk-laag-kritiek { background: var(--kritiek-vlak); } .im-x-systeembalk-laag-offline { background: var(--surface-low); }
.im-x-systeembalk-toon[data-toon="info"] { border-color: rgba(0,40,142,.3); } .im-x-systeembalk-toon[data-toon="aandacht"] { border-color: var(--aandacht-rand); } .im-x-systeembalk-toon[data-toon="kritiek"] { border-color: var(--kritiek-rand); } .im-x-systeembalk-toon[data-toon="offline"] { border-color: var(--outline-variant); }
.im-x-systeembalk-iconen { display: inline-grid; flex: none; }
.im-x-systeembalk-iconen > svg { grid-area: 1 / 1; opacity: 0; transition: opacity .35s, transform .45s cubic-bezier(.2,.8,.2,1); transform: rotate(-45deg) scale(.7); }
.im-x-systeembalk-toon[data-toon="info"] .im-x-systeembalk-ic-info, .im-x-systeembalk-toon[data-toon="aandacht"] .im-x-systeembalk-ic-aandacht, .im-x-systeembalk-toon[data-toon="kritiek"] .im-x-systeembalk-ic-kritiek, .im-x-systeembalk-toon[data-toon="offline"] .im-x-systeembalk-ic-offline { opacity: 1; transform: none; }
.im-x-systeembalk-ic-info { color: var(--primary); } .im-x-systeembalk-ic-aandacht { color: var(--aandacht-tekst); } .im-x-systeembalk-ic-kritiek { color: var(--kritiek-tekst); } .im-x-systeembalk-ic-offline { color: var(--on-surface-variant); }
.im-x-systeembalk-wissel { animation: im-x-systeembalk-omhoog .4s cubic-bezier(.2,.8,.2,1); }
.im-x-systeembalk-demo { display: flex; flex-wrap: wrap; gap: 8px; padding: 10px 14px 0; }
@media (prefers-reduced-motion: reduce) { .im-x-systeembalk-zoekt::before { animation: none !important; } .im-x-systeembalk-aftel::before { transition: none; } }
`;

export const js = `(() => {
  const $ = (r, s) => r.querySelector(s);
  const KLANT = ["Bakkerij De Korenschoof BV", "Molenaar Meel VOF", "Fietsenmakerij Spaak"];
  const TOON = {
    info: ["koffer", "<strong>Werkomgevingsmodus</strong> Van Dijk Accountants · Accountant · Klant: <strong>Bakkerij De Korenschoof BV</strong>"],
    aandacht: ["pijl", "<strong>Er is een nieuwe versie.</strong> Herlaad de pagina om hem te gebruiken."],
    kritiek: ["schild", "<strong>Nieuw apparaat</strong> aan uw account toegevoegd: Laptop Marieke."],
    offline: ["wifiUit", "<strong>U bent offline.</strong> Wijzigingen worden lokaal bewaard."],
  };
  const tik = (b) => {
    if (b._zoekt) return;
    b._s = (b._s ?? 15) - 1;
    const ring = $(b, ".im-x-systeembalk-aftel"), tx = $(b, "[data-im-x-syb-sec]");
    if (b._s <= 0) { probeer(b); return; }
    ring.style.setProperty("--im-x-systeembalk-p", (b._s / 15).toFixed(3)); tx.textContent = "Nieuwe poging over " + b._s + " s";
  };
  const probeer = (b) => {
    const ring = $(b, ".im-x-systeembalk-aftel"), tx = $(b, "[data-im-x-syb-sec]"), mel = $(b, "[data-im-x-syb-melding]");
    b._zoekt = true; ring.classList.add("im-x-systeembalk-zoekt"); tx.textContent = "Verbinding controleren…"; mel.textContent = "Verbinding controleren…";
    setTimeout(() => { b._zoekt = false; b._s = 15; ring.classList.remove("im-x-systeembalk-zoekt"); ring.style.setProperty("--im-x-systeembalk-p", "1"); tx.textContent = "Nog geen verbinding. Nieuwe poging over 15 s"; mel.textContent = "Nog geen verbinding. Nieuwe poging elke 15 seconden."; }, 1400);
  };
  // De aftelling loopt alleen terwijl de balk in beeld is en wordt daarna gewist.
  const startAftel = (b) => { if (!b._t) b._t = setInterval(() => tik(b), 1000); };
  const stopAftel = (b) => { clearInterval(b._t); b._t = 0; };
  document.querySelectorAll(".im-x-systeembalk-herverbind").forEach((b) => {
    if (!("IntersectionObserver" in window)) { startAftel(b); return; }
    new IntersectionObserver((r) => r.forEach((x) => (x.isIntersecting ? startAftel(b) : stopAftel(b))), { threshold: 0.2 }).observe(b);
  });
  document.addEventListener("click", (e) => {
    const t = e.target; if (!t.closest) return;
    const open = t.closest("[data-nw-syb-open]");
    if (open) { const p = document.getElementById(open.getAttribute("aria-controls")), aan = open.getAttribute("aria-expanded") !== "true"; open.setAttribute("aria-expanded", String(aan)); if (p && p.classList.contains("im-x-systeembalk-deck")) p.classList.toggle("im-x-systeembalk-open", aan); else if (p) p.hidden = !aan; return; }
    const kl = t.closest("[data-im-x-syb-klant]");
    if (kl) { e.preventDefault(); const b = kl.closest(".nw-systeembalk"), s = $(b, ".im-x-systeembalk-klant"); const i = (Number(s.dataset.i || 0) + 1) % KLANT.length; s.dataset.i = i; s.textContent = KLANT[i]; s.classList.remove("im-x-systeembalk-nieuw"); void s.offsetWidth; s.classList.add("im-x-systeembalk-nieuw"); return; }
    const her = t.closest("[data-im-x-syb-herlaad]");
    if (her) { const b = her.closest(".nw-systeembalk"); b.classList.add("im-x-systeembalk-gerold"); $(b, "[data-im-x-syb-vtekst]").textContent = "Bijgewerkt. In deze demo is de pagina niet echt herladen."; $(b, "[data-im-x-syb-vnr]").textContent = "3.5.0"; her.disabled = true; b.setAttribute("role", "status"); return; }
    const gez = t.closest("[data-im-x-syb-gezien]");
    if (gez) { const b = gez.closest(".nw-systeembalk"), c = $(b, ".im-x-systeembalk-code"); c.hidden = false; $(c, "input").focus({ preventScroll: true }); return; }
    const bev = t.closest("[data-im-x-syb-bevestig]");
    if (bev) {
      const b = bev.closest(".nw-systeembalk"), inp = $(b, ".im-x-systeembalk-code input"), fout = $(b, ".im-x-systeembalk-code .error");
      if (!/^\\d{6}$/.test(inp.value.trim())) { fout.hidden = false; inp.setAttribute("aria-invalid", "true"); inp.focus({ preventScroll: true }); return; }
      fout.hidden = true; inp.removeAttribute("aria-invalid");
      const app = b.closest(".nw-systeembalk-app"); b.classList.add("im-x-systeembalk-weg");
      setTimeout(() => { b.hidden = true; const tr = $(app, ".im-x-systeembalk-terug"); tr.hidden = false; $(app, "[data-im-x-syb-live]").textContent = "De melding is als gezien vastgelegd."; tr.focus({ preventScroll: true }); }, 450);
      return;
    }
    const terug = t.closest(".im-x-systeembalk-terug");
    if (terug) { const app = terug.closest(".nw-systeembalk-app"), b = $(app, ".nw-systeembalk-kritiek"); b.hidden = false; b.classList.remove("im-x-systeembalk-weg"); $(b, ".im-x-systeembalk-code").hidden = true; $(b, ".im-x-systeembalk-code input").value = ""; terug.hidden = true; $(b, "[data-im-x-syb-gezien]").focus({ preventScroll: true }); return; }
    const nu = t.closest("[data-im-x-syb-nu]");
    if (nu) { const b = nu.closest(".im-x-systeembalk-herverbind"); if (!b._zoekt) probeer(b); return; }
    const later = t.closest("[data-im-x-syb-later]");
    if (later) { const app = later.closest(".nw-systeembalk-app"), b = $(app, ".im-x-systeembalk-inschuif"), pil = $(app, ".im-x-systeembalk-pil"); b.classList.add("im-x-systeembalk-dicht"); setTimeout(() => { b.hidden = true; pil.hidden = false; pil.focus({ preventScroll: true }); }, 400); return; }
    const pil = t.closest(".im-x-systeembalk-pil");
    if (pil) { const app = pil.closest(".nw-systeembalk-app"), b = $(app, ".im-x-systeembalk-inschuif"); pil.hidden = true; b.hidden = false; void b.offsetWidth; b.classList.remove("im-x-systeembalk-dicht"); $(b, "button").focus({ preventScroll: true }); return; }
    const vol = t.closest("[data-im-x-syb-vol]");
    if (vol) { const app = vol.closest(".nw-systeembalk-app"), d = $(app, ".im-x-systeembalk-vol"); d.classList.add("im-x-systeembalk-zicht"); vol.setAttribute("aria-expanded", "true"); app._terug = vol; zetInert(app, true); setTimeout(() => $(d, "h4").focus({ preventScroll: true }), 80); return; }
    const volDicht = t.closest("[data-im-x-syb-voldicht]");
    if (volDicht) { const app = volDicht.closest(".nw-systeembalk-app"); sluitVol(app); return; }
    const keuze = t.closest("[data-im-x-syb-toon]");
    if (keuze) {
      const fig = keuze.closest(".nw-systeembalk-app"), b = $(fig, ".im-x-systeembalk-toon"), toon = keuze.dataset.imXSybToon, [, html] = TOON[toon];
      fig.querySelectorAll("[data-im-x-syb-toon]").forEach((x) => x.setAttribute("aria-pressed", String(x === keuze)));
      b.dataset.toon = toon; b.setAttribute("role", toon === "aandacht" || toon === "kritiek" ? "alert" : "status");
      const svg = $(b, ".im-x-systeembalk-iconen");
      const tx = $(b, ".nw-systeembalk-tekst"); tx.innerHTML = html; [svg, tx].forEach((x) => { x.classList.remove("im-x-systeembalk-wissel"); void x.getBoundingClientRect(); x.classList.add("im-x-systeembalk-wissel"); });
    }
  });
  const zetInert = (app, aan) => app.querySelectorAll(":scope > :not(.im-x-systeembalk-vol)").forEach((x) => { x.inert = aan; });
  const sluitVol = (app) => { const d = $(app, ".im-x-systeembalk-vol"); d.classList.remove("im-x-systeembalk-zicht"); zetInert(app, false); if (app._terug) { app._terug.setAttribute("aria-expanded", "false"); app._terug.focus({ preventScroll: true }); } };
  document.addEventListener("keydown", (e) => {
    const a = document.activeElement;
    if (e.key === "Tab") {
      // Focusval in het volledig scherm: Tab en Shift+Tab blijven binnen het venster.
      const d = a && a.closest && a.closest(".im-x-systeembalk-zicht");
      if (!d) return;
      const f = [...d.querySelectorAll("button:not([disabled]), [href], input, [tabindex]:not([tabindex='-1'])")];
      if (!f.length) return;
      const eerste = f[0], laatste = f[f.length - 1];
      if (e.shiftKey && (a === eerste || a === d.querySelector("h4"))) { e.preventDefault(); laatste.focus({ preventScroll: true }); }
      else if (!e.shiftKey && a === laatste) { e.preventDefault(); eerste.focus({ preventScroll: true }); }
      return;
    }
    if (e.key !== "Escape") return;
    const d = a && a.closest && a.closest(".im-x-systeembalk-zicht");
    if (d) { sluitVol(d.closest(".nw-systeembalk-app")); return; }
    // Uitklapdelen (details, code, stapel) sluiten met Escape en geven de focus terug aan de knop.
    const balk = a && a.closest && a.closest(".nw-systeembalk, .im-x-systeembalk-deck");
    const kn = balk && balk.querySelector("[data-nw-syb-open][aria-expanded='true']");
    if (kn) { kn.click(); kn.focus({ preventScroll: true }); }
  });
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll(".im-x-systeembalk-gerold").forEach((b) => { b.classList.remove("im-x-systeembalk-gerold"); const k = b.querySelector("[data-im-x-syb-herlaad]"); if (k) k.disabled = false; b.setAttribute("role", "alert"); b.querySelector("[data-im-x-syb-vtekst]").textContent = "Versie 3.5.0 staat klaar; niet-opgeslagen invoer gaat bij herladen verloren."; b.querySelector("[data-im-x-syb-vnr]").textContent = "3.4.1"; });
  });
})();`;

const v = (n) => `im-x-systeembalk-${n}`;
const rol = (van, naar) => `<span class="${v("rol")}" aria-hidden="true">${[...van].map((c, i) => (c === "." ? "<span><span>.</span><span>.</span></span>" : `<span><span>${c}</span><span>${naar[i]}</span></span>`)).join("")}</span>`;
const iconen = `<span class="im-x-systeembalk-iconen">${[["info", "koffer"], ["aandacht", "pijl"], ["kritiek", "schild"], ["offline", "wifiUit"]].map(([t, n]) => ic(n, `nw-systeembalk-teken im-x-systeembalk-ic-${t}`)).join("")}</span>`;

export const sectie = {
  titel: "Systeembalk",
  doel: "Een paginabrede balk boven in de app voor een toestand van het systeem die blijft tot hij is opgelost of gezien: de werkomgevingsmodus, een nieuwe versie, een beveiligingsmelding of offline. Nog geen component in packages/ui; nu vier losse bouwsels: apps/web/src/app/Modusbalk.tsx (sticky, met venstermarkering), apps/web/src/app/Beveiligingsmeldingbalk.tsx (uitklapbaar), apps/web/src/app/NieuweVersie.tsx en de `offlinebalk` in apps/mobiel/src/App.tsx. Verschil met `Melding`: plaats (boven de pagina, over de volle breedte) en duur (blijft staan).",
  props: [
    ["toon", '"info" | "aandacht" | "kritiek" | "offline"', "Kleur en rol: info en offline krijgen `role=status`, aandacht en kritiek `role=alert`. Het pictogram en de tekst dragen de betekenis ook."],
    ["titel", "ReactNode", "Vetgedrukte eerste woorden, zoals Werkomgevingsmodus of U bent offline."],
    ["tekst", "ReactNode", "Eén of twee zinnen: wat er is en wat de gevolgen zijn."],
    ["acties", "ReactNode", "Knoppen of links (Wisselen, Herladen, Gezien, Opnieuw proberen); op een telefoon onder de tekst over de volle breedte."],
    ["sluitbaar", "boolean | (() => void)", "Toont een sluitknop van 44 px; een beveiligingsmelding is niet sluitbaar, alleen te bevestigen als gezien."],
    ["sticky", "boolean", "Blijft boven in het venster bij scrollen (werkomgevingsmodus)."],
    ["uitklap", "ReactNode", "Details achter een knop met `aria-expanded` en `aria-controls`; hoogstens een derde van het scherm, daarna scrolt hij zelf."],
    ["markeerVenster", "boolean", "Een rand rond het hele venster, zodat ook een schermafdruk de modus verraadt (nu alleen in Modusbalk)."],
  ],
  staten: [
    staat("Info: werkomgevingsmodus", app(kop() + balk("info", "koffer", modusTekst(), wisselLink(), { cls: "nw-systeembalk-sticky" }) + inhoud("Dossiers"), "nw-systeembalk-modus"), "Sticky met een rand rond het venster; geen beveiligingsmaatregel maar een vergissingsrem. <code>role=status</code>, geen beweging, verborgen bij afdrukken."),
    staat("Aandacht: nieuwe versie", app(kop() + balk("aandacht", "pijl", versieTekst, k("Herladen", "primary") + sluit("", "Later herinneren"), { rol: "alert" }) + inhoud("Verkoopfacturen")), "Nu een zwevend kaartje onderaan (NieuweVersie.tsx); als balk blijft hij zichtbaar zonder de inhoud te bedekken."),
    staat("Kritiek: beveiligingsmelding (uitgeklapt)", app(kop() + balk("kritiek", "schild", apparaat, detailKnop("nw-systeembalk-s3-det", true) + k("Gezien"), { rol: "alert", extra: details("nw-systeembalk-s3-det", true) }) + inhoud("Overzicht")), "Niet sluitbaar: alleen <em>Gezien</em>, met een verse code uit de authenticator-app. Nu in aandachtkleur; voorstel: kritiek."),
    staat("Offline", app(kop() + balk("offline", "wifiUit", offlineTekst, k("Opnieuw proberen")) + inhoud("Bankmutaties")), "Rustig grijs: offline is een stand, geen fout. Lokaal werken gaat door."),
    staat("Ingeklapt: meerdere balken", app(kop() + balk("kritiek", "stapel", `<strong>3 systeemmeldingen</strong> <span class="nw-systeembalk-samen" aria-hidden="true"><i></i><i></i><i></i></span> beveiliging, nieuwe versie, offline`, `<button type="button" class="btn btn-text nw-systeembalk-uitklap" data-nw-syb-open aria-expanded="false" aria-controls="nw-systeembalk-s5-lijst">Tonen${ic("neer")}</button>`, { rol: "alert", extra: `<div class="nw-systeembalk-lijst" id="nw-systeembalk-s5-lijst" hidden>${balk("kritiek", "schild", apparaat, k("Gezien"), { rol: "group" })}${balk("aandacht", "pijl", "<strong>Er is een nieuwe versie.</strong>", k("Herladen"), { rol: "group" })}${balk("offline", "wifiUit", "<strong>U bent offline.</strong>", "", { rol: "group" })}</div>` }) + inhoud("Overzicht")), "Meer dan één balk stapelt niet de pagina naar beneden: één regel met de zwaarste toon, uitklapbaar tot de losse balken."),
    staat("Telefoon: acties onder de tekst", tel(balk("aandacht", "pijl", versieTekst, k("Herladen", "primary") + k("Later"), { rol: "alert" }) + inhoud("Kerncijfers")), "Onder 560 px staan de acties op een eigen regel, elk minimaal 44 px hoog; de balk is nooit hoger dan een derde van het scherm."),
  ],
  verbeterpunten: [
    "Eén component vervangt vier losse balken met eigen kleuren, eigen hoogtes en eigen live-regio's; toon bepaalt rol, kleur en pictogram tegelijk.",
    "Een stapelregel (hoogstens één balk zichtbaar, de rest ingeklapt) voorkomt dat drie gelijktijdige meldingen de helft van een telefoonscherm innemen.",
    "Onderzoek eerst of het een variant `plaats=pagina` van Melding kan zijn; dan delen zij tekst, iconen en tonen en verschilt alleen de plek.",
  ],
};

export const varianten = [
  variant("Modusrand", app(kop() + balk("info", "koffer", modusTekst(`<span class="${v("klant")}" aria-live="polite">Bakkerij De Korenschoof BV</span>`), wisselLink("data-im-x-syb-klant"), { cls: `nw-systeembalk-sticky ${v("modusbalk")}` }) + inhoud("Dossiers"), v("rand")), "Een rand in de blauwe familie tekent zich om het hele venster zodra de modus aangaat. <em>Wisselen</em> laat de nieuwe klantnaam omhoog inschuiven, met een live-regio."),
  variant("Stapel", app(kop() + `<div class="${v("deck")}" id="im-x-systeembalk-v2-deck">${balk("kritiek", "schild", `<strong>Nieuw apparaat</strong> aan uw account toegevoegd <span class="${v("teller")}" aria-label="en nog 2 meldingen">+2</span>`, `<button type="button" class="btn btn-secondary nw-systeembalk-uitklap" data-nw-syb-open aria-expanded="false" aria-controls="im-x-systeembalk-v2-deck">Alle tonen${ic("neer")}</button>`, { rol: "alert" })}${balk("aandacht", "pijl", "<strong>Er is een nieuwe versie.</strong> Herlaad de pagina.", k("Herladen"), { rol: "group" })}${balk("offline", "wifiUit", "<strong>U bent offline.</strong> Wijzigingen worden lokaal bewaard.", "", { rol: "group" })}</div>` + inhoud("Overzicht")), "Drie balken liggen als een stapel kaarten; alleen de zwaarste is leesbaar. <em>Alle tonen</em> laat de andere twee eronder uitschuiven."),
  variant("Versiewissel", app(kop() + balk("aandacht", "pijl", `<strong>U werkt met versie ${rol("3.4.1", "3.5.0")}<span class="nw-systeembalk-sr" data-im-x-syb-vnr>3.4.1</span>.</strong> <span data-im-x-syb-vtekst>Versie 3.5.0 staat klaar; niet-opgeslagen invoer gaat bij herladen verloren.</span>`, k("Herladen (voorbeeld)", "primary", "data-im-x-syb-herlaad") + sluit("", "Later herinneren"), { rol: "alert", cls: v("versie"), extra: `<span class="${v("voortgang")}" aria-hidden="true"></span>` }) + inhoud("Verkoopfacturen")), "Een dunne lijn toont dat de nieuwe versie is binnengehaald. Herladen rolt het versienummer van 3.4.1 naar 3.5.0 en de balk wordt groen; de demo herlaadt niet echt. Opnieuw afspelen zet hem terug."),
  variant("Beveiliging met code", app(kop() + balk("kritiek", "schild", apparaat, detailKnop("im-x-systeembalk-v4-det") + k("Gezien", "secondary", "data-im-x-syb-gezien"), { rol: "alert", extra: `<div class="nw-systeembalk-details" id="im-x-systeembalk-v4-det" hidden><p class="${v("groepen")}">Vingerafdruk: <code>7F3A</code> <code>91C2</code> <code>E04B</code> <code>5D18</code></p><p>Was u dit niet? Neem dan direct contact op met de beheerder van uw werkomgeving.</p></div><div class="${v("code")}" hidden><div class="field"><label class="label" for="im-x-systeembalk-v4-code">Code uit uw authenticator-app</label><input class="input" id="im-x-systeembalk-v4-code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="000000" aria-describedby="im-x-systeembalk-v4-fout"></div>${k("Bevestigen", "primary", "data-im-x-syb-bevestig")}<p class="error" id="im-x-systeembalk-v4-fout" hidden>Vul de zes cijfers uit de app in.</p></div>` }).replace('<svg class="nw-systeembalk-ic nw-systeembalk-teken"', `<span class="${v("schild")}">$&`).replace("</svg><div class=\"nw-systeembalk-tekst\">", "</svg></span><div class=\"nw-systeembalk-tekst\">") + `<button type="button" class="btn btn-secondary ${v("terug")}" hidden>Melding terughalen (voorbeeld)</button><span class="nw-systeembalk-sr" role="status" data-im-x-syb-live></span>` + inhoud("Overzicht")), "Een zachte ring rond het schild trekt twee keer de aandacht en stopt. De vingerafdruk komt per groep binnen. <em>Gezien</em> vraagt eerst een code van zes cijfers; daarna schuift de balk weg."),
  variant("Herverbinden", app(kop() + balk("offline", "wifiUit", `<strong>U bent offline.</strong> <span data-im-x-syb-sec aria-hidden="true">Nieuwe poging over 15 s</span><span class="nw-systeembalk-sr" data-im-x-syb-melding>Nieuwe poging elke 15 seconden.</span>`, `<span class="${v("aftel")}" aria-hidden="true">${ic("wissel")}</span>` + k("Nu proberen", "secondary", "data-im-x-syb-nu"), { cls: v("herverbind") }) + inhoud("Bankmutaties")), "Een ring loopt in vijftien seconden leeg tot de volgende poging (een @property-waarde, alleen als de variant in beeld is). <em>Nu proberen</em> controleert direct; de stand blijft eerlijk offline."),
  variant("Telefoon: inschuiven en wegleggen", tel(balk("aandacht", "pijl", versieTekst, k("Herladen", "primary") + k("Later", "secondary", "data-im-x-syb-later"), { rol: "alert", cls: v("inschuif") }) + inhoud("Kerncijfers")).replace("<b>Start</b></div>", `<b>Start</b><button type="button" class="${v("pil")}" aria-label="Nieuwe versie: melding tonen" hidden>${ic("pijl")}1</button></div>`), "De balk schuift onder de kop naar binnen, met de acties onder de tekst. <em>Later</em> legt hem weg als pil in de kop; tik de pil om hem terug te halen."),
  variant("Telefoon: volledig scherm", tel(balk("kritiek", "schild", "<strong>Nieuw apparaat</strong> aan uw account toegevoegd.", `<button type="button" class="btn btn-secondary" data-im-x-syb-vol aria-haspopup="dialog" aria-expanded="false" aria-controls="im-x-systeembalk-v7-vol">Bekijken</button>`, { rol: "alert" }) + inhoud("Kerncijfers") + `<div class="${v("vol")}" id="im-x-systeembalk-v7-vol" role="dialog" aria-modal="true" aria-labelledby="im-x-systeembalk-v7-kop"><h4 id="im-x-systeembalk-v7-kop" tabindex="-1">${ic("schild")}Nieuw apparaat</h4><button type="button" class="nw-systeembalk-sluit" aria-label="Sluiten" data-im-x-syb-voldicht>${ic("kruis")}</button><p>Er is een apparaat aan uw account toegevoegd.</p><dl><dt>Apparaat</dt><dd>Laptop Marieke</dd><dt>Wanneer</dt><dd>24-11-2026 om 09:12</dd><dt>Vingerafdruk</dt><dd><code>7F3A 91C2 E04B 5D18</code></dd></dl><p>Was u dit niet? Neem dan direct contact op met de beheerder van uw werkomgeving.</p>${k("Gezien", "primary", "data-im-x-syb-voldicht")}${k("Ik was dit niet", "danger", "data-im-x-syb-voldicht")}</div>`, v("hoog")), "Op de telefoon is een kritieke melding één regel; <em>Bekijken</em> schuift een volledig scherm omhoog met alle details en twee duidelijke keuzes. Escape of sluiten brengt de focus terug."),
  variant("Toonwissel", app(kop() + `<div class="${v("demo")}"><div class="${v("keuze")}" role="group" aria-label="Toon van de balk">${[["info", "Info"], ["aandacht", "Aandacht"], ["kritiek", "Kritiek"], ["offline", "Offline"]].map(([t, l], i) => `<button type="button" data-im-x-syb-toon="${t}" aria-pressed="${i === 0}">${l}</button>`).join("")}</div></div>` + balk("info", "koffer", "<strong>Werkomgevingsmodus</strong> Van Dijk Accountants · Accountant · Klant: <strong>Bakkerij De Korenschoof BV</strong>", "", { cls: `${v("toon")}`, attr: ' data-toon="info" aria-live="polite"', extra: ["info", "aandacht", "kritiek", "offline"].map((t) => `<span class="${v("laag")} ${v(`laag-${t}`)}" aria-hidden="true"></span>`).join("") }).replace('nw-systeembalk-info ', "").replace(/<svg class="nw-systeembalk-ic nw-systeembalk-teken"[^]*?<\/svg>/, iconen) + inhoud("Overzicht")), "Eén balk, vier tonen: de achtergrondlagen vloeien in elkaar over en tekst en pictogram schuiven zacht in. Zo blijft de plek gelijk en verandert alleen de betekenis, met de juiste rol (status of alert)."),
];
