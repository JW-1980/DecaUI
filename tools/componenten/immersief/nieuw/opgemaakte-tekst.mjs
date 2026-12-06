// Sectie Opgemaakte leestekst (kandidaat-component; nog niet in packages/ui).
// Ontwerpverkenning (CLAUDE.md §2.1): de opmaak van lange leestekst (koppen, alinea's, opsommingen, citaat, afkorting,
// inline code, toets en een kleine tabel) met een prettige regellengte. De voorbeeldtekst is ontleend aan de
// handleiding (apps/web/src/hulp/handleiding.json); de bedragen in de tabel zijn verzonnen. Geen HTML van buiten:
// het patroon rendert alleen de vaste elementenlijst, geen dangerouslySetInnerHTML.
import { variant, staat } from "../runtime.mjs";

const N = "nw-opgemaakte-tekst-";
const X = "im-x-opgemaakte-tekst-";

let teller = 0;
const id = (p) => `${X}${p}${++teller}`;
const nid = (p) => `${N}${p}${++teller}`;

// Donker thema: de echte waarden uit :root[data-theme="dark"] in tokens.css, lokaal gezet zodat de figuur in elk thema hetzelfde toont.
const DONKER = `--surface: #101418; --surface-lowest: #0b0e11; --surface-low: #181d22; --surface-container: #1f252b; --surface-high: #2a3138; --on-surface: #e6eaf0; --on-surface-variant: #b8c2cc; --outline: #8c98a4; --outline-variant: #46515c; --primary: #aac7ff; --secondary: #8fb3ff;`;

// Bedragen in gehele centen (I1), formatteren vanuit centen.
const eur = (c) => {
  const s = String(c).padStart(3, "0");
  const hele = s.slice(0, -2).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `€&nbsp;${hele},${s.slice(-2)}`;
};
const KW = [
  ["1e kwartaal", 1, 1825000, 741050],
  ["2e kwartaal", 2, 2198075, 932000],
  ["3e kwartaal", 3, 1534020, 680535],
  ["4e kwartaal", 4, 2411000, 1027590],
];
const SOM_O = KW.reduce((a, r) => a + r[2], 0);
const SOM_K = KW.reduce((a, r) => a + r[3], 0);

const ICO_LINK = `<svg class="${X}il" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg><svg class="${X}iv" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path pathLength="1" d="M20 6 9 17l-5-5"/></svg>`;

const TERM = {
  AWR: ["Algemene wet inzake rijksbelastingen", "Art. 52 AWR schrijft de bewaarplicht voor: de gegevens moeten zeven jaar bewaard blijven."],
  ICP: ["Opgaaf intracommunautaire prestaties", "De opgave van leveringen en diensten aan btw-ondernemers in andere EU-landen."],
  KvK: ["Kamer van Koophandel", "Bij de KvK wordt de jaarrekening gedeponeerd."],
};
const abbr = (k) => `<abbr title="${TERM[k][0]}">${k}</abbr>`;

/** Voorbeeldtekst uit de handleiding, gebruikt in meerdere toestanden en varianten. */
const T = {
  h2: "Waar uw gegevens staan",
  lead: "Boekhouder AI bewaart uw gegevens op uw eigen computer, in de map <code>%LOCALAPPDATA%\\Boekhouder</code>.",
  p1: "Uw boekhouding staat in één versleuteld databasebestand, <code>praktijk.db</code>. Naast de database bewaart de app in die map de instellingen van deze computer.",
  h3: "De sleutel van de database",
  p2: "De sleutel van de database staat niet in die map. Hij staat in Referentiebeheer van Windows, onder uw Windows-account. Een ander Windows-account op dezelfde computer kan uw gegevens daarom niet openen.",
  p3: "Verliest u uw Windows-account of de sleutel, dan zijn uw gegevens niet meer te openen. Een back-up is dan de enige weg terug. Maak daarom regelmatig een back-up.",
  p4: "De map met gegevens blijft staan als u het programma verwijdert. Dat is bewust: de gegevens moeten zeven jaar bewaard blijven.",
};

const tabel = (extra = "") => `<div class="${N}breed"><div class="${N}tw" tabindex="0" role="region" aria-label="Omzet en kosten per kwartaal, horizontaal te verschuiven"><table class="${N}tab${extra}"><caption>Omzet en kosten per kwartaal 2026 (voorbeeld)</caption><thead><tr><th scope="col">Kwartaal</th><th scope="col" class="${N}n">Omzet</th><th scope="col" class="${N}n">Kosten</th></tr></thead><tbody>${KW.map(([k, , o, c]) => `<tr><th scope="row">${k}</th><td class="${N}n">${eur(o)}</td><td class="${N}n">${eur(c)}</td></tr>`).join("")}</tbody><tfoot><tr><th scope="row">Totaal</th><td class="${N}n">${eur(SOM_O)}</td><td class="${N}n">${eur(SOM_K)}</td></tr></tfoot></table></div><p class="${N}schuif" aria-hidden="true">Schuif de tabel opzij voor de kolom Kosten →</p></div>`;

const volledig = () => `<div class="${N}t"><h2>${T.h2}</h2><p class="${N}lead">${T.lead}</p><p>${T.p1}</p><h3>${T.h3}</h3><p>${T.p2}</p><p>${T.p3}</p></div>`;

// ----- Gedeelde stukken voor de scrollende varianten ---------------------------------------------------------------
const secties = (pre) => [
  [`${pre}1`, T.h2, "Boekhouder AI bewaart uw gegevens op uw eigen computer. Uw boekhouding staat in één versleuteld databasebestand. Naast de database bewaart de app de instellingen van deze computer."],
  [`${pre}2`, T.h3, "De sleutel staat niet in de map met gegevens, maar in Referentiebeheer van Windows, onder uw Windows-account. Een ander Windows-account op dezelfde computer kan uw gegevens daarom niet openen."],
  [`${pre}3`, "Back-up maken", "Verliest u uw Windows-account of de sleutel, dan zijn uw gegevens niet meer te openen. Een back-up is dan de enige weg terug. Maak daarom regelmatig een back-up."],
  [`${pre}4`, "Bewaarplicht", "De map met gegevens blijft staan als u het programma verwijdert. Dat is bewust: de gegevens moeten zeven jaar bewaard blijven."],
];
const lees = (lijst, label) => `<div class="${X}lees ${N}t" data-ot-scroll tabindex="0" role="region" aria-label="${label}">${lijst.map(([i, k, t]) => `<h3 id="${i}" tabindex="-1">${k}</h3><p>${t}</p><p>${t.split(". ")[0]}.</p>`).join("")}</div>`;

// ----- CSS ---------------------------------------------------------------------------------------------------------
export const css = `
/* ===== Toestanden: de opmaak zelf ===== */
.${N}t { min-width: 0; max-width: 68ch; color: var(--on-surface); font-size: 1rem; line-height: 1.65; overflow-wrap: break-word; hyphens: manual; }
.${N}t > * { margin: 0 0 1em; }
.${N}t > :last-child { margin-bottom: 0; }
.${N}t h2 { margin-top: 1.4em; font-size: 1.375rem; line-height: 1.3; font-weight: 600; letter-spacing: -.01em; }
.${N}t h3 { margin-top: 1.2em; font-size: 1.125rem; line-height: 1.35; font-weight: 600; }
.${N}t h4 { margin-top: 1.1em; font-size: 1rem; line-height: 1.4; font-weight: 600; color: var(--on-surface-variant); }
.${N}t > :is(h2, h3, h4):first-child { margin-top: 0; }
.${N}t h2 + p, .${N}t h3 + p { margin-top: -.35em; }
.${N}t > .${X}ah { margin-bottom: 0; }
.${N}t > .${X}melding { margin: -.4em 0 .3em; min-height: 1.2em; line-height: 1.2; }
.${N}t .${X}melding + p { margin-top: 0; }
.${N}lead { font-size: 1.125rem; line-height: 1.7; }
.${N}t :is(ul, ol) { padding-left: 1.5em; }
.${N}t li { margin: .35em 0; padding-left: .2em; }
.${N}t li::marker { color: var(--primary); font-weight: 600; }
.${N}t li :is(ul, ol) { margin: .3em 0 .4em; }
.${N}t blockquote { margin: 1.2em 0; padding: 2px 0 2px 16px; border-left: 3px solid var(--primary); font-style: italic; }
.${N}t blockquote p { margin: 0; }
.${N}t blockquote footer { margin-top: .4em; color: var(--on-surface-variant); font-size: .875rem; font-style: normal; }
.${N}t abbr[title] { text-decoration: underline dotted; text-decoration-thickness: 1px; text-underline-offset: 3px; cursor: help; }
.${N}t code { padding: 1px 6px; border: 1px solid var(--outline-variant); border-radius: 4px; background: var(--surface-low); font-family: var(--mono); font-size: .875em; overflow-wrap: anywhere; box-decoration-break: clone; -webkit-box-decoration-break: clone; }
.${N}t kbd { display: inline-block; padding: 0 6px; border: 1px solid var(--outline); border-bottom-width: 2px; border-radius: 4px; background: var(--surface-lowest); font-family: var(--mono); font-size: .8em; line-height: 1.5; white-space: nowrap; }
.${N}t a { color: var(--primary); text-underline-offset: 3px; }
.${N}t strong { font-weight: 600; }
.${N}tw { container-type: inline-size; min-width: 0; max-width: 36rem; overflow-x: auto; border: 1px solid var(--outline-variant); border-radius: 8px; background: linear-gradient(90deg, var(--surface-lowest), transparent) 0 0 / 24px 100% no-repeat local, linear-gradient(270deg, var(--surface-lowest), transparent) 100% 0 / 24px 100% no-repeat local, linear-gradient(90deg, var(--outline-variant), transparent) 0 0 / 10px 100% no-repeat scroll, linear-gradient(270deg, var(--outline-variant), transparent) 100% 0 / 10px 100% no-repeat scroll, var(--surface-lowest); }
.${N}tw:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${N}tab { width: 100%; border-collapse: collapse; font-size: .875rem; line-height: 1.4; }
.${N}schuif { display: none; margin: 6px 0 0; color: var(--on-surface); font-size: .8125rem; }
@media (max-width: 400px) { .${N}tab { font-size: .8125rem; } .${N}tab :is(th, td) { padding: 8px 6px; } .${N}tab tbody th { white-space: normal; } }
@media (max-width: 340px) { .${N}schuif { display: block; } .${N}tw { box-shadow: inset -14px 0 12px -12px rgba(16, 24, 40, .28); } }
.${N}tab caption { box-sizing: border-box; position: sticky; left: 0; width: 100cqw; max-width: 100%; padding: 8px 10px; color: var(--on-surface-variant); font-size: .8125rem; line-height: 1.4; text-align: left; caption-side: top; white-space: normal; }
.${N}tab :is(th, td) { padding: 8px 10px; border-top: 1px solid var(--outline-variant); text-align: left; font-weight: 400; }
.${N}tab thead th { color: var(--on-surface-variant); font-size: .8125rem; font-weight: 600; background: var(--surface-low); }
.${N}tab tbody th, .${N}tab tfoot th { font-weight: 600; white-space: nowrap; }
.${N}tab tfoot :is(th, td) { background: var(--surface-low); font-weight: 600; }
.${N}tab .${N}n { text-align: right; white-space: nowrap; font-variant-numeric: tabular-nums; }
.${N}meet { margin-top: 12px; width: min(100%, 68ch); border-top: 1px dashed var(--outline); color: var(--on-surface-variant); font-size: .75rem; line-height: 1.6; }
.${N}smal { max-width: 288px; padding: 10px; border: 1px dashed var(--outline-variant); border-radius: 8px; }
.${N}smal.${N}t { font-size: 1rem; }
.${N}stapel { display: grid; gap: 14px; min-width: 0; }
.${N}donker { ${DONKER} padding: 14px; border-radius: 10px; background: var(--surface); color: var(--on-surface); }
.states > .state:has(.${N}breed), .im-grid > .im-state:has(.${X}breed) { grid-column: 1 / -1; }
.${N}sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }

/* ===== Varianten: gedeelde basis ===== */
.${X}vak { display: grid; gap: 10px; width: 100%; min-width: 0; max-width: 100%; text-align: left; }
.${X}hint { margin: 0; color: var(--on-surface-variant); font-size: .8125rem; line-height: 1.4; }
.${X}vak .${N}t { max-width: 100%; }
.${X}lees { position: relative; max-height: 230px; padding: 4px 14px 4px 0; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; }
.${X}lees:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${X}lees > h3 { scroll-margin-top: 6px; }
.${X}lees > h3:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }

/* ===== 1 Kopanker met kopieerlink ===== */
.${X}ah { display: block; }
.${X}ab { position: relative; display: inline-grid; place-items: center; width: 44px; height: 44px; margin: -10px 0 -10px 2px; vertical-align: middle; padding: 0; border: 0; border-radius: 8px; background: transparent; color: var(--on-surface-variant); cursor: pointer; opacity: .6; transition: opacity .15s, color .15s, background-color .15s; }
.${X}ah:hover .${X}ab, .${X}ab:focus-visible, .${X}ab[data-stand] { opacity: 1; }
.${X}ab:hover { background: var(--surface-low); color: var(--primary); }
.${X}ab:focus-visible { outline: 2px solid var(--secondary); outline-offset: 0; }
.${X}ab svg { grid-area: 1 / 1; width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.${X}iv { opacity: 0; stroke-dasharray: 1; stroke-dashoffset: 1; }
.${X}ab[data-stand="gelukt"] { color: var(--succes-tekst); }
.${X}ab[data-stand="gelukt"] .${X}il { opacity: 0; }
.${X}ab[data-stand="gelukt"] .${X}iv { opacity: 1; stroke-dashoffset: 0; transition: stroke-dashoffset .2s ease-out; }
.${X}ab[data-stand="fout"] { color: var(--kritiek-tekst); }
.${X}melding { display: block; min-width: 0; min-height: 1.4em; margin: 0 0 .2em; color: var(--on-surface-variant); font-size: .8125rem; font-weight: 400; opacity: 0; transition: opacity .15s; }
.${X}melding[data-zicht] { opacity: 1; }
.${X}melding[data-fout] { color: var(--kritiek-tekst); }

/* ===== 2 Meelopende inhoudsopgave ===== */
.${X}toc { container-type: inline-size; display: grid; gap: 12px; width: 100%; min-width: 0; text-align: left; }
.${X}tn { position: relative; min-width: 0; }
.${X}tl { display: flex; flex-wrap: wrap; gap: 4px; margin: 0; padding: 0; list-style: none; }
.${X}tl a { display: flex; align-items: center; min-height: 44px; padding: 4px 12px; border-radius: 8px; color: var(--on-surface-variant); font-size: .875rem; line-height: 1.3; text-decoration: none; transition: color .2s, background-color .2s; }
.${X}tl a:hover { background: var(--surface-low); color: var(--on-surface); }
.${X}tl a:focus-visible { outline: 2px solid var(--secondary); outline-offset: 0; }
.${X}tl a[aria-current="true"] { background: var(--surface-container); color: var(--primary); font-weight: 600; }
.${X}ind { display: none; }
@container (min-width: 480px) {
  .${X}toc { grid-template-columns: minmax(130px, 190px) minmax(0, 1fr); align-items: start; gap: 16px; }
  .${X}tl { flex-direction: column; flex-wrap: nowrap; gap: 0; padding-left: 3px; }
  .${X}tl a { border-radius: 0 8px 8px 0; background: transparent !important; }
  .${X}tl a[aria-current="true"] { color: var(--primary); }
  .${X}ind { position: absolute; left: 0; top: 0; display: block; width: 3px; height: var(--h, 44px); border-radius: 2px; background: var(--primary); transform: translateY(var(--y, 0px)); transition: transform .25s cubic-bezier(.2,.8,.2,1), height .25s cubic-bezier(.2,.8,.2,1); }
}

/* ===== 3 Leesvoortgang ===== */
.${X}vk { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 2px 12px; color: var(--on-surface-variant); font-size: .8125rem; }
.${X}vk b { color: var(--on-surface); font-weight: 600; }
.${X}bar { height: 6px; border-radius: 3px; background: var(--surface-high); overflow: hidden; }
.${X}vul { display: block; width: 100%; height: 100%; border-radius: 3px; background: var(--primary); transform-origin: left center; transform: scaleX(var(--p, 0)); transition: transform .12s linear; }

/* ===== 4 Afkorting met uitleg ===== */
.${X}afk { position: relative; margin: 0; padding: 0; text-align: inherit; border: 0; background: transparent; color: inherit; font: inherit; cursor: pointer; text-decoration: underline dotted; text-decoration-thickness: 1px; text-underline-offset: 3px; border-radius: 4px; }
.${X}afk abbr { text-decoration: none; cursor: inherit; }
.${X}afk:hover, .${X}afk[aria-expanded="true"] { color: var(--primary); text-decoration-style: solid; }
.${X}afk::after { content: ""; position: absolute; inset: -10px -9px; }
.${X}afk:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${X}uitleg { position: relative; display: grid; gap: 4px; padding: 12px 52px 12px 14px; border: 1px solid var(--outline-variant); border-left: 3px solid var(--primary); border-radius: 8px; background: var(--surface-low); color: var(--on-surface); font-size: .9375rem; line-height: 1.5; transform-origin: 24px 0; animation: im-x-opgemaakte-tekst-in .22s cubic-bezier(.2,.8,.2,1); }
.${X}uitleg[hidden] { display: none; }
.${X}uitleg strong { font-weight: 600; }
.${X}uitleg p { margin: 0; }
.${X}sluit { position: absolute; top: 0; right: 0; display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 0; border-radius: 8px; background: transparent; color: var(--on-surface-variant); font: inherit; font-size: 1.25rem; cursor: pointer; }
.${X}sluit:hover { color: var(--on-surface); background: var(--surface-container); }
.${X}sluit:focus-visible { outline: 2px solid var(--secondary); outline-offset: -2px; }
@keyframes im-x-opgemaakte-tekst-in { from { opacity: 0; transform: translateY(-4px) scale(.98); } }

/* ===== 5 Leesmaat en lettergrootte ===== */
.${X}bed { display: flex; flex-wrap: wrap; gap: 10px 18px; }
.${X}fs { min-width: 0; margin: 0; padding: 0; border: 0; }
.${X}fs legend { padding: 0; margin-bottom: 4px; color: var(--on-surface-variant); font-size: .75rem; font-weight: 600; letter-spacing: .03em; }
.${X}seg { display: inline-flex; max-width: 100%; border: 1px solid var(--outline); border-radius: 8px; overflow: hidden; background: var(--surface-lowest); }
.${X}opt { position: relative; display: grid; place-items: center; min-width: 44px; min-height: 44px; padding: 0 12px; font-size: .875rem; cursor: pointer; }
.${X}opt + .${X}opt { border-left: 1px solid var(--outline-variant); }
.${X}opt input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.${X}opt span { color: var(--on-surface); transition: color .15s; }
.${X}opt:has(input:checked) { background: var(--surface-container); }
.${X}opt:has(input:checked) span { color: var(--primary); font-weight: 600; }
.${X}opt:has(input:focus-visible) { outline: 2px solid var(--secondary); outline-offset: -2px; }
.${X}mt { transition: opacity .15s; }
.${X}mt[data-breedte="smal"] { max-width: 50ch; }
.${X}mt[data-breedte="breed"] { max-width: 85ch; }
.${X}mt[data-groot="groot"] { font-size: 1.125rem; }
.${X}mt[data-groot="extra"] { font-size: 1.25rem; }
.${X}mt[data-groot="groot"] .${N}lead { font-size: 1.25rem; }
.${X}mt[data-groot="extra"] .${N}lead { font-size: 1.375rem; }
.${X}mt[data-wisselt] { opacity: .35; }

/* ===== 6 Tabel met sorteerkoppen ===== */
.${X}sk { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; margin: -10px -4px; padding: 10px 4px; border: 0; border-radius: 6px; background: transparent; color: inherit; font: inherit; cursor: pointer; }
.${N}n .${X}sk { flex-direction: row-reverse; }
.${X}sk:hover { color: var(--primary); }
.${X}sk:focus-visible { outline: 2px solid var(--secondary); outline-offset: 0; }
.${X}sk svg { flex: none; width: 12px; height: 12px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; opacity: .35; transition: transform .2s cubic-bezier(.2,.8,.2,1), opacity .2s; }
th[aria-sort="ascending"] .${X}sk svg, th[aria-sort="descending"] .${X}sk svg { opacity: 1; color: var(--primary); }
th[aria-sort="descending"] .${X}sk svg { transform: rotate(180deg); }
.${X}rij { will-change: auto; }

/* ===== 7 Citaat met groeiende balk ===== */
.${X}cq { position: relative; margin: 0; padding: 4px 0 4px 20px; }
.${X}cq p { margin: 0; font-size: 1rem; line-height: 1.65; font-style: italic; color: var(--on-surface); }
.${X}cq footer { margin-top: 8px; color: var(--on-surface-variant); font-size: .875rem; animation: im-x-opgemaakte-tekst-voet .3s .2s ease-out both; }
.${X}bal { position: absolute; left: 0; top: 0; bottom: 0; width: 3px; border-radius: 2px; background: var(--primary); transform-origin: top center; animation: im-x-opgemaakte-tekst-groei .5s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-x-opgemaakte-tekst-groei { from { transform: scaleY(0); } }
@keyframes im-x-opgemaakte-tekst-voet { from { opacity: 0; } }

/* ===== 8 Tekenende onderlijn ===== */
.${X}lh { position: relative; display: block; width: fit-content; max-width: 100%; margin: 0; padding-bottom: 12px; }
.${X}ls { position: absolute; left: 0; bottom: 0; width: 100%; height: 8px; overflow: visible; fill: none; stroke: var(--secondary); stroke-width: 2.5; stroke-linecap: round; }
.${X}ls path { stroke-dasharray: 1; stroke-dashoffset: 0; vector-effect: non-scaling-stroke; animation: im-x-opgemaakte-tekst-teken .6s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-x-opgemaakte-tekst-teken { from { stroke-dashoffset: 1; } }

@media (forced-colors: active) { .${X}vul, .${X}bal, .${X}ind { background: Highlight; } .${X}ls { stroke: Highlight; } .${N}donker { forced-color-adjust: none; } }
`;

// ----- JS ----------------------------------------------------------------------------------------------------------
export const js = `(() => {
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const frames = new WeakMap();

  // 1 Kopanker: kopieer de link naar de kop, met tekst en vinkje op de plek van de handeling.
  const anker = async (knop) => {
    const h = knop.closest("h3");
    const melding = h && h.nextElementSibling && h.nextElementSibling.matches("[data-ot-melding]") ? h.nextElementSibling : null;
    const doel = knop.dataset.otAnker;
    let ok = false;
    try { await navigator.clipboard.writeText(location.href.split("#")[0] + "#" + doel); ok = true; } catch (e) { ok = false; }
    knop.dataset.stand = ok ? "gelukt" : "fout";
    if (melding) { melding.textContent = ok ? "Link gekopieerd" : "Kopiëren mislukt"; melding.toggleAttribute("data-zicht", true); melding.toggleAttribute("data-fout", !ok); }
    clearTimeout(knop._t);
    knop._t = setTimeout(() => { delete knop.dataset.stand; if (melding) { melding.removeAttribute("data-zicht"); melding.removeAttribute("data-fout"); } }, 2600);
  };

  // 2 Inhoudsopgave en 3 voortgang: bij scrollen van het leesgebied, één keer per beeldvernieuwing.
  const toc = (vak, lees) => {
    const koppen = [...lees.querySelectorAll("h3[id]")];
    const tops = koppen.map((k) => k.offsetTop);
    const eind = lees.scrollTop + lees.clientHeight >= lees.scrollHeight - 2;
    let actief = 0;
    tops.forEach((t, i) => { if (t - 14 <= lees.scrollTop) actief = i; });
    if (eind) actief = koppen.length - 1;
    const links = [...vak.querySelectorAll("nav a")];
    const nav = vak.querySelector("nav");
    const nu = links.findIndex((a) => a.getAttribute("aria-current") === "true");
    if (nu === actief) return;
    const a = links[actief];
    const y = a.offsetTop, hoogte = a.offsetHeight;
    links.forEach((l, i) => i === actief ? l.setAttribute("aria-current", "true") : l.removeAttribute("aria-current"));
    nav.style.setProperty("--y", y + "px");
    nav.style.setProperty("--h", hoogte + "px");
  };
  const voortgang = (vak, lees) => {
    if (!lees.dataset.woorden) lees.dataset.woorden = String(lees.textContent.split(/\s+/).filter(Boolean).length);
    const max = lees.scrollHeight - lees.clientHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, lees.scrollTop / max)) : 1;
    const pct = Math.round(p * 100);
    vak.style.setProperty("--p", p.toFixed(3));
    const bar = vak.querySelector("[role=progressbar]");
    if (bar && String(pct) !== bar.getAttribute("aria-valuenow")) bar.setAttribute("aria-valuenow", String(pct));
    const t = vak.querySelector("[data-ot-pct]");
    const over = Math.round(lees.dataset.woorden * (1 - p)) / 200;
    if (t) t.textContent = pct + "% gelezen · " + (pct >= 100 ? "uitgelezen" : over < 1 ? "nog minder dan 1 min" : "nog ongeveer " + Math.ceil(over) + " min");
  };
  document.addEventListener("scroll", (e) => {
    const lees = e.target && e.target.matches && e.target.matches("[data-ot-scroll]") ? e.target : null;
    if (!lees || frames.get(lees)) return;
    frames.set(lees, requestAnimationFrame(() => {
      frames.set(lees, 0);
      const t = lees.closest("[data-ot-toc]"); if (t) toc(t, lees);
      const v = lees.closest("[data-ot-voortgang]"); if (v) voortgang(v, lees);
    }));
  }, true);

  // 4 Afkorting: één uitleg tegelijk open; Escape en de sluitknop sluiten en geven de focus terug.
  const afk = (vak, knop, open) => {
    vak.querySelectorAll("[data-ot-afk]").forEach((k) => {
      const aan = k === knop && open;
      k.setAttribute("aria-expanded", String(aan));
      const p = vak.querySelector("#" + k.getAttribute("aria-controls"));
      if (p) p.hidden = !aan;
    });
  };

  // 5 Leesmaat
  const maat = (vak) => {
    const t = vak.querySelector("[data-ot-maattekst]");
    const b = vak.querySelector("input[name$='-breedte']:checked").value;
    const g = vak.querySelector("input[name$='-groot']:checked").value;
    t.setAttribute("data-wisselt", "");
    setTimeout(() => {
      t.dataset.breedte = b; t.dataset.groot = g;
      t.removeAttribute("data-wisselt");
    }, rustig ? 0 : 130);
    setTimeout(() => melding(vak), rustig ? 0 : 140);
  };
  const melding = (vak) => {
    const t = vak.querySelector("[data-ot-maattekst]");
    if (!t) return;
    const nominaal = { smal: 50, normaal: 68, breed: 85 }[t.dataset.breedte];
    const meet = document.createElement("span");
    meet.style.cssText = "position:absolute;visibility:hidden;white-space:nowrap";
    meet.textContent = "0000000000";
    t.appendChild(meet);
    const ch = meet.offsetWidth / 10;
    meet.remove();
    const px = Math.round(parseFloat(getComputedStyle(t).fontSize));
    const echt = ch ? Math.floor(t.clientWidth / ch) : nominaal;
    const m = vak.querySelector("[data-ot-maatmeld]");
    m.textContent = echt < nominaal - 1
      ? "Begrensd door de breedte van het scherm: ongeveer " + echt + " tekens per regel, lettergrootte " + px + " px."
      : "Ongeveer " + nominaal + " tekens per regel, lettergrootte " + px + " px.";
  };
  document.querySelectorAll("[data-ot-maatvak]").forEach((vak) => {
    melding(vak);
    if (window.ResizeObserver) new ResizeObserver(() => melding(vak)).observe(vak);
  });

  // 6 Sorteren met FLIP: eerst alle posities lezen, dan herordenen, dan pas schrijven.
  const sorteer = (knop) => {
    const vak = knop.closest("[data-ot-sortvak]");
    const th = knop.closest("th");
    const kol = Number(knop.dataset.otSort);
    const richting = th.getAttribute("aria-sort") === "ascending" ? "descending" : "ascending";
    const tbody = vak.querySelector("tbody");
    const rijen = [...tbody.rows];
    const voor = new Map(rijen.map((r) => [r, r.getBoundingClientRect().top]));
    rijen.sort((a, b) => (Number(a.cells[kol].dataset.waarde) - Number(b.cells[kol].dataset.waarde)) * (richting === "ascending" ? 1 : -1));
    rijen.forEach((r) => tbody.appendChild(r));
    vak.querySelectorAll("thead th").forEach((h) => h.setAttribute("aria-sort", h === th ? richting : "none"));
    vak.querySelector("[data-ot-sortmeld]").textContent = "Gesorteerd op " + knop.textContent.trim() + ", " + (richting === "ascending" ? "oplopend" : "aflopend") + ".";
    if (rustig) return;
    const na = rijen.map((r) => [r, r.getBoundingClientRect().top]);
    na.forEach(([r, t]) => { const d = voor.get(r) - t; if (d) { r.style.transition = "none"; r.style.transform = "translateY(" + d + "px)"; } });
    requestAnimationFrame(() => requestAnimationFrame(() => {
      rijen.forEach((r) => { r.style.transition = "transform .25s cubic-bezier(.2,.8,.2,1)"; r.style.transform = ""; });
      setTimeout(() => rijen.forEach((r) => { r.style.transition = ""; }), 300);
    }));
  };

  // Klikken en wijzigen: gedelegeerd, zoeken blijft binnen de figuur.
  document.addEventListener("click", (e) => {
    const t = e.target;
    const a = t.closest("[data-ot-anker]"); if (a) { anker(a); return; }
    const l = t.closest("[data-ot-spring]");
    if (l) {
      e.preventDefault();
      const vak = l.closest("[data-ot-toc]");
      const lees = vak.querySelector("[data-ot-scroll]");
      const doel = lees.querySelector("#" + l.getAttribute("href").slice(1));
      if (doel) { lees.scrollTo({ top: doel.offsetTop - 6, behavior: rustig ? "auto" : "smooth" }); doel.focus({ preventScroll: true }); }
      return;
    }
    const k = t.closest("[data-ot-afk]");
    if (k) { afk(k.closest("[data-ot-afkvak]"), k, k.getAttribute("aria-expanded") !== "true"); return; }
    const s = t.closest("[data-ot-sluit]");
    if (s) { const vak = s.closest("[data-ot-afkvak]"); const open = vak.querySelector("[data-ot-afk][aria-expanded=true]"); afk(vak, open, false); if (open) open.focus(); return; }
    const so = t.closest("[data-ot-sort]"); if (so) sorteer(so);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const vak = e.target.closest && e.target.closest("[data-ot-afkvak]");
    if (!vak) return;
    const open = vak.querySelector("[data-ot-afk][aria-expanded=true]");
    if (open) { afk(vak, open, false); open.focus(); }
  });
  document.addEventListener("change", (e) => {
    const vak = e.target.closest && e.target.closest("[data-ot-maatvak]");
    if (vak) maat(vak);
  });
})();`;

// ----- Sectie -------------------------------------------------------------------------------------------------------
export const sectie = {
  titel: "Opgemaakte leestekst",
  doel: "De opmaak van lange leestekst: koppen, alinea's, opsommingen, citaat, afkorting, inline code, toets en een kleine tabel, met een regellengte van hoogstens ongeveer 70 tekens en 16 px als basis op de telefoon. Gebruik het voor handleiding, hulp en de privacyverklaring van de Hub. Nog geen component in packages/ui; nu: 0 bestanden met dangerouslySetInnerHTML (eigen telling 25-11-2026); de lange tekst staat als platte tekst in apps/web/src/hulp/handleiding.json (titel, kort, uitgebreid), in apps/web/src/gemeenschap/PrivacyPage.tsx en in packages/ui/src/componenten/HulpPaneel.tsx, met losse p- en ul-elementen per scherm. Nieuw patroon voor de vorm, geen nieuwe inhoud. Onderscheid: Kop is één kop of regel, Codetekst is het codeblok met kopieerknop, Meer uitleg is een uitklapper.",
  props: [
    ["children", "ReactNode", "Opgemaakte inhoud als React-elementen; alleen de vaste elementenlijst (h2 t/m h4, p, ul, ol, li, blockquote, abbr, code, kbd, table, a, strong, em). Er komt geen prop die HTML van buiten rendert."],
    ["maat", '"smal" | "normaal" | "breed"', "Regellengte: ongeveer 50, 68 of 85 tekens; standaard `normaal`. Op een smal scherm geldt altijd de breedte van de container."],
    ["lettergrootte", '"normaal" | "groot" | "extra"', "16, 18 of 20 px basis; standaard `normaal` (16 px, ook op de telefoon)."],
    ["kopAnkers", "boolean", "Toont bij elke kop een knop die de link naar die kop kopieert; standaard `false`."],
    ["inhoudsopgave", "boolean", "Toont een inhoudsopgave van de koppen naast of boven de tekst; standaard `false`."],
    ["taal", "string", "Taalcode voor afbreken en voorlezen; standaard `nl`."],
    ["className", "string", "Extra klasse op de omhulling."],
  ],
  staten: [
    staat(
      "Koppen en alinea's",
      `<div class="${N}breed"><div class="${N}t"><h2>${T.h2}</h2><p class="${N}lead">${T.lead}</p><p>${T.p1}</p><h3>${T.h3}</h3><p>${T.p2}</p><p>${T.p3}</p></div><div class="${N}meet" aria-hidden="true">± 68 tekens per regel</div></div>`,
      "Kop 2 en 3, een inleidende alinea (`lead`) en gewone alinea's. De regel is hoogstens `68ch` breed, de ruimte tussen alinea's is één regel en een kop staat dichter bij zijn eigen tekst dan bij de vorige. De tekst komt uit de handleiding.",
    ),
    staat(
      "Opsommingen",
      `<div class="${N}t"><h3>Installeren in vijf stappen</h3><ol><li>Open het installatiebestand.</li><li>Windows SmartScreen toont misschien de melding <strong>Windows heeft uw pc beschermd</strong>.</li><li>Kies <em>Meer informatie</em>.</li><li>Kies <em>Toch uitvoeren</em>.</li><li>Volg de stappen van het installatieprogramma.</li></ol><h3>Wat de map bevat</h3><ul><li>De versleutelde database.<ul><li>Uw boekhouding</li><li>De instellingen van deze computer</li></ul></li><li>Een back-up die u zelf maakt.</li></ul></div>`,
      "Genummerd voor stappen in volgorde, ongenummerd voor een verzameling. De markeringen hebben de primaire kleur, een geneste lijst springt niet verder in dan nodig. De stappen zijn ontleend aan hoofdstuk 1 van de handleiding.",
    ),
    staat(
      "Citaat en afkorting",
      `<div class="${N}t"><blockquote><p>De gegevens moeten zeven jaar bewaard blijven.</p><footer>Handleiding, hoofdstuk 1</footer></blockquote><p>De bewaarplicht staat in art. 52 ${abbr("AWR")}. Voor leveringen binnen de EU stelt u een ${abbr("ICP")} op en de jaarrekening deponeert u bij de ${abbr("KvK")}.</p></div>`,
      "Een citaat met een balk aan de linkerkant en de bron in een `footer`. Een afkorting is een echt `abbr`-element met `title` en een stippellijn; de volledige naam staat ook in de lopende tekst bij het eerste gebruik of in een uitleg (zie de varianten), want `title` werkt niet op een touchscreen.",
    ),
    staat(
      "Inline code en toets",
      `<div class="${N}t"><p>Typ <code>%LOCALAPPDATA%</code> in de adresbalk van de Verkenner en open de map <code>Boekhouder</code>. Uw boekhouding staat in <code>praktijk.db</code>.</p><p>Druk op <kbd>Ctrl</kbd> + <kbd>K</kbd> of kies Zoeken om het palet te openen. Kies met de pijltjes en druk op <kbd>Enter</kbd>; <kbd>Esc</kbd> sluit het venster.</p></div>`,
      "Inline `code` voor bestandsnamen en paden (monospace, lichte rand, breekt een lang pad af in plaats van te scrollen) en `kbd` voor een toets, met een dikkere onderrand. Beide behouden de lettergrootte van de zin. De sneltoetsen in het voorbeeld staan in de handleiding (Ctrl+K, Enter, Esc); de zin zelf is een eigen voorbeeld.",
    ),
    staat(
      "Kleine tabel",
      `<div class="${N}stapel">${tabel()}</div>`,
      "Een tabel met bijschrift (`caption`), kolomkoppen met `scope`, bedragen rechts uitgelijnd met cijfers van gelijke breedte en een totaalrij. Op een smal scherm scrolt alleen de tabel zelf horizontaal, met een zichtbare focusrand zodat hij met het toetsenbord te bereiken is. Bedragen zijn verzonnen.",
    ),
    staat(
      "Op de telefoon (320 px)",
      `<div class="${N}smal ${N}t"><h2>${T.h2}</h2><p>Uw gegevens staan in de map <code>%LOCALAPPDATA%\\Boekhouder</code>.</p><ul><li>De database <code>praktijk.db</code></li><li>De instellingen van deze computer</li></ul></div>`,
      "Op een scherm van 320 px blijft de basis 16 px en loopt de regel over de volle breedte van de kaart; een lang pad breekt af op een backslash in plaats van buiten de kaart te lopen. Hier getoond in een kader van 288 px.",
    ),
    staat(
      "Donker thema",
      `<div class="${N}donker"><div class="${N}t"><h3>${T.h3}</h3><p>De sleutel van de database staat niet in de map met gegevens, maar in Referentiebeheer van Windows.</p><blockquote><p>Een back-up is dan de enige weg terug.</p><footer>Handleiding, hoofdstuk 1</footer></blockquote><p>Bevestig met <kbd>Enter</kbd>.</p></div></div>`,
      "Dezelfde opmaak met de tokens van het donkere thema (waarden uit `tokens.css`): tekst, lijn en codevlak volgen het thema, de koppen en markeringen gebruiken de lichtere primaire kleur zodat het contrast AA blijft.",
    ),
  ],
  verbeterpunten: [
    "Eén opmaak voor alle lange tekst: nu bouwt elk scherm eigen p- en ul-elementen met eigen marges; een gedeeld component geeft overal dezelfde regellengte, regelhoogte en kopverhouding.",
    "Veilig door ontwerp: het component rendert alleen een vaste lijst elementen als React-elementen en kent geen prop die HTML van buiten invoegt, zodat dangerouslySetInnerHTML (nu 0 keer) niet nodig wordt voor de handleiding.",
    "Leesbaar op elk scherm: een regellengte van hoogstens ongeveer 70 tekens, 16 px basis op de telefoon, een afkorting met uitleg die ook zonder muis werkt en een tabel die zelf scrolt in plaats van de pagina.",
  ],
};

// ----- Varianten ---------------------------------------------------------------------------------------------------
const h1 = id("h"), h2 = id("h");
const U = [id("u"), id("u"), id("u")];
const s2 = secties(id("s"));
const s3 = secties(id("s"));
const bf = id("mn");

export const varianten = [
  variant(
    "Kopanker met kopieerlink",
    `<div class="${X}vak ${N}t"><h3 id="${h1}" class="${X}ah">${T.h2}<button type="button" class="${X}ab" data-ot-anker="${h1}" aria-label="Kopieer link naar ${T.h2}">${ICO_LINK}</button></h3><span class="${X}melding" role="status" data-ot-melding></span><p>${T.p1}</p><h3 id="${h2}" class="${X}ah">${T.h3}<button type="button" class="${X}ab" data-ot-anker="${h2}" aria-label="Kopieer link naar ${T.h3}">${ICO_LINK}</button></h3><span class="${X}melding" role="status" data-ot-melding></span><p>${T.p2.split(". ")[0]}.</p></div>`,
    "Bij elke kop staat een knop van 44 px (ook zonder aanwijzer, op halve sterkte) die de link naar de kop kopieert. Op de plek van de handeling tekent een vinkje zich en staat korte tekst; na enkele seconden keert alles terug. Lukt kopiëren niet, dan staat er *Kopiëren mislukt*.",
  ),
  variant(
    "Meelopende inhoudsopgave",
    `<div class="${X}toc ${X}breed" data-ot-toc><nav aria-label="Inhoud van dit hoofdstuk"><ol class="${X}tl">${s2.map(([i, k], n) => `<li><a href="#${i}" data-ot-spring${n === 0 ? ' aria-current="true"' : ""}>${k}</a></li>`).join("")}</ol><span class="${X}ind" aria-hidden="true"></span></nav>${lees(s2, "Hoofdstuk Gegevens en back-up, scrollbaar")}</div>`,
    "Terwijl de lezer door de tekst scrolt, glijdt de markering in de inhoudsopgave naar de kop die in beeld is; een klik scrolt naar die kop. Op een smalle kaart staat de opgave boven de tekst en markeert alleen de actieve plek. Het scrollen is gewoon scrollen: de pagina zelf beweegt niet. Hetzelfde idee als de variant *Glijdende markering* van de sectie Inhoudsopgave, hier voor de koppen van één leestekst; in het product is dat één patroon.",
  ),
  variant(
    "Leesvoortgang",
    `<div class="${X}vak" data-ot-voortgang><div class="${X}vk"><b>Hoofdstuk 1</b><span data-ot-pct>0% gelezen · ${(() => { const w = s3.reduce((a, [, k, t]) => a + `${k} ${t} ${t.split(". ")[0]}.`.split(" ").length, 0) / 200; return w < 1 ? "nog minder dan 1 min" : "nog ongeveer " + Math.ceil(w) + " min"; })()}</span></div><div class="${X}bar" role="progressbar" aria-label="Leesvoortgang" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span class="${X}vul"></span></div>${lees(s3, "Hoofdstuk Gegevens en back-up, scrollbaar")}</div>`,
    "Een dunne balk boven de tekst groeit mee met het lezen en een regel noemt het percentage en de resterende leestijd, berekend uit het aantal woorden in het leesgebied (200 woorden per minuut). De balk beweegt alleen terwijl de lezer scrolt; de waarde staat ook als tekst en in `aria-valuenow`.",
  ),
  variant(
    "Afkorting met uitleg",
    `<div class="${X}vak ${N}t" data-ot-afkvak><p>De bewaarplicht staat in art. 52 <button type="button" class="${X}afk" data-ot-afk aria-expanded="true" aria-controls="${U[0]}">${abbr("AWR")}</button>. Voor leveringen binnen de EU stelt u een <button type="button" class="${X}afk" data-ot-afk aria-expanded="false" aria-controls="${U[1]}">${abbr("ICP")}</button> op en de jaarrekening deponeert u bij de <button type="button" class="${X}afk" data-ot-afk aria-expanded="false" aria-controls="${U[2]}">${abbr("KvK")}</button>.</p>${["AWR", "ICP", "KvK"].map((k, n) => `<div class="${X}uitleg" id="${U[n]}" role="note"${n === 0 ? "" : " hidden"}><p><strong>${k}</strong>: ${TERM[k][0]}</p><p>${TERM[k][1]}</p><button type="button" class="${X}sluit" data-ot-sluit aria-label="Sluit de uitleg van ${k}">×</button></div>`).join("")}</div>`,
    "De afkorting is een knop. Een tik of Enter toont de volledige naam en een korte uitleg onder de alinea; de uitleg komt met een korte vervaging en schaal uit zijn knop. Er is steeds één open; Escape of de sluitknop sluit en geeft de focus terug. Werkt dus ook waar `title` niet te zien is.",
  ),
  variant(
    "Leesmaat en lettergrootte",
    `<div class="${X}vak ${X}breed" data-ot-maatvak><div class="${X}bed"><fieldset class="${X}fs"><legend>Regelbreedte</legend><div class="${X}seg">${[["smal", "Smal"], ["normaal", "Normaal"], ["breed", "Breed"]].map(([w, l]) => `<label class="${X}opt"><input type="radio" name="${bf}-breedte" value="${w}"${w === "normaal" ? " checked" : ""}><span>${l}</span></label>`).join("")}</div></fieldset><fieldset class="${X}fs"><legend>Lettergrootte</legend><div class="${X}seg">${[["normaal", "Normaal"], ["groot", "Groot"], ["extra", "Extra groot"]].map(([w, l]) => `<label class="${X}opt"><input type="radio" name="${bf}-groot" value="${w}"${w === "normaal" ? " checked" : ""}><span>${l}</span></label>`).join("")}</div></fieldset></div><p class="${X}hint" data-ot-maatmeld role="status">Ongeveer 68 tekens per regel, lettergrootte 16 px.</p><div class="${X}mt ${N}t" data-ot-maattekst data-breedte="normaal" data-groot="normaal"><h3>${T.h3}</h3><p>${T.p2}</p></div></div>`,
    "De lezer kiest de regelbreedte (ongeveer 50, 68 of 85 tekens) en de lettergrootte (16, 18 of 20 px). De tekst vloeit kort over (150 ms) en een regel noemt wat er nu staat; is het scherm smaller dan de gekozen regelbreedte, dan zegt de regel dat de breedte door het scherm wordt begrensd. Echte keuzerondjes in een `fieldset`, met toetsenbordbediening met de pijltjestoetsen.",
  ),
  variant(
    "Tabel met sorteerkoppen",
    `<div class="${X}vak ${X}breed ${N}t" data-ot-sortvak><div class="${N}tw" tabindex="0" role="region" aria-label="Omzet en kosten per kwartaal, horizontaal te verschuiven"><table class="${N}tab"><caption>Omzet en kosten per kwartaal 2026 (voorbeeld)</caption><thead><tr><th scope="col" aria-sort="ascending"><button type="button" class="${X}sk" data-ot-sort="0">Kwartaal<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="m2.5 4.5 3.5 3.5 3.5-3.5"/></svg></button></th><th scope="col" class="${N}n" aria-sort="none"><button type="button" class="${X}sk" data-ot-sort="1">Omzet<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="m2.5 4.5 3.5 3.5 3.5-3.5"/></svg></button></th><th scope="col" class="${N}n" aria-sort="none"><button type="button" class="${X}sk" data-ot-sort="2">Kosten<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="m2.5 4.5 3.5 3.5 3.5-3.5"/></svg></button></th></tr></thead><tbody>${KW.map(([k, v, o, c]) => `<tr class="${X}rij"><th scope="row" data-waarde="${v}">${k}</th><td class="${N}n" data-waarde="${o}">${eur(o)}</td><td class="${N}n" data-waarde="${c}">${eur(c)}</td></tr>`).join("")}</tbody><tfoot><tr><th scope="row">Totaal</th><td class="${N}n">${eur(SOM_O)}</td><td class="${N}n">${eur(SOM_K)}</td></tr></tfoot></table></div><p class="${N}schuif" aria-hidden="true">Schuif de tabel opzij voor de kolom Kosten →</p><p class="${X}sr ${N}sr" role="status" data-ot-sortmeld></p></div>`,
    "Een kopknop sorteert de kolom oplopend of aflopend; `aria-sort` zegt in welke richting en het pijltje draait mee. De rijen schuiven naar hun nieuwe plek. De sortering rekent met gehele centen en het totaal blijft staan.",
  ),
  variant(
    "Citaat met groeiende balk",
    `<div class="${X}vak ${N}t"><blockquote class="${X}cq"><span class="${X}bal" aria-hidden="true"></span><p>De gegevens moeten zeven jaar bewaard blijven.</p><footer>Handleiding, hoofdstuk 1: Waar uw gegevens staan</footer></blockquote><p>${T.p4}</p></div>`,
    "Eenmaal bij het in beeld komen groeit de accentbalk van boven naar beneden en verschijnt de bron erna. Dit duurt samen hoogstens een halve seconde; daarna staat alles stil. De tekst zelf staat er direct.",
  ),
  variant(
    "Tekenende onderlijn",
    `<div class="${X}vak ${N}t"><h3 class="${X}lh">Back-up en bewaarplicht<svg class="${X}ls" viewBox="0 0 200 8" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path pathLength="1" d="M2 5 C 40 1, 80 7, 120 3 S 180 4, 198 3"/></svg></h3><p>${T.p3}</p></div>`,
    "Een kop met een lijn die zich eenmaal tekent (0,6 seconde) en daarna stilstaat. Puur decoratief: zonder de lijn staat dezelfde informatie er nog. Bij verminderde beweging staat de lijn direct.",
  ),
];

// Voorstel voor de keuzehulp (keuze.json wordt door de regisseur bijgewerkt):
// standaard "Kopanker met kopieerlink"; accent "Citaat met groeiende balk".
