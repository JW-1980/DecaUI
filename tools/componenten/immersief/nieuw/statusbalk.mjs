// Kandidaat-component Statusbalk: de voetbalk onderaan elk scherm (opslag, sync,
// meldingen, AI-stand, bewaren, verbinding en versie). Ontwerp, geen implementatie in packages/ui (§2.1).
import { variant, staat } from "../runtime.mjs";

const P = {
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  wifi: '<path d="M5 12.5a10 10 0 0 1 14 0"/><path d="M2 9a15 15 0 0 1 20 0"/><path d="M8.5 16a5 5 0 0 1 7 0"/><path d="M12 20h.01"/>',
  wifiUit: '<path d="M8.5 16a5 5 0 0 1 7 0"/><path d="M5 12.5a10 10 0 0 1 4.2-2.4"/><path d="M2 9a15 15 0 0 1 4.4-2.8"/><path d="M12 20h.01"/><path d="m3 3 18 18"/>',
  wolk: '<path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9Z"/>',
  wolkUit: '<path d="M17.5 19H9a7 7 0 0 1-3.6-13"/><path d="M10.5 5.2A7 7 0 0 1 15.7 10h1.8a4.5 4.5 0 0 1 3 7.9"/><path d="m3 3 18 18"/>',
  sync: '<path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 21v-5h5"/><path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5"/>',
  ai: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 16v4M17 18h4"/>',
  bel: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a2 2 0 0 0 3.4 0"/>',
  vink: '<path d="M20 6 9 17l-5-5"/>',
  let: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
  pand: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 21v-4h6v4M8 7h.01M12 7h.01M16 7h.01M8 11h.01M12 11h.01M16 11h.01"/>',
  kal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  links: '<path d="m15 18-6-6 6-6"/>',
  rechts: '<path d="m9 18 6-6-6-6"/>',
  op: '<path d="m18 15-6-6-6 6"/>',
  kruis: '<path d="M18 6 6 18M6 6l12 12"/>',
  huis: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/>',
  bon: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/>',
  scan: '<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M7 12h10"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.4A8 8 0 1 1 21 12z"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  sleutel: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.3-9.3M16 7l3 3M14 9l2 2"/>',
  meer: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
};
const ic = (n, cls = "") =>
  `<svg class="nw-statusbalk-ic ${cls}" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[n]}</svg>`;

/** Eén statusitem. prio 1: tekst blijft altijd staan; 2: tekst vanaf 560 px; 3: tekst vanaf 820 px. */
const item = (icoon, tekst, { toon = "neutraal", prio = 2, titel = "", live = false, cls = "" } = {}) =>
  `<span class="nw-statusbalk-item nw-statusbalk-${toon} ${cls}" data-prio="${prio}"${titel ? ` title="${titel}"` : ""}${live ? ' role="status" aria-live="polite"' : ""}>${ic(icoon)}<span class="nw-statusbalk-tekst">${tekst}</span></span>`;
/** Statusitem als knop die een laag opent. */
const knop = (icoon, tekst, doel, { toon = "", prio = 2, open = false, cls = "", titel = "" } = {}) =>
  `<button type="button" class="nw-statusbalk-knop ${toon ? `nw-statusbalk-${toon}` : ""} ${cls}" data-prio="${prio}" data-nw-sb-open aria-haspopup="dialog" aria-expanded="${open}" aria-controls="${doel}"${titel ? ` title="${titel}"` : ""}>${ic(icoon)}<span class="nw-statusbalk-tekst">${tekst}</span></button>`;
const ruimte = '<span class="nw-statusbalk-ruimte" aria-hidden="true"></span>';
const balk = (inhoud, cls = "", attr = "") => `<footer class="nw-statusbalk ${cls}" aria-label="Status"${attr}>${inhoud}</footer>`;
const inhoud = (titel, extra = "") =>
  `<div class="nw-statusbalk-inhoud"><b>${titel}</b><span class="nw-statusbalk-regel" style="width:72%"></span><span class="nw-statusbalk-regel" style="width:48%"></span>${extra}</div>`;
const app = (binnen, cls = "") => `<div class="nw-statusbalk-app ${cls}">${binnen}</div>`;
const versie = item("info", "Versie 3.4.1", { prio: 3, cls: "nw-statusbalk-versie", titel: "Versie van de app; meer in Instellingen → Over" });
const online = item("wifi", "Online", { toon: "succes", prio: 3 });
const offline = item("wifiUit", "Offline", { toon: "aandacht", prio: 1 });
const slot = item("lock", "Versleuteld", { toon: "succes", prio: 3, titel: "Lokale database versleuteld" });
const onderNav = (actief = 0) =>
  `<nav class="nw-statusbalk-onder" aria-label="Hoofdmenu">${[["huis", "Overzicht"], ["scan", "Scannen"], ["sleutel", "Code"], ["chat", "Hub"], ["meer", "Meer"]]
    .map(([i, l], n) => `<a href="#statusbalk"${n === actief ? ' aria-current="page"' : ""}>${ic(i)}<span>${l}</span></a>`)
    .join("")}</nav>`;
const telefoon = (titel, binnen, cls = "") =>
  app(`<div class="nw-statusbalk-telkop">${ic("menu")}<span>${titel}</span></div>${binnen}`, `nw-statusbalk-tel ${cls}`);

export const css = `
.states:has(.nw-statusbalk-app) > .state, .im-grid:has(.nw-statusbalk-app) > .im-state { grid-column: 1 / -1; }
.nw-statusbalk-app { container-type: inline-size; position: relative; display: flex; flex-direction: column; width: 100%; min-width: 0; min-height: 150px; border: 1px solid var(--outline-variant); border-radius: 10px; overflow: hidden; background: var(--surface); text-align: left; }
.nw-statusbalk-hoog { min-height: 270px; }
.nw-statusbalk-hoger { min-height: 330px; }
@media (max-width: 600px) { .nw-statusbalk-hoog { min-height: 360px; } .nw-statusbalk-hoger { min-height: 480px; } }
.nw-statusbalk-inhoud { flex: 1; display: grid; gap: 8px; align-content: start; padding: 12px 14px; min-width: 0; }
.nw-statusbalk-inhoud b { font-size: .9rem; }
.nw-statusbalk-regel { display: block; height: 8px; border-radius: 4px; background: var(--surface-container); }
.nw-statusbalk { position: relative; display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; min-height: 32px; padding: 4px 12px; border-top: 1px solid var(--outline-variant); background: var(--surface-lowest); color: var(--on-surface-variant); font-size: .78rem; line-height: 1.3; }
.nw-statusbalk-ruimte { flex: 1 1 0; min-width: 0; }
.nw-statusbalk-item { display: inline-flex; align-items: center; gap: 6px; min-width: 0; white-space: nowrap; }
.nw-statusbalk-ic { flex: none; width: 14px; height: 14px; }
.nw-statusbalk-succes { color: var(--succes-tekst); }
.nw-statusbalk-aandacht { color: var(--aandacht-tekst); }
.nw-statusbalk-info { color: var(--info-tekst); }
.nw-statusbalk-kritiek { color: var(--kritiek-tekst); }
.nw-statusbalk-knop { position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-height: 26px; min-width: 32px; margin: 0 -4px; padding: 2px 8px; border: 1px solid var(--outline-variant); border-radius: 6px; background: transparent; color: var(--primary); font: inherit; white-space: nowrap; cursor: pointer; }
.nw-statusbalk-knop::after { content: ""; position: absolute; inset: -9px -6px; }
.nw-statusbalk-knop:hover, .nw-statusbalk-knop[aria-expanded="true"] { background: var(--surface-container); }
.nw-statusbalk-knop:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.nw-statusbalk-knop.nw-statusbalk-kritiek { color: var(--kritiek-tekst); background: var(--kritiek-vlak); border-color: var(--kritiek-rand); }
.nw-statusbalk-knop.nw-statusbalk-aandacht { color: var(--aandacht-tekst); background: var(--aandacht-vlak); border-color: var(--aandacht-rand); }
.nw-statusbalk-tel-n { min-width: 18px; padding: 0 5px; border-radius: 999px; background: var(--primary); color: #fff; font-size: .7rem; font-weight: 700; text-align: center; }
.nw-statusbalk-draai { animation: nw-statusbalk-draai 1.1s linear infinite; }
@keyframes nw-statusbalk-draai { to { transform: rotate(360deg); } }
.nw-statusbalk-pop { position: absolute; right: 8px; bottom: calc(100% + 6px); z-index: 3; width: min(300px, calc(100% - 16px)); padding: 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); box-shadow: 0 6px 18px rgba(11,28,48,.12); color: var(--on-surface); font-size: .82rem; white-space: normal; overflow-wrap: anywhere; }
.nw-statusbalk-pop[hidden] { display: none; }
.nw-statusbalk-pop:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.nw-statusbalk-pop strong { display: block; margin-bottom: 4px; }
.nw-statusbalk-pop p { margin: 0 0 10px; color: var(--on-surface-variant); }
.nw-statusbalk-pop ul { margin: 0 0 10px; padding-left: 18px; }
.nw-statusbalk-pop .btn { min-height: 44px; width: 100%; }
.nw-statusbalk-tel { max-width: 340px; min-height: 320px; margin: 0 auto; border-color: var(--outline); border-radius: 22px; }
.nw-statusbalk-telkop { display: flex; align-items: center; gap: 10px; min-height: 48px; padding: 0 14px; border-bottom: 1px solid var(--outline-variant); background: var(--surface-lowest); font-weight: 600; font-size: .9rem; }
.nw-statusbalk-telkop .nw-statusbalk-ic { width: 18px; height: 18px; color: var(--primary); }
.nw-statusbalk-onder { margin: 0; display: grid; grid-template-columns: minmax(0, 1.3fr) repeat(4, minmax(0, 1fr)); border-top: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.nw-statusbalk-onder a { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; min-height: 54px; min-width: 0; padding: 0 1px; color: var(--on-surface-variant); font-size: .6875rem; text-align: center; text-decoration: none; hyphens: auto; }
@container (max-width: 290px) { .nw-statusbalk-onder a { letter-spacing: -.02em; padding: 0; } }
@container (max-width: 250px) { .nw-statusbalk-onder a { font-size: .625rem; letter-spacing: -.03em; } }
.nw-statusbalk-onder a .nw-statusbalk-ic { width: 20px; height: 20px; }
.nw-statusbalk-onder a[aria-current="page"] { color: var(--primary); font-weight: 700; }
.nw-statusbalk-verborgen, .nw-statusbalk-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@container (max-width: 819px) { .nw-statusbalk [data-prio="3"] .nw-statusbalk-tekst { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); } }
@container (max-width: 559px) {
  .nw-statusbalk { gap: 2px 8px; min-height: 44px; padding: 2px 8px; }
  .nw-statusbalk-ruimte, .nw-statusbalk-versie { display: none; }
  .nw-statusbalk [data-prio="2"] .nw-statusbalk-tekst { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  .nw-statusbalk-item { min-height: 36px; min-width: 28px; justify-content: center; }
  .nw-statusbalk-knop { min-height: 40px; min-width: 40px; margin: 0; }
  .nw-statusbalk-knop::after { inset: -2px; }
  .nw-statusbalk-ic { width: 16px; height: 16px; }
}
@media print { .nw-statusbalk { display: none; } }

/* Varianten */
.im-x-statusbalk-synclijn::before { content: ""; position: absolute; left: 0; right: 0; top: -1px; height: 2px; background: linear-gradient(90deg, transparent, #316bf3 30%, #0051d5 50%, #316bf3 70%, transparent); transform: translateX(-100%); opacity: 0; }
.im-x-statusbalk-synclijn[data-stand="bezig"]::before { opacity: 1; animation: im-x-statusbalk-veeg 1.6s cubic-bezier(.45,0,.55,1) infinite; }
.im-x-statusbalk-synclijn[data-stand="klaar"]::before { background: linear-gradient(90deg, #0051d5, #047857); transform: none; transform-origin: left; animation: im-x-statusbalk-af 1.4s cubic-bezier(.2,.8,.2,1) forwards; }
@keyframes im-x-statusbalk-veeg { from { transform: translateX(-100%); } to { transform: translateX(100%); } }
@keyframes im-x-statusbalk-af { 0% { transform: scaleX(0); opacity: 1; } 55% { transform: scaleX(1); opacity: 1; } 100% { transform: scaleX(1); opacity: 0; } }
.im-x-statusbalk-synclijn[data-stand="bezig"] [data-im-x-sb-syncicoon] svg { animation: nw-statusbalk-draai 1.1s linear infinite; }
.im-x-statusbalk-synclijn [data-im-x-sb-synctekst] { transition: color .3s; }
.im-x-statusbalk-glas { min-height: 290px; background: linear-gradient(160deg, #f3f6ff, #e9efff 55%, #f1edff); }
@media (max-width: 600px) { .im-x-statusbalk-glas { min-height: 380px; } }
.im-x-statusbalk-grafiek { display: flex; align-items: flex-end; gap: 6px; height: 70px; padding-top: 6px; }
.im-x-statusbalk-grafiek i { flex: 1; max-width: 26px; border-radius: 4px 4px 0 0; background: linear-gradient(180deg, #316bf3, #00288e); opacity: .55; }
.im-x-statusbalk-dok { position: absolute; left: 10px; right: 10px; bottom: 10px; border: 1px solid rgba(0,40,142,.14); border-radius: 14px; background: rgba(255,255,255,.74); backdrop-filter: blur(10px) saturate(1.3); -webkit-backdrop-filter: blur(10px) saturate(1.3); }
.im-x-statusbalk-dok::after { content: ""; position: absolute; inset: 0; border-radius: inherit; background: radial-gradient(circle 90px at var(--mx) var(--my), rgba(49,107,243,.14), transparent 70%); opacity: 0; transition: opacity .3s; pointer-events: none; }
.im-x-statusbalk-dok:hover::after, .im-x-statusbalk-dok:focus-within::after { opacity: 1; }
.im-x-statusbalk-dok .nw-statusbalk-knop { border-radius: 999px; background: rgba(255,255,255,.6); }
.im-x-statusbalk-dok .nw-statusbalk-knop:focus-visible { box-shadow: 0 0 0 4px rgba(49,107,243,.18); }
.im-x-statusbalk-per { display: inline-flex; align-items: center; gap: 2px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); }
.im-x-statusbalk-per button { position: relative; display: inline-grid; place-items: center; flex: none; width: 30px; height: 30px; margin: 2px; border: 0; border-radius: 6px; background: transparent; color: var(--primary); cursor: pointer; }
.im-x-statusbalk-per button::after { content: ""; position: absolute; inset: -7px; }
.im-x-statusbalk-per button:disabled { color: var(--outline-variant); cursor: not-allowed; }
.im-x-statusbalk-per button:hover:not(:disabled) { background: var(--surface-container); }
.im-x-statusbalk-maand { display: inline-flex; align-items: center; gap: 6px; min-width: 8.5em; flex: 0 1 auto; justify-content: center; padding: 0 4px; overflow: hidden; white-space: nowrap; color: var(--on-surface); }
.im-x-statusbalk-maand span { display: inline-block; }
.im-x-statusbalk-maand.im-x-statusbalk-vooruit span { animation: im-x-statusbalk-in-r .38s cubic-bezier(.2,.8,.2,1); }
.im-x-statusbalk-maand.im-x-statusbalk-terug span { animation: im-x-statusbalk-in-l .38s cubic-bezier(.2,.8,.2,1); }
@keyframes im-x-statusbalk-in-r { from { transform: translateX(14px); opacity: 0; } }
@keyframes im-x-statusbalk-in-l { from { transform: translateX(-14px); opacity: 0; } }
.im-x-statusbalk-dicht { display: inline-flex; align-items: center; gap: 4px; padding: 0 6px; border-radius: 999px; background: var(--surface-container); color: var(--on-surface-variant); font-size: .7rem; font-weight: 600; transition: opacity .3s, transform .3s cubic-bezier(.2,.8,.2,1); }
.im-x-statusbalk-dicht[hidden] { display: inline-flex; opacity: 0; transform: scale(.85); visibility: hidden; }
.im-x-statusbalk-adem { position: relative; width: 8px; height: 8px; border-radius: 50%; background: #316bf3; }
.im-x-statusbalk-adem::after { content: ""; position: absolute; inset: 0; border-radius: 50%; background: #316bf3; animation: im-x-statusbalk-adem 2.6s cubic-bezier(.4,0,.6,1) infinite; }
@keyframes im-x-statusbalk-adem { 0% { transform: scale(1); opacity: .5; } 70%, 100% { transform: scale(2.6); opacity: 0; } }
.im-x-statusbalk-aipop { transform-origin: bottom right; transition: opacity .3s, transform .3s cubic-bezier(.2,.8,.2,1); }
.im-x-statusbalk-aipop[hidden] { display: block; visibility: hidden; opacity: 0; transform: translateY(6px) scale(.98); }
.im-x-statusbalk-aipop li { margin-bottom: 4px; }
.im-x-statusbalk-aipop li span { color: var(--on-surface-variant); }
.im-x-statusbalk-net { position: relative; overflow: hidden; }
.im-x-statusbalk-net::before { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, var(--aandacht-vlak), #fff7e0 60%, var(--aandacht-vlak)); opacity: 0; transition: opacity .45s; pointer-events: none; }
.im-x-statusbalk-net.im-x-statusbalk-uit::before { opacity: 1; }
.im-x-statusbalk-net > * { position: relative; }
.im-x-statusbalk-flip { display: inline-grid; perspective: 300px; }
.im-x-statusbalk-flip > span { grid-area: 1 / 1; display: inline-flex; align-items: center; gap: 6px; backface-visibility: hidden; transition: transform .5s cubic-bezier(.2,.8,.2,1), opacity .5s; }
.im-x-statusbalk-flip > span:last-child { transform: rotateX(180deg); opacity: 0; }
.im-x-statusbalk-uit .im-x-statusbalk-flip > span:first-child { transform: rotateX(-180deg); opacity: 0; }
.im-x-statusbalk-uit .im-x-statusbalk-flip > span:last-child { transform: none; opacity: 1; }
.im-x-statusbalk-rij { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.im-x-statusbalk-rij .nw-statusbalk-knop { margin: 0; min-height: 40px; max-width: 100%; white-space: normal; text-align: left; }
.im-x-statusbalk-schakel { gap: 10px; }
.im-x-statusbalk-spoor-sw { position: relative; width: 34px; height: 20px; border-radius: 999px; background: var(--outline); transition: background .3s; }
.im-x-statusbalk-spoor-sw::after { content: ""; position: absolute; top: 3px; left: 3px; width: 14px; height: 14px; border-radius: 50%; background: #fff; transition: transform .3s cubic-bezier(.2,.8,.2,1); }
[aria-checked="true"] > .im-x-statusbalk-spoor-sw { background: var(--primary); }
[aria-checked="true"] > .im-x-statusbalk-spoor-sw::after { transform: translateX(14px); }
.im-x-statusbalk-stip { display: flex; align-items: center; gap: 10px; width: 100%; min-height: 44px; padding: 0 12px; border: 0; border-top: 1px solid var(--outline-variant); background: var(--surface-lowest); color: var(--on-surface); font: inherit; font-size: .8rem; text-align: left; cursor: pointer; }
.im-x-statusbalk-stip:focus-visible { outline: 2px solid var(--secondary); outline-offset: -2px; }
.im-x-statusbalk-stippen { display: inline-flex; gap: 3px; }
.im-x-statusbalk-stippen i { width: 8px; height: 8px; border-radius: 50%; background: var(--succes-tekst); }
.im-x-statusbalk-stippen i:nth-child(2) { background: #316bf3; }
.im-x-statusbalk-stippen i:nth-child(3) { background: var(--aandacht-tekst); }
.im-x-statusbalk-stip .nw-statusbalk-ic:last-child { margin-left: auto; color: var(--primary); transition: transform .3s; }
.im-x-statusbalk-stip[aria-expanded="true"] .nw-statusbalk-ic:last-child { transform: rotate(180deg); }
.im-x-statusbalk-scherm { position: absolute; inset: 48px 0 0; background: rgba(11,28,48,.28); opacity: 0; transition: opacity .35s; pointer-events: none; }
.im-x-statusbalk-lade { position: absolute; left: 0; right: 0; bottom: 0; z-index: 2; padding: 8px 14px 14px; border-top: 1px solid var(--outline-variant); border-radius: 16px 16px 0 0; background: var(--surface-lowest); max-height: calc(100% - 56px); overflow: auto; transform: translateY(105%); transition: transform .42s cubic-bezier(.2,.8,.2,1); visibility: hidden; }
.im-x-statusbalk-lade[hidden] { display: block; }
.im-x-statusbalk-lade-open .im-x-statusbalk-lade { transform: none; visibility: visible; }
.im-x-statusbalk-lade-open .im-x-statusbalk-scherm { opacity: 1; pointer-events: auto; }
.im-x-statusbalk-greep { display: block; width: 36px; height: 4px; margin: 0 auto 8px; border-radius: 2px; background: var(--outline-variant); }
.im-x-statusbalk-lade h4 { display: flex; align-items: center; justify-content: space-between; margin: 0 0 6px; font-size: .9rem; }
.im-x-statusbalk-lade ul { margin: 0; padding: 0; list-style: none; }
.im-x-statusbalk-lade li { display: flex; align-items: center; gap: 10px; min-height: 40px; border-bottom: 1px solid var(--surface-container); font-size: .82rem; }
.im-x-statusbalk-lade li:last-child { border-bottom: 0; }
.im-x-statusbalk-lade li small { margin-left: auto; color: var(--on-surface-variant); text-align: right; }
.im-x-statusbalk-lade-open .im-x-statusbalk-lade li { animation: im-x-statusbalk-rij .4s cubic-bezier(.2,.8,.2,1) backwards; }
.im-x-statusbalk-lade li:nth-child(2) { animation-delay: .05s; } .im-x-statusbalk-lade li:nth-child(3) { animation-delay: .1s; } .im-x-statusbalk-lade li:nth-child(4) { animation-delay: .15s; } .im-x-statusbalk-lade li:nth-child(5) { animation-delay: .2s; }
@keyframes im-x-statusbalk-rij { from { transform: translateY(8px); opacity: 0; } }
.im-x-statusbalk-sluit { display: inline-grid; place-items: center; width: 44px; height: 44px; margin-right: -10px; border: 0; border-radius: 50%; background: transparent; color: var(--on-surface-variant); cursor: pointer; }
.im-x-statusbalk-strook { display: flex; gap: 8px; padding: 8px 12px; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; border-top: 1px solid var(--outline-variant); background: var(--surface-lowest); -webkit-mask-image: linear-gradient(90deg, transparent, #000 14px, #000 calc(100% - 22px), transparent); mask-image: linear-gradient(90deg, transparent, #000 14px, #000 calc(100% - 22px), transparent); }
.im-x-statusbalk-strook::-webkit-scrollbar { display: none; }
.im-x-statusbalk-strook:focus-visible { outline: 2px solid var(--secondary); outline-offset: -2px; }
.im-x-statusbalk-chip { flex: none; display: inline-flex; align-items: center; gap: 6px; min-height: 32px; padding: 0 10px; border: 1px solid var(--outline-variant); border-radius: 999px; background: var(--surface); font-size: .76rem; white-space: nowrap; scroll-snap-align: start; }
.im-x-statusbalk-chip.nw-statusbalk-aandacht { background: var(--aandacht-vlak); border-color: var(--aandacht-rand); }
.im-x-statusbalk-strook .im-x-statusbalk-chip { animation: im-x-statusbalk-chip .5s cubic-bezier(.2,.8,.2,1) backwards; }
.im-x-statusbalk-strook .im-x-statusbalk-chip:nth-child(2) { animation-delay: .06s; } .im-x-statusbalk-strook .im-x-statusbalk-chip:nth-child(3) { animation-delay: .12s; } .im-x-statusbalk-strook .im-x-statusbalk-chip:nth-child(n+4) { animation-delay: .18s; }
@keyframes im-x-statusbalk-chip { from { transform: translateX(16px); opacity: 0; } }
@property --im-x-statusbalk-p { syntax: "<number>"; inherits: false; initial-value: 100; }
.im-x-statusbalk-ring { position: relative; flex: none; width: 16px; height: 16px; border-radius: 50%; background: conic-gradient(var(--succes-tekst) calc(var(--im-x-statusbalk-p) * 1%), var(--surface-container) 0); -webkit-mask: radial-gradient(circle 5px, transparent 97%, #000); mask: radial-gradient(circle 5px, transparent 97%, #000); }
.im-x-statusbalk-bezig .im-x-statusbalk-ring { animation: im-x-statusbalk-vul .9s cubic-bezier(.2,.8,.2,1) forwards; }
@keyframes im-x-statusbalk-vul { from { --im-x-statusbalk-p: 0; } to { --im-x-statusbalk-p: 100; } }
.im-x-statusbalk-spoor { display: inline-flex; align-items: center; gap: 5px; margin: 0; padding: 0 2px; list-style: none; }
.im-x-statusbalk-spoor li { width: 6px; height: 6px; border-radius: 50%; background: #7fa3f5; opacity: .45; }
.im-x-statusbalk-spoor li:last-child { opacity: 1; background: var(--succes-tekst); animation: im-x-statusbalk-plop .45s cubic-bezier(.3,1.5,.5,1); }
@keyframes im-x-statusbalk-plop { from { transform: scale(0); } }
.im-x-statusbalk-hist { margin: 0 0 10px; padding: 0; list-style: none; }
.im-x-statusbalk-hist li { display: flex; justify-content: space-between; gap: 8px; padding: 4px 0; border-bottom: 1px solid var(--surface-container); }
@media (prefers-reduced-motion: reduce) {
  .nw-statusbalk-draai, .im-x-statusbalk-adem::after, .im-x-statusbalk-synclijn [data-im-x-sb-syncicoon] svg, .im-x-statusbalk-synclijn::before, .im-x-statusbalk-lade li, .im-x-statusbalk-strook .im-x-statusbalk-chip, .im-x-statusbalk-bezig .im-x-statusbalk-ring, .im-x-statusbalk-spoor li:last-child, .im-x-statusbalk-maand span { animation: none !important; }
  .im-x-statusbalk-synclijn[data-stand="bezig"]::before { transform: none; }
}
`;

export const js = `(() => {
  const focus = (el) => { if (el) el.focus({ preventScroll: true }); };
  const sluit = (k) => { const p = document.getElementById(k.getAttribute("aria-controls")); k.setAttribute("aria-expanded", "false"); if (p) p.hidden = true; const r = k.closest(".im-x-statusbalk-ladeapp"); if (r) r.classList.remove("im-x-statusbalk-lade-open"); };
  const opent = (k) => {
    const app = k.closest(".nw-statusbalk-app"); if (app) app.querySelectorAll('[data-nw-sb-open][aria-expanded="true"]').forEach((o) => { if (o !== k) sluit(o); });
    const p = document.getElementById(k.getAttribute("aria-controls")); k.setAttribute("aria-expanded", "true"); if (p) p.hidden = false;
    const r = k.closest(".im-x-statusbalk-ladeapp");
    if (r) { r.classList.add("im-x-statusbalk-lade-open"); const f = p && p.querySelector("button"); if (f) setTimeout(() => focus(f), 60); }
    else if (p) { if (!p.hasAttribute("tabindex")) p.setAttribute("tabindex", "-1"); focus(p); }
  };
  const MAAND = ["januari", "februari", "maart", "april", "mei", "juni", "juli", "augustus", "september", "oktober", "november", "december"];
  const tijd = (basis, plus) => { const m = basis + plus; return String(14 + Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"); };
  document.addEventListener("click", (e) => {
    const t = e.target.closest ? e.target : null; if (!t) return;
    const open = t.closest("[data-nw-sb-open]");
    if (open) { open.getAttribute("aria-expanded") === "true" ? sluit(open) : opent(open); return; }
    const dicht = t.closest("[data-nw-sb-sluit]");
    if (dicht) { const k = dicht.closest(".nw-statusbalk-app").querySelector('[aria-controls="' + dicht.getAttribute("data-nw-sb-sluit") + '"]'); if (k) { sluit(k); focus(k); } return; }
    const scherm = t.closest(".im-x-statusbalk-scherm");
    if (scherm) { const k = scherm.parentElement.querySelector("[data-nw-sb-open]"); if (k) sluit(k); return; }
    const opnieuw = t.closest("[data-nw-sb-opnieuw]");
    if (opnieuw) {
      const balk = opnieuw.closest(".nw-statusbalk"), k = balk.querySelector(".nw-statusbalk-kritiek[data-nw-sb-open]");
      opnieuw.closest(".nw-statusbalk-pop").hidden = true;
      if (k) { const s = document.createElement("span"); s.className = "nw-statusbalk-item nw-statusbalk-succes"; s.setAttribute("role", "status"); s.dataset.prio = "1"; s.innerHTML = '<svg class="nw-statusbalk-ic" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><span class="nw-statusbalk-tekst">Opgeslagen om 14:33</span>'; s.tabIndex = -1; k.replaceWith(s); focus(s); }
      return;
    }
    const sync = t.closest("[data-im-x-sb-sync]");
    if (sync) {
      const b = sync.closest(".nw-statusbalk-app").querySelector(".im-x-statusbalk-synclijn"), tx = b.querySelector("[data-im-x-sb-synctekst]");
      sync.disabled = true; b.dataset.stand = "bezig"; let n = 0;
      const stap = setInterval(() => { n += 3; tx.textContent = "Synchroniseren… " + Math.min(n, 12) + " van 12"; if (n >= 12) { clearInterval(stap); b.dataset.stand = "klaar"; tx.textContent = "Gesynchroniseerd om " + tijd(32, 1); tx.parentElement.className = tx.parentElement.className.replace("nw-statusbalk-info", "nw-statusbalk-succes"); sync.disabled = false; } }, 550);
      return;
    }
    const per = t.closest("[data-im-x-sb-per]");
    if (per) {
      const groep = per.closest(".im-x-statusbalk-per"), lab = groep.querySelector(".im-x-statusbalk-maand"), stap = Number(per.dataset.imXSbPer);
      let i = Number(groep.dataset.i) + stap; i = Math.max(0, Math.min(11, i)); groep.dataset.i = i;
      lab.querySelector("span").textContent = MAAND[i] + " 2026";
      lab.classList.remove("im-x-statusbalk-vooruit", "im-x-statusbalk-terug"); void lab.offsetWidth; lab.classList.add(stap > 0 ? "im-x-statusbalk-vooruit" : "im-x-statusbalk-terug");
      groep.querySelector("[data-im-x-sb-per='-1']").disabled = i === 0; groep.querySelector("[data-im-x-sb-per='1']").disabled = i === 11;
      const d = groep.parentElement.querySelector(".im-x-statusbalk-dicht"); d.hidden = i > 8;
      groep.parentElement.querySelector(".nw-statusbalk-sr").textContent = "Periode " + MAAND[i] + " 2026, " + (i > 8 ? "open" : "afgesloten: boekingen zijn onwijzigbaar");
      return;
    }
    const net = t.closest("[data-im-x-sb-net]");
    if (net) {
      const app = net.closest(".nw-statusbalk-app"), b = app.querySelector(".im-x-statusbalk-net"), aan = net.getAttribute("aria-checked") !== "true";
      net.setAttribute("aria-checked", String(aan)); b.classList.toggle("im-x-statusbalk-uit", !aan);
      const [voor, achter] = b.querySelectorAll(".im-x-statusbalk-flip > span"); voor.setAttribute("aria-hidden", String(!aan)); achter.setAttribute("aria-hidden", String(aan));
      const w = b.querySelector("[data-im-x-sb-wacht]"), wt = w.querySelector(".nw-statusbalk-tekst"); clearInterval(b._iv);
      if (!aan) { b._n = 4; wt.textContent = "4 wachten op sync"; w.className = "nw-statusbalk-item nw-statusbalk-aandacht"; }
      else { b._iv = setInterval(() => { b._n -= 1; if (b._n > 0) wt.textContent = "Versturen… nog " + b._n; else { clearInterval(b._iv); wt.textContent = "Alles gesynchroniseerd"; w.className = "nw-statusbalk-item nw-statusbalk-succes"; } }, 380); }
      return;
    }
    const bewaar = t.closest("[data-im-x-sb-bewaar]");
    if (bewaar) {
      const app = bewaar.closest(".nw-statusbalk-app"), it = app.querySelector(".im-x-statusbalk-bewaar"), tx = it.querySelector(".nw-statusbalk-tekst"), spoor = app.querySelector(".im-x-statusbalk-spoor"), hist = app.querySelector(".im-x-statusbalk-hist");
      bewaar.disabled = true; it.classList.remove("im-x-statusbalk-bezig"); void it.offsetWidth; it.classList.add("im-x-statusbalk-bezig"); tx.textContent = "Opslaan…";
      setTimeout(() => {
        app._n = (app._n || 0) + 1; const tt = tijd(32, app._n); tx.textContent = "Opgeslagen om " + tt; bewaar.disabled = false;
        const li = document.createElement("li"); li.title = tt; spoor.appendChild(li); while (spoor.children.length > 5) spoor.firstElementChild.remove();
        const h = document.createElement("li"); h.innerHTML = "<span>Verkoopfactuur 2026-0142</span><span>" + tt + "</span>"; hist.prepend(h); while (hist.children.length > 4) hist.lastElementChild.remove();
        app.querySelector("[data-im-x-sb-live]").textContent = "Opgeslagen om " + tt;
      }, 900);
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const a = document.activeElement, app = a && a.closest && a.closest(".nw-statusbalk-app"); if (!app) return;
    const k = app.querySelector('[data-nw-sb-open][aria-expanded="true"]'); if (k) { sluit(k); focus(k); }
  });
})();`;

const v = (naam) => `im-x-statusbalk-${naam}`;

export const sectie = {
  titel: "Statusbalk",
  doel: "De voetbalk onderaan elk scherm: de stand van de opslag en de sync, meldingen, de AI-stand, automatisch bewaren, online of offline en de versie. Nog geen component in packages/ui; nu gedeeld binnen de webclient als `Statusbalk` en `Statusitem` (apps/web/src/app/frame/Statusbalk.tsx, apps/web/src/app/frame/Statusitems.tsx, gebruikt in Frame.tsx, PortaalSchil.tsx en gemeenschap/ChatShell.tsx), met een eigen `offlinebalk` in apps/mobiel/src/App.tsx.",
  props: [
    ["links", "ReactNode", "Items links: de stand van de opslag of de dienst (versleuteld, cloud, Hub)."],
    ["rechts", "ReactNode", "Items rechts, vóór de vaste items: meldingen, de AI-stand, automatisch bewaren, de sync."],
    ["vasteItems", "boolean", "Online of offline en de versie; standaard aan, zodat elk scherm ze toont."],
    ["inert", "boolean", "Zet `inert` terwijl een menu of lade open is (nu `navOpen`)."],
    ["Statusitem.icoon", "ReactNode", "Decoratief pictogram (`aria-hidden`); de tekst blijft de toegankelijke naam, ook als hij visueel verdwijnt."],
    ["Statusitem.toon", '"neutraal" | "succes" | "info" | "aandacht" | "kritiek"', "Kleur van de toestand; nooit de enige drager van betekenis (de tekst zegt het ook)."],
    ["Statusitem.prioriteit", "1 | 2 | 3", "Voorstel: 1 houdt altijd tekst (offline, fout, wachtende sync); 2 verliest de tekst onder 560 px; 3 onder 820 px. Vervangt het afbreken over vele regels."],
    ["Statusitem.onKlik", "() => void", "Maakt het item een knop met `aria-haspopup` en `aria-expanded` (bewaargeschiedenis, syncconflicten, AI)."],
    ["Statusitem.live", "boolean", "`role=status` met `aria-live=polite` voor een wisselende stand (bewaren, sync)."],
  ],
  staten: [
    staat("Standaard (desktop)", app(inhoud("Verkoopfacturen") + balk(slot + ruimte + `<button type="button" class="nw-statusbalk-knop" data-prio="2" data-nw-sb-open aria-haspopup="dialog" aria-expanded="false" aria-controls="nw-statusbalk-s1-mld">${ic("bel")}<span class="nw-statusbalk-tel-n">3</span><span class="nw-statusbalk-tekst">meldingen</span></button>` + `<div class="nw-statusbalk-pop" id="nw-statusbalk-s1-mld" role="dialog" aria-label="Meldingen" hidden><strong>3 meldingen</strong><ul><li>Btw-aangifte Q4 klaarzetten vóór 31-01-2027</li><li>2 bankmutaties wachten op koppeling</li></ul><button type="button" class="btn btn-secondary" data-nw-sb-sluit="nw-statusbalk-s1-mld">Sluiten</button></div>` + item("ai", "AI: lokaal (Gemma)", { toon: "info" }) + item("vink", "Opgeslagen om 14:32", { toon: "succes", titel: "Elke wijziging wordt in de versleutelde database bewaard. Niets gaat naar de cloud." }) + item("wolkUit", "Sync uit", { prio: 3, titel: "Deze administratie is alleen lokaal" }) + online + versie), "nw-statusbalk-hoog"), "Eén regel vanaf 820 px containerbreedte (de volle breedte van de catalogus, zodat de desktopvorm hier zichtbaar is). Smaller verliezen eerst de items met prioriteit 3 hun tekst (versleuteld, sync, online, versie), dan die met 2. Meldingen is een knop: hij opent een laag, Escape sluit."),
    staat("Offline", app(inhoud("Bankmutaties") + balk(slot + ruimte + item("ai", "AI: lokaal (Gemma)", { toon: "info", titel: "Het lokale model werkt ook offline" }) + item("vink", "Opgeslagen om 14:32", { toon: "succes" }) + item("wolk", "4 wijzigingen wachten op sync", { toon: "aandacht", prio: 1 }) + offline + versie)), "Offline en de wachtende sync houden altijd hun tekst (prioriteit 1). Lokaal werken en de lokale AI gaan door; de sync wacht tot er weer verbinding is."),
    staat("Bewaren en sync bezig", app(inhoud("Inkoopfactuur bewerken") + balk(slot + ruimte + `<span class="nw-statusbalk-item nw-statusbalk-info" data-prio="2" role="status" aria-live="polite">${ic("sync", "nw-statusbalk-draai")}<span class="nw-statusbalk-tekst">Opslaan…</span></span>` + item("wolk", "Synchroniseren… 3 van 12", { toon: "info", prio: 2, live: true }) + online + versie)), "Beide items zijn een live-regio; het draaiende pictogram stopt bij verminderde beweging, de tekst draagt de betekenis."),
    staat("Bewaren mislukt (kritiek, klikbaar)", app(inhoud("Verkoopfactuur 2026-0142", '<span class="nw-statusbalk-regel" style="width:60%"></span><span class="nw-statusbalk-regel" style="width:30%"></span>') + balk(slot + ruimte + knop("let", "Niet opgeslagen", "nw-statusbalk-s4-pop", { toon: "kritiek", prio: 1, open: true }) + `<div class="nw-statusbalk-pop" id="nw-statusbalk-s4-pop" role="dialog" aria-labelledby="nw-statusbalk-s4-kop"><strong id="nw-statusbalk-s4-kop">De invoer is niet bewaard</strong><p>Uw invoer blijft op dit scherm staan; probeer het opnieuw. Lukt het niet, kopieer dan de tekst.</p><button type="button" class="btn btn-primary" data-nw-sb-opnieuw>Opnieuw proberen</button></div>` + online + versie), "nw-statusbalk-hoog"), "De kritieke stand is een knop met de uitleg in een laag (<code>aria-expanded</code>). <em>Opnieuw proberen</em> vervangt het item in deze demo door <em>Opgeslagen</em>."),
    staat("Cloud: syncconflict", app(inhoud("Relaties") + balk(item("wolk", "Werkomgeving Van Dijk", { toon: "succes", prio: 2, titel: "Gekoppeld aan een cloudwerkomgeving" }) + ruimte + knop("sync", "2 conflicten", "nw-statusbalk-s5-pop", { toon: "aandacht", prio: 1 }) + `<div class="nw-statusbalk-pop" id="nw-statusbalk-s5-pop" role="dialog" aria-labelledby="nw-statusbalk-s5-kop" hidden><strong id="nw-statusbalk-s5-kop">2 wijzigingen botsen</strong><p>Beide versies zijn bewaard in de conflictinbox. Er is niets overschreven.</p><button type="button" class="btn btn-secondary" data-nw-sb-sluit="nw-statusbalk-s5-pop">Naar de conflictinbox</button></div>` + item("vink", "Opgeslagen om 14:32", { toon: "succes" }) + online + versie), "nw-statusbalk-hoog"), "Geen stille laatste-schrijver-wint (CS-3): het conflict is zichtbaar en klikbaar, met beide versies bewaard."),
    staat("Telefoon (alleen iconen)", telefoon("Overzicht", inhoud("Kerncijfers") + balk(item("lock", "Versleuteld", { toon: "succes", prio: 2 }) + ruimte + item("ai", "AI: lokaal (Gemma)", { toon: "info" }) + item("vink", "Opgeslagen om 14:32", { toon: "succes" }) + offline) + onderNav(0)), "Onder 560 px alleen iconen met de tekst als toegankelijke naam; offline houdt zijn woord en de versie verhuist naar het menu. De balk staat boven de onderbalk en neemt hoogstens twee regels."),
  ],
  verbeterpunten: [
    "Verhuizen naar packages/ui maakt één balk voor web, desktop, portaal, Hub en mobiel; nu heeft de mobiele app een eigen `offlinebalk` met andere tekst en vorm.",
    "Prioriteit per item vervangt het afbreken over meerdere regels: de belangrijke toestand (offline, niet opgeslagen, wachtende sync) houdt op elke breedte zijn tekst, de rest wordt een icoon met toegankelijke naam.",
    "Idee, nog niet besloten: de periode in de balk kiezen (zie de verkenning Periodeschakelaar). De administratie staat al in de bovenbalk en komt niet dubbel in de statusbalk.",
  ],
};

const synctekst = `<span class="nw-statusbalk-item nw-statusbalk-info" data-prio="1" role="status" aria-live="polite" data-im-x-sb-syncicoon>${ic("sync")}<span class="nw-statusbalk-tekst" data-im-x-sb-synctekst>Gesynchroniseerd om 14:30</span></span>`;
const grafiek = `<div class="im-x-statusbalk-grafiek" aria-hidden="true">${[38, 52, 46, 70, 64, 82, 58, 90, 76, 96].map((h) => `<i style="height:${h}%"></i>`).join("")}</div>`;
const per = `<span class="im-x-statusbalk-per" data-i="10" role="group" aria-label="Periode kiezen"><button type="button" data-im-x-sb-per="-1" aria-label="Vorige periode">${ic("links")}</button><span class="im-x-statusbalk-maand">${ic("kal")}<span>november 2026</span></span><button type="button" data-im-x-sb-per="1" aria-label="Volgende periode">${ic("rechts")}</button></span><span class="im-x-statusbalk-dicht" hidden>${ic("lock")}Afgesloten</span><span class="nw-statusbalk-sr" role="status" aria-live="polite"></span>`;

export const varianten = [
  variant("Synclijn", app(inhoud("Grootboek", `<div class="im-x-statusbalk-rij"><button type="button" class="nw-statusbalk-knop" data-im-x-sb-sync>${ic("sync")}Nu synchroniseren</button></div>`) + balk(slot + ruimte + synctekst + item("vink", "Opgeslagen om 14:32", { toon: "succes" }) + online + versie, `${v("synclijn")}`)), "Een dunne lijn over de bovenrand van de balk veegt rustig zolang de sync loopt (een toestand, dus mag hij doorlopen) en trekt bij klaar één keer dicht en vervaagt. De tekst telt mee in een live-regio."),
  variant("Glazen dok", app(inhoud("Omzet per maand", grafiek) + balk(slot + ruimte + `<button type="button" class="nw-statusbalk-knop" data-prio="2" data-nw-sb-open aria-haspopup="dialog" aria-expanded="false" aria-controls="im-x-statusbalk-v2-mld">${ic("bel")}<span class="nw-statusbalk-tel-n">3</span><span class="nw-statusbalk-tekst">meldingen</span></button><div class="nw-statusbalk-pop" id="im-x-statusbalk-v2-mld" role="dialog" aria-label="Meldingen" hidden><strong>3 meldingen</strong><ul><li>Btw-aangifte Q4 klaarzetten vóór 31-01-2027</li><li>2 bankmutaties wachten op koppeling</li></ul><button type="button" class="btn btn-secondary" data-nw-sb-sluit="im-x-statusbalk-v2-mld">Sluiten</button></div>` + item("ai", "AI: lokaal (Gemma)", { toon: "info" }) + item("vink", "Opgeslagen om 14:32", { toon: "succes" }) + online, v("dok"), " data-im-spot"), `${v("glas")} nw-statusbalk-hoog`), "De balk zweeft als matglazen dok boven de inhoud, met een zachte lichtvlek die de aanwijzer volgt en ook bij toetsenbordfocus verschijnt. Vervaging alleen op dit kleine vlak."),
  variant("Periodeschakelaar (verkenning)", app(inhoud("Journaalposten") + balk(slot + per + ruimte + item("ai", "AI: lokaal (Gemma)", { toon: "info" }) + item("vink", "Opgeslagen om 14:32", { toon: "succes" }) + online)), "Verkenning, niet in het product: de periode is direct te wisselen met de pijlknoppen; de maand glijdt in de richting van de stap. Perioden tot en met september zijn afgesloten en tonen een slot: daar zijn boekingen onwijzigbaar (I4)."),
  variant("AI-voorstellen", app(inhoud("Scaninbox") + balk(slot + ruimte + `<button type="button" class="nw-statusbalk-knop" data-prio="1" data-nw-sb-open aria-haspopup="dialog" aria-expanded="false" aria-controls="im-x-statusbalk-v4-ai"><span class="im-x-statusbalk-adem" aria-hidden="true"></span>${ic("ai")}<span class="nw-statusbalk-tekst">AI: 3 voorstellen</span></button><div class="nw-statusbalk-pop im-x-statusbalk-aipop" id="im-x-statusbalk-v4-ai" role="dialog" aria-labelledby="im-x-statusbalk-v4-kop" hidden><strong id="im-x-statusbalk-v4-kop">3 voorstellen wachten op uw akkoord</strong><ul><li>Bon Albert Heijn € 23,45 <span>→ 4510 Kantinekosten</span></li><li>Factuur KPN € 54,70 <span>→ 4320 Telefoon</span></li><li>Shell € 68,12 <span>→ 4610 Brandstof</span></li></ul><p>Het bedrag komt uit het document; de AI stelt alleen de rekening voor. Er wordt niets geboekt zonder uw akkoord.</p><button type="button" class="btn btn-primary" data-nw-sb-sluit="im-x-statusbalk-v4-ai">Voorstellen bekijken</button></div>` + item("vink", "Opgeslagen om 14:32", { toon: "succes" }) + online), "nw-statusbalk-hoger"), "Een stip ademt zacht zolang het lokale model voorstellen klaar heeft. De laag rijst op uit de balk en zegt uitdrukkelijk dat de AI niets zelf boekt (I5, I6)."),
  variant("Offline-overgang", app(inhoud("Verkoopfacturen", `<div class="im-x-statusbalk-rij"><button type="button" role="switch" aria-checked="true" class="nw-statusbalk-knop im-x-statusbalk-schakel" data-im-x-sb-net><span class="im-x-statusbalk-spoor-sw" aria-hidden="true"></span>Verbinding (voorbeeld)</button></div>`) + balk(slot + ruimte + `<span class="nw-statusbalk-item nw-statusbalk-succes" data-prio="1" role="status" aria-live="polite" data-im-x-sb-wacht>${ic("wolk")}<span class="nw-statusbalk-tekst">Alles gesynchroniseerd</span></span><span class="nw-statusbalk-item im-x-statusbalk-flip" data-prio="1"><span class="nw-statusbalk-succes">${ic("wifi")}<span class="nw-statusbalk-tekst">Online</span></span><span class="nw-statusbalk-aandacht" aria-hidden="true">${ic("wifiUit")}<span class="nw-statusbalk-tekst">Offline</span></span></span>` + versie, v("net"))), "Zet de verbinding uit: de balk kleurt zacht amber, het verbindingsitem kantelt om naar <em>Offline</em> en de wachtrij verschijnt. Weer aan: de wachtrij telt af tot alles is gesynchroniseerd."),
  variant("Telefoon: statusstip met lade", telefoon("Overzicht", inhoud("Kerncijfers", '<span class="nw-statusbalk-regel" style="width:56%"></span>') + `<div class="im-x-statusbalk-scherm" aria-hidden="true"></div><footer class="nw-statusbalk-voet" aria-label="Status"><button type="button" class="im-x-statusbalk-stip" data-nw-sb-open aria-haspopup="dialog" aria-expanded="false" aria-controls="im-x-statusbalk-v6-lade"><span class="im-x-statusbalk-stippen" aria-hidden="true"><i></i><i></i><i></i></span><span>Online · 1 aandachtspunt</span>${ic("op")}</button><div class="im-x-statusbalk-lade" id="im-x-statusbalk-v6-lade" role="dialog" aria-labelledby="im-x-statusbalk-v6-kop" hidden><span class="im-x-statusbalk-greep" aria-hidden="true"></span><h4><span id="im-x-statusbalk-v6-kop">Status</span><button type="button" class="im-x-statusbalk-sluit" data-nw-sb-sluit="im-x-statusbalk-v6-lade" aria-label="Status sluiten">${ic("kruis")}</button></h4><ul><li class="nw-statusbalk-succes">${ic("wifi")}Online<small>verbonden met de computer</small></li><li class="nw-statusbalk-aandacht">${ic("bon")}2 scans wachten<small>worden verstuurd</small></li><li class="nw-statusbalk-succes">${ic("lock")}Versleuteld<small>alleen op dit toestel</small></li><li class="nw-statusbalk-info">${ic("ai")}AI: lokaal op de computer<small>alleen voorstellen</small></li><li>${ic("info")}Versie 3.4.1<small>bijgewerkt</small></li></ul></div></footer>` + onderNav(0), `${v("ladeapp")}`), "Op de telefoon wordt de statusbalk één stip-regel boven de onderbalk. Tikken schuift een lade omhoog met alle items in volle tekst; de rijen komen kort na elkaar binnen. Sluiten met de knop, het scherm erachter of Escape."),
  variant("Telefoon: veegstrook", telefoon("Scannen", inhoud("Scaninbox", '<span class="nw-statusbalk-regel" style="width:40%"></span>') + `<footer class="${v("strook")}" aria-label="Status" tabindex="0"><span class="${v("chip")} nw-statusbalk-aandacht">${ic("wifiUit")}Offline</span><span class="${v("chip")} nw-statusbalk-aandacht">${ic("bon")}2 scans wachten</span><span class="${v("chip")}">${ic("lock")}Versleuteld</span><span class="${v("chip")} nw-statusbalk-info">${ic("ai")}AI lokaal</span><span class="${v("chip")}">${ic("info")}3.4.1</span></footer>` + onderNav(1)), "Een horizontale strook chips in volle tekst die binnen de balk veegt (scroll-snap, zachte randvervaging), gesorteerd op belang: aandacht eerst. De strook is met het toetsenbord te scrollen; de pagina zelf scrolt niet horizontaal."),
  variant("Bewaarring", app(inhoud("Verkoopfactuur 2026-0142", `<div class="im-x-statusbalk-rij"><button type="button" class="nw-statusbalk-knop" data-im-x-sb-bewaar>${ic("vink")}Wijziging maken (voorbeeld)</button><span class="nw-statusbalk-sr" role="status" aria-live="polite" data-im-x-sb-live></span></div>`) + balk(slot + ruimte + `<ol class="${v("spoor")}" aria-label="Laatste bewaarmomenten"><li title="14:12"></li><li title="14:21"></li><li title="14:32"></li></ol><button type="button" class="nw-statusbalk-knop nw-statusbalk-succes ${v("bewaar")}" data-prio="2" data-nw-sb-open aria-haspopup="dialog" aria-expanded="false" aria-controls="im-x-statusbalk-v8-hist"><span class="${v("ring")}" aria-hidden="true"></span><span class="nw-statusbalk-tekst">Opgeslagen om 14:32</span></button><div class="nw-statusbalk-pop" id="im-x-statusbalk-v8-hist" role="dialog" aria-labelledby="im-x-statusbalk-v8-kop" hidden><strong id="im-x-statusbalk-v8-kop">Bewaargeschiedenis</strong><ol class="${v("hist")}"><li><span>Verkoopfactuur 2026-0142</span><span>14:32</span></li><li><span>Relatie Molenaar Meel</span><span>14:21</span></li><li><span>Verkoopfactuur 2026-0141</span><span>14:12</span></li></ol><button type="button" class="btn btn-secondary" data-nw-sb-sluit="im-x-statusbalk-v8-hist">Sluiten</button></div>` + online + versie), "nw-statusbalk-hoog"), "Bij elke wijziging vult een ring zich (een @property-waarde) en komt er een stip bij op het bewaarspoor. Het item opent de bewaargeschiedenis; het blijft alleen lokaal, niets gaat naar de cloud."),
];
