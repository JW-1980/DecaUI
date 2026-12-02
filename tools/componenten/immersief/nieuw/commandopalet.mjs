// Kandidaat-component Commandopalet: schermen en acties zoeken en uitvoeren met het toetsenbord, met
// groepen, recente keuzes, sneltoetsen, een geen-resultaattoestand en een schermvullende telefoonvorm.
// Ontwerp, geen implementatie in packages/ui (§2.1). Het palet staat steeds in een afgebakend
// mini-appkader binnen de figuur; er is geen overlay over de hele catalogus.
import { variant, staat } from "../runtime.mjs";

const P = "nw-commandopalet";
const V = "im-x-commandopalet";

const PAD = {
  zoek: "M11 4a7 7 0 1 0 0 14a7 7 0 0 0 0-14zM21 21l-4.3-4.3",
  pagina: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5",
  plus: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M12 11v6M9 14h6",
  bank: "M3 10h18M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18M12 3l9 5H3z",
  procent: "M19 5L5 19M7 5a2 2 0 1 0 0 4a2 2 0 0 0 0-4zM17 15a2 2 0 1 0 0 4a2 2 0 0 0 0-4z",
  mensen: "M9 11a4 4 0 1 0 0-8a4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M16 3.5a4 4 0 0 1 0 7M22 21a7 7 0 0 0-4-6.3",
  kompas: "M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18zM15.5 8.5l-2 5l-5 2l2-5z",
  scan: "M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16",
  boek: "M4 5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2zM4 21V5M8 7h8",
  raster: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  inkoop: "M3 4h2l2.4 11h11L21 7H6.2M9 20a1 1 0 1 0 0-.1M18 20a1 1 0 1 0 0-.1",
  download: "M12 4v11M7 10l5 5l5-5M5 20h14",
  bewaar: "M5 3h11l5 5v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM7 3v5h8M7 21v-7h10v7",
  map: "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
  printer: "M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z",
  toets: "M3 6h18v12H3zM7 10h.01M11 10h.01M15 10h.01M7 14h10",
  slot: "M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3",
  pijl: "M9 6l6 6l-6 6",
  terug: "M15 6l-6 6l6 6",
  x: "M6 6l12 12M18 6L6 18",
  ai: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16v4M17 18h4",
};
const ico = (n, k = "") =>
  `<svg class="${P}-ico${k ? " " + k : ""}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${PAD[n]}"/></svg>`;
const kbd = (t, toets = "") => `<kbd class="${P}-kbd"${toets ? ` data-toets="${toets}"` : ""}>${t}</kbd>`;
const code = (n) => n.replace(/`([^`]+)`/g, "<code>$1</code>");
const st = (t, h, n) => staat(t, h, code(n));
const va = (t, h, n) => variant(t, h, code(n));
const SOORT = { pagina: "Pagina", actie: "Actie" };

/** Eén optie. `o`: soort, ico, sub, zoek, badge, uit (reden), toets (html), niveau, v (voorbeeld). */
const optie = (pre, g, actief, [sleutel, label, o = {}]) => {
  const id = `${pre}-o-${g}-${sleutel}`;
  const soort = o.badge ?? SOORT[o.soort ?? "pagina"];
  const reden = o.uit ? `<span class="${P}-reden" id="${id}-r">${ico("slot")}${o.uit}</span>` : "";
  const vb = o.v ? ` data-v-tekst="${o.v[0]}" data-v-cijfer="${o.v[1]}" data-v-label="${o.v[2]}" data-v-balken="${o.v[3]}"` : "";
  return `<div role="option" id="${id}" class="${P}-optie" data-sleutel="${sleutel}" data-t="${label} ${o.zoek ?? ""}" aria-selected="${actief === `${g}-${sleutel}`}"${o.uit ? ` aria-disabled="true" aria-describedby="${id}-r"` : ""}${o.niveau ? ` data-niveau="${o.niveau}"` : ""}${vb}><span class="${P}-ic">${ico(o.ico ?? "pagina")}</span><span class="${P}-tekst"><span class="${P}-label">${label}</span>${o.sub ? `<span class="${P}-sub">${o.sub}</span>` : ""}${reden}</span>${o.toets ? `<span class="${P}-toetsen">${o.toets}</span>` : ""}<span class="${P}-soort${o.badge ? ` ${P}-aanbevolen` : ""}">${soort}</span>${o.niveau ? ico("pijl", `${P}-verder`) : ""}</div>`;
};
const groep = (pre, g, kop, toon, items, { actief = "", recent = false } = {}) =>
  `<div role="group" class="${P}-groep" aria-labelledby="${pre}-g-${g}" data-toon="${toon}"${recent ? " data-recent" : ""}><div class="${P}-kop" id="${pre}-g-${g}">${kop}</div>${items.map((i) => optie(pre, g, actief, i)).join("")}</div>`;

const AANBEVOLEN = [["volgende", "Uw volgende stap: btw-aangifte 3e kwartaal controleren", { ico: "kompas", badge: "Aanbevolen", zoek: "volgende stap aanbevolen aanbeveling" }]];
const RECENT = [
  ["facturen", "Facturen", { sub: "Verkoop" }],
  ["nieuwe-factuur", "Nieuwe factuur", { soort: "actie", ico: "plus", sub: "Verkoop" }],
  ["bank", "Bankmutaties", { ico: "bank", sub: "Bank" }],
];
const PAGINAS = [
  ["dashboard", "Dashboard", { ico: "raster", zoek: "overzicht start" }],
  ["facturen", "Facturen", { sub: "Verkoop", zoek: "verkoop debiteuren" }],
  ["inkoop", "Inkoopfacturen", { ico: "inkoop", sub: "Inkoop", zoek: "crediteuren kosten" }],
  ["bank", "Bankmutaties", { ico: "bank", sub: "Bank", zoek: "afschrift" }],
  ["btw", "Btw-aangifte", { ico: "procent", sub: "Belasting", zoek: "belasting omzetbelasting" }],
  ["grootboek", "Grootboek", { ico: "boek", sub: "Boekhouding", zoek: "rekeningschema journaal" }],
  ["relaties", "Relaties", { ico: "mensen", zoek: "klant leverancier" }],
];
const ACTIES = [
  ["nieuwe-factuur", "Nieuwe factuur", { soort: "actie", ico: "plus", zoek: "factuur concept verkoop" }],
  ["nieuwe-relatie", "Nieuwe relatie", { soort: "actie", ico: "mensen", zoek: "relatie klant leverancier" }],
  ["bon", "Bon scannen", { soort: "actie", ico: "scan", zoek: "bon scan inkoop kosten" }],
  ["bankimport", "Bankafschrift importeren", { soort: "actie", ico: "download", zoek: "bank import mutaties bestand" }],
  ["vastleggen", "Iets anders vastleggen", { soort: "actie", ico: "boek", zoek: "vastleggen betaling contant uitgave ontvangst" }],
];
const standaard = (pre, actief = "") =>
  groep(pre, "a", "Aanbevolen", "altijd", AANBEVOLEN, { actief }) +
  groep(pre, "r", "Recent", "leeg", RECENT, { actief, recent: true }) +
  groep(pre, "p", "Pagina's", "zoek", PAGINAS, { actief }) +
  groep(pre, "c", "Acties", "altijd", ACTIES, { actief });

const LEEG = `<div class="${P}-leeg" hidden>${ico("zoek", `${P}-leeg-ico`)}<p><strong>Geen pagina of actie gevonden voor ‘<span class="${P}-term"></span>’.</strong></p><p>Probeer een korter woord, zoals ‘factuur’, ‘bank’ of ‘btw’.</p></div>`;
const HINTS = `<span class="${P}-hints">${kbd("↑", "ArrowUp")}${kbd("↓", "ArrowDown")}<span>kiezen</span>${kbd("Enter", "Enter")}<span>openen</span>${kbd("Esc", "Escape")}<span>sluiten</span></span>`;

/** Het palet zelf. `tel`: telefoonvorm met sluitknop en zonder toetshints. */
const palet = ({ pre, inhoud, waarde = "", klas = "", data = "", tel = false, voor = "", naast = "", veld = "", chip = false, plaats = tel ? "Pagina of actie…" : "Typ een pagina of actie…", voet = "" }) => {
  const lijst = `<div class="${P}-lijst" role="listbox" id="${pre}-lijst" aria-label="Resultaten"${data.includes("data-niveaus") ? ` data-niveau-lijst="hoofd"` : ""}>${inhoud}</div>`;
  return `<div class="${P} ${klas}" id="${pre}" data-${P}${data} role="dialog" aria-modal="false" aria-labelledby="${pre}-t"><h4 class="sr-only" id="${pre}-t">Commando's</h4><div class="${P}-veld">${ico("zoek")}${chip ? `<span class="${P}-chip" hidden><button type="button" class="${P}-chipknop" aria-label="Terug naar alle commando's">${ico("terug")}</button><span class="${P}-chiptekst"></span></span>` : ""}<label class="sr-only" for="${pre}-zoek">Zoeken in pagina's en acties</label><input id="${pre}-zoek" class="${P}-zoek" type="text" role="combobox" aria-expanded="true" aria-controls="${pre}-lijst" aria-autocomplete="list" autocomplete="off" spellcheck="false" placeholder="${plaats}" data-plaats="${plaats}" data-start="${waarde}" value="${waarde}">${veld}${tel ? `<button type="button" class="${P}-sluit" aria-label="Commandopalet sluiten">${ico("x")}</button>` : ""}</div>${voor}${naast ? `<div class="${P}-midden">${lijst}${naast}</div>` : lijst}${LEEG}<div class="${P}-voet">${tel ? "" : HINTS}${voet}<span class="${P}-status" role="status"></span></div></div>`;
};

/** Mini-appkader: bovenbalk met de zoekknop, een gedimde pagina en het palet erop. */
const app = (pre, inhoud, { breed = false, tel = false, klas = "", balk = true, buhne = "" } = {}) =>
  `<div class="${P}-app${breed ? ` ${P}-app-breed` : ""}${tel ? ` ${P}-app-tel` : ""}${klas ? " " + klas : ""}">${
    balk
      ? `<div class="${P}-balk"><span class="${P}-merk">Boekhouder</span><button type="button" class="${P}-trigger" data-${P}-focus="${pre}-zoek" aria-haspopup="dialog" aria-expanded="true" aria-controls="${pre}" aria-keyshortcuts="Control+K">${ico("zoek")}<span>Zoeken</span>${kbd("Ctrl K")}</button></div>`
      : ""
  }<div class="${P}-buhne">${buhne || `<div class="${P}-achter" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>`}${inhoud}</div></div>`;

const LADEN = `<p class="${P}-laden"><span class="spinner" aria-hidden="true"></span>Ook zoeken in relaties en facturen…</p>`;

const staten = [
  st(
    "Geopend met recente items",
    app("nw-commandopalet-s1", palet({ pre: "nw-commandopalet-s1", inhoud: standaard("nw-commandopalet-s1") }), { breed: true }),
    "Leeg zoekveld: de aanbevolen volgende stap, de laatste keuzes (Recent) en de acties. Kies er een en zie hem bovenaan Recent verschijnen. Pijlen en Enter werken; de focus blijft in het zoekveld (`aria-activedescendant`).",
  ),
  st(
    "Typen met resultaten",
    app("nw-commandopalet-s2", palet({ pre: "nw-commandopalet-s2", waarde: "fact", inhoud: standaard("nw-commandopalet-s2", "p-inkoop") }), { breed: true }),
    "Elk woord moet voorkomen, in willekeurige volgorde en zonder accenten. Recent verdwijnt; pagina's en acties staan in eigen groepen met een soortlabel. De telling staat in de voet (`role=status`).",
  ),
  st(
    "Geen resultaat",
    app("nw-commandopalet-s3", palet({ pre: "nw-commandopalet-s3", waarde: "loonstrook", inhoud: standaard("nw-commandopalet-s3") })),
    "Herhaalt de zoekterm en geeft een richting; de combobox meldt `aria-expanded=false`. Esc wist eerst het zoekveld.",
  ),
  st(
    "Laden en uitgeschakeld item",
    app(
      "nw-commandopalet-s4",
      palet({
        pre: "nw-commandopalet-s4",
        waarde: "btw",
        inhoud:
          groep("nw-commandopalet-s4", "p", "Pagina's", "zoek", PAGINAS) +
          groep("nw-commandopalet-s4", "c", "Acties", "altijd", [["btw-voorbereiden", "Btw-aangifte voorbereiden", { soort: "actie", ico: "procent", zoek: "btw aangifte belasting", uit: "U mist het recht ‘Btw-aangifte indienen’." }]]),
      }).replace(`<div class="${P}-leeg"`, `${LADEN}<div class="${P}-leeg"`),
    ),
    "Een asynchrone bron zoekt nog (spinner onder de lijst); de lijst blijft bruikbaar. Een actie zonder recht staat er wel, met `aria-disabled` en de reden via `aria-describedby`.",
  ),
  st(
    "Telefoon: schermvullend",
    app("nw-commandopalet-s5", palet({ pre: "nw-commandopalet-s5", tel: true, inhoud: standaard("nw-commandopalet-s5") }), { tel: true, balk: false }),
    "Onder 600 px vult het palet het scherm: zoekveld bovenaan, sluitknop van 44 px, rijen van 52 px en geen toetshints. Het toetsenbord van het toestel blijft de lijst niet bedekken, want alleen de lijst scrolt.",
  ),
];

// ---------- Varianten ----------
const pv = (n) => `${V}-v${n}`;

const VOORBEELD = [
  ["facturen", "Facturen", { sub: "Verkoop", zoek: "verkoop debiteuren", v: ["14 facturen open, waarvan 4 vervallen.", "€ 12.450,00", "Openstaand", ".35 .5 .42 .7 .6 .9"] }],
  ["inkoop", "Inkoopfacturen", { ico: "inkoop", sub: "Inkoop", zoek: "crediteuren kosten", v: ["6 facturen wachten op betaling.", "€ 3.218,75", "Te betalen", ".6 .45 .52 .4 .58 .5"] }],
  ["bank", "Bankmutaties", { ico: "bank", sub: "Bank", zoek: "afschrift", v: ["9 mutaties nog niet gekoppeld.", "€ 8.312,40", "Banksaldo", ".5 .55 .48 .62 .7 .66"] }],
  ["btw", "Btw-aangifte", { ico: "procent", sub: "Belasting", zoek: "belasting", v: ["3e kwartaal: concept klaar om te controleren.", "€ 2.604,10", "Te betalen btw", ".3 .4 .38 .5 .45 .62"] }],
  ["relaties", "Relaties", { ico: "mensen", zoek: "klant leverancier", v: ["128 relaties, 3 zonder btw-id.", "128", "Relaties", ".6 .62 .66 .7 .72 .78"] }],
];
const vbPaneel = `<div class="${V}-voorbeeld" data-voorbeeld aria-hidden="true"><div class="${V}-vb-inhoud"><p class="${V}-vb-label" data-v="label">Openstaand</p><p class="big-amount" data-v="cijfer">€ 12.450,00</p><p class="${V}-vb-tekst" data-v="tekst">14 facturen open, waarvan 4 vervallen.</p><div class="${V}-balken">${"<i></i>".repeat(6)}</div></div></div>`;

const BESTAND = [
  ["bewaren", "Bewaren", { soort: "actie", ico: "bewaar", zoek: "opslaan", toets: kbd("Ctrl") + kbd("S") }],
  ["bewaren-als", "Bewaren als…", { soort: "actie", ico: "bewaar", zoek: "opslaan export", toets: kbd("Ctrl") + kbd("⇧") + kbd("S") }],
  ["openen", "Openen…", { soort: "actie", ico: "map", zoek: "importeren", toets: kbd("Ctrl") + kbd("O") }],
  ["afdrukken", "Afdrukken", { soort: "actie", ico: "printer", zoek: "print" }],
];
const HULP = [["sneltoetsen", "Sneltoetsen tonen", { soort: "actie", ico: "toets", zoek: "hulp toetsen", toets: kbd("?") }]];

const RELATIES = [
  ["molen", "Bakkerij De Molen", { ico: "mensen", sub: "Klant · € 1.250,00 open", zoek: "klant" }],
  ["dijk", "Installatiebedrijf Van Dijk", { ico: "mensen", sub: "Leverancier · € 640,00 te betalen", zoek: "leverancier" }],
  ["noorderlicht", "Studio Noorderlicht", { ico: "mensen", sub: "Klant · niets open", zoek: "klant" }],
  ["jansen", "Fietsenmaker Jansen", { ico: "mensen", sub: "Klant · € 89,95 open", zoek: "klant" }],
  ["hoek", "Drukkerij De Hoek", { ico: "mensen", sub: "Leverancier · niets open", zoek: "leverancier" }],
];

const thuis = `<div class="${V}-thuis"><h5>Overzicht</h5><div class="card compact"><p class="${V}-vb-label">Openstaande facturen</p><p class="big-amount">€ 12.450,00</p></div><div class="card compact"><p class="${V}-vb-label">Banksaldo</p><p class="big-amount">€ 8.312,40</p></div></div>`;

const v5 = (() => {
  const pre = pv(5);
  const pal = palet({ pre, tel: true, inhoud: standaard(pre) });
  return `<div class="${P}-app ${P}-app-tel ${V}-telblad"><div class="${P}-balk"><span class="${P}-merk">Overzicht</span><button type="button" class="${P}-sluit ${V}-open" aria-haspopup="dialog" aria-expanded="true" aria-controls="${pre}" aria-label="Zoeken of een commando uitvoeren">${ico("zoek")}</button></div><div class="${P}-buhne">${thuis}<p class="${V}-toast" role="status"></p><div class="${V}-blad"><span class="${V}-greep" aria-hidden="true"></span>${pal}</div><div class="${V}-scrim" aria-hidden="true"></div></div></div>`;
})();

const v6 = (() => {
  const pre = pv(6);
  const ai = `<div class="${V}-ai" data-stand="rust"><div data-deel="rust"><button type="button" class="ai-btn ${V}-aiknop">${ico("ai")}Zoeken in gewone taal met AI</button><span class="${V}-ai-uitleg">AI maakt van uw zin een zoekterm; u kiest zelf het scherm.</span></div><div data-deel="bezig" role="status"><span class="${V}-ai-balk" aria-hidden="true"></span>AI leest uw zin…</div><div data-deel="voorstel"><p class="${V}-ai-kop"><span class="badge badge-info">${ico("ai")}AI-voorstel</span>Zoeken op: <strong>facturen</strong></p><p class="${V}-ai-uitleg">AI noemt de periode 1 t/m 31 oktober 2026. Het commandopalet past geen periode toe. Overnemen zet de zoekterm in het zoekveld; u kiest zelf het scherm, met Enter of een klik.</p><div class="${V}-ai-knoppen"><button type="button" class="btn btn-primary" data-ai="over">Overnemen</button><button type="button" class="btn btn-text" data-ai="weg">Negeren</button></div></div></div>`;
  return app(pre, palet({ pre, waarde: "openstaande facturen van oktober", inhoud: standaard(pre), voor: ai, klas: `${V}-aipalet` }));
})();

const v8 = (() => {
  const pre = pv(8);
  const hoofd =
    groep(pre, "r", "Recent", "leeg", RECENT, { recent: true }) +
    groep(pre, "z", "Zoeken in", "altijd", [["relaties-zoek", "Relaties…", { ico: "mensen", sub: "128 klanten en leveranciers", zoek: "klant leverancier", niveau: "relaties" }]]) +
    groep(pre, "p", "Pagina's", "zoek", PAGINAS) +
    groep(pre, "c", "Acties", "altijd", ACTIES.slice(0, 3));
  const rel = `<div class="${P}-lijst" role="listbox" id="${pre}-rel" aria-label="Relaties" data-niveau-lijst="relaties" data-plaats="Zoek…" hidden>${groep(pre, "x", "Relaties", "altijd", RELATIES)}</div>`;
  const pal = palet({ pre, tel: true, chip: true, inhoud: hoofd, data: " data-niveaus", klas: `${V}-lagen` }).replace(`${LEEG}`, `${rel}${LEEG}`);
  return app(pre, pal, { tel: true, balk: false });
})();

export const varianten = [
  va(
    "Glijdende markering",
    app(pv(1), palet({ pre: pv(1), inhoud: `<span class="${V}-glijder" aria-hidden="true"></span>` + standaard(pv(1)), klas: `${V}-glij` }), { breed: true }),
    "Eén markering glijdt met de pijltjes of de aanwijzer van optie naar optie (alleen transform), zodat het oog de keuze volgt. Het venster heeft een dunne rand in de blauwe familie. Kies iets: het schuift bovenaan Recent.",
  ),
  va(
    "Getrapt verschijnen",
    app(pv(2), palet({ pre: pv(2), data: " data-trap", inhoud: standaard(pv(2)), klas: `${V}-trap` })),
    "Bij elke toetsaanslag komen de treffers kort na elkaar op (25 ms per rij, hoogstens acht), zodat zichtbaar is dat de lijst opnieuw is gefilterd. De focuslijn onder het zoekveld groeit vanuit links.",
  ),
  va(
    "Treffers oplichten",
    app(pv(3), palet({ pre: pv(3), waarde: "bank", data: " data-markeer", inhoud: standaard(pv(3)), klas: `${V}-markeer`, veld: `<span class="${V}-teller" aria-hidden="true"></span>` })),
    "De gevonden letters krijgen een zachte onderstreping die van links aanloopt, en een teller in het zoekveld telt mee. De telling staat voor schermlezers ook in de voet.",
  ),
  va(
    "Telefoon: blad van onderen",
    v5,
    "Op de telefoon schuift het palet als volledig blad omhoog (450 ms, alleen transform). Sluiten met de knop, Esc of een keuze laat het blad zakken en zet de focus terug op de zoekknop; een keuze verschijnt als korte melding.",
  ),
  va(
    "Voorbeeldpaneel",
    app(pv(4), palet({ pre: pv(4), inhoud: groep(pv(4), "p", "Pagina's", "altijd", VOORBEELD), naast: vbPaneel, klas: `${V}-split` }), { breed: true }),
    "Naast de lijst staat een voorbeeld van de actieve pagina met het kerncijfer en een kleine trend; het wisselt zacht mee met de pijltjes. Onder 620 px komt het voorbeeld onder de lijst. Het paneel is decoratief (`aria-hidden`); de optie zelf blijft de bron.",
  ),
  va(
    "Zoeken in gewone taal",
    v6,
    "Een zin vindt niets; de AI-knop maakt er een zoekterm van. AI stelt alleen voor: Overnemen zet de term in het zoekveld en de gebruiker kiest zelf het scherm. Tijdens het lezen loopt een rustige lichtbalk (alleen zolang het bezig is).",
  ),
  va(
    "Levende toetsenhints",
    app(pv(7), palet({ pre: pv(7), data: " data-toetsen", inhoud: groep(pv(7), "b", "Bestand", "altijd", BESTAND) + groep(pv(7), "h", "Hulp", "altijd", HULP), klas: `${V}-toetsen` })),
    "Sneltoetsen staan als toetsen naast de acties, en de toetsen in de voet geven mee als u ze echt indrukt (pijlen, Enter, Esc). Opnieuw afspelen speelt ↓ ↓ ↑ voor. Alleen sneltoetsen die in de app bestaan.",
  ),
  va(
    "Telefoon: gelaagde commando's",
    v8,
    "Schermvullend op de telefoon. Kies Relaties…: het zoekveld krijgt een label en de lijst schuift naar de relaties. Backspace in een leeg veld, Esc of de terugknop in het label gaat een laag terug.",
  ),
];

export const sectie = {
  titel: "Commandopalet",
  doel: "Een venster dat met Ctrl+K of Cmd+K opent en pagina's en acties zoekt en uitvoert, volledig met het toetsenbord. Nog geen component in packages/ui; nu twee eigen bouwsels met elk een eigen test: `apps/web/src/app/Commandopalet.tsx` (383 regels, met `CommandopaletAi.tsx`) en `apps/mobiel/src/Commandopalet.tsx` (186 regels, met recent en vastgezet).",
  props: [
    ["open", "boolean", "Of het palet open is (beheerd)."],
    ["onOpenChange", "(open: boolean) => void", "Sluiten met Esc, de sluitknop of een keuze; de focus gaat terug naar de knop die het opende."],
    ["items", "{ id; label; soort; groep?; icoon?; trefwoorden?; sneltoets?; uitgeschakeld?: string; onKies }[]", "Pagina's en acties. `uitgeschakeld` is de reden en wordt getoond; een actie zonder recht staat er alleen als de reden helpt."],
    ["groepen", "{ id; titel; toon: 'altijd' | 'leeg' | 'zoek' }[]", "Volgorde en zichtbaarheid van de groepen, bijvoorbeeld Recent alleen bij een leeg zoekveld."],
    ["recent", "string[]", "Ids van de laatste keuzes (hoogstens vijf), nieuwste eerst; het palet zet een keuze vooraan."],
    ["laden", "boolean", "Een asynchrone bron zoekt nog; toont de laadregel onder de lijst zonder de lijst te blokkeren."],
    ["leegTekst", "(zoek: string) => ReactNode", "Tekst bij geen resultaat; standaard ‘Geen pagina of actie gevonden voor …’."],
    ["aanvulling", "ReactNode", "Slot boven de lijst, bijvoorbeeld voor Zoeken in gewone taal met AI (A27)."],
    ["sneltoets", "string", "De globale sneltoets; standaard Ctrl+K en Cmd+K, niet tijdens typen in een invoerveld."],
    ["Toetsenbord", "↑ ↓ Home End Enter Esc Backspace", "Combobox met `aria-activedescendant` op een listbox met groepen; Esc wist eerst het veld en sluit daarna; Backspace in een leeg veld gaat een laag terug."],
  ],
  staten,
  verbeterpunten: [
    "Web en mobiel bouwen elk een eigen palet met eigen zoeklogica (`filterPaletItems` en `bevatEen`); één component met één normalisatie geeft overal dezelfde treffers.",
    "Groepen, recente keuzes en uitgeschakelde items met reden zitten nu alleen in één van beide bouwsels; standaardiseren brengt ze naar elke plek met dezelfde ARIA-opbouw.",
    "De telefoonvorm (schermvullend, sluitknop, rijen van 52 px) en het AI-slot worden één keer goed gebouwd in plaats van per app.",
  ],
};

export const css = `
.states > .state:has(.${P}-app-breed), .im-grid > .im-state:has(.${P}-app-breed) { grid-column: 1 / -1; }
.im-podium > .${P}-app { flex: 1 1 100%; }
.${P}-ico { width: 18px; height: 18px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.${P}-app { container: nwcp / inline-size; position: relative; width: 100%; min-width: 0; border: 1px solid var(--outline-variant); border-radius: 12px; overflow: hidden; background: var(--surface); }
.${P}-balk { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 52px; padding: 4px 8px 4px 14px; border-bottom: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.${P}-merk { min-width: 0; font-weight: 700; font-size: .9rem; color: var(--primary); }
.${P}-trigger { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; min-width: 0; padding: 0 8px 0 10px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); color: var(--on-surface-variant); font: inherit; font-size: .85rem; cursor: pointer; }
.${P}-trigger:hover { border-color: var(--outline); }
.${P}-buhne { position: relative; padding: 18px 16px; }
.${P}-buhne::before { content: ""; position: absolute; inset: 0; z-index: 1; background: rgba(11,28,48,.2); }
.${P}-achter { position: absolute; inset: 16px; display: grid; gap: 12px; align-content: start; }
.${P}-achter i { display: block; height: 14px; border-radius: 4px; background: var(--surface-high); }
.${P}-achter i:nth-child(1) { width: 40%; height: 22px; } .${P}-achter i:nth-child(3) { width: 80%; } .${P}-achter i:nth-child(5) { width: 60%; }
.${P} { position: relative; z-index: 2; display: flex; flex-direction: column; width: 100%; max-width: 580px; margin: 0 auto; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface-lowest); box-shadow: 0 18px 40px rgba(12,25,56,.18); overflow: hidden; text-align: left; }
.${P}-veld { position: relative; display: flex; align-items: center; gap: 10px; padding: 0 6px 0 14px; border-bottom: 1px solid var(--outline-variant); color: var(--on-surface-variant); }
.${P}-veld:focus-within { box-shadow: inset 0 -2px 0 var(--secondary); }
.${P}-zoek { flex: 1; min-width: 0; min-height: 52px; border: 0; background: transparent; color: var(--on-surface); font: inherit; font-size: 1rem; }
.${P}-zoek:focus-visible { outline: none; }
.${P}-zoek::placeholder { color: var(--on-surface-variant); }
.${P}-lijst { position: relative; max-height: 300px; overflow-y: auto; overscroll-behavior: contain; padding: 2px 6px 6px; }
.${P}-lijst.${P}-niets { padding: 0; }
.${P}-groep[hidden], .${P}-optie[hidden], .${P}-leeg[hidden], .${P}-lijst[hidden], .${P}-chip[hidden] { display: none; }
.${P}-kop { padding: 10px 10px 4px; font-size: .7rem; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: var(--on-surface-variant); }
.${P}-optie { position: relative; display: flex; align-items: center; gap: 10px; min-height: 44px; padding: 6px 10px; border-radius: 8px; color: var(--on-surface); cursor: pointer; isolation: isolate; }
.${P}-optie[aria-selected="true"] { background: var(--surface-container); box-shadow: inset 3px 0 0 var(--primary); }
.${P}-optie[aria-disabled="true"] { cursor: not-allowed; color: var(--on-surface-variant); }
.${P}-ic { display: grid; place-items: center; width: 30px; height: 30px; flex: none; border-radius: 8px; background: var(--surface-low); color: var(--primary); }
.${P}-optie[aria-disabled="true"] .${P}-ic { color: var(--on-surface-variant); background: var(--surface); }
.${P}-tekst { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.${P}-label { overflow-wrap: anywhere; }
.${P}-sub, .${P}-reden { font-size: .76rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.${P}-reden { display: flex; align-items: center; gap: 4px; color: var(--aandacht-tekst); }
.${P}-reden .${P}-ico { width: 13px; height: 13px; }
.${P}-soort { flex: none; padding: 2px 7px; border-radius: 4px; background: var(--surface-high); color: var(--on-surface-variant); font-size: .64rem; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; }
.${P}-aanbevolen { background: var(--primary); color: #fff; }
.${P}-verder { width: 16px; height: 16px; color: var(--on-surface-variant); }
.${P}-kbd { display: inline-grid; place-items: center; min-width: 22px; height: 22px; padding: 0 5px; border: 1px solid var(--outline-variant); border-bottom-width: 2px; border-radius: 5px; background: var(--surface-lowest); color: var(--on-surface); font: 600 .68rem/1 var(--mono); }
.${P}-toetsen { display: flex; gap: 3px; flex: none; }
.${P}-voet { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px 12px; min-height: 40px; padding: 7px 12px; border-top: 1px solid var(--outline-variant); background: var(--surface-low); font-size: .76rem; color: var(--on-surface-variant); }
.${P}-hints { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; }
.${P}-hints > span { margin-right: 6px; }
.${P}-status { color: var(--primary); font-weight: 600; overflow-wrap: anywhere; }
.${P}-leeg { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 22px 16px; text-align: center; color: var(--on-surface-variant); font-size: .86rem; }
.${P}-leeg p { margin: 0; overflow-wrap: anywhere; }
.${P}-leeg strong { color: var(--on-surface); }
.${P}-leeg-ico { width: 28px; height: 28px; margin-bottom: 4px; color: var(--outline); }
.${P}-laden { display: flex; align-items: center; gap: 10px; margin: 0; padding: 10px 16px; border-top: 1px solid var(--outline-variant); color: var(--on-surface-variant); font-size: .84rem; }
.${P}-sluit { position: relative; display: grid; place-items: center; width: 44px; height: 44px; flex: none; border: 0; border-radius: 8px; background: transparent; color: var(--on-surface-variant); cursor: pointer; }
.${P}-sluit:hover { background: var(--surface-low); }
.${P}-chip { display: inline-flex; align-items: center; gap: 2px; flex: none; max-width: 45%; padding: 2px 8px 2px 2px; border: 1px solid var(--info-rand); border-radius: 999px; background: var(--info-vlak); color: var(--info-tekst); font-size: .8rem; font-weight: 600; }
.${P}-chiptekst { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.${P}-chipknop { position: relative; display: grid; place-items: center; width: 28px; height: 28px; border: 0; border-radius: 50%; background: transparent; color: inherit; cursor: pointer; }
.${P}-chipknop::after { content: ""; position: absolute; inset: -8px; }
.${P}-chipknop .${P}-ico { width: 15px; height: 15px; }
.${P}-midden { display: grid; grid-template-columns: minmax(0, 1fr); }
@container nwcp (max-width: 479px) {
  .${P}-buhne { padding: 0; }
  .${P}-buhne::before, .${P}-achter { display: none; }
  .${P} { max-width: none; border: 0; border-radius: 0; box-shadow: none; }
  .${P}-hints { display: none; }
  .${P}-trigger .${P}-kbd { display: none; }
  .${P}-voet:has(.${P}-status:empty) { min-height: 0; padding: 0; border: 0; }
  .${P}-optie { display: grid; grid-template-columns: 30px minmax(0, 1fr) auto; column-gap: 10px; row-gap: 3px; align-items: center; }
  .${P}-ic { grid-row: span 2; }
  .${P}-soort, .${P}-toetsen { grid-column: 2; justify-self: start; }
  .${P}-verder { grid-column: 3; grid-row: 1 / span 2; }
}
.${P}-app-tel { max-width: 340px; margin: 0 auto; border-radius: 26px; }
.${P}-app-tel:not(:has(.${P}-balk))::before { content: ""; display: block; width: 56px; height: 5px; margin: 9px auto 3px; border-radius: 3px; background: var(--outline-variant); }
.${P}-app-tel .${P}-buhne { padding: 0; }
.${P}-app-tel .${P} { min-height: 460px; }
.${P}-app-tel .${P}-lijst { flex: 1; max-height: 380px; }
.${P}-app-tel .${P}-optie { min-height: 52px; }
.${P}-app-tel .${P}-voet { min-height: 0; padding: 0; border: 0; }
.${P}-app-tel .${P}-status:not(:empty) { padding: 8px 12px; }
/* 1 Glijdende markering */
.${V}-glij { border-color: transparent; background: linear-gradient(var(--surface-lowest), var(--surface-lowest)) padding-box, linear-gradient(135deg, #c3d1fb, #316bf3 45%, #c4c5d5 85%) border-box; }
.${V}-glij .${P}-optie[aria-selected="true"] { background: transparent; box-shadow: none; }
.${V}-glij .${P}-optie[aria-selected="true"] .${P}-ic { background: var(--surface-lowest); }
.${V}-glijder { position: absolute; top: 0; left: 6px; right: 6px; z-index: 0; height: 44px; border-radius: 8px; background: linear-gradient(90deg, #dfe8ff, var(--surface-container)); box-shadow: inset 3px 0 0 var(--primary); opacity: 0; pointer-events: none; transition: transform .34s cubic-bezier(.2,.8,.2,1), opacity .2s; }
/* 2 Getrapt verschijnen */
.${V}-trap .${P}-veld { box-shadow: none !important; }
.${V}-trap .${P}-veld::after { content: ""; position: absolute; left: 0; right: 0; bottom: -1px; height: 2px; background: linear-gradient(90deg, #00288e, #316bf3, #7c3aed); transform: scaleX(.04); transform-origin: left; transition: transform .5s cubic-bezier(.2,.8,.2,1); }
.${V}-trap .${P}-veld:focus-within::after { transform: scaleX(1); }
.${V}-in .${P}-optie:not([hidden]) { animation: ${V}-op .34s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(var(--i, 0) * 25ms); }
@keyframes ${V}-op { from { opacity: 0; transform: translateY(6px); } }
/* 3 Treffers oplichten */
.${V}-m { position: relative; z-index: 0; background: none; color: var(--primary); font-weight: 700; }
.${V}-m::after { content: ""; position: absolute; left: -1px; right: -1px; bottom: .05em; z-index: -1; height: .42em; border-radius: 2px; background: rgba(49,107,243,.24); transform-origin: left; animation: ${V}-streep .45s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${V}-streep { from { transform: scaleX(0); } }
.${V}-teller { flex: none; padding: 2px 8px; border-radius: 999px; background: var(--surface-container); color: var(--primary); font-size: .74rem; font-weight: 700; white-space: nowrap; }
.${V}-teller:empty { display: none; }
.${V}-tik { animation: ${V}-tik .4s cubic-bezier(.2,.8,.2,1); }
@keyframes ${V}-tik { 40% { transform: scale(1.12); } }
/* 4 Voorbeeldpaneel */
.${V}-split { max-width: 860px; }
.${V}-voorbeeld { padding: 16px; border-top: 1px solid var(--outline-variant); background: linear-gradient(180deg, var(--surface-low), var(--surface-lowest)); }
.${V}-vb-label { margin: 0 0 2px; font-size: .74rem; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; color: var(--on-surface-variant); }
.${V}-vb-tekst { margin: 6px 0 12px; color: var(--on-surface-variant); font-size: .85rem; }
.${V}-balken { display: flex; align-items: flex-end; gap: 6px; height: 56px; }
.${V}-balken i { flex: 1; height: 100%; border-radius: 4px 4px 0 0; background: linear-gradient(180deg, #316bf3, #00288e); opacity: .75; transform-origin: bottom; transform: scaleY(var(--h, .5)); transition: transform .5s cubic-bezier(.2,.8,.2,1); }
.${V}-wissel { animation: ${V}-wissel .36s cubic-bezier(.2,.8,.2,1); }
@keyframes ${V}-wissel { from { opacity: .2; transform: translateY(4px); } }
@container nwcp (min-width: 620px) {
  .${V}-split .${P}-midden { grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); }
  .${V}-split .${V}-voorbeeld { border-top: 0; border-left: 1px solid var(--outline-variant); }
}
/* 5 Telefoon: blad */
.${V}-telblad .${P}-buhne { min-height: 520px; overflow: hidden; }
.${V}-thuis { display: grid; gap: 10px; padding: 14px; }
.${V}-thuis h5 { margin: 0; font-size: 1rem; }
.${V}-toast { position: absolute; left: 12px; right: 12px; bottom: 12px; z-index: 1; margin: 0; padding: 10px 12px; border: 1px solid var(--info-rand); border-radius: 10px; background: var(--info-vlak); color: var(--info-tekst); font-size: .84rem; font-weight: 600; transition: opacity .3s, transform .3s cubic-bezier(.2,.8,.2,1); }
.${V}-toast:empty { opacity: 0; transform: translateY(8px); padding: 0; border: 0; }
.${V}-scrim { position: absolute; inset: 0; z-index: 2; background: rgba(11,28,48,.28); transition: opacity .38s; }
.${V}-blad { position: absolute; inset: 22px 0 0; z-index: 3; display: flex; flex-direction: column; border-radius: 18px 18px 0 0; background: var(--surface-lowest); box-shadow: 0 -10px 30px rgba(12,25,56,.16); transition: transform .45s cubic-bezier(.2,.8,.2,1); }
.${V}-blad.${V}-dicht { transform: translateY(104%); visibility: hidden; transition: transform .38s cubic-bezier(.4,0,.6,1), visibility 0s .38s; }
.${V}-blad.${V}-dicht + .${V}-scrim { opacity: 0; pointer-events: none; }
.${V}-greep { display: block; width: 40px; height: 4px; margin: 8px auto 2px; border-radius: 2px; background: var(--outline-variant); }
.${V}-blad .${P} { flex: 1; min-height: 0; border: 0; border-radius: 0; box-shadow: none; background: transparent; }
.${V}-blad .${P}-lijst { flex: 1; min-height: 0; max-height: none; }
/* 6 Gewone taal */
.${V}-ai { position: relative; margin: 8px 10px 0; padding: 10px 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: linear-gradient(135deg, #f4f7ff, #f7f5ff); overflow: hidden; font-size: .84rem; }
.${V}-ai [data-deel] { display: none; }
.${V}-ai[data-stand="rust"] [data-deel="rust"], .${V}-ai[data-stand="bezig"] [data-deel="bezig"] { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; }
.${V}-ai[data-stand="voorstel"] [data-deel="voorstel"] { display: block; }
.${V}-ai .ai-btn .${P}-ico, .${V}-ai .badge .${P}-ico { width: 15px; height: 15px; }
.${V}-ai-uitleg { margin: 0; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.${V}-ai-kop { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 8px; margin: 0 0 4px; }
.${V}-ai-knoppen { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
.${V}-ai-balk { position: absolute; inset: auto 0 0; height: 2px; overflow: hidden; }
.${V}-ai-balk::after { content: ""; position: absolute; inset: 0; width: 40%; background: linear-gradient(90deg, transparent, #316bf3, #7c3aed, transparent); animation: ${V}-lees 1.3s cubic-bezier(.4,0,.6,1) infinite; }
@keyframes ${V}-lees { from { transform: translateX(-100%); } to { transform: translateX(260%); } }
.${V}-aipalet .${P}-leeg { padding: 14px 16px; }
/* 7 Toetsenhints */
.${V}-toetsen .${P}-kbd { position: relative; min-width: 26px; height: 26px; border-color: #b9c3dc; border-bottom-width: 3px; background: linear-gradient(180deg, #fff, #f1f4fb); transition: transform .12s; }
.${V}-toetsen .${P}-kbd::after { content: ""; position: absolute; inset: -1px; border-radius: 5px; background: rgba(49,107,243,.22); opacity: 0; }
.${V}-druk { animation: ${V}-druk .38s cubic-bezier(.2,.8,.2,1); }
.${V}-druk::after { animation: ${V}-gloed .5s ease-out; }
@keyframes ${V}-druk { 25% { transform: translateY(2px); } }
@keyframes ${V}-gloed { 20% { opacity: 1; } }
/* 8 Gelaagd */
.${V}-vooruit .${P}-optie:not([hidden]) { animation: ${V}-rechts .36s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(var(--i, 0) * 18ms); }
.${V}-achteruit .${P}-optie:not([hidden]) { animation: ${V}-links .36s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${V}-rechts { from { opacity: 0; transform: translateX(22px); } }
@keyframes ${V}-links { from { opacity: 0; transform: translateX(-22px); } }
@media (prefers-reduced-motion: reduce) { .${V}-glijder, .${V}-balken i, .${V}-blad, .${V}-toast { transition: none; } }
`;

/* Gedrag van alle paletten in de catalogus: één set gedelegeerde handlers, geen globals. */
function motor(P, V) {
  const R = "[data-" + P + "]";
  const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLocaleLowerCase("nl-NL");
  const zoekVan = (p) => p.querySelector("." + P + "-zoek");
  const lijstVan = (p) => p.querySelector("[role=listbox]:not([hidden])");
  const zichtbaar = (p) => [...lijstVan(p).querySelectorAll("[role=option]")].filter((o) => !o.hidden && !o.parentElement.hidden);
  const actief = (p) => lijstVan(p).querySelector("[role=option][aria-selected=true]");
  const meld = (p, t) => { const s = p.querySelector("." + P + "-status"); if (s) s.textContent = t; };
  const stuur = (p, naam, detail) => p.dispatchEvent(new CustomEvent(P + "-" + naam, { bubbles: true, detail }));
  const herstart = (el, k) => { el.classList.remove(k); void el.offsetWidth; el.classList.add(k); };
  let teller = 0;

  function zet(p, o, zonderScroll) {
    const inp = zoekVan(p), l = lijstVan(p);
    if (!o) {
      l.querySelectorAll("[aria-selected=true]").forEach((x) => x.setAttribute("aria-selected", "false"));
      inp.removeAttribute("aria-activedescendant");
      stuur(p, "actief", null);
      return;
    }
    // Eerst meten, dan schrijven: geen geforceerde layout tussen de schrijfbeurten.
    let naarTop = null;
    if (!zonderScroll) {
      const boven = o.offsetTop, onder = boven + o.offsetHeight;
      if (boven - 30 < l.scrollTop) naarTop = Math.max(0, boven - 30);
      else if (onder > l.scrollTop + l.clientHeight) naarTop = onder - l.clientHeight + 6;
    }
    l.querySelectorAll("[aria-selected=true]").forEach((x) => x.setAttribute("aria-selected", "false"));
    o.setAttribute("aria-selected", "true");
    inp.setAttribute("aria-activedescendant", o.id);
    if (naarTop !== null) l.scrollTop = naarTop;
    stuur(p, "actief", o);
  }

  function markeer(o, w) {
    const el = o.querySelector("." + P + "-label");
    const orig = (el.dataset.orig ??= el.textContent);
    const klein = orig.toLocaleLowerCase("nl-NL");
    const aan = new Array(orig.length).fill(false);
    for (const x of w) {
      let i = klein.indexOf(x);
      while (i >= 0) { for (let k = i; k < i + x.length; k++) aan[k] = true; i = klein.indexOf(x, i + x.length); }
    }
    el.textContent = "";
    for (let i = 0; i < orig.length; ) {
      let j = i;
      while (j < orig.length && aan[j] === aan[i]) j++;
      const stuk = orig.slice(i, j);
      if (aan[i]) { const m = document.createElement("mark"); m.className = V + "-m"; m.textContent = stuk; el.append(m); } else el.append(stuk);
      i = j;
    }
  }

  function filter(p, opnieuw, stil, zonderScroll) {
    const inp = zoekVan(p), l = lijstVan(p);
    const w = norm(inp.value.trim()).split(" ").filter(Boolean);
    let n = 0;
    l.querySelectorAll("." + P + "-groep").forEach((g) => {
      const toon = g.dataset.toon || "altijd";
      const aan = toon === "altijd" || (toon === "leeg") === (w.length === 0);
      let z = 0;
      g.querySelectorAll("[role=option]").forEach((o) => {
        const raak = aan && w.every((x) => norm(o.dataset.t).includes(x));
        o.hidden = !raak;
        if (raak) o.style.setProperty("--i", String(Math.min(z++, 8)));
        if (p.hasAttribute("data-markeer")) markeer(o, raak ? w : []);
      });
      g.hidden = z === 0;
      n += z;
    });
    const leeg = p.querySelector("." + P + "-leeg");
    if (leeg) { leeg.hidden = n > 0; const t = leeg.querySelector("." + P + "-term"); if (t) t.textContent = inp.value.trim(); }
    l.classList.toggle(P + "-niets", n === 0);
    inp.setAttribute("aria-expanded", String(n > 0));
    if (!stil) meld(p, w.length ? (n === 0 ? "Geen resultaat" : n === 1 ? "1 resultaat" : n + " resultaten") : "");
    const z = zichtbaar(p), nu = actief(p);
    zet(p, !opnieuw && nu && z.includes(nu) ? nu : z[0], zonderScroll);
    if (p.hasAttribute("data-trap") && !stil) herstart(l, V + "-in");
    stuur(p, "gefilterd", { n, q: w.length });
  }

  function recent(p, o) {
    const g = lijstVan(p).querySelector("." + P + "-groep[data-recent]");
    if (!g) return;
    const c = o.cloneNode(true);
    g.querySelectorAll("[role=option]").forEach((x) => { if (x.dataset.sleutel === o.dataset.sleutel) x.remove(); });
    c.id = o.id.replace(/-r\d+$/, "") + "-r" + ++teller;
    c.setAttribute("aria-selected", "false");
    g.querySelector("." + P + "-kop").after(c);
    [...g.querySelectorAll("[role=option]")].slice(4).forEach((x) => x.remove());
  }

  function kies(p, o) {
    if (!o) return;
    const label = o.querySelector("." + P + "-label").textContent;
    if (o.getAttribute("aria-disabled") === "true") {
      const r = o.querySelector("." + P + "-reden");
      meld(p, "Niet beschikbaar. " + (r ? r.textContent : ""));
      return;
    }
    if (o.dataset.niveau) { wissel(p, p.querySelector('[data-niveau-lijst="' + o.dataset.niveau + '"]'), label); return; }
    recent(p, o);
    zoekVan(p).value = "";
    filter(p, true, true);
    meld(p, "Gekozen: " + label + " (voorbeeld; hier opent niets).");
    stuur(p, "gekozen", label);
  }

  function wissel(p, naar, label) {
    const van = lijstVan(p), inp = zoekVan(p), chip = p.querySelector("." + P + "-chip");
    if (!naar || naar === van) return false;
    const vooruit = naar.dataset.niveauLijst !== "hoofd";
    van.hidden = true;
    naar.hidden = false;
    naar.classList.remove(V + "-vooruit", V + "-achteruit");
    void naar.offsetWidth;
    naar.classList.add(vooruit ? V + "-vooruit" : V + "-achteruit");
    inp.setAttribute("aria-controls", naar.id);
    inp.placeholder = naar.dataset.plaats || inp.dataset.plaats;
    if (chip) { chip.hidden = !vooruit; chip.querySelector("." + P + "-chiptekst").textContent = label.replace("…", ""); }
    inp.value = "";
    filter(p, true, true);
    meld(p, vooruit ? label.replace("…", "") + ": typ om te zoeken. Backspace gaat terug." : "Terug naar alle commando's.");
    inp.focus({ preventScroll: true });
    return true;
  }
  const terug = (p) => wissel(p, p.querySelector('[data-niveau-lijst="hoofd"]'), "");

  function blad(app, open) {
    const b = app.querySelector("." + V + "-blad"), knop = app.querySelector("." + V + "-open");
    b.classList.toggle(V + "-dicht", !open);
    b.inert = !open;
    knop.setAttribute("aria-expanded", String(open));
    (open ? zoekVan(b) : knop).focus({ preventScroll: true });
  }

  document.addEventListener("keydown", (e) => {
    const inp = e.target.closest && e.target.closest("." + P + "-zoek");
    if (!inp) return;
    const p = inp.closest(R), z = zichtbaar(p), nu = actief(p), i = z.indexOf(nu);
    stuur(p, "toets", e.key);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!z.length) return;
      const d = e.key === "ArrowDown" ? 1 : -1;
      zet(p, i < 0 ? z[d > 0 ? 0 : z.length - 1] : z[(i + d + z.length) % z.length]);
    } else if ((e.key === "Home" || e.key === "End") && z.length) {
      e.preventDefault();
      zet(p, e.key === "Home" ? z[0] : z[z.length - 1]);
    } else if (e.key === "Enter") {
      e.preventDefault();
      kies(p, nu);
    } else if (e.key === "Backspace" && !inp.value) {
      if (terug(p)) e.preventDefault();
    } else if (e.key === "Escape") {
      e.preventDefault();
      if (inp.value) { inp.value = ""; filter(p, true); } else if (!terug(p)) stuur(p, "sluit");
    }
  });
  document.addEventListener("input", (e) => {
    const inp = e.target.closest && e.target.closest("." + P + "-zoek");
    if (inp) filter(inp.closest(R), true);
  });
  document.addEventListener("pointermove", (e) => {
    const o = e.target.closest && e.target.closest(R + " [role=option]");
    if (o && o.getAttribute("aria-selected") !== "true") zet(o.closest(R), o, true);
  }, { passive: true });
  document.addEventListener("mousedown", (e) => {
    if (e.target.closest && e.target.closest(R + " [role=option]")) e.preventDefault();
  });
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!t.closest) return;
    const o = t.closest(R + " [role=option]");
    if (o) { const p = o.closest(R); zet(p, o, true); kies(p, o); return; }
    const s = t.closest(R + " ." + P + "-sluit");
    if (s) { stuur(s.closest(R), "sluit"); return; }
    const c = t.closest("." + P + "-chipknop");
    if (c) { terug(c.closest(R)); return; }
    const open = t.closest("." + V + "-open");
    if (open) { blad(open.closest("." + P + "-app"), open.getAttribute("aria-expanded") !== "true"); return; }
    if (t.closest("." + V + "-scrim")) { blad(t.closest("." + P + "-app"), false); return; }
    const knop = t.closest("." + V + "-aiknop");
    const ai = t.closest("[data-ai]");
    if (knop) {
      const kaart = knop.closest("." + V + "-ai");
      kaart.dataset.stand = "bezig";
      clearTimeout(kaart._wacht);
      kaart._wacht = setTimeout(() => { kaart.dataset.stand = "voorstel"; kaart.querySelector("[data-ai=over]").focus({ preventScroll: true }); }, 1200);
      return;
    }
    if (ai) {
      const p = ai.closest(R), kaart = ai.closest("." + V + "-ai");
      kaart.dataset.stand = "rust";
      if (ai.dataset.ai === "over") {
        const inp = zoekVan(p);
        inp.value = "facturen";
        filter(p, true, true);
        meld(p, "Zoekterm ‘facturen’ overgenomen. U kiest zelf het scherm.");
        inp.focus({ preventScroll: true });
      } else meld(p, "Voorstel genegeerd.");
      return;
    }
    const f = t.closest("[data-" + P + "-focus]");
    if (f) { const inp = document.getElementById(f.getAttribute("data-" + P + "-focus")); if (inp) inp.focus(); }
  });
  document.addEventListener("focusin", (e) => {
    const inp = e.target.closest && e.target.closest("." + P + "-zoek");
    if (inp) { const p = inp.closest(R), nu = actief(p); if (nu) zet(p, nu, true); }
  });

  // Haken voor de varianten.
  function glijd(ps) {
    requestAnimationFrame(() => {
      const m = ps.map((p) => { const g = p.querySelector("." + V + "-glijder"), o = g && actief(p); return o ? { g, h: o.offsetHeight, t: o.offsetTop } : null; });
      m.forEach((x) => { if (x) { x.g.style.opacity = "1"; x.g.style.height = x.h + "px"; x.g.style.transform = "translateY(" + x.t + "px)"; } });
    });
  }
  document.addEventListener(P + "-actief", (e) => {
    const p = e.target, o = e.detail;
    const g = p.querySelector("." + V + "-glijder");
    if (g) {
      // Maten pas lezen als het palet in beeld is geweest, en dan in één leesblok buiten de schrijfbeurten.
      if (!o) g.style.opacity = "0";
      else if (p._gemeten) glijd([p]);
    }
    const v = p.querySelector("[data-voorbeeld]");
    if (v && o && o.dataset.vCijfer && v.dataset.sleutel !== o.dataset.sleutel) {
      const eerste = !v.dataset.sleutel;
      v.dataset.sleutel = o.dataset.sleutel;
      v.querySelector("[data-v=label]").textContent = o.dataset.vLabel;
      v.querySelector("[data-v=cijfer]").textContent = o.dataset.vCijfer;
      v.querySelector("[data-v=tekst]").textContent = o.dataset.vTekst;
      const h = o.dataset.vBalken.split(" ");
      v.querySelectorAll("." + V + "-balken i").forEach((b, k) => b.style.setProperty("--h", h[k]));
      if (!eerste) herstart(v.querySelector("." + V + "-vb-inhoud"), V + "-wissel");
    }
  });
  document.addEventListener(P + "-gefilterd", (e) => {
    const t = e.target.querySelector("." + V + "-teller");
    if (!t) return;
    t.textContent = e.detail.q ? (e.detail.n === 1 ? "1 treffer" : e.detail.n + " treffers") : "";
    herstart(t, V + "-tik");
  });
  document.addEventListener(P + "-toets", (e) => {
    const p = e.target;
    if (!p.hasAttribute("data-toetsen")) return;
    const k = p.querySelector('.' + P + '-voet [data-toets="' + e.detail + '"]');
    if (k) herstart(k, V + "-druk");
  });
  document.addEventListener(P + "-sluit", (e) => {
    const app = e.target.closest("." + P + "-app");
    if (app && app.querySelector("." + V + "-blad")) blad(app, false);
    else meld(e.target, "In de app sluit Esc het palet en gaat de focus terug naar de zoekknop.");
  });
  document.addEventListener(P + "-gekozen", (e) => {
    const app = e.target.closest("." + P + "-app"), b = app && app.querySelector("." + V + "-blad");
    if (!b) return;
    blad(app, false);
    const toast = app.querySelector("." + V + "-toast");
    toast.textContent = "Geopend: " + e.detail + " (voorbeeld)";
    clearTimeout(toast._wacht);
    toast._wacht = setTimeout(() => { toast.textContent = ""; }, 3500);
  });
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll(R).forEach((p) => {
      const app = p.closest("." + P + "-app"), b = app.querySelector("." + V + "-blad");
      if (b) {
        b.classList.add(V + "-dicht");
        setTimeout(() => blad(app, true), 420);
        return;
      }
      const kaart = p.querySelector("." + V + "-ai");
      if (kaart) { kaart.dataset.stand = "rust"; const inp = zoekVan(p); inp.value = inp.dataset.start; filter(p, true, true); meld(p, ""); }
      if (p.hasAttribute("data-trap")) herstart(lijstVan(p), V + "-in");
      if (p.hasAttribute("data-markeer")) filter(p, false, true);
      if (p.hasAttribute("data-toetsen")) {
        ["ArrowDown", "ArrowDown", "ArrowUp"].forEach((k, n) => setTimeout(() => {
          const z = zichtbaar(p), i = z.indexOf(actief(p)), d = k === "ArrowDown" ? 1 : -1;
          zet(p, z[(i + d + z.length) % z.length]);
          stuur(p, "toets", k);
        }, 300 + n * 480));
      }
      if (p.querySelector("." + V + "-glijder")) { const nu = actief(p); if (nu) zet(p, nu, true); }
    });
  });

  // Begintoestand meteen schrijven (geen maten lezen, dus geen verspringen); de glijder wordt pas gemeten
  // als het palet bijna in beeld komt en opnieuw bij elke volgende zichtbaarheid (PERF-10).
  document.querySelectorAll(R).forEach((p) => filter(p, false, true, true));
  const io = new IntersectionObserver((items) => {
    const klaar = items.filter((it) => it.isIntersecting).map((it) => it.target);
    klaar.forEach((p) => { p._gemeten = true; });
    if (klaar.length) glijd(klaar);
  }, { rootMargin: "200px 0px" });
  document.querySelectorAll(R).forEach((p) => io.observe(p));
}

export const js = `(${motor.toString()})(${JSON.stringify(P)}, ${JSON.stringify(V)});`;
