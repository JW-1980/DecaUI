// Bestaand component Appschil: de vaste indeling D-6 (bovenbalk, commandobalk, linkerzijbalk, hoofdgebied,
// detailpaneel en statusbalk). Bron: apps/web/src/app/Frame.tsx, app/frame/PortaalSchil.tsx, app/frame/ZijbalkPaneel.tsx
// en gemeenschap/ChatShell.tsx. De onderdelen hebben elk een eigen sectie (bovenbalk, commandobalk, zijmenu,
// detailpaneel, statusbalk); hier gaat het om hun samenspel. De varianten zijn ontwerpverkenningen (ONTWERP).
import { variant, staat } from "../runtime.mjs";

const P = {
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  bank: '<path d="M3 10h18M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18M12 3l9 5H3z"/>',
  zoek: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  bel: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a2 2 0 0 0 3.4 0"/>',
  kruis: '<path d="M18 6 6 18M6 6l12 12"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
  neer: '<path d="m6 9 6 6 6-6"/>',
  huis: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/>',
  bon: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/>',
  boek: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
  balans: '<path d="M12 3v18M5 7h14M5 7l-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z"/>',
  mensen: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M17 4a4 4 0 0 1 0 8M22 21a6 6 0 0 0-4-5.6"/>',
  instel: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  inklap: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M16 15l-3-3 3-3"/>',
  uitklap: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M14 9l3 3-3 3"/>',
  print: '<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
  vraag: '<circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
  wifi: '<path d="M5 12.5a10 10 0 0 1 14 0"/><path d="M2 9a15 15 0 0 1 20 0"/><path d="M8.5 16a5 5 0 0 1 7 0"/><path d="M12 20h.01"/>',
  slot: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  reken: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h8"/>',
  hand: '<path d="M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17"/><path d="m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.8-2.8L14.4 14"/><path d="m2 16 6 6"/>',
  chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  rug: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
};
const ic = (n, cls = "") =>
  `<svg class="nw-appschil-ic ${cls}" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[n]}</svg>`;

const MENU = [
  ["huis", "Dashboard"],
  ["bon", "Facturen"],
  ["bank", "Bank"],
  ["boek", "Journaal"],
  ["balans", "Proefbalans"],
  ["mensen", "Relaties"],
];
/** Zoals startNavItems() in StartZonderAdministratie.tsx, met de groepen van het menu; *Hub* staat er alleen als de chat is ingesteld. */
const MENU_LEEG = [
  ["huis", "Startscherm"],
  ["chat", "Hub"],
  ["reken", "Box 3-rekenhulp", "Belasting"],
  ["hand", "Toeslagen", "Belasting"],
  ["mensen", "Verdeling met partner", "Belasting"],
  ["mensen", "Fiscaal partnerschap", "Belasting"],
  ["balans", "Erven en schenken", "Belasting"],
  ["rug", "Back-up terugzetten", "Instellingen"],
  ["info", "Over Boekhouder", "Instellingen"],
];
const FACTUREN = [
  ["F-2026-0142", "Bakkerij De Korenaar", "€ 1.234,56"],
  ["F-2026-0141", "Studio Lindeboom", "€ 486,00"],
  ["F-2026-0140", "Fietsenmakerij Spaak", "€ 2.109,75"],
  ["F-2026-0139", "Kwekerij Het Zonnehof", "€ 98,40"],
  ["F-2026-0138", "Drukkerij Wolters", "€ 3.250,00"],
  ["F-2026-0137", "Café De Waag", "€ 612,15"],
];

/** De items per groep: losse items in een lijst, een groep met een kopje (zoals `MenuGroep`, hier zonder inklappen). */
const navLijsten = (p, menu, actief) => {
  const delen = [];
  menu.forEach(([i, l, g], n) => {
    const laatste = delen[delen.length - 1];
    if (!laatste || laatste.g !== g) delen.push({ g, items: [] });
    delen[delen.length - 1].items.push(`<li><a href="#appschil" data-nw-as="pagina" title="${l}"${n === actief ? ' aria-current="page"' : ""}>${ic(i)}<span>${l}</span></a></li>`);
  });
  return delen
    .map(({ g, items }, n) => (g ? `<p class="nw-appschil-groep" id="${p}-g${n}">${g}</p><ul aria-labelledby="${p}-g${n}">${items.join("")}</ul>` : `<ul>${items.join("")}</ul>`))
    .join("");
};

/**
 * Een mini-app in het kader van de figuur. De breekpunten van het product (lg 1024 px, xl 1280 px) zijn
 * geschaald naar de breedte van het kader: onder 560 px wordt de zijbalk een uitschuifpaneel, vanaf 760 px
 * staat het detailpaneel rechts. o.max: "tel" of "tab" begrenst het kader.
 */
const app = (p, o = {}) => {
  const leeg = !!o.leeg;
  const menu = leeg ? MENU_LEEG : MENU;
  const actief = o.actief ?? (leeg ? 0 : 1);
  const detail = leeg ? null : o.detail ?? true;
  const navOpen = !!o.navOpen;
  const inert = navOpen ? " inert" : "";
  const titel = o.titel ?? "Facturen";
  const kop = `<header class="nw-appschil-kop" data-nw-as-laag${inert}>
<button type="button" class="nw-appschil-ik nw-appschil-menuknop" data-nw-as="menu" aria-label="Menu openen" title="Menu openen" aria-expanded="${navOpen}" aria-controls="${p}-nav">${ic("menu")}</button>
<span class="nw-appschil-merk"><span class="nw-appschil-logo" aria-hidden="true">${ic("bank")}</span><span class="nw-appschil-mt">Boekhouder</span></span>
${leeg ? `<span class="nw-appschil-geen">Geen administratie geopend</span>` : `<button type="button" class="nw-appschil-adm" aria-label="Administratie wisselen. Huidige administratie: Studio Noorderlicht B.V." title="Administratie wisselen"><span class="nw-appschil-admlet" aria-hidden="true">S</span><span class="nw-appschil-admnaam">Studio Noorderlicht B.V.</span>${ic("neer")}</button>`}
<span class="nw-appschil-ruimte"></span>
${detail === null ? "" : `<button type="button" class="nw-appschil-ik nw-appschil-dknop" data-nw-as="details" aria-controls="${p}-detail"${detail ? " hidden" : ""}>${ic("info")}<span class="nw-appschil-breed">Details tonen</span><span class="nw-appschil-sr">Details tonen</span></button>`}
<button type="button" class="nw-appschil-ik" aria-label="Zoeken of een commando uitvoeren" aria-keyshortcuts="Control+K Meta+K" title="Zoeken (Ctrl K)">${ic("zoek")}</button>
${leeg ? "" : `<button type="button" class="nw-appschil-ik" aria-label="Meldingen, 2 ongelezen" title="Meldingen">${ic("bel")}<span class="nw-appschil-tel" aria-hidden="true">2</span></button>`}
<span class="nw-appschil-ini" title="Aangemeld op deze computer als Sanne de Vries"><span aria-hidden="true">S</span><span class="nw-appschil-sr">Aangemeld op deze computer als Sanne de Vries</span></span>
</header>`;
  const cmd = `<div class="nw-appschil-cmd" role="toolbar" aria-label="Commandobalk" data-nw-as-laag${inert}>
<button type="button" class="nw-appschil-ik">Bestand${ic("neer")}</button><span class="nw-appschil-scheid" aria-hidden="true"></span><span class="nw-appschil-ruimte"></span>
<button type="button" class="nw-appschil-ik nw-appschil-uitleg" aria-label="Uitleg over ${titel}" title="Uitleg over ${titel}">${ic("vraag")}</button>
<button type="button" class="nw-appschil-ik" aria-label="Afdrukken" title="Afdrukken">${ic("print")}<span class="nw-appschil-breed">Afdrukken</span></button>
<a class="nw-appschil-ik" href="#appschil">Hulp</a></div>`;
  const nav = `<nav class="nw-appschil-nav" id="${p}-nav" aria-label="Hoofdmenu">
<div class="nw-appschil-navkop"><span>Boekhouder</span><button type="button" class="nw-appschil-ik" data-nw-as="sluit" aria-label="Menu sluiten" title="Menu sluiten">${ic("kruis")}</button></div>
${`<button type="button" class="nw-appschil-ik nw-appschil-inklap" data-nw-as="inklap" aria-label="${o.ingeklapt ? "Menu uitklappen" : "Menu inklappen"}" title="${o.ingeklapt ? "Menu uitklappen" : "Menu inklappen"}">${ic("inklap", "nw-appschil-dicht")}${ic("uitklap", "nw-appschil-open")}<span>${o.ingeklapt ? "Menu uitklappen" : "Menu inklappen"}</span></button>`}
${navLijsten(p, menu, actief)}
${leeg ? "" : `<ul class="nw-appschil-navonder"><li><a href="#appschil" data-nw-as="pagina" title="Instellingen">${ic("instel")}<span>Instellingen</span></a></li></ul>`}</nav>
<button type="button" class="nw-appschil-doek" data-nw-as="sluit" tabindex="-1" aria-hidden="true"></button>`;
  const rijen = (o.rijen ?? FACTUREN)
    .map(([nr, rel, bedrag], n) => {
      const binnen = `<span><b>${nr}</b> <span class="nw-appschil-rel">${rel}</span></span><span class="nw-appschil-bedrag">${bedrag}</span>`;
      const cls = `nw-appschil-rij${!leeg && n === 0 && detail !== null ? " nw-appschil-gekozen" : ""}`;
      return o.rijKnop ? `<li><button type="button" class="${cls}" data-nw-as="rij" aria-controls="${p}-detail">${binnen}</button></li>` : `<li class="${cls}">${binnen}</li>`;
    })
    .join("");
  const main = leeg
    ? `<h3 tabindex="-1">Welkom bij Boekhouder</h3><p class="nw-appschil-intro">U heeft nog geen administratie. Dat is niet erg: u kunt er nu een aanmaken, eerst oefenen met een voorbeeldadministratie, of rondkijken.</p>
<div class="alert alert-info nw-appschil-melding">Zonder administratie kunt u nog niets vastleggen. Facturen, boekingen en rapporten komen beschikbaar zodra u een administratie heeft aangemaakt.</div>
<div class="nw-appschil-acties"><a class="btn btn-primary" href="#appschil">${ic("plus")}Administratie aanmaken</a><a class="btn btn-secondary" href="#appschil">Oefenadministratie openen</a></div>`
    : `<h3 tabindex="-1" data-nw-as-titel>${titel}</h3><div data-nw-as-inhoud><ul class="nw-appschil-lijst">${rijen}</ul></div>`;
  const aside =
    detail === null
      ? ""
      : `<aside class="nw-appschil-detail" id="${p}-detail" aria-labelledby="${p}-dtitel"${detail ? "" : " hidden"}${inert} data-nw-as-laag>
<div class="nw-appschil-dkop"><h4 id="${p}-dtitel">${ic("info")}Details</h4><button type="button" class="nw-appschil-ik" data-nw-as="details-sluit" aria-label="Paneel sluiten" title="Paneel sluiten">${ic("kruis")}</button></div>
<dl><dt>Factuur</dt><dd>F-2026-0142</dd><dt>Relatie</dt><dd>Bakkerij De Korenaar</dd><dt>Bedrag</dt><dd class="nw-appschil-bedrag">€ 1.234,56</dd><dt>Status</dt><dd><span class="badge badge-info">Open</span></dd></dl>
<p class="nw-appschil-hint">Druk op Esc om het paneel te sluiten</p></aside>`;
  const status = `<footer class="nw-appschil-status" aria-label="Status" data-nw-as-laag${inert}><span class="nw-appschil-ok">${ic("slot")}Lokale database versleuteld</span><span class="nw-appschil-ruimte"></span><span class="nw-appschil-ok">${ic("wifi")}Online</span><span title="Versie van de app; meer in Instellingen → Over">${ic("info")}Versie 3.4.1</span></footer>`;
  return `<section class="nw-appschil-app ${o.cls ?? ""}" aria-label="${o.label ?? "Voorbeeld van de appschil"}"${o.max ? ` data-max="${o.max}"` : ""}${o.attr ?? ""}><div class="nw-appschil-schil"${o.ingeklapt ? " data-ingeklapt" : ""}${navOpen ? " data-nav-open" : ""}>
<a class="nw-appschil-skip" href="#${p}-main" data-nw-as-laag${inert}>Naar de inhoud</a>${kop}${o.geenCmd ? "" : cmd}<div class="nw-appschil-romp">${nav}<div class="nw-appschil-werk">
<section class="nw-appschil-main" id="${p}-main" tabindex="-1" aria-label="Hoofdgebied" data-nw-as-laag${inert}>${main}</section>${aside}</div></div>${status}</div>${o.na ?? ""}</section>`;
};

/** Opstarten: het laadskelet van App.tsx in de vorm van de schil. */
const skelet = `<section class="nw-appschil-app" aria-label="De schil tijdens het opstarten" aria-busy="true"><div class="nw-appschil-schil nw-appschil-laden" role="status" aria-label="Laden">
<span class="nw-appschil-sk"></span><div class="nw-appschil-skromp"><span class="nw-appschil-sk"></span><span class="nw-appschil-sk nw-appschil-skvlak"></span></div><span class="nw-appschil-sk"></span></div></section>`;

/** Vier breedtes naast elkaar, schematisch: wat de schil op 320, 768, 1024 en 1440 px doet. */
const schets = (b, w, vorm) =>
  `<li class="nw-appschil-schets" data-vorm="${vorm}" style="--w:${w}"><div class="nw-appschil-sch" aria-hidden="true"><i class="k"></i><i class="c"></i><i class="n"></i><i class="m"></i><i class="d"></i><i class="s"></i></div><b>${b}</b></li>`;
const breedtes = `<ul class="nw-appschil-schetsen" aria-label="De indeling op vier breedtes">${schets("320 px: menu achter de menuknop, details onder de inhoud", 0.4, "tel")}${schets("768 px: idem, met meer ruimte", 0.62, "tab")}${schets("1024 px: vaste zijbalk, details onder de inhoud", 0.8, "lg")}${schets("1440 px: zijbalk, inhoud en details naast elkaar", 1, "xl")}</ul>`;

export const css = `
.states > .state:has(.nw-appschil-app, .nw-appschil-schetsen), .im-grid > .im-state:has(.nw-appschil-app) { grid-column: 1 / -1; }
.nw-appschil-app { container: nw-appschil / inline-size; position: relative; width: 100%; max-width: 100%; min-width: 0; margin: 0 auto; text-align: left; }
.nw-appschil-app[data-max="tel"] { max-width: 340px; }
.nw-appschil-app[data-max="tab"] { max-width: 680px; }
.nw-appschil-schil { position: relative; display: grid; grid-template-rows: auto auto minmax(0, 1fr) auto; height: 400px; border: 1px solid var(--outline-variant); border-radius: 10px; overflow: hidden; background: var(--surface); color: var(--on-surface); font-size: .82rem; line-height: 1.35; }
[data-max="tel"] > .nw-appschil-schil { height: 520px; border-color: var(--outline); border-radius: 20px; }
.nw-appschil-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.nw-appschil-ic { flex: none; width: 18px; height: 18px; }
.nw-appschil-skip { position: absolute; left: 8px; top: 8px; z-index: 7; padding: 13px 14px; border-radius: 6px; background: var(--primary); color: #fff; text-decoration: none; transform: translateY(-200%); }
.nw-appschil-skip:focus { transform: none; outline: 2px solid var(--secondary); outline-offset: 2px; }
.nw-appschil-kop { display: flex; align-items: center; gap: 4px; min-width: 0; min-height: 52px; padding: 4px 8px; border-bottom: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.nw-appschil-ik { position: relative; display: inline-flex; flex: none; align-items: center; justify-content: center; gap: 6px; min-width: 44px; min-height: 44px; padding: 0 10px; border: 0; border-radius: 6px; background: transparent; color: var(--on-surface-variant); font: inherit; text-decoration: none; cursor: pointer; }
.nw-appschil-ik:hover { background: var(--surface-low); color: var(--on-surface); }
.nw-appschil-ik[hidden] { display: none; }
.nw-appschil-app :is(.nw-appschil-ik, .nw-appschil-adm, .nw-appschil-nav a, .nw-appschil-rij, [tabindex="-1"]):focus-visible { outline: 2px solid var(--secondary); outline-offset: -2px; }
.nw-appschil-merk { display: inline-flex; align-items: center; gap: 8px; flex: none; margin-right: 4px; font-weight: 700; }
.nw-appschil-logo { display: inline-grid; place-items: center; width: 30px; height: 30px; border-radius: 7px; background: var(--primary); color: #fff; }
.nw-appschil-logo .nw-appschil-ic { width: 16px; height: 16px; }
.nw-appschil-adm { display: inline-flex; align-items: center; gap: 8px; min-width: 44px; flex: 0 1 auto; min-height: 44px; padding: 0 8px 0 6px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); color: var(--on-surface); font: inherit; cursor: pointer; }
.nw-appschil-admnaam { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.nw-appschil-admlet { display: inline-grid; flex: none; place-items: center; width: 28px; height: 28px; border-radius: 6px; background: var(--primary); color: #fff; font-weight: 700; }
.nw-appschil-geen { min-width: 0; padding: 0 6px; line-height: 1.2; color: var(--on-surface-variant); }
.nw-appschil-groep { margin: 8px 0 2px; padding: 0 10px; color: var(--on-surface-variant); font-size: .68rem; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; white-space: nowrap; }
[data-ingeklapt] .nw-appschil-groep { height: 1px; margin: 6px 8px; padding: 0; overflow: hidden; background: var(--outline-variant); color: transparent; }
.nw-appschil-ruimte { flex: 1 1 0; min-width: 0; }
.nw-appschil-tel { position: absolute; top: 6px; right: 6px; min-width: 16px; padding: 0 4px; border-radius: 999px; background: var(--primary); color: #fff; font-size: .65rem; font-weight: 700; line-height: 16px; text-align: center; }
.nw-appschil-ini { display: inline-grid; flex: none; place-items: center; width: 32px; height: 32px; margin-left: 4px; border-radius: 50%; background: var(--surface-container); color: var(--primary); font-weight: 700; }
.nw-appschil-cmd { display: flex; flex-wrap: wrap; align-items: center; gap: 0 2px; min-width: 0; min-height: 44px; padding: 0 6px; border-bottom: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.nw-appschil-scheid { width: 1px; height: 22px; margin: 0 4px; background: var(--outline-variant); }
.nw-appschil-breed { display: none; }
.nw-appschil-romp { display: flex; min-width: 0; min-height: 0; }
.nw-appschil-nav { display: flex; flex: none; flex-direction: column; gap: 2px; width: var(--nw-appschil-zb, 184px); padding: 8px 6px; overflow: hidden auto; border-right: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.nw-appschil-nav ul { display: grid; gap: 2px; margin: 0; padding: 0; list-style: none; }
.nw-appschil-nav a { display: flex; align-items: center; gap: 10px; min-height: 44px; padding: 0 10px; border-radius: 6px; color: var(--on-surface-variant); text-decoration: none; white-space: nowrap; }
.nw-appschil-nav a:hover { background: var(--surface-low); color: var(--on-surface); }
.nw-appschil-nav a[aria-current="page"] { background: var(--surface-container); color: var(--primary); font-weight: 600; }
.nw-appschil-nav span { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.nw-appschil-navonder { margin-top: auto !important; padding-top: 6px !important; border-top: 1px solid var(--outline-variant); }
.nw-appschil-inklap { justify-content: flex-start; gap: 10px; white-space: nowrap; }
.nw-appschil-open, [data-ingeklapt] .nw-appschil-dicht { display: none; }
[data-ingeklapt] .nw-appschil-open { display: block; }
.nw-appschil-navkop { display: none; align-items: center; justify-content: space-between; gap: 6px; padding: 0 0 6px 8px; font-weight: 700; }
.nw-appschil-doek { display: none; }
.nw-appschil-werk { display: flex; flex: 1; flex-direction: column; min-width: 0; min-height: 0; }
.nw-appschil-main { flex: 1; min-height: 0; overflow-y: auto; padding: 12px 14px; }
.nw-appschil-main h3 { margin: 0 0 8px; font-size: 1.05rem; }
.nw-appschil-lijst { margin: 0; padding: 0; list-style: none; }
.nw-appschil-rij { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 2px 12px; padding: 9px 6px; border-bottom: 1px solid var(--outline-variant); border-radius: 4px; }
.nw-appschil-rij > span:first-child { min-width: 0; overflow-wrap: break-word; }
.nw-appschil-rij b { white-space: nowrap; }
button.nw-appschil-rij { width: 100%; border-width: 0 0 1px; background: transparent; color: inherit; font: inherit; text-align: left; }
.nw-appschil-gekozen { background: var(--surface-low); }
.nw-appschil-rel { color: var(--on-surface-variant); }
.nw-appschil-bedrag { font-variant-numeric: tabular-nums; white-space: nowrap; }
.nw-appschil-intro { margin: 0 0 10px; color: var(--on-surface-variant); overflow-wrap: break-word; }
.nw-appschil-melding { margin-bottom: 10px; font-size: .8rem; }
.nw-appschil-acties { display: flex; flex-wrap: wrap; gap: 8px; }
.nw-appschil-acties .btn { min-height: 44px; gap: 6px; }
.nw-appschil-acties .nw-appschil-ic { width: 16px; height: 16px; }
.nw-appschil-detail { flex: none; max-height: 45%; overflow-y: auto; padding: 10px 14px; border-top: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.nw-appschil-detail[hidden] { display: none; }
.nw-appschil-dkop { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 8px; padding-bottom: 4px; border-bottom: 1px solid var(--outline-variant); }
.nw-appschil-dkop h4 { display: flex; align-items: center; gap: 6px; margin: 0; font-size: .92rem; }
.nw-appschil-dkop h4 .nw-appschil-ic { color: var(--primary); }
.nw-appschil-detail dl { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 4px 12px; margin: 0; }
.nw-appschil-detail dt { color: var(--on-surface-variant); }
.nw-appschil-detail dd { margin: 0; min-width: 0; overflow-wrap: break-word; }
.nw-appschil-hint { margin: 10px 0 0; padding-top: 6px; border-top: 1px solid var(--outline-variant); color: var(--on-surface-variant); font-size: .74rem; text-align: center; }
.nw-appschil-status { display: flex; flex-wrap: wrap; align-items: center; gap: 2px 12px; min-height: 32px; padding: 2px 10px; border-top: 1px solid var(--outline-variant); background: var(--surface-lowest); color: var(--on-surface-variant); font-size: .74rem; }
.nw-appschil-status > span { display: inline-flex; align-items: center; gap: 5px; white-space: nowrap; }
.nw-appschil-status .nw-appschil-ic { width: 14px; height: 14px; }
.nw-appschil-ok { color: var(--succes-tekst); }
/* Breekpunten van het product (lg, xl) geschaald naar het kader: 560 px en 760 px. */
@container nw-appschil (min-width: 560px) {
  .nw-appschil-menuknop { display: none; }
  .nw-appschil-breed { display: inline; }
  .nw-appschil-dknop .nw-appschil-sr { display: none; }
  .nw-appschil-merk { width: calc(var(--nw-appschil-zb, 184px) - 16px); }
  [data-ingeklapt] { --nw-appschil-zb: 58px; }
  [data-ingeklapt] .nw-appschil-mt { display: none; }
  [data-ingeklapt] .nw-appschil-nav :is(a, .nw-appschil-inklap) { justify-content: center; padding: 0; }
  [data-ingeklapt] .nw-appschil-nav :is(a, .nw-appschil-inklap) > span { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
}
@container nw-appschil (max-width: 559px) {
  .nw-appschil-mt { display: none; }
  .nw-appschil-kop { gap: 0; padding: 4px; }
  .nw-appschil-merk { margin-right: 2px; }
  .nw-appschil-adm { padding: 0 4px 0 7px; gap: 2px; }
  .nw-appschil-admnaam { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  .nw-appschil-nav { position: absolute; inset: 0 auto 0 0; z-index: 6; width: min(220px, 85%); padding-top: 6px; visibility: hidden; transform: translateX(-100%); transition: transform .2s cubic-bezier(.2,0,0,1), visibility 0s linear .2s; }
  [data-nav-open] .nw-appschil-nav { visibility: visible; transform: none; transition: transform .2s cubic-bezier(.2,0,0,1); box-shadow: 0 8px 24px rgba(11,28,48,.16); }
  .nw-appschil-navkop { display: flex; }
  .nw-appschil-inklap { display: none; }
  [data-nav-open] .nw-appschil-doek { display: block; position: absolute; inset: 0; z-index: 5; border: 0; background: rgba(11,28,48,.45); cursor: pointer; }
}
@container nw-appschil (min-width: 760px) {
  .nw-appschil-werk { flex-direction: row; }
  .nw-appschil-detail { width: 236px; max-height: none; border-top: 0; border-left: 1px solid var(--outline-variant); }
}
@media (prefers-reduced-motion: reduce) { .nw-appschil-app * { transition-duration: 0s !important; animation: none !important; } }
/* Opstarten */
.nw-appschil-laden { grid-template-rows: 52px minmax(0, 1fr) 32px; gap: 1px; background: var(--outline-variant); }
.nw-appschil-skromp { display: grid; grid-template-columns: minmax(0, 184px) minmax(0, 1fr); gap: 16px; padding: 16px; background: var(--surface); }
.nw-appschil-sk { display: block; min-height: 20px; background: var(--surface-container); }
.nw-appschil-skvlak { height: 140px; border-radius: 6px; }
@container nw-appschil (max-width: 559px) { .nw-appschil-skromp { grid-template-columns: minmax(0, 1fr); } .nw-appschil-skromp > :first-child { display: none; } }
/* Vier breedtes */
.nw-appschil-schetsen { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 14px; margin: 0; padding: 0; list-style: none; }
.nw-appschil-schets { flex: calc(var(--w) * 4) 1 calc(var(--w) * 150px); min-width: 0; font-size: .74rem; color: var(--on-surface-variant); }
.nw-appschil-schets b { display: block; margin-top: 6px; font-weight: 500; overflow-wrap: break-word; }
.nw-appschil-sch { display: grid; grid-template: "k k k" 10px "c c c" 6px "m m m" 1fr "d d d" 26px "s s s" 6px / 0 minmax(0, 1fr) 0; gap: 2px; height: calc(120px + var(--w) * 30px); padding: 3px; border: 1px solid var(--outline-variant); border-radius: 6px; background: var(--surface-lowest); }
.nw-appschil-sch i { display: block; border-radius: 2px; background: var(--surface-container); }
.nw-appschil-sch .k { grid-area: k; } .nw-appschil-sch .c { grid-area: c; opacity: .7; } .nw-appschil-sch .n { grid-area: n; background: #dbe4ff; } .nw-appschil-sch .m { grid-area: m; background: var(--surface); border: 1px solid var(--outline-variant); } .nw-appschil-sch .d { grid-area: d; background: #e6ecfb; } .nw-appschil-sch .s { grid-area: s; opacity: .7; }
.nw-appschil-schets:is([data-vorm="tel"], [data-vorm="tab"]) .n { display: none; }
.nw-appschil-schets[data-vorm="lg"] .nw-appschil-sch { grid-template: "k k k" 10px "c c c" 6px "n m m" 1fr "n d d" 30px "s s s" 6px / 22% minmax(0, 1fr) 0; }
.nw-appschil-schets[data-vorm="xl"] .nw-appschil-sch { grid-template: "k k k" 10px "c c c" 6px "n m d" 1fr "s s s" 6px / 18% minmax(0, 1fr) 26%; }

/* Varianten */
.im-podium > [class*="im-x-appschil-"] { flex: 1 1 100%; width: 100%; min-width: 0; align-self: stretch; }
.im-x-appschil-duo { display: flex; flex-wrap: wrap; align-items: flex-start; gap: 14px; }
.im-x-appschil-duo > .nw-appschil-app { flex: 1 1 520px; }
.im-x-appschil-duo > .nw-appschil-app[data-max="tel"] { flex: 0 1 320px; }
@container nw-appschil (min-width: 760px) {
  .im-x-appschil-rand .nw-appschil-detail { transition: transform .24s cubic-bezier(.2,0,0,1), opacity .24s; }
  .im-x-appschil-rand .nw-appschil-detail.im-x-appschil-uit { transform: translateX(24px); opacity: 0; }
}
.im-x-appschil-rand .nw-appschil-detail.im-x-appschil-uit { opacity: 0; transition: opacity .2s; }
.im-x-appschil-rand .nw-appschil-detail.im-x-appschil-in { animation: im-x-appschil-in .24s cubic-bezier(.2,0,0,1); }
@keyframes im-x-appschil-in { from { opacity: 0; transform: translateX(24px); } }
@property --im-x-appschil-zb { syntax: "<length>"; inherits: true; initial-value: 184px; }
.im-x-appschil-klap { container-type: inline-size; }
.im-x-appschil-klap .im-x-appschil-rol { overflow-x: auto; overscroll-behavior-x: contain; border-radius: 10px; }
.im-x-appschil-klap .im-x-appschil-rol > .nw-appschil-app { min-width: 600px; }
.im-x-appschil-klap .im-x-appschil-rol:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.im-x-appschil-klap .im-x-appschil-smal { display: none; margin: 0 0 8px; color: var(--on-surface-variant); font-size: .8rem; }
@container (max-width: 599px) { .im-x-appschil-klap .im-x-appschil-smal { display: block; } }
.im-x-appschil-klap .nw-appschil-schil { --im-x-appschil-zb: 184px; --nw-appschil-zb: var(--im-x-appschil-zb); transition: --im-x-appschil-zb .24s cubic-bezier(.2,0,0,1); }
@container nw-appschil (min-width: 560px) {
  .im-x-appschil-klap [data-ingeklapt] { --im-x-appschil-zb: 58px; --nw-appschil-zb: var(--im-x-appschil-zb); }
  .im-x-appschil-klap .nw-appschil-nav span, .im-x-appschil-klap .nw-appschil-mt, .im-x-appschil-klap .nw-appschil-groep { transition: opacity .2s; }
  .im-x-appschil-klap .nw-appschil-nav :is(a, .nw-appschil-inklap), .im-x-appschil-klap [data-ingeklapt] .nw-appschil-nav :is(a, .nw-appschil-inklap) { justify-content: flex-start; padding: 0 14px; }
  .im-x-appschil-klap [data-ingeklapt] .nw-appschil-nav :is(a, .nw-appschil-inklap) > span { position: static; width: 0; height: auto; clip-path: none; opacity: 0; }
}
.im-x-appschil-wissel [data-nw-as-inhoud].im-x-appschil-nieuw, .im-x-appschil-wissel [data-nw-as-titel].im-x-appschil-nieuw { animation: im-x-appschil-pagina .2s cubic-bezier(.2,0,0,1); }
@keyframes im-x-appschil-pagina { from { opacity: 0; transform: translateY(6px); } }
.im-x-appschil-los :is(.nw-appschil-cmd) { position: relative; z-index: 2; }
.im-x-appschil-los .nw-appschil-cmd::after { content: ""; position: absolute; inset: auto 0 -9px; height: 8px; background: linear-gradient(rgba(11,28,48,.12), transparent); opacity: 0; transition: opacity .2s; pointer-events: none; }
.im-x-appschil-los [data-gescrold] .nw-appschil-cmd::after { opacity: 1; }
.im-x-appschil-los .nw-appschil-main h3 { position: sticky; top: -12px; z-index: 1; margin: -12px -14px 8px; padding: 12px 14px 8px; background: var(--surface); }
.im-x-appschil-onder .nw-appschil-werk { position: relative; }
.im-x-appschil-onder .nw-appschil-detail { position: absolute; inset: auto 0 0; z-index: 3; border-radius: 16px 16px 0 0; box-shadow: 0 -6px 18px rgba(11,28,48,.12); transition: transform .26s cubic-bezier(.2,0,0,1), visibility 0s; }
.im-x-appschil-onder .nw-appschil-detail::before { content: ""; display: block; width: 36px; height: 4px; margin: -4px auto 8px; border-radius: 4px; background: var(--outline-variant); }
.im-x-appschil-onder .nw-appschil-detail.im-x-appschil-uit { transform: translateY(105%); visibility: hidden; transition: transform .26s cubic-bezier(.2,0,0,1), visibility 0s .26s; }
.im-x-appschil-onder .nw-appschil-rij { cursor: pointer; min-height: 44px; align-items: center; }
.im-x-appschil-onder .nw-appschil-rij:hover { background: var(--surface-low); }
.im-x-appschil-onder .nw-appschil-main { padding-bottom: 160px; }
.im-x-appschil-punten .im-x-appschil-knop { margin-bottom: 10px; min-height: 44px; }
.im-x-appschil-punten [data-im-x-lm]:not(nav) { position: relative; }
@container nw-appschil (min-width: 560px) { .im-x-appschil-punten nav[data-im-x-lm] { position: relative; } }
.im-x-appschil-punten [data-landmarks] [data-im-x-lm] { outline: 2px dashed #316bf3; outline-offset: -3px; padding-top: 20px; }
.im-x-appschil-punten [data-landmarks] [data-im-x-lm]::before { content: attr(data-im-x-lm); position: absolute; left: 4px; top: 3px; z-index: 4; padding: 0 5px; border-radius: 3px; background: #00288e; color: #fff; font: 600 .62rem/14px ui-monospace, monospace; pointer-events: none; }
.im-x-appschil-punten [data-landmarks] .nw-appschil-kop { align-items: flex-end; }
.im-x-appschil-punten [data-landmarks] .nw-appschil-status { padding-top: 18px; }
.im-x-appschil-punten [data-landmarks] { grid-template-rows: auto auto auto minmax(0, 1fr) auto; }
.im-x-appschil-punten [data-landmarks] .nw-appschil-skip { position: static; justify-self: start; margin: 6px 8px; padding: 13px 14px; line-height: 18px; transform: none; }
.im-x-appschil-breedte .im-x-appschil-keuze { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
.im-x-appschil-breedte .im-x-appschil-keuze .btn { min-height: 44px; }
.im-x-appschil-breedte .im-x-appschil-keuze .btn[aria-pressed="true"] { background: var(--surface-container); color: var(--primary); border-color: var(--primary); }
.im-x-appschil-zweef .nw-appschil-schil { gap: 8px; padding: 8px; border: 0; background: linear-gradient(160deg, #eef3ff, #e7edff 60%, #efecff); }
.im-x-appschil-zweef :is(.nw-appschil-kop, .nw-appschil-cmd, .nw-appschil-nav, .nw-appschil-main, .nw-appschil-detail, .nw-appschil-status) { border: 1px solid rgba(49,107,243,.16); border-radius: 10px; box-shadow: 0 1px 2px rgba(15,42,92,.06), 0 4px 14px rgba(15,42,92,.07); }
.im-x-appschil-zweef .nw-appschil-main { background: var(--surface-lowest); }
.im-x-appschil-zweef .nw-appschil-romp, .im-x-appschil-zweef .nw-appschil-werk { gap: 8px; }
.im-x-appschil-zweef .nw-appschil-status { min-height: 30px; }
@container nw-appschil (max-width: 559px) { .im-x-appschil-zweef .nw-appschil-nav { inset: 8px auto 8px 8px; } }
`;

export const js = `(() => {
  const app = (el) => el.closest(".nw-appschil-app");
  const schil = (a) => a.querySelector(".nw-appschil-schil");
  const lagen = (a) => a.querySelectorAll("[data-nw-as-laag]");
  const zetNav = (a, open) => {
    const s = schil(a);
    s.toggleAttribute("data-nav-open", open);
    lagen(a).forEach((l) => (open ? l.setAttribute("inert", "") : l.removeAttribute("inert")));
    const knop = a.querySelector(".nw-appschil-menuknop");
    knop.setAttribute("aria-expanded", String(open));
    if (open) a.querySelector(".nw-appschil-navkop .nw-appschil-ik").focus({ preventScroll: true });
    else knop.focus({ preventScroll: true });
  };
  const zetDetail = (a, open) => {
    const d = a.querySelector(".nw-appschil-detail");
    const knop = a.querySelector(".nw-appschil-dknop");
    if (!d) return;
    const anim = a.closest(".im-x-appschil-rand, .im-x-appschil-onder");
    clearTimeout(d._t);
    if (open) {
      d.hidden = false;
      if (knop) knop.hidden = true;
      d.classList.remove("im-x-appschil-in");
      void d.offsetWidth;
      if (anim) d.classList.add("im-x-appschil-in");
      d.classList.remove("im-x-appschil-uit");
      // Het product verplaatst de focus hier niet (verbeterpunt 2); alleen de varianten tonen dat voorstel.
      if (anim) d.querySelector(".nw-appschil-dkop .nw-appschil-ik").focus({ preventScroll: true });
    } else {
      const klaar = () => { if (!a.closest(".im-x-appschil-onder")) d.hidden = true; if (knop) { knop.hidden = false; knop.focus({ preventScroll: true }); } };
      if (anim) { d.classList.add("im-x-appschil-uit"); d._t = setTimeout(klaar, 240); } else klaar();
    }
  };
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-nw-as], [data-im-x-as]");
    if (!t || !t.closest(".nw-appschil-app, .im-x-appschil-breedte, .im-x-appschil-punten")) return;
    const soort = t.dataset.nwAs || t.dataset.imXAs;
    const a = app(t);
    if (soort === "menu") zetNav(a, true);
    else if (soort === "sluit") zetNav(a, false);
    else if (soort === "details") zetDetail(a, true);
    else if (soort === "details-sluit") zetDetail(a, false);
    else if (soort === "inklap") {
      const s = schil(a);
      const dicht = !s.hasAttribute("data-ingeklapt");
      s.toggleAttribute("data-ingeklapt", dicht);
      const label = dicht ? "Menu uitklappen" : "Menu inklappen";
      t.setAttribute("aria-label", label); t.title = label; t.querySelector("span").textContent = label;
    } else if (soort === "pagina") {
      e.preventDefault();
      a.querySelectorAll(".nw-appschil-nav [aria-current]").forEach((x) => x.removeAttribute("aria-current"));
      t.setAttribute("aria-current", "page");
      const h = a.querySelector("[data-nw-as-titel]");
      if (h) {
        h.textContent = t.textContent.trim();
        const inhoud = a.querySelector("[data-nw-as-inhoud]");
        [h, inhoud].forEach((x) => { if (!x) return; x.classList.remove("im-x-appschil-nieuw"); void x.offsetWidth; x.classList.add("im-x-appschil-nieuw"); });
        a.querySelectorAll(".nw-appschil-uitleg").forEach((u) => { u.setAttribute("aria-label", "Uitleg over " + h.textContent); u.title = u.getAttribute("aria-label"); });
      }
      if (schil(a).hasAttribute("data-nav-open")) zetNav(a, false);
      else if (h) h.focus({ preventScroll: true });
    } else if (soort === "rij") {
      zetDetail(a, true);
    } else if (soort === "landmarks") {
      const aan = t.getAttribute("aria-pressed") !== "true";
      t.setAttribute("aria-pressed", String(aan));
      t.closest(".im-x-appschil-punten").querySelector(".nw-appschil-schil").toggleAttribute("data-landmarks", aan);
    } else if (soort === "breedte") {
      const fig = t.closest(".im-x-appschil-breedte");
      const doel = fig.querySelector(".nw-appschil-app");
      fig.querySelectorAll("[data-im-x-as=breedte]").forEach((b) => b.setAttribute("aria-pressed", String(b === t)));
      const delen = [...doel.querySelectorAll(".nw-appschil-kop, .nw-appschil-cmd, .nw-appschil-nav, .nw-appschil-main, .nw-appschil-detail, .nw-appschil-status")];
      const voor = delen.map((d) => d.getBoundingClientRect());
      doel.style.transition = "none";
      doel.style.maxWidth = t.dataset.breedte;
      const stil = matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("animaties-uit");
      if (stil || !doel.animate) return;
      delen.forEach((d, n) => {
        const na = d.getBoundingClientRect();
        const dx = voor[n].left - na.left, dy = voor[n].top - na.top;
        if (Math.abs(dx) + Math.abs(dy) < 1) return;
        d.animate([{ transform: "translate(" + dx + "px," + dy + "px)" }, { transform: "none" }], { duration: 260, easing: "cubic-bezier(.2,0,0,1)" });
      });
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const a = e.target.closest && e.target.closest(".nw-appschil-app");
    if (!a) return;
    if (schil(a).hasAttribute("data-nav-open")) { zetNav(a, false); return; }
    if (e.target.closest(".nw-appschil-detail")) zetDetail(a, false);
  });
  document.addEventListener("scroll", (e) => {
    const m = e.target;
    if (!(m instanceof Element) || !m.classList.contains("nw-appschil-main") || !m.closest(".im-x-appschil-los")) return;
    schil(app(m)).toggleAttribute("data-gescrold", m.scrollTop > 2);
  }, true);
  const losBegin = () => document.querySelectorAll(".im-x-appschil-los .nw-appschil-main").forEach((m) => { m.scrollTop = 64; schil(app(m)).toggleAttribute("data-gescrold", m.scrollTop > 2); });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", losBegin, { once: true }); else losBegin();
  document.addEventListener("im-herspeel", (e) => {
    const fig = e.target;
    if (!(fig instanceof Element)) return;
    fig.querySelectorAll(".im-x-appschil-wissel [data-nw-as-titel], .im-x-appschil-wissel [data-nw-as-inhoud]").forEach((x) => { x.classList.remove("im-x-appschil-nieuw"); void x.offsetWidth; x.classList.add("im-x-appschil-nieuw"); });
  }, true);
})();`;

const meer = [
  ["F-2026-0136", "Hoveniersbedrijf Groen", "€ 1.480,00"],
  ["F-2026-0135", "Atelier Ruys", "€ 275,50"],
  ["F-2026-0134", "Bouwbedrijf Van Dam", "€ 8.912,30"],
  ["F-2026-0133", "Praktijk Zuidwal", "€ 340,00"],
];

export const sectie = {
  titel: "Appschil (vaste indeling van het scherm)",
  kandidaat: false,
  bronbestand: "apps/web/src/app/Frame.tsx",
  exports: ["Frame", "PortaalSchil"],
  doel: "De vaste indeling D-6 rond elk scherm: bovenbalk, commandobalk, linkerzijbalk (vast, ingeklapt tot pictogrammen, of op een smal venster een uitschuifpaneel), hoofdgebied, detailpaneel en statusbalk, met de oriëntatiepunten header, nav, main, aside en footer en de link *Naar de inhoud*. Er zijn drie schillen: `Frame` in apps/web/src/app/Frame.tsx (boekhouding), `PortaalSchil` in apps/web/src/app/frame/PortaalSchil.tsx (digitaal dossier, medewerkerportaal) en `ChatShell` in apps/web/src/gemeenschap/ChatShell.tsx (Hub, zonder commandobalk en zonder uitschuifpaneel). Samen gebruikt in 19 bestanden (32 keer; eigen telling 25-11: `Frame` 3 keer in 2 bestanden, `PortaalSchil` in 2, `ChatShell` in 15). `ZijbalkPaneel` deelt de zijbalk tussen boekhouding en portalen. Eén plek bouwt de vorm nog los na: het laadskelet in apps/web/src/app/App.tsx (rond regel 1006). Het staat in apps/web en niet in packages/ui. De onderdelen hebben elk een eigen sectie (bovenbalk, commandobalk, zijmenu, detailpaneel, statusbalk); deze sectie toont hun samenspel. Onderscheid: raster is een hulpstuk, lijst-detail werkt binnen het hoofdgebied en de schermvullende kaartpagina heeft geen schil. In de figuren zijn de breekpunten lg (1024 px) en xl (1280 px) geschaald naar de breedte van het kader (560 en 760 px).",
  props: [
    ["route", "Route", "Het huidige scherm; bepaalt het actieve menu-item, de titel voor de assistent en de paginaovergang (Frame)"],
    ["items", "NavItem[]", "De menu-items, al gefilterd op recht; ook de pagina's in het commandopalet (Frame)"],
    ["administraties", "AdministratieOverzicht[]", "De administraties voor de wisselaar in de bovenbalk (Frame)"],
    ["actief", "AdministratieOverzicht | null", "De geopende administratie; `null` geeft *Geen administratie geopend* (Frame)"],
    ["onKiesAdministratie", "(id: number) => void", "Optioneel: een andere administratie kiezen (Frame)"],
    ["onNieuweAdministratie", "() => void", "Optioneel; alleen gezet als er een administratie aangemaakt kan worden (Frame)"],
    ["acties", "PaletActie[]", "Standaard `[]`: acties in het commandopalet (Frame)"],
    ["gebruiker", "string | null", "Wie is aangemeld, voor de bovenbalk (Frame)"],
    ["status", "StatusInhoud | null", "Wat dit scherm in de statusbalk zet; verbinding en versie staan er altijd (Frame en PortaalSchil)"],
    ["modusbalk", "ReactNode", "Standaard `null`: de modusbalk van de werkomgevingsmodus boven de inhoud (Frame)"],
    ["meldingenBel", "ReactNode", "Standaard `null`: de bel met het aantal ongelezen meldingen (Frame)"],
    ["children", "ReactNode", "De inhoud van het hoofdgebied (beide)"],
    ["ondertitel · midden · rechts", "string · ReactNode · ReactNode", "PortaalSchil: naam van het portaal onder de productnaam, het midden en de rechterkant van de kopbalk (rechts vanaf lg)"],
    ["menuLabel · menu · actief · menuOnder", "string · PortaalMenuItem[] · string | null · PortaalMenuItem[]", "PortaalSchil: naam en items van het menu, het actieve item en de handelingen onder een lijn in het uitschuifmenu (standaard `[]`)"],
    ["useDetails(inhoud)", "hook", "Een pagina zet de inhoud van het detailpaneel; zonder inhoud is er geen paneel"],
  ],
  staten: [
    staat("Desktop: zijbalk uit, detailpaneel open", app("nw-appschil-s1", {}), "Vanaf xl staat het detailpaneel rechts (21,25rem). *Paneel sluiten* of `Esc` sluit het; de bovenbalk toont dan *Details tonen* en de focus gaat naar die knop. Na *Details tonen* verdwijnt die knop en verplaatst het product de focus niet; dat doet dit voorbeeld ook niet (zie verbeterpunt 2)."),
    staat("Zijbalk ingeklapt (alleen pictogrammen)", app("nw-appschil-s2", { ingeklapt: true, actief: 2 }), "Vanaf lg (hier: vanaf 560 px kaderbreedte); de knop boven in de zijbalk wisselt tussen *Menu inklappen* en *Menu uitklappen*. De labels blijven als `title` en toegankelijke naam. Op een smal venster geldt de stand niet."),
    staat("Tablet en laptop: detailpaneel onder de inhoud", app("nw-appschil-s3", { max: "tab", label: "De appschil op een tabletbreedte" }), "Onder xl staat het paneel onder de inhoud, hoogstens 45\u00a0% van de hoogte, met een rand erboven. Het hoofdgebied blijft scrollen."),
    staat("Telefoon: uitschuifmenu open", app("nw-appschil-s4", { max: "tel", navOpen: true, detail: false, label: "De appschil op een telefoon met het menu open" }), "Onder lg is de zijbalk een uitschuifpaneel (hoogstens 85\u00a0% breed) met een doek. De rest is `inert`; de focus staat op *Menu sluiten*; `Esc`, de doek of een keuze sluit het en de focus keert terug naar de menuknop."),
    staat("Zonder administratie (lege schil)", app("nw-appschil-s5", { leeg: true, titel: "Startscherm" }), "Zoals `StartZonderAdministratie`: het menu van `startNavItems()` (*Startscherm*, *Hub* als de chat is ingesteld, vijf items onder *Belasting* en *Back-up terugzetten* en *Over* onder *Instellingen*), hier zonder *Veelgebruikt* en zonder het inklappen van de groepen. In de bovenbalk staat *Geen administratie geopend* als gewone tekst, zonder wisselknop, en er is geen meldingenbel en geen detailpaneel."),
    staat("Opstarten: skelet in de vorm van de schil", skelet, "Het laadskelet in `App.tsx` bouwt de vorm nu los na (rijen 4rem, 1fr en 2rem). Het hoort bij de schil, zodat het meebeweegt als de maten veranderen."),
    staat("Vier breedtes naast elkaar", breedtes, "320 en 768 px: menuknop met uitschuifpaneel, details onder de inhoud. 1024 px: vaste zijbalk. 1440 px: details rechts. Nooit horizontaal scrollen: de enige kolom is `minmax(0,1fr)` (F33)."),
  ],
  verbeterpunten: [
    "Voorstel: één schil in packages/ui met de vaste delen als vakken (bovenbalk, commandobalk, zijbalk, detailpaneel, statusbalk), zodat `Frame`, `PortaalSchil` en `ChatShell` hetzelfde gedrag krijgen; nu mist `ChatShell` het uitschuifpaneel (de zijbalk staat ook op de telefoon vast), het `inert` bij een open menu en het paneel onder de inhoud (`hidden xl:flex`).",
    "Voorstel: na *Details tonen* de focus naar de sluitknop van het paneel zetten; nu verdwijnt de knop die de focus had, zodat een toetsenbordgebruiker zijn plek kwijt is.",
    "Voorstel: het laadskelet uit `App.tsx` en de link *Naar de inhoud* (in `ChatShell` een vaste tekst in plaats van `t(\"app.overslaan\")`) door de schil zelf laten leveren, met dezelfde maattokens (`--spacing-bovenbalk`, `-zijbalk`, `-zijbalk-inklap`, `-detailpaneel`, `-statusbalk`).",
  ],
};

export const varianten = [
  variant("Lade en paneel uit hun rand",
    `<div class="im-x-appschil-duo im-x-appschil-rand">${app("im-x-appschil-v1", { label: "Desktop" })}${app("im-x-appschil-v1t", { max: "tel", detail: false, label: "Telefoon" })}</div>`,
    "Het detailpaneel schuift 24 px in vanaf de rechterrand en vervaagt (240 ms); op de telefoon komt het menu in 200 ms uit de linkerrand met een doek, zoals `ZijbalkPaneel` nu doet. Sluiten keert om en zet de focus terug op de knop die opende. Tik op *Paneel sluiten*, *Details tonen* of de menuknop."),
  variant("Zijbalk klapt vloeiend in",
    `<div class="im-x-appschil-klap"><p class="im-x-appschil-smal">De vaste zijbalk bestaat pas vanaf laptopbreedte; op de telefoon is het menu een uitschuifpaneel. Dit voorbeeld houdt daarom de laptopbreedte: schuif het kader opzij.</p><div class="im-x-appschil-rol" tabindex="0" role="region" aria-label="Voorbeeld op laptopbreedte, horizontaal te schuiven">${app("im-x-appschil-v2", { detail: false, ingeklapt: true })}</div></div>`,
    "Staat in rust ingeklapt. De breedte van de zijbalk is een `@property`-waarde die in 240 ms tussen 15rem en 3,5rem gaat; de labels vervagen in 200 ms en het hoofdgebied schuift mee. Nu springt de breedte direct. Kies *Menu uitklappen* en daarna *Menu inklappen*. Op een smal venster bestaat de stand niet; het kader houdt dan de laptopbreedte en schuift binnen de figuur."),
  variant("Paginawissel: inhoud schuift 6 px in",
    `<div class="im-x-appschil-wissel">${app("im-x-appschil-v3", { detail: false })}</div>`,
    "Na een keuze in het menu komen titel en inhoud in 200 ms 6 px omhoog en vervagen in, zoals `PaginaOvergang` in `Frame.tsx` doet (categorie *pagina*); de schil zelf staat stil. Kies een ander menu-item."),
  variant("Balken komen los bij scrollen",
    `<div class="im-x-appschil-los">${app("im-x-appschil-v4", { detail: false, rijen: FACTUREN.concat(meer) })}</div>`,
    "De lijst staat al iets gescrold, zodat de schaduw en de vaste titel in rust te zien zijn. Zodra het hoofdgebied scrolt, verschijnt onder de commandobalk een zachte schaduw (200 ms) en blijft de paginatitel staan; terug bovenaan verdwijnt de schaduw weer. Scroll in de lijst."),
  variant("Telefoon: details als onderlade",
    `<div class="im-x-appschil-onder">${app("im-x-appschil-v5", { max: "tel", label: "Telefoon met details als onderlade", rijKnop: true })}</div>`,
    "Verkenning: in het product staat het paneel onder xl vast onder de inhoud. Hier komt het als onderlade in 260 ms omhoog over hoogstens 45\u00a0% van het scherm, zonder doek, zodat de lijst bruikbaar blijft. Tik op een factuur of op *Paneel sluiten*."),
  variant("Oriëntatiepunten tonen",
    `<div class="im-x-appschil-punten"><button type="button" class="btn btn-secondary im-x-appschil-knop" data-im-x-as="landmarks" aria-pressed="true">Oriëntatiepunten tonen</button>${app("im-x-appschil-v6", {})
      .replace('class="nw-appschil-schil"', 'class="nw-appschil-schil" data-landmarks')
      .replace('<header class="nw-appschil-kop"', '<header data-im-x-lm="header" class="nw-appschil-kop"')
      .replace('<nav class="nw-appschil-nav"', '<nav data-im-x-lm="nav" class="nw-appschil-nav"')
      .replace('<section class="nw-appschil-main"', '<section data-im-x-lm="main" class="nw-appschil-main"')
      .replace('<aside class="nw-appschil-detail"', '<aside data-im-x-lm="aside" class="nw-appschil-detail"')
      .replace('<footer class="nw-appschil-status"', '<footer data-im-x-lm="footer" class="nw-appschil-status"')}</div>`,
    "Zonder beweging: een gestippelde rand en een etiket links boven per oriëntatiepunt, in een eigen strook zodat het geen bediening bedekt, en de link *Naar de inhoud* staat zichtbaar in een eigen rij boven de bovenbalk, waar hij in het product bij focus verschijnt. Voor ontwikkelaars en toegankelijkheidscontrole, niet voor gewone gebruikers. De knop wisselt `aria-pressed`."),
  variant("Breedte wisselt: de schil herschikt zich",
    `<div class="im-x-appschil-breedte"><div class="im-x-appschil-keuze" role="group" aria-label="Breedte van het voorbeeld"><button type="button" class="btn btn-secondary" data-im-x-as="breedte" data-breedte="320px" aria-pressed="false">Telefoon</button><button type="button" class="btn btn-secondary" data-im-x-as="breedte" data-breedte="540px" aria-pressed="false">Tablet</button><button type="button" class="btn btn-secondary" data-im-x-as="breedte" data-breedte="700px" aria-pressed="false">Laptop</button><button type="button" class="btn btn-secondary" data-im-x-as="breedte" data-breedte="100%" aria-pressed="true">Breed</button></div>${app("im-x-appschil-v7", {})}</div>`,
    "Kies een breedte: het kader verandert direct van maat en de delen glijden in 260 ms van hun oude naar hun nieuwe plek (FLIP, alleen `transform`), zodat zichtbaar is waar zijbalk en detailpaneel heen gaan. Op een smal scherm zijn de bredere keuzes begrensd door het scherm."),
  variant("Zwevende panelen",
    `<div class="im-x-appschil-zweef">${app("im-x-appschil-v8", {})}</div>`,
    "Decoratief en stil: de delen liggen als losse panelen met tussenruimte en een zachte tweelaagse schaduw op een licht blauw vlak. Er beweegt niets extra. Alleen voor een eerste kennismaking of een presentatie, niet als standaard."),
];
