// Kandidaat-component Zijmenu (linker hoofdnavigatie): zes toestanden en acht immersieve varianten.
// Ontwerp, geen implementatie in packages/ui (CLAUDE.md §2.1). Alle beweging gebruikt transform of opacity;
// de figuren tonen het menu in een afgebakend mini-appkader (desktop, rail, telefoonlade en onderbalk).
import { variant, staat } from "../runtime.mjs";

const PAD = {
  huis: "M3 11l9-8 9 8M5 9v12h5v-6h4v6h5V9",
  bon: "M6 2h12v20l-3-2-3 2-3-2-3 2zM9 7h6M9 11h6M9 15h4",
  doc: "M6 2h8l5 5v15H6zM14 2v5h5",
  mensen: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-7 7-7s7 3 7 7M16 3.5a4 4 0 0 1 0 7.5M22 21c0-3-2-5.5-4.5-6.5",
  inbox: "M3 13h5l2 3h4l2-3h5M5 4h14l2 9v7H3v-7z",
  bank: "M3 10l9-6 9 6M5 10v8M10 10v8M14 10v8M19 10v8M3 21h18",
  grafiek: "M3 17l6-6 4 4 8-8M15 7h6v6",
  loon: "M3 6h18v12H3zM7 10h4M7 14h6M15 10h2",
  slot: "M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3",
  zoek: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5",
  pijl: "M6 9l6 6 6-6",
  links: "M15 6l-6 6 6 6M20 4v16",
  menu: "M4 6h16M4 12h16M4 18h16",
  kruis: "M6 6l12 12M18 6L6 18",
  camera: "M4 8h3l2-3h6l2 3h3v11H4zM12 17a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z",
  meer: "M5 12h.01M12 12h.01M19 12h.01",
  vonk: "M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z",
  speld: "M9 4h6l-1 6 3 3H7l3-3zM12 13v7",
  scanlijn: "M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M7 12h10",
  sleutel: "M15.5 3a5.5 5.5 0 1 1-4.3 8.9L4 19.1V21H2v-3l7.1-7.1A5.5 5.5 0 0 1 15.5 3zM16.5 7.5h.01",
  chat: "M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.1A8 8 0 1 1 21 12z",
  tandwiel: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1",
  schild: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
};
const ic = (n, k = "") => `<svg class="nw-zijmenu-i${k}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${PAD[n]}"/></svg>`;

// [id, label, icoon, teller, toegankelijke tekst van de teller, aandacht?, uitgeschakeld?]
const GROEPEN = [
  { id: "start", items: [["overzicht", "Overzicht", "huis"]] },
  { id: "verkoop", titel: "Verkoop", items: [["facturen", "Facturen", "bon"], ["offertes", "Offertes", "doc"], ["debiteuren", "Debiteuren", "mensen", "3", "3 vervallen", true]] },
  { id: "inkoop", titel: "Inkoop", items: [["scan", "Binnenkomende scans", "inbox", "12", "12 nieuw"], ["voorstel", "Te beoordelen", "vonk", "4", "4 voorstellen"]] },
  { id: "bank", titel: "Bank", items: [["mutaties", "Bankmutaties", "bank", "7", "7 open"], ["afschriften", "Afschriften", "doc"]] },
  { id: "belasting", titel: "Belasting", items: [["btw", "Btw-aangifte", "doc", "Q3", "derde kwartaal open", true]] },
  { id: "rapportage", titel: "Rapportage", items: [["balans", "Balans", "grafiek"], ["wv", "Winst en verlies", "grafiek"]] },
  { id: "salaris", titel: "Salaris", items: [["loon", "Verloning", "loon"], ["aangifte", "Loonaangifte", "doc"]] },
];

const item = (pre, [id, label, icoon, tel, telTekst, aandacht], o) => {
  const uit = o.uit.includes(id);
  // De teller is zichtbaar maar aria-hidden; de toegankelijke tekst staat erachter als verborgen tekst, zodat de naam
  // met het zichtbare label begint (WCAG 2.5.3, label in naam) zonder aria-label.
  const naam = tel ? `<span class="nw-zijmenu-sr" data-zm-teltekst>, ${telTekst}</span>` : "";
  const teller = tel ? `<span class="nw-zijmenu-tel${aandacht ? " nw-zijmenu-let" : ""}" id="${pre}-t-${id}" aria-hidden="true"${o.tellen && /^[0-9]+$/.test(tel) ? ` data-im-tel="${tel}" data-im-prefix="" data-im-decimalen="0"` : ""}>${tel}</span>` : "";
  if (uit)
    return `<li><a class="nw-zijmenu-item" role="link" aria-disabled="true"${o.rail ? ` title="${label} (geen recht)"` : ""}>${ic(icoon)}<span class="nw-zijmenu-label">${label}<span class="nw-zijmenu-sr">, geen recht</span></span>${ic("slot", " nw-zijmenu-slot")}</a></li>`;
  return `<li style="--i:${o.n++}"><a href="#/${id}" class="nw-zijmenu-item" data-zm-item${o.actief === id ? ' aria-current="page"' : ""}${o.rail ? ` title="${label}"` : ""}>${ic(icoon)}<span class="nw-zijmenu-label">${label}</span>${teller}${naam}</a></li>`;
};

/** Het menu zelf. `pre` maakt de id's uniek per figuur. */
const nav = (pre, opties = {}) => {
  const o = { actief: "facturen", dicht: [], uit: [], groepen: GROEPEN, zoek: true, voet: true, rail: false, tellen: false, zoekwaarde: "", klasse: "", samen: false, n: 0, ...opties };
  const zoek = o.zoek
    ? `<div class="nw-zijmenu-zoek" role="search"><button type="button" class="nw-zijmenu-zoekknop" data-zm-zoekknop aria-label="Zoeken in het menu" title="Zoeken in het menu">${ic("zoek")}</button><span class="nw-zijmenu-zoekveld"><label class="nw-zijmenu-sr" for="${pre}-z">Zoeken in het menu</label>${ic("zoek")}<input class="input" id="${pre}-z" type="search" placeholder="Zoek scherm" autocomplete="off" data-zm-zoek value="${o.zoekwaarde}"></span></div><p class="nw-zijmenu-telling" aria-live="polite" data-zm-telling></p><div class="nw-zijmenu-leeg" data-zm-leeg hidden><p>Geen scherm gevonden voor &lsquo;<b data-zm-q></b>&rsquo;.</p><button type="button" class="btn btn-text" data-zm-palet>Zoeken in alle onderdelen <kbd>Ctrl K</kbd></button></div>`
    : "";
  const groepen = o.groepen
    .map((g) => {
      const lijst = g.items.map((i) => item(pre, i, o)).join("");
      if (!g.titel) return `<div class="nw-zijmenu-sectie"><ul class="nw-zijmenu-lijst">${lijst}</ul></div>`;
      const open = !o.dicht.includes(g.id);
      const som = o.samen ? `<span class="im-x-zijmenu-som" aria-hidden="true">${g.items.length} ${g.items.length === 1 ? "scherm" : "schermen"}</span>` : "";
      return `<div class="nw-zijmenu-sectie"><button type="button" class="nw-zijmenu-groep" id="${pre}-g-${g.id}" aria-expanded="${open}" aria-controls="${pre}-l-${g.id}" data-zm-groep><span>${g.titel}</span>${som}${ic("pijl", " nw-zijmenu-pijl")}</button><ul class="nw-zijmenu-lijst" id="${pre}-l-${g.id}" aria-labelledby="${pre}-g-${g.id}"${open ? "" : " hidden"}>${lijst}</ul></div>`;
    })
    .join("");
  const voet = o.voet
    ? `<div class="nw-zijmenu-voet"><button type="button" class="nw-zijmenu-inklap" data-zm-inklap aria-expanded="${!o.rail}" aria-controls="${pre}-nav">${ic("links", " nw-zijmenu-inklapi")}<span class="nw-zijmenu-label">${o.rail ? "Menu uitklappen" : "Menu inklappen"}</span></button><p class="nw-zijmenu-sr" role="status" data-zm-status></p></div>`
    : "";
  return `<nav class="nw-zijmenu-nav ${o.klasse}" id="${pre}-nav" aria-label="Hoofdmenu" data-zm-nav>${zoek}<div class="nw-zijmenu-groepen">${o.extra ?? ""}${groepen}</div>${voet}</nav>`;
};

const inhoud = (titel = "Facturen") =>
  `<div class="nw-zijmenu-inhoud" aria-hidden="true"><b data-zm-titel>${titel}</b><i></i><i></i><i class="nw-zijmenu-kort"></i><span class="nw-zijmenu-kaarten"><i></i><i></i><i></i></span></div>`;

const app = (pre, opties = {}, klasse = "") =>
  `<div class="nw-zijmenu-app ${klasse}" data-zm-app data-ingeklapt="${!!opties.rail}">${nav(pre, opties)}${inhoud(opties.titel)}${opties.na ?? ""}</div>`;

const kopTel = (titel, open, pre) =>
  `<div class="nw-zijmenu-tbalk"${open ? " inert" : ""}><button type="button" class="nw-zijmenu-menuknop" data-zm-open aria-label="Menu openen" aria-expanded="${open}" aria-controls="${pre}-lade">${ic("menu")}</button><b data-zm-titel>${titel}</b></div>`;

const lade = (pre, opties = {}, klasse = "", open = true) =>
  `<div class="nw-zijmenu-telefoon ${klasse}" data-zm-tel data-open="${open}">${kopTel("Facturen", open, pre)}<div class="nw-zijmenu-tinhoud"${open ? " inert" : ""}>${inhoud()}</div><div class="nw-zijmenu-scrim" data-zm-dicht aria-hidden="true"></div><div class="nw-zijmenu-lade" id="${pre}-lade" role="dialog" aria-label="Hoofdmenu" data-zm-lade><div class="nw-zijmenu-ladekop">${opties.ladekop ?? "<b>Menu</b>"}<button type="button" class="nw-zijmenu-sluit" data-zm-dicht aria-label="Menu sluiten">${ic("kruis")}</button></div>${nav(pre, { voet: false, ...opties })}</div></div>`;

// Gelijk aan TABS in apps/mobiel/src/App.tsx (MOB-1: scannen, 2FA, chatten): Overzicht, Scannen, Code (primair, midden),
// Hub en Meer. De teller op Scannen telt de scans die nog wachten; de app boekt niets (CLAUDE.md §0.8).
// [id, label, icoon, teller, toegankelijke tekst van de teller, primair?]
const ONDER = [["overzicht", "Overzicht", "huis"], ["scannen", "Scannen", "scanlijn", "3", "3 scans wachten"], ["codes", "Code", "sleutel", "", "", true], ["hub", "Hub", "chat"]];
const onderbalk = (pre, actief = "overzicht", klasse = "", blad = "") => {
  const titel = ONDER.find(([id]) => id === actief)?.[1] ?? "Overzicht";
  return `<div class="nw-zijmenu-telefoon nw-zijmenu-metonder ${klasse}" data-zm-tel data-open="false"><div class="nw-zijmenu-tbalk"><b data-zm-titel>${titel}</b></div>${blad ? '<div class="nw-zijmenu-scrim" data-zm-dicht aria-hidden="true"></div>' : ""}<div class="nw-zijmenu-tinhoud">${inhoud(titel)}</div><nav class="nw-zijmenu-onder${klasse ? " im-x-zijmenu-onder" : ""}" aria-label="Hoofdmenu" data-zm-nav data-zm-onder><ul>${klasse ? '<li class="im-x-zijmenu-opil" aria-hidden="true"></li>' : ""}${ONDER.map(([id, label, icoon, tel, tt, primair]) => `<li><a href="#/${id}" class="nw-zijmenu-oitem${primair ? " nw-zijmenu-primair" : ""}" data-zm-item${id === actief ? ' aria-current="page"' : ""}>${ic(icoon)}<span class="nw-zijmenu-label">${label}</span>${tel ? `<span class="nw-zijmenu-tel" aria-hidden="true">${tel}</span><span class="nw-zijmenu-sr">, ${tt}</span>` : ""}</a></li>`).join("")}<li><button type="button" class="nw-zijmenu-oitem" ${blad ? `data-zm-blad aria-expanded="false" aria-controls="${pre}-blad"` : 'aria-haspopup="dialog"'}>${ic("meer")}<span class="nw-zijmenu-label">Meer</span></button></li></ul></nav>${blad}</div>`;
};

export const css = `
.nw-zijmenu-sr, .nw-zijmenu-app[data-ingeklapt="true"] .nw-zijmenu-label { position: absolute !important; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.nw-zijmenu-i, .nw-zijmenu-pijl, .nw-zijmenu-slot, .nw-zijmenu-inklapi { width: 18px; height: 18px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.states > .state:has(.nw-zijmenu-vol), .im-grid > .im-state:has(.nw-zijmenu-vol) { grid-column: 1 / -1; }
.nw-zijmenu-app { container-type: inline-size; position: relative; display: flex; width: 100%; height: 400px; border: 1px solid var(--outline-variant); border-radius: 10px; overflow: hidden; background: var(--surface); text-align: left; }
.nw-zijmenu-nav { position: relative; flex: none; display: flex; flex-direction: column; width: min(224px, 76%); padding: 8px 6px; background: var(--surface-lowest); border-right: 1px solid var(--outline-variant); overflow: hidden; }
.nw-zijmenu-groepen { position: relative; flex: 1; min-height: 0; margin: 0 -6px; padding: 0 6px; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; }
.nw-zijmenu-lijst, .nw-zijmenu-onder ul { list-style: none; margin: 0; padding: 0; }
.nw-zijmenu-lijst { display: grid; grid-template-columns: minmax(0, 1fr); gap: 2px; padding-bottom: 6px; }
.nw-zijmenu-lijst[hidden] { display: none; }
.nw-zijmenu-groep { display: flex; align-items: center; gap: 6px; width: 100%; min-height: 36px; margin-top: 4px; padding: 0 10px; border: 0; border-radius: 6px; background: transparent; color: var(--on-surface-variant); font: inherit; font-size: .7rem; font-weight: 700; letter-spacing: .07em; text-transform: uppercase; cursor: pointer; position: relative; }
.nw-zijmenu-groep::after { content: ""; position: absolute; inset: -4px 0; }
.nw-zijmenu-groep:hover { background: var(--surface-low); color: var(--on-surface); }
.nw-zijmenu-pijl { width: 14px; height: 14px; margin-left: auto; transition: transform .3s cubic-bezier(.2,.8,.2,1); }
.nw-zijmenu-groep[aria-expanded="false"] .nw-zijmenu-pijl { transform: rotate(-90deg); }
.nw-zijmenu-item { position: relative; display: flex; align-items: center; gap: 10px; min-height: 44px; padding: 0 10px; border-radius: 6px; color: var(--on-surface-variant); font-size: .88rem; text-decoration: none; cursor: pointer; }
.nw-zijmenu-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.nw-zijmenu-item .nw-zijmenu-label { white-space: normal; text-overflow: clip; line-height: 1.2; padding: 4px 0; hyphens: auto; }
.nw-zijmenu-item:hover { background: var(--surface-low); color: var(--on-surface); }
.nw-zijmenu-item[aria-current="page"] { background: var(--surface-container); color: var(--primary); font-weight: 600; box-shadow: inset 3px 0 0 var(--primary); }
.nw-zijmenu-item[aria-disabled="true"] { color: #6b6d7a; cursor: not-allowed; background: transparent; }
.nw-zijmenu-slot { width: 14px; height: 14px; margin-left: auto; }
.nw-zijmenu-item:focus-visible, .nw-zijmenu-groep:focus-visible, .nw-zijmenu-inklap:focus-visible, .nw-zijmenu-zoekknop:focus-visible, .nw-zijmenu-oitem:focus-visible, .nw-zijmenu-sluit:focus-visible, .nw-zijmenu-menuknop:focus-visible { outline: 2px solid var(--secondary); outline-offset: -2px; }
.nw-zijmenu-tel { margin-left: auto; min-width: 22px; padding: 1px 7px; border-radius: 999px; background: var(--surface-container); color: var(--on-surface); font-size: .7rem; font-weight: 700; text-align: center; font-variant-numeric: tabular-nums; }
.nw-zijmenu-item[aria-current="page"] .nw-zijmenu-tel { background: var(--primary); color: #fff; }
.nw-zijmenu-let { background: var(--aandacht-vlak); color: var(--aandacht-tekst); box-shadow: inset 0 0 0 1px var(--aandacht-rand); }
.nw-zijmenu-zoek { margin-bottom: 4px; }
.nw-zijmenu-zoekveld { position: relative; display: block; }
.nw-zijmenu-zoekveld > svg { position: absolute; left: 11px; top: 13px; color: var(--on-surface-variant); pointer-events: none; }
.nw-zijmenu-zoekveld .input { padding-left: 36px; background: var(--surface-low); }
.nw-zijmenu-telling { margin: 0; padding: 0 10px; color: var(--on-surface-variant); font-size: .76rem; }
.nw-zijmenu-telling:empty { display: none; }
.nw-zijmenu-leeg { padding: 4px 10px 8px; font-size: .84rem; color: var(--on-surface-variant); }
.nw-zijmenu-leeg p { margin: 0 0 6px; overflow-wrap: anywhere; }
.nw-zijmenu-leeg .btn { padding: 0 6px; margin-left: -6px; justify-content: flex-start; text-align: left; flex-wrap: wrap; font-size: .84rem; }
.nw-zijmenu-leeg kbd { padding: 1px 5px; border: 1px solid var(--outline-variant); border-bottom-width: 2px; border-radius: 4px; background: var(--surface-lowest); font-family: var(--mono); font-size: .72rem; color: var(--on-surface-variant); }
.nw-zijmenu-zoekt .nw-zijmenu-groep { pointer-events: none; }
.nw-zijmenu-zoekt .nw-zijmenu-groep .nw-zijmenu-pijl { opacity: 0; }
.nw-zijmenu-sectie[hidden] { display: none; }
.nw-zijmenu-item mark { background: #dce6ff; color: var(--primary); border-radius: 2px; }
.nw-zijmenu-voet { flex: none; margin: 4px -6px -8px; padding: 6px; border-top: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.nw-zijmenu-inklap, .nw-zijmenu-zoekknop { display: flex; align-items: center; gap: 10px; width: 100%; min-height: 44px; padding: 0 10px; border: 0; border-radius: 6px; background: transparent; color: var(--on-surface-variant); font: inherit; font-size: .86rem; cursor: pointer; }
.nw-zijmenu-zoekknop { display: none; }
.nw-zijmenu-inklap:hover, .nw-zijmenu-zoekknop:hover { background: var(--surface-low); color: var(--on-surface); }
.nw-zijmenu-inklapi { transition: transform .35s cubic-bezier(.2,.8,.2,1); }
.nw-zijmenu-app[data-ingeklapt="true"] .nw-zijmenu-nav { width: 64px; padding: 8px 6px; }
.nw-zijmenu-app[data-ingeklapt="true"] :is(.nw-zijmenu-item, .nw-zijmenu-inklap, .nw-zijmenu-zoekknop) { justify-content: center; padding: 0; }
.nw-zijmenu-app[data-ingeklapt="true"] .nw-zijmenu-inklapi { transform: scaleX(-1); }
.nw-zijmenu-app[data-ingeklapt="true"] :is(.nw-zijmenu-zoekveld, .nw-zijmenu-groep, .nw-zijmenu-telling, .nw-zijmenu-leeg, .nw-zijmenu-slot) { display: none; }
.nw-zijmenu-app[data-ingeklapt="true"] .nw-zijmenu-zoekknop { display: flex; }
.nw-zijmenu-app[data-ingeklapt="true"] .nw-zijmenu-sectie + .nw-zijmenu-sectie { margin-top: 4px; padding-top: 6px; border-top: 1px solid var(--outline-variant); }
.nw-zijmenu-app[data-ingeklapt="true"] .nw-zijmenu-tel { position: absolute; top: 3px; right: 2px; min-width: 18px; padding: 0 4px; font-size: .62rem; line-height: 16px; }
.nw-zijmenu-app.nw-zijmenu-hoog { height: 470px; }
.nw-zijmenu-inhoud { flex: 1; min-width: 0; padding: 16px; display: flex; flex-direction: column; gap: 9px; }
.nw-zijmenu-inhoud b { font-size: 1.05rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; margin-bottom: 4px; }
.nw-zijmenu-inhoud i { display: block; height: 9px; border-radius: 5px; background: var(--surface-container); }
.nw-zijmenu-inhoud .nw-zijmenu-kort { width: 60%; }
.nw-zijmenu-kaarten { display: none; gap: 10px; margin-top: 8px; }
.nw-zijmenu-kaarten i { flex: 1; height: 72px; border-radius: 8px; background: var(--surface-lowest); border: 1px solid var(--outline-variant); }
@container (min-width: 560px) { .nw-zijmenu-kaarten { display: flex; } }
@container (max-width: 250px) { .nw-zijmenu-inhoud b { display: none; } }
/* De uitgeklapte desktopvorm op telefoonbreedte: geen afgekapte paginatitel naast het menu, en het inklaplabel past. */
@container (max-width: 420px) { .nw-zijmenu-app:not([data-ingeklapt="true"]):not(.im-x-zijmenu-zweef) .nw-zijmenu-inhoud b { display: none; } .nw-zijmenu-app:not([data-ingeklapt="true"]):not(.im-x-zijmenu-zweef) .nw-zijmenu-nav { width: min(236px, 84%); } }
@container (max-width: 300px) { .nw-zijmenu-inklap { gap: 8px; padding: 0 8px; } .nw-zijmenu-app:not([data-ingeklapt="true"]):not(.im-x-zijmenu-zweef) .nw-zijmenu-nav { width: calc(100% - 24px); } .nw-zijmenu-item { gap: 8px; padding: 0 8px; } }
.nw-zijmenu-telefoon { container-type: inline-size; position: relative; width: min(300px, 100%); height: 460px; margin: 0 auto; border: 1px solid var(--outline-variant); border-radius: 22px; overflow: hidden; background: var(--surface); display: flex; flex-direction: column; text-align: left; }
.nw-zijmenu-tbalk { display: flex; align-items: center; gap: 6px; min-height: 52px; padding: 4px 8px; background: var(--surface-lowest); border-bottom: 1px solid var(--outline-variant); }
.nw-zijmenu-tbalk b { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding-left: 6px; }
.nw-zijmenu-menuknop, .nw-zijmenu-sluit { display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; flex: none; border: 0; border-radius: 8px; background: transparent; color: var(--on-surface-variant); cursor: pointer; }
.nw-zijmenu-menuknop:hover, .nw-zijmenu-sluit:hover { background: var(--surface-low); }
.nw-zijmenu-tinhoud { flex: 1; min-height: 0; display: flex; }
.nw-zijmenu-scrim { position: absolute; inset: 0; background: rgba(11,28,48,.38); opacity: 0; pointer-events: none; transition: opacity .3s ease; }
.nw-zijmenu-lade { position: absolute; inset: 0 auto 0 0; width: 84%; display: flex; flex-direction: column; background: var(--surface-lowest); border-right: 1px solid var(--outline-variant); transform: translateX(-102%); visibility: hidden; transition: transform .32s cubic-bezier(.2,.8,.2,1), visibility 0s .32s; }
.nw-zijmenu-lade .nw-zijmenu-nav { flex: 1; width: auto; border: 0; }
.nw-zijmenu-ladekop { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 52px; padding: 4px 6px 4px 14px; border-bottom: 1px solid var(--outline-variant); }
.nw-zijmenu-telefoon[data-open="true"] .nw-zijmenu-scrim { opacity: 1; pointer-events: auto; }
.nw-zijmenu-telefoon[data-open="true"] .nw-zijmenu-lade { transform: none; visibility: visible; transition: transform .32s cubic-bezier(.2,.8,.2,1); }
.nw-zijmenu-onder { flex: none; border-top: 1px solid var(--outline-variant); background: var(--surface-lowest); padding: 4px 2px 8px; }
.nw-zijmenu-onder ul { position: relative; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 0; }
.nw-zijmenu-oitem { position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; width: 100%; min-height: 56px; padding: 4px 0; border: 0; border-radius: 12px; background: transparent; color: var(--on-surface-variant); font: inherit; font-size: .68rem; font-weight: 600; text-decoration: none; cursor: pointer; }
.nw-zijmenu-oitem svg { width: 46px; height: 30px; padding: 6px 14px; box-sizing: border-box; }
.nw-zijmenu-oitem::after { content: ""; position: absolute; inset: 0 -1px; }
.nw-zijmenu-oitem .nw-zijmenu-label { overflow: visible; text-overflow: clip; }
@container (max-width: 250px) { .nw-zijmenu-oitem { font-size: .6rem; letter-spacing: -.02em; } }
@media (max-width: 360px) { .nw-zijmenu-telefoon { width: calc(100% + 16px); margin: 0 -8px; } }
.nw-zijmenu-primair svg { width: 46px; height: 30px; padding: 5px 13px; box-sizing: border-box; border-radius: 12px; background: var(--primary); color: #fff; }
.nw-zijmenu-onder .nw-zijmenu-primair[aria-current="page"] svg { background: var(--primary); box-shadow: 0 0 0 3px rgba(0,40,142,.2); }
.nw-zijmenu-oitem[aria-current="page"] { color: var(--primary); }
.nw-zijmenu-onder:not(:has(.im-x-zijmenu-opil)) .nw-zijmenu-oitem[aria-current="page"]:not(.nw-zijmenu-primair) svg { background: var(--surface-container); border-radius: 999px; padding: 5px 13px; }
.nw-zijmenu-oitem .nw-zijmenu-tel { position: absolute; top: 3px; left: calc(50% + 6px); margin: 0; min-width: 18px; padding: 0 4px; font-size: .62rem; line-height: 16px; }
.nw-zijmenu-hint { display: flex; align-items: flex-start; gap: 8px; margin-top: 10px; font-size: .8rem; color: var(--on-surface-variant); }
.nw-zijmenu-hint svg { margin-top: 1px; }
/* ---------- immersieve varianten ---------- */
.im-x-zijmenu-rij { display: flex; flex-wrap: wrap; gap: 8px; width: 100%; margin-top: 10px; }
.im-x-zijmenu-rij .btn { flex: 1 1 auto; }
/* 1 glijdende markering */
.im-x-zijmenu-glij .nw-zijmenu-item[aria-current="page"] { background: transparent; box-shadow: none; }
.im-x-zijmenu-glij .nw-zijmenu-item { z-index: 1; }
.im-x-zijmenu-pil { position: absolute; left: 6px; right: 6px; top: 0; height: var(--h, 44px); border-radius: 8px; background: linear-gradient(90deg, #e3ebff, #eef3ff); box-shadow: inset 3px 0 0 #0051d5; transform: translateY(var(--y, 0)); transition: transform .45s cubic-bezier(.2,.8,.2,1), opacity .25s; pointer-events: none; }
/* 2 zwevende uitklap */
.im-x-zijmenu-zweef .im-x-zijmenu-vlak { position: absolute; inset: 0 auto 0 0; width: 220px; max-width: 80%; z-index: 2; background: var(--surface-lowest); border-right: 1px solid var(--outline-variant); transform-origin: left; transform: scaleX(.29); transition: transform .42s cubic-bezier(.2,.8,.2,1); }
.im-x-zijmenu-zweef .im-x-zijmenu-vlak::after { content: ""; position: absolute; inset: 0; box-shadow: 10px 0 28px rgba(0,40,142,.14); opacity: 0; transition: opacity .42s; }
.im-x-zijmenu-zweef .nw-zijmenu-nav { position: absolute; inset: 0 auto 0 0; z-index: 3; width: 220px; max-width: 80%; background: transparent; border: 0; overflow-x: hidden; }
.im-x-zijmenu-zweef .nw-zijmenu-inhoud { margin-left: 64px; }
.im-x-zijmenu-zweef :is(.nw-zijmenu-label, .nw-zijmenu-groep span, .nw-zijmenu-pijl, .nw-zijmenu-tel, .im-x-zijmenu-pin span) { opacity: 0; transform: translateX(-6px); transition: opacity .3s, transform .4s cubic-bezier(.2,.8,.2,1); }
.im-x-zijmenu-zweef .nw-zijmenu-item, .im-x-zijmenu-zweef .im-x-zijmenu-pin { width: 44px; padding: 0 13px; }
.im-x-zijmenu-zweef .nw-zijmenu-groep { width: 44px; min-height: 14px; margin: 4px 0; padding: 0; border-top: 1px solid var(--outline-variant); border-radius: 0; }
.im-x-zijmenu-zweef:has(.nw-zijmenu-nav:hover) .im-x-zijmenu-vlak, .im-x-zijmenu-zweef:has(.im-aan) .im-x-zijmenu-vlak, .im-x-zijmenu-zweef:focus-within .im-x-zijmenu-vlak { transform: none; }
.im-x-zijmenu-zweef:is(:has(.nw-zijmenu-nav:hover), :focus-within, :has(.im-aan)) .im-x-zijmenu-vlak::after { opacity: 1; }
.im-x-zijmenu-zweef:has(.im-aan) .im-x-zijmenu-vlak::after { opacity: 0; }
.im-x-zijmenu-zweef:is(:has(.nw-zijmenu-nav:hover), :focus-within, :has(.im-aan)) :is(.nw-zijmenu-label, .nw-zijmenu-groep span, .nw-zijmenu-pijl, .nw-zijmenu-tel, .im-x-zijmenu-pin span) { opacity: 1; transform: none; }
.im-x-zijmenu-zweef:is(:has(.nw-zijmenu-nav:hover), :focus-within, :has(.im-aan)) :is(.nw-zijmenu-item, .im-x-zijmenu-pin) { width: 100%; padding: 0 13px; }
.im-x-zijmenu-zweef:is(:has(.nw-zijmenu-nav:hover), :focus-within, :has(.im-aan)) .nw-zijmenu-groep { width: 100%; min-height: 36px; padding: 0 13px; border-top-color: transparent; border-radius: 6px; }
.im-x-zijmenu-pin { display: flex; align-items: center; gap: 10px; min-height: 44px; margin-top: auto; border: 0; border-radius: 6px; background: transparent; color: var(--on-surface-variant); font: inherit; font-size: .84rem; cursor: pointer; white-space: nowrap; }
.im-x-zijmenu-pin.im-aan { color: var(--primary); background: var(--surface-low); }
.im-x-zijmenu-pin:focus-visible { outline: 2px solid var(--secondary); outline-offset: -2px; }
/* 3 levende tellers */
.im-x-zijmenu-tik { animation: im-x-zijmenu-tik .5s cubic-bezier(.2,.8,.2,1); }
@keyframes im-x-zijmenu-tik { 0% { transform: translateY(70%); opacity: 0; } 60% { transform: translateY(-8%); opacity: 1; } 100% { transform: none; } }
.im-x-zijmenu-nieuw { overflow: hidden; }
.im-x-zijmenu-nieuw::after { content: ""; position: absolute; inset: 0; border-radius: 6px; background: linear-gradient(90deg, transparent, rgba(49,107,243,.16), transparent); transform: translateX(-100%); animation: im-x-zijmenu-veeg 1.1s cubic-bezier(.2,.8,.2,1) forwards; pointer-events: none; }
@keyframes im-x-zijmenu-veeg { to { transform: translateX(100%); } }
.im-x-zijmenu-live .nw-zijmenu-item[href="#/voorstel"] svg { color: #5b4bd6; }
/* 4 lade met trap */
.im-x-zijmenu-lade[data-open="true"] .nw-zijmenu-lijst > li, .im-x-zijmenu-lade[data-open="true"] .nw-zijmenu-groep { animation: im-x-zijmenu-in .42s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(80ms + var(--i, 0) * 32ms); }
.im-x-zijmenu-lade .nw-zijmenu-scrim { background: rgba(11,28,48,.3); }
.im-x-zijmenu-lade .nw-zijmenu-lade { border-radius: 0 18px 18px 0; box-shadow: 8px 0 30px rgba(0,40,142,.12); }
.im-x-zijmenu-lade[data-open="true"] .nw-zijmenu-tinhoud { transform: translateX(14px) scale(.97); }
.nw-zijmenu-tinhoud { transition: transform .4s cubic-bezier(.2,.8,.2,1); transform-origin: right center; }
.im-x-zijmenu-adm { flex: 1; display: flex; align-items: center; gap: 10px; min-width: 0; }
.im-x-zijmenu-adm > span:last-child { min-width: 0; }
.im-x-zijmenu-adm > span:first-child { display: grid; place-items: center; width: 34px; height: 34px; flex: none; border-radius: 9px; background: linear-gradient(135deg, #00288e, #316bf3); color: #fff; font-weight: 700; }
.im-x-zijmenu-adm b { display: block; line-height: 1.25; }
.im-x-zijmenu-adm small { display: block; line-height: 1.25; white-space: normal; }
.im-x-zijmenu-adm small { color: var(--on-surface-variant); font-size: .72rem; }
@keyframes im-x-zijmenu-in { from { opacity: 0; transform: translateX(-12px); } to { opacity: 1; transform: none; } }
/* 5 onderbalk met glijder en blad */
.im-x-zijmenu-opil { position: absolute; top: 5px; left: 0; width: var(--w, 20%); height: 30px; display: flex; justify-content: center; pointer-events: none; transform: translateX(var(--x, 0)); transition: transform .45s cubic-bezier(.2,.8,.2,1); }
.im-x-zijmenu-opil::before { content: ""; width: 46px; height: 30px; border-radius: 999px; background: linear-gradient(90deg, #dbe5ff, #e9efff); }
.im-x-zijmenu-onder .nw-zijmenu-oitem[aria-current="page"] svg { transform: translateY(-1px); transition: transform .3s; }
.im-x-zijmenu-blad { position: absolute; left: 0; right: 0; bottom: 0; z-index: 3; padding: 8px 14px 16px; border-radius: 18px 18px 0 0; background: var(--surface-lowest); border-top: 1px solid var(--outline-variant); box-shadow: 0 -10px 30px rgba(0,40,142,.12); transform: translateY(105%); visibility: hidden; transition: transform .38s cubic-bezier(.2,.8,.2,1), visibility 0s .38s; }
.nw-zijmenu-telefoon[data-blad="true"] .im-x-zijmenu-blad { transform: none; visibility: visible; transition: transform .38s cubic-bezier(.2,.8,.2,1); }
.nw-zijmenu-telefoon[data-blad="true"] .nw-zijmenu-scrim { opacity: 1; pointer-events: auto; z-index: 2; }
.im-x-zijmenu-greep { display: block; width: 36px; height: 4px; margin: 0 auto 10px; border-radius: 4px; background: var(--outline-variant); }
.im-x-zijmenu-bladkop { display: flex; align-items: center; justify-content: space-between; }
.im-x-zijmenu-tegels { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin: 8px 0 0; padding: 0; list-style: none; }
.im-x-zijmenu-tegels a { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; min-height: 72px; padding: 6px 2px; border: 1px solid var(--outline-variant); border-radius: 12px; color: var(--on-surface); font-size: .72rem; font-weight: 600; text-decoration: none; text-align: center; hyphens: auto; }
.im-x-zijmenu-tegels a svg { color: var(--primary); }
.im-x-zijmenu-tegels .nw-zijmenu-label { overflow: visible; white-space: normal; }
.nw-zijmenu-telefoon[data-blad="true"] .im-x-zijmenu-tegels li { animation: im-x-zijmenu-op .4s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(var(--i) * 30ms + 90ms); }
@keyframes im-x-zijmenu-op { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
/* 6 trapsgewijs openklappen */
.im-x-zijmenu-trap .nw-zijmenu-lijst.im-x-zijmenu-net > li { animation: im-x-zijmenu-in .36s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(var(--j, 0) * 45ms); }
.im-x-zijmenu-som { margin-left: auto; font-weight: 600; letter-spacing: 0; text-transform: none; font-size: .7rem; opacity: 0; transform: translateX(6px); transition: opacity .3s, transform .35s cubic-bezier(.2,.8,.2,1); }
.im-x-zijmenu-som + .nw-zijmenu-pijl { margin-left: 6px; }
.nw-zijmenu-groep[aria-expanded="false"] .im-x-zijmenu-som { opacity: 1; transform: none; }
.im-x-zijmenu-trap .nw-zijmenu-groep[aria-expanded="true"] { color: var(--primary); }
/* 7 leidraad */
.im-x-zijmenu-draad .nw-zijmenu-lijst { position: relative; padding-left: 14px; }
.im-x-zijmenu-draad .nw-zijmenu-lijst::before, .im-x-zijmenu-draad .nw-zijmenu-lijst::after { content: ""; position: absolute; left: 12px; top: 4px; bottom: 10px; width: 2px; border-radius: 2px; background: var(--outline-variant); }
.im-x-zijmenu-draad .nw-zijmenu-lijst::after { bottom: auto; height: calc(100% - 14px); background: linear-gradient(180deg, #9db8f7, #0051d5); transform-origin: top; transform: scaleY(var(--s, 0)); transition: transform .55s cubic-bezier(.2,.8,.2,1); }
.im-x-zijmenu-draad .nw-zijmenu-item[aria-current="page"] { box-shadow: none; }
.im-x-zijmenu-draad .nw-zijmenu-item[aria-current="page"]::before { content: ""; position: absolute; left: -6px; top: 50%; width: 8px; height: 8px; margin-top: -4px; border-radius: 50%; background: #0051d5; box-shadow: 0 0 0 3px #fff, 0 0 0 4px #9db8f7; animation: im-x-zijmenu-stip .5s .35s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-x-zijmenu-stip { from { transform: scale(0); } to { transform: none; } }
.im-x-zijmenu-draad .nw-zijmenu-sectie { transition: opacity .35s; }
.im-x-zijmenu-draad .nw-zijmenu-sectie:not(:has([aria-current])):not(:hover):not(:focus-within) { opacity: .8; }
/* 8 zoeken met markering */
.im-x-zijmenu-zoekt .nw-zijmenu-zoekt .nw-zijmenu-lijst > li:not([hidden]) { animation: im-x-zijmenu-op .3s cubic-bezier(.2,.8,.2,1) both; }
.im-x-zijmenu-zoekt .nw-zijmenu-item mark { background: linear-gradient(180deg, transparent 55%, #c9d8ff 55%); color: inherit; font-weight: 700; }
.im-x-zijmenu-zoekt .nw-zijmenu-zoekveld .input { transition: box-shadow .3s; }
.im-x-zijmenu-zoekt .nw-zijmenu-zoekveld .input:focus { box-shadow: 0 0 0 3px rgba(49,107,243,.18); }
@media (prefers-reduced-motion: reduce) { .nw-zijmenu-lade, .nw-zijmenu-scrim, .nw-zijmenu-tinhoud, .im-x-zijmenu-blad, .im-x-zijmenu-pil, .im-x-zijmenu-opil { transition: none !important; } }
`;

export const js = `(() => {
  const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[\\u0300-\\u036f]/g, "");
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const naast = (fn) => requestAnimationFrame(() => requestAnimationFrame(fn));
  // Glijdende markering (variant 1) en de leidraad (variant 7) volgen het actieve item.
  const plaats = (nav) => {
    const pil = nav.querySelector(".im-x-zijmenu-pil");
    const a = nav.querySelector('[aria-current="page"]');
    if (pil) {
      if (!a || !a.offsetParent) { pil.style.opacity = "0"; }
      else { pil.style.opacity = "1"; pil.style.setProperty("--y", a.offsetTop + "px"); pil.style.setProperty("--h", a.offsetHeight + "px"); }
    }
    if (nav.classList.contains("im-x-zijmenu-draad")) {
      // Eerst alle maten lezen, dan alles schrijven: geen layout thrash.
      const maten = [...nav.querySelectorAll(".nw-zijmenu-lijst")].map((ul) => {
        const b = ul.querySelector('[aria-current="page"]');
        const h = ul.offsetHeight - 14;
        return [ul, b && h > 0 ? Math.min(1, (b.offsetTop + b.offsetHeight / 2 - 4) / h).toFixed(3) : "0"];
      });
      maten.forEach(([ul, v]) => ul.style.setProperty("--s", v));
    }
    const onder = nav.querySelector(".im-x-zijmenu-opil");
    if (onder && a) { onder.style.setProperty("--x", a.parentElement.offsetLeft + "px"); onder.style.setProperty("--w", a.parentElement.offsetWidth + "px"); }
  };
  const volgers = document.querySelectorAll(".im-x-zijmenu-glij, .im-x-zijmenu-draad, [data-zm-onder]");
  const io = new IntersectionObserver((rij) => rij.forEach((r) => { if (r.isIntersecting) plaats(r.target); }));
  const ro = new ResizeObserver((rij) => rij.forEach((r) => plaats(r.target)));
  volgers.forEach((n) => { io.observe(n); ro.observe(n); });
  // Zoeken en de rail tonen ook de schermen van dichte groepen. Dat gebeurt door het attribuut hidden echt weg te
  // halen (met een reden per lijst), niet door hidden met CSS te overschrijven; daarna geldt de groepsknop weer.
  const forceer = (root, aan, reden) => root.querySelectorAll(".nw-zijmenu-lijst[aria-labelledby]").forEach((ul) => {
    const r = new Set((ul.dataset.zmOpen || "").split(" ").filter(Boolean));
    if (aan) r.add(reden); else r.delete(reden);
    ul.dataset.zmOpen = [...r].join(" ");
    const g = document.getElementById(ul.getAttribute("aria-labelledby"));
    ul.hidden = r.size === 0 && !!g && g.getAttribute("aria-expanded") !== "true";
  });
  const zetRail = (app, rail, knop) => {
    app.dataset.ingeklapt = String(rail);
    forceer(app, rail, "rail");
    knop.setAttribute("aria-expanded", String(!rail));
    const l = knop.querySelector(".nw-zijmenu-label"); if (l) l.textContent = rail ? "Menu uitklappen" : "Menu inklappen";
    const st = app.querySelector("[data-zm-status]"); if (st) st.textContent = rail ? "Menu ingeklapt tot pictogrammen" : "Menu uitgeklapt";
    app.querySelectorAll("[data-zm-item]").forEach((a) => { const t = a.querySelector(".nw-zijmenu-label").textContent; if (rail) a.title = t; else a.removeAttribute("title"); });
  };
  const zetLade = (tel, open, focus) => {
    if (!tel) return;
    tel.dataset.open = String(open);
    // Focusval en aria-modal alleen na echt openen met de menuknop; de open toestand bij het laden en het opnieuw
    // afspelen vangen de Tab-volgorde van de catalogus niet.
    tel.dataset.val = String(open && !!focus);
    const ld = tel.querySelector("[data-zm-lade]");
    if (ld) { if (open && focus) ld.setAttribute("aria-modal", "true"); else ld.removeAttribute("aria-modal"); }
    const knop = tel.querySelector("[data-zm-open]");
    if (knop) knop.setAttribute("aria-expanded", String(open));
    tel.querySelectorAll(".nw-zijmenu-tbalk, .nw-zijmenu-tinhoud").forEach((el) => { el.inert = open; });
    if (!focus) return;
    if (open) { const s = tel.querySelector("[data-zm-lade] .nw-zijmenu-sluit"); setTimeout(() => s && s.focus({ preventScroll: true }), 60); }
    else if (knop) knop.focus({ preventScroll: true });
  };
  const zetBlad = (tel, open, focus) => {
    tel.dataset.blad = String(open);
    tel.dataset.val = String(open && !!focus);
    const bl = tel.querySelector(".im-x-zijmenu-blad");
    if (bl) { if (open && focus) bl.setAttribute("aria-modal", "true"); else bl.removeAttribute("aria-modal"); }
    const knop = tel.querySelector("[data-zm-blad]");
    if (knop) knop.setAttribute("aria-expanded", String(open));
    tel.querySelectorAll(".nw-zijmenu-tbalk, .nw-zijmenu-tinhoud, .nw-zijmenu-onder").forEach((el) => { el.inert = open; });
    if (!focus) return;
    if (open) { const s = tel.querySelector(".im-x-zijmenu-blad .nw-zijmenu-sluit"); setTimeout(() => s && s.focus({ preventScroll: true }), 60); }
    else if (knop) knop.focus({ preventScroll: true });
  };
  const zoek = (inp) => {
    const nav = inp.closest("[data-zm-nav]"); if (!nav) return;
    const q = norm(inp.value.trim());
    let n = 0;
    nav.classList.toggle("nw-zijmenu-zoekt", q !== "");
    forceer(nav, q !== "", "zoek");
    nav.querySelectorAll(".nw-zijmenu-sectie").forEach((sec) => {
      let zicht = 0;
      sec.querySelectorAll(".nw-zijmenu-item").forEach((a) => {
        const l = a.querySelector(".nw-zijmenu-label"); if (!l) return;
        if (l.dataset.t === undefined) l.dataset.t = l.innerHTML;
        const tekst = l.textContent, i = q ? norm(tekst).indexOf(q) : 0, li = a.closest("li");
        const ok = !q || (i >= 0 && !a.hasAttribute("aria-disabled"));
        li.hidden = !ok; if (ok) zicht++;
        l.innerHTML = q && i >= 0 && ok ? esc(tekst.slice(0, i)) + "<mark>" + esc(tekst.slice(i, i + q.length)) + "</mark>" + esc(tekst.slice(i + q.length)) : l.dataset.t;
      });
      sec.hidden = zicht === 0; n += zicht;
    });
    const t = nav.querySelector("[data-zm-telling]"), leeg = nav.querySelector("[data-zm-leeg]");
    if (t) t.textContent = !q ? "" : n === 1 ? "1 scherm gevonden" : n ? n + " schermen gevonden" : "";
    if (leeg) { leeg.hidden = !q || n > 0; const b = leeg.querySelector("[data-zm-q]"); if (b) b.textContent = inp.value.trim(); }
    plaats(nav);
  };
  document.querySelectorAll("[data-zm-zoek]").forEach((inp) => { if (inp.value) zoek(inp); });
  document.addEventListener("input", (e) => { if (e.target.matches && e.target.matches("[data-zm-zoek]")) zoek(e.target); });
  document.addEventListener("click", (e) => {
    const t = e.target; if (!t.closest) return;
    const groep = t.closest("[data-zm-groep]");
    if (groep) {
      const open = groep.getAttribute("aria-expanded") !== "true";
      groep.setAttribute("aria-expanded", String(open));
      const l = document.getElementById(groep.getAttribute("aria-controls"));
      if (l) { l.hidden = !open && !l.dataset.zmOpen; l.classList.remove("im-x-zijmenu-net"); l.querySelectorAll("li").forEach((li, j) => li.style.setProperty("--j", j)); if (open) { void l.offsetWidth; l.classList.add("im-x-zijmenu-net"); } }
      const nav = groep.closest("[data-zm-nav]"); if (nav) naast(() => plaats(nav));
      return;
    }
    const a = t.closest("[data-zm-item]");
    if (a) {
      e.preventDefault();
      const nav = a.closest("[data-zm-nav]");
      nav.querySelectorAll('[aria-current="page"]').forEach((x) => x.removeAttribute("aria-current"));
      a.setAttribute("aria-current", "page");
      const kader = a.closest("[data-zm-app], [data-zm-tel]");
      const titel = kader && kader.querySelector("[data-zm-titel]");
      const l = a.querySelector(".nw-zijmenu-label");
      if (titel && l) titel.textContent = l.textContent;
      plaats(nav);
      const lade = a.closest("[data-zm-lade]"); if (lade) zetLade(lade.closest("[data-zm-tel]"), false, true);
      if (a.closest(".im-x-zijmenu-blad")) zetBlad(a.closest("[data-zm-tel]"), false, true);
      return;
    }
    const inklap = t.closest("[data-zm-inklap]");
    if (inklap) { const app = inklap.closest("[data-zm-app]"); zetRail(app, app.dataset.ingeklapt !== "true", inklap); return; }
    const zk = t.closest("[data-zm-zoekknop]");
    if (zk) { const app = zk.closest("[data-zm-app]"); const k = app.querySelector("[data-zm-inklap]"); if (k) zetRail(app, false, k); const i = app.querySelector("[data-zm-zoek]"); if (i) setTimeout(() => i.focus({ preventScroll: true }), 30); return; }
    if (t.closest("[data-zm-open]")) { zetLade(t.closest("[data-zm-tel]"), true, true); return; }
    if (t.closest("[data-zm-blad]")) { zetBlad(t.closest("[data-zm-tel]"), true, true); return; }
    if (t.closest("[data-zm-bladdicht]")) { zetBlad(t.closest("[data-zm-tel]"), false, true); return; }
    if (t.closest("[data-zm-dicht]")) { const tel = t.closest("[data-zm-tel]"); if (tel.dataset.blad === "true") zetBlad(tel, false, true); else zetLade(tel, false, true); return; }
    const plus = t.closest("[data-zm-plus]");
    if (plus) {
      const el = document.getElementById(plus.dataset.zmPlus); if (!el) return;
      const n = (parseInt(el.textContent.replace(/[^0-9]/g, ""), 10) || 0) + 1;
      el.textContent = String(n); el.dataset.imTel = String(n);
      const item = el.closest(".nw-zijmenu-item");
      el.classList.remove("im-x-zijmenu-tik"); item.classList.remove("im-x-zijmenu-nieuw"); void el.offsetWidth;
      el.classList.add("im-x-zijmenu-tik"); item.classList.add("im-x-zijmenu-nieuw");
      const naam = item.querySelector(".nw-zijmenu-label").textContent;
      const tt = item.querySelector("[data-zm-teltekst]"); if (tt) tt.textContent = ", " + n + " nieuw";
      const live = plus.closest(".im-state").querySelector("[data-zm-live]");
      if (live) live.textContent = "Nieuwe scan ontvangen. " + naam + ": " + n + " nieuw.";
    }
  });
  document.addEventListener("keydown", (e) => {
    const t = e.target; if (!t.closest) return;
    const tel = t.closest("[data-zm-tel]");
    if (!tel) return;
    const blad = tel.dataset.blad === "true", open = tel.dataset.open === "true";
    if (e.key === "Escape" && (blad || open)) { e.preventDefault(); if (blad) zetBlad(tel, false, true); else zetLade(tel, false, true); return; }
    if (e.key !== "Tab" || !(blad || open) || tel.dataset.val !== "true") return;
    const vak = tel.querySelector(blad ? ".im-x-zijmenu-blad" : "[data-zm-lade]");
    const f = [...vak.querySelectorAll("a[href], button:not([disabled]), input")].filter((x) => x.offsetParent && !x.closest("[hidden]"));
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus({ preventScroll: true }); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus({ preventScroll: true }); }
  });
  // Opnieuw afspelen: de lade en het blad gaan dicht en weer open; de markering glijdt opnieuw.
  document.addEventListener("im-herspeel", (e) => {
    const fig = e.target;
    fig.querySelectorAll(".im-x-zijmenu-lade[data-zm-tel]").forEach((tel) => { zetLade(tel, false); setTimeout(() => zetLade(tel, true), 420); });
    fig.querySelectorAll(".im-x-zijmenu-onderkader[data-zm-tel]").forEach((tel) => { zetBlad(tel, true); setTimeout(() => zetBlad(tel, false), 1600); });
    fig.querySelectorAll(".im-x-zijmenu-glij, .im-x-zijmenu-draad").forEach((nav) => {
      const p = nav.querySelector(".im-x-zijmenu-pil"); if (p) { p.style.setProperty("--y", "0px"); }
      nav.querySelectorAll(".nw-zijmenu-lijst").forEach((ul) => ul.style.setProperty("--s", "0"));
      setTimeout(() => plaats(nav), 120);
    });
  });
})();`;

const ladeKop = (pre) => `<span class="im-x-zijmenu-adm"><span aria-hidden="true">K</span><span><b>Bakkerij De Korenschoof</b><small>Werkomgeving Jansen Advies</small></span></span>`;

const BLAD = (pre) =>
  `<div class="im-x-zijmenu-blad" id="${pre}-blad" role="dialog" aria-labelledby="${pre}-bladtitel"><span class="im-x-zijmenu-greep" aria-hidden="true"></span><div class="im-x-zijmenu-bladkop"><b id="${pre}-bladtitel">Meer</b><button type="button" class="nw-zijmenu-sluit" data-zm-bladdicht aria-label="Sluiten">${ic("kruis")}</button></div><nav aria-label="Meer schermen" data-zm-nav><ul class="im-x-zijmenu-tegels" lang="nl">${[["openstaand-debiteuren", "Open&shy;staand debi&shy;teuren", "mensen"], ["btw-stand", "Btw-stand en dead&shy;line", "doc"], ["proefbalans", "Proef&shy;balans", "grafiek"], ["verkoopfacturen", "Verkoop&shy;facturen", "bon"], ["instellingen", "Instel&shy;lingen", "tandwiel"], ["wat-wordt-verstuurd", "Wat wordt ver&shy;stuurd", "schild"]].map(([id, l, i], n) => `<li style="--i:${n}"><a href="#/${id}" data-zm-item>${ic(i)}<span class="nw-zijmenu-label">${l}</span></a></li>`).join("")}</ul></nav></div>`;

export const sectie = {
  titel: "Zijmenu",
  doel: "De linker hoofdnavigatie van elk scherm: groepen die open en dicht klappen, het actieve scherm met `aria-current=page`, tellers voor werk dat wacht, zoeken in het menu en inklappen tot een rail. Op een telefoon wordt het een lade over de inhoud of (mobiele app) een onderbalk met hoogstens vijf items. Nog geen component in packages/ui; nu drie losse implementaties in drie schillen: apps/web/src/app/frame/Hoofdnavigatie.tsx (456 regels, met ZijbalkLink.tsx, ZijbalkPaneel.tsx en app/Zijbalk.tsx), de eigen `nav` in apps/web/src/gemeenschap/ChatShell.tsx en de `nav` met `data-vorm=\"balk\"` of `\"rail\"` in apps/mobiel/src/App.tsx. De tellers zijn een voorstel: het huidige menu heeft ze niet. Veelgebruikt en Menu aanpassen uit Hoofdnavigatie.tsx vallen bewust buiten deze schets en blijven in het component.",
  props: [
    ["secties", "{ id; titel?; items: { id; label; icoon; href | onKies; teller?; tellerTekst?; aandacht?; uitgeschakeld? }[] }[]", "De groepen en schermen. Een groep zonder titel staat bovenaan zonder caption; `tellerTekst` (bijv. 12 nieuw) komt in de toegankelijke naam."],
    ["actief", "string", "Id van het huidige scherm; dat item krijgt `aria-current=page`. Een snelkoppeling naar hetzelfde scherm krijgt het niet."],
    ["dichteGroepen / onWisselGroep", "string[] / (id) => void", "Welke captions dicht staan (per gebruiker bewaard); de caption is een knop met `aria-expanded` en `aria-controls`."],
    ["ingeklapt / onWisselIngeklapt", "boolean / () => void", "Rail met alleen pictogrammen; het label blijft de toegankelijke naam en wordt de tooltip. De wissel meldt de stand via `role=status`."],
    ["vorm", "'zijbalk' | 'rail' | 'lade' | 'onderbalk'", "Standaard volgt de vorm de breedte: onder 600 px lade (web) of onderbalk (mobiele app), 600–1023 px rail, vanaf 1024 px zijbalk."],
    ["open / onSluit", "boolean / () => void", "Alleen voor de lade: `role=dialog` met `aria-modal`, focusval, Esc sluit en de focus keert terug naar de menuknop; de rest van het scherm is `inert`."],
    ["zoek", "{ label; onGeenResultaat } | false", "Zoekveld boven het menu; bij geen resultaat een knop naar het commandopalet (Ctrl K)."],
    ["label", "string", "Toegankelijke naam van de `nav` (standaard Hoofdmenu)."],
    ["kop / voet", "ReactNode", "Slots voor de administratiekeuze in de lade en voor Menu aanpassen en inklappen onderaan."],
  ],
  staten: [
    staat("Uitgeklapt met actief scherm (desktop)", app("nw-zijmenu-a", { dicht: ["salaris"] }, "nw-zijmenu-vol"), "Klik op een caption, een scherm of <b>Menu inklappen</b>: de demo werkt. Het actieve scherm heeft een vlak, een streep links en <code>aria-current=page</code>; tellers staan in de toegankelijke naam (<i>Binnenkomende scans, 12 nieuw</i>)."),
    staat("Ingeklapt tot rail", app("nw-zijmenu-b", { rail: true, actief: "mutaties", titel: "Bankmutaties" }), "Alleen pictogrammen, 64 px breed. Het label is de toegankelijke naam en de tooltip; de teller wordt een klein label op het pictogram. Het vergrootglas klapt het menu uit en zet de focus in het zoekveld."),
    staat("Telefoon: lade open", lade("nw-zijmenu-c", { zoek: false, dicht: ["rapportage", "salaris"] }), "Onder 600 px schuift het menu als lade over de inhoud: <code>role=dialog</code>, focusval, Esc of de achtergrond sluit, en de focus keert terug naar de menuknop. Kies een scherm: de lade sluit."),
    staat("Telefoon: onderbalk (mobiele app)", onderbalk("nw-zijmenu-d"), "Zoals de metgezel-app nu is (<code>TABS</code> in apps/mobiel/src/App.tsx): <b>Overzicht</b>, <b>Scannen</b>, <b>Code</b> (de 2FA-code, gevuld in het midden), <b>Hub</b> en <b>Meer</b>. De teller op Scannen noemt de scans die nog wachten. Het actieve item heeft een pil achter het pictogram en <code>aria-current=page</code>; de app boekt niets."),
    staat("Zoeken zonder resultaat", app("nw-zijmenu-e", { zoekwaarde: "loonstrook", uit: [], titel: "Facturen" }, "nw-zijmenu-vol"), "De telling wordt voorgelezen (<code>aria-live</code>); bij nul treffers verwijst de knop naar het commandopalet, dat ook verborgen schermen vindt. Esc wist het veld."),
    staat("Geen recht en tellers met aandacht", app("nw-zijmenu-f", { zoek: false, voet: false, dicht: ["verkoop", "inkoop", "bank", "rapportage"], uit: ["loon", "aangifte"], actief: "btw", titel: "Btw-aangifte" }, "nw-zijmenu-vol nw-zijmenu-hoog") + `<p class="nw-zijmenu-hint">${ic("slot")}<span>Salaris vraagt de rol Salarisadministratie. Vraag de eigenaar van de werkomgeving om toegang.</span></p>`, "Een scherm zonder recht blijft zichtbaar met een slotje, is niet focusbaar en noemt de reden. Een teller met aandacht (vervallen, open tijdvak) heeft een eigen kleur én tekst."),
  ],
  verbeterpunten: [
    "Eén component vervangt drie menu's (webclient, Hub en mobiele app) met elk een eigen actieve stijl, eigen inklaplogica en eigen telefoonvorm.",
    "`aria-current`, `aria-expanded` op de captions, de focusval van de lade, Esc en de terugkeer van de focus zitten standaard in het component in plaats van per schil.",
    "De vorm volgt de breedte (lade of onderbalk, rail, zijbalk) met één set `secties`, zodat een nieuw scherm op één plek in alle vormen verschijnt.",
  ],
};

export const varianten = [
  variant("Glijdende markering", app("im-x-zijmenu-1", { klasse: "im-x-zijmenu-glij", extra: '<span class="im-x-zijmenu-pil" aria-hidden="true"></span>', dicht: ["salaris", "rapportage"] }, "nw-zijmenu-vol"), "Eén zacht vlak glijdt naar het gekozen scherm in plaats van te verspringen; klapt de groep van het actieve scherm dicht, dan verdwijnt het vlak. Kies een scherm met muis, tik of Enter."),
  variant("Rail met zwevende uitklap", `<div class="nw-zijmenu-app im-x-zijmenu-zweef nw-zijmenu-vol" data-zm-app><span class="im-x-zijmenu-vlak" aria-hidden="true"></span>${nav("im-x-zijmenu-2", { zoek: false, voet: false, dicht: ["salaris", "rapportage"], extra: "", klasse: "" }).replace("</nav>", `<button type="button" class="im-x-zijmenu-pin" data-im-wissel aria-pressed="false">${ic("speld")}<span>Menu vastzetten</span></button></nav>`)}${inhoud()}</div>`, "De rail houdt de inhoud breed; bij aanwijzen of toetsenbordfocus zweeft het volle menu over de pagina zonder dat de inhoud verschuift. <b>Menu vastzetten</b> houdt het open (<code>aria-pressed</code>)."),
  variant("Levende tellers", app("im-x-zijmenu-3", { tellen: true, zoek: false, dicht: ["salaris", "rapportage"], na: '<p class="nw-zijmenu-sr" aria-live="polite" data-zm-live></p>' }, "im-x-zijmenu-live nw-zijmenu-vol") + `<div class="im-x-zijmenu-rij"><button type="button" class="btn btn-secondary" data-zm-plus="im-x-zijmenu-3-t-scan">Nieuwe scan ontvangen (demo)</button></div>`, "Tellers tellen op wanneer het menu in beeld komt; een nieuwe scan rolt de teller omhoog en veegt een zachte glans over het item, en de schermlezer hoort het via <code>aria-live</code>. <i>Te beoordelen</i> zijn AI-voorstellen: de AI boekt niets zelf."),
  variant("Telefoon: lade met diepte", lade("im-x-zijmenu-4", { zoek: true, dicht: ["rapportage", "salaris"], ladekop: ladeKop() }, "im-x-zijmenu-lade"), "De lade komt met afgeronde rand en zachte schaduw; de pagina wijkt iets terug en de items komen trapsgewijs binnen. Menuknop, Esc, achtergrond en sluitknop werken; de focus blijft in de lade."),
  variant("Telefoon: onderbalk met glijder", onderbalk("im-x-zijmenu-5", "scannen", "im-x-zijmenu-onderkader", BLAD("im-x-zijmenu-5")), "De pil achter het pictogram glijdt naar het gekozen item. Dezelfde vijf items als de metgezel-app. <b>Meer</b> opent een blad van onderen met schermen uit het Meer-scherm van de app als tegels (alleen lezen, MOB-5); Esc, de sluitknop of de achtergrond sluit het."),
  variant("Trapsgewijs openklappen", app("im-x-zijmenu-6", { klasse: "im-x-zijmenu-trap", samen: true, zoek: false, dicht: ["inkoop", "bank", "rapportage", "salaris"] }, "nw-zijmenu-vol"), "Een dichte caption toont hoeveel schermen erachter zitten; bij openen komen de items één voor één binnen en draait het pijltje. Alleen transform en opacity bewegen."),
  variant("Leidraad naar het actieve scherm", app("im-x-zijmenu-7", { klasse: "im-x-zijmenu-draad", zoek: false, actief: "debiteuren", titel: "Debiteuren", dicht: ["salaris"] }, "nw-zijmenu-vol"), "Een dunne lijn groeit van de caption tot het actieve scherm en eindigt in een stip; groepen zonder het actieve scherm staan iets terug. Laat zien waar u bent, ook als het menu lang is."),
  variant("Zoeken met markering", app("im-x-zijmenu-8", { klasse: "im-x-zijmenu-zoekt", zoekwaarde: "ban", dicht: ["salaris"] }, "nw-zijmenu-vol"), "Het menu filtert terwijl u typt; de gevonden letters worden onderstreept gemarkeerd en de telling wordt voorgelezen. Typ bijv. <i>aangifte</i> of <i>loonstrook</i> (geen treffer: verwijzing naar het commandopalet)."),
];
