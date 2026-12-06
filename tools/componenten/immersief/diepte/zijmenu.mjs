// Zijmenu: twee varianten met diepte (verzoek operator 25-11-2026). Hoogteniveaus met een tweelaagse schaduw van boven
// (#0f2a5c op lage dekking; de themalaag maakt er --immersie-schaduw van), tonale hoogte (in een donker thema is een
// hoger vlak lichter en krijgt het een fijne lichte bovenrand), een verzonken zoekveld en optillen of indrukken bij
// interactie. Alleen transform en opacity bewegen; de hogere schaduw staat vooraf op ::after.
// De bestaande varianten hebben al een lade die de pagina laat terugwijken (Telefoon: lade met diepte) en een rail die
// als geheel openzweeft (Rail met zwevende uitklap); deze twee zijn daarom anders: een zwevende zijbalk met een
// opgetild actief scherm, en een rail met een zwevend paneel per groep.
// Variant 1 gebruikt de opmaak en de data-zm-haken van de kandidaat (nieuw/zijmenu.mjs), zodat groepen, kiezen,
// zoeken en inklappen hetzelfde werken. Variant 2 heeft eigen gedrag (disclosure: aria-expanded, Esc, focus terug).
import { diepte } from "../runtime.mjs";

const PAD = {
  huis: "M3 11l9-8 9 8M5 9v12h5v-6h4v6h5V9",
  bon: "M6 2h12v20l-3-2-3 2-3-2-3 2zM9 7h6M9 11h6M9 15h4",
  doc: "M6 2h8l5 5v15H6zM14 2v5h5",
  mensen: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-7 7-7s7 3 7 7M16 3.5a4 4 0 0 1 0 7.5M22 21c0-3-2-5.5-4.5-6.5",
  inbox: "M3 13h5l2 3h4l2-3h5M5 4h14l2 9v7H3v-7z",
  bank: "M3 10l9-6 9 6M5 10v8M10 10v8M14 10v8M19 10v8M3 21h18",
  grafiek: "M3 17l6-6 4 4 8-8M15 7h6v6",
  loon: "M3 6h18v12H3zM7 10h4M7 14h6M15 10h2",
  zoek: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5",
  pijl: "M6 9l6 6 6-6",
  links: "M15 6l-6 6 6 6M20 4v16",
  vonk: "M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z",
  winkel: "M4 7h16l-1 13H5zM8 7a4 4 0 0 1 8 0",
  wet: "M12 3v18M5 7h14M7 7l-3 7h6zM17 7l-3 7h6z",
};
const ic = (n, k = "") => `<svg class="nw-zijmenu-i${k}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${PAD[n]}"/></svg>`;

// [id, label, icoon, teller, toegankelijke tekst van de teller, aandacht?]; gelijk aan de toestanden van de kandidaat.
const GROEPEN = [
  { id: "start", items: [["overzicht", "Overzicht", "huis"]] },
  { id: "verkoop", titel: "Verkoop", icoon: "winkel", items: [["facturen", "Facturen", "bon"], ["offertes", "Offertes", "doc"], ["debiteuren", "Debiteuren", "mensen", "3", "3 vervallen", true]] },
  { id: "inkoop", titel: "Inkoop", icoon: "inbox", items: [["scan", "Binnenkomende scans", "inbox", "12", "12 nieuw"], ["voorstel", "Te beoordelen", "vonk", "4", "4 voorstellen"]] },
  { id: "bank", titel: "Bank", icoon: "bank", items: [["mutaties", "Bankmutaties", "bank", "7", "7 open"], ["afschriften", "Afschriften", "doc"]] },
  { id: "belasting", titel: "Belasting", icoon: "wet", items: [["btw", "Btw-aangifte", "doc", "Q3", "derde kwartaal open", true]] },
  { id: "rapportage", titel: "Rapportage", icoon: "grafiek", items: [["balans", "Balans", "grafiek"], ["wv", "Winst en verlies", "grafiek"]] },
  { id: "salaris", titel: "Salaris", icoon: "loon", items: [["loon", "Verloning", "loon"], ["aangifte", "Loonaangifte", "doc"]] },
];
// Samenvatting per groep voor de rail (som van de tellers in de groep, of het teken met aandacht).
const RAILTELLER = { verkoop: ["3", "3 vervallen", true], inkoop: ["16", "16 wachten"], bank: ["7", "7 open"], belasting: ["Q3", "derde kwartaal open", true] };

const teller = ([, , , tel, telTekst, aandacht]) =>
  tel ? `<span class="nw-zijmenu-tel${aandacht ? " nw-zijmenu-let" : ""}" aria-hidden="true">${tel}</span><span class="nw-zijmenu-sr">, ${telTekst}</span>` : "";

const inhoud = (titel, attr) =>
  `<div class="nw-zijmenu-inhoud im-d-zijmenu-vel" aria-hidden="true"><b ${attr}>${titel}</b><i></i><i></i><i class="nw-zijmenu-kort"></i><span class="nw-zijmenu-kaarten"><i></i><i></i><i></i></span></div>`;

/* ---------- variant 1: zwevende zijbalk met opgetild actief scherm ---------- */
const zweef = (() => {
  const pre = "im-d-zijmenu-a";
  const dicht = ["rapportage", "salaris"];
  const actief = "facturen";
  const item = (i) =>
    `<li><a href="#/${i[0]}" class="nw-zijmenu-item" data-zm-item${i[0] === actief ? ' aria-current="page"' : ""}>${ic(i[2])}<span class="nw-zijmenu-label">${i[1]}</span>${teller(i)}</a></li>`;
  const groepen = GROEPEN.map((g) => {
    const lijst = g.items.map(item).join("");
    if (!g.titel) return `<div class="nw-zijmenu-sectie"><ul class="nw-zijmenu-lijst">${lijst}</ul></div>`;
    const open = !dicht.includes(g.id);
    return `<div class="nw-zijmenu-sectie"><button type="button" class="nw-zijmenu-groep" id="${pre}-g-${g.id}" aria-expanded="${open}" aria-controls="${pre}-l-${g.id}" data-zm-groep><span>${g.titel}</span>${ic("pijl", " nw-zijmenu-pijl")}</button><ul class="nw-zijmenu-lijst" id="${pre}-l-${g.id}" aria-labelledby="${pre}-g-${g.id}"${open ? "" : " hidden"}>${lijst}</ul></div>`;
  }).join("");
  const zoek = `<div class="nw-zijmenu-zoek" role="search"><button type="button" class="nw-zijmenu-zoekknop" data-zm-zoekknop aria-label="Zoeken in het menu" title="Zoeken in het menu">${ic("zoek")}</button><span class="nw-zijmenu-zoekveld"><label class="nw-zijmenu-sr" for="${pre}-z">Zoeken in het menu</label>${ic("zoek")}<input class="input" id="${pre}-z" type="search" placeholder="Zoek scherm" autocomplete="off" data-zm-zoek></span></div><p class="nw-zijmenu-telling" aria-live="polite" data-zm-telling></p><div class="nw-zijmenu-leeg" data-zm-leeg hidden><p>Geen scherm gevonden voor &lsquo;<b data-zm-q></b>&rsquo;.</p><button type="button" class="btn btn-text" data-zm-palet>Zoeken in alle onderdelen <kbd>Ctrl K</kbd></button></div>`;
  const voet = `<div class="nw-zijmenu-voet"><button type="button" class="nw-zijmenu-inklap" data-zm-inklap aria-expanded="true" aria-controls="${pre}-nav">${ic("links", " nw-zijmenu-inklapi")}<span class="nw-zijmenu-label">Menu inklappen</span></button><p class="nw-zijmenu-sr" role="status" data-zm-status></p></div>`;
  return `<div class="nw-zijmenu-app nw-zijmenu-vol im-d-zijmenu-zweef" data-zm-app data-ingeklapt="false"><nav class="nw-zijmenu-nav im-d-zijmenu-paneel" id="${pre}-nav" aria-label="Hoofdmenu" data-zm-nav>${zoek}<div class="nw-zijmenu-groepen">${groepen}</div>${voet}</nav>${inhoud("Facturen", "data-zm-titel")}</div>`;
})();

/* ---------- variant 2: rail met een zwevend paneel per groep ---------- */
const railVorm = (() => {
  const pre = "im-d-zijmenu-b";
  const open = "inkoop";
  const actief = "scan";
  const HOOGTE = 400, KNOP = 50, BOVEN = 8;
  const link = (i) =>
    `<li><a href="#/${i[0]}" class="im-d-zijmenu-link" data-im-d-zijmenu-link${i[0] === actief ? ' aria-current="page"' : ""}>${ic(i[2])}<span class="im-d-zijmenu-naam">${i[1]}</span>${teller(i)}</a></li>`;
  const rij = GROEPEN.map((g, n) => {
    const y = BOVEN + n * KNOP;
    if (!g.titel) {
      const [id, label, icoon] = g.items[0];
      return `<li class="im-d-zijmenu-rli"><a href="#/${id}" class="im-d-zijmenu-rknop" data-im-d-zijmenu-link${id === actief ? ' aria-current="page"' : ""}><span class="im-d-zijmenu-pil">${ic(icoon)}</span><span class="im-d-zijmenu-naam">${label}</span></a></li>`;
    }
    const hier = g.items.some((i) => i[0] === actief);
    const t = RAILTELLER[g.id];
    const tel = t ? `<span class="nw-zijmenu-tel im-d-zijmenu-rtel${t[2] ? " nw-zijmenu-let" : ""}" aria-hidden="true">${t[0]}</span><span class="nw-zijmenu-sr">, ${t[1]}</span>` : "";
    // Het paneel staat bij zijn knop en schaalt vanuit die knop open (transform-origin op het midden van de knop).
    const h = 46 + g.items.length * 46;
    const top = Math.max(BOVEN, Math.min(y - 4, HOOGTE - 10 - h));
    const isOpen = g.id === open;
    return `<li class="im-d-zijmenu-rli"><button type="button" class="im-d-zijmenu-rknop${hier ? " im-d-zijmenu-huidig" : ""}" id="${pre}-k-${g.id}" aria-expanded="${isOpen}" aria-controls="${pre}-p-${g.id}" data-im-d-zijmenu-groep><span class="im-d-zijmenu-pil">${ic(g.icoon)}</span><span class="im-d-zijmenu-naam">${g.titel}</span>${tel}<span class="nw-zijmenu-sr" data-im-d-zijmenu-hier>${hier ? ", huidig onderdeel" : ""}</span></button><div class="im-d-zijmenu-uit${isOpen ? " im-d-zijmenu-open" : ""}" id="${pre}-p-${g.id}" role="group" aria-labelledby="${pre}-k-${g.id}" style="--top:${top}px;--oy:${y + KNOP / 2 - top}px"><p class="im-d-zijmenu-uitkop" aria-hidden="true">${g.titel}</p><ul>${g.items.map(link).join("")}</ul></div></li>`;
  }).join("");
  return `<div class="im-d-zijmenu-rail nw-zijmenu-vol"><nav class="im-d-zijmenu-railnav" aria-label="Hoofdmenu"><ul>${rij}</ul></nav><div class="im-d-zijmenu-sluier im-d-zijmenu-aan" aria-hidden="true"></div>${inhoud("Binnenkomende scans", "data-im-d-zijmenu-titel")}</div>`;
})();

export const css = `
.im-d-zijmenu-zweef, .im-d-zijmenu-rail {
  --im-d-zijmenu-grond: light-dark(var(--surface-low), var(--surface-lowest));
  --im-d-zijmenu-vlak1: light-dark(var(--surface-lowest), var(--surface-low));
  --im-d-zijmenu-vlak3: light-dark(var(--surface-lowest), var(--surface-high));
  --im-d-zijmenu-tegel: light-dark(var(--surface-lowest), color-mix(in srgb, var(--surface-high) 86%, var(--on-surface)));
  --im-d-zijmenu-rand: light-dark(transparent, color-mix(in srgb, var(--on-surface) 12%, transparent));
}
/* Niveau 1: het vel met de pagina op de ondergrond (beide varianten). */
.im-d-zijmenu-vel.nw-zijmenu-inhoud { min-width: 0; box-sizing: border-box; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--im-d-zijmenu-vlak1); box-shadow: inset 0 1px 0 var(--im-d-zijmenu-rand), 0 1px 2px #0f2a5c12, 0 1px 3px #0f2a5c1a; }
.im-d-zijmenu-vel .nw-zijmenu-kaarten i { background: var(--im-d-zijmenu-vlak3); box-shadow: 0 1px 2px #0f2a5c10, 0 1px 3px #0f2a5c14; }

/* ---------- 1 zwevende zijbalk ---------- */
.nw-zijmenu-app.im-d-zijmenu-zweef { box-sizing: border-box; gap: 8px; padding: 10px; background: var(--im-d-zijmenu-grond); }
/* Niveau 3: de zijbalk zweeft als paneel boven de ondergrond, met een fijne lichte bovenrand in donker. */
.im-d-zijmenu-zweef .nw-zijmenu-nav.im-d-zijmenu-paneel { z-index: 1; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--im-d-zijmenu-vlak3); box-shadow: inset 0 1px 0 var(--im-d-zijmenu-rand), 0 4px 8px #0f2a5c14, 0 12px 28px #0f2a5c1f; animation: im-d-zijmenu-land .6s cubic-bezier(.2,.8,.2,1) backwards; }
.im-d-zijmenu-zweef .nw-zijmenu-voet { background: transparent; }
@keyframes im-d-zijmenu-land { from { transform: translateY(8px) scale(.985); } to { transform: none; } }
/* Verzonken zoekveld: een kuil met een fijne binnenschaduw bovenaan. */
.im-d-zijmenu-zweef .nw-zijmenu-zoekveld .input { background: light-dark(var(--surface-low), var(--surface-lowest)); box-shadow: inset 0 1px 2px #0f2a5c1f; }
/* Optillen bij aanwijzen of focus, indrukken bij klikken; de hogere schaduw staat vooraf op ::after. */
.im-d-zijmenu-zweef .nw-zijmenu-item { transition: transform .25s cubic-bezier(.2,.8,.2,1); }
.im-d-zijmenu-zweef .nw-zijmenu-item::after { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: 0 2px 4px #0f2a5c14, 0 4px 12px #0f2a5c1f; opacity: 0; transition: opacity .25s ease; pointer-events: none; }
.im-d-zijmenu-zweef .nw-zijmenu-item:not([aria-disabled]):is(:hover, :focus-visible) { transform: translateY(-1px); background: var(--im-d-zijmenu-tegel); color: var(--on-surface); }
.im-d-zijmenu-zweef .nw-zijmenu-item:not([aria-disabled]):is(:hover, :focus-visible)::after { opacity: 1; }
.im-d-zijmenu-zweef .nw-zijmenu-item:not([aria-disabled]):active { transform: translateY(0) scale(.98); }
.im-d-zijmenu-zweef .nw-zijmenu-item:not([aria-disabled]):active::after { opacity: 0; }
/* Het actieve scherm is een opgetilde tegel: lichter vlak, rand, schaduw van niveau 1, plus streep, kleur en vet. */
.im-d-zijmenu-zweef .nw-zijmenu-item[aria-current="page"] { background: var(--im-d-zijmenu-tegel); color: var(--primary); box-shadow: inset 3px 0 0 var(--primary), inset 0 0 0 1px var(--outline-variant), 0 1px 2px #0f2a5c14, 0 1px 3px #0f2a5c1f; animation: im-d-zijmenu-rijs .45s cubic-bezier(.2,.8,.2,1) backwards; }
.im-d-zijmenu-zweef .nw-zijmenu-item[aria-current="page"]:hover { color: var(--primary); }
@keyframes im-d-zijmenu-rijs { from { transform: translateY(2px) scale(.97); } to { transform: none; } }
@container (max-width: 300px) { .nw-zijmenu-app.im-d-zijmenu-zweef { gap: 6px; padding: 6px; } .nw-zijmenu-app.im-d-zijmenu-zweef:not([data-ingeklapt="true"]) .nw-zijmenu-nav.im-d-zijmenu-paneel { width: calc(100% - 36px); } }

/* ---------- 2 rail met zwevend groepspaneel ---------- */
.im-d-zijmenu-rail { container-type: size; position: relative; display: flex; gap: 10px; width: 100%; height: 400px; box-sizing: border-box; border: 1px solid var(--outline-variant); border-radius: 10px; overflow: hidden; isolation: isolate; background: var(--im-d-zijmenu-grond); text-align: left; }
.im-d-zijmenu-rail > .im-d-zijmenu-vel { margin: 10px 10px 10px 0; }
/* Niveau 2: de rail ligt boven het vel en werpt een zachte schaduw naar rechts. */
.im-d-zijmenu-railnav { position: relative; z-index: 3; flex: none; width: 76px; box-sizing: border-box; padding: 8px 6px; border-right: 1px solid var(--outline-variant); background: var(--im-d-zijmenu-vlak3); box-shadow: inset 0 1px 0 var(--im-d-zijmenu-rand), 0 2px 4px #0f2a5c0f, 0 4px 12px #0f2a5c14; }
.im-d-zijmenu-railnav ul { list-style: none; margin: 0; padding: 0; }
.im-d-zijmenu-railnav > ul { display: grid; gap: 0; }
.im-d-zijmenu-rknop { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; width: 100%; min-height: 50px; padding: 3px 0; border: 0; border-radius: 10px; background: transparent; color: var(--on-surface-variant); font: inherit; font-size: .66rem; font-weight: 600; text-decoration: none; cursor: pointer; transition: transform .2s cubic-bezier(.2,.8,.2,1); }
.im-d-zijmenu-rknop .im-d-zijmenu-naam { max-width: 100%; white-space: nowrap; }
.im-d-zijmenu-pil { display: grid; place-items: center; width: 46px; height: 28px; border-radius: 999px; transition: background-color .2s ease; }
.im-d-zijmenu-rknop:hover .im-d-zijmenu-pil { background: var(--surface-low); }
.im-d-zijmenu-rknop:active { transform: scale(.95); }
.im-d-zijmenu-rknop:focus-visible, .im-d-zijmenu-link:focus-visible { outline: 2px solid var(--secondary); outline-offset: -2px; }
/* Open groep: de pil is ingedrukt (verzonken met binnenschaduw), plus kleur, vet en aria-expanded. */
.im-d-zijmenu-rknop[aria-expanded="true"] { color: var(--primary); font-weight: 700; }
.im-d-zijmenu-rknop[aria-expanded="true"] .im-d-zijmenu-pil { background: var(--surface-container); box-shadow: inset 0 1px 2px #0f2a5c26; }
/* Het onderdeel met het huidige scherm: een streep links en een tekst voor de schermlezer. */
.im-d-zijmenu-rknop.im-d-zijmenu-huidig::before, .im-d-zijmenu-rknop[aria-current="page"]::before { content: ""; position: absolute; left: -6px; top: 10px; bottom: 18px; width: 3px; border-radius: 0 3px 3px 0; background: var(--primary); }
.im-d-zijmenu-rknop[aria-current="page"] { color: var(--primary); }
.im-d-zijmenu-rknop[aria-current="page"] .im-d-zijmenu-pil { background: var(--surface-container); }
.im-d-zijmenu-rtel { position: absolute; top: 0; left: calc(50% + 8px); margin: 0; min-width: 18px; padding: 0 4px; font-size: .6rem; line-height: 16px; }
/* Sluier over de pagina (niet over de rail): de laag eronder wijkt terug. */
.im-d-zijmenu-sluier { position: absolute; inset: 0 0 0 76px; z-index: 1; background: color-mix(in srgb, var(--color-overlay) 14%, transparent); opacity: 0; visibility: hidden; transition: opacity .35s ease, visibility 0s .35s; }
.im-d-zijmenu-sluier.im-d-zijmenu-aan { opacity: 1; visibility: visible; transition: opacity .35s ease, visibility 0s; }
/* Niveau 3: het paneel zweeft naast de rail en schaalt vanuit zijn knop open. */
.im-d-zijmenu-uit { position: absolute; z-index: 4; left: calc(100% + 6px); top: var(--top, 8px); width: min(224px, calc(100cqw - 92px)); max-height: calc(100cqh - var(--top, 8px) - 10px); overflow-y: auto; overscroll-behavior: contain; box-sizing: border-box; padding: 6px; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--im-d-zijmenu-vlak3); box-shadow: inset 0 1px 0 var(--im-d-zijmenu-rand), 0 4px 8px #0f2a5c14, 0 12px 28px #0f2a5c1f; transform-origin: 0 var(--oy, 24px); transform: translateX(-10px) scale(.94); opacity: 0; visibility: hidden; transition: transform .4s cubic-bezier(.2,.8,.2,1), opacity .25s ease, visibility 0s .4s; }
.im-d-zijmenu-uit.im-d-zijmenu-open { transform: none; opacity: 1; visibility: visible; transition: transform .4s cubic-bezier(.2,.8,.2,1), opacity .25s ease, visibility 0s; }
.im-d-zijmenu-uitkop { margin: 4px 10px 4px; color: var(--on-surface-variant); font-size: .7rem; font-weight: 700; letter-spacing: .07em; text-transform: uppercase; }
.im-d-zijmenu-uit ul { display: grid; gap: 2px; }
.im-d-zijmenu-link { position: relative; display: flex; align-items: center; gap: 10px; min-height: 44px; padding: 0 10px; border-radius: 8px; color: var(--on-surface-variant); font-size: .86rem; text-decoration: none; cursor: pointer; transition: transform .25s cubic-bezier(.2,.8,.2,1); }
.im-d-zijmenu-link .im-d-zijmenu-naam { min-width: 0; padding: 4px 0; line-height: 1.2; hyphens: auto; }
.im-d-zijmenu-link::after { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: 0 2px 4px #0f2a5c14, 0 4px 12px #0f2a5c1f; opacity: 0; transition: opacity .25s ease; pointer-events: none; }
.im-d-zijmenu-link:is(:hover, :focus-visible) { transform: translateY(-1px); background: var(--im-d-zijmenu-tegel); color: var(--on-surface); }
.im-d-zijmenu-link:is(:hover, :focus-visible)::after { opacity: 1; }
.im-d-zijmenu-link:active { transform: scale(.98); }
.im-d-zijmenu-link:active::after { opacity: 0; }
.im-d-zijmenu-link[aria-current="page"] { background: var(--surface-container); color: var(--primary); font-weight: 600; box-shadow: inset 3px 0 0 var(--primary); }
.im-d-zijmenu-link[aria-current="page"] .nw-zijmenu-tel { background: var(--primary); color: #fff; }
/* Smal (telefoonbreedte): een smallere rail en een breder paneel zonder pictogrammen, zodat geen woord afbreekt. */
@container (max-width: 300px) {
  .im-d-zijmenu-railnav { width: 66px; padding: 8px 4px; }
  .im-d-zijmenu-rknop { font-size: .6rem; }
  .im-d-zijmenu-rknop.im-d-zijmenu-huidig::before, .im-d-zijmenu-rknop[aria-current="page"]::before { left: -4px; }
  .im-d-zijmenu-sluier { left: 66px; }
  .im-d-zijmenu-uit { left: calc(100% + 4px); width: calc(100cqw - 76px); }
  .im-d-zijmenu-link { gap: 8px; padding: 0 8px; }
  .im-d-zijmenu-link > svg { display: none; }
}
`;

export const js = `(() => {
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll(".im-d-zijmenu-rail").forEach((raam) => {
    const sluier = raam.querySelector(".im-d-zijmenu-sluier");
    const titel = raam.querySelector("[data-im-d-zijmenu-titel]");
    const geopend = () => raam.querySelector("[data-im-d-zijmenu-groep][aria-expanded='true']");
    let laatste = geopend();
    let timer = 0;
    const zet = (knop, open) => {
      knop.setAttribute("aria-expanded", String(open));
      const p = raam.querySelector("#" + knop.getAttribute("aria-controls"));
      if (p) p.classList.toggle("im-d-zijmenu-open", open);
    };
    const sluit = (focus) => {
      const k = geopend();
      sluier.classList.remove("im-d-zijmenu-aan");
      if (!k) return;
      zet(k, false);
      if (focus) k.focus({ preventScroll: true });
    };
    const toon = (knop) => {
      const k = geopend();
      if (k && k !== knop) zet(k, false);
      zet(knop, true);
      sluier.classList.add("im-d-zijmenu-aan");
      laatste = knop;
    };
    raam.addEventListener("click", (e) => {
      const t = e.target;
      const g = t.closest("[data-im-d-zijmenu-groep]");
      if (g) { clearTimeout(timer); if (g.getAttribute("aria-expanded") === "true") sluit(false); else toon(g); return; }
      const a = t.closest("[data-im-d-zijmenu-link]");
      if (a) {
        e.preventDefault();
        raam.querySelectorAll("[aria-current='page']").forEach((x) => x.removeAttribute("aria-current"));
        a.setAttribute("aria-current", "page");
        raam.querySelectorAll(".im-d-zijmenu-huidig").forEach((x) => x.classList.remove("im-d-zijmenu-huidig"));
        raam.querySelectorAll("[data-im-d-zijmenu-hier]").forEach((x) => { x.textContent = ""; });
        const knop = a.closest(".im-d-zijmenu-rli").querySelector(".im-d-zijmenu-rknop");
        if (knop !== a) {
          knop.classList.add("im-d-zijmenu-huidig");
          const hier = knop.querySelector("[data-im-d-zijmenu-hier]"); if (hier) hier.textContent = ", huidig onderdeel";
        }
        const naam = a.querySelector(".im-d-zijmenu-naam");
        if (titel && naam) titel.textContent = naam.textContent;
        sluit(knop !== a);
        return;
      }
      if (t.closest(".im-d-zijmenu-sluier, .im-d-zijmenu-vel")) sluit(false);
    });
    // Esc sluit het paneel en zet de focus terug op de knop van de groep.
    raam.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && geopend()) { e.preventDefault(); sluit(true); }
    });
    // Verlaat de focus de groep (Tab naar de volgende knop of buiten het menu), dan gaat het paneel dicht.
    raam.addEventListener("focusout", (e) => {
      const k = geopend();
      if (!k || !e.relatedTarget) return;
      if (!k.closest("li").contains(e.relatedTarget)) sluit(false);
    });
    // Opnieuw afspelen: het paneel gaat dicht en schaalt opnieuw open vanuit zijn knop.
    const fig = raam.closest("figure");
    if (fig) fig.addEventListener("im-herspeel", () => {
      clearTimeout(timer);
      const k = geopend() || laatste;
      sluit(false);
      if (k) timer = setTimeout(() => { if (fig.classList.contains("im-actief")) toon(k); }, rustig ? 0 : 420);
    });
  });
})();`;

export const varianten = [
  diepte(
    "Zwevende zijbalk, actief scherm opgetild",
    zweef,
    "De zijbalk zweeft als paneel boven de ondergrond en de pagina ligt er als vel naast; het zoekveld is een verzonken kuil. Het actieve scherm is een opgetilde tegel (met streep, kleur en <code>aria-current=page</code>, dus niet alleen schaduw). Schermen tillen op bij aanwijzen of focus en zakken in bij klikken; kies je een scherm, dan komt die tegel omhoog. Groepen, zoeken en <b>Menu inklappen</b> werken zoals in de toestanden. Voor de desktopvorm vanaf 1024 px.",
  ),
  diepte(
    "Rail met zwevend groepspaneel",
    railVorm,
    "De rail ligt een laag boven de pagina. Een groepsknop opent een paneel dat vanuit die knop naast de rail openschaalt, boven een lichte sluier; de knop van de open groep is ingedrukt (<code>aria-expanded</code>, kleur en vet) en de groep met het huidige scherm heeft een streep. Esc of een klik op de pagina sluit het paneel en de focus gaat terug naar de knop; Tab voorbij de groep sluit het ook. Voor de railvorm van 600 tot 1023 px, waar het volle menu niet past.",
  ),
];
