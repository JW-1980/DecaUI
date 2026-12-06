// Kandidaat-component Rasterweergave (tegels in een raster met telling, laden, leeg en 'meer laden').
// Ontwerp, geen implementatie in packages/ui (CLAUDE.md §2.1).
// Een verzameling gelijke tegels: ul > li > article, de DOM-volgorde is de leesvolgorde (geen masonry).
import { variant, staat } from "../runtime.mjs";

const N = "nw-rasterweergave-";
const X = "im-x-rasterweergave-";

const sv = (d) => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}</svg>`;
const ICO = {
  Bank: sv('<path d="M3 10 12 4l9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>'),
  Belasting: sv('<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>'),
  Verkoop: sv('<path d="M4 5h2l2 10h9l2-7H7"/><circle cx="10" cy="19" r="1.2"/><circle cx="17" cy="19" r="1.2"/>'),
  Bedrijfsvoering: sv('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  Kosten: sv('<path d="M4 17c2-6 6-9 11-9l4-3-1 5c0 5-4 9-10 9z"/>'),
  Archief: sv('<path d="M4 6h16v4H4zM6 10v9h12v-9M10 14h4"/>'),
};
const sparkle = `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 2l1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9z"/></svg>`;
const pijl = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg>`;
const vinkSvg = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m5 12.5 4.5 4.5L19 7.5" pathLength="1"/></svg>`;

const ITEMS = [
  { t: "Afschriftenimport", cat: "Bank", tekst: "Leest CAMT-afschriften in en doet koppelvoorstellen die u beoordeelt.", meta: "Uitgever: Nova Software", badge: "Geïnstalleerd" },
  { t: "Btw-signaal", cat: "Belasting", tekst: "Meldt in het meldingscentrum wanneer een aangifte klaar staat voor controle.", meta: "Uitgever: Fiscaalwerk · Waardering: 4,6", badge: "" },
  { t: "Urenregistratie", cat: "Bedrijfsvoering", tekst: "Uren per klant vastleggen en als conceptregel op een factuur zetten.", meta: "Uitgever: Nova Software", badge: "" },
  { t: "Webshopkoppeling", cat: "Verkoop", tekst: "Haalt bestellingen op als concept-verkoopfacturen; boekt niets zelf.", meta: "Uitgever: Kassa en Co · Waardering: 4,2", badge: "Update beschikbaar" },
  { t: "Factuurherinnering", cat: "Verkoop", tekst: "Maakt een concepttekst voor een herinnering; u verstuurt hem zelf.", meta: "Uitgever: Nova Software", badge: "" },
  { t: "Kilometerlogboek", cat: "Kosten", tekst: "Ritten bijhouden en als concept op een kostenrekening voorbereiden.", meta: "Uitgever: Routewerk", badge: "" },
  { t: "Voorraadtelling", cat: "Bedrijfsvoering", tekst: "Telformulier voor de jaarlijkse voorraadtelling met verschillenlijst.", meta: "Uitgever: Fiscaalwerk", badge: "" },
  { t: "Documentstempel", cat: "Archief", tekst: "Zet een bewaarstempel met datum op ingescande documenten.", meta: "Uitgever: Archiefhuis · Waardering: 4,8", badge: "" },
  { t: "Scanregels", cat: "Bank", tekst: "Eigen herkenningsregels voor veelvoorkomende inkoopbonnen.", meta: "Uitgever: Nova Software", badge: "" },
];
const TOTAAL = ITEMS.length;
const EERSTE = 6;

// Tegel. o: i (staffelindex), vink, uit (id van uitklappaneel), ai
const tegel = (it, o = {}) => {
  const { i = null, vink = false, uit = "", extraLi = "" } = o;
  const badge = it.badge ? `<span class="${N}badge">${it.badge}</span>` : "";
  const kies = vink
    ? `<label class="${X}vink"><input type="checkbox" data-rw-kies aria-label="Kiezen: ${it.t}">${vinkSvg}<span>Kiezen</span></label>`
    : "";
  const paneel = uit
    ? `<button type="button" class="${X}meer" aria-expanded="false" aria-controls="${uit}" data-rw-uit>Meer over ${it.t}${pijl}</button><div class="${X}uit" id="${uit}"><div class="${X}uitin"><p>Werkt per administratie en vraagt alleen de rechten die u hier ziet. Verwijderen laat uw boekingen ongemoeid.</p><p class="${N}vers">Versie 1.2 · bijgewerkt op 12-11-2026</p></div></div>`
    : "";
  return `<li class="${N}li" data-cat="${it.cat}" data-titel="${it.t}"${i !== null ? ` style="--i:${i}"` : ""}${extraLi}><article class="${N}t"><div class="${N}kop"><span class="${N}ico">${ICO[it.cat]}</span><div class="${N}tk"><h3 class="${N}h"><a class="${N}tlink" href="#rasterweergave" data-rw-link>${it.t}</a></h3><p class="${N}cat">${it.cat}</p></div></div><p class="${N}tekst">${it.tekst}</p>${badge}${paneel}<div class="${N}voet"><span class="${N}meta">${it.meta}</span>${kies}<a class="${N}link" href="#rasterweergave" data-rw-link aria-label="Bekijken: ${it.t}">Bekijken</a></div></article></li>`;
};
const tegels = (lijst, o = {}) => lijst.map((it, n) => tegel(it, typeof o === "function" ? o(it, n) : { ...o, ...(o.staffel ? { i: n } : {}) })).join("");

const skelet = `<li class="${N}li" aria-hidden="true" data-rw-sk><div class="${N}t ${N}sk"><div class="${N}kop"><span class="${N}skb ${N}skico"></span><div class="${N}tk"><span class="${N}skb" style="width:70%"></span><span class="${N}skb" style="width:40%"></span></div></div><span class="${N}skb"></span><span class="${N}skb" style="width:85%"></span><div class="${N}voet"><span class="${N}skb" style="width:30%"></span><span class="${N}skb" style="width:22%"></span></div></div></li>`;
const skeletten = (n) => skelet.repeat(n);

const grid = (inhoud, label, cls = "") => `<ul class="${N}grid ${cls}" aria-label="${label}">${inhoud}</ul>`;
const tel = (n, totaal = TOTAAL, extra = "") => `<p class="${N}tel" role="status" data-rw-live>${n} van ${totaal} getoond${extra}</p>`;
const meerKnop = (uit = false) => `<button type="button" class="btn btn-secondary ${N}meer" data-rw-meer${uit ? ' aria-disabled="true"' : ""}>${uit ? `<span class="${N}ring" aria-hidden="true"></span>Meer laden…` : "Meer laden"}</button>`;
const extra = () => `<template data-rw-extra>${tegels(ITEMS.slice(EERSTE))}</template>`;
const wrap = (inhoud, o = {}) => {
  const { cls = "", getoond = EERSTE, bezig = false } = o;
  return `<div class="${N}wrap ${cls}" data-rw data-totaal="${TOTAAL}" data-getoond="${getoond}"${bezig ? ' aria-busy="true"' : ""}>${inhoud}</div>`;
};
const volledig = (cls = "") => wrap(`${tel(EERSTE)}${grid(tegels(ITEMS.slice(0, EERSTE), { staffel: false }), "Uitbreidingen")}${meerKnop()}${extra()}`, { cls });

const leeg = `<div class="${N}leeg" role="status"><span class="${N}lico">${ICO.Archief}</span><strong>Nog geen uitbreidingen</strong><p>Zodra u een uitbreiding toevoegt, ziet u hem hier als tegel.</p><a class="btn btn-secondary" href="#rasterweergave" data-rw-link>Naar de winkel</a></div>`;
const geenResultaat = `<div class="${N}leeg" role="status"><span class="${N}lico">${ICO.Bank}</span><strong>Geen uitbreidingen gevonden</strong><p>Er is niets dat past bij deze filters. Haal een filter weg om meer te zien.</p><ul class="${N}filters" aria-label="Actieve filters"><li><button type="button" class="${N}filter" aria-label="Filter verwijderen: categorie Personeel">Categorie: Personeel <span aria-hidden="true">×</span></button></li><li><button type="button" class="${N}filter" aria-label="Filter verwijderen: gratis">Gratis <span aria-hidden="true">×</span></button></li></ul><button type="button" class="btn btn-secondary">Alle filters wissen</button></div>`;

export const css = `
/* ---- Toestanden ---- */
.${N}wrap { width: 100%; min-width: 0; container-type: inline-size; }
.${N}grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; margin: 0; padding: 0; list-style: none; }
@container (min-width: 520px) { .${N}grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@container (min-width: 840px) { .${N}grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.${N}li { min-width: 0; }
.${N}li[hidden] { display: none; }
.${N}t { display: flex; flex-direction: column; gap: 10px; height: 100%; min-width: 0; padding: 14px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
.${N}kop { display: flex; align-items: flex-start; gap: 10px; min-width: 0; }
.${N}ico { flex: none; display: inline-flex; align-items: center; justify-content: center; width: 40px; height: 40px; border-radius: 10px; background: var(--surface-container); color: var(--primary); }
.${N}tk { flex: 1 1 0; min-width: 0; display: grid; gap: 2px; align-content: center; min-height: 40px; }
.${N}tk .${N}h { margin: 0; font-size: .95rem; line-height: 1.3; overflow-wrap: break-word; }
.${N}tlink { position: relative; color: var(--on-surface); text-decoration: none; }
.${N}tlink::after { content: ""; position: absolute; inset: -13px 0; }
.${N}tlink:hover { text-decoration: underline; color: var(--primary); }
.${N}cat { margin: 0; color: var(--on-surface-variant); font-size: .78rem; }
.${N}tekst { margin: 0; color: var(--on-surface); font-size: .86rem; line-height: 1.4; overflow-wrap: anywhere; }
.${N}badge { align-self: flex-start; padding: 2px 10px; border-radius: 999px; background: var(--surface-container); color: var(--primary); font-size: .74rem; font-weight: 700; }
.${N}voet { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 12px; margin-top: auto; padding-top: 10px; border-top: 1px solid var(--outline-variant); }
.${N}meta { color: var(--on-surface-variant); font-size: .82rem; min-width: 0; }
.${N}link { display: inline-flex; align-items: center; min-height: 44px; padding: 0 4px; color: var(--primary); font-weight: 600; font-size: .88rem; text-decoration: none; }
.${N}link:hover { text-decoration: underline; }
.${N}tlink:focus-visible, .${N}link:focus-visible, .${N}meer:focus-visible, .${N}filter:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; border-radius: 4px; }
.${N}tel { margin: 0 0 10px; color: var(--on-surface-variant); font-size: .85rem; min-height: 1.3em; font-variant-numeric: tabular-nums; }
.${N}meer { margin-top: 14px; }
.${N}meer[hidden] { display: none; }
.${N}meer[aria-disabled="true"] { cursor: progress; color: var(--on-surface-variant); }
.${N}ring { width: 16px; height: 16px; border: 2px solid var(--outline-variant); border-top-color: var(--primary); border-radius: 50%; animation: ${N}draai .8s linear infinite; }
@keyframes ${N}draai { to { transform: rotate(360deg); } }
.${N}sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
/* skeleton: in de maat van de tegel, beweegt alleen zolang er geladen wordt */
.${N}sk { gap: 12px; }
.${N}skb { display: block; height: 12px; border-radius: 6px; background: var(--surface-high); }
.${N}skico { flex: none; width: 40px; height: 40px; border-radius: 10px; }
.${N}sk .${N}tk { gap: 8px; padding-top: 4px; }
.${N}sk .${N}voet { border-top-color: transparent; }
.${N}wrap[aria-busy="true"] .${N}skb { animation: ${N}puls 1.4s ease-in-out infinite; }
@keyframes ${N}puls { 50% { opacity: .45; } }
/* leeg en geen resultaat */
.${N}leeg { display: grid; justify-items: center; gap: 8px; padding: 26px 16px; border: 1px dashed var(--outline); border-radius: 10px; background: var(--surface-low); text-align: center; }
.${N}leeg strong { color: var(--on-surface); }
.${N}leeg p { margin: 0; max-width: 34ch; color: var(--on-surface-variant); font-size: .85rem; overflow-wrap: anywhere; }
.${N}lico { display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; border-radius: 12px; background: var(--surface-lowest); color: var(--primary); }
.${N}filters { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin: 0; padding: 0; list-style: none; }
.${N}filter { min-height: 44px; padding: 0 14px; border: 1px solid var(--outline); border-radius: 999px; background: var(--surface-lowest); color: var(--on-surface); font: inherit; font-size: .85rem; cursor: pointer; }
.${N}filter:hover { background: var(--surface-container); }
.${N}smal { max-width: 360px; margin-inline: auto; }
.states > .state:has(.${N}vol), .im-grid > .im-state:has(.${N}vol) { grid-column: 1 / -1; }
@media (prefers-reduced-motion: reduce) { .${N}ring, .${N}wrap[aria-busy="true"] .${N}skb { animation: none; } }

/* ---- Varianten ---- */
.im-grid > .im-state:has(.${N}wrap:not(.${N}smal)) { grid-column: 1 / -1; }
.${X}wrap { width: 100%; }
/* 1 gestaffeld verschijnen (standaard): hoogstens acht tegels, bij het eerste tonen, samen onder 600 ms */
.${X}stap .${N}li { animation: ${X}in .3s cubic-bezier(.2,.8,.2,1) backwards; animation-delay: calc(var(--i) * 50ms); }
@keyframes ${X}in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
/* 2 tegel tilt op: alleen een klikbare tegel, een stap */
.${X}lift .${N}t { position: relative; transition: transform .2s cubic-bezier(.2,.8,.2,1), border-color .2s; }
.${X}lift .${N}t::after { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: 0 1px 2px rgba(15,42,92,.10), 0 6px 16px rgba(15,42,92,.12); opacity: 0; transition: opacity .2s; pointer-events: none; }
.${X}lift .${N}tlink { position: static; }
.${X}lift .${N}tlink::after { display: none; }
.${X}lift .${N}tlink::before { content: ""; position: absolute; inset: 0; border-radius: inherit; }
.${X}lift .${N}link { position: relative; z-index: 1; }
.${X}lift .${N}t:hover, .${X}lift .${N}t:focus-within { transform: translateY(-3px); border-color: #6f93ec; }
.${X}lift .${N}t:hover::after, .${X}lift .${N}t:focus-within::after { opacity: 1; }
.${X}lift .${N}t:active { transform: translateY(-1px); transition-duration: .1s; }
.${X}lift .${N}tlink:focus-visible { outline: none; }
.${X}lift .${N}t:has(.${N}tlink:focus-visible) { outline: 3px solid var(--secondary); outline-offset: 2px; }
/* 3 skelet gaat over in tegels */
.${X}nieuw { animation: ${X}in .3s cubic-bezier(.2,.8,.2,1) backwards; }
/* 4 filteren: tegels glijden naar hun nieuwe plek (WAAPI, alleen transform en opacity) */
.${X}chips { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 10px; padding: 0; list-style: none; }
.${X}chip { min-height: 44px; padding: 0 16px; border: 1px solid var(--outline); border-radius: 999px; background: var(--surface-lowest); color: var(--on-surface); font: inherit; font-size: .86rem; font-weight: 500; cursor: pointer; transition: background-color .15s, border-color .15s, color .15s; }
.${X}chip:hover { background: var(--surface-low); border-color: var(--primary); }
.${X}chip[aria-pressed="true"] { background: var(--surface-container); border-color: #6f93ec; color: var(--primary); font-weight: 700; }
.${X}chip:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${X}leegbericht { margin: 10px 0 0; padding: 18px 14px; border: 1px dashed var(--outline); border-radius: 10px; background: var(--surface-low); color: var(--on-surface-variant); font-size: .88rem; text-align: center; }
.${X}leegbericht[hidden] { display: none; }
/* 5 telling met voortgangsbalk: groeit eenmaal en beweegt alleen als de waarde verandert */
.${X}telrij { display: grid; gap: 6px; margin-bottom: 12px; }
.${X}telrij .${N}tel { margin: 0; }
.${X}balk { height: 6px; border-radius: 999px; background: var(--surface-high); overflow: hidden; }
.${X}vul { display: block; height: 100%; width: 100%; border-radius: inherit; background: var(--primary); transform-origin: left center; transform: scaleX(var(--p, .43)); transition: transform .5s cubic-bezier(.2,.8,.2,1); animation: ${X}groei .6s cubic-bezier(.2,.8,.2,1) backwards; }
@keyframes ${X}groei { from { transform: scaleX(0); } }
/* 6 uitklappen binnen de tegel */
.${X}meer { display: inline-flex; align-items: center; gap: 4px; align-self: flex-start; min-height: 44px; padding: 0 4px; border: 0; background: transparent; color: var(--primary); font: inherit; font-size: .86rem; font-weight: 600; cursor: pointer; }
.${X}meer svg { transition: transform .25s cubic-bezier(.2,.8,.2,1); }
.${X}meer[aria-expanded="true"] svg { transform: rotate(180deg); }
.${X}meer:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; border-radius: 4px; }
.${X}uit { display: grid; grid-template-rows: 0fr; opacity: 0; visibility: hidden; transition: grid-template-rows .25s cubic-bezier(.2,.8,.2,1), opacity .25s, visibility 0s .25s; }
.${X}meer[aria-expanded="true"] + .${X}uit { grid-template-rows: 1fr; opacity: 1; visibility: visible; transition-delay: 0s; }
.${X}uitin { min-height: 0; overflow: hidden; }
.${X}uitin p { margin: 0 0 6px; font-size: .84rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.${X}uitin .${N}vers { font-size: .76rem; }
/* 7 selecteren: het vinkje tekent zich in de tegel zelf */
.${X}vink { position: relative; display: inline-flex; align-items: center; gap: 8px; min-height: 44px; font-size: .86rem; cursor: pointer; }
.${X}vink input { appearance: none; -webkit-appearance: none; flex: none; width: 22px; height: 22px; margin: 0; border: 2px solid var(--outline); border-radius: 6px; background: var(--surface-lowest); cursor: pointer; transition: background-color .18s, border-color .18s; }
.${X}vink input:checked { background: var(--primary); border-color: var(--primary); }
.${X}vink input:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${X}vink svg { position: absolute; left: 3px; top: 50%; margin-top: -8px; pointer-events: none; }
.${X}vink svg path { stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset .2s ease-out; }
.${X}vink input:checked ~ svg path { stroke-dashoffset: 0; }
.${X}kies .${N}voet { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; }
.${X}kies .${N}meta { grid-column: 1 / -1; }
.${X}kies .${N}t { transition: border-color .18s, background-color .18s; }
.${X}kies .${N}t:has(input:checked) { border-color: #6f93ec; background: var(--surface-low); }
.${X}balkje { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 12px; margin-bottom: 12px; padding: 8px 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-low); }
.${X}balkje p { margin: 0; font-size: .86rem; color: var(--on-surface-variant); }
/* 8 AI-voorstel: herkenbaar aan pictogram, label en gestippelde rand; geen beweging */
.${X}aitegel { border: 1.5px dashed #7c3aed; background: #faf7ff; }
.${X}ailabel { display: inline-flex; align-items: center; gap: 6px; align-self: flex-start; padding: 2px 10px; border-radius: 999px; background: #efe7ff; color: #5b21b6; font-size: .76rem; font-weight: 700; }
.${X}aireden { margin: 0; color: var(--on-surface-variant); font-size: .8rem; overflow-wrap: anywhere; }
.${X}aiact { display: flex; flex-wrap: wrap; gap: 8px; margin-top: auto; }
.${X}aiact .btn { flex: 1 1 120px; }
`;

export const js = `(() => {
  const N = ${JSON.stringify(N)}, X = ${JSON.stringify(X)};
  const SK = ${JSON.stringify(skelet)};
  const rustig = () => matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("animaties-uit");
  const wrapVan = (el) => el.closest("[data-rw]");
  const tekst = (w, n, extra, kort) => { const l = w.querySelector("[data-rw-live]"); if (l) l.textContent = kort ? n + " getoond" + (extra || "") : n + " van " + w.dataset.totaal + " getoond" + (extra || ""); };
  const balk = (w) => { const b = w.querySelector("[data-rw-vul]"); if (b) b.style.setProperty("--p", String(Number(w.dataset.getoond) / Number(w.dataset.totaal))); };

  // Links in het voorbeeld navigeren niet.
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest("[data-rw-link]");
    if (!a) return;
    e.preventDefault(); e.stopPropagation();
  }, true);

  // Meer laden: skeletten op de plek van de nieuwe tegels, daarna de tegels; focus naar de eerste nieuwe tegel.
  const meer = (knop) => {
    const w = wrapVan(knop); if (!w || w.dataset.bezig) return;
    const sj = w.querySelector("template[data-rw-extra]"); if (!sj) return;
    const lijst = w.querySelector("." + N + "grid");
    const aanwezig = new Set([...lijst.children].map((x) => x.dataset.titel));
    const nieuw = [...sj.content.children].filter((li) => !aanwezig.has(li.dataset.titel));
    if (!nieuw.length) { knop.hidden = true; return; }
    w.dataset.bezig = "1"; w.setAttribute("aria-busy", "true");
    knop.setAttribute("aria-disabled", "true");
    knop.innerHTML = '<span class="' + N + 'ring" aria-hidden="true"></span>Meer laden\\u2026';
    const sk = nieuw.map(() => { const t = document.createElement("template"); t.innerHTML = SK; return lijst.appendChild(t.content.firstElementChild); });
    tekst(w, w.dataset.getoond, ", " + nieuw.length + " meer worden geladen");
    w._rwTimer = setTimeout(() => {
      sk.forEach((s) => s.remove());
      const klonen = nieuw.map((li) => { const k = li.cloneNode(true); k.setAttribute("data-rw-geladen", ""); if (w.classList.contains(X + "geladen")) k.classList.add(X + "nieuw"); return lijst.appendChild(k); });
      w.dataset.getoond = String(Number(w.dataset.getoond) + klonen.length);
      tekst(w, w.dataset.getoond); balk(w);
      knop.removeAttribute("aria-disabled"); knop.textContent = "Meer laden";
      if (Number(w.dataset.getoond) >= Number(w.dataset.totaal)) knop.hidden = true;
      delete w.dataset.bezig; w.setAttribute("aria-busy", "false");
      const eerste = klonen[0] && klonen[0].querySelector("a"); if (eerste) eerste.focus();
    }, rustig() ? 150 : 900);
  };

  // Filteren met glijdende tegels (FLIP): eerst meten, dan verbergen, dan van de oude plek terug naar de nieuwe.
  const filter = (chip) => {
    const w = wrapVan(chip); if (!w) return;
    const cat = chip.dataset.rwFilter;
    w.querySelectorAll("[data-rw-filter]").forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
    const lijst = w.querySelector("." + N + "grid");
    const lis = [...lijst.children];
    const voor = new Map(); lis.forEach((li) => { if (!li.hidden) voor.set(li, li.getBoundingClientRect()); });
    lis.forEach((li) => { li.hidden = !(cat === "Alle" || li.dataset.cat === cat); });
    const zichtbaar = lis.filter((li) => !li.hidden);
    if (!rustig()) zichtbaar.forEach((li) => {
      const na = li.getBoundingClientRect(), v = voor.get(li);
      if (v) { const dx = v.left - na.left, dy = v.top - na.top; if (dx || dy) li.animate([{ transform: "translate(" + dx + "px," + dy + "px)" }, { transform: "none" }], { duration: 260, easing: "cubic-bezier(.2,.8,.2,1)" }); }
      else li.animate([{ opacity: 0, transform: "scale(.96)" }, { opacity: 1, transform: "none" }], { duration: 240, easing: "cubic-bezier(.2,.8,.2,1)" });
    });
    tekst(w, zichtbaar.length, cat === "Alle" ? "" : " in " + cat, cat !== "Alle");
    const leeg = w.querySelector("[data-rw-leeg]"); if (leeg) leeg.hidden = zichtbaar.length > 0;
  };

  document.addEventListener("click", (e) => {
    const t = e.target;
    const m = t.closest && t.closest("[data-rw-meer]"); if (m) { if (m.getAttribute("aria-disabled") !== "true") meer(m); return; }
    const f = t.closest && t.closest("[data-rw-filter]"); if (f) { filter(f); return; }
    const u = t.closest && t.closest("[data-rw-uit]"); if (u) { u.setAttribute("aria-expanded", String(u.getAttribute("aria-expanded") !== "true")); return; }
    const weg = t.closest && t.closest("[data-rw-weg]"); if (weg) {
      const li = weg.closest("li"), w = wrapVan(weg); if (!li) return;
      const rest = [...w.querySelectorAll("." + N + "li:not([hidden])")].filter((x) => x !== li);
      const alle = [...w.querySelectorAll("." + N + "li")];
      const na = rest.find((x) => alle.indexOf(x) > alle.indexOf(li)) || rest[rest.length - 1];
      const doel = na && na.querySelector("." + N + "tlink");
      const lijstEl = w.querySelector("." + N + "grid");
      if (doel) doel.focus({ preventScroll: true }); else if (lijstEl) { lijstEl.setAttribute("tabindex", "-1"); lijstEl.focus({ preventScroll: true }); }
      li.hidden = true; li.setAttribute("data-rw-weggedaan", "");
      const l = w && w.querySelector("[data-rw-live]"); if (l) l.textContent = "Voorstel verborgen. Het raster toont nu " + w.querySelectorAll("." + N + "li:not([hidden])").length + " tegels.";
    }
  });
  document.addEventListener("change", (e) => {
    const c = e.target.closest && e.target.closest("[data-rw-kies]"); if (!c) return;
    const w = wrapVan(c); const n = w.querySelectorAll("[data-rw-kies]:checked").length;
    const l = w.querySelector("[data-rw-gekozen]"); if (l) l.textContent = n === 0 ? "Niets gekozen" : n + (n === 1 ? " uitbreiding gekozen" : " uitbreidingen gekozen");
    const k = w.querySelector("[data-rw-vergelijk]"); if (k) k.disabled = n < 2;
  });

  // Opnieuw afspelen herstelt de beginstand van de figuur.
  document.addEventListener("im-herspeel", (e) => {
    const fig = e.target; if (!fig.querySelectorAll) return;
    fig.querySelectorAll("[data-rw]").forEach((w) => {
      clearTimeout(w._rwTimer); delete w.dataset.bezig; w.setAttribute("aria-busy", "false");
      w.querySelectorAll("[data-rw-geladen], [data-rw-sk]").forEach((x) => x.remove());
      w.querySelectorAll("[data-rw-weggedaan]").forEach((x) => { x.hidden = false; x.removeAttribute("data-rw-weggedaan"); });
      w.querySelectorAll("[data-rw-kies]").forEach((c) => { c.checked = false; });
      const g = w.querySelector("[data-rw-gekozen]"); if (g) g.textContent = "Niets gekozen";
      const v = w.querySelector("[data-rw-vergelijk]"); if (v) v.disabled = true;
      w.querySelectorAll("[data-rw-uit][aria-expanded='true']").forEach((b) => b.setAttribute("aria-expanded", "false"));
      const alle = w.querySelector("[data-rw-filter='Alle']"); if (alle) { w.querySelectorAll("[data-rw-filter]").forEach((c) => c.setAttribute("aria-pressed", String(c === alle))); w.querySelectorAll("." + N + "li").forEach((li) => { li.hidden = false; }); const le = w.querySelector("[data-rw-leeg]"); if (le) le.hidden = true; }
      const k = w.querySelector("[data-rw-meer]"); if (k) { k.hidden = false; k.removeAttribute("aria-disabled"); k.textContent = "Meer laden"; }
      const start = Number(w.dataset.start || w.dataset.getoond); w.dataset.getoond = String(start);
      tekst(w, start); balk(w);
    });
  });
  document.querySelectorAll("[data-rw]").forEach((w) => { w.dataset.start = w.dataset.getoond; });
})();`;

export const sectie = {
  titel: "Rasterweergave (tegels in een raster)",
  doel: "Een verzameling gelijke tegels in een raster, met een telling (x van y getoond), een laadtoestand, een lege toestand, een toestand zonder resultaat bij actieve filters en een knop Meer laden. Nog geen component in packages/ui; nu bouwen de winkel (`apps/web/src/paginas/winkel/WinkelOverzicht.tsx`, uitbreidingstegels) en de gids (`apps/web/src/gemeenschap/experthulp/GidsPage.tsx`, gidsvermeldingen met Meer laden) het elk zelf. Een raster met `sm`, `md`, `lg` of `xl:grid-cols-2…4` staat in 251 van 1045 .ts- en .tsx-bestanden onder `apps` en `packages`, zonder testbestanden (eigen telling 25-11 met `git ls-files`; breed en dus ook formulieren); dit component is alleen de verzameling tegels met telling en laadgedrag, niet de lijst (rijen), de tabel of het raster als layouthulp.",
  props: [
    ["items", "T[]", "De tegels in de volgorde waarin ze gelezen worden; de DOM-volgorde is de leesvolgorde (geen masonry)."],
    ["tegel", "(item: T) => ReactNode", "Rendert één tegel; de tegel is een `article` binnen een `li`, even hoog (`h-full`)."],
    ["aantalGetoond", "number", "Het aantal getoonde tegels voor de telling."],
    ["totaal", "number", "Het totaal volgens de bron; samen met `aantalGetoond` de telling 'x van y getoond' in een live-regio."],
    ["laden", "boolean", "Toont skelettegels in de maat van de tegel; `aria-busy` op het raster."],
    ["meerLadenBezig", "boolean", "De knop Meer laden is bezig; de nieuwe plekken tonen skeletten en de knop blijft focusbaar."],
    ["opMeerLaden", "() => void", "Haalt de volgende pagina op; de focus gaat naar de eerste nieuwe tegel."],
    ["leeg", "ReactNode", "Wat getoond wordt zonder items (lege toestand met uitleg en actie)."],
    ["geenResultaat", "ReactNode", "Wat getoond wordt als actieve filters niets opleveren, met de actieve filters en 'Alle filters wissen'."],
    ["kolommen", "{ basis: 1; md: 2; xl: 3 }", "Aantal kolommen per breedte; 1 op een telefoon, 2 vanaf `md`, 3 vanaf `xl`."],
    ["aria-label", "string", "Naam van de lijst (verplicht)."],
  ],
  staten: [
    staat("Gevuld", `<div class="${N}vol">${volledig()}</div>`, "Zes tegels, telling in een live-regio en *Meer laden*. Probeer de knop: skeletten nemen de plek in, daarna volgen de tegels en gaat de focus naar de eerste nieuwe. 1 kolom op 320 px, 2 vanaf 520 px en 3 vanaf 840 px (containerbreedte)."),
    staat("Laden", `<div class="${N}vol">${wrap(`<p class="${N}tel" role="status" data-rw-live>Uitbreidingen laden…</p>${grid(skeletten(6), "Uitbreidingen worden geladen")}`, { bezig: true })}</div>`, "Skelettegels in de maat van een tegel, met tekst in de live-regio. Het skelet beweegt alleen zolang het laden duurt."),
    staat("Leeg", wrap(leeg), "Nog niets om te tonen: één uitleg en één actie."),
    staat("Geen resultaat met actieve filters", wrap(geenResultaat), "De actieve filters blijven zichtbaar en elk is te verwijderen; er is ook een knop om alles te wissen."),
    staat("Meer laden bezig (telefoonvorm)", wrap(`${tel(2, TOTAAL, ", 2 meer worden geladen")}${grid(tegels(ITEMS.slice(0, 2), {}) + skeletten(2), "Uitbreidingen")}${meerKnop(true)}`, { cls: `${N}smal`, bezig: true }), "Op telefoonbreedte staan de tegels onder elkaar. De knop blijft focusbaar (`aria-disabled`) en de telling meldt wat er gebeurt."),
  ],
  verbeterpunten: [
    "Voorstel: één raster met telling, laden, leeg en Meer laden, zodat de winkel en de gids niet elk hun eigen variant van dit patroon houden.",
    "Voorstel: de leesvolgorde is de DOM-volgorde en tegels zijn even hoog; de telling staat in een live-regio en de focus gaat na Meer laden naar de eerste nieuwe tegel.",
    "Voorstel: het component bepaalt alleen de verzameling; de inhoud van een tegel blijft van de aanroeper en lijst, tabel en kolomlayout blijven eigen componenten.",
  ],
};

const kop = (n) => tel(n);
const bron = ITEMS.slice(0, EERSTE);

export const varianten = [
  variant(
    "Gestaffeld verschijnen",
    wrap(`${kop(EERSTE)}${grid(tegels(bron, { staffel: true }), "Uitbreidingen")}`, { cls: `${X}stap ${X}wrap` }),
    "De tegels komen bij het eerste tonen na elkaar binnen (vervagen en 8 px omhoog), samen onder 600 ms. Bij filteren en bladeren speelt dit niet opnieuw. Opnieuw afspelen toont de volgorde nogmaals."
  ),
  variant(
    "Tegel tilt op",
    wrap(`${kop(EERSTE)}${grid(tegels(bron, {}), "Uitbreidingen")}`, { cls: `${X}lift ${X}wrap` }),
    "In rust ligt elke tegel stil. Aanwijzen, focus of aanraken tilt de tegel één stap op met een zachte schaduw; de hele tegel is klikbaar via de titel."
  ),
  variant(
    "Skelet gaat over in tegels",
    wrap(`${kop(EERSTE)}${grid(tegels(bron, {}), "Uitbreidingen")}${meerKnop()}${extra()}`, { cls: `${X}geladen ${X}wrap` }),
    "Kies *Meer laden*: op de plek van de nieuwe tegels verschijnen skeletten in dezelfde maat, de knop toont een ring met tekst, daarna vervagen de tegels erin en gaat de focus naar de eerste nieuwe tegel."
  ),
  variant(
    "Filteren met glijdende tegels",
    wrap(
      `<ul class="${X}chips" role="group" aria-label="Categorie">${["Alle", "Bank", "Verkoop", "Bedrijfsvoering", "Personeel"].map((c) => `<li><button type="button" class="${X}chip" data-rw-filter="${c}" aria-pressed="${c === "Alle"}">${c}</button></li>`).join("")}</ul>${kop(EERSTE)}${grid(tegels(bron, {}), "Uitbreidingen")}<p class="${X}leegbericht" data-rw-leeg hidden>Geen uitbreidingen in deze categorie. Kies Alle om alles te zien.</p>`,
      { cls: `${X}wrap` }
    ),
    "Bij een filter glijden de overgebleven tegels naar hun nieuwe plek en nieuwe tegels vervagen erin; de telling volgt. Een categorie zonder tegels (Personeel) toont de lege toestand."
  ),
  variant(
    "Telling met voortgangsbalk",
    wrap(`<div class="${X}telrij">${kop(EERSTE)}<div class="${X}balk" aria-hidden="true"><span class="${X}vul" data-rw-vul style="--p:${(EERSTE / TOTAAL).toFixed(4)}"></span></div></div>${grid(tegels(bron, {}), "Uitbreidingen")}${meerKnop()}${extra()}`, { cls: `${X}wrap` }),
    "De balk groeit eenmaal tot het aandeel getoond en beweegt daarna alleen als de telling verandert, bijvoorbeeld na *Meer laden*. De tekst blijft de bron voor de schermlezer; de balk is alleen een tweede aanwijzing."
  ),
  variant(
    "Uitklappen in de tegel (telefoonvorm)",
    wrap(`${kop(3)}${grid(tegels(bron.slice(0, 3), (it, n) => ({ uit: `${X}uit-${n}` })), "Uitbreidingen")}`, { cls: `${N}smal ${X}wrap`, getoond: 3 }),
    "Op telefoonbreedte: elke tegel klapt ter plaatse open met hoogte en doorzichtigheid in één beweging en de pijl draait mee. De tegels in dezelfde rij blijven even hoog."
  ),
  variant(
    "Vinkje tekent zich",
    wrap(`<div class="${X}balkje"><p role="status" data-rw-gekozen>Niets gekozen</p><button type="button" class="btn btn-secondary" data-rw-vergelijk disabled>Naast elkaar bekijken</button></div>${grid(tegels(bron, { vink: true }), "Uitbreidingen")}`, { cls: `${X}kies ${X}wrap` }),
    "Kiezen toont de keuze in de tegel zelf: het vinkje tekent zich in 200 ms en de tegel krijgt een blauwe rand. Het keuzevak is een echt selectievakje met een toegankelijke naam; de knop wordt actief vanaf twee tegels."
  ),
  variant(
    "AI-voorstel als tegel (telefoonvorm)",
    wrap(
      `${kop(3)}${grid(
        `<li class="${N}li" data-cat="Bank"><article class="${N}t ${X}aitegel"><span class="${X}ailabel">${sparkle}AI-voorstel</span><div class="${N}kop"><span class="${N}ico">${ICO.Bank}</span><div class="${N}tk"><h3 class="${N}h"><a class="${N}tlink" href="#rasterweergave" data-rw-link>Scanregels</a></h3><p class="${N}cat">Bank</p></div></div><p class="${N}tekst">De assistent stelt dit voor omdat u vaak inkoopbonnen toevoegt. Hij installeert niets; u beslist.</p><p class="${X}aireden">Herkomst: de assistent, op basis van de bonnen die u zelf hebt ingescand.</p><div class="${X}aiact"><a class="btn btn-secondary" href="#rasterweergave" data-rw-link aria-label="Voorstel bekijken: Scanregels">Bekijken</a><button type="button" class="btn btn-secondary" data-rw-weg aria-label="Niet nu: Scanregels">Niet nu</button></div></article></li>` +
          tegels(bron.slice(2, 4), {}),
        "Uitbreidingen",
        X + "ai"
      )}`,
      { cls: `${N}smal ${X}wrap`, getoond: 3 }
    ),
    "Een voorstel van de assistent herken je aan het vaste pictogram, het label *AI-voorstel*, de herkomst en een gestippelde paarse rand, niet aan beweging. Het voorstel installeert niets; *Niet nu* verbergt het."
  ),
];
