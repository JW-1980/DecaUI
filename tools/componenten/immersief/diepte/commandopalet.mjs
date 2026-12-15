// Commandopalet: twee varianten met diepte (verzoek operator 25-11-2026). Hoogteniveaus met een tweelaagse schaduw van
// boven (#0f2a5c op lage dekking; de themalaag maakt er --immersie-schaduw van), een getinte sluier, tonale hoogte (in
// een donker thema is een hoger vlak lichter en krijgt het een fijne lichte bovenrand) en een pagina die terugwijkt.
// Alleen transform en opacity bewegen; de schaduwen staan vast op het vlak of vooraf op ::after.
// Het zoeken, filteren, de pijltjes, Enter en Esc komen van het gedrag van de kandidaat (nieuw/commandopalet.mjs), dat
// elk element met data-nw-commandopalet bedient; dit bestand voegt alleen openen, sluiten, de focusval en de lagen toe.
import { diepte } from "../runtime.mjs";

const P = "nw-commandopalet";
const D = "im-d-commandopalet";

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
  x: "M6 6l12 12M18 6L6 18",
};
const ico = (n) => `<svg class="${P}-ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${PAD[n]}"/></svg>`;
const kbd = (t, toets = "") => `<kbd class="${P}-kbd"${toets ? ` data-toets="${toets}"` : ""}>${t}</kbd>`;

// Dezelfde groepen en opties als de toestanden van het component.
const AANBEVOLEN = [["volgende", "Uw volgende stap: btw-aangifte 3e kwartaal controleren", { ico: "kompas", badge: "Aanbevolen", zoek: "volgende stap aanbevolen aanbeveling" }]];
const RECENT = [
  ["facturen", "Facturen", { sub: "Verkoop" }],
  ["nieuwe-factuur", "Nieuwe factuur", { actie: true, ico: "plus", sub: "Verkoop" }],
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
  ["nieuwe-factuur", "Nieuwe factuur", { actie: true, ico: "plus", zoek: "factuur concept verkoop" }],
  ["nieuwe-relatie", "Nieuwe relatie", { actie: true, ico: "mensen", zoek: "relatie klant leverancier" }],
  ["bon", "Bon scannen", { actie: true, ico: "scan", zoek: "bon scan inkoop kosten" }],
  ["bankimport", "Bankafschrift importeren", { actie: true, ico: "download", zoek: "bank import mutaties bestand" }],
];

const optie = (pre, g, [sleutel, label, o]) =>
  `<div role="option" id="${pre}-o-${g}-${sleutel}" class="${P}-optie" data-sleutel="${sleutel}" data-t="${label} ${o.zoek ?? ""}" aria-selected="false"><span class="${P}-ic">${ico(o.ico ?? "pagina")}</span><span class="${P}-tekst"><span class="${P}-label">${label}</span>${o.sub ? `<span class="${P}-sub">${o.sub}</span>` : ""}</span><span class="${P}-soort${o.badge ? ` ${P}-aanbevolen` : ""}">${o.badge ?? (o.actie ? "Actie" : "Pagina")}</span></div>`;
const groep = (pre, g, kop, toon, items, recent = false) =>
  `<div role="group" class="${P}-groep" aria-labelledby="${pre}-g-${g}" data-toon="${toon}"${recent ? " data-recent" : ""}><div class="${P}-kop" id="${pre}-g-${g}">${kop}</div>${items.map((i) => optie(pre, g, i)).join("")}</div>`;
const lijst = (pre) =>
  `<div class="${P}-lijst" role="listbox" id="${pre}-lijst" aria-label="Resultaten">${groep(pre, "a", "Aanbevolen", "altijd", AANBEVOLEN)}${groep(pre, "r", "Recent", "leeg", RECENT, true)}${groep(pre, "p", "Pagina's", "zoek", PAGINAS)}${groep(pre, "c", "Acties", "altijd", ACTIES)}</div>`;
const LEEG = `<div class="${P}-leeg" hidden>${ico("zoek")}<p><strong>Geen pagina of actie gevonden voor ‘<span class="${P}-term"></span>’.</strong></p><p>Probeer een korter woord, zoals ‘factuur’, ‘bank’ of ‘btw’.</p></div>`;
const HINTS = `<span class="${P}-hints">${kbd("↑", "ArrowUp")}${kbd("↓", "ArrowDown")}<span>kiezen</span>${kbd("Enter", "Enter")}<span>openen</span>${kbd("Esc", "Escape")}<span>sluiten</span></span>`;
const veld = (pre, extra = "", na = "") =>
  `${ico("zoek")}<label class="sr-only" for="${pre}-zoek">Zoeken in pagina's en acties</label><input id="${pre}-zoek" class="${P}-zoek" type="text" role="combobox" aria-expanded="true" aria-controls="${pre}-lijst" aria-autocomplete="list" autocomplete="off" spellcheck="false" placeholder="Pagina of actie…" data-plaats="Pagina of actie…" data-start="" value=""${extra}>${na}`;

// De pagina achter het palet: kerncijfers op niveau 1 en een plek voor de melding na een keuze.
const pagina = (titel) =>
  `<div class="${D}-inhoud"><p class="${D}-titel">${titel}</p><div class="${D}-tegels"><div class="${D}-tegel"><p class="${D}-tlabel">Openstaande facturen</p><p class="${D}-cijfer">€&nbsp;12.450,00</p><p class="${D}-tsub">14 open, waarvan 4 vervallen</p></div><div class="${D}-tegel"><p class="${D}-tlabel">Banksaldo</p><p class="${D}-cijfer">€&nbsp;8.312,40</p><p class="${D}-tsub">9 mutaties niet gekoppeld</p></div></div><div class="${D}-tegel"><p class="${D}-tlabel">Te doen</p><ul class="${D}-taken"><li>4 vervallen facturen herinneren</li><li>9 bankmutaties koppelen</li></ul></div><p class="${D}-melding" role="status"></p></div>`;

export const css = `
.im-grid > .im-state:has(.${D}-raam) { grid-column: 1 / -1; }
.im-podium > .${D}-raam { flex: 1 1 100%; }
.${D}-raam {
  --${D}-grond: light-dark(var(--surface-low), var(--surface-lowest));
  --${D}-vlak1: light-dark(var(--surface-lowest), var(--surface-low));
  --${D}-vlak4: light-dark(var(--surface-lowest), var(--surface-high));
  --${D}-put: light-dark(var(--surface-low), var(--surface-lowest));
  --${D}-rand: light-dark(transparent, color-mix(in srgb, var(--on-surface) 12%, transparent));
  --${D}-sluier: light-dark(color-mix(in srgb, var(--color-overlay) 24%, transparent), color-mix(in srgb, var(--color-overlay) 50%, transparent));
  --${D}-onderlijn: light-dark(transparent, color-mix(in srgb, var(--on-surface) 22%, transparent));
  container: imdcp / inline-size;
  position: relative; display: grid; grid-template: 1fr / minmax(0, 1fr); width: 100%; min-width: 0; min-height: 460px; box-sizing: border-box;
  border: 1px solid var(--outline-variant); border-radius: 12px; overflow: hidden; isolation: isolate;
  background: var(--${D}-grond); font-size: .86rem; text-align: left;
}
.${D}-raam p { margin: 0; }
.${D}-raam :focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${D}-raam .${P}-zoek:focus-visible { outline: none; }
.${D}-balk { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px 10px; min-height: 52px; box-sizing: border-box; padding: 4px 8px 4px 14px; border-bottom: 1px solid var(--outline-variant); background: var(--${D}-vlak1); }
.${D}-inhoud { display: grid; gap: 10px; padding: 14px; }
.${D}-titel { font-weight: 700; font-size: .95rem; }
.${D}-tegels { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(190px, 100%), 1fr)); gap: 10px; }
/* Niveau 1: de kerncijfers liggen in rust op de pagina. */
.${D}-tegel { min-width: 0; padding: 12px 14px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--${D}-vlak1); box-shadow: inset 0 1px 0 var(--${D}-rand), 0 1px 2px #0f2a5c15, 0 1px 3px #0f2a5c1a; }
.${D}-tlabel { font-size: .72rem; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; color: var(--on-surface-variant); }
.${D}-cijfer { margin: 2px 0; font-size: 1.35rem; font-weight: 700; white-space: nowrap; font-variant-numeric: tabular-nums; color: var(--on-surface); }
.${D}-tsub { font-size: .8rem; color: var(--on-surface-variant); }
.${D}-taken { margin: 6px 0 0; padding-left: 18px; display: grid; gap: 4px; }
.${D}-melding { padding: 8px 12px; border: 1px solid var(--info-rand); border-radius: 8px; background: var(--info-vlak); color: var(--info-tekst); font-weight: 600; overflow-wrap: break-word; }
.${D}-melding:empty { display: none; }
/* De sluier ligt tussen de pagina en het palet. */
.${D}-sluier { position: absolute; inset: 0; z-index: 2; background: var(--${D}-sluier); opacity: 0; visibility: hidden; transition: opacity .4s ease, visibility 0s .4s; }
.${D}-sluier.${D}-aan { opacity: 1; visibility: visible; transition: opacity .4s ease, visibility 0s; }
.${D}-raam .${P}-optie { min-height: 44px; }
.${D}-raam .${P}-lijst { max-height: 250px; }

/* 1 Modaal palet op niveau 4; de hele app wijkt terug. */
.${D}-modaal > * { grid-area: 1 / 1; min-width: 0; }
.${D}-pagina { position: relative; z-index: 0; align-self: stretch; display: flex; flex-direction: column; transform-origin: 50% 20%; transition: transform .5s cubic-bezier(.2,.8,.2,1); }
.${D}-pagina.${D}-terug { transform: scale(.955) translateY(4px); }
/* 46 px, zodat de knop ook teruggezet (95,5\u00a0%) nog 44 px raakvlak houdt. */
.${D}-pagina .${P}-trigger { min-height: 46px; }
.${D}-raam .${P}.${D}-palet { position: relative; z-index: 3; align-self: start; justify-self: center; width: min(560px, calc(100% - 32px)); max-width: none; margin: 62px 0 18px; background: var(--${D}-vlak4);
  box-shadow: inset 0 1px 0 var(--${D}-rand), 0 8px 16px #0f2a5c1a, 0 24px 56px #0f2a5c26;
  transform: translateY(-10px) scale(.96); transform-origin: 50% 0; opacity: 0; visibility: hidden;
  transition: transform .45s cubic-bezier(.2,.8,.2,1), opacity .3s ease, visibility 0s .45s; }
.${D}-raam .${P}.${D}-palet.${D}-open { transform: none; opacity: 1; visibility: visible; transition: transform .45s cubic-bezier(.2,.8,.2,1), opacity .3s ease, visibility 0s; }
.${D}-palet .${P}-veld { padding-right: 4px; }
.${D}-palet .${P}-sluit { flex: none; }
/* Het venster zelf neemt de focus bij een klik op een leeg deel (tabindex=-1), zodat de focusval blijft gelden; het is geen bedieningselement en krijgt geen ring. */
.${D}-raam .${D}-palet:focus { outline: none; }

/* 2 Uit het zoekveld: een verzonken veld komt omhoog en wordt een paneel op niveau 3. */
.${D}-anker { --${D}-sluier: light-dark(color-mix(in srgb, var(--color-overlay) 14%, transparent), color-mix(in srgb, var(--color-overlay) 40%, transparent)); grid-template: auto 1fr / minmax(0, 1fr); }
.${D}-anker > .${D}-balk { padding: 10px 14px; }
.${D}-anker > .${D}-balk { grid-area: 1 / 1; }
.${D}-anker > .${D}-pagina { grid-area: 2 / 1; }
.${D}-anker > .${D}-sluier { z-index: 2; }
.${D}-doos { position: relative; z-index: 3; flex: 0 1 440px; min-width: 0; }
/* Het veld: in rust verzonken (fijne binnenschaduw bovenaan), open deel van het hogere paneel. */
.${D}-doos .${P}-veld { position: relative; z-index: 1; gap: 8px; padding: 0 8px 0 12px; border-bottom: 0; }
.${D}-doos .${P}-veld::before { content: ""; position: absolute; inset: 0; z-index: -1; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--${D}-put); box-shadow: inset 0 1px 2px #0f2a5c1a; transition: opacity .3s ease; }
.${D}-doos.${D}-open .${P}-veld::before { opacity: 0; }
/* Dicht met de focus in het veld: de ring ligt op het verzonken vlak zelf, anders valt de blauwe lijn van het veld eronder weg. */
.${D}-doos .${P}-veld:focus-within::before { border-color: var(--secondary); box-shadow: inset 0 1px 2px #0f2a5c1a, 0 0 0 2px var(--secondary); }
.${D}-doos .${P}-zoek { min-height: 44px; font-size: .95rem; }
.${D}-uit { position: absolute; top: -6px; left: -6px; right: -6px; display: flex; flex-direction: column; padding-top: 50px; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--${D}-vlak4); overflow: hidden;
  box-shadow: inset 0 1px 0 var(--${D}-rand), 0 4px 8px #0f2a5c1a, 0 12px 28px #0f2a5c24;
  transform: translateY(-8px) scaleY(.94); transform-origin: 50% 0; opacity: 0; visibility: hidden;
  transition: transform .4s cubic-bezier(.2,.8,.2,1), opacity .25s ease, visibility 0s .4s; }
.${D}-doos.${D}-open .${D}-uit { transform: none; opacity: 1; visibility: visible; transition: transform .4s cubic-bezier(.2,.8,.2,1), opacity .25s ease, visibility 0s; }
/* De lijst ligt een tree lager dan het veld: getint, en bij scrollen schuift zij zichtbaar onder het veld door. */
.${D}-uit .${P}-lijst { padding: 6px 10px 10px; background: var(--${D}-put); border-top: 1px solid var(--outline-variant); }
.${D}-onder { position: absolute; left: 0; right: 0; top: 51px; z-index: 1; height: 10px; box-sizing: border-box; border-top: 1px solid var(--${D}-onderlijn); background: linear-gradient(var(--immersie-schaduw), transparent); opacity: 0; pointer-events: none; transition: opacity .2s ease; }
.${D}-onder.${D}-zicht { opacity: 1; }
.${D}-uit .${P}-voet { background: var(--${D}-vlak4); }
/* In een donker thema is de schaduwrand op het donkere paneel bijna onzichtbaar; daar draagt een fijne lichte lijn (--onderlijn) de rand. */
/* De actieve regel tilt op (niveau 2) en houdt de blauwe streep; klikken drukt haar in. De schaduw staat vooraf op ::after. */
.${D}-uit .${P}-optie { border: 1px solid transparent; transition: transform .25s cubic-bezier(.2,.8,.2,1); }
.${D}-uit .${P}-optie::after { content: ""; position: absolute; inset: -1px; border-radius: inherit; box-shadow: 0 2px 4px #0f2a5c15, 0 4px 12px #0f2a5c1f; opacity: 0; transition: opacity .25s ease; pointer-events: none; }
.${D}-uit .${P}-optie[aria-selected="true"] { border-color: var(--outline-variant); background: var(--${D}-vlak4); box-shadow: inset 3px 0 0 var(--primary), inset 0 1px 0 var(--${D}-rand); transform: translateY(-1px); }
.${D}-uit .${P}-optie[aria-selected="true"]::after { opacity: 1; }
.${D}-uit .${P}-optie:active { transform: translateY(0) scale(.985); }
.${D}-uit .${P}-optie:active::after { opacity: 0; }

@container imdcp (max-width: 479px) {
  .${D}-raam .${P}-hints, .${D}-raam .${P}-veld .${P}-kbd, .${D}-raam .${P}-trigger .${P}-kbd { display: none; }
  .${D}-raam .${P}-voet:has(.${P}-status:empty) { min-height: 0; padding: 0; border: 0; }
  .${D}-raam .${P}-optie { display: grid; grid-template-columns: 30px minmax(0, 1fr); column-gap: 10px; row-gap: 3px; align-items: center; }
  .${D}-raam .${P}-optie[hidden] { display: none; }
  .${D}-raam .${P}-ic { grid-row: span 2; }
  .${D}-raam .${P}-soort { grid-column: 2; justify-self: start; }
  .${D}-raam .${P}.${D}-palet { width: calc(100% - 16px); margin-top: 58px; }
  .${D}-raam .${P}-label { overflow-wrap: break-word; }
  .${D}-doos { flex: 1 1 100%; }
  .${D}-balk { padding: 8px 10px; }
}
@media (prefers-reduced-motion: reduce) {
  .${D}-pagina, .${D}-palet, .${D}-uit, .${D}-sluier, .${D}-onder, .${D}-uit .${P}-optie { transition: none !important; }
}
`;

export const js = `
(() => {
  const P = ${JSON.stringify(P)}, D = ${JSON.stringify(D)};
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll("." + D + "-raam").forEach((raam) => {
    const fig = raam.closest("figure");
    const zoek = raam.querySelector("." + P + "-zoek");
    const status = raam.querySelector("." + P + "-status");
    const melding = raam.querySelector("." + D + "-melding");
    const sluier = raam.querySelector("." + D + "-sluier");
    const wis = () => { zoek.value = ""; zoek.dispatchEvent(new Event("input", { bubbles: true })); status.textContent = ""; };
    let timer = 0, open, sluit, isOpen;

    if (raam.dataset.imDCommandopalet === "modaal") {
      // Modaal: de pagina is inert en wijkt terug; focusval; Esc, de sluier, de sluitknop of een keuze sluit.
      const pal = raam.querySelector("." + D + "-palet");
      const pag = raam.querySelector("." + D + "-pagina");
      const opener = raam.querySelector("[data-" + D + "-open]");
      isOpen = () => pal.classList.contains(D + "-open");
      open = (focus = true) => {
        if (isOpen()) return;
        pag.inert = true; pag.classList.add(D + "-terug");
        sluier.classList.add(D + "-aan");
        pal.inert = false; pal.classList.add(D + "-open");
        opener.setAttribute("aria-expanded", "true");
        status.textContent = "";
        if (focus) zoek.focus({ preventScroll: true });
      };
      sluit = (focus = true) => {
        if (!isOpen()) return;
        pal.classList.remove(D + "-open"); pal.inert = true;
        sluier.classList.remove(D + "-aan");
        pag.inert = false; pag.classList.remove(D + "-terug");
        opener.setAttribute("aria-expanded", "false");
        if (focus) opener.focus({ preventScroll: true });
      };
      raam.addEventListener("click", (e) => {
        if (e.target.closest("[data-" + D + "-open]")) { melding.textContent = ""; open(); }
        else if (e.target === sluier) sluit();
      });
      raam.addEventListener("keydown", (e) => {
        if (!isOpen()) {
          if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); melding.textContent = ""; open(); }
          return;
        }
        // Esc in het zoekveld laat het gedrag van de kandidaat eerst het veld wissen; op elk ander element sluit Esc meteen.
        if (e.key === "Escape" && !e.target.closest("." + P + "-zoek")) { e.preventDefault(); sluit(true); return; }
        if (e.key !== "Tab") return;
        const f = [...pal.querySelectorAll("input, button")];
        const i = f.indexOf(document.activeElement);
        e.preventDefault();
        const n = i < 0 ? (e.shiftKey ? f.length - 1 : 0) : (i + (e.shiftKey ? -1 : 1) + f.length) % f.length;
        f[n].focus({ preventScroll: true });
      });
    } else {
      // Aan het veld: geen modaal venster maar een combobox; het paneel opent bij focus, typen of pijl omlaag.
      const doos = raam.querySelector("." + D + "-doos");
      const lijst = raam.querySelector("[role=listbox]");
      const onder = raam.querySelector("." + D + "-onder");
      isOpen = () => doos.classList.contains(D + "-open");
      open = () => {
        if (isOpen()) return;
        doos.classList.add(D + "-open"); sluier.classList.add(D + "-aan");
        zoek.setAttribute("aria-expanded", String(!!lijst.querySelector("[role=option]:not([hidden])")));
        // De actieve regel is weer zichtbaar: de combobox mag er weer naar wijzen.
        const a = lijst.querySelector("[role=option][aria-selected=true]:not([hidden])");
        if (a) zoek.setAttribute("aria-activedescendant", a.id);
      };
      sluit = (focus = false) => {
        doos.classList.remove(D + "-open"); sluier.classList.remove(D + "-aan");
        zoek.setAttribute("aria-expanded", "false");
        zoek.removeAttribute("aria-activedescendant");
        if (focus) zoek.focus({ preventScroll: true });
      };
      raam.addEventListener("focusin", (e) => { if (e.target === zoek) open(); });
      raam.addEventListener("input", (e) => { if (e.target === zoek) open(); });
      raam.addEventListener("focusout", (e) => { if (!doos.contains(e.relatedTarget)) sluit(); });
      // Een klik op het veld opent ook als het de focus al had (na Esc of een keuze).
      raam.addEventListener("click", (e) => { if (e.target === sluier) sluit(); else if (e.target === zoek) open(); });
      raam.addEventListener("keydown", (e) => {
        if (e.target !== zoek || isOpen()) return;
        // Dicht: pijlen, Home, End of Enter openen eerst; zo kiest of verplaatst niets een onzichtbare regel.
        if (["ArrowDown", "ArrowUp", "Home", "End", "Enter"].includes(e.key)) { e.preventDefault(); e.stopPropagation(); open(); }
      });
      lijst.addEventListener("scroll", () => onder.classList.toggle(D + "-zicht", lijst.scrollTop > 2), { passive: true });
    }

    // Esc in een leeg veld: het gedrag van het palet vraagt om sluiten; dit raam sluit zelf.
    raam.addEventListener(P + "-sluit", (e) => { e.stopPropagation(); sluit(true); });
    raam.addEventListener(P + "-gekozen", (e) => {
      sluit(true);
      melding.textContent = "Geopend: " + e.detail + " (voorbeeld; hier opent niets).";
    });
    // Opnieuw afspelen: dicht, leeg, en opnieuw open. Niet doorgeven aan het gedrag van de andere varianten.
    if (fig) fig.addEventListener("im-herspeel", (e) => {
      e.stopPropagation();
      clearTimeout(timer);
      wis(); sluit(false); melding.textContent = "";
      timer = setTimeout(() => { if (fig.classList.contains("im-actief")) open(false); }, rustig ? 0 : 550);
    });
  });
})();
`;

const p1 = `${D}-1`;
const v1 = `<div class="${D}-raam ${D}-modaal" data-${D}="modaal">
<div class="${D}-pagina ${D}-terug" inert><div class="${D}-balk"><span class="${P}-merk">Boekhouder</span><button type="button" class="${P}-trigger" data-${D}-open aria-haspopup="dialog" aria-expanded="true" aria-controls="${p1}" aria-keyshortcuts="Control+K">${ico("zoek")}<span>Zoeken</span>${kbd("Ctrl K")}</button></div>${pagina("Overzicht")}</div>
<div class="${D}-sluier ${D}-aan" aria-hidden="true"></div>
<div class="${P} ${D}-palet ${D}-open" id="${p1}" data-${P} role="dialog" aria-modal="true" aria-labelledby="${p1}-t" tabindex="-1"><h4 class="sr-only" id="${p1}-t">Commando's</h4><div class="${P}-veld">${veld(p1, "", `<button type="button" class="${P}-sluit" aria-label="Commandopalet sluiten">${ico("x")}</button>`)}</div>${lijst(p1)}${LEEG}<div class="${P}-voet">${HINTS}<span class="${P}-status" role="status"></span></div></div>
</div>`;

const p2 = `${D}-2`;
const v2 = `<div class="${D}-raam ${D}-anker" data-${D}="anker">
<div class="${D}-balk"><span class="${P}-merk">Boekhouder</span><div class="${D}-doos ${D}-open" data-${P}><div class="${P}-veld">${veld(p2)}</div><div class="${D}-uit"><span class="${D}-onder" aria-hidden="true"></span>${lijst(p2)}${LEEG}<div class="${P}-voet">${HINTS}<span class="${P}-status" role="status"></span></div></div></div></div>
<div class="${D}-pagina">${pagina("Overzicht")}</div>
<div class="${D}-sluier ${D}-aan" aria-hidden="true"></div>
</div>`;

export const varianten = [
  diepte(
    "Palet boven een teruggezette pagina",
    v1,
    "Het palet ligt als venster op het hoogste niveau, met een korte en een brede zachte schaduw van boven. De hele app eronder, ook de bovenbalk, wijkt iets terug en verdwijnt achter een sluier, zodat duidelijk is dat alleen het palet nu telt. Esc (in een gevuld zoekveld wist Esc eerst de tekst), de sluitknop, de sluier of een keuze laat het palet kleiner worden en wegvallen; de pagina komt weer naar voren en de focus gaat terug naar Zoeken (ook Ctrl+K opent opnieuw). Gebruik dit voor het globale palet dat de app onderbreekt.",
  ),
  diepte(
    "Uit het zoekveld, actieve regel tilt op",
    v2,
    "Dicht ligt het zoekveld verzonken in de bovenbalk (Opnieuw afspelen toont dat). Bij focus of typen komt het omhoog en wordt het de kop van een zwevend paneel, met een lichte sluier over de pagina; de lijst ligt een tree lager en schuift bij scrollen zichtbaar onder het veld door. De actieve regel tilt op met een eigen schaduw en houdt de blauwe streep, zodat de keuze ook zonder diepte te zien is; klikken drukt haar in. Geen modaal venster: Tab of Esc sluit het paneel en de pagina blijft bruikbaar. Voor zoeken dat bij de bovenbalk hoort.",
  ),
];
