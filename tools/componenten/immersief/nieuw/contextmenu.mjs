// Kandidaat-component Contextmenu (rechtsklik): het menu dat op een tabelrij of bestand opent met rechtsklik of
// Shift+F10, met dezelfde acties als het rijmenu. Nieuw patroon uit de markt; ontwerp, geen implementatie in
// packages/ui (§2.1). Elk menu staat in een afgebakend mini-appkader. Elke rij heeft ook altijd een zichtbare
// menuknop, en op aanraking opent lang drukken hetzelfde als blad van onderen.
import { variant, staat } from "../runtime.mjs";

const P = "nw-contextmenu";
const V = "im-x-contextmenu";

const PAD = {
  oog: "M2 12s4-7 10-7s10 7 10 7s-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6a3 3 0 0 0 0-6z",
  potlood: "M4 20h4L19 9l-4-4L4 16zM14 6l4 4",
  kopie: "M9 9h11v11H9zM5 15V4h11",
  mail: "M3 5h18v14H3zM3 6l9 7l9-7",
  prullenbak: "M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6",
  punten: "M5 12h.01M12 12h.01M19 12h.01",
  slot: "M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3",
};
const ico = (n, k = "") =>
  `<svg class="${P}-ico${k ? " " + k : ""}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${PAD[n]}"/></svg>`;
const code = (n) => n.replace(/`([^`]+)`/g, "<code>$1</code>");
const st = (t, h, n) => staat(t, h, code(n));
const va = (t, h, n) => variant(t, h, code(n));

const RIJEN = [
  ["2026-0041", "Studio Noorderlicht", "€ 605,00"],
  ["2026-0042", "Bakkerij De Molen", "€ 1.234,56"],
  ["2026-0043", "Van Dijk Techniek", "€ 98,40"],
];
const REDEN = "Een concept is nog niet verzonden.";
const BEVESTIG = "Ja, concept definitief verwijderen";

/** Eén menu-item. `o`: ico, uit (reden), gevaar, zeker, letter, hl. */
const item = (pre, sleutel, label, o = {}) => {
  const id = `${pre}-i-${sleutel}`;
  const klas = [`${P}-item`, o.gevaar ? `${P}-gevaar` : "", o.zeker ? `${P}-zeker` : "", o.hl ? `${P}-hl` : ""].filter(Boolean).join(" ");
  const tekst = o.zeker ? BEVESTIG : o.letter ? `<u class="${V}-letter">${label[0]}</u>${label.slice(1)}` : label;
  const orig = (o.letter ? `<u class="${V}-letter">${label[0]}</u>${label.slice(1)}` : label).replace(/"/g, "&quot;");
  const hint = o.zeker ? `<span class="${P}-hint">Kies nogmaals om te bevestigen; Esc annuleert.</span>` : "";
  const reden = o.uit ? `<span class="${P}-reden" id="${id}-r">${ico("slot")}<span>${o.uit}</span></span>` : "";
  return `<li role="none"><button type="button" role="menuitem" tabindex="-1" id="${id}" class="${klas}"${o.uit ? ` aria-disabled="true" aria-describedby="${id}-r"` : ""}${o.gevaar ? ` data-bevestig="${BEVESTIG}"${o.zeker ? ` data-orig="${orig}"` : ""}` : ""}>${ico(o.ico)}<span class="${P}-tekst"><span class="${P}-label">${tekst}</span>${hint}${reden}</span></button></li>`;
};
const scheid = `<li role="separator" class="${P}-scheid"></li>`;
const items = (pre, { zeker = false, letter = false, hl = "" } = {}) =>
  item(pre, "openen", "Openen", { ico: "oog", letter, hl: hl === "openen" }) +
  item(pre, "bewerken", "Bewerken", { ico: "potlood", letter, hl: hl === "bewerken" }) +
  item(pre, "kopie", "Kopie maken", { ico: "kopie", letter, hl: hl === "kopie" }) +
  item(pre, "herinnering", "Herinnering sturen", { ico: "mail", uit: REDEN, letter, hl: hl === "herinnering" }) +
  scheid +
  item(pre, "verwijderen", "Concept verwijderen", { ico: "prullenbak", gevaar: true, zeker, letter, hl: hl === "verwijderen" });

const TIP = "Rechtsklik of Shift+F10 op een rij, of kies de drie puntjes. Op een telefoon: de rij ingedrukt houden.";

/** Mini-app met een lijst facturen en één contextmenu. */
const app = ({
  pre, rij = 1, open = false, plaats = "", modus = "pop", zeker = false, letter = false, hl = "", status = "", focus = false,
  klas = "", hoogte = 420, tel = false, marker = false, druk = false, wijzer = false, tip = TIP, rustbalk = false,
}) => {
  const nr = RIJEN[rij][0];
  const rijen = RIJEN.map(([n, naam, bd], i) => {
    const act = open && i === rij;
    return `<li class="${P}-rij${act ? ` ${P}-actief` : ""}${focus && i === rij ? ` ${P}-focus` : ""}" data-nr="${n}" data-naam="${naam}" data-bedrag="${bd}"><button type="button" class="${P}-hoofd" aria-keyshortcuts="Shift+F10"><span class="${P}-rijtekst"><span class="mono">${n}</span><small>${naam}</small></span><span class="amount ${P}-bedrag">${bd}</span></button><button type="button" class="${P}-knop" aria-haspopup="menu" aria-expanded="${act}" aria-controls="${pre}-m" aria-label="Acties voor factuur ${n}">${ico("punten")}</button></li>`;
  }).join("");
  const paneel = `<div class="${P}-paneel"${open ? "" : " hidden"}><span class="${P}-greep" aria-hidden="true"><span class="${P}-greeptekst">Sleep omlaag om te sluiten</span></span><p class="${P}-bladkop" aria-hidden="true">Factuur ${nr} · ${RIJEN[rij][1]}</p><div class="${P}-kop" aria-hidden="true"><span class="mono">${nr}</span><span class="${P}-kopnaam">${RIJEN[rij][1]}</span><strong class="amount">${RIJEN[rij][2]}</strong></div><ul role="menu" id="${pre}-m" class="${P}-lijst" aria-label="Acties voor factuur ${nr}">${items(pre, { zeker, letter, hl })}</ul><button type="button" class="btn btn-secondary ${P}-annuleer" data-sluit>Annuleren</button></div><div class="${P}-scrim" data-sluit aria-hidden="true"></div>`;
  const wijzerHtml = wijzer ? `<svg class="${P}-wijzer" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M5 3l13 9-6 1.5 3.2 6.3-2.6 1.3-3.2-6.3L5 18z"/></svg>` : "";
  return `<div class="${P}-app${tel ? ` ${P}-app-tel` : ""}${klas ? " " + klas : ""}" data-cm data-vast data-modus="${modus}"${plaats ? ` data-plaats="${plaats}"` : ""}${druk ? " data-druk" : ""}${rustbalk ? " data-rustbalk" : ""}><div class="${P}-balk"><span class="${P}-merk">Facturen</span></div><div class="${P}-vlak" style="min-height:${hoogte}px"><p class="${P}-tip">${tip}</p>${marker ? `<span class="${P}-marker" aria-hidden="true"></span>` : ""}<ul class="${P}-rijen" aria-label="Facturen">${rijen}</ul>${wijzerHtml}${paneel}</div><p class="${P}-status" role="status">${status}</p></div>`;
};

const staten = [
  st(
    "Geopend met rechtsklik",
    app({ pre: "nw-contextmenu-s1", open: true, plaats: "wijzer", wijzer: true, hoogte: 440 }),
    "Rechtsklik op een rij opent het menu met de bovenhoek bij de aanwijzer en zet de focus op het eerste item. De rij waarvoor het menu geldt blijft licht gemarkeerd. Past het menu niet, dan schuift het naar links in plaats van buiten beeld te vallen.",
  ),
  st(
    "Geopend met het toetsenbord",
    app({ pre: "nw-contextmenu-s2", open: true, plaats: "rij", focus: true, hoogte: 430, tip: "De rij heeft focus: Shift+F10 of de menutoets opent hetzelfde menu, direct onder de rij." }),
    "Shift+F10 of de menutoets op een rij met focus opent het menu onder die rij; pijlen, Home, End en de eerste letter verplaatsen de focus. Het menu is nooit de enige weg: elke rij heeft ook de zichtbare knop met de drie puntjes.",
  ),
  st(
    "Gevaarlijke actie met tweede stap",
    app({ pre: "nw-contextmenu-s3", open: true, plaats: "rij", zeker: true, hl: "verwijderen", status: "Kies nogmaals om te bevestigen; Esc annuleert.", hoogte: 480 }),
    "Een gevaarlijke actie staat onderaan na een scheidingslijn en vraagt een tweede keuze op dezelfde plek: het label wordt de bevestiging, met uitleg in tekst en niet alleen in kleur. Een geboekte factuur heeft deze actie niet (I4).",
  ),
  st(
    "Uitgeschakelde actie met reden",
    app({ pre: "nw-contextmenu-s4", open: true, plaats: "wijzer", hl: "herinnering", status: "Niet beschikbaar: " + REDEN, hoogte: 450 }),
    "Een uitgeschakelde actie blijft zichtbaar en focusbaar met `aria-disabled=true`; de reden staat in de rij zelf en in `aria-describedby`. Kiezen doet niets en herhaalt de reden in de statusregel. Er staat geen verzend- of boekactie in zonder de gewone bevestiging (I7).",
  ),
  st(
    "Gesloten met Escape",
    app({ pre: "nw-contextmenu-s5", focus: true, status: "Menu gesloten. De focus staat weer op factuur 2026-0042.", hoogte: 300, tip: "Esc sluit het menu zonder een actie; de focus keert terug op de rij waar het menu bij hoorde." }),
    "Esc, Tab of een klik elders sluit het menu. Bij Esc en na een gekozen actie staat de focus weer op de rij, zodat het toetsenbord niet op de pagina terugvalt. De statusregel meldt het voor schermlezers.",
  ),
  st(
    "Telefoon: lang drukken opent een blad",
    app({ pre: "nw-contextmenu-s6", open: true, modus: "blad", tel: true, hoogte: 520, tip: "Houd een rij ingedrukt of tik op de drie puntjes." }),
    "Op aanraking bestaat geen rechtsklik: lang drukken (ongeveer een halve seconde) of een tik op de drie puntjes opent hetzelfde menu als blad van onderen met rijen van 52 px en Annuleren binnen duimbereik. Een tik naast het blad sluit het.",
  ),
];

// ---------- Varianten ----------
const pv = (n) => `${V}-v${n}`;

export const varianten = [
  va(
    "Ontvouwen uit de aanwijzer",
    app({ pre: pv(1), open: true, plaats: "wijzer", wijzer: true, klas: `${V}-ontvouw`, hoogte: 440 }),
    "Het menu groeit in 200 ms uit de plek van de aanwijzer (kleine schaal en doorzichtigheid) en blijft daarna stil. De variant die elk rijmenu hetzelfde laat openen. Rechtsklik op een rij om het opnieuw te zien.",
  ),
  va(
    "Markering glijdt naar de rij",
    app({ pre: pv(2), open: true, plaats: "rij", marker: true, klas: `${V}-glij`, hoogte: 430 }),
    "Eén blauwe zijlijn glijdt naar de rij waarvoor het menu geldt (alleen transform, 220 ms), zodat bij een tweede rechtsklik zichtbaar is waar het menu naartoe ging. Rechtsklik op een andere rij.",
  ),
  va(
    "Snelkeuze met letters",
    app({ pre: pv(3), open: true, plaats: "rij", letter: true, klas: `${V}-letters`, hoogte: 430 }),
    "De eerste letter van elk item is onderstreept. Typ O, B, K, H of C in het geopende menu: de focus springt erheen en de letter licht kort op. Werkt in elk contextmenu; deze variant maakt het zichtbaar.",
  ),
  va(
    "Gevaar met tweede stap",
    app({ pre: pv(4), open: true, plaats: "rij", zeker: true, klas: `${V}-gevaar2`, hl: "verwijderen", hoogte: 480 }),
    "Concept verwijderen vraagt een tweede keuze op dezelfde plek: het item vult zich in 200 ms van links en toont de bevestiging in tekst. Esc of een ander item annuleert; er komt geen aparte dialoog.",
  ),
  va(
    "Telefoon: blad met handgreep",
    app({ pre: pv(5), open: true, modus: "blad", tel: true, klas: `${V}-blad2`, hoogte: 520, tip: "Tik op de drie puntjes of houd een rij ingedrukt." }),
    "De brede handgreep bovenaan is een echte greep: sleep het blad omlaag om het te sluiten (voorbij ongeveer 70 px), anders veert het terug. Het blad komt in 280 ms van onderen binnen terwijl de achtergrond zacht dimt. Annuleren, Esc of een tik op de achtergrond sluit het ook.",
  ),
  va(
    "Telefoon: vasthouden met voortgangsbalk",
    app({ pre: pv(6), open: false, rij: 1, modus: "blad", tel: true, druk: true, rustbalk: true, status: "Vasthouden: de balk is halfvol, nog ongeveer 250 ms tot het blad opent.", klas: `${V}-vast`, hoogte: 360, tip: "Zo ziet vasthouden eruit: de rij met de halfvolle balk. Houd een rij een halve seconde ingedrukt." }),
    "In rust staat het blad dicht en toont de rij 2026-0042 het moment halverwege het vasthouden: een dunne balk onder de rij is half gevuld. Houd een rij zelf 500 ms ingedrukt: de balk vult zich, daarna opent het blad en blijft de balk als markering staan. Loslaten of wegschuiven voor het einde annuleert.",
  ),
  va(
    "Menu met kop van de rij",
    app({ pre: pv(7), open: true, plaats: "wijzer", klas: `${V}-kop2`, hoogte: 480 }),
    "Bovenin het menu staat welke factuur het betreft (nummer, relatie en bedrag), zodat de context ook zichtbaar is als de rij bedekt wordt. Bij een rechtsklik op een andere rij vloeit de kop in 160 ms over naar die rij.",
  ),
  va(
    "Glazen paneel met lichtrand",
    app({ pre: pv(8), open: true, plaats: "wijzer", klas: `${V}-glas`, hoogte: 450 }),
    "Het paneel is een lichtdoorlatend glas boven de rijen, met bij het openen één lichte veeg langs de bovenrand (600 ms, eenmalig). Puur sfeer: de inhoud en bediening zijn gelijk aan het standaardmenu.",
  ),
];

export const sectie = {
  titel: "Contextmenu (rechtsklik)",
  doel: "Het menu dat op de Windows-desktop opent met rechtsklik of Shift+F10 op een tabelrij of bestand, met dezelfde acties als het rijmenu. Nog geen component in packages/ui; nu komt `onContextMenu` in 0 bestanden voor (eigen telling 25-11 in apps en packages) en bestaat alleen het rijmenu achter een knop (zie Menu, variant ‘Rijmenu met verankering’). Nieuw patroon uit de markt: opgenomen omdat 3 bronfamilies het standaardiseren; het komt in onze software nog niet voor.",
  props: [
    ["acties", "{ id; label; icoon?; uitgeschakeld?: string; gevaarlijk?; bevestig?: string; onKies }[] | 'scheiding'", "Dezelfde actielijst als het rijmenu van dezelfde rij, zodat beide altijd gelijk zijn. `uitgeschakeld` is de reden en wordt getoond."],
    ["doel", "rij-id | bestand-id", "Het object waarvoor het menu opent; de statusregel en `aria-label` noemen het (‘Acties voor factuur 2026-0042’)."],
    ["menuknop", "boolean", "Zichtbare knop met drie puntjes per rij, standaard aan. Het contextmenu is nooit de enige weg naar een actie."],
    ["telefoon", "'blad' | 'popover'", "Op aanraking en onder 600 px standaard een blad van onderen met titel en Annuleren."],
    ["langDrukken", "number (ms)", "Duur van lang drukken op aanraking, voorgesteld 500; een dunne balk onder de rij toont de voortgang."],
    ["onOpen · onSluit", "(doel) => void", "Voor het vastleggen van de gemarkeerde rij en het terugzetten van de focus op die rij bij sluiten."],
    ["Toetsenbord", "Shift+F10, menutoets, ↑ ↓ Home End, letters, Enter, Esc, Tab", "Roving focus op `role=menuitem`; Esc en Tab sluiten en zetten de focus terug op de rij; rechtsklik zonder menu valt terug op het standaardmenu van de browser."],
  ],
  staten,
  verbeterpunten: [
    "Eén contextmenu dat dezelfde actielijst gebruikt als het rijmenu voorkomt dat de rechtsklik andere acties toont dan de drie puntjes (nu bestaat er geen rechtsklik).",
    "Vastleggen dat het menu nooit de enige weg is (zichtbare knop, lang drukken, Shift+F10) maakt de bediening gelijk op muis, toetsenbord en aanraking.",
    "Een vaste tweede stap voor gevaarlijke acties en een zichtbare reden bij uitgeschakelde acties voorkomt een verwijderactie zonder bevestiging of een stil dode regel; verzenden of boeken staat nooit in zo'n menu zonder de gewone bevestiging (I7).",
  ],
};

export const css = `
.im-podium > .${P}-app { flex: 1 1 100%; }
.${P}-ico { width: 18px; height: 18px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.${P}-app { container: nwcm / inline-size; position: relative; width: 100%; min-width: 0; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface); text-align: left; overflow: hidden; }
.${P}-balk { display: flex; align-items: center; min-height: 48px; padding: 6px 14px; border-bottom: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.${P}-merk { font-weight: 700; font-size: .9rem; color: var(--primary); }
.${P}-vlak { --b: min(250px, calc(100cqw - 16px)); position: relative; padding: 10px 0 0; }
.${P}-tip { margin: 0 14px 8px; color: var(--on-surface-variant); font-size: .78rem; overflow-wrap: break-word; }
.${P}-rijen { margin: 0; padding: 0; list-style: none; border-top: 1px solid var(--outline-variant); }
.${P}-rij { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) 44px; align-items: center; min-height: 60px; border-bottom: 1px solid var(--outline-variant); padding-right: 6px; transition: background-color .15s; }
.${P}-rij.${P}-actief { background: var(--surface-low); }
.${P}-hoofd { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-width: 0; min-height: 56px; padding: 6px 8px 6px 14px; border: 0; background: transparent; color: var(--on-surface); font: inherit; font-size: .86rem; text-align: left; cursor: default; -webkit-touch-callout: none; user-select: none; touch-action: pan-y; }
.${P}-hoofd:focus-visible, .${P}-focus .${P}-hoofd { outline: none; box-shadow: inset 0 0 0 2px var(--secondary); border-radius: 4px; }
.${P}-rijtekst { display: flex; flex-direction: column; min-width: 0; }
.${P}-rijtekst small { color: var(--on-surface-variant); overflow-wrap: break-word; }
.${P}-bedrag { flex: none; white-space: nowrap; }
.${P}-knop { display: grid; place-items: center; width: 44px; height: 44px; border: 1px solid transparent; border-radius: 8px; background: transparent; color: var(--on-surface-variant); cursor: pointer; }
.${P}-knop .${P}-ico { stroke-width: 3; }
.${P}-knop:hover, .${P}-knop[aria-expanded="true"] { background: var(--surface-low); border-color: var(--outline-variant); color: var(--primary); }
.${P}-knop:focus-visible, .${P}-item:focus-visible, .${P}-annuleer:focus-visible { outline: 2px solid var(--secondary); outline-offset: -2px; }
.${P}-wijzer { position: absolute; z-index: 6; left: var(--x, 16px); top: var(--y, 60px); fill: var(--on-surface); stroke: var(--surface-lowest); stroke-width: 1.4; pointer-events: none; }
.${P}-paneel { position: absolute; z-index: 5; top: var(--y, 60px); left: clamp(8px, var(--x, 16px), calc(100% - 8px - var(--b))); width: var(--b); padding: 4px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); box-shadow: 0 8px 24px rgba(12,25,56,.14); }
.${P}-paneel[hidden] { display: none; }
.${P}-lijst { margin: 0; padding: 0; list-style: none; }
.${P}-item { display: flex; align-items: center; gap: 10px; width: 100%; min-height: 44px; padding: 6px 10px; border: 0; border-radius: 6px; background: transparent; color: var(--on-surface); font: inherit; font-size: .9rem; text-align: left; cursor: pointer; }
.${P}-item .${P}-ico { color: var(--on-surface-variant); }
.${P}-item:hover, .${P}-item:focus, .${P}-item.${P}-hl { background: var(--surface-low); outline: none; }
.${P}-item:focus-visible { outline: 2px solid var(--secondary); outline-offset: -2px; }
.${P}-item[aria-disabled="true"] { color: var(--on-surface-variant); cursor: not-allowed; }
.${P}-gevaar, .${P}-gevaar .${P}-ico { color: var(--kritiek-tekst); }
.${P}-gevaar:hover, .${P}-gevaar:focus, .${P}-gevaar.${P}-hl, .${P}-zeker { background: var(--kritiek-vlak); }
.${P}-zeker .${P}-label { font-weight: 700; }
.${P}-tekst { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.${P}-label, .${P}-hint, .${P}-reden { overflow-wrap: break-word; hyphens: manual; }
.${P}-hint { font-size: .76rem; color: var(--kritiek-tekst); }
.${P}-reden { display: flex; align-items: flex-start; gap: 4px; font-size: .76rem; color: var(--aandacht-tekst); }
.${P}-reden .${P}-ico { width: 13px; height: 13px; margin-top: 2px; color: inherit; }
.${P}-scheid { height: 1px; margin: 4px 6px; background: var(--outline-variant); }
.${P}-greep, .${P}-greeptekst, .${P}-bladkop, .${P}-kop, .${P}-annuleer, .${P}-scrim { display: none; }
.${P}-status { margin: 0; padding: 0 14px; color: var(--primary); font-size: .8rem; font-weight: 600; overflow-wrap: anywhere; }
.${P}-status:not(:empty) { padding: 8px 14px; border-top: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.${P}-app-tel { max-width: 340px; margin: 0 auto; border-radius: 26px; }
@container nwcm (max-width: 360px) { .${P}-hoofd { padding-left: 10px; font-size: .82rem; } .${P}-tip { margin-inline: 10px; } }
/* Blad van onderen: telefoon en lang drukken */
.${P}-app[data-modus="blad"] .${P}-paneel { top: auto; bottom: 0; left: 0; right: 0; width: auto; padding: 6px 10px 12px; border-width: 1px 0 0; border-radius: 18px 18px 0 0; box-shadow: 0 -10px 30px rgba(12,25,56,.16); }
.${P}-app[data-modus="blad"] .${P}-greep { display: block; width: 40px; height: 4px; margin: 4px auto 8px; border-radius: 2px; background: var(--outline-variant); }
.${P}-app[data-modus="blad"] .${P}-bladkop { display: block; margin: 0 6px 6px; font-weight: 700; font-size: .92rem; overflow-wrap: break-word; }
.${P}-app[data-modus="blad"] .${P}-annuleer { display: inline-flex; width: 100%; margin-top: 8px; justify-content: center; }
.${P}-app[data-modus="blad"] .${P}-item { min-height: 52px; font-size: .95rem; }
.${P}-app[data-modus="blad"] .${P}-paneel:not([hidden]) + .${P}-scrim { display: block; position: absolute; inset: 0; z-index: 4; background: rgba(11,28,48,.3); }
.${P}-app[data-modus="blad"] .${P}-wijzer { display: none; }
/* 1 Ontvouwen uit de aanwijzer */
.${V}-ontvouw .${P}-paneel:not([hidden]) { transform-origin: top left; animation: ${V}-ontvouw .2s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${V}-ontvouw { from { opacity: 0; transform: scale(.95); } }
/* 2 Markering glijdt */
.${V}-glij .${P}-rij.${P}-actief { background: transparent; }
.${P}-marker { position: absolute; z-index: 1; left: 0; top: 0; width: 4px; height: 60px; border-radius: 0 3px 3px 0; background: var(--primary); transform: translateY(var(--m, 0px)); transition: transform .22s cubic-bezier(.2,.8,.2,1), opacity .15s; pointer-events: none; }
.${P}-marker:not(.${P}-zichtbaar) { opacity: 0; }
/* 3 Letters */
.${V}-letter { text-decoration-color: var(--secondary); text-decoration-thickness: 2px; text-underline-offset: 3px; font-weight: 700; color: var(--primary); }
.${V}-sprong .${V}-letter { display: inline-block; animation: ${V}-letter .4s cubic-bezier(.2,.8,.2,1); }
@keyframes ${V}-letter { 40% { transform: translateY(-2px) scale(1.25); } }
/* 4 Tweede stap */
.${V}-gevaar2 .${P}-gevaar { position: relative; overflow: hidden; isolation: isolate; background: transparent; }
.${V}-gevaar2 .${P}-gevaar::before { content: ""; position: absolute; inset: 0; z-index: -1; background: var(--kritiek-vlak); transform: scaleX(0); transform-origin: left; transition: transform .2s cubic-bezier(.2,.8,.2,1); }
.${V}-gevaar2 .${P}-zeker::before, .${V}-gevaar2 .${P}-gevaar:hover::before { transform: scaleX(1); }
/* 5 Blad met sleepgreep */
.${V}-blad2[data-modus="blad"] .${P}-greep { width: auto; height: auto; margin: 0 0 4px; padding: 6px 0 2px; background: none; text-align: center; touch-action: none; cursor: grab; }
.${V}-blad2[data-modus="blad"] .${P}-greep::before { content: ""; display: block; width: 56px; height: 5px; margin: 0 auto 6px; border-radius: 3px; background: var(--primary); opacity: .45; }
.${V}-blad2[data-modus="blad"] .${P}-greeptekst { display: block; font-size: .74rem; color: var(--on-surface-variant); }
.${V}-blad2 .${P}-paneel.${V}-sleept { transition: none; }
.${V}-blad2 .${P}-paneel.${V}-terug { transition: transform .2s cubic-bezier(.2,.8,.2,1); }
.${V}-blad2 .${P}-paneel:not([hidden]) { animation: ${V}-op .28s cubic-bezier(.2,.8,.2,1) both; }
.${V}-blad2 .${P}-paneel:not([hidden]) + .${P}-scrim { animation: ${V}-dim .28s ease-out both; }
@keyframes ${V}-op { from { transform: translateY(100%); } }
@keyframes ${V}-dim { from { opacity: 0; } }
/* 6 Vasthouden */
.${V}-vast .${P}-rij::after { content: ""; position: absolute; left: 0; right: 0; bottom: -1px; height: 3px; background: var(--primary); transform: scaleX(0); transform-origin: left; transition: transform .15s ease-out; pointer-events: none; }
.${V}-vast .${P}-rij.${P}-houdt::after { transform: scaleX(1); transition: transform .5s linear; }
.${V}-vast .${P}-rij.${P}-actief::after { transform: scaleX(1); }
.${V}-vast[data-rustbalk] .${P}-rij:nth-child(2) { background: var(--surface-low); }
.${V}-vast[data-rustbalk] .${P}-rij:nth-child(2)::after { transform: scaleX(.5); }
.${V}-vast .${P}-paneel:not([hidden]) { animation: ${V}-op .28s cubic-bezier(.2,.8,.2,1) both; }
/* 7 Kop van de rij */
.${V}-kop2[data-modus="pop"] .${P}-kop { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 0 8px; margin: 0 0 4px; padding: 8px 10px; border-bottom: 1px solid var(--outline-variant); border-radius: 6px 6px 0 0; background: var(--surface-low); font-size: .8rem; }
.${V}-kop2 .${P}-kopnaam { grid-column: 1; color: var(--on-surface-variant); overflow-wrap: break-word; }
.${V}-kop2 .${P}-kop .amount { grid-column: 2; grid-row: 1 / span 2; align-self: center; white-space: nowrap; }
.${V}-kop2 .${P}-kop { transition: opacity .16s; }
.${V}-kop2 .${P}-kop.${V}-wissel { opacity: 0; }
.${V}-kop2 .${P}-paneel:not([hidden]) { transform-origin: top left; animation: ${V}-ontvouw .2s cubic-bezier(.2,.8,.2,1) both; }
/* 8 Glas */
.${V}-glas .${P}-paneel { background: color-mix(in srgb, var(--surface-lowest) 78%, transparent); -webkit-backdrop-filter: blur(10px) saturate(1.2); backdrop-filter: blur(10px) saturate(1.2); border-color: color-mix(in srgb, var(--primary) 22%, var(--outline-variant)); overflow: hidden; }
.${V}-glas .${P}-paneel::before { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 2px; background: linear-gradient(90deg, transparent, color-mix(in srgb, #316bf3 55%, var(--im-wit, #fff)), transparent); transform: translateX(-100%); pointer-events: none; }
.${V}-glas .${P}-paneel:not([hidden]) { transform-origin: top left; animation: ${V}-ontvouw .2s cubic-bezier(.2,.8,.2,1) both; }
.${V}-glas .${P}-paneel:not([hidden])::before { animation: ${V}-veeg .6s .1s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${V}-veeg { from { transform: translateX(-100%); } to { transform: translateX(100%); } }
@media (prefers-reduced-motion: reduce) { .${P}-marker, .${P}-rij, .${V}-gevaar2 .${P}-gevaar::before, .${V}-vast .${P}-rij::after { transition: none; } }
`;

export const js = `(() => {
  const P = "${P}", V = "${V}", R = "[data-cm]";
  const $ = (r, s) => r.querySelector(s);
  let laatsteToets = 0, druk = null;
  const geopend = new Set();
  const paneelVan = (r) => $(r, "." + P + "-paneel");
  const vlakVan = (r) => $(r, "." + P + "-vlak");
  const lijstVan = (r) => $(r, "." + P + "-lijst");
  const hoofdVan = (rij) => $(rij, "." + P + "-hoofd");
  const isOpen = (r) => !paneelVan(r).hidden;
  const actief = (r) => $(r, "." + P + "-rij." + P + "-actief") || $(r, "." + P + "-rij");
  const items = (r) => [...lijstVan(r).querySelectorAll("[role=menuitem]")];
  const meld = (r, t) => { $(r, "." + P + "-status").textContent = t; };

  function herstelBevestig(r) {
    r.querySelectorAll("." + P + "-zeker").forEach((b) => {
      b.classList.remove(P + "-zeker");
      if (b.dataset.orig) b.querySelector("." + P + "-label").innerHTML = b.dataset.orig;
      const h = $(b, "." + P + "-hint");
      if (h) h.remove();
    });
  }
  function grow(r) {
    const v = vlakVan(r), p = paneelVan(r);
    if (!v.dataset.min) v.dataset.min = String(parseFloat(v.style.minHeight) || 0);
    if (p.hidden) return;
    const y = r.dataset.modus === "blad" ? 80 : (parseFloat(r.style.getPropertyValue("--y")) || p.offsetTop);
    const nodig = r.dataset.modus === "blad" ? p.offsetHeight + y : y + p.offsetHeight + 12;
    v.style.minHeight = Math.max(parseFloat(v.dataset.min), nodig) + "px";
  }
  function markeer(r) {
    const m = $(r, "." + P + "-marker"), rij = $(r, "." + P + "-rij." + P + "-actief");
    if (!m) return;
    if (!rij) { m.classList.remove(P + "-zichtbaar"); return; }
    const vr = vlakVan(r).getBoundingClientRect(), rr = rij.getBoundingClientRect();
    m.style.height = rr.height + "px";
    m.style.setProperty("--m", rr.top - vr.top + "px");
    m.classList.add(P + "-zichtbaar");
  }
  function zetActief(r, rij) {
    r.querySelectorAll("." + P + "-rij").forEach((x) => {
      const aan = x === rij;
      x.classList.toggle(P + "-actief", aan);
      $(x, "." + P + "-knop").setAttribute("aria-expanded", String(aan));
    });
    const nr = rij.dataset.nr;
    lijstVan(r).setAttribute("aria-label", "Acties voor factuur " + nr);
    $(r, "." + P + "-bladkop").textContent = "Factuur " + nr + " · " + rij.dataset.naam;
    const kop = $(r, "." + P + "-kop");
    if (kop && $(kop, ".mono").textContent !== nr) {
      kop.classList.add(V + "-wissel");
      setTimeout(() => {
        $(kop, ".mono").textContent = nr;
        $(kop, "." + P + "-kopnaam").textContent = rij.dataset.naam;
        $(kop, ".amount").textContent = rij.dataset.bedrag;
        kop.classList.remove(V + "-wissel");
      }, 160);
    }
  }
  function sluit(r, focus) {
    const rij = $(r, "." + P + "-rij." + P + "-actief") || actief(r);
    paneelVan(r).hidden = true;
    geopend.delete(r);
    paneelVan(r).style.transform = "";
    r.querySelectorAll("." + P + "-rij").forEach((x) => { x.classList.remove(P + "-actief"); $(x, "." + P + "-knop").setAttribute("aria-expanded", "false"); });
    herstelBevestig(r);
    markeer(r);
    if (focus) {
      const op = r._op && r._op.isConnected ? r._op : hoofdVan(rij);
      op.focus({ preventScroll: true });
      meld(r, "Menu gesloten. De focus staat weer op " + (op.classList.contains(P + "-knop") ? "de menuknop van factuur " : "factuur ") + rij.dataset.nr + ".");
    }
  }
  function open(r, rij, o) {
    [...geopend].forEach((x) => { if (x !== r && !x.hasAttribute("data-vast")) sluit(x, false); });
    r._op = o.opener || hoofdVan(rij);
    geopend.add(r);
    herstelBevestig(r);
    r.dataset.modus = o.modus;
    zetActief(r, rij);
    if (o.modus === "pop") {
      const vr = vlakVan(r).getBoundingClientRect(), rr = rij.getBoundingClientRect();
      const x = o.x ?? (rr.left - vr.left + 16), y = o.y ?? (rr.bottom - vr.top);
      r.style.setProperty("--x", Math.max(0, x) + "px");
      r.style.setProperty("--y", Math.max(0, y) + "px");
    }
    paneelVan(r).hidden = false;
    if (o.modus === "pop" && o.rechts != null) r.style.setProperty("--x", Math.max(8, o.rechts - paneelVan(r).offsetWidth) + "px");
    grow(r);
    markeer(r);
    meld(r, "");
    const eerste = items(r).find((i) => i.getAttribute("aria-disabled") !== "true");
    if (eerste && !o.geenFocus) eerste.focus({ preventScroll: true });
  }
  /* Beginstand van de getoonde menu's: plaats het menu bij de aanwijzer of onder de rij. */
  function plaats(r) {
    const rij = $(r, "." + P + "-rij." + P + "-actief");
    if (!rij || r.dataset.modus !== "pop" || !r.dataset.plaats) { markeer(r); return; }
    const vr = vlakVan(r).getBoundingClientRect(), rr = rij.getBoundingClientRect();
    const w = r.dataset.plaats === "wijzer";
    r.style.setProperty("--x", (rr.left - vr.left + (w ? rr.width * 0.5 : 16)) + "px");
    r.style.setProperty("--y", (rr.bottom - vr.top - (w ? 6 : 0)) + "px");
    grow(r);
    markeer(r);
  }
  const start = () => {
    const ro = typeof ResizeObserver === "function" ? new ResizeObserver((l) => l.forEach((e) => plaats(e.target))) : null;
    document.querySelectorAll(R).forEach((r) => { plaats(r); if (ro && (r.dataset.plaats || $(r, "." + P + "-marker"))) ro.observe(r); });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  document.addEventListener("im-herspeel", () => document.querySelectorAll(R).forEach(plaats));

  function kies(r, it) {
    const rij = $(r, "." + P + "-rij." + P + "-actief") || actief(r), nr = rij.dataset.nr;
    if (it.getAttribute("aria-disabled") === "true") { meld(r, "Niet beschikbaar: " + $(it, "." + P + "-reden").textContent.trim()); return; }
    const label = $(it, "." + P + "-label");
    if (it.dataset.bevestig) {
      if (!it.classList.contains(P + "-zeker")) {
        it.dataset.orig = label.innerHTML;
        label.textContent = it.dataset.bevestig;
        const h = document.createElement("span");
        h.className = P + "-hint";
        h.textContent = "Kies nogmaals om te bevestigen; Esc annuleert.";
        $(it, "." + P + "-tekst").append(h);
        it.classList.add(P + "-zeker");
        meld(r, "Kies nogmaals om te bevestigen; Esc annuleert.");
        return;
      }
      sluit(r, true);
      meld(r, "Voorbeeld: concept " + nr + " zou nu worden verwijderd; er is niets gewijzigd.");
      return;
    }
    const naam = label.textContent;
    sluit(r, true);
    meld(r, naam + " gekozen voor factuur " + nr + " (voorbeeld; er is niets gewijzigd).");
  }

  document.addEventListener("contextmenu", (e) => {
    const r = e.target.closest && e.target.closest(R);
    if (!r || e.target.closest("." + P + "-paneel")) return;
    const rij = e.target.closest("." + P + "-rij");
    if (!rij) return;
    e.preventDefault();
    const toets = Date.now() - laatsteToets < 700;
    if (toets) { if (!isOpen(r)) open(r, rij, { modus: "pop", opener: hoofdVan(rij) }); return; }
    if (e.pointerType === "touch") { open(r, rij, { modus: "blad", opener: hoofdVan(rij) }); return; }
    const vr = vlakVan(r).getBoundingClientRect();
    open(r, rij, { modus: "pop", x: e.clientX - vr.left, y: e.clientY - vr.top, opener: hoofdVan(rij) });
  });

  document.addEventListener("keydown", (e) => {
    const r = e.target.closest && e.target.closest(R);
    if (!r) return;
    if (e.target.closest("." + P + "-paneel")) {
      const lijst = items(r), i = lijst.indexOf(document.activeElement);
      const rij = $(r, "." + P + "-rij." + P + "-actief") || actief(r);
      const naar = (n) => { herstelBevestig(r); lijst[(n + lijst.length) % lijst.length].focus({ preventScroll: true }); };
      if (e.key === "ArrowDown") { e.preventDefault(); naar(i + 1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); naar(i - 1); }
      else if (e.key === "Home") { e.preventDefault(); naar(0); }
      else if (e.key === "End") { e.preventDefault(); naar(lijst.length - 1); }
      else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); sluit(r, true); }
      else if (e.key === "Tab") { sluit(r, true); }
      else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const l = e.key.toLowerCase();
        const treffers = lijst.filter((x) => $(x, "." + P + "-label").textContent.trim()[0].toLowerCase() === l);
        if (treffers.length) {
          const t = treffers.find((x) => lijst.indexOf(x) > i) || treffers[0];
          herstelBevestig(r);
          t.focus({ preventScroll: true });
          r.classList.remove(V + "-sprong"); void r.offsetWidth; r.classList.add(V + "-sprong");
        }
      }
      void rij;
      return;
    }
    const hoofd = e.target.closest("." + P + "-hoofd");
    if (hoofd && ((e.key === "F10" && e.shiftKey) || e.key === "ContextMenu")) {
      e.preventDefault();
      laatsteToets = Date.now();
      const rij = hoofd.closest("." + P + "-rij");
      if (!isOpen(r) || !rij.classList.contains(P + "-actief")) open(r, rij, { modus: "pop", opener: hoofd });
    }
  });

  document.addEventListener("click", (e) => {
    const r = e.target.closest && e.target.closest(R);
    if (!r) return;
    if (druk && druk.gedaan) { druk = null; return; }
    const knop = e.target.closest("." + P + "-knop");
    if (knop) {
      const rij = knop.closest("." + P + "-rij");
      if (isOpen(r) && rij.classList.contains(P + "-actief")) { sluit(r, false); knop.focus({ preventScroll: true }); return; }
      const vr = vlakVan(r).getBoundingClientRect(), kr = knop.getBoundingClientRect();
      const smal = vlakVan(r).clientWidth < 600;
      open(r, rij, smal ? { modus: "blad", opener: knop } : { modus: "pop", rechts: kr.right - vr.left, y: kr.bottom - vr.top + 4, opener: knop });
      return;
    }
    if (e.target.closest("[data-sluit]")) { sluit(r, true); return; }
    const hoofd = e.target.closest("." + P + "-hoofd");
    if (hoofd) { meld(r, "Factuur " + hoofd.closest("." + P + "-rij").dataset.nr + " geopend (voorbeeld)."); return; }
    const it = e.target.closest("[role=menuitem]");
    if (it) kies(r, it);
  });

  document.addEventListener("pointerdown", (e) => {
    const r = e.target.closest && e.target.closest(R), rij = e.target.closest && e.target.closest("." + P + "-rij");
    if (r && r.hasAttribute("data-vast")) {
      /* Eerste interactie: de beginstand van het voorbeeld laat los en het menu sluit voortaan bij een klik elders. */
      r.removeAttribute("data-vast");
      r.removeAttribute("data-rustbalk");
      if (isOpen(r)) geopend.add(r);
    }
    if (!e.target.closest("." + P + "-paneel, ." + P + "-knop")) [...geopend].forEach((x) => { if (!x.hasAttribute("data-vast") && isOpen(x)) sluit(x, false); });
    const gr = r && e.target.closest("." + V + "-blad2 ." + P + "-greep");
    if (gr && e.button === 0) {
      const p = paneelVan(r), y0 = e.clientY;
      let dy = 0;
      p.classList.remove(V + "-terug");
      p.classList.add(V + "-sleept");
      const mv = (ev) => { dy = Math.max(0, ev.clientY - y0); p.style.transform = "translateY(" + dy + "px)"; };
      const eind = () => {
        document.removeEventListener("pointermove", mv, true);
        document.removeEventListener("pointerup", eind, true);
        document.removeEventListener("pointercancel", eind, true);
        p.classList.remove(V + "-sleept");
        if (dy > 70) { sluit(r, true); }
        else { p.classList.add(V + "-terug"); p.style.transform = ""; }
      };
      document.addEventListener("pointermove", mv, true);
      document.addEventListener("pointerup", eind, true);
      document.addEventListener("pointercancel", eind, true);
      e.preventDefault();
      return;
    }
    if (!r || !rij || e.target.closest("." + P + "-knop") || e.button !== 0) return;
    if (e.pointerType !== "touch" && !r.hasAttribute("data-druk")) return;
    const x0 = e.clientX, y0 = e.clientY;
    rij.classList.add(P + "-houdt");
    const stop = () => {
      clearTimeout(t);
      rij.classList.remove(P + "-houdt");
      document.removeEventListener("pointerup", stop, true);
      document.removeEventListener("pointercancel", stop, true);
      document.removeEventListener("pointermove", beweeg, true);
    };
    const beweeg = (ev) => { if (Math.hypot(ev.clientX - x0, ev.clientY - y0) > 8) stop(); };
    const t = setTimeout(() => {
      stop();
      druk = { gedaan: true };
      setTimeout(() => { druk = null; }, 600);
      open(r, rij, { modus: "blad", opener: hoofdVan(rij) });
    }, 500);
    document.addEventListener("pointerup", stop, true);
    document.addEventListener("pointercancel", stop, true);
    document.addEventListener("pointermove", beweeg, true);
  });
})();`;
