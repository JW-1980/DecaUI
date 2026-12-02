// Kandidaat-component Lijst-detailweergave: een lijst (mutaties, scans, meldingen) met het detail van het gekozen
// item ernaast; op een telefoon wordt het detail een eigen scherm met een terugknop.
// Ontwerp, geen implementatie in packages/ui (CLAUDE.md §2.1). Alle beweging gebruikt transform of opacity.
// De indeling volgt de breedte van het kader (container query), niet van het venster, zoals BankMutatiesPagina (F33).
import { variant, staat } from "../runtime.mjs";

// Verzonnen voorbeeldmutaties. Bedragen in gehele centen (CLAUDE.md §0.6 I1); de termen volgen
// apps/web/src/i18n/nl.ts (bankStatus.*, bankDet.*).
const MUT = [
  { id: "m1041", nr: 1041, naam: "Drukkerij Van Dalen", oms: "Factuur 2026-0412 drukwerk", datum: "24-11-2026", centen: 123456, richting: "debet", status: "open", voorstel: true },
  { id: "m1042", nr: 1042, naam: "Bakkerij De Korenaar", oms: "Betaling factuur F-2026-118", datum: "23-11-2026", centen: 245000, richting: "credit", status: "afgeletterd", boeking: "317" },
  { id: "m1043", nr: 1043, naam: "Energiebedrijf Noordlicht", oms: "Termijnbedrag november", datum: "22-11-2026", centen: 18740, richting: "debet", status: "ter_controle", reden: "Zelfde bedrag en dag als mutatie 1039" },
  { id: "m1044", nr: 1044, naam: "Hofstede Vastgoed", oms: "Huur kantoorruimte december", datum: "21-11-2026", centen: 95000, richting: "debet", status: "open" },
];

const sv = (d, k = "nw-lijst-detail-i") => `<svg class="${k}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${d}"/></svg>`;
const IC = {
  open: "M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16z",
  aandacht: "M12 4l9 16H3zM12 10v4M12 17h.01",
  succes: "M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0zM8.5 12.5l2.5 2.5 4.5-5",
  info: "M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z",
  terug: "M15 6l-6 6 6 6",
  wijs: "M8 12h11M12 7l-5 5 5 5",
  bank: "M3 10l9-6 9 6M5 10v8M10 10v8M14 10v8M19 10v8M3 21h18",
  vonk: "M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z",
  op: "M6 15l6-6 6 6",
  neer: "M6 9l6 6 6-6",
};
const STATUS = { open: ["neutraal", "Open", "open"], ter_controle: ["aandacht", "Ter controle", "aandacht"], voorgesteld: ["info", "Voorgesteld", "info"], afgeletterd: ["succes", "Gekoppeld", "succes"] };

/** Bedrag uit gehele centen, met harde spaties zodat het euroteken bij het getal blijft. */
const euro = (c) => `€&nbsp;${String(Math.floor(c / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, ".")},${String(c % 100).padStart(2, "0")}`;
/** Teken met een harde spatie ervoor het euroteken, gelijk aan formatBedrag(…, "altijd") in packages/ui/src/format.ts. */
const teken = (m) => (m.richting === "debet" ? "&minus;&nbsp;" : "+&nbsp;");
const bedrag = (m) => `<span class="nw-lijst-detail-som nw-lijst-detail-${m.richting}">${teken(m)}${euro(m.centen)}</span>`;
const status = (m, o = {}) => {
  const s = STATUS[o.voorstel && m.voorstel ? "voorgesteld" : m.status];
  return `<span class="badge badge-${s[0]}">${sv(IC[s[2]], "nw-lijst-detail-bi")}${s[1]}</span>`;
};

const item = (pre, m, o) =>
  `<li><button type="button" class="nw-lijst-detail-item" data-ld-item="${m.id}" aria-controls="${pre}-d"${o.gekozen === m.id ? ' aria-current="true"' : ""}><span class="nw-lijst-detail-r1"><span class="nw-lijst-detail-naam">${m.naam}${o.voorstel && m.voorstel ? `${sv(IC.vonk, "im-x-lijst-detail-vonk")}<span class="sr-only">, voorstel beschikbaar</span>` : ""}</span>${bedrag(m)}</span><span class="nw-lijst-detail-r2"><span class="nw-lijst-detail-oms">${m.datum} · ${m.oms}</span>${status(m, o)}</span></button></li>`;

const SPOOR = { open: ["klaar", "klaar", "open"], ter_controle: ["klaar", "let", "open"], afgeletterd: ["klaar", "klaar", "klaar"] };
const SPOORTEKST = { klaar: "gedaan", let: "vraagt aandacht", open: "nog open" };
const spoor = (m) => {
  const s = SPOOR[m.status];
  const deel = s.filter((x) => x === "klaar").length;
  return `<ol class="im-x-lijst-detail-spoor" style="--p:${(deel - 1) / 2}" aria-label="Verwerking">${["Ingelezen", "Beoordeeld", "Gekoppeld"].map((t, i) => `<li class="im-x-lijst-detail-${s[i]}" style="--i:${i}"><span class="im-x-lijst-detail-stip" aria-hidden="true"></span>${t}<span class="sr-only">: ${SPOORTEKST[s[i]]}</span></li>`).join("")}</ol>`;
};

const voorstelBlok = (pre, m) =>
  m.voorstel
    ? `<div class="im-x-lijst-detail-voorstel" role="note" aria-labelledby="${pre}-vt-${m.id}"><p class="im-x-lijst-detail-vkop" id="${pre}-vt-${m.id}">${sv(IC.vonk, "im-x-lijst-detail-vonk")}Voorstel · rekenregel, geen AI</p><p>Mogelijk hoort deze mutatie bij inkoopfactuur 2026-0412 van ${m.naam}. Er is nog niets geboekt.</p><div class="im-x-lijst-detail-vknoppen"><button type="button" class="btn btn-secondary" data-ld-voorstel="bekijk" aria-expanded="false" aria-controls="${pre}-vu-${m.id}">Waarom dit voorstel?</button><button type="button" class="btn btn-text" data-ld-voorstel="negeer">Negeren</button></div><p class="im-x-lijst-detail-uitleg" id="${pre}-vu-${m.id}" hidden>Herkend aan het factuurnummer in de omschrijving en de naam van de tegenpartij. Koppelen bevestigt u zelf bij Verwerken.</p></div><p class="im-x-lijst-detail-vstatus" role="status"></p>`
    : "";

const paneel = (pre, m, o) => {
  const regels = [
    ["Status", status(m, o)],
    ...(m.reden ? [["Reden", m.reden]] : []),
    ["Koppeling met een boeking", m.boeking ? `Gekoppeld aan boeking ${m.boeking}` : "Nog niet gekoppeld aan een boeking"],
    ["Boekdatum", m.datum],
    ["Tegenpartij", m.naam],
    ["Omschrijving", m.oms],
  ];
  const tel = o.bouw ? ` data-centen="${m.centen}" data-teken="${m.richting === "debet" ? "−" : "+"}&nbsp;"` : "";
  return `<div class="nw-lijst-detail-paneel" data-ld-paneel="${m.id}"${o.gekozen === m.id ? "" : " hidden"}><h4 class="nw-lijst-detail-titel" id="${pre}-t-${m.id}" tabindex="-1" data-ld-titel>Bankmutatie ${m.nr}</h4><p class="nw-lijst-detail-soort">${m.richting === "credit" ? "Bijschrijving" : "Afschrijving"}</p><p class="nw-lijst-detail-groot"><span class="nw-lijst-detail-som nw-lijst-detail-${m.richting}"${tel}>${teken(m)}${euro(m.centen)}</span></p>${o.bouw ? spoor(m) : ""}${o.voorstel ? voorstelBlok(pre, m) : ""}<dl class="nw-lijst-detail-dl">${regels.map(([dt, dd], i) => `<div style="--i:${i}"><dt>${dt}</dt><dd>${dd}</dd></div>`).join("")}</dl></div>`;
};

const leegPaneel = (gekozen) =>
  `<div class="nw-lijst-detail-paneel nw-lijst-detail-niets" data-ld-paneel=""${gekozen ? " hidden" : ""}>${sv(IC.wijs, "nw-lijst-detail-ni")}<p>Kies een mutatie in de lijst om de details te zien.</p></div>`;

/**
 * De indeling zelf. `pre` maakt de id's uniek per figuur.
 * Opties: gekozen (id), klasse, vol (volle rasterbreedte), laden, voorstel, bouw, stappen, boven (html), lkop (html).
 */
const app = (pre, opties = {}) => {
  const o = { gekozen: "", klasse: "", vol: true, ...opties };
  const laden = o.laden
    ? `<div data-ld-laden><div class="loading" role="status">${'<span class="spinner" aria-hidden="true"></span>'} Bankmutatie ${o.laden} laden…</div><div class="skeletons nw-lijst-detail-skelet" aria-hidden="true"><div class="skeleton title"></div><div class="skeleton"></div><div class="skeleton"></div><div class="skeleton short"></div></div></div>`
    : "";
  const stappen = o.stappen
    ? `<div class="im-x-lijst-detail-stappen"><button type="button" class="btn btn-secondary im-x-lijst-detail-stap" data-ld-stap="-1" aria-label="Vorige mutatie">${sv(IC.op)}</button><button type="button" class="btn btn-secondary im-x-lijst-detail-stap" data-ld-stap="1" aria-label="Volgende mutatie">${sv(IC.neer)}</button><span class="im-x-lijst-detail-positie" aria-live="polite" data-ld-positie>Mutatie ${MUT.findIndex((m) => m.id === o.gekozen) + 1} van ${MUT.length}</span></div>`
    : "";
  return `<div class="nw-lijst-detail-app${o.vol ? " nw-lijst-detail-vol" : ""} ${o.klasse}" data-ld data-gekozen="${o.gekozen}" lang="nl"><div class="nw-lijst-detail-raster"><section class="nw-lijst-detail-lijst" aria-labelledby="${pre}-k"><div class="nw-lijst-detail-lkop"><h4 id="${pre}-k">Bankmutaties</h4>${o.lkop ?? `<span>${MUT.length} mutaties</span>`}</div><div class="nw-lijst-detail-scroll">${o.markering ? '<span class="im-x-lijst-detail-markering" aria-hidden="true"></span>' : ""}<ul class="nw-lijst-detail-items">${MUT.map((m) => item(pre, m, o)).join("")}</ul></div></section><section class="nw-lijst-detail-detail" id="${pre}-d" aria-label="Geselecteerde mutatie"${o.laden ? ' aria-busy="true"' : ""}><div class="nw-lijst-detail-balk"><button type="button" class="btn btn-text nw-lijst-detail-terug" data-ld-terug>${sv(IC.terug)}<span><span class="sr-only">Terug naar </span>Bankmutaties</span></button></div>${stappen}${o.boven ?? ""}${laden}${o.laden ? "" : leegPaneel(o.gekozen)}${MUT.map((m) => paneel(pre, m, o.laden ? { ...o, gekozen: "" } : o)).join("")}</section></div></div>`;
};

const telefoon = (inhoud, klasse = "") => `<div class="im-x-lijst-detail-tel ${klasse}">${inhoud}</div>`;

export const css = `
.states > .state:has(.nw-lijst-detail-vol), .im-grid > .im-state:has(.nw-lijst-detail-vol) { grid-column: 1 / -1; }
.im-podium > .nw-lijst-detail-app, .im-podium > .im-x-lijst-detail-tel { flex: 1 1 100%; }
.nw-lijst-detail-i, .nw-lijst-detail-bi, .nw-lijst-detail-ni, .im-x-lijst-detail-vonk { flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.nw-lijst-detail-i { width: 18px; height: 18px; }
.nw-lijst-detail-bi { width: 12px; height: 12px; stroke-width: 2.2; }
.nw-lijst-detail-app { container: ld / inline-size; position: relative; width: 100%; max-width: 100%; height: 440px; border: 1px solid var(--outline-variant); border-radius: 10px; overflow: hidden; background: var(--surface-lowest); color: var(--on-surface); text-align: left; font-size: .875rem; line-height: 1.35; overflow-wrap: break-word; }
.nw-lijst-detail-raster { display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(0, 1fr); height: 100%; }
.nw-lijst-detail-lijst, .nw-lijst-detail-detail { grid-area: 1 / 1; min-width: 0; min-height: 0; }
.nw-lijst-detail-lijst { display: flex; flex-direction: column; background: var(--surface-lowest); }
.nw-lijst-detail-lkop { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 4px 10px; padding: 12px 14px 10px; border-bottom: 1px solid var(--outline-variant); }
.nw-lijst-detail-lkop h4 { margin: 0; font-size: .95rem; }
.nw-lijst-detail-lkop > span { color: var(--on-surface-variant); font-size: .78rem; }
.nw-lijst-detail-scroll { position: relative; flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; }
.nw-lijst-detail-items { list-style: none; margin: 0; padding: 4px 0; }
.nw-lijst-detail-items > li + li { border-top: 1px solid var(--surface-container); }
.nw-lijst-detail-item { position: relative; display: grid; gap: 4px; width: 100%; min-height: 64px; padding: 10px 14px; border: 0; background: transparent; color: inherit; font: inherit; text-align: left; cursor: pointer; }
.nw-lijst-detail-item:hover { background: var(--surface-low); }
.nw-lijst-detail-item[aria-current="true"] { background: var(--surface-container); box-shadow: inset 3px 0 0 var(--primary); }
.nw-lijst-detail-item:focus-visible, .nw-lijst-detail-terug:focus-visible, .nw-lijst-detail-titel:focus-visible { outline: 2px solid var(--secondary); outline-offset: -2px; }
.nw-lijst-detail-r1, .nw-lijst-detail-r2 { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 2px 10px; min-width: 0; }
.nw-lijst-detail-naam { min-width: 0; font-weight: 600; }
.nw-lijst-detail-item[aria-current="true"] .nw-lijst-detail-naam { color: var(--primary); }
.nw-lijst-detail-oms { min-width: 0; color: var(--on-surface-variant); font-size: .8rem; }
.nw-lijst-detail-r2 { align-items: center; }
.nw-lijst-detail-som { white-space: nowrap; font-variant-numeric: tabular-nums; font-weight: 600; }
.nw-lijst-detail-credit { color: var(--succes-tekst); }
.nw-lijst-detail-detail { position: relative; overflow-y: auto; overscroll-behavior: contain; background: var(--surface); scrollbar-width: thin; }
.nw-lijst-detail-balk { position: sticky; top: 0; z-index: 2; display: flex; align-items: center; padding: 4px 6px; background: var(--surface); border-bottom: 1px solid var(--outline-variant); }
.nw-lijst-detail-terug { gap: 4px; padding: 0 10px 0 6px; }
.nw-lijst-detail-paneel { padding: 16px; }
.nw-lijst-detail-paneel[hidden], [data-ld-laden][hidden] { display: none !important; }
.nw-lijst-detail-titel { margin: 0; font-size: 1.05rem; border-radius: 4px; }
.nw-lijst-detail-soort { margin: 2px 0 0; color: var(--on-surface-variant); }
.nw-lijst-detail-groot { margin: 8px 0 14px; font-size: 1.5rem; }
.nw-lijst-detail-groot .nw-lijst-detail-som { font-weight: 700; }
.nw-lijst-detail-dl { display: grid; gap: 10px; margin: 0; padding-top: 12px; border-top: 1px solid var(--outline-variant); }
.nw-lijst-detail-dl > div { display: grid; grid-template-columns: minmax(0, 1fr); gap: 2px; }
.nw-lijst-detail-dl dt { color: var(--on-surface-variant); font-size: .78rem; }
.nw-lijst-detail-dl dd { margin: 0; min-width: 0; }
.nw-lijst-detail-niets { display: grid; justify-items: center; align-content: center; gap: 8px; min-height: 100%; padding: 40px 24px; box-sizing: border-box; text-align: center; color: var(--on-surface-variant); }
.nw-lijst-detail-niets p { margin: 0; max-width: 30ch; }
.nw-lijst-detail-ni { width: 28px; height: 28px; color: var(--outline); }
[data-ld-laden] { padding: 16px; }
.nw-lijst-detail-skelet { margin-top: 14px; }
.nw-lijst-detail-leeg { display: grid; justify-items: center; align-content: center; gap: 6px; flex: 1; padding: 24px 18px; text-align: center; }
.nw-lijst-detail-leeg strong { font-size: .95rem; }
.nw-lijst-detail-leeg p { margin: 0 0 6px; max-width: 34ch; color: var(--on-surface-variant); }
.nw-lijst-detail-licoon { display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; border-radius: 12px; background: var(--surface-container); color: var(--primary); }
.nw-lijst-detail-tel { max-width: 340px; height: 520px; margin-inline: auto; border-radius: 22px; }
/* Smal (kader onder 600 px): een kolom; het detail vervangt de lijst. */
.nw-lijst-detail-app:is(:not([data-gekozen]), [data-gekozen=""]) .nw-lijst-detail-detail { display: none; }
.nw-lijst-detail-app[data-gekozen]:not([data-gekozen=""]) .nw-lijst-detail-lijst { display: none; }
/* Breed: twee kolommen, lijst ongeveer 40 procent. */
@container ld (min-width: 600px) {
  .nw-lijst-detail-raster { grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); }
  .nw-lijst-detail-app[data-ld] .nw-lijst-detail-raster > .nw-lijst-detail-lijst { display: flex; grid-area: 1 / 1; border-right: 1px solid var(--outline-variant); }
  .nw-lijst-detail-app[data-ld] .nw-lijst-detail-raster > .nw-lijst-detail-detail { display: block; grid-area: 1 / 2; }
  .nw-lijst-detail-balk { display: none; }
  .nw-lijst-detail-een .nw-lijst-detail-raster { grid-template-columns: minmax(0, 1fr); }
  .nw-lijst-detail-paneel { padding: 20px 24px; }
  .nw-lijst-detail-dl > div { grid-template-columns: minmax(0, 12rem) minmax(0, 1fr); gap: 12px; }
}

/* Varianten: gedeeld */
.im-x-lijst-detail-tel { position: relative; width: min(100%, 340px); max-width: 100%; margin-inline: auto; }
.im-x-lijst-detail-tel > .nw-lijst-detail-app { height: 520px; border-radius: 22px; }
.im-x-lijst-detail-vonk { width: 14px; height: 14px; margin-left: 6px; vertical-align: -2px; color: #5b4bd6; }
@keyframes im-x-lijst-detail-in { from { opacity: 0; transform: translateX(12px); } }
@keyframes im-x-lijst-detail-neer { from { opacity: 0; transform: translateY(14px); } }
@keyframes im-x-lijst-detail-op { from { opacity: 0; transform: translateY(-14px); } }
@keyframes im-x-lijst-detail-rij { from { opacity: 0; transform: translateY(6px); } }

/* 1 Glijdende markering */
.im-x-lijst-detail-markering { position: absolute; left: 6px; right: 6px; top: 0; height: 64px; border-radius: 8px; background: linear-gradient(90deg, #e3ebff, #eef3ff); box-shadow: inset 3px 0 0 var(--primary), inset 0 0 0 1px #d3defc; transform: translateY(var(--y, 4px)); transition: transform .45s cubic-bezier(.2,.8,.2,1), height .2s ease-out; pointer-events: none; }
.im-x-lijst-detail-glij .nw-lijst-detail-items { position: relative; z-index: 1; }
.im-x-lijst-detail-glij .nw-lijst-detail-items > li + li { border-top-color: transparent; }
.im-x-lijst-detail-glij .nw-lijst-detail-item { border-radius: 8px; }
.im-x-lijst-detail-glij .nw-lijst-detail-item[aria-current="true"], .im-x-lijst-detail-glij .nw-lijst-detail-item:hover { background: transparent; box-shadow: none; }
.im-x-lijst-detail-glij .nw-lijst-detail-item:not([aria-current="true"]):hover { background: rgb(229 238 255 / .5); }
.im-x-lijst-detail-glij [data-ld-paneel]:not([hidden]) { animation: im-x-lijst-detail-in .42s cubic-bezier(.2,.8,.2,1) both; }

/* 2 en 3: telefoon met twee lagen in een cel */
.im-x-lijst-detail-laag[data-ld] .nw-lijst-detail-raster > .nw-lijst-detail-lijst { display: flex; transition: transform .45s cubic-bezier(.2,.8,.2,1), opacity .45s, visibility 0s; }
.im-x-lijst-detail-laag[data-ld] .nw-lijst-detail-raster > .nw-lijst-detail-detail { display: block; z-index: 1; visibility: hidden; transition: transform .45s cubic-bezier(.2,.8,.2,1), visibility 0s .45s; }
.im-x-lijst-detail-laag[data-gekozen]:not([data-gekozen=""]) .nw-lijst-detail-raster > .nw-lijst-detail-detail { visibility: visible; transform: none; transition: transform .45s cubic-bezier(.2,.8,.2,1), visibility 0s; }
.im-x-lijst-detail-laag[data-gekozen]:not([data-gekozen=""]) .nw-lijst-detail-raster > .nw-lijst-detail-lijst { visibility: hidden; transition: transform .45s cubic-bezier(.2,.8,.2,1), opacity .45s, visibility 0s .45s; }
.im-x-lijst-detail-schuif .nw-lijst-detail-raster > .nw-lijst-detail-detail { transform: translateX(100%); box-shadow: -8px 0 24px rgb(0 40 142 / .08); }
.im-x-lijst-detail-schuif[data-gekozen]:not([data-gekozen=""]) .nw-lijst-detail-raster > .nw-lijst-detail-lijst { transform: translateX(-24%); opacity: .5; }
.im-x-lijst-detail-schuif .nw-lijst-detail-detail .nw-lijst-detail-balk { background: rgb(248 249 255 / .92); }
.im-x-lijst-detail-blad .nw-lijst-detail-raster > .nw-lijst-detail-detail { margin-top: 300px; border-radius: 18px 18px 0 0; border-top: 1px solid var(--outline-variant); box-shadow: 0 -6px 22px rgb(0 40 142 / .1); transform: translateY(102%); }
.im-x-lijst-detail-blad[data-gekozen]:not([data-gekozen=""]) .nw-lijst-detail-raster > .nw-lijst-detail-lijst { visibility: visible; transform: scale(.94); opacity: .45; }
.im-x-lijst-detail-blad .nw-lijst-detail-items { padding-bottom: 220px; }
.im-x-lijst-detail-blad .nw-lijst-detail-balk { justify-content: space-between; padding-top: 14px; border-radius: 18px 18px 0 0; }
.im-x-lijst-detail-blad .nw-lijst-detail-balk::before { content: ""; position: absolute; top: 6px; left: 50%; width: 36px; height: 4px; margin-left: -18px; border-radius: 4px; background: var(--outline-variant); }

/* 4 Bladeren met pijltjes */
.im-x-lijst-detail-stappen { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; padding: 10px 16px 0; }
.im-x-lijst-detail-stap { width: 44px; padding: 0; }
.im-x-lijst-detail-positie { margin-left: 4px; color: var(--on-surface-variant); font-size: .8rem; font-variant-numeric: tabular-nums; }
.im-x-lijst-detail-hint { display: inline-flex; align-items: center; gap: 4px; color: var(--on-surface-variant); font-size: .74rem; }
.im-x-lijst-detail-hint kbd { min-width: 20px; padding: 0 5px; border: 1px solid var(--outline-variant); border-bottom-width: 2px; border-radius: 4px; background: var(--surface-low); font: inherit; font-size: .7rem; text-align: center; }
@media (pointer: coarse) { .im-x-lijst-detail-hint { display: none; } }
.im-x-lijst-detail-pijl[data-richting="neer"] [data-ld-paneel]:not([hidden]) { animation: im-x-lijst-detail-neer .36s cubic-bezier(.2,.8,.2,1) both; }
.im-x-lijst-detail-pijl[data-richting="op"] [data-ld-paneel]:not([hidden]) { animation: im-x-lijst-detail-op .36s cubic-bezier(.2,.8,.2,1) both; }
.im-x-lijst-detail-pijl .nw-lijst-detail-item[aria-current="true"] { transition: box-shadow .3s; }

/* 5 Tabverbinding: het gekozen item loopt door in het detailvlak */
@container ld (min-width: 600px) {
  .im-x-lijst-detail-naad[data-ld] .nw-lijst-detail-raster > .nw-lijst-detail-lijst { border-right: 0; }
  .im-x-lijst-detail-naad .nw-lijst-detail-scroll { padding: 8px 0 0 8px; box-shadow: inset -1px 0 0 var(--outline-variant); }
  .im-x-lijst-detail-naad .nw-lijst-detail-lkop { box-shadow: inset -1px 0 0 var(--outline-variant); }
  .im-x-lijst-detail-naad .nw-lijst-detail-items > li + li { border-top-color: transparent; }
  .im-x-lijst-detail-naad .nw-lijst-detail-item { border-radius: 10px 0 0 10px; transition: background-color .3s, box-shadow .3s; }
  .im-x-lijst-detail-naad .nw-lijst-detail-item[aria-current="true"] { background: var(--surface); box-shadow: inset 0 1px 0 var(--outline-variant), inset 0 -1px 0 var(--outline-variant), inset 1px 0 0 var(--outline-variant); }
  .im-x-lijst-detail-naad .nw-lijst-detail-item[aria-current="true"]::before, .im-x-lijst-detail-naad .nw-lijst-detail-item[aria-current="true"]::after { content: ""; position: absolute; right: 0; width: 10px; height: 10px; pointer-events: none; }
  .im-x-lijst-detail-naad .nw-lijst-detail-item[aria-current="true"]::before { top: -10px; background: radial-gradient(circle at 0 0, transparent 9px, var(--outline-variant) 9px, var(--outline-variant) 10px, var(--surface) 10.5px); }
  .im-x-lijst-detail-naad .nw-lijst-detail-item[aria-current="true"]::after { bottom: -10px; background: radial-gradient(circle at 0 100%, transparent 9px, var(--outline-variant) 9px, var(--outline-variant) 10px, var(--surface) 10.5px); }
  .im-x-lijst-detail-naad .nw-lijst-detail-item[aria-current="true"] .nw-lijst-detail-naam { color: var(--primary); }
}
.im-x-lijst-detail-naad .nw-lijst-detail-item[aria-current="true"] { animation: im-x-lijst-detail-naadin .35s ease-out both; }
@keyframes im-x-lijst-detail-naadin { from { opacity: .6; } }
.im-x-lijst-detail-naad [data-ld-paneel]:not([hidden]) { animation: im-x-lijst-detail-in .4s cubic-bezier(.2,.8,.2,1) both; }

/* 6 Geschiedenisstapel */
.im-x-lijst-detail-stapel { display: grid; gap: 0; margin: 12px 12px 0; }
.im-x-lijst-detail-stapel:not([hidden]) ~ .nw-lijst-detail-paneel { margin-top: 0; }
.im-x-lijst-detail-stapel[hidden] { display: none; }
.im-x-lijst-detail-rand { position: relative; display: flex; align-items: center; gap: 6px; min-height: 44px; margin: 0 calc(var(--d) * 12px) -6px; padding: 0 14px 6px; border: 1px solid var(--outline-variant); border-bottom: 0; border-radius: 12px 12px 0 0; background: linear-gradient(180deg, #eef2ff, #f6f8ff); color: var(--on-surface-variant); font: inherit; font-size: .8rem; text-align: left; cursor: pointer; animation: im-x-lijst-detail-rand .4s cubic-bezier(.2,.8,.2,1) both; }
.im-x-lijst-detail-rand:hover { color: var(--primary); background: #e8eeff; }
.im-x-lijst-detail-rand:focus-visible { outline: 2px solid var(--secondary); outline-offset: -2px; z-index: 2; }
.im-x-lijst-detail-rand .nw-lijst-detail-i { width: 14px; height: 14px; }
@keyframes im-x-lijst-detail-rand { from { opacity: 0; transform: translateY(10px); } }
.im-x-lijst-detail-stapelapp .nw-lijst-detail-paneel { position: relative; margin: 12px;  border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface-lowest); box-shadow: 0 6px 18px rgb(0 40 142 / .06); }
.im-x-lijst-detail-stapelapp [data-ld-paneel]:not([hidden]) { animation: im-x-lijst-detail-neer .4s cubic-bezier(.2,.8,.2,1) both; }

/* 7 Opbouwend detail */
.im-x-lijst-detail-spoor { position: relative; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; margin: 0 0 14px; padding: 0; list-style: none; font-size: .76rem; color: var(--on-surface-variant); }
.im-x-lijst-detail-spoor::before, .im-x-lijst-detail-spoor::after { content: ""; position: absolute; top: 6px; left: 16.6%; right: 16.6%; height: 2px; border-radius: 2px; background: var(--surface-high); }
.im-x-lijst-detail-spoor::after { background: linear-gradient(90deg, var(--primary), var(--secondary)); transform-origin: left; transform: scaleX(var(--p)); }
.im-x-lijst-detail-spoor li { position: relative; z-index: 1; display: grid; justify-items: center; gap: 4px; text-align: center; }
.im-x-lijst-detail-stip { width: 14px; height: 14px; border-radius: 50%; box-sizing: border-box; border: 2px solid var(--outline); background: var(--surface); }
.im-x-lijst-detail-klaar .im-x-lijst-detail-stip { border-color: var(--secondary); background: var(--secondary); box-shadow: inset 0 0 0 2px var(--surface); }
.im-x-lijst-detail-let { color: var(--aandacht-tekst); font-weight: 600; }
.im-x-lijst-detail-let .im-x-lijst-detail-stip { border-color: var(--aandacht-tekst); background: var(--aandacht-vlak); }
.im-x-lijst-detail-klaar { color: var(--on-surface); }
.im-x-lijst-detail-bouw [data-ld-paneel]:not([hidden]) .im-x-lijst-detail-spoor::after { animation: im-x-lijst-detail-vul .7s cubic-bezier(.2,.8,.2,1) .1s both; }
@keyframes im-x-lijst-detail-vul { from { transform: scaleX(0); } }
.im-x-lijst-detail-bouw [data-ld-paneel]:not([hidden]) .im-x-lijst-detail-stip { animation: im-x-lijst-detail-rij .4s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(var(--i) * 140ms); }
.im-x-lijst-detail-bouw [data-ld-paneel]:not([hidden]) .nw-lijst-detail-dl > div { animation: im-x-lijst-detail-rij .45s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(120ms + var(--i) * 60ms); }

/* 8 Voorstel naast de lijst */
.im-x-lijst-detail-voorstel { position: relative; overflow: hidden; margin: 0 0 14px; padding: 12px 14px; border: 1px solid #cfd8fb; border-radius: 10px; background: linear-gradient(135deg, #f3f6ff, #f6f3ff); transition: opacity .3s, transform .3s cubic-bezier(.2,.8,.2,1); }
.im-x-lijst-detail-voorstel::after { content: ""; position: absolute; inset: 0; background: linear-gradient(100deg, transparent 30%, rgb(255 255 255 / .75) 50%, transparent 70%); transform: translateX(-100%); pointer-events: none; }
.im-x-lijst-detail-voorstel-app [data-ld-paneel]:not([hidden]) .im-x-lijst-detail-voorstel::after { animation: im-x-lijst-detail-glans 1.1s ease-out .3s 1 both; }
@keyframes im-x-lijst-detail-glans { to { transform: translateX(100%); } }
.im-x-lijst-detail-voorstel[hidden] { display: none; }
.im-x-lijst-detail-voorstel p { margin: 0 0 8px; }
.im-x-lijst-detail-vkop { display: flex; align-items: center; gap: 2px; color: #3f33a6; font-size: .76rem; font-weight: 700; letter-spacing: .03em; text-transform: uppercase; }
.im-x-lijst-detail-vkop .im-x-lijst-detail-vonk { margin: 0 4px 0 0; }
.im-x-lijst-detail-vknoppen { display: flex; flex-wrap: wrap; gap: 8px; }
.im-x-lijst-detail-uitleg { margin: 10px 0 0 !important; padding-top: 10px; border-top: 1px solid #dfe4fb; color: var(--on-surface-variant); }
.im-x-lijst-detail-uitleg[hidden] { display: none; }
.im-x-lijst-detail-vstatus { margin: 0; color: var(--on-surface-variant); font-size: .8rem; }
.im-x-lijst-detail-vstatus:empty { display: none; }
.im-x-lijst-detail-vstatus:not(:empty) { margin-bottom: 12px; }
.im-x-lijst-detail-voorstel-app .nw-lijst-detail-item[aria-current="true"] { box-shadow: inset 3px 0 0 #5b4bd6; }
`;

export const js = `(() => {
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const groep = (n) => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, ".");
  const fmt = (c) => "\\u20ac\\u00a0" + groep(Math.floor(c / 100)) + "," + String(c % 100).padStart(2, "0");
  const items = (app) => Array.from(app.querySelectorAll("[data-ld-item]"));
  const zoek = (app, sel, id) => Array.from(app.querySelectorAll(sel)).find((el) => el.getAttribute(sel.slice(1, -1)) === id) || null;

  // 1. Glijdende markering: eerst meten, dan schrijven.
  const markeer = (apps) => {
    const maten = apps.map((app) => {
      const b = app.querySelector('[data-ld-item][aria-current="true"]');
      const li = b && b.parentElement;
      return li ? { m: app.querySelector(".im-x-lijst-detail-markering"), y: li.offsetTop, h: li.offsetHeight } : null;
    });
    maten.forEach((x) => { if (!x || !x.m) return; x.m.style.setProperty("--y", x.y + "px"); x.m.style.height = x.h + "px"; x.m.hidden = false; });
  };
  const glij = Array.from(document.querySelectorAll(".im-x-lijst-detail-glij"));
  if (glij.length) {
    markeer(glij);
    const ro = new ResizeObserver((rijen) => markeer(rijen.map((r) => r.target.closest("[data-ld]"))));
    glij.forEach((app) => ro.observe(app.querySelector(".nw-lijst-detail-items")));
  }

  // 6. Geschiedenisstapel: hoogstens twee eerder bekeken mutaties als kaartranden boven het detail.
  const stapel = (app, id, vorig) => {
    const vak = app.querySelector("[data-ld-stapel]");
    if (!vak) return;
    let lijst = (app.dataset.historie || "").split(",").filter(Boolean);
    if (vorig && vorig !== id) lijst.unshift(vorig);
    lijst = lijst.filter((x, i) => x !== id && lijst.indexOf(x) === i).slice(0, 2);
    app.dataset.historie = lijst.join(",");
    vak.textContent = "";
    lijst.slice().reverse().forEach((x, i, alle) => {
      const bron = zoek(app, "[data-ld-item]", x);
      if (!bron) return;
      const knop = document.createElement("button");
      knop.type = "button"; knop.className = "im-x-lijst-detail-rand"; knop.dataset.ldKies = x;
      knop.style.setProperty("--d", String(alle.length - i));
      knop.innerHTML = '<svg class="nw-lijst-detail-i" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M15 6l-6 6 6 6"/></svg>';
      const t = document.createElement("span");
      t.textContent = "Eerder bekeken: " + bron.querySelector(".nw-lijst-detail-naam").textContent;
      knop.appendChild(t);
      vak.appendChild(knop);
    });
    vak.hidden = lijst.length === 0;
  };

  // 7. Opbouwend detail: het bedrag telt op in gehele centen.
  const telOp = (app) => {
    const el = app.querySelector("[data-ld-paneel]:not([hidden]) [data-centen]");
    if (!el) return;
    const eind = Number(el.dataset.centen), tk = el.dataset.teken || "";
    if (rustig) { el.textContent = tk + fmt(eind); return; }
    const t0 = performance.now(), beurt = (el._ldBeurt = (el._ldBeurt || 0) + 1);
    const stap = (t) => {
      if (el._ldBeurt !== beurt) return;
      const f = Math.min(1, (t - t0) / 700);
      el.textContent = tk + fmt(Math.round(eind * (1 - Math.pow(1 - f, 3))));
      if (f < 1) requestAnimationFrame(stap);
    };
    requestAnimationFrame(stap);
  };

  const herstelVoorstel = (app) => {
    app.querySelectorAll(".im-x-lijst-detail-voorstel").forEach((v) => {
      v.hidden = false;
      const k = v.querySelector('[data-ld-voorstel="bekijk"]'); if (k) k.setAttribute("aria-expanded", "false");
      const u = v.querySelector(".im-x-lijst-detail-uitleg"); if (u) u.hidden = true;
    });
    app.querySelectorAll(".im-x-lijst-detail-vstatus").forEach((s) => { s.textContent = ""; });
  };

  // 2 en 3: de onderste laag is niet bedienbaar zolang het detail erover ligt.
  const laag = (app) => {
    if (!app.classList.contains("im-x-lijst-detail-laag")) return;
    const l = app.querySelector(".nw-lijst-detail-lijst");
    if (l) l.inert = !!app.dataset.gekozen;
    // 3: het gekozen item schuift naar boven in de lijst, zodat het boven het blad zichtbaar blijft.
    const b = app.dataset.gekozen && app.classList.contains("im-x-lijst-detail-blad") && zoek(app, "[data-ld-item]", app.dataset.gekozen);
    const sc = b && app.querySelector(".nw-lijst-detail-scroll");
    if (sc) sc.scrollTop = Math.max(0, b.parentElement.offsetTop - 4);
  };
  document.querySelectorAll(".im-x-lijst-detail-laag").forEach(laag);

  const kies = (app, id, focus) => {
    const lijst = items(app);
    const vorig = app.dataset.gekozen || app.dataset.laatst || "";
    const nieuw = lijst.findIndex((b) => b.dataset.ldItem === id), oud = lijst.findIndex((b) => b.dataset.ldItem === vorig);
    lijst.forEach((b) => { if (b.dataset.ldItem === id) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
    if (vorig && vorig !== id && oud >= 0) app.dataset.richting = nieuw > oud ? "neer" : "op";
    app.querySelectorAll("[data-ld-laden]").forEach((x) => { x.hidden = true; });
    const vak = app.querySelector(".nw-lijst-detail-detail");
    if (vak) vak.removeAttribute("aria-busy");
    app.querySelectorAll("[data-ld-paneel]").forEach((p) => { p.hidden = p.dataset.ldPaneel !== id; });
    app.dataset.gekozen = id; app.dataset.laatst = id;
    laag(app);
    const pos = app.querySelector("[data-ld-positie]");
    if (pos) pos.textContent = "Mutatie " + (nieuw + 1) + " van " + lijst.length;
    if (app.classList.contains("im-x-lijst-detail-glij")) markeer([app]);
    if (app.classList.contains("im-x-lijst-detail-stapelapp")) stapel(app, id, vorig);
    if (app.classList.contains("im-x-lijst-detail-bouw") && vorig !== id) telOp(app);
    if (focus) {
      const p = zoek(app, "[data-ld-paneel]", id), t = p && p.querySelector("[data-ld-titel]");
      if (t) t.focus({ preventScroll: true });
    }
  };

  const terug = (app) => {
    const id = app.dataset.gekozen;
    if (id) app.dataset.laatst = id;
    app.dataset.gekozen = "";
    laag(app);
    const b = zoek(app, "[data-ld-item]", id) || app.querySelector("[data-ld-item]");
    if (b) b.focus({ preventScroll: true });
  };

  document.addEventListener("click", (e) => {
    const doel = e.target.closest && e.target.closest("[data-ld-item], [data-ld-terug], [data-ld-stap], [data-ld-kies], [data-ld-voorstel]");
    const app = doel && doel.closest("[data-ld]");
    if (!app) return;
    if (doel.hasAttribute("data-ld-item")) return kies(app, doel.dataset.ldItem, true);
    if (doel.hasAttribute("data-ld-kies")) return kies(app, doel.dataset.ldKies, true);
    if (doel.hasAttribute("data-ld-terug")) return terug(app);
    if (doel.hasAttribute("data-ld-stap")) {
      const lijst = items(app), nu = lijst.findIndex((b) => b.getAttribute("aria-current") === "true");
      const volgende = lijst[Math.max(0, Math.min(lijst.length - 1, nu + Number(doel.dataset.ldStap)))];
      if (volgende) kies(app, volgende.dataset.ldItem, false);
      return;
    }
    const v = doel.closest(".im-x-lijst-detail-voorstel"), st = v && v.parentElement.querySelector(".im-x-lijst-detail-vstatus");
    if (!v) return;
    if (doel.dataset.ldVoorstel === "bekijk") {
      const open = doel.getAttribute("aria-expanded") !== "true";
      doel.setAttribute("aria-expanded", String(open));
      v.querySelector(".im-x-lijst-detail-uitleg").hidden = !open;
    } else {
      v.hidden = true;
      if (st) st.textContent = "Voorstel genegeerd. De mutatie blijft open; er is niets geboekt.";
      const t = v.parentElement.querySelector("[data-ld-titel]");
      if (t) t.focus({ preventScroll: true });
    }
  });

  // 4. Pijltjes in de lijst: de focus blijft in de lijst en het detail volgt.
  document.addEventListener("keydown", (e) => {
    const b = e.target.closest && e.target.closest("[data-ld-item]");
    const app = b && b.closest(".im-x-lijst-detail-pijl");
    if (!app || !["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
    const lijst = items(app), nu = lijst.indexOf(b);
    const naar = e.key === "Home" ? 0 : e.key === "End" ? lijst.length - 1 : Math.max(0, Math.min(lijst.length - 1, nu + (e.key === "ArrowDown" ? 1 : -1)));
    e.preventDefault();
    lijst[naar].focus({ preventScroll: true });
    lijst[naar].scrollIntoView({ block: "nearest" });
    kies(app, lijst[naar].dataset.ldItem, false);
  });

  // Opnieuw afspelen: per figuur.
  document.addEventListener("im-herspeel", (e) => {
    const app = e.target.querySelector && e.target.querySelector("[data-ld]");
    if (!app) return;
    if (app.classList.contains("im-x-lijst-detail-bouw")) telOp(app);
    if (app.classList.contains("im-x-lijst-detail-voorstel-app")) herstelVoorstel(app);
    if (app.classList.contains("im-x-lijst-detail-glij")) markeer([app]);
  });
})();`;

const leegApp = `<div class="nw-lijst-detail-app nw-lijst-detail-een" lang="nl" data-gekozen=""><div class="nw-lijst-detail-raster"><section class="nw-lijst-detail-lijst" aria-labelledby="nw-lijst-detail-s5-k"><div class="nw-lijst-detail-lkop"><h4 id="nw-lijst-detail-s5-k">Bankmutaties</h4><span>0 mutaties</span></div><div class="nw-lijst-detail-leeg"><span class="nw-lijst-detail-licoon">${sv(IC.bank)}</span><strong>Nog geen mutaties</strong><p>Voor deze bankrekening is nog geen bankafschrift geïmporteerd.</p><button type="button" class="btn btn-primary">Bankafschrift importeren</button></div></section></div></div>`;

export const sectie = {
  titel: "Lijst-detailweergave",
  doel:
    "Indeling met een lijst (bankmutaties, scans, meldingen) en het detail van het gekozen item ernaast; op een telefoon wordt het detail een eigen scherm met een terugknop. Nog geen component in packages/ui; nu kiest elke pagina een eigen raster, niet met een betrouwbaar patroon geteld (3 bronfamilies in de webclient): apps/web/src/paginas/MeldingenPagina.tsx (md:grid-cols-[13rem_minmax(0,1fr)] en vanaf xl een detailkolom van 22rem, aria-current op het gekozen bericht), apps/web/src/paginas/BankMutatiesPagina.tsx met apps/web/src/paginas/BankMutatieDetails.tsx (aria-pressed op de rij; detail in het rechterpaneel van de schil of als kaart onder de tabel) en apps/web/src/paginas/InkoopScanPagina.tsx (lg:grid-cols-2, document naast het formulier). Het breekpunt staat bewust op de breedte van het kader (twee kolommen vanaf 600 px kader, container query) en niet op md of lg van het venster, om dezelfde reden als BankMutatiesPagina (F33): naast een open zijpaneel is het venster breed maar het kader smal. Anders dan het zijpaneel van de dialoog (ligt over de inhoud) en de documentviewer (de inhoud van een detail): dit is de indeling zelf.",
  props: [
    ["label", "string", "Toegankelijke naam van de lijst, bijvoorbeeld 'Bankmutaties'; ook de tekst van de terugknop op een telefoon."],
    ["lijst", "ReactNode", "De lijst met kiesbare items; het gekozen item draagt aria-current=\"true\"."],
    ["detail", "ReactNode | null", "Het detail van het gekozen item; null als er niets is gekozen."],
    ["leegDetail", "ReactNode?", "Wat het detailvlak toont als er niets is gekozen (standaard: 'Kies een item in de lijst om de details te zien.')."],
    ["laden", "boolean?", "Het detail wordt geladen: aria-busy op het detailvlak en een skelet; de lijst blijft bedienbaar."],
    ["onTerug", "() => void?", "Smal kader (onder 600 px): terug van het detail naar de lijst; de focus gaat terug naar het gekozen item."],
    ["detailLabel", "string?", "Toegankelijke naam van het detailvlak (standaard 'Geselecteerd item')."],
  ],
  staten: [
    staat("Niets gekozen", app("nw-lijst-detail-s1", {}), "Breed kader: lijst ongeveer 40 procent, het detailvlak vraagt om een keuze. Smal kader: alleen de lijst. Kies een mutatie: de focus gaat naar de kop van het detail."),
    staat("Item gekozen", app("nw-lijst-detail-s2", { gekozen: "m1043" }), "Het gekozen item draagt `aria-current=\"true\"` (zoals MeldingenPagina) en een blauwe rand links; het detail volgt de termen van BankMutatieDetails. Boeken of koppelen doet een mens (I6)."),
    staat("Detail laden", app("nw-lijst-detail-s3", { gekozen: "m1042", laden: "1042" }), "Het detailvlak draagt `aria-busy` en toont een skelet met een statusregel; de lijst blijft bedienbaar."),
    staat("Telefoon: detail als eigen scherm", app("nw-lijst-detail-s4", { gekozen: "m1041", vol: false, klasse: "nw-lijst-detail-tel" }), "In een kader onder 600 px vervangt het detail de lijst. De terugknop zegt waarheen (*Bankmutaties*) en zet de focus terug op het gekozen item."),
    staat("Lijst leeg", leegApp, "Zonder items toont de indeling een kolom met de lege toestand en de eerste stap; er is geen detailvlak. In het product gaat de knop naar *Bank → Importeren* (BankMutatiesPagina); hier doet hij niets."),
  ],
  verbeterpunten: [
    "Een gedeelde indeling vervangt drie eigen rasters (md:grid-cols, lg:grid-cols-2 en het rechterpaneel van de schil) door een breekpunt op de breedte van het kader, zodat het detail ook naast een open zijpaneel klopt.",
    "Focusbeheer zit dan op een plek: bij kiezen naar de kop van het detail, bij terug naar het gekozen item; nu regelt elke pagina dat zelf of niet.",
    "Een vaste markering van het gekozen item (aria-current in plaats van aria-pressed of alleen een achtergrond) maakt de keuze voor schermlezers en toetsenbord overal gelijk.",
  ],
};

export const varianten = [
  variant(
    "Glijdende markering",
    app("im-x-lijst-detail-v1", { gekozen: "m1042", klasse: "im-x-lijst-detail-glij", markering: true }),
    "Een zachtblauwe markering glijdt in 450 ms naar het gekozen item en het detail schuift kort mee in. De markering volgt ook een herschikte lijst (ResizeObserver); op een telefoon is het een gewone keuze met terugknop.",
  ),
  variant(
    "Telefoon: schuivend scherm",
    telefoon(app("im-x-lijst-detail-v2", { vol: false, klasse: "im-x-lijst-detail-laag im-x-lijst-detail-schuif" })),
    "Het detail schuift van rechts over de lijst, die een stukje meeschuift en vervaagt; terug schuift het weer weg. De laag eronder is daarna onzichtbaar en niet bereikbaar met Tab.",
  ),
  variant(
    "Telefoon: opschuivend blad",
    telefoon(app("im-x-lijst-detail-v3", { gekozen: "m1043", vol: false, klasse: "im-x-lijst-detail-laag im-x-lijst-detail-blad" })),
    "Het detail komt als blad van onderen tot bijna boven in beeld; de lijst wijkt iets terug, schuift het gekozen item naar boven en blijft daarboven zichtbaar (maar `inert`), met de markering op dat item. Het greepje is decoratie: terug gaat met de knop.",
  ),
  variant(
    "Bladeren met pijltjes",
    app("im-x-lijst-detail-v4", { gekozen: "m1042", klasse: "im-x-lijst-detail-pijl", stappen: true, lkop: '<span class="im-x-lijst-detail-hint" aria-hidden="true"><kbd>↑</kbd><kbd>↓</kbd> bladeren</span>' }),
    "Met pijl omhoog en omlaag (en Home of End) blijft de focus in de lijst en volgt het detail; het detail komt in van de kant waarheen u bladert. Op een aanraakscherm doen de knoppen *Vorige* en *Volgende* hetzelfde.",
  ),
  variant(
    "Tabverbinding",
    app("im-x-lijst-detail-v5", { gekozen: "m1041", klasse: "im-x-lijst-detail-naad" }),
    "Het gekozen item loopt als tab door in het detailvlak, met afgeronde binnenhoeken; zo is zonder kleur te zien welk item het detail toont. Alleen in een breed kader; smal is het de gewone keuze.",
  ),
  variant(
    "Geschiedenisstapel",
    app("im-x-lijst-detail-v6", { gekozen: "m1043", klasse: "im-x-lijst-detail-stapelapp", boven: '<div class="im-x-lijst-detail-stapel" role="group" aria-label="Eerder bekeken" data-ld-stapel><button type="button" class="im-x-lijst-detail-rand" data-ld-kies="m1041" style="--d:1"><svg class="nw-lijst-detail-i" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M15 6l-6 6 6 6"/></svg><span>Eerder bekeken: Drukkerij Van Dalen</span></button></div>' }).replace('data-ld data-gekozen="m1043"', 'data-ld data-gekozen="m1043" data-historie="m1041"'),
    "De twee laatst bekeken mutaties liggen als kaartranden achter het detail; een tik op een rand haalt die mutatie terug. Handig bij vergelijken (bijvoorbeeld een mogelijke dubbele mutatie).",
  ),
  variant(
    "Opbouwend detail",
    app("im-x-lijst-detail-v7", { gekozen: "m1044", klasse: "im-x-lijst-detail-bouw", bouw: true }),
    "Bij kiezen telt het bedrag op in gehele centen, vult het verwerkingsspoor (ingelezen, beoordeeld, gekoppeld) zich en komen de gegevens na elkaar in. Het spoor is een voorstel; elke stap heeft ook tekst.",
  ),
  variant(
    "Voorstel naast de lijst",
    app("im-x-lijst-detail-v8", { gekozen: "m1041", klasse: "im-x-lijst-detail-voorstel-app", voorstel: true }),
    "Een item met een voorstel krijgt een vonkje in de lijst; in het detail glanst het voorstel een keer op. Het voorstel noemt geen bedrag en boekt niets: koppelen bevestigt een mens (I5, I6). *Negeren* laat de mutatie open.",
  ),
];
