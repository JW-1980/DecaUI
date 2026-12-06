// Kandidaat-component Bovenbalk (kop van de app): zes toestanden en acht immersieve varianten.
// Ontwerp, geen implementatie in packages/ui (CLAUDE.md §2.1). De balk staat in een afgebakend mini-appkader;
// container queries tonen dezelfde balk als desktopbalk (breed) of telefoonbalk (smal). Beweging: transform en opacity.
import { variant, staat } from "../runtime.mjs";

const PAD = {
  menu: "M4 6h16M4 12h16M4 18h16",
  bank: "M3 10l9-6 9 6M5 10v8M10 10v8M14 10v8M19 10v8M3 21h18",
  zoek: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5",
  vonk: "M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z",
  bel: "M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4",
  pijl: "M6 9l6 6 6-6",
  meer: "M5 12h.01M12 12h.01M19 12h.01",
  kruis: "M6 6l12 12M18 6L6 18",
  terug: "M15 6l-6 6 6 6",
  wolk: "M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18zM4 4l16 16",
  vink: "M5 12l5 5 9-10",
  plus: "M12 5v14M5 12h14",
  klok: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  paneel: "M4 4h16v16H4zM15 4v16",
};
const ic = (n, k = "") => `<svg class="nw-bovenbalk-i${k}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${PAD[n]}"/></svg>`;

const ADM = [
  ["Bakkerij De Korenschoof B.V.", "Besloten vennootschap"],
  ["Jansen Advies", "Eenmanszaak"],
  ["Voorbeeldadministratie", "Eenmanszaak", true],
];
const LANG = "Stichting Vrienden van het Regionaal Muziekcentrum Noord-Holland";

const kiezer = (pre, o) =>
  `<button type="button" class="nw-bovenbalk-kiezer" aria-haspopup="menu" aria-expanded="${!!o.admOpen}" aria-controls="${pre}-adm" data-bb-menuknop><span class="nw-bovenbalk-av" aria-hidden="true">${o.naam[0]}</span><span class="nw-bovenbalk-kt"><b title="${o.naam}">${o.naam}</b><small>${o.soort}</small><span class="nw-bovenbalk-sr">. Administratie wisselen</span></span>${ic("pijl", " nw-bovenbalk-pijl")}</button>`;

const admMenu = (pre, o) =>
  `<div class="nw-bovenbalk-menu nw-bovenbalk-admmenu" id="${pre}-adm" role="menu" aria-label="Administratie kiezen"${o.admOpen ? "" : " hidden"}>${[...ADM, ...(o.naam === LANG ? [[LANG, "Stichting"]] : [])].map(([n, s, vb]) => `<button type="button" role="menuitemradio" class="nw-bovenbalk-mi" tabindex="-1" aria-checked="${n === o.naam}" data-bb-kies data-soort="${s}"><span class="nw-bovenbalk-v" aria-hidden="true">${ic("vink")}</span><span class="nw-bovenbalk-mt"><b>${n}</b><small>${s}${vb ? ' · <span class="nw-bovenbalk-vb">Voorbeeld</span>' : ""}</small></span></button>`).join("")}<div role="separator" class="nw-bovenbalk-sep"></div><button type="button" role="menuitem" class="nw-bovenbalk-mi nw-bovenbalk-nieuw" tabindex="-1">${ic("plus")}<span>Nieuwe administratie</span></button></div>`;

const overMenu = (pre, o) =>
  `<div class="nw-bovenbalk-menu nw-bovenbalk-overmenu" id="${pre}-over" role="menu" aria-label="Meer acties"${o.overOpen ? "" : " hidden"}><button type="button" role="menuitem" class="nw-bovenbalk-mi" tabindex="-1">${ic("vonk")}<span>Vraag de assistent</span></button><button type="button" role="menuitem" class="nw-bovenbalk-mi" tabindex="-1">${ic("paneel")}<span>Details tonen</span></button><div role="separator" class="nw-bovenbalk-sep"></div><button type="button" role="menuitem" class="nw-bovenbalk-mi" tabindex="-1"><span class="nw-bovenbalk-gb" aria-hidden="true">S</span><span class="nw-bovenbalk-mt"><b>Sanne de Vries</b><small>Aangemeld op deze computer</small></span></button></div>`;

const bel = (pre, n) =>
  `<button type="button" class="nw-bovenbalk-ik nw-bovenbalk-bel" id="${pre}-bel" aria-label="${n ? `Meldingen, ${n} nieuw` : "Meldingen"}" title="Meldingen">${ic("bel", " nw-bovenbalk-beli")}${n ? `<span class="nw-bovenbalk-tel" aria-hidden="true">${n}</span>` : ""}</button>`;

/** De balk zelf. `pre` maakt de id's uniek per figuur. */
const balk = (pre, opties = {}) => {
  const o = { naam: ADM[0][0], soort: ADM[0][1], meldingen: 0, merk: true, klasse: "", ...opties };
  const midden = o.midden ?? kiezer(pre, o);
  const offline = o.offline ? `<span class="nw-bovenbalk-offline" role="status">${ic("wolk")}<span>Offline</span><span class="nw-bovenbalk-lang">: wijzigingen blijven op deze computer</span></span>` : "";
  const stap = o.stap ? `<a class="nw-bovenbalk-stap" href="#/volgende-stap" data-bb-breed>${ic("vonk")}<span>Uw volgende stap: <b>2 facturen herinneren</b></span></a>` : "";
  const zoek = `<button type="button" class="nw-bovenbalk-ik" aria-label="Zoeken (Ctrl K)" title="Zoeken (Ctrl K)" aria-keyshortcuts="Control+K Meta+K"${o.zoekpaneel ? ` data-bb-zoek aria-expanded="false" aria-controls="${o.zoekpaneel}"` : ""}>${ic("zoek")}</button>`;
  return `<header class="nw-bovenbalk ${o.klasse}" data-bb>${o.menuknop === false ? "" : `<button type="button" class="nw-bovenbalk-ik nw-bovenbalk-menuknop" aria-label="Menu openen" title="Menu openen">${ic("menu")}</button>`}${o.merk ? `<span class="nw-bovenbalk-merk"><span class="nw-bovenbalk-logo" aria-hidden="true">${ic("bank")}</span><span class="nw-bovenbalk-merktekst">${o.merkextra ?? ""}<span class="nw-bovenbalk-mn"><b>Boekhouder</b><small>Boekhouding</small></span></span></span>` : ""}${midden}${offline}<span class="nw-bovenbalk-rechts">${stap}${o.voorZoek ?? ""}${zoek}<a class="nw-bovenbalk-ik" href="#/assistent" aria-label="Vraag de assistent" title="Vraag de assistent" data-bb-breed>${ic("vonk")}</a>${bel(pre, o.meldingen)}<span class="nw-bovenbalk-gebruiker" data-bb-breed title="Aangemeld op deze computer als Sanne de Vries"><span aria-hidden="true">S</span><span class="nw-bovenbalk-sr">Aangemeld op deze computer als Sanne de Vries</span></span>${o.overloop === false ? "" : `<button type="button" class="nw-bovenbalk-ik nw-bovenbalk-overloop" aria-label="Meer acties" title="Meer acties" aria-haspopup="menu" aria-expanded="${!!o.overOpen}" aria-controls="${pre}-over" data-bb-menuknop>${ic("meer")}</button>`}</span>${o.midden ? "" : admMenu(pre, o)}${o.overloop === false ? "" : overMenu(pre, o)}${o.inBalk ?? ""}</header>`;
};

const RIJEN = [
  ["F2026-0142", "Bakkerij Jansen", "1.234,56", "Open"],
  ["F2026-0141", "Hoveniersbedrijf Groen", "486,00", "Betaald"],
  ["F2026-0140", "Studio Lindeboom", "2.950,00", "Vervallen"],
  ["F2026-0139", "Fietsenmaker Bakker", "118,58", "Betaald"],
  ["F2026-0138", "Kapsalon Knip", "742,30", "Open"],
  ["F2026-0137", "Drukkerij Van Dam", "3.180,25", "Betaald"],
  ["F2026-0136", "Café De Linde", "264,10", "Open"],
  ["F2026-0135", "Bouwbedrijf Mulder", "12.450,00", "Betaald"],
];
const rijen = (n = 8) =>
  `<ul class="nw-bovenbalk-rijen">${RIJEN.slice(0, n).map(([nr, k, b, s]) => `<li><span><b>${nr}</b><small>${k}</small></span><span><b>&euro; ${b}</b><small class="nw-bovenbalk-s${s[0]}">${s}</small></span></li>`).join("")}</ul>`;

const inhoud = (titel = "Facturen") => `<div class="nw-bovenbalk-inhoud" aria-hidden="true"><b>${titel}</b><i></i><i class="nw-bovenbalk-kort"></i></div>`;
const live = `<p class="nw-bovenbalk-sr" aria-live="polite" data-bb-live></p>`;
const app = (pre, opties = {}, klasse = "", na = "") => `<div class="nw-bovenbalk-app ${klasse}">${balk(pre, opties)}${opties.inhoud ?? inhoud()}${live}${na}</div>`;
const scrollApp = (pre, opties = {}, klasse = "", boven = "", naam = "Facturenlijst (scrolt)") =>
  `<div class="nw-bovenbalk-app nw-bovenbalk-scrolt ${klasse}"><div class="nw-bovenbalk-scroll" data-bb-scroll tabindex="0" role="region" aria-label="${naam}">${balk(pre, opties)}<div class="nw-bovenbalk-lijst">${boven}${rijen()}</div></div>${live}</div>`;

export const css = `
.nw-bovenbalk-sr { position: absolute !important; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.nw-bovenbalk-i, .nw-bovenbalk-pijl, .nw-bovenbalk-beli { width: 20px; height: 20px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.states > .state:has(.nw-bovenbalk-vol), .im-grid > .im-state:has(.nw-bovenbalk-vol) { grid-column: 1 / -1; }
.nw-bovenbalk-app { container: nw-bovenbalk / inline-size; position: relative; width: 100%; height: 380px; border: 1px solid var(--outline-variant); border-radius: 10px; overflow: hidden; background: var(--surface); text-align: left; }
.nw-bovenbalk { position: relative; z-index: 2; display: flex; flex-wrap: wrap; align-items: center; gap: 8px 10px; min-height: 61px; padding: 8px 12px; background: var(--surface-lowest); border-bottom: 1px solid var(--outline-variant); }
.nw-bovenbalk-ik { position: relative; display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; flex: none; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); color: var(--on-surface-variant); cursor: pointer; text-decoration: none; }
.nw-bovenbalk-ik:hover, .nw-bovenbalk-kiezer:hover { background: var(--surface-low); color: var(--on-surface); }
.nw-bovenbalk-menuknop { border-color: transparent; background: transparent; }
.nw-bovenbalk :focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.nw-bovenbalk-ik[aria-expanded="true"], .nw-bovenbalk-kiezer[aria-expanded="true"] { background: var(--surface-container); color: var(--primary); }
.nw-bovenbalk-merk { display: flex; align-items: center; gap: 10px; min-width: 0; flex: none; }
.nw-bovenbalk-logo { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 8px; background: var(--primary-container); color: #fff; }
.nw-bovenbalk-merktekst { display: grid; min-width: 0; }
.nw-bovenbalk-merktekst > * { grid-area: 1 / 1; }
.nw-bovenbalk-mn b, .nw-bovenbalk-mn small, .nw-bovenbalk-kt b, .nw-bovenbalk-kt small { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.nw-bovenbalk-mn b { font-size: 1.05rem; }
.nw-bovenbalk-mn small { color: var(--on-surface-variant); font-size: .66rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
.nw-bovenbalk-kiezer { display: flex; align-items: center; gap: 10px; min-width: 0; max-width: 100%; min-height: 44px; flex: 1 1 140px; max-width: max-content; margin: 0 auto; padding: 2px 8px; border: 0; border-radius: 8px; background: transparent; color: var(--on-surface); font: inherit; text-align: left; cursor: pointer; }
.nw-bovenbalk-av, .nw-bovenbalk-gebruiker > span:first-child, .nw-bovenbalk-gb { display: grid; place-items: center; width: 36px; height: 36px; flex: none; border-radius: 8px; background: var(--primary-container); color: #fff; font-weight: 700; }
.nw-bovenbalk-kt { min-width: 0; line-height: 1.25; }
.nw-bovenbalk-kt b { max-width: 22rem; font-size: .95rem; }
.nw-bovenbalk-kt small { color: var(--on-surface-variant); font-size: .78rem; }
.nw-bovenbalk-pijl { width: 18px; height: 18px; color: var(--on-surface-variant); transition: transform .3s cubic-bezier(.2,.8,.2,1); }
.nw-bovenbalk-kiezer[aria-expanded="true"] .nw-bovenbalk-pijl { transform: rotate(180deg); }
.nw-bovenbalk-rechts { display: flex; align-items: center; gap: 8px; margin-left: auto; min-width: 0; }
.nw-bovenbalk-gebruiker > span:first-child, .nw-bovenbalk-gb { width: 34px; height: 34px; border-radius: 50%; background: var(--secondary); }
.nw-bovenbalk-tel { position: absolute; top: -6px; right: -6px; min-width: 20px; height: 20px; padding: 0 5px; border-radius: 999px; border: 2px solid var(--surface-lowest); background: var(--error); color: #fff; font-size: .66rem; font-weight: 700; line-height: 16px; text-align: center; font-variant-numeric: tabular-nums; }
.nw-bovenbalk-overloop { display: none; }
.nw-bovenbalk-offline { display: inline-flex; align-items: center; gap: 6px; min-height: 32px; padding: 0 10px; border: 1px solid var(--aandacht-rand); border-radius: 999px; background: var(--aandacht-vlak); color: var(--aandacht-tekst); font-size: .78rem; font-weight: 600; white-space: nowrap; }
.nw-bovenbalk-offline .nw-bovenbalk-i { width: 16px; height: 16px; }
.nw-bovenbalk-stap { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 12px; border: 1px solid var(--info-rand); border-radius: 8px; background: var(--info-vlak); color: var(--info-tekst); font-size: .82rem; text-decoration: none; white-space: nowrap; }
.nw-bovenbalk-menu { position: absolute; z-index: 5; top: calc(100% - 4px); display: grid; gap: 2px; width: min(320px, calc(100% - 24px)); padding: 4px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); box-shadow: 0 10px 28px rgba(11,28,48,.12); }
.nw-bovenbalk-menu[hidden] { display: none; }
.nw-bovenbalk-menu { max-height: 250px; scrollbar-width: thin; overflow-y: auto; overscroll-behavior: contain; }
.nw-bovenbalk-hoog { height: 380px; }
.nw-bovenbalk-admmenu { left: 50%; transform: translateX(-50%); }
.nw-bovenbalk-overmenu { right: 12px; width: min(260px, calc(100% - 24px)); }
.nw-bovenbalk-mi { display: flex; align-items: center; gap: 10px; min-height: 44px; padding: 6px 10px; border: 0; border-radius: 6px; background: transparent; color: var(--on-surface); font: inherit; font-size: .88rem; text-align: left; cursor: pointer; }
.nw-bovenbalk-mi:hover, .nw-bovenbalk-mi:focus-visible { background: var(--surface-low); outline: none; box-shadow: inset 0 0 0 2px var(--secondary); }
.nw-bovenbalk-mi:hover { box-shadow: none; }
.nw-bovenbalk-mt { min-width: 0; }
.nw-bovenbalk-mt b, .nw-bovenbalk-mt small { display: block; overflow-wrap: anywhere; }
.nw-bovenbalk-mt small { color: var(--on-surface-variant); font-size: .76rem; }
.nw-bovenbalk-v { width: 18px; flex: none; color: var(--primary); }
.nw-bovenbalk-v .nw-bovenbalk-i { width: 18px; height: 18px; }
.nw-bovenbalk-mi[aria-checked="false"] .nw-bovenbalk-v { visibility: hidden; }
.nw-bovenbalk-vb { color: var(--info-tekst); font-weight: 600; }
.nw-bovenbalk-sep { height: 1px; margin: 3px 4px; background: var(--outline-variant); }
.nw-bovenbalk-nieuw { color: var(--primary); font-weight: 600; }
.nw-bovenbalk-inhoud { display: flex; flex-direction: column; gap: 10px; padding: 18px 16px; }
.nw-bovenbalk-inhoud b { font-size: 1.05rem; }
.nw-bovenbalk-inhoud i { display: block; height: 9px; border-radius: 5px; background: var(--surface-container); }
.nw-bovenbalk-kort { width: 55%; }
@container nw-bovenbalk (max-width: 759px) { .nw-bovenbalk-merktekst, [data-bb-breed].nw-bovenbalk-stap, .nw-bovenbalk-lang { display: none; } }
@container nw-bovenbalk (max-width: 359px) { .nw-bovenbalk-merk { display: none; } }
@container nw-bovenbalk (min-width: 760px) { .nw-bovenbalk-menuknop { display: none; } }
@container nw-bovenbalk (max-width: 519px) { .nw-bovenbalk [data-bb-breed] { display: none; } .nw-bovenbalk-overloop { display: inline-flex; } .nw-bovenbalk { padding: 8px; gap: 8px 6px; } .nw-bovenbalk-kiezer { order: 9; flex: 1 1 150px; max-width: none; margin: 0; padding-left: 4px; } .nw-bovenbalk-offline { order: 10; } .nw-bovenbalk-kt small { display: none; } .nw-bovenbalk-av { width: 30px; height: 30px; } .nw-bovenbalk-rechts { gap: 6px; } .nw-bovenbalk-offline { padding: 0 8px; } }
.nw-bovenbalk-scrolt .nw-bovenbalk-scroll { height: 100%; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; }
.nw-bovenbalk-scroll:focus-visible { outline: 2px solid var(--secondary); outline-offset: -2px; }
.nw-bovenbalk-scrolt .nw-bovenbalk { position: sticky; top: 0; }
.nw-bovenbalk-lijst { padding: 14px 14px 18px; }
.nw-bovenbalk-lijst h4 { margin: 2px 0 12px; font-size: 1.35rem; }
.nw-bovenbalk-rijen { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; }
.nw-bovenbalk-rijen li { display: flex; justify-content: space-between; gap: 10px; padding: 10px 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); font-size: .86rem; }
.nw-bovenbalk-rijen li > span { min-width: 0; }
.nw-bovenbalk-rijen li > span:last-child { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
.nw-bovenbalk-rijen b, .nw-bovenbalk-rijen small { display: block; overflow-wrap: anywhere; }
.nw-bovenbalk-rijen small { color: var(--on-surface-variant); font-size: .76rem; }
.nw-bovenbalk-rijen .nw-bovenbalk-sV { color: var(--kritiek-tekst); font-weight: 600; }
.nw-bovenbalk-rijen .nw-bovenbalk-sB { color: var(--succes-tekst); }
.nw-bovenbalk-telefoon { position: relative; width: min(300px, 100%); height: 460px; margin: 0 auto; border: 1px solid var(--outline-variant); border-radius: 22px; overflow: hidden; background: var(--surface); text-align: left; container: nw-bovenbalk / inline-size; }
.nw-bovenbalk-titel { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 1.02rem; }
.nw-bovenbalk-telefoon > .nw-bovenbalk, .nw-bovenbalk-telefoon > .nw-bovenbalk-scroll > .nw-bovenbalk { flex-wrap: nowrap; padding: 8px; gap: 4px; }
:is(.nw-bovenbalk-telefoon > .nw-bovenbalk, .nw-bovenbalk-telefoon > .nw-bovenbalk-scroll > .nw-bovenbalk) .nw-bovenbalk-ik:not(.nw-bovenbalk-menuknop) { border-color: transparent; }
/* ---------- immersieve varianten ---------- */
.im-x-bovenbalk-rij { display: flex; flex-wrap: wrap; gap: 8px; width: 100%; margin-top: 10px; }
.im-x-bovenbalk-rij .btn { flex: 1 1 auto; }
/* 1 glas bij scrollen */
.im-x-bovenbalk-glas .nw-bovenbalk { background: transparent; border-bottom-color: transparent; }
.im-x-bovenbalk-glas .nw-bovenbalk::before, .im-x-bovenbalk-glas .nw-bovenbalk::after { content: ""; position: absolute; inset: 0; z-index: -1; transition: opacity .4s cubic-bezier(.2,.8,.2,1); pointer-events: none; }
.im-x-bovenbalk-glas .nw-bovenbalk::before { background: var(--surface-lowest); border-bottom: 1px solid var(--outline-variant); }
.im-x-bovenbalk-glas .nw-bovenbalk::after { background: rgba(255,255,255,.72); backdrop-filter: blur(14px) saturate(1.5); -webkit-backdrop-filter: blur(14px) saturate(1.5); box-shadow: 0 1px 0 rgba(0,40,142,.1), 0 8px 24px rgba(0,40,142,.08); opacity: 0; }
.im-x-bovenbalk-weg .nw-bovenbalk::before { opacity: 0; }
.im-x-bovenbalk-weg .nw-bovenbalk::after { opacity: 1; }
.im-x-bovenbalk-glas .nw-bovenbalk-rijen li:nth-child(odd) { background: linear-gradient(90deg, #eef3ff, #f7f9ff); border-color: #d6e1fb; }
.im-x-bovenbalk-glas .nw-bovenbalk-rijen li:nth-child(3n) b:first-child { color: var(--secondary); }
/* 2 paginatitel schuift in de balk */
.im-x-bovenbalk-ttl { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 1.05rem; font-weight: 700; opacity: 0; transform: translateY(10px); transition: opacity .35s, transform .45s cubic-bezier(.2,.8,.2,1); }
.im-x-bovenbalk-ttl small { display: block; color: var(--on-surface-variant); font-size: .72rem; font-weight: 600; }
.im-x-bovenbalk-paginatitel .nw-bovenbalk-mn { transition: opacity .3s, transform .4s cubic-bezier(.2,.8,.2,1); }
.im-x-bovenbalk-kopweg .im-x-bovenbalk-ttl { opacity: 1; transform: none; }
.im-x-bovenbalk-kopweg .nw-bovenbalk-mn { opacity: 0; transform: translateY(-10px); }
.im-x-bovenbalk-paginatitel .nw-bovenbalk-lijst h4 { transition: opacity .35s, transform .45s cubic-bezier(.2,.8,.2,1); transform-origin: left; }
.im-x-bovenbalk-kopweg .nw-bovenbalk-lijst h4 { opacity: .25; transform: scale(.96); }
@container nw-bovenbalk (max-width: 759px) { .im-x-bovenbalk-paginatitel .nw-bovenbalk-merktekst { display: grid; } .im-x-bovenbalk-paginatitel .nw-bovenbalk-mn { display: none; } }
@container nw-bovenbalk (max-width: 359px) { .im-x-bovenbalk-paginatitel .nw-bovenbalk-merk { display: flex; flex: 1 1 0; } .im-x-bovenbalk-paginatitel .nw-bovenbalk-logo { display: none; } }
/* 3 administratiewissel */
.im-x-bovenbalk-flip .nw-bovenbalk::after { content: ""; position: absolute; left: 0; right: 0; bottom: -1px; height: 2px; background: linear-gradient(90deg, #00288e, #316bf3, #9db8f7); transform-origin: left; transform: scaleX(0); opacity: 0; pointer-events: none; }
.im-x-bovenbalk-wissel .nw-bovenbalk::after { animation: im-x-bovenbalk-lijn 1.1s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-x-bovenbalk-lijn { 0% { transform: scaleX(0); opacity: 1; } 70% { transform: scaleX(1); opacity: 1; } 100% { transform: scaleX(1); opacity: 0; } }
.im-x-bovenbalk-flip .nw-bovenbalk-kiezer { perspective: 500px; }
.im-x-bovenbalk-wissel .nw-bovenbalk-av { animation: im-x-bovenbalk-flip .6s cubic-bezier(.2,.8,.2,1) both; }
.im-x-bovenbalk-wissel .nw-bovenbalk-kt { animation: im-x-bovenbalk-flip .6s .06s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-x-bovenbalk-flip { 0% { transform: rotateX(80deg); opacity: 0; } 100% { transform: none; opacity: 1; } }
.im-x-bovenbalk-flip .nw-bovenbalk-av { background: linear-gradient(135deg, #00288e, #316bf3); }
.im-x-bovenbalk-flip .nw-bovenbalk-admmenu:not([hidden]) .nw-bovenbalk-mi { animation: im-x-bovenbalk-op .35s cubic-bezier(.2,.8,.2,1) both; }
.im-x-bovenbalk-flip .nw-bovenbalk-admmenu:not([hidden]) .nw-bovenbalk-mi:nth-child(2) { animation-delay: 40ms; }
.im-x-bovenbalk-flip .nw-bovenbalk-admmenu:not([hidden]) .nw-bovenbalk-mi:nth-child(3) { animation-delay: 80ms; }
.im-x-bovenbalk-flip .nw-bovenbalk-admmenu:not([hidden]) .nw-bovenbalk-mi:nth-child(n+4) { animation-delay: 120ms; }
@keyframes im-x-bovenbalk-op { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
/* 4 bel */
.im-x-bovenbalk-schommel .nw-bovenbalk-beli { transform-origin: 50% 12%; animation: im-x-bovenbalk-schommel .9s cubic-bezier(.3,.7,.3,1); }
@keyframes im-x-bovenbalk-schommel { 0%, 100% { transform: none; } 20% { transform: rotate(14deg); } 45% { transform: rotate(-10deg); } 70% { transform: rotate(5deg); } }
.im-x-bovenbalk-schommel .nw-bovenbalk-tel { animation: im-x-bovenbalk-rol .5s cubic-bezier(.2,.8,.2,1); }
@keyframes im-x-bovenbalk-rol { from { transform: translateY(8px) scale(.6); opacity: 0; } to { transform: none; opacity: 1; } }
.im-x-bovenbalk-belvar .nw-bovenbalk-bel::after { content: ""; position: absolute; inset: -1px; border-radius: 8px; border: 2px solid #9db8f7; opacity: 0; pointer-events: none; }
.im-x-bovenbalk-schommel.nw-bovenbalk-bel::after { animation: im-x-bovenbalk-ring .9s ease-out; }
@keyframes im-x-bovenbalk-ring { from { opacity: .9; transform: scale(1); } to { opacity: 0; transform: scale(1.35); } }
/* 5 zoekveld dat uitvouwt */
.im-x-bovenbalk-zoekvak { position: absolute; z-index: 4; top: 8px; right: 12px; left: max(12px, calc(100% - 520px)); display: flex; align-items: center; gap: 6px; padding: 0 4px 0 12px; min-height: 44px; border: 1px solid var(--secondary); border-radius: 10px; background: var(--surface-lowest); box-shadow: 0 0 0 4px rgba(49,107,243,.12); opacity: 0; transform: translateX(24px) scaleX(.92); transform-origin: right; visibility: hidden; transition: opacity .3s, transform .4s cubic-bezier(.2,.8,.2,1), visibility 0s .4s; }
.im-x-bovenbalk-zoekvak[data-open="true"] { opacity: 1; transform: none; visibility: visible; transition: opacity .3s, transform .4s cubic-bezier(.2,.8,.2,1); }
.im-x-bovenbalk-zoekvak input { flex: 1; min-width: 0; min-height: 40px; border: 0; background: transparent; font: inherit; color: var(--on-surface); outline: none; }
.im-x-bovenbalk-zoekvak > .nw-bovenbalk-i { color: var(--secondary); }
.im-x-bovenbalk-zoekvak .nw-bovenbalk-ik { border-color: transparent; }
.im-x-bovenbalk-suggesties { position: absolute; top: calc(100% + 6px); left: 0; right: 0; margin: 0; padding: 4px; list-style: none; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); box-shadow: 0 10px 28px rgba(11,28,48,.12); }
.im-x-bovenbalk-suggesties a { display: flex; align-items: center; gap: 10px; min-height: 44px; padding: 0 10px; border-radius: 6px; color: var(--on-surface); text-decoration: none; font-size: .88rem; }
.im-x-bovenbalk-suggesties a:hover, .im-x-bovenbalk-suggesties a:focus-visible { background: var(--surface-low); }
.im-x-bovenbalk-suggesties small { margin-left: auto; color: var(--on-surface-variant); white-space: nowrap; }
.im-x-bovenbalk-zoekvak input:focus-visible { outline: none; }
[data-open="true"] .im-x-bovenbalk-suggesties li { animation: im-x-bovenbalk-op .35s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(120ms + var(--i) * 45ms); }
.im-x-bovenbalk-zoekvak kbd, .im-x-bovenbalk-zs kbd { padding: 1px 5px; border: 1px solid var(--outline-variant); border-bottom-width: 2px; border-radius: 4px; font-family: var(--mono); font-size: .7rem; color: var(--on-surface-variant); }
/* 6 bewaarstatus met ring */
@property --im-x-bovenbalk-p { syntax: "<percentage>"; inherits: false; initial-value: 0%; }
.im-x-bovenbalk-bewaar { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 12px 0 8px; border: 1px solid var(--outline-variant); border-radius: 999px; background: var(--surface-lowest); color: var(--on-surface); font: inherit; font-size: .8rem; font-weight: 600; cursor: pointer; white-space: nowrap; }
.im-x-bovenbalk-ring { position: relative; width: 22px; height: 22px; flex: none; border-radius: 50%; background: conic-gradient(#0051d5 var(--im-x-bovenbalk-p), #dbe5ff 0); -webkit-mask: radial-gradient(circle, transparent 7px, #000 7.5px); mask: radial-gradient(circle, transparent 7px, #000 7.5px); }
.im-x-bovenbalk-bewaar[data-s="klaar"] .im-x-bovenbalk-ring { --im-x-bovenbalk-p: 100%; background: var(--succes-tekst); }
.im-x-bovenbalk-bewaar[data-s="bezig"] .im-x-bovenbalk-ring { animation: im-x-bovenbalk-vul 2.4s cubic-bezier(.4,.1,.3,1) forwards; }
@keyframes im-x-bovenbalk-vul { from { --im-x-bovenbalk-p: 0%; } to { --im-x-bovenbalk-p: 100%; } }
.im-x-bovenbalk-bewaar[data-s="offline"] { border-color: var(--aandacht-rand); background: var(--aandacht-vlak); color: var(--aandacht-tekst); }
.im-x-bovenbalk-bewaar[data-s="offline"] .im-x-bovenbalk-ring { background: var(--aandacht-tekst); -webkit-mask: radial-gradient(circle, transparent 4px, #000 4.5px, #000 6px, transparent 6.5px, transparent 8px, #000 8.5px); mask: radial-gradient(circle, transparent 4px, #000 4.5px, #000 6px, transparent 6.5px, transparent 8px, #000 8.5px); }
.im-x-bovenbalk-bewaar > span:last-child { display: inline-block; animation: im-x-bovenbalk-op .3s cubic-bezier(.2,.8,.2,1); }
@container nw-bovenbalk (max-width: 519px) { .im-x-bovenbalk-zoekvak kbd { display: none; } .im-x-bovenbalk-bewaar .im-x-bovenbalk-bl { display: none; } .im-x-bovenbalk-bewaar { padding: 0 11px; } }
/* 7 telefoon: wegglijden bij scrollen */
.im-x-bovenbalk-wijk .nw-bovenbalk { transition: transform .35s cubic-bezier(.2,.8,.2,1); }
.im-x-bovenbalk-verborgen .nw-bovenbalk { transform: translateY(-100%); }
.im-x-bovenbalk-verborgen .nw-bovenbalk:focus-within { transform: none; }
.im-x-bovenbalk-wijk .nw-bovenbalk-scroll { height: 100%; }
.im-x-bovenbalk-wijk .nw-bovenbalk-lijst h4 { font-size: 1.2rem; }
/* 8 telefoon: zoekscherm */
.im-x-bovenbalk-zs { position: absolute; inset: 0; z-index: 6; display: flex; flex-direction: column; background: var(--surface-lowest); opacity: 0; transform: translateY(12px); visibility: hidden; transition: opacity .3s, transform .38s cubic-bezier(.2,.8,.2,1), visibility 0s .38s; }
.im-x-bovenbalk-zs[data-open="true"] { opacity: 1; transform: none; visibility: visible; transition: opacity .3s, transform .38s cubic-bezier(.2,.8,.2,1); }
.im-x-bovenbalk-zsbalk { display: flex; align-items: center; gap: 4px; min-height: 61px; padding: 8px; border-bottom: 1px solid var(--outline-variant); }
.im-x-bovenbalk-zsbalk .nw-bovenbalk-ik { border-color: transparent; }
.im-x-bovenbalk-zsbalk input { flex: 1; min-width: 0; min-height: 44px; padding: 0 12px; border: 1px solid var(--secondary); border-radius: 10px; background: var(--surface-low); font: inherit; color: var(--on-surface); }
.im-x-bovenbalk-zs h5 { margin: 14px 16px 4px; color: var(--on-surface-variant); font-size: .7rem; letter-spacing: .07em; text-transform: uppercase; }
.im-x-bovenbalk-zs ul { margin: 0; padding: 0 8px; list-style: none; }
.im-x-bovenbalk-zs li a { display: flex; align-items: center; gap: 12px; min-height: 48px; padding: 0 8px; border-radius: 8px; color: var(--on-surface); text-decoration: none; font-size: .9rem; }
.im-x-bovenbalk-zs li a:hover, .im-x-bovenbalk-zs li a:focus-visible { background: var(--surface-low); }
.im-x-bovenbalk-zs li a .nw-bovenbalk-i { color: var(--on-surface-variant); }
.im-x-bovenbalk-zs[data-open="true"] li { animation: im-x-bovenbalk-op .35s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(100ms + var(--i) * 40ms); }
.im-x-bovenbalk-zs :focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) { .im-x-bovenbalk-bewaar[data-s="bezig"] .im-x-bovenbalk-ring { animation: none; --im-x-bovenbalk-p: 60%; } .im-x-bovenbalk-zs, .im-x-bovenbalk-zoekvak, .im-x-bovenbalk-wijk .nw-bovenbalk { transition: none !important; } }
`;

export const js = `(() => {
  const menuVan = (knop) => document.getElementById(knop.getAttribute("aria-controls"));
  const items = (m) => [...m.querySelectorAll('[role^="menuitem"]')];
  const openKnoppen = new Set();
  document.querySelectorAll('.nw-bovenbalk [data-bb-menuknop][aria-expanded="true"]').forEach((k) => openKnoppen.add(k));
  const sluitMenus = (behalve) => [...openKnoppen].forEach((k) => { if (k !== behalve) zetMenu(k, false); });
  const zetMenu = (knop, open, focus) => {
    const m = menuVan(knop); if (!m) return;
    knop.setAttribute("aria-expanded", String(open)); m.hidden = !open; if (open) openKnoppen.add(knop); else openKnoppen.delete(knop);
    if (open && focus !== false) { const l = items(m); (l.find((x) => x.getAttribute("aria-checked") === "true") || l[0]).focus({ preventScroll: true }); }
    if (!open && focus) knop.focus({ preventScroll: true });
  };
  const meld = (el, tekst) => { const a = el.closest(".nw-bovenbalk-app, .nw-bovenbalk-telefoon"); const l = a && a.querySelector("[data-bb-live]"); if (l) l.textContent = tekst; };
  const zetZoek = (knop, open, focus) => {
    const p = document.getElementById(knop.getAttribute("aria-controls")); if (!p) return;
    p.dataset.open = String(open); knop.setAttribute("aria-expanded", String(open));
    if (p.getAttribute("aria-modal") === "true") [...p.parentElement.children].forEach((x) => { if (x !== p) x.inert = open; });
    if (open) { const i = p.querySelector("input"); setTimeout(() => i && i.focus({ preventScroll: true }), 80); }
    else if (focus) knop.focus({ preventScroll: true });
  };
  document.addEventListener("click", (e) => {
    const t = e.target; if (!t.closest) return;
    const mk = t.closest("[data-bb-menuknop]");
    if (mk) { const open = mk.getAttribute("aria-expanded") !== "true"; sluitMenus(mk); zetMenu(mk, open, open ? e.detail === 0 || undefined : false); return; }
    const kies = t.closest("[data-bb-kies]");
    if (kies) {
      const m = kies.closest('[role="menu"]');
      m.querySelectorAll("[data-bb-kies]").forEach((x) => x.setAttribute("aria-checked", String(x === kies)));
      const naam = kies.querySelector("b").textContent, kop = kies.closest(".nw-bovenbalk"), k = kop.querySelector(".nw-bovenbalk-kiezer");
      k.querySelector(".nw-bovenbalk-av").textContent = naam[0];
      k.querySelector(".nw-bovenbalk-kt b").textContent = naam; k.querySelector(".nw-bovenbalk-kt b").title = naam;
      k.querySelector(".nw-bovenbalk-kt small").textContent = kies.dataset.soort;
      zetMenu(k, false, true);
      const app = kop.closest(".nw-bovenbalk-app");
      if (app.classList.contains("im-x-bovenbalk-flip")) { app.classList.remove("im-x-bovenbalk-wissel"); void app.offsetWidth; app.classList.add("im-x-bovenbalk-wissel"); }
      meld(kop, "Administratie gewisseld naar " + naam + ".");
      return;
    }
    const mi = t.closest('[role="menuitem"]');
    if (mi) { const m = mi.closest('[role="menu"]'); const k = mi.closest('.nw-bovenbalk').querySelector('[aria-controls="' + m.id + '"]'); if (k) zetMenu(k, false, true); return; }
    if (!t.closest('[role="menu"]')) sluitMenus();
    const zk = t.closest("[data-bb-zoek]");
    if (zk) { zetZoek(zk, zk.getAttribute("aria-expanded") !== "true", true); return; }
    const zd = t.closest("[data-bb-zoekdicht]");
    if (zd) { const p = zd.closest("[data-open]"); const k = document.querySelector('[aria-controls="' + p.id + '"]'); if (k) zetZoek(k, false, true); return; }
    const plus = t.closest("[data-bb-plus]");
    if (plus) {
      const b = document.getElementById(plus.dataset.bbPlus); if (!b) return;
      let tel = b.querySelector(".nw-bovenbalk-tel");
      if (!tel) { tel = document.createElement("span"); tel.className = "nw-bovenbalk-tel"; tel.setAttribute("aria-hidden", "true"); tel.textContent = "0"; b.appendChild(tel); }
      const n = (parseInt(tel.textContent, 10) || 0) + 1; tel.textContent = String(n);
      b.setAttribute("aria-label", "Meldingen, " + n + " nieuw");
      b.classList.remove("im-x-bovenbalk-schommel"); void b.offsetWidth; b.classList.add("im-x-bovenbalk-schommel");
      meld(b, "Nieuwe melding: btw-aangifte derde kwartaal staat klaar om te controleren. " + n + " nieuw.");
      return;
    }
    const bw = t.closest("[data-bb-sync]");
    if (bw) {
      const tekst = bw.querySelector("span:last-child"), uit = bw.dataset.s === "offline";
      if (uit) { meld(bw, "Offline: wijzigingen blijven op deze computer tot er weer verbinding is."); return; }
      if (bw.dataset.s === "bezig") return;
      bw.dataset.s = "bezig"; tekst.innerHTML = '<span class="im-x-bovenbalk-bl">Bezig met bewaren</span>'; bw.setAttribute("aria-label", "Bezig met bewaren");
      clearTimeout(bw._t); bw._t = setTimeout(() => { if (bw.dataset.s !== "bezig") return; bw.dataset.s = "klaar"; tekst.innerHTML = '<span class="im-x-bovenbalk-bl">Alles bewaard, zojuist</span>'; bw.setAttribute("aria-label", "Alles bewaard, zojuist"); meld(bw, "Alles bewaard."); }, 2400);
      return;
    }
    const of = t.closest("[data-bb-offline]");
    if (of) {
      const bw2 = document.getElementById(of.dataset.bbOffline), uit = of.getAttribute("aria-pressed") !== "true";
      of.setAttribute("aria-pressed", String(uit)); clearTimeout(bw2._t);
      bw2.dataset.s = uit ? "offline" : "klaar";
      const tk = uit ? "Offline: lokaal bewaard" : "Alles bewaard";
      bw2.querySelector("span:last-child").innerHTML = '<span class="im-x-bovenbalk-bl">' + tk + "</span>"; bw2.setAttribute("aria-label", tk);
      meld(bw2, uit ? "Geen verbinding. Wijzigingen blijven op deze computer." : "Verbinding hersteld.");
    }
  });
  document.addEventListener("keydown", (e) => {
    const t = e.target; if (!t.closest) return;
    const dlg = t.closest('[role="dialog"][aria-modal="true"][data-open="true"]');
    if (dlg && e.key === "Tab") {
      const f = [...dlg.querySelectorAll("input, a[href], button")], eerste = f[0], laatste = f[f.length - 1];
      if (e.shiftKey && t === eerste) { e.preventDefault(); laatste.focus({ preventScroll: true }); } else if (!e.shiftKey && t === laatste) { e.preventDefault(); eerste.focus({ preventScroll: true }); }
      return;
    }
    const m = t.closest('.nw-bovenbalk [role="menu"]');
    if (m) {
      const l = items(m), i = l.indexOf(document.activeElement), k = document.querySelector('[aria-controls="' + m.id + '"]');
      const ga = (j) => { e.preventDefault(); l[(j + l.length) % l.length].focus(); };
      if (e.key === "ArrowDown") ga(i + 1); else if (e.key === "ArrowUp") ga(i - 1); else if (e.key === "Home") ga(0); else if (e.key === "End") ga(l.length - 1);
      else if (e.key === "Escape") { e.preventDefault(); zetMenu(k, false, true); } else if (e.key === "Tab") zetMenu(k, false);
      return;
    }
    const mk = t.closest("[data-bb-menuknop]");
    if (mk && e.key === "ArrowDown") { e.preventDefault(); sluitMenus(mk); zetMenu(mk, true); return; }
    if (e.key === "Escape") { const p = t.closest('[data-open="true"]'); if (p && p.id) { const k = document.querySelector('[aria-controls="' + p.id + '"]'); if (k) { e.preventDefault(); zetZoek(k, false, true); } } }
  });
  // Scrollen: glas (1), titel in de balk (2) en wegglijden op de telefoon (7). Hoogstens één schrijfbeurt per frame.
  const verwerk = (sc) => {
    sc._bbGepland = false;
    const app = sc.closest(".nw-bovenbalk-app, .nw-bovenbalk-telefoon"), y = sc.scrollTop, vorige = sc._bbY || 0;
    app.classList.toggle("im-x-bovenbalk-weg", y > 4);
    const h = sc.querySelector(".nw-bovenbalk-lijst h4");
    if (h) app.classList.toggle("im-x-bovenbalk-kopweg", h.offsetTop + h.offsetHeight - y < sc.querySelector(".nw-bovenbalk").offsetHeight + 4);
    if (app.classList.contains("im-x-bovenbalk-wijk")) { if (y - vorige > 6 && y > 70) app.classList.add("im-x-bovenbalk-verborgen"); else if (vorige - y > 6 || y < 20) app.classList.remove("im-x-bovenbalk-verborgen"); }
    sc._bbY = y;
  };
  document.addEventListener("scroll", (e) => { const sc = e.target; if (!sc.matches || !sc.matches("[data-bb-scroll]") || sc._bbGepland) return; sc._bbGepland = true; requestAnimationFrame(() => verwerk(sc)); }, { capture: true, passive: true });
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll("[data-bb-scroll]").forEach((sc) => { sc.scrollTo({ top: 0 }); setTimeout(() => sc.scrollTo({ top: 150, behavior: "smooth" }), 450); });
    e.target.querySelectorAll(".im-x-bovenbalk-flip").forEach((a) => { a.classList.remove("im-x-bovenbalk-wissel"); void a.offsetWidth; a.classList.add("im-x-bovenbalk-wissel"); });
    e.target.querySelectorAll("[data-bb-zoek]").forEach((k) => { zetZoek(k, false); setTimeout(() => zetZoek(k, true), 450); });
  });
})();`;

const zoekvak = (pre) =>
  `<div class="im-x-bovenbalk-zoekvak" id="${pre}-zoekvak" data-open="false" role="search">${ic("zoek")}<label class="nw-bovenbalk-sr" for="${pre}-zi">Zoeken in de administratie</label><input id="${pre}-zi" type="search" placeholder="Zoek facturen, relaties of schermen" autocomplete="off"><kbd aria-hidden="true">Esc</kbd><button type="button" class="nw-bovenbalk-ik" data-bb-zoekdicht aria-label="Zoeken sluiten">${ic("kruis")}</button><ul class="im-x-bovenbalk-suggesties" aria-label="Suggesties">${[["bon", "F2026-0142 Bakkerij Jansen", "€ 1.234,56"], ["mensen", "Studio Lindeboom", "Relatie"], ["doc", "Btw-aangifte derde kwartaal", "Scherm"]].map(([_, t, s], i) => `<li style="--i:${i}"><a href="#/zoek">${ic("zoek")}<span>${t}</span><small>${s}</small></a></li>`).join("")}</ul></div>`;

const telefoonbalk = (pre, opties = {}) =>
  balk(pre, { merk: false, midden: `<b class="nw-bovenbalk-titel">${opties.titel ?? "Facturen"}</b>`, meldingen: 2, overloop: false, ...opties });

const zoekscherm = (pre) =>
  `<div class="im-x-bovenbalk-zs" id="${pre}-zs" data-open="false" role="dialog" aria-modal="true" aria-label="Zoeken"><div class="im-x-bovenbalk-zsbalk"><button type="button" class="nw-bovenbalk-ik" data-bb-zoekdicht aria-label="Terug">${ic("terug")}</button><label class="nw-bovenbalk-sr" for="${pre}-zsi">Zoeken in de administratie</label><input id="${pre}-zsi" type="search" placeholder="Zoeken" autocomplete="off"></div><h5>Recent gezocht</h5><ul>${["Studio Lindeboom", "F2026-0140", "Huur kantoor"].map((t, i) => `<li style="--i:${i}"><a href="#/zoek">${ic("klok")}<span>${t}</span></a></li>`).join("")}</ul><h5>Schermen</h5><ul>${["Bankmutaties", "Btw-aangifte"].map((t, i) => `<li style="--i:${i + 3}"><a href="#/zoek">${ic("bank")}<span>${t}</span></a></li>`).join("")}</ul></div>`;

export const sectie = {
  titel: "Bovenbalk",
  doel: "De kop van elk scherm: menuknop (onder 1024 px), merk, de keuze van de administratie, zoeken (Ctrl K), de assistent, de meldingenbel en de gebruiker. Op een telefoon één regel met menuknop, zoeken en bel; de rest gaat naar een overloopmenu en de administratiekeuze naar een eigen regel. Nog geen component in packages/ui; nu twee implementaties: apps/web/src/app/frame/Bovenbalk.tsx (245 regels; `KopBalk`, `MenuKnop` en `Merk` worden ook gebruikt door apps/web/src/app/frame/PortaalSchil.tsx en apps/web/src/gemeenschap/ChatShell.tsx) en een eenvoudigere `Bovenbalk` in apps/mobiel/src/ui.tsx.",
  props: [
    ["merk", "{ naam; ondertitel; logo? } | false", "Logo en productnaam links; de tekst verdwijnt onder 760 px, het logo blijft."],
    ["menuKnop", "{ open; onWissel; controls }", "Opent het zijmenu als lade; `aria-expanded` en `aria-controls` wijzen naar het menu. Vanaf 1024 px verborgen."],
    ["administratie", "{ huidig; lijst; onKies; onNieuw? }", "Keuzeknop met `aria-haspopup=menu`; het menu gebruikt `menuitemradio` met `aria-checked`, pijltoetsen, Home/End en Esc. Een lange naam wordt afgekapt met de volledige naam als tooltip en in de toegankelijke naam."],
    ["rechts", "ReactNode", "Slot voor zoeken, assistent, meldingenbel (`meldingenBel`) en gebruiker; elk pictogram is minstens 44 × 44 px met een `aria-label`."],
    ["overloop", "{ id; label; icoon; onKies }[]", "Wat op een smal venster niet past, komt in het menu Meer acties."],
    ["signaal", "'offline' | 'bewaren' | null", "Een `role=status`-signaal in de balk (bijv. Offline: wijzigingen blijven op deze computer)."],
    ["volgendeStap", "ReactNode", "De compacte knop Uw volgende stap; alleen vanaf 760 px zichtbaar."],
    ["sticky / compact", "boolean", "Blijft boven in beeld bij scrollen; `compact` verlaagt de balk tot 52 px."],
  ],
  staten: [
    staat("Standaard (desktop)", app("nw-bovenbalk-a", { meldingen: 3 }, "nw-bovenbalk-vol"), "Klik op de administratie of het menu Meer acties: de demo werkt met muis en toetsenbord (pijltoetsen, Esc). De menuknop links bedient in het echte product het zijmenu; die lade is hier niet getekend (zie Zijmenu). Pictogrammen hebben een rand en 44 px; de bel noemt het aantal in zijn naam."),
    staat("Administratiekeuze open", app("nw-bovenbalk-b", { admOpen: true, meldingen: 3 }, "nw-bovenbalk-vol nw-bovenbalk-hoog"), "<code>aria-expanded=true</code> op de knop; de huidige administratie heeft een vinkje en <code>aria-checked=true</code>. Een voorbeeldadministratie draagt het label Voorbeeld."),
    staat("Met meldingen en volgende stap", app("nw-bovenbalk-c", { meldingen: 12, stap: true }, "nw-bovenbalk-vol"), "De teller staat op de bel en in de toegankelijke naam (<i>Meldingen, 12 nieuw</i>). De knop Uw volgende stap is een aanbeveling; hij voert zelf niets uit."),
    staat("Lange naam (afgekapt)", app("nw-bovenbalk-d", { naam: LANG, soort: "Stichting", meldingen: 1 }), "De naam wordt met een beletselteken afgekapt; de volledige naam staat in de tooltip en de toegankelijke naam. Op een smal venster krijgt de keuze een eigen regel."),
    staat("Offline", app("nw-bovenbalk-e", { offline: true }), "Een <code>role=status</code>-signaal in de balk; op een breed venster met de uitleg erbij, op een smal venster alleen het woord Offline. Kleur én tekst."),
    staat("Telefoon met overloopmenu", `<div class="nw-bovenbalk-telefoon"><div class="nw-bovenbalk-app" style="height:100%;border:0;border-radius:0">${balk("nw-bovenbalk-f", { overOpen: true, meldingen: 2 })}${inhoud()}</div></div>`, "Eén regel met menuknop, zoeken en bel (het logo vanaf 360 px breed); assistent, details en gebruiker zitten onder Meer acties (<code>aria-haspopup=menu</code>). De administratiekeuze staat op een eigen regel."),
  ],
  verbeterpunten: [
    "Eén component vervangt de bovenbalk van de webclient, de Hub, het portaal en de mobiele app, die nu elk hun eigen merk, menuknop en pictogramknoppen tonen.",
    "Het gedrag op een smal venster (overloopmenu, administratiekeuze op een eigen regel, geen horizontale scroll op 320 px) zit in het component in plaats van in losse Tailwind-klassen per schil.",
    "Menu's met `menuitemradio`, pijltoetsen, Esc en terugkeer van de focus zijn standaard; een pictogramknop zonder `aria-label` faalt in de ontwikkelmodus.",
  ],
};

export const varianten = [
  variant("Glas bij scrollen", scrollApp("im-x-bovenbalk-1", { meldingen: 3 }, "im-x-bovenbalk-glas nw-bovenbalk-vol", "", "Facturenlijst, glas bij scrollen"), "Scrol in de lijst: de balk wordt een licht matglas waar de inhoud zacht doorheen schemert, met een haarlijn eronder. Boven aan de pagina is hij weer effen. Alleen opacity verandert; de vervaging zit op het kleine vlak van de balk."),
  variant("Paginatitel schuift in de balk", scrollApp("im-x-bovenbalk-2", { meldingen: 3, merkextra: '<span class="im-x-bovenbalk-ttl" aria-hidden="true">Facturen<small>8 van 214</small></span>' }, "im-x-bovenbalk-paginatitel nw-bovenbalk-vol", "<h4>Facturen</h4>", "Facturenlijst, paginatitel"), "Zodra de paginatitel onder de balk verdwijnt, schuift hij klein in de balk op de plek van de productnaam. Zo weet u bij lang scrollen waar u bent. De kopie in de balk is <code>aria-hidden</code>."),
  variant("Administratie wisselen met kanteling", app("im-x-bovenbalk-3", { meldingen: 3 }, "im-x-bovenbalk-flip nw-bovenbalk-vol"), "Kies een andere administratie: naam en logo kantelen in, een dunne lijn onder de balk laat zien dat de gegevens wisselen, en de schermlezer hoort welke administratie nu actief is."),
  variant("Meldingenbel die zacht schommelt", app("im-x-bovenbalk-4", { meldingen: 2 }, "im-x-bovenbalk-belvar") + `<div class="im-x-bovenbalk-rij"><button type="button" class="btn btn-secondary" data-bb-plus="im-x-bovenbalk-4-bel">Nieuwe melding (demo)</button></div>`, "Bij een nieuwe melding schommelt de bel één keer, rolt de teller op en dijt een zachte ring uit; geen eindeloze beweging. De naam van de bel en een <code>aria-live</code>-tekst melden het aantal."),
  variant("Zoekveld dat uitvouwt", app("im-x-bovenbalk-5", { meldingen: 3, zoekpaneel: "im-x-bovenbalk-5-zoekvak", inBalk: zoekvak("im-x-bovenbalk-5") }, "nw-bovenbalk-vol", ""), "Het vergrootglas vouwt uit tot een zoekveld over de rechterkant van de balk, met suggesties die trapsgewijs verschijnen. Esc of het kruisje sluit en geeft de focus terug aan het vergrootglas."),
  variant("Bewaarstatus met ring", app("im-x-bovenbalk-6", { meldingen: 0, voorZoek: '<button type="button" class="im-x-bovenbalk-bewaar" id="im-x-bovenbalk-6-bw" data-bb-sync data-s="klaar" aria-label="Alles bewaard"><span class="im-x-bovenbalk-ring" aria-hidden="true"></span><span><span class="im-x-bovenbalk-bl">Alles bewaard</span></span></button>' }, "nw-bovenbalk-vol") + `<div class="im-x-bovenbalk-rij"><button type="button" class="btn btn-secondary" data-bb-offline="im-x-bovenbalk-6-bw" aria-pressed="false">Verbinding verbreken (demo)</button></div>`, "Klik op de status: een ring vult zich terwijl er wordt bewaard en wordt een groene stip. Offline wordt het een oranje signaal met tekst. De ring draait alleen zolang er echt iets bezig is."),
  variant("Telefoon: balk wijkt bij scrollen", `<div class="nw-bovenbalk-telefoon nw-bovenbalk-scrolt im-x-bovenbalk-wijk"><div class="nw-bovenbalk-scroll" data-bb-scroll tabindex="0" role="region" aria-label="Facturenlijst op de telefoon">${telefoonbalk("im-x-bovenbalk-7")}<div class="nw-bovenbalk-lijst">${rijen()}</div></div>${live}</div>`, "Scrol omlaag: de balk schuift weg en geeft de kleine telefoon meer ruimte; een beetje omhoog scrollen of focus met het toetsenbord haalt hem direct terug."),
  variant("Telefoon: zoeken op het hele scherm", `<div class="nw-bovenbalk-telefoon">${telefoonbalk("im-x-bovenbalk-8", { zoekpaneel: "im-x-bovenbalk-8-zs" })}${inhoud()}${zoekscherm("im-x-bovenbalk-8")}${live}</div>`, "Het vergrootglas opent een zoekscherm over de hele telefoon met recente zoekopdrachten; de knop Terug of Esc sluit het en zet de focus terug. Het toetsenbord van de telefoon krijgt zo de volle breedte."),
];
