// Kandidaat-component Uitklapper (details/summary, accordeon met groep, teller, uitgeschakeld).
// Ontwerp, geen implementatie in packages/ui (CLAUDE.md §2.1). Echte <details>/<summary>: toetsenbord en
// schermlezer werken zonder script; het script doet alleen wat <details> niet zelf kan.
import { variant, staat } from "../runtime.mjs";

const N = "nw-uitklapper-";
const X = "im-x-uitklapper-";
let teller = 0;

const chev = `<span class="${N}chev" aria-hidden="true"><svg viewBox="0 0 16 16" focusable="false"><path d="M3.5 6l4.5 4.5L12.5 6"/></svg></span>`;

// Eén uitklapper. `groep` geeft een gedeelde naam: dan sluit het openen van de ene de andere (native `name`).
const dt = (titel, inhoud, o = {}) => {
  const { open = false, tel = "", status = "", uit = false, groep = "", sub = "", cls = "", sum = "", binnen = "", attr = "" } = o;
  return `<details class="${N}d ${uit ? N + "uit " : ""}${cls}"${open ? " open" : ""}${groep ? ` name="${groep}"` : ""}${attr}><summary class="${N}sum ${sum}"${uit ? ' aria-disabled="true"' : ""}>${binnen}<span class="${N}kop"><span class="${N}titel">${titel}</span>${sub ? `<span class="${N}sub">${sub}</span>` : ""}</span>${tel !== "" ? `<span class="${N}tel">${tel}</span>` : ""}${status}${chev}</summary><div class="${N}inh">${inhoud}</div></details>`;
};
const badge = (t, soort = "info") => `<span class="${N}badge ${N}${soort}">${t}</span>`;
const groepNaam = () => `${N}g${++teller}`;

const factuurtekst = "Factuur 2026-0412 aan Bakkerij De Gouden Korst, €&nbsp;1.210,00 incl. btw. Vervaldatum 14 december 2026.";
const btwtekst = "Het tarief volgt de geldigheidsdatum van de factuur. Een tariefwijziging herschrijft nooit eerdere boekingen.";
const bankTekst = "Zeven mutaties wachten op beoordeling. De assistent doet voorstellen; jij keurt ze goed.";

const sGroep = groepNaam();
const sGroepFocus = groepNaam();

const staten = [
  staat(
    "Dicht",
    dt("Betalings&shy;voorwaarden", factuurtekst, { sub: "Termijn en kortingen" }),
    "Samenvatting is de hele rij en minimaal 44px hoog; het chevron wijst naar beneden. Een echte `summary`, dus Enter en spatie werken zonder script.",
  ),
  staat(
    "Open",
    dt("Betalings&shy;voorwaarden", factuurtekst, { open: true, sub: "Termijn en kortingen" }),
    "Het chevron is omgedraaid en de inhoud staat onder de samenvatting. De open stand staat in het `open`-attribuut, niet in een CSS-klasse.",
  ),
  staat(
    "Met teller of status in de kop",
    dt("Bank&shy;mutaties", bankTekst, { tel: "7", status: badge("Nieuw"), sub: "Afschrift november" }) +
      `<div class="${N}ruimte"></div>` +
      dt("Btw-controle", btwtekst, { status: badge("Klaar", "succes"), open: true }),
    "Teller en status staan in de samenvatting en maken deel uit van de toegankelijke naam. Status is tekst en kleur, nooit alleen kleur; een teller op nul verdwijnt.",
  ),
  staat(
    "Groep, één open",
    `<div class="${N}groep" role="group" aria-label="Veelgestelde vragen">${dt("Wanneer is de aangifte klaar?", "Zodra de 21 controlepunten zijn gehaald.", { groep: sGroep, open: true })}${dt("Wat doet de assistent?", "Hij stelt voor; jij beslist en boekt.", { groep: sGroep })}${dt("Kan ik exporteren?", "Ja, volledig en zonder lock-in.", { groep: sGroep })}</div>`,
    "Gedeelde `name` op de details: het openen van de ene sluit de andere, zonder script. Met meer dan één open (`name` weglaten) is het een lijst van losse uitklappers.",
  ),
  staat(
    "Uitgeschakeld",
    dt("Cloudsynchronisatie", "Alleen beschikbaar met een cloudwerkomgeving.", { uit: true, sub: "Alleen met een cloudwerkomgeving"}),
    "`aria-disabled=true` op de samenvatting: blijft focusbaar zodat de reden voorgelezen wordt, maar klik, Enter en spatie klappen niet uit. De reden staat in de samenvatting zelf.",
  ),
  staat(
    "Geneste uitklapper",
    dt(
      "Rekeningschema",
      `<p class="${N}tekst">Hoofdgroepen van het referentiegrootboekschema.</p>${dt("Vlottende activa", "Debiteuren, bank, kas en overlopende activa.", { cls: N + "diep", open: true })}${dt("Eigen vermogen", "Kapitaal en resultaat boekjaar.", { cls: N + "diep" })}`,
      { open: true, tel: "2" },
    ),
    "Eén niveau nesten is genoeg; de binnenste krijgt een lichtere rand en minder inspringing zodat de hiërarchie leesbaar blijft.",
  ),
  staat(
    "Smal scherm (300px)",
    `<div class="${N}smal">${dt("Btw-aangifte vierde kwartaal", "Rubriek 1a: €&nbsp;4.287,00 aan omzetbelasting. Rubriek 5b: €&nbsp;1.026,15 voorbelasting.", { sub: "Tijdvak oktober tot en met december, indienen vóór 31 januari", tel: "3", open: true })}</div>`,
    "De samenvatting breekt de titel en toelichting onder elkaar af; teller en chevron blijven op een vaste plek aan de rechterkant.",
  ),
];

export const sectie = {
  titel: "Uitklapper",
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/Uitklapper.tsx",
  exports: ["Uitklapper"],
  doel: "Toont of verbergt aanvullende inhoud onder een kopregel: `Uitklapkop` (volle breedte, chevron die meedraait, `aria-expanded`/`aria-controls`, optioneel in een h2–h4) met het paneel eronder. Gecontroleerd (`open` en `onOpenChange`) of ongecontroleerd (`standaardOpen`), en met `alsKaart` in een `Kaart`. Een dicht paneel staat niet in de pagina. Gebouwd in packages/ui (COMPONENT-STANDAARD-1, 30-11-2026) uit `InklapKaart` en `Uitklap` in `apps/web/src/paginas/controle/Acc60Gedeeld.tsx`, die nu dunne lagen zijn. De groep waarin één blok tegelijk open is en de overige losse bouwsels (48 bestanden met `<details>`, 104 met eigen `aria-expanded`-knoppen) zijn het vervolg.",
  props: [
    ["titel","ReactNode","De tekst in de kop; de hele kop is de knop."],
    ["meta","ReactNode","Extra regel naast de titel, bijvoorbeeld een telling."],
    ["open / onOpenChange","boolean / (open: boolean) => void","Gecontroleerd gebruik; `onOpenChange` wordt ook ongecontroleerd aangeroepen."],
    ["standaardOpen","boolean","Ongecontroleerd: de begintoestand; standaard dicht."],
    ["kopNiveau","2 | 3 | 4","Zet de kop in een h2–h4; standaard geen kop."],
    ["alsKaart","boolean","In een `Kaart` met rand en opvulling."],
    ["paneelId","string","Een eigen id voor het paneel (`aria-controls`)."],
  ],
  staten,
  verbeterpunten: [
    "Eén component vervangt 48 `<details>`-bouwsels met 25 klassen en 104 eigen `aria-expanded`-knoppen, met uiteenlopende raakzones en chevrons.",
    "Raakzone is de hele rij en minimaal 44px; de voorkeur voor minder beweging geldt op één plek in plaats van per scherm.",
    "Native `details`/`summary` met `name` voor de groep: toetsenbord, zoeken-in-pagina en schermlezer werken zonder eigen script, en een uitgeschakelde stand blijft uitlegbaar.",
  ],
};

export const css = `
.${N}d { min-width: 0; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); }
.${N}d.${N}diep { margin-top: 8px; background: var(--surface); border-color: var(--surface-high); }
.${N}sum { display: flex; align-items: center; gap: 10px; min-height: 44px; padding: 6px 12px; border-radius: 8px; cursor: pointer; list-style: none; color: var(--on-surface); }
.${N}sum::-webkit-details-marker { display: none; }
.${N}sum:hover { background: var(--surface-low); }
.${N}sum:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${N}kop { flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.${N}titel { font-weight: 600; font-size: .95rem; overflow-wrap: break-word; }
.${N}sub { color: var(--on-surface-variant); font-size: .78rem; overflow-wrap: anywhere; }
.${N}tel { flex: none; min-width: 24px; padding: 0 8px; border-radius: 999px; background: var(--surface-container); font-size: .78rem; font-weight: 700; line-height: 22px; text-align: center; font-variant-numeric: tabular-nums; }
.${N}chev { flex: none; display: grid; place-items: center; width: 24px; height: 24px; color: var(--on-surface-variant); transition: transform .22s cubic-bezier(.2,.8,.2,1); }
.${N}chev svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.${N}d[open] > .${N}sum .${N}chev { transform: rotate(180deg); }
.${N}d[open] > .${N}sum { border-bottom-left-radius: 0; border-bottom-right-radius: 0; border-bottom: 1px solid var(--outline-variant); }
.${N}inh { min-width: 0; padding: 10px 12px 12px; font-size: .9rem; color: var(--on-surface-variant); overflow-wrap: break-word; hyphens: manual; }
.${N}d[open] > .${N}inh { animation: ${N}in .22s ease-out; }
@keyframes ${N}in { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
.${N}tekst { margin: 0; }
.${N}ruimte { height: 8px; }
.${N}badge { flex: none; padding: 1px 8px; border-radius: 999px; border: 1px solid var(--info-rand); background: var(--info-vlak); color: var(--info-tekst); font-size: .72rem; font-weight: 700; line-height: 20px; white-space: nowrap; }
.${N}succes { border-color: var(--succes-rand); background: var(--succes-vlak); color: var(--succes-tekst); }
.${N}neutraal { border-color: var(--outline-variant); background: var(--surface-container); color: var(--on-surface-variant); }
.${N}groep { min-width: 0; border: 1px solid var(--outline-variant); border-radius: 8px; overflow: hidden; background: var(--surface-lowest); }
.${N}groep > .${N}d { border: 0; border-radius: 0; border-bottom: 1px solid var(--outline-variant); }
.${N}groep > .${N}d:last-child { border-bottom: 0; }
.${N}groep > .${N}d[open] > .${N}sum { border-bottom: 1px solid var(--outline-variant); border-radius: 0; }
.${N}uit { background: var(--disabled); }
.${N}uit > .${N}sum { cursor: not-allowed; color: var(--on-disabled); }
.${N}uit > .${N}sum:hover { background: transparent; }
.${N}uit .${N}chev { opacity: .45; }
.${N}smal { max-width: 300px; min-width: 0; border: 1px dashed var(--outline-variant); border-radius: 8px; padding: 6px; }
@media (prefers-reduced-motion: reduce) { .${N}chev { transition: none; } .${N}d[open] > .${N}inh { animation: none; } }

/* ---- Varianten ---- */
.${X}vol { width: 100%; min-width: 0; }
.${X}vol .${N}d { border-radius: 10px; }
.${X}rij { display: grid; gap: 8px; width: 100%; min-width: 0; }

/* 1 zachte hoogte */
.${X}hoogte { interpolate-size: allow-keywords; border-color: #c9d6f5; background: linear-gradient(180deg, #fff, #f6f8ff); }
.${X}hoogte::details-content { block-size: 0; overflow: hidden; opacity: 0; transition: block-size .42s cubic-bezier(.2,.8,.2,1), opacity .3s ease, content-visibility .42s allow-discrete; }
.${X}hoogte[open]::details-content { block-size: auto; opacity: 1; }
.${X}hoogte[open] > .${N}inh { animation: none; }
.${X}hoogte .${N}chev { transition: transform .42s cubic-bezier(.2,.8,.2,1); }

/* 2 accentlijn */
.${X}accent { position: relative; overflow: hidden; border-radius: 10px; }
.${X}accent::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 4px; background: linear-gradient(180deg, #316bf3, #00288e); transform: scaleY(0); transform-origin: top; transition: transform .45s cubic-bezier(.2,.8,.2,1); }
.${X}accent[open]::before { transform: scaleY(1); }
.${X}accent[open] { background: linear-gradient(90deg, #eef3ff, #fff 60%); border-color: #b9c9f2; }
.${X}accent .${N}chev { border-radius: 50%; border: 1px solid var(--outline-variant); background: var(--surface-lowest); transition: transform .3s cubic-bezier(.2,.8,.2,1), background-color .3s, color .3s; }
.${X}accent[open] > .${N}sum .${N}chev { background: var(--primary); color: #fff; border-color: var(--primary); }

/* 3 stappen */
.${X}stappen { width: 100%; min-width: 0; }
.${X}voortgang { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 0 0 6px; font-size: .8rem; color: var(--on-surface-variant); }
.${X}balk { height: 6px; margin-bottom: 10px; border-radius: 999px; background: var(--surface-container); overflow: hidden; }
.${X}balk span { display: block; height: 100%; border-radius: inherit; background: linear-gradient(90deg, #316bf3, #00288e); transform: scaleX(var(--p, 0)); transform-origin: left; transition: transform .5s cubic-bezier(.2,.8,.2,1); }
.${X}nr { flex: none; display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; border: 2px solid var(--outline); font-size: .8rem; font-weight: 700; color: var(--on-surface-variant); background: var(--surface-lowest); transition: background-color .3s, border-color .3s, color .3s; }
.${X}nr svg { display: none; width: 16px; height: 16px; fill: none; stroke: #fff; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
.${X}stap[open] > .${N}sum .${X}nr { border-color: var(--primary); color: var(--primary); }
.${X}stap[data-klaar] > .${N}sum .${X}nr { background: var(--succes-tekst); border-color: var(--succes-tekst); }
.${X}stap[data-klaar] > .${N}sum .${X}nr b { display: none; }
.${X}stap[data-klaar] > .${N}sum .${X}nr svg { display: block; }
.${X}stap[data-klaar] .${N}titel { color: var(--on-surface-variant); }
.${X}stap .btn { margin-top: 10px; min-height: 44px; }

/* 4 spotlight */
@property --mx { syntax: "<percentage>"; inherits: false; initial-value: 50%; }
@property --my { syntax: "<percentage>"; inherits: false; initial-value: 50%; }
@property --uk-lv { syntax: "<number>"; inherits: false; initial-value: 0; }
.${X}spot { border-radius: 12px; background-image: radial-gradient(circle 120px at var(--mx) var(--my), rgba(49,107,243,calc(.16 * var(--uk-lv))), transparent); transition: --uk-lv .3s; }
.${X}spot:hover, .${X}spot:focus-within { --uk-lv: 1; }
.${X}spot[open] { border-color: #a9bdf0; }
.${X}spot > .${N}sum:hover { background: transparent; }
.${X}spot[open] > .${N}sum { border-radius: 12px 12px 0 0; }

/* 5 alles openen */
.${X}balkje { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 8px; }
.${X}balkje .${N}telling { font-size: .8rem; color: var(--on-surface-variant); }
.${X}balkje .btn { min-height: 44px; }
.${X}plat { border: 0; border-top: 1px solid var(--outline-variant); border-radius: 0; background: transparent; }
.${X}plat:last-child { border-bottom: 1px solid var(--outline-variant); }
.${X}plat > .${N}sum { border-radius: 0; padding-left: 4px; padding-right: 4px; }
.${X}plat[open] > .${N}sum { border-bottom: 0; }
.${X}plat > .${N}inh { padding: 0 4px 12px 4px; }
.${X}plat .${N}chev { position: relative; }
.${X}plat .${N}chev svg { display: none; }
.${X}plat .${N}chev::before, .${X}plat .${N}chev::after { content: ""; position: absolute; left: 4px; right: 4px; top: 11px; height: 2px; border-radius: 1px; background: currentColor; transition: transform .3s cubic-bezier(.2,.8,.2,1); }
.${X}plat .${N}chev::after { transform: rotate(90deg); }
.${X}plat[open] > .${N}sum .${N}chev { transform: none; color: var(--primary); }
.${X}plat[open] > .${N}sum .${N}chev::after { transform: rotate(0deg); }

/* 6 tijdlijn */
.${X}tijd { list-style: none; margin: 0; padding: 0 0 0 4px; width: 100%; min-width: 0; position: relative; }
.${X}tijd::before { content: ""; position: absolute; left: 17px; top: 18px; bottom: 18px; width: 2px; background: var(--outline-variant); }
.${X}tijd > li { position: relative; padding-left: 30px; margin-bottom: 6px; min-width: 0; }
.${X}tijd > li::before { content: ""; position: absolute; left: 8px; top: 15px; width: 12px; height: 12px; border-radius: 50%; background: var(--surface-lowest); border: 2px solid var(--outline); box-sizing: border-box; }
.${X}tijd > li:has(> details[open])::before { background: var(--primary); border-color: var(--primary); }
.${X}tijd > li:has(> details[open])::after { content: ""; position: absolute; left: 8px; top: 15px; width: 12px; height: 12px; border-radius: 50%; border: 2px solid #7fa3f5; box-sizing: border-box; animation: ${X}ring 2.6s cubic-bezier(.25,.6,.35,1) 2; pointer-events: none; }
@keyframes ${X}ring { 0% { transform: scale(1); opacity: .8; } 100% { transform: scale(2.4); opacity: 0; } }
.${X}tijd .${N}d { border-color: transparent; background: transparent; }
.${X}tijd .${N}d[open] { border-color: var(--outline-variant); background: var(--surface-lowest); }
.${X}datum { flex: none; font-size: .74rem; color: var(--on-surface-variant); font-variant-numeric: tabular-nums; }

/* 7 bedragen */
.${X}kat > .${N}sum { flex-wrap: wrap; row-gap: 4px; }
.${X}kat .${N}kop { flex: 1 1 90px; }
.${X}bedrag { flex: none; white-space: nowrap; font-weight: 700; font-variant-numeric: tabular-nums; }
.${X}aandeel { flex: 1 0 100%; order: 9; height: 4px; border-radius: 999px; background: var(--surface-container); overflow: hidden; }
.${X}aandeel i { display: block; height: 100%; border-radius: inherit; background: linear-gradient(90deg, #7fa3f5, #00288e); transform: scaleX(var(--w)); transform-origin: left; animation: ${X}groei .9s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}groei { from { transform: scaleX(0); } }
.${X}posten { list-style: none; margin: 0; padding: 0; }
.${X}posten li { display: flex; justify-content: space-between; gap: 12px; padding: 7px 0; border-bottom: 1px solid var(--outline-variant); font-size: .88rem; }
.${X}posten li:last-child { border-bottom: 0; }
.${X}posten li span:last-child { font-variant-numeric: tabular-nums; color: var(--on-surface); white-space: nowrap; }
.${X}kat[open] .${X}posten li { animation: ${X}in .4s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(var(--i) * 70ms); }
@keyframes ${X}in { from { opacity: 0; transform: translateX(-8px); } to { opacity: 1; transform: none; } }

/* 8 zoeken */
.${X}zoek { position: relative; display: flex; flex-direction: column; gap: 6px; margin-bottom: 8px; }
.${X}zoek label { font-size: .78rem; font-weight: 700; color: var(--on-surface-variant); text-transform: uppercase; letter-spacing: .04em; }
.${X}zoek input { width: 100%; min-height: 44px; box-sizing: border-box; padding: 0 12px; border: 1px solid var(--outline); border-radius: 8px; font: inherit; background: var(--surface-lowest); color: var(--on-surface); }
.${X}zoek input:focus-visible { outline: 3px solid var(--secondary); outline-offset: 1px; }
.${X}zoek-tel { margin: 0; min-height: 1.2em; font-size: .8rem; color: var(--on-surface-variant); }
.${X}zoek-tel[data-leeg] { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.${X}geen { margin: 8px 0 0; padding: 12px; border: 1px dashed var(--outline-variant); border-radius: 8px; font-size: .88rem; color: var(--on-surface-variant); }
.${X}vraag[hidden], .${X}geen[hidden] { display: none; }
.${X}vraag[data-treffer] { border-color: #a9bdf0; background: linear-gradient(180deg, #fff, #f3f6ff); }
@media (prefers-reduced-motion: reduce) { .${X}tijd > li:has(> details[open])::after, .${X}aandeel i, .${X}kat[open] .${X}posten li { animation: none; } .${X}spot { transition: none; } .${X}hoogte::details-content, .${X}accent::before, .${X}balk span, .${X}plat .${N}chev::before, .${X}plat .${N}chev::after { transition: none; } }
`;

export const js = `(() => {
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sel = (r, s) => Array.from(r.querySelectorAll(s));
  // Uitgeschakelde uitklapper: klik, Enter en spatie op de samenvatting klappen niets uit.
  document.addEventListener("click", (e) => {
    const s = e.target.closest && e.target.closest("summary[aria-disabled='true']");
    if (s) e.preventDefault();
  });
  // Teller bij een groep met Alles openen: toggle bubbelt niet, dus in de vangfase luisteren.
  const telOpen = (groep) => {
    const doel = groep.querySelector("[data-uk-telling]");
    if (!doel) return;
    const ds = sel(groep, "details"), n = ds.filter((d) => d.open).length;
    doel.textContent = n + " van " + ds.length + " open";
  };
  document.addEventListener("toggle", (e) => {
    const g = e.target.closest && e.target.closest("[data-uk-groep]");
    if (g) telOpen(g);
  }, true);
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-uk-alles]");
    if (!b) return;
    const g = b.closest("[data-uk-groep]");
    if (!g) return;
    const open = b.dataset.ukAlles === "open";
    sel(g, "details").forEach((d) => { d.open = open; });
    telOpen(g);
  });
  // Stappen: markeer als klaar, ga naar de volgende, werk de voortgang bij.
  const stappenBijwerken = (c) => {
    const ds = sel(c, "details[data-stap]"), klaar = ds.filter((d) => d.hasAttribute("data-klaar")).length;
    c.style.setProperty("--p", String(klaar / ds.length));
    const t = c.querySelector("[data-uk-voortgang]");
    if (t) t.textContent = klaar + " van " + ds.length + " stappen klaar";
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-uk-klaar]");
    if (!b) return;
    const d = b.closest("details"), c = b.closest("[data-uk-stappen]");
    if (!d || !c) return;
    const klaar = d.toggleAttribute("data-klaar");
    b.textContent = klaar ? "Zet terug naar open" : "Markeer als klaar";
    if (klaar) {
      d.open = false;
      const volgende = sel(c, "details[data-stap]").find((x) => !x.hasAttribute("data-klaar"));
      if (volgende) volgende.open = true;
    }
    stappenBijwerken(c);
  });
  document.addEventListener("im-herspeel", (e) => {
    sel(e.target, "[data-uk-stappen]").forEach((c) => {
      sel(c, "details[data-stap]").forEach((d, i) => {
        d.removeAttribute("data-klaar"); d.open = i === 0;
        const b = d.querySelector("[data-uk-klaar]"); if (b) b.textContent = "Markeer als klaar";
      });
      stappenBijwerken(c);
    });
  });
  // Zoeken in de uitleg: de genormaliseerde tekst per uitklapper wordt één keer bepaald.
  const zoekTekst = new WeakMap();
  // Zoeken in de uitleg: filter, open de treffers en meld het aantal in een live-regio.
  document.addEventListener("input", (e) => {
    const i = e.target.closest && e.target.closest("[data-uk-zoek]");
    if (!i) return;
    const g = i.closest("[data-uk-zoekgroep]");
    const q = i.value.trim().toLocaleLowerCase("nl-NL");
    let n = 0;
    sel(g, "details").forEach((d) => {
      let tekst = zoekTekst.get(d);
      if (tekst === undefined) { tekst = d.textContent.toLocaleLowerCase("nl-NL"); zoekTekst.set(d, tekst); }
      const treft = !q || tekst.includes(q);
      d.hidden = !treft;
      if (treft && q) { d.setAttribute("data-treffer", ""); d.open = true; n++; }
      else { d.removeAttribute("data-treffer"); if (!q) { d.open = false; n++; } }
    });
    const t = g.querySelector("[data-uk-zoektel]"), geen = g.querySelector("[data-uk-geen]");
    // Bij nul treffers meldt alleen de live-regio het (het zichtbare vak is dan aria-hidden): niet dubbel.
    if (t) t.textContent = !q ? "" : n === 0 ? "Geen antwoorden gevonden. Probeer een ander woord." : n === 1 ? "1 antwoord gevonden" : n + " antwoorden gevonden";
    if (t) t.toggleAttribute("data-leeg", q !== "" && n === 0);
    if (geen) geen.hidden = n !== 0;
  });
})();`;

// ---------- Varianten ----------
const stap = (nr, titel, tekst, o = {}) =>
  dt(titel, `<p class="${N}tekst">${tekst}</p><button type="button" class="btn btn-secondary" data-uk-klaar>Markeer als klaar</button>`, {
    cls: `${X}stap`,
    groep: o.groep,
    open: o.open,
    attr: " data-stap",
    binnen: `<span class="${X}nr" aria-hidden="true"><b>${nr}</b><svg viewBox="0 0 16 16" focusable="false"><path d="M3.5 8.5l3 3 6-7"/></svg></span>`,
  });
const stGroep = groepNaam();

const spotGroep = groepNaam();
const spot = (titel, tekst, o = {}) => dt(titel, tekst, { cls: `${X}spot`, attr: " data-im-spot", groep: spotGroep, ...o });

const plat = (titel, tekst, o = {}) => dt(titel, tekst, { cls: `${X}plat`, ...o });

const tl = (datum, titel, tekst, o = {}) => `<li>${dt(titel, `<p class="${N}tekst">${tekst}</p>`, { groep: "tl-nwu", open: o.open, status: `<span class="${X}datum">${datum}</span>` })}</li>`;

const kat = (titel, bedrag, w, posten, o = {}) =>
  dt(
    titel,
    `<ul class="${X}posten">${posten.map(([n, b], i) => `<li style="--i:${i}"><span>${n}</span><span>${b}</span></li>`).join("")}</ul>`,
    { cls: `${X}kat`, open: o.open, groep: "kat-nwu", status: `<span class="${X}bedrag" data-im-tel="${bedrag}">${new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR" }).format(Number(bedrag))}</span><span class="${X}aandeel" aria-hidden="true"><i style="--w:${w}"></i></span>` },
  );

const vraag = (titel, tekst) => dt(titel, `<p class="${N}tekst">${tekst}</p>`, { cls: `${X}vraag` });

export const varianten = [
  variant(
    "Zachte hoogte",
    `<div class="${X}rij">${dt("Betalings&shy;voorwaarden", factuurtekst, { cls: X + "hoogte", sub: "Termijn en kortingen", open: true })}${dt("Btw-regels", btwtekst, { cls: X + "hoogte" })}</div>`,
    "De inhoud groeit en vervaagt in één vloeiende beweging (`::details-content`, `interpolate-size`). Zonder die ondersteuning klapt het blok gewoon open; bij verminderde beweging direct.",
  ),
  variant(
    "Accentlijn",
    `<div class="${X}rij">${dt("Openstaande facturen", "Vier facturen wachten op betaling, samen €&nbsp;5.681,20.", { cls: X + "accent", tel: "4", open: true })}${dt("Afgeletterd", "Alle betalingen van november zijn gekoppeld.", { cls: X + "accent", tel: "12" })}</div>`,
    "Een blauwe lijn trekt zich langs de open uitklapper en het chevron krijgt een gevulde cirkel: de open plek is ook zonder muis meteen te vinden.",
  ),
  variant(
    "Afsluitstappen",
    `<div class="${X}stappen" data-uk-stappen style="--p:0"><p class="${X}voortgang"><span data-uk-voortgang>0 van 3 stappen klaar</span><span>Boekjaar 2026</span></p><div class="${X}balk" aria-hidden="true"><span></span></div><div class="${N}groep">${stap(1, "Bankmutaties controleren", "Alle zeven mutaties zijn beoordeeld of gekoppeld.", { groep: stGroep, open: true })}${stap(2, "Afschrijvingen vastleggen", "De rekenkern berekent de afschrijving: €&nbsp;2.340,00. De assistent stelt alleen de rekening voor. Er is nog niets geboekt; jij keurt de boeking goed.", { groep: stGroep })}${stap(3, "Periode afsluiten", "Na afsluiten corrigeer je alleen nog met een wijzigingsboeking.", { groep: stGroep })}</div></div>`,
    "Elke stap heeft een nummer dat een vinkje wordt; markeren sluit de stap, opent de volgende en laat de voortgangsbalk zachtjes meegroeien. Opnieuw afspelen zet alles terug.",
  ),
  variant(
    "Spotlight",
    `<div class="${X}rij">${spot("Rekeningschema", "Hoofdgroepen van het grootboekschema.", { sub: "Vijf niveaus", open: true })}${spot("Dagboeken", "Verkoop, inkoop, bank, kas en memoriaal.")}${spot("Btw-codes", "Tarieven met geldigheidsdatum.")}</div>`,
    "Een zachte lichtvlek volgt de aanwijzer op de kaart; ook bij focus of tik op de kaart verschijnt hij, zodat het effect niet aan de muis hangt. Groep: één tegelijk open.",
  ),
  variant(
    "Alles openen",
    `<div class="${X}vol" data-uk-groep><div class="${X}balkje"><span class="${N}telling" data-uk-telling aria-live="polite">1 van 4 open</span><span><button type="button" class="btn btn-text" data-uk-alles="open">Alles openen</button><button type="button" class="btn btn-text" data-uk-alles="dicht">Alles sluiten</button></span></div>${plat("Algemeen", "Naam, adres en KvK-nummer van de administratie.", { open: true })}${plat("Facturen", "Nummering, betaaltermijn en sjablonen.")}${plat("Btw", "Tijdvak, KOR en afrondingsmethode.")}${plat("Gebruikers", "Rollen en rechten per module.")}</div>`,
    "Meerdere tegelijk open, met een plus die een min wordt en knoppen om alles in één keer te openen of te sluiten; de teller meldt het via een live-regio.",
  ),
  variant(
    "Tijdlijn",
    `<ol class="${X}tijd" role="list">${tl("12 nov", "Factuur gemaakt", "Concept door Marieke de Vries, nog niet verstuurd.", { open: true })}${tl("14 nov", "Verstuurd per e-mail", "Na bevestiging door een mens, exact deze PDF.")}${tl("2 dec", "Betaling ontvangen", "€&nbsp;1.210,00 gekoppeld aan de bankmutatie.")}</ol>`,
    "Auditspoor als lijst: een lijn met punten, het open punt pulseert twee keer zacht om te laten zien waar je bent. Alleen het actieve punt beweegt; de rest staat stil.",
  ),
  variant(
    "Bedragen met aandeel",
    `<div class="${X}rij" style="gap:6px">${kat("Personeel", "18420.00", 0.62, [["Brutolonen", "€&nbsp;14.200,00"], ["Werkgevers&shy;lasten", "€&nbsp;3.120,00"], ["Reiskosten", "€&nbsp;1.100,00"]], { open: true })}${kat("Huisvesting", "7800.00", 0.26, [["Huur kantoor", "€&nbsp;6.000,00"], ["Energie", "€&nbsp;1.800,00"]])}${kat("Overig", "3475.50", 0.12, [["Verzekeringen", "€&nbsp;2.100,00"], ["Abonnementen", "€&nbsp;1.375,50"]])}</div>`,
    "De kop toont het bedrag dat optelt en een aandeelstreepje; de posten schuiven één voor één in zodra het blok opengaat. Het bedrag staat ook als tekst, niet alleen in de balk.",
  ),
  variant(
    "Zoeken in uitleg",
    `<div class="${X}vol" data-uk-zoekgroep><div class="${X}zoek"><label for="${X}zoek1">Zoek in de hulp</label><input id="${X}zoek1" type="search" data-uk-zoek autocomplete="off" placeholder="Bijvoorbeeld btw" aria-describedby="${X}zoek1-t"><p class="${X}zoek-tel" id="${X}zoek1-t" data-uk-zoektel aria-live="polite"></p></div>${vraag("Hoe dien ik de btw-aangifte in?", "Je stelt de aangifte op, de 21 controlepunten lopen langs, en je bevestigt zelf het indienen.")}${vraag("Wat doet de assistent met bankmutaties?", "Hij doet een voorstel per mutatie. Boeken doe jij.")}${vraag("Hoe exporteer ik mijn administratie?", "Via Instellingen kies je een volledige export zonder lock-in.")}<p class="${X}geen" data-uk-geen aria-hidden="true" hidden>Geen antwoorden gevonden. Probeer een ander woord.</p></div>`,
    "Typen filtert de lijst, opent de treffers en meldt het aantal aan schermlezers; wissen zet alles weer dicht. Werkt met toetsenbord en op een telefoon.",
  ),
];
