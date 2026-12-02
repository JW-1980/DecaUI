// Kandidaat-component Menu (dropdown): een knop opent een lijst met acties, met sneltoetsen,
// uitgeschakelde items met reden, een gevaarlijke actie, een submenu en op de telefoon een blad van
// onderen. Ontwerp, geen implementatie in packages/ui (§2.1). Elk menu staat in een afgebakend
// mini-appkader binnen de figuur.
import { variant, staat } from "../runtime.mjs";

const P = "nw-menu";
const V = "im-x-menu";

const PAD = {
  bewaar: "M5 3h11l5 5v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM7 3v5h8M7 21v-7h10v7",
  map: "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
  plus: "M12 5v14M5 12h14",
  printer: "M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z",
  download: "M12 4v11M7 10l5 5l5-5M5 20h14",
  prullenbak: "M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6",
  potlood: "M4 20h4L19 9l-4-4L4 16zM14 6l4 4",
  kopie: "M9 9h11v11H9zM5 15V4h11",
  mail: "M3 5h18v14H3zM3 6l9 7l9-7",
  oog: "M2 12s4-7 10-7s10 7 10 7s-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6a3 3 0 0 0 0-6z",
  pijl: "M9 6l6 6l-6 6",
  terug: "M15 6l-6 6l6 6",
  neer: "M6 9l6 6l6-6",
  punten: "M5 12h.01M12 12h.01M19 12h.01",
  scan: "M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16",
  pagina: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M12 11v6M9 14h6",
  mensen: "M9 11a4 4 0 1 0 0-8a4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M16 3.5a4 4 0 0 1 0 7M22 21a7 7 0 0 0-4-6.3",
  slot: "M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3",
};
const ico = (n, k = "") =>
  `<svg class="${P}-ico${k ? " " + k : ""}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${PAD[n]}"/></svg>`;
const code = (n) => n.replace(/`([^`]+)`/g, "<code>$1</code>");
const st = (t, h, n) => staat(t, h, code(n));
const va = (t, h, n) => variant(t, h, code(n));

/** Eén menu-item. `o`: ico, toets, uit (reden), gevaar, primair, hl, bevestig, letter, sub (html van een submenu), subId, terug. */
const item = (pre, sleutel, label, o = {}) => {
  const id = `${pre}-i-${sleutel}`;
  const klas = [`${P}-item`, o.gevaar ? `${P}-gevaar` : "", o.primair ? `${P}-primair` : "", o.hl ? `${P}-hl` : ""].filter(Boolean).join(" ");
  const labelHtml = o.letter ? `<u class="${V}-letter">${label[0]}</u>${label.slice(1)}` : label;
  const reden = o.uit ? `<span class="${P}-reden" id="${id}-r">${ico("slot")}${o.uit}</span>` : "";
  const sub = o.sub
    ? ` aria-haspopup="menu" aria-expanded="${o.open ? "true" : "false"}" aria-controls="${pre}-m-${sleutel}"`
    : "";
  const knop = `<button type="button" role="menuitem" tabindex="-1" id="${id}" class="${klas}"${sub}${o.uit ? ` aria-disabled="true" aria-describedby="${id}-r"` : ""}${o.bevestig ? ` data-bevestig="${o.bevestig}"` : ""}${o.terug ? " data-terug" : ""}>${ico(o.ico ?? "pagina")}<span class="${P}-tekst"><span class="${P}-label">${labelHtml}</span>${o.hint ? `<span class="${P}-hint">${o.hint}</span>` : ""}${reden}</span>${o.toets ? `<kbd class="${P}-kbd">${o.toets}</kbd>` : ""}${o.sub ? ico("pijl", `${P}-verder`) : ""}</button>`;
  const subMenu = o.sub && !o.subApart ? `<ul role="menu" id="${pre}-m-${sleutel}" class="${P}-lijst ${P}-sublijst" aria-label="${label}"${o.open ? "" : " hidden"}>${o.sub}</ul>` : "";
  return `<li role="none"${o.sub ? ` class="${P}-sub"` : ""}>${knop}${subMenu}</li>`;
};
const scheid = `<li role="separator" class="${P}-scheid"></li>`;

/** Menu met knop in een mini-appkader. */
const menu = ({ pre, knop = "Bestand", knopIco = "", items, open = false, vast = false, hoogte = 0, klas = "", rechts = false, voet = "", tel = false, data = "", anker = "", vlak = "" }) => {
  const knopHtml = `<button type="button" class="${knopIco && !knop ? `${P}-ikoon` : `${P}-knop`}" id="${pre}-k" aria-haspopup="menu" aria-expanded="${open}" aria-controls="${pre}-m"${knopIco && !knop ? ` aria-label="Meer acties voor factuur 2026-0042"` : ""}>${knopIco ? ico(knopIco) : ""}${knop ? `<span>${knop}</span>${ico("neer", `${P}-pijl`)}` : ""}</button>`;
  const lijst = `<ul role="menu" id="${pre}-m" class="${P}-lijst${rechts ? ` ${P}-rechts` : ""}" aria-labelledby="${pre}-k"${open ? "" : " hidden"}>${items}${voet ? `<li role="none" class="${P}-voet">${voet}</li>` : ""}</ul>`;
  return `<div class="${P}-app${tel ? ` ${P}-app-tel` : ""}${klas ? " " + klas : ""}" data-${P}${vast ? " data-vast" : ""}${data}><div class="${P}-balk"><span class="${P}-merk">${tel ? "Factuur" : "Boekhouder"}</span>${anker ? "" : `<div class="${P}-anker">${knopHtml}${lijst}</div>`}</div><div class="${P}-vlak"${hoogte ? ` style="min-height:${hoogte}px"` : ""}>${anker ? anker.replace("{KNOP}", `<div class="${P}-anker">${knopHtml}${lijst}</div>`) : vlak || `<div class="${P}-achter" aria-hidden="true"><i></i><i></i><i></i><i></i></div>`}</div><p class="${P}-status" role="status"></p></div>`;
};

const bestand = (pre, { uit = false, hl = "" } = {}) =>
  item(pre, "bewaren", "Bewaren", { ico: "bewaar", toets: "Ctrl+S", hl: hl === "bewaren", uit: uit ? "Geen formulier open om te bewaren." : "" }) +
  item(pre, "als", "Bewaren als…", { ico: "bewaar", toets: "Ctrl+Shift+S", hl: hl === "als" }) +
  item(pre, "openen", "Openen…", { ico: "map", toets: "Ctrl+O", hl: hl === "openen" }) +
  scheid +
  item(pre, "nieuw", "Nieuwe administratie", { ico: "plus", primair: true }) +
  scheid +
  item(pre, "afdrukken", "Afdrukken", { ico: "printer" });

const VOET_ACTIEF = "Actief formulier: Factuur 2026-0042 · Bewaren als… exporteert het document of de administratie.";
const VOET_GEEN = "Er is geen formulier open dat u kunt bewaren.";

const exportSub = (pre) =>
  item(pre, "xaf", "Auditfile XAF 4.0", { ico: "download", hint: "Volledige administratie" }) +
  item(pre, "xlsx", "Excel-werkmap (XLSX)", { ico: "download" }) +
  item(pre, "pdf", "PDF van dit scherm", { ico: "printer" });

const conceptItems = (pre, { bevestig = false, hl = "" } = {}) =>
  item(pre, "bekijken", "Bekijken", { ico: "oog" }) +
  item(pre, "bewerken", "Bewerken", { ico: "potlood", hl: hl === "bewerken" }) +
  item(pre, "kopie", "Kopie maken", { ico: "kopie" }) +
  scheid +
  item(pre, "verwijderen", "Concept verwijderen", { ico: "prullenbak", gevaar: true, hl: hl === "verwijderen", hint: bevestig ? "" : "Alleen een concept; vraagt een bevestiging.", bevestig: bevestig ? "Ja, concept definitief verwijderen" : "" });

const rij = (inhoud) =>
  `<table class="table ${P}-tabel"><caption class="sr-only">Facturen</caption><thead><tr><th scope="col">Factuur</th><th scope="col" class="amount">Bedrag</th><th scope="col"><span class="sr-only">Acties</span></th></tr></thead><tbody><tr><td><span class="mono">2026-0041</span><br><small>Studio Noorderlicht</small></td><td class="amount">€ 605,00</td><td></td></tr><tr class="${P}-rij"><td><span class="mono">2026-0042</span><br><small>Bakkerij De Molen</small></td><td class="amount">€ 1.234,56</td><td class="${P}-actiecel">${inhoud}</td></tr></tbody></table>`;

const tel = (pre, { open = true, klas = "", data = "" } = {}) => {
  const items =
    item(pre, "bekijken", "Bekijken", { ico: "oog" }) +
    item(pre, "bewerken", "Bewerken", { ico: "potlood" }) +
    item(pre, "herinnering", "Herinnering sturen", { ico: "mail", uit: "Een concept is nog niet verzonden." }) +
    scheid +
    item(pre, "verwijderen", "Concept verwijderen", { ico: "prullenbak", gevaar: true });
  return `<div class="${P}-app ${P}-app-tel${klas ? " " + klas : ""}" data-${P} data-vast${data}><div class="${P}-balk"><span class="${P}-merk">Factuur 2026-0042</span><button type="button" class="${P}-ikoon" id="${pre}-k" aria-haspopup="menu" aria-expanded="${open}" aria-controls="${pre}-m" aria-label="Meer acties voor factuur 2026-0042">${ico("punten")}</button></div><div class="${P}-vlak"><div class="${P}-detail"><p class="${P}-klein">Bakkerij De Molen</p><p class="big-amount">€ 1.234,56</p><p class="${P}-klein">Concept · vervalt 15-12-2026</p></div><div class="${P}-blad"${open ? "" : " hidden"}><div class="${P}-scrim" data-sluit aria-hidden="true"></div><div class="${P}-paneel"><span class="${P}-greep" aria-hidden="true"></span><p class="${P}-bladkop" id="${pre}-t">Factuur 2026-0042</p><ul role="menu" id="${pre}-m" class="${P}-lijst" aria-labelledby="${pre}-t">${items}</ul><button type="button" class="btn btn-secondary ${P}-annuleer" data-sluit>Annuleren</button></div></div></div><p class="${P}-status" role="status"></p></div>`;
};

const staten = [
  st(
    "Dicht",
    menu({ pre: "nw-menu-s1", items: bestand("nw-menu-s1"), voet: VOET_ACTIEF, hoogte: 300 }),
    "Knop met tekst en pijl, `aria-haspopup=menu` en `aria-expanded=false`, minimaal 44 px hoog. Klik, Enter, spatie of pijl omlaag opent het menu en zet de focus op het eerste item.",
  ),
  st(
    "Open",
    menu({ pre: "nw-menu-s2", items: bestand("nw-menu-s2", { hl: "als" }), voet: VOET_ACTIEF, open: true, vast: true, hoogte: 330 }),
    "Zoals het menu Bestand: icoon, label, sneltoets rechts, scheidingslijnen en een uitlegregel onderaan. Pijlen, Home, End en de eerste letter verplaatsen de focus; Esc sluit en zet de focus terug op de knop.",
  ),
  st(
    "Uitgeschakeld item met reden",
    menu({ pre: "nw-menu-s3", items: bestand("nw-menu-s3", { uit: true, hl: "openen" }), voet: VOET_GEEN, open: true, vast: true, hoogte: 430 }),
    "Het item blijft focusbaar met `aria-disabled=true`, zodat een schermlezer de reden hoort (`aria-describedby`). Kiezen doet niets en herhaalt de reden.",
  ),
  st(
    "Gevaarlijke actie",
    menu({ pre: "nw-menu-s4", knop: "", knopIco: "punten", items: conceptItems("nw-menu-s4", { hl: "verwijderen" }), open: true, vast: true, rechts: true, anker: rij("{KNOP}"), hoogte: 470 }),
    "Rijmenu van een conceptfactuur. De gevaarlijke actie staat onderaan na een scheidingslijn, in de kritieke kleur met icoon en uitleg, nooit alleen in kleur. Een geboekte factuur heeft deze actie niet (I4).",
  ),
  st(
    "Met submenu",
    menu({ pre: "nw-menu-s5", knop: "Exporteren", items: item("nw-menu-s5", "exp", "Exporteren als", { ico: "download", sub: exportSub("nw-menu-s5"), open: true }) + item("nw-menu-s5", "delen", "Delen met de professional", { ico: "mensen" }) + item("nw-menu-s5", "afdr", "Afdrukken", { ico: "printer" }), open: true, vast: true, hoogte: 330 }),
    "Pijl rechts opent het submenu, pijl links sluit het. Vanaf 600 px klapt het submenu ernaast uit; smaller staat het ingesprongen onder zijn item, zodat niets buiten beeld valt.",
  ),
  st(
    "Telefoon: blad van onderen",
    tel("nw-menu-s6"),
    "Onder 600 px opent het menu als blad van onderen met een titel, rijen van 52 px en de knop Annuleren binnen duimbereik. Een tik op de achtergrond of Esc sluit het blad.",
  ),
];

// ---------- Varianten ----------
const pv = (n) => `${V}-v${n}`;

const v5items = (pre) => {
  const sub = `<ul role="menu" id="${pre}-m-exp" class="${P}-lijst ${V}-paneel2" aria-label="Exporteren als" inert>${item(pre, "terug", "Terug", { ico: "terug", terug: true })}${scheid}${exportSub(pre)}</ul>`;
  return { hoofd: item(pre, "exp", "Exporteren als", { ico: "download", sub: "x", subApart: true }) + item(pre, "delen", "Delen met de professional", { ico: "mensen" }) + item(pre, "afdr", "Afdrukken", { ico: "printer" }), sub };
};
const v5 = (() => {
  const pre = pv(5);
  const { hoofd, sub } = v5items(pre);
  const html = menu({ pre, knop: "Exporteren", items: hoofd, open: true, vast: true, hoogte: 250, data: " data-schuif", klas: `${V}-schuif` });
  // Het hoofdmenu en het submenu staan naast elkaar in één baan die opzij schuift.
  return html.replace(`<ul role="menu" id="${pre}-m"`, `<div class="${V}-baan"><ul role="menu" id="${pre}-m"`).replace(`</ul></div></div><div class="${P}-vlak"`, `</ul>${sub}</div></div></div><div class="${P}-vlak"`);
})();

const v8 = (() => {
  const pre = pv(8);
  const items =
    item(pre, "factuur", "Nieuwe factuur", { ico: "pagina" }) +
    item(pre, "bon", "Bon scannen", { ico: "scan" }) +
    item(pre, "relatie", "Nieuwe relatie", { ico: "mensen" });
  return `<div class="${P}-app ${P}-app-tel ${V}-fab" data-${P}><div class="${P}-balk"><span class="${P}-merk">Overzicht</span></div><div class="${P}-vlak"><div class="${P}-detail"><p class="${P}-klein">Openstaande facturen</p><p class="big-amount">€ 12.450,00</p><p class="${P}-klein">14 facturen, waarvan 4 vervallen</p></div><div class="${V}-fabhoek"><ul role="menu" id="${pre}-m" class="${P}-lijst" aria-labelledby="${pre}-k">${items}</ul><button type="button" class="${V}-fabknop" id="${pre}-k" aria-haspopup="menu" aria-expanded="true" aria-controls="${pre}-m">${ico("plus")}<span>Nieuw</span></button></div></div><p class="${P}-status" role="status"></p></div>`;
})();

export const varianten = [
  va(
    "Ontvouwen vanuit de knop",
    menu({ pre: pv(1), items: bestand(pv(1)), voet: VOET_ACTIEF, open: true, klas: `${V}-ontvouw`, hoogte: 330 }),
    "Het menu groeit vanuit de hoek van de knop (schaal en doorzichtigheid, 280 ms) en de items komen 20 ms na elkaar op; de pijl in de knop draait mee. Sluit en open het met de knop om het opnieuw te zien.",
  ),
  va(
    "Glijdende markering",
    menu({ pre: pv(2), items: `<li role="none" class="${V}-glijder" aria-hidden="true"></li>` + bestand(pv(2)), voet: VOET_ACTIEF, open: true, vast: true, klas: `${V}-glij`, hoogte: 330 }),
    "Eén zachte markering glijdt naar het item met de focus of onder de aanwijzer (alleen transform), zodat de positie bij snel pijlen leesbaar blijft.",
  ),
  va(
    "Snelkeuze met letters",
    menu({
      pre: pv(3),
      items: item(pv(3), "bewaren", "Bewaren", { ico: "bewaar", toets: "Ctrl+S", letter: true }) + item(pv(3), "openen", "Openen…", { ico: "map", toets: "Ctrl+O", letter: true }) + item(pv(3), "nieuw", "Nieuwe administratie", { ico: "plus", letter: true }) + scheid + item(pv(3), "afdrukken", "Afdrukken", { ico: "printer", letter: true }),
      open: true,
      vast: true,
      klas: `${V}-letters`,
      hoogte: 280,
    }),
    "De eerste letter van elk item is onderstreept. Typ in het geopende menu B, O, N of A: de focus springt erheen en het item licht kort op. Werkt in elk menu; deze variant maakt het zichtbaar.",
  ),
  va(
    "Gevaar met tweede stap",
    menu({ pre: pv(4), knop: "", knopIco: "punten", items: conceptItems(pv(4), { bevestig: true }), open: true, vast: true, rechts: true, anker: rij("{KNOP}"), klas: `${V}-gevaar2`, hoogte: 470 }),
    "Concept verwijderen vraagt een tweede keuze op dezelfde plek: het item wordt rood gevuld vanuit links en vraagt ‘Ja, concept definitief verwijderen’. Esc of een ander item annuleert. Geen extra dialoog, wel een bewuste handeling.",
  ),
  va(
    "Submenu als schuifpaneel",
    v5,
    "Het submenu schuift het hoofdmenu opzij in plaats van ernaast uit te klappen; het werkt daardoor op elke breedte. Terug bovenaan, pijl links of Esc schuift terug.",
  ),
  va(
    "Telefoon: blad met handgreep",
    tel(pv(6), { klas: `${V}-blad2` }),
    "Het blad veert van onderen omhoog (420 ms, alleen transform) met een handgreep en een gedimde achtergrond. Open en sluit het met de knop met de drie puntjes.",
  ),
  va(
    "Rijmenu met verankering",
    menu({
      pre: pv(7),
      knop: "",
      knopIco: "punten",
      items: item(pv(7), "bekijken", "Bekijken", { ico: "oog" }) + item(pv(7), "herinnering", "Herinnering sturen", { ico: "mail", uit: "Een concept is nog niet verzonden." }) + item(pv(7), "kopie", "Kopie maken", { ico: "kopie" }),
      open: true,
      vast: true,
      rechts: true,
      anker: rij("{KNOP}"),
      klas: `${V}-veranker`,
      hoogte: 380,
    }),
    "Zolang het menu open is, blijft de rij gemarkeerd met een blauwe zijlijn en wijst een klein puntje van het menu naar de knop, zodat zichtbaar is bij welke factuur de acties horen.",
  ),
  va(
    "Telefoon: snelmenu uit de plusknop",
    v8,
    "De zwevende knop Nieuw opent een kort menu dat omhoog uit de knop opkomt, binnen duimbereik; het plusteken draait naar een kruis. Alleen acties die een concept maken; er wordt niets geboekt.",
  ),
];

export const sectie = {
  titel: "Menu (dropdown)",
  doel: "Een knop die een korte lijst acties opent, voor acties die niet elk een eigen knop verdienen. Nog geen component in packages/ui; nu 9 bestanden met `role=menu` of `aria-haspopup`, waaronder `apps/web/src/app/BestandMenu.tsx` (190 regels, Radix) en eigen menu's zonder Radix in `apps/web/src/gemeenschap/RoomPage.tsx` en `apps/web/src/gemeenschap/ThreadPage.tsx`.",
  props: [
    ["knop", "ReactNode", "Inhoud van de knop; bij alleen een icoon is `knopLabel` verplicht."],
    ["knopLabel", "string", "Toegankelijke naam van een icoonknop, bijvoorbeeld ‘Meer acties voor factuur 2026-0042’."],
    ["items", "{ id; label; icoon?; sneltoets?; uitleg?; uitgeschakeld?: string; gevaarlijk?; bevestig?: string; submenu?: items; onKies }[] | 'scheiding'", "Acties in volgorde. `uitgeschakeld` is de reden en wordt getoond; `bevestig` vraagt een tweede keuze op dezelfde plek."],
    ["uitlijning", "'start' | 'eind'", "Uitlijning van het menu ten opzichte van de knop; `eind` voor rijmenu's aan de rechterkant."],
    ["voet", "ReactNode", "Uitlegregel onderaan, zoals het actieve formulier in Bestand."],
    ["telefoon", "'blad' | 'popover'", "Onder 600 px standaard een blad van onderen (`Dialoog variant=lade`) met titel en Annuleren."],
    ["Toetsenbord", "Enter, spatie, ↑ ↓ Home End, → ←, letters, Esc, Tab", "Roving focus op `role=menuitem`; letters springen naar het volgende item met die beginletter; Esc sluit en zet de focus terug op de knop; Tab sluit."],
  ],
  staten,
  verbeterpunten: [
    "Radix in `BestandMenu` naast eigen `role=menu`-lijsten in de Hub: één component geeft overal dezelfde toetsenbordbediening en focusterugkeer.",
    "Uitgeschakelde items met reden, gevaarlijke acties met bevestiging en submenu's zijn nu niet vastgelegd; standaardiseren voorkomt een stil uitgeschakeld item of een verwijderknop zonder tweede stap.",
    "De telefoonvorm (blad van onderen, rijen van 52 px, Annuleren) komt één keer goed in plaats van popovers die op een smal scherm buiten beeld vallen.",
  ],
};

export const css = `
.im-podium > .${P}-app { flex: 1 1 100%; }
.${P}-ico { width: 18px; height: 18px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.${P}-app { container: nwmenu / inline-size; position: relative; width: 100%; min-width: 0; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface); text-align: left; overflow: hidden; }
.${P}-balk { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 8px; min-height: 56px; padding: 6px 10px 6px 14px; border-bottom: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.${P}-merk { min-width: 0; font-weight: 700; font-size: .9rem; color: var(--primary); overflow-wrap: normal; }
.${P}-vlak { position: relative; min-height: 220px; padding: 14px; }
.${P}-achter { display: grid; gap: 12px; }
.${P}-achter i { display: block; height: 14px; border-radius: 4px; background: var(--surface-high); }
.${P}-achter i:nth-child(1) { width: 45%; height: 22px; } .${P}-achter i:nth-child(3) { width: 75%; }
.${P}-anker { position: relative; }
.${P}-balk .${P}-anker { margin-right: auto; order: -1; }
.${P}-balk .${P}-merk { order: 1; }
.${P}-knop { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0 10px 0 12px; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-lowest); color: var(--on-surface-variant); font: inherit; font-weight: 600; font-size: .88rem; cursor: pointer; }
.${P}-knop:hover, .${P}-knop[aria-expanded="true"] { background: var(--surface-low); color: var(--on-surface); }
.${P}-pijl { width: 16px; height: 16px; }
.${P}-ikoon { display: grid; place-items: center; width: 44px; height: 44px; border: 1px solid transparent; border-radius: 8px; background: transparent; color: var(--on-surface-variant); cursor: pointer; }
.${P}-ikoon .${P}-ico { stroke-width: 3; }
.${P}-ikoon:hover, .${P}-ikoon[aria-expanded="true"] { background: var(--surface-low); border-color: var(--outline-variant); color: var(--primary); }
.${P}-lijst { position: absolute; top: calc(100% + 6px); left: 0; z-index: 5; width: min(290px, calc(100cqw - 24px)); margin: 0; padding: 4px; list-style: none; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); box-shadow: 0 12px 28px rgba(12,25,56,.14); }
.${P}-lijst.${P}-rechts { left: auto; right: 0; }
.${P}-lijst[hidden], .${P}-blad[hidden] { display: none; }
.${P}-item { display: flex; align-items: center; gap: 10px; width: 100%; min-height: 44px; padding: 6px 10px; border: 0; border-radius: 6px; background: transparent; color: var(--on-surface); font: inherit; font-size: .9rem; text-align: left; cursor: pointer; }
.${P}-item .${P}-ico { color: var(--on-surface-variant); }
.${P}-item:hover, .${P}-item:focus, .${P}-item.${P}-hl { background: var(--surface-low); outline: none; }
.${P}-item:focus-visible { box-shadow: inset 0 0 0 2px var(--secondary); }
.${P}-item[aria-disabled="true"] { color: var(--on-surface-variant); cursor: not-allowed; }
.${P}-primair, .${P}-primair .${P}-ico { color: var(--primary); }
.${P}-gevaar, .${P}-gevaar .${P}-ico { color: var(--kritiek-tekst); }
.${P}-gevaar:hover, .${P}-gevaar:focus, .${P}-gevaar.${P}-hl { background: var(--kritiek-vlak); }
.${P}-tekst { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.${P}-label, .${P}-hint, .${P}-reden { overflow-wrap: break-word; hyphens: manual; }
.${P}-hint, .${P}-reden { font-size: .76rem; color: var(--on-surface-variant); }
.${P}-gevaar .${P}-hint { color: var(--kritiek-tekst); }
.${P}-reden { display: flex; align-items: flex-start; gap: 4px; color: var(--aandacht-tekst); }
.${P}-reden .${P}-ico { width: 13px; height: 13px; margin-top: 2px; color: inherit; }
.${P}-kbd { flex: none; padding: 1px 5px; border: 1px solid var(--outline-variant); border-radius: 4px; background: var(--surface-low); color: var(--on-surface-variant); font: .7rem var(--mono); white-space: nowrap; }
.${P}-verder { width: 16px; height: 16px; transition: transform .25s cubic-bezier(.2,.8,.2,1); }
.${P}-scheid { height: 1px; margin: 4px 6px; background: var(--outline-variant); }
.${P}-voet { margin: 4px -4px -4px; padding: 8px 12px; border-top: 1px solid var(--outline-variant); border-radius: 0 0 10px 10px; background: var(--surface-low); color: var(--on-surface-variant); font-size: .76rem; overflow-wrap: anywhere; }
.${P}-sub { position: relative; }
.${P}-sublijst { position: static; width: auto; margin: 2px 0 4px 20px; padding: 2px 0 2px 8px; border: 0; border-left: 2px solid var(--outline-variant); border-radius: 0; box-shadow: none; }
.${P}-sub > [aria-expanded="true"] { background: var(--surface-low); }
.${P}-sub > [aria-expanded="true"] .${P}-verder { transform: rotate(90deg); }
@container nwmenu (max-width: 380px) {
  .${P}-item { flex-wrap: wrap; row-gap: 0; }
  .${P}-item > .${P}-tekst { flex: 1 1 9ch; }
  .${P}-item > .${P}-kbd { flex-basis: auto; margin-left: 28px; }
}
@container nwmenu (min-width: 600px) {
  .${P}-sublijst { position: absolute; top: -5px; left: calc(100% + 6px); width: 240px; margin: 0; padding: 4px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); box-shadow: 0 12px 28px rgba(12,25,56,.14); }
  .${P}-sub > [aria-expanded="true"] .${P}-verder { transform: none; }
}
.${P}-status { margin: 0; padding: 0 14px; color: var(--primary); font-size: .8rem; font-weight: 600; overflow-wrap: anywhere; }
.${P}-status:not(:empty) { padding: 8px 14px; border-top: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.${P}-tabel { font-size: .84rem; }
.${P}-tabel td { vertical-align: middle; }
.${P}-tabel .amount, .${P}-tabel .mono { white-space: nowrap; }
.${P}-tabel small { color: var(--on-surface-variant); }
.${P}-actiecel { width: 52px; padding: 2px !important; }
@container nwmenu (max-width: 300px) {
  .${P}-tabel { font-size: .8rem; }
  .${P}-tabel th, .${P}-tabel td { padding-inline: 6px; }
  .${P}-tabel td.${P}-actiecel { width: 48px; padding: 2px !important; }
  .${P}-vlak:has(.${P}-tabel) { padding-inline: 0; }
}
.${P}-actiecel .${P}-anker { display: flex; justify-content: flex-end; }
.${P}-app-tel { max-width: 340px; margin: 0 auto; border-radius: 26px; }
.${P}-app-tel .${P}-vlak { min-height: 440px; padding: 0; }
.${P}-detail { padding: 16px; }
.${P}-detail p { margin: 0 0 4px; }
.${P}-klein { color: var(--on-surface-variant); font-size: .84rem; }
.${P}-blad { position: absolute; inset: 0; z-index: 4; display: flex; flex-direction: column; justify-content: flex-end; }
.${P}-scrim { position: absolute; inset: 0; background: rgba(11,28,48,.3); }
.${P}-paneel { position: relative; padding: 6px 10px 12px; border-radius: 18px 18px 0 0; background: var(--surface-lowest); box-shadow: 0 -10px 30px rgba(12,25,56,.16); }
.${P}-greep { display: block; width: 40px; height: 4px; margin: 4px auto 8px; border-radius: 2px; background: var(--outline-variant); }
.${P}-bladkop { margin: 0 6px 6px; font-weight: 700; }
.${P}-paneel .${P}-lijst { position: static; width: auto; padding: 0; border: 0; box-shadow: none; }
.${P}-paneel .${P}-item { min-height: 52px; font-size: .95rem; }
.${P}-annuleer { width: 100%; margin-top: 8px; }
/* 1 Ontvouwen */
.${V}-ontvouw .${P}-lijst:not([hidden]) { transform-origin: top left; animation: ${V}-ontvouw .28s cubic-bezier(.2,.8,.2,1) both; }
.${V}-ontvouw .${P}-lijst:not([hidden]) > li { animation: ${V}-op .3s cubic-bezier(.2,.8,.2,1) both; }
${[2, 3, 4, 5, 6, 7, 8, 9].map((n) => `.${V}-ontvouw .${P}-lijst > li:nth-child(${n}) { animation-delay: ${(n - 1) * 20}ms; }`).join("\n")}
.${V}-ontvouw .${P}-pijl { transition: transform .28s cubic-bezier(.2,.8,.2,1); }
.${V}-ontvouw [aria-expanded="true"] .${P}-pijl { transform: rotate(180deg); }
@keyframes ${V}-ontvouw { from { opacity: 0; transform: scale(.94) translateY(-4px); } }
@keyframes ${V}-op { from { opacity: 0; transform: translateY(-3px); } }
/* 2 Glijdende markering */
.${V}-glij .${P}-item:hover, .${V}-glij .${P}-item:focus { background: transparent; }
.${V}-glij .${P}-item { position: relative; z-index: 1; }
.${V}-glijder { position: absolute; top: 0; left: 4px; right: 4px; height: 44px; border-radius: 6px; background: linear-gradient(90deg, #dfe8ff, var(--surface-low)); box-shadow: inset 3px 0 0 var(--primary); opacity: 1; transform: translateY(4px); pointer-events: none; transition: transform .3s cubic-bezier(.2,.8,.2,1), opacity .2s; }
/* 3 Letters */
.${V}-letter { text-decoration-color: var(--secondary); text-decoration-thickness: 2px; text-underline-offset: 3px; font-weight: 700; color: var(--primary); }
.${V}-sprong { animation: ${V}-sprong .5s cubic-bezier(.2,.8,.2,1); }
.${V}-sprong .${V}-letter { display: inline-block; animation: ${V}-letter .5s cubic-bezier(.2,.8,.2,1); }
@keyframes ${V}-sprong { 30% { transform: translateX(3px); } }
@keyframes ${V}-letter { 30% { transform: translateY(-2px) scale(1.25); } }
/* 4 Tweede stap */
.${V}-gevaar2 .${P}-gevaar { position: relative; overflow: hidden; isolation: isolate; }
.${V}-gevaar2 .${P}-gevaar::before { content: ""; position: absolute; inset: 0; z-index: -1; background: linear-gradient(90deg, #fbd5d5, var(--kritiek-vlak)); transform: scaleX(0); transform-origin: left; transition: transform .45s cubic-bezier(.2,.8,.2,1); }
.${V}-gevaar2 .${P}-zeker::before { transform: scaleX(1); }
.${P}-zeker .${P}-label { font-weight: 700; }
/* 5 Schuifpaneel */
.${V}-schuif .${V}-baan { position: absolute; top: calc(100% + 6px); left: 0; z-index: 5; display: flex; width: min(290px, calc(100cqw - 24px)); overflow: hidden; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); box-shadow: 0 12px 28px rgba(12,25,56,.14); }
.${V}-schuif .${V}-baan[hidden] { display: none; }
.${V}-schuif .${V}-baan > .${P}-lijst { position: static; flex: 0 0 100%; width: 100%; border: 0; border-radius: 0; box-shadow: none; transition: transform .4s cubic-bezier(.2,.8,.2,1), opacity .3s; }
.${V}-diep .${V}-baan > .${P}-lijst { transform: translateX(-100%); }
.${V}-schuif .${V}-baan > .${P}-lijst[inert] { opacity: .35; }
/* 6 Blad */
.${V}-blad2 .${P}-blad:not([hidden]) .${P}-paneel { animation: ${V}-veer .42s cubic-bezier(.2,.9,.25,1.08) both; }
.${V}-blad2 .${P}-blad:not([hidden]) .${P}-scrim { animation: ${V}-dim .3s ease-out both; }
@keyframes ${V}-veer { from { transform: translateY(100%); } }
@keyframes ${V}-dim { from { opacity: 0; } }
/* 7 Verankering */
.${V}-veranker .${P}-rij:has([aria-expanded="true"]) { background: var(--surface-low); box-shadow: inset 3px 0 0 var(--primary); }
.${V}-veranker .${P}-rij td { transition: background-color .25s; }
.${V}-veranker .${P}-lijst::before { content: ""; position: absolute; top: -6px; right: 18px; width: 10px; height: 10px; border: solid var(--outline-variant); border-width: 1px 0 0 1px; background: var(--surface-lowest); transform: rotate(45deg); }
.${V}-veranker .${P}-lijst:not([hidden]) { animation: ${V}-zak .3s cubic-bezier(.2,.8,.2,1) both; transform-origin: top right; }
@keyframes ${V}-zak { from { opacity: 0; transform: translateY(-6px); } }
/* 8 Plusknop */
.${V}-fabhoek { position: absolute; right: 14px; bottom: 14px; display: flex; flex-direction: column; align-items: flex-end; gap: 10px; }
.${V}-fab .${P}-lijst { position: static; width: min(230px, calc(100cqw - 28px)); }
.${V}-fab .${P}-lijst:not([hidden]) > li { animation: ${V}-rijs .34s cubic-bezier(.2,.8,.2,1) both; }
.${V}-fab .${P}-lijst > li:nth-child(1) { animation-delay: 60ms; } .${V}-fab .${P}-lijst > li:nth-child(2) { animation-delay: 30ms; }
.${V}-fab .${P}-item { min-height: 52px; }
@keyframes ${V}-rijs { from { opacity: 0; transform: translateY(12px) scale(.97); } }
.${V}-fabknop { display: inline-flex; align-items: center; gap: 8px; min-height: 52px; padding: 0 18px 0 14px; border: 0; border-radius: 16px; background: linear-gradient(135deg, #00288e, #0051d5); color: #fff; font: inherit; font-weight: 600; box-shadow: 0 8px 20px rgba(0,40,142,.28); cursor: pointer; }
.${V}-fabknop .${P}-ico { transition: transform .35s cubic-bezier(.2,.8,.2,1); }
.${V}-fabknop[aria-expanded="true"] .${P}-ico { transform: rotate(45deg); }
@media (prefers-reduced-motion: reduce) { .${V}-glijder, .${P}-verder, .${V}-fabknop .${P}-ico { transition: none; } }
`;

/* Gedrag van alle menu's in de catalogus: gedelegeerde handlers, geen globals. */
function motor(P, V) {
  const R = "[data-" + P + "]";
  const herstart = (el, k) => { el.classList.remove(k); void el.offsetWidth; el.classList.add(k); };
  const knopVan = (root) => root.querySelector("[aria-haspopup=menu][id$='-k']");
  const menuVan = (root) => document.getElementById(knopVan(root).getAttribute("aria-controls"));
  const houder = (m) => m.closest("." + P + "-blad") || m.closest("." + V + "-baan") || m;
  const items = (m) => [...m.querySelectorAll(":scope > li > [role=menuitem]")];
  const meld = (root, t) => { root.querySelector("." + P + "-status").textContent = t; };
  const isOpen = (root) => knopVan(root).getAttribute("aria-expanded") === "true";
  // Open menu's zonder `data-vast`: één keer verzameld, daarna bijgehouden (geen zoektocht door het document bij elke klik).
  let geopend = null;
  const openSet = () => {
    if (!geopend) { geopend = new Set(); document.querySelectorAll(R).forEach((r) => { if (!r.hasAttribute("data-vast") && isOpen(r)) geopend.add(r); }); }
    return geopend;
  };

  function herstelBevestig(root) {
    root.querySelectorAll("." + P + "-zeker").forEach((b) => {
      b.classList.remove(P + "-zeker");
      b.querySelector("." + P + "-label").textContent = b.dataset.orig;
      const h = b.querySelector("." + P + "-hint");
      if (h) h.remove();
    });
  }
  function sluitSub(root, knop, focus) {
    const sub = document.getElementById(knop.getAttribute("aria-controls"));
    knop.setAttribute("aria-expanded", "false");
    if (root.hasAttribute("data-schuif")) {
      // Eerst het hoofdmenu weer bedienbaar maken en de focus verplaatsen, daarna pas het submenu inert zetten:
      // anders valt de focus op BODY (VK-14).
      knop.closest("[role=menu]").inert = false;
      if (focus) knop.focus({ preventScroll: true });
      sub.inert = true;
      root.classList.remove(V + "-diep");
      if (focus && document.activeElement !== knop) requestAnimationFrame(() => knop.focus({ preventScroll: true }));
      return;
    }
    sub.hidden = true;
    if (focus) knop.focus({ preventScroll: true });
  }
  function openSub(root, knop) {
    const sub = document.getElementById(knop.getAttribute("aria-controls"));
    knop.setAttribute("aria-expanded", "true");
    if (root.hasAttribute("data-schuif")) { sub.inert = false; knop.closest("[role=menu]").inert = true; root.classList.add(V + "-diep"); }
    else sub.hidden = false;
    const eerste = items(sub)[0];
    if (eerste) eerste.focus({ preventScroll: true });
  }
  function open(root, focus) {
    const m = menuVan(root), k = knopVan(root);
    houder(m).hidden = false;
    k.setAttribute("aria-expanded", "true");
    if (!root.hasAttribute("data-vast")) openSet().add(root);
    const lijst = items(m);
    if (focus === "eerste") lijst[0].focus({ preventScroll: true });
    else if (focus === "laatste") lijst[lijst.length - 1].focus({ preventScroll: true });
  }
  function sluit(root, focus) {
    const m = menuVan(root), k = knopVan(root);
    root.querySelectorAll("[role=menuitem][aria-haspopup=menu][aria-expanded=true]").forEach((s) => sluitSub(root, s, false));
    herstelBevestig(root);
    houder(m).hidden = true;
    k.setAttribute("aria-expanded", "false");
    if (geopend) geopend.delete(root);
    root.querySelectorAll("." + P + "-hl").forEach((x) => x.classList.remove(P + "-hl"));
    if (focus) k.focus({ preventScroll: true });
  }
  function kies(root, b, toetsenbord) {
    const label = b.querySelector("." + P + "-label").textContent;
    if (b.getAttribute("aria-haspopup") === "menu") {
      if (b.getAttribute("aria-expanded") === "true") sluitSub(root, b, true); else openSub(root, b);
      return;
    }
    if (b.hasAttribute("data-terug")) {
      const k = root.querySelector("[aria-haspopup=menu][aria-expanded=true]:not([id$='-k'])");
      if (k) sluitSub(root, k, true);
      return;
    }
    if (b.getAttribute("aria-disabled") === "true") {
      meld(root, "Niet beschikbaar: " + b.querySelector("." + P + "-reden").textContent);
      return;
    }
    if (b.dataset.bevestig && !b.classList.contains(P + "-zeker")) {
      b.dataset.orig = label;
      b.classList.add(P + "-zeker");
      b.querySelector("." + P + "-label").textContent = b.dataset.bevestig;
      const h = document.createElement("span");
      h.className = P + "-hint";
      h.textContent = "Kan niet ongedaan worden gemaakt. Esc annuleert.";
      b.querySelector("." + P + "-tekst").append(h);
      meld(root, "Bevestig: " + b.dataset.bevestig + ".");
      return;
    }
    const naam = b.dataset.orig || label;
    sluit(root, true);
    meld(root, "Gekozen: " + naam + " (voorbeeld; er gebeurt niets).");
    void toetsenbord;
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest ? e.target : null;
    if (!t) return;
    const root = t.closest(R);
    for (const r of [...openSet()]) if (r !== root) sluit(r, false);
    if (!root) return;
    const k = t.closest("[aria-haspopup=menu][id$='-k']");
    if (k) { if (isOpen(root)) sluit(root, false); else open(root, e.detail === 0 ? "eerste" : ""); return; }
    const b = t.closest("[role=menuitem]");
    if (b) { kies(root, b, e.detail === 0); return; }
    if (t.closest("[data-sluit]")) sluit(root, true);
  });

  document.addEventListener("keydown", (e) => {
    const t = e.target;
    if (!t.closest) return;
    const root = t.closest(R);
    if (!root) return;
    if (t.matches("[aria-haspopup=menu][id$='-k']")) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); open(root, e.key === "ArrowDown" ? "eerste" : "laatste"); }
      else if (e.key === "Escape" && isOpen(root)) { e.preventDefault(); sluit(root, true); }
      return;
    }
    const b = t.closest("[role=menuitem]");
    if (!b) { if (e.key === "Escape" && isOpen(root)) { e.preventDefault(); sluit(root, true); } return; }
    const m = b.closest("[role=menu]"), lijst = items(m), i = lijst.indexOf(b);
    const naar = (x) => { if (!x) return; herstelBevestig(root); x.focus({ preventScroll: true }); };
    const ouder = m.closest("li[role=none]") || (root.hasAttribute("data-schuif") && m.classList.contains(V + "-paneel2") ? root.querySelector("[aria-haspopup=menu][aria-expanded=true]:not([id$='-k'])") : null);
    const ouderKnop = ouder && (ouder.matches("button") ? ouder : ouder.querySelector(":scope > [role=menuitem]"));
    if (e.key === "ArrowDown") { e.preventDefault(); naar(lijst[(i + 1) % lijst.length]); }
    else if (e.key === "ArrowUp") { e.preventDefault(); naar(lijst[(i - 1 + lijst.length) % lijst.length]); }
    else if (e.key === "Home") { e.preventDefault(); naar(lijst[0]); }
    else if (e.key === "End") { e.preventDefault(); naar(lijst[lijst.length - 1]); }
    else if (e.key === "ArrowRight" && b.getAttribute("aria-haspopup") === "menu") { e.preventDefault(); openSub(root, b); }
    else if (e.key === "ArrowLeft" && ouderKnop) { e.preventDefault(); sluitSub(root, ouderKnop, true); }
    else if (e.key === "Escape") {
      e.preventDefault();
      if (root.querySelector("." + P + "-zeker")) { herstelBevestig(root); meld(root, "Verwijderen geannuleerd."); }
      else if (ouderKnop) sluitSub(root, ouderKnop, true);
      else sluit(root, true);
    } else if (e.key === "Tab") sluit(root, false);
    else if (e.key.length === 1 && /\S/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const l = e.key.toLocaleLowerCase("nl-NL");
      const volgorde = lijst.slice(i + 1).concat(lijst.slice(0, i + 1));
      const doel = volgorde.find((x) => x.querySelector("." + P + "-label").textContent.trim().toLocaleLowerCase("nl-NL").startsWith(l));
      if (doel) { e.preventDefault(); naar(doel); herstart(doel, V + "-sprong"); }
    }
  });

  document.addEventListener("pointermove", (e) => {
    const b = e.target.closest && e.target.closest(R + " [role=menuitem]");
    if (b && document.activeElement !== b && !b.closest("[inert]")) b.focus({ preventScroll: true });
  }, { passive: true });

  document.addEventListener("focusin", (e) => {
    const b = e.target.closest && e.target.closest(R + " [role=menuitem]");
    if (!b) return;
    const root = b.closest(R);
    root.querySelectorAll("." + P + "-hl").forEach((x) => x.classList.remove(P + "-hl"));
    if (!b.classList.contains(P + "-zeker")) root.querySelectorAll("." + P + "-zeker").forEach((x) => { if (x !== b) herstelBevestig(root); });
    const g = b.closest("[role=menu]").querySelector(":scope > ." + V + "-glijder");
    if (g) { g.style.opacity = "1"; g.style.height = b.offsetHeight + "px"; g.style.transform = "translateY(" + b.parentElement.offsetTop + "px)"; }
  });

  document.addEventListener("im-herspeel", (e) => {
    const hs = [];
    e.target.querySelectorAll(R).forEach((root) => {
      if (!isOpen(root)) open(root, "");
      herstelBevestig(root);
      const h = houder(menuVan(root));
      h.hidden = true; hs.push(h);
      meld(root, "");
    });
    if (hs.length) { void hs[0].offsetWidth; hs.forEach((h) => { h.hidden = false; }); }
  });
}

export const js = `(${motor.toString()})(${JSON.stringify(P)}, ${JSON.stringify(V)});`;
