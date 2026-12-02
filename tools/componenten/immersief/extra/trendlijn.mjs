// Trendlijn: acht varianten op de maat van Trendlijn (packages/ui): één cijfer over de tijd, zonder assen, met de
// waarden in een tabel voor schermlezers. Een trendlijn is rustig: beweging hoogstens eenmaal bij het eerste tonen,
// een zachte puls op het eindpunt, of een aanwijzer die de waarde van een punt toont. Alle waarden zijn verzonnen.
// Klassen: .im-x-trendlijn-
import { variant } from "../runtime.mjs";

const X = "im-x-trendlijn-";
const zacht = "cubic-bezier(.2,.8,.2,1)";

// Tweede dimensie: één reeks van zes maanden (bedragen in gehele euro's, alleen voor de tabel en de aanwijzer).
const MND = ["jan", "feb", "mrt", "apr", "mei", "jun"];
const TEKST = ["€ 12.400", "€ 13.150", "€ 11.900", "€ 14.800", "€ 14.250", "€ 16.300"];
// Y-posities (0 boven, 100 onder) bij een viewBox van 800 x 100, X-posities gelijkmatig tussen 10 en 790.
const PX = [10, 166, 322, 478, 634, 790];
const PY = [66, 54, 74, 34, 40, 18];
const LIJN = "M10 66 C88 62 100 54 166 54 S250 78 322 74 S410 36 478 34 S560 44 634 40 S720 20 790 18";
const VLAK = `${LIJN} L790 100 L10 100 Z`;
const VLAK_LIJN = "M10 50 L790 50";
const DAAL = "M10 16 C88 20 100 30 166 34 S250 52 322 56 S410 70 478 74 S560 66 634 78 S720 84 790 86";

const verloop = (id, extra = "") =>
  `<defs><linearGradient id="${X}${id}-l" gradientUnits="userSpaceOnUse" x1="10" x2="790" y1="0" y2="0"><stop offset="0" stop-color="var(--primary)"/><stop offset=".6" stop-color="var(--secondary)"/><stop offset="1" stop-color="var(--primary-container)"/></linearGradient><linearGradient id="${X}${id}-v" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="100"><stop offset="0" stop-color="var(--primary-container)" stop-opacity=".28"/><stop offset="1" stop-color="var(--primary-container)" stop-opacity="0"/></linearGradient></defs>${extra}`;
const tekening = (id, { pad = LIJN, vlak = true, lijnKlasse = "", vlakKlasse = "", eind = true } = {}) =>
  `<svg viewBox="0 0 800 100" preserveAspectRatio="none" aria-hidden="true">${verloop(id)}${vlak ? `<path class="${vlakKlasse}" d="${pad} L790 100 L10 100 Z" fill="url(#${X}${id}-v)"/>` : ""}<path class="${lijnKlasse}" d="${pad}" fill="none" stroke="url(#${X}${id}-l)" stroke-width="2.5" stroke-linecap="round" vector-effect="non-scaling-stroke" pathLength="1"/></svg>${eind ? `<span class="${X}eind" aria-hidden="true"></span>` : ""}`;
const labels = `<div class="${X}labels" aria-hidden="true">${MND.map((m, i) => `<span${i === MND.length - 1 ? ` class="${X}laatste"` : ""}>${m}</span>`).join("")}</div>`;
const tabel = (titel, klasse = "sr-only") =>
  `<table class="${klasse}"><caption>${titel}</caption><thead><tr><th scope="col">Periode</th><th scope="col">Waarde</th></tr></thead><tbody>${MND.map((m, i) => `<tr><th scope="row">${m}</th><td>${TEKST[i]}</td></tr>`).join("")}</tbody></table>`;
const kader = (inhoud, klasse = "", titel = "Omzet per maand 2026 (fictief)") =>
  `<figure class="${X}kader ${klasse}" aria-label="${titel}"><div class="${X}vlak">${inhoud}</div>${labels}${tabel(titel)}</figure>`;

export const css = `
.${X}kader { position: relative; width: 100%; max-width: 330px; min-width: 0; margin: 0; padding: 10px 12px 8px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); }
.${X}vlak { position: relative; height: 110px; }
.${X}vlak > svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.${X}eind { position: absolute; left: calc(98.75% - 6px); top: calc(18% - 6px); width: 12px; height: 12px; border-radius: 50%; background: var(--surface-lowest); box-shadow: 0 0 0 3px color-mix(in srgb, var(--primary-container) 40%, transparent), 0 0 12px 3px color-mix(in srgb, var(--primary-container) 55%, transparent); }
.${X}labels { display: flex; justify-content: space-between; margin-top: 4px; font-size: .78rem; color: var(--on-surface-variant); }
.${X}laatste { font-weight: 600; color: var(--on-surface); }
/* 1. Rustig */
.${X}rust:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
/* 2. Lijn die zichzelf tekent (eenmaal) */
.im-actief .${X}teken .${X}l { stroke-dasharray: 1; stroke-dashoffset: 1; animation: ${X}teken 1.1s ${zacht} .1s forwards; }
.im-actief .${X}teken .${X}eind { opacity: 0; animation: ${X}fade .4s ease 1.1s forwards; }
@keyframes ${X}teken { to { stroke-dashoffset: 0; } }
@keyframes ${X}fade { to { opacity: 1; } }
/* 3. Vlak dat opkomt */
.im-actief .${X}vlakin .${X}v { animation: ${X}fade-in .9s ease both; }
@keyframes ${X}fade-in { from { opacity: 0; } }
/* 4. Eindpunt met puls (twee keer, dan stil) */
.im-actief .${X}puls .${X}eind { animation: ${X}puls 1.4s ease-out 2; }
@keyframes ${X}puls { 0% { box-shadow: 0 0 0 3px color-mix(in srgb, var(--primary-container) 40%, transparent), 0 0 12px 3px color-mix(in srgb, var(--primary-container) 55%, transparent); } 70% { box-shadow: 0 0 0 12px color-mix(in srgb, var(--primary-container) 0%, transparent), 0 0 12px 3px color-mix(in srgb, var(--primary-container) 55%, transparent); } 100% { box-shadow: 0 0 0 3px color-mix(in srgb, var(--primary-container) 40%, transparent), 0 0 12px 3px color-mix(in srgb, var(--primary-container) 55%, transparent); } }
/* 5. Waarde bij aanwijzen of focus */
.${X}wijs .${X}punten { position: absolute; inset: 0; display: grid; grid-template-columns: repeat(6, 1fr); }
.${X}wijs .${X}punt { position: relative; display: block; border-radius: 6px; }
.${X}wijs .${X}punt:focus-visible { outline: 2px solid var(--secondary); outline-offset: -2px; }
.${X}wijs .${X}punt::before { content: ""; position: absolute; left: 50%; top: calc(var(--y) * 1%); width: 10px; height: 10px; margin: -5px 0 0 -5px; border-radius: 50%; background: var(--surface-lowest); box-shadow: 0 0 0 2px var(--secondary); opacity: 0; transition: opacity .15s ease; }
.${X}wijs .${X}punt::after { content: attr(data-tekst); position: absolute; left: 50%; top: calc(var(--y) * 1% - 30px); transform: translateX(-50%); padding: 2px 8px; border-radius: 6px; background: var(--on-surface); color: var(--surface-lowest); font-size: .75rem; white-space: nowrap; opacity: 0; pointer-events: none; transition: opacity .15s ease; }
.${X}wijs .${X}punt:hover::before, .${X}wijs .${X}punt:focus-visible::before, .${X}wijs .${X}punt:hover::after, .${X}wijs .${X}punt:focus-visible::after { opacity: 1; }
/* 6. Vlakke reeks */
.${X}vlakke .${X}eind { top: calc(50% - 6px); }
/* 7. Met zichtbare tabel */
.${X}tab summary { min-height: 36px; display: inline-flex; align-items: center; margin-top: 6px; font-size: .82rem; color: var(--secondary); cursor: pointer; }
.${X}tab summary:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; border-radius: 4px; }
.${X}tab table { width: 100%; margin-top: 6px; border-collapse: collapse; font-size: .8rem; font-variant-numeric: tabular-nums; }
.${X}tab caption { text-align: left; font-weight: 600; padding-bottom: 4px; }
.${X}tab th, .${X}tab td { padding: 3px 4px; border-top: 1px solid var(--outline-variant); text-align: left; }
.${X}tab td { text-align: right; }
/* 8. Dalend verloop */
.${X}daal .${X}l { stroke: var(--error); }
.${X}daal .${X}eind { top: calc(86% - 6px); box-shadow: 0 0 0 3px color-mix(in srgb, var(--error) 30%, transparent); }
.${X}notitie { margin: 6px 0 0; font-size: .78rem; color: var(--on-surface-variant); }
@media (prefers-reduced-motion: reduce) { .im-actief .${X}teken .${X}l, .im-actief .${X}teken .${X}eind, .im-actief .${X}vlakin .${X}v, .im-actief .${X}puls .${X}eind { animation: none; stroke-dashoffset: 0; opacity: 1; } .${X}wijs .${X}punt::before, .${X}wijs .${X}punt::after { transition: none; } }
`;

// Het pad en het vlak krijgen klassen waarop de varianten mikken (l = lijn, v = vlak).
const basis = (id, o = {}) => tekening(id, { lijnKlasse: `${X}l`, vlakKlasse: `${X}v`, ...o });

export const varianten = [
  variant("Rustig met focusrand", kader(basis("a"), `${X}rust" tabindex="0`),
    "De trendlijn zelf, zonder beweging; met het toetsenbord krijgt het kader een focusrand. De standaard: het verloop is de boodschap, niet de beweging."),
  variant("Lijn die zichzelf tekent", kader(basis("b"), `${X}teken`),
    "De lijn tekent zich eenmaal van links naar rechts en het eindpunt verschijnt als laatste. Voor het eerste tonen van een kerncijfer met verloop."),
  variant("Vlak dat opkomt", kader(basis("c"), `${X}vlakin`),
    "Het vlak onder de lijn komt rustig op (alleen dekking). Zet de nadruk op de omvang in plaats van op de richting."),
  variant("Eindpunt met zachte puls", kader(basis("d"), `${X}puls`),
    "Het eindpunt pulseert twee keer en blijft dan stil: het huidige cijfer trekt even de aandacht. Niet op elk scherm gebruiken."),
  variant("Waarde bij aanwijzen", kader(
    `${basis("e")}<span class="${X}punten">${MND.map((m, i) => `<span class="${X}punt" tabindex="0" style="--y:${PY[i]}" data-tekst="${m}: ${TEKST[i]}"></span>`).join("")}</span>`,
    `${X}wijs`),
    "Een punt toont zijn waarde bij muis of focus; de lijn zelf blijft stil. De tabel voor schermlezers blijft de bron voor wie de punten niet kan aanwijzen."),
  variant("Vlakke reeks", kader(tekening("f", { pad: VLAK_LIJN, vlak: false, lijnKlasse: `${X}l` }), `${X}vlakke`, "Gelijke omzet per maand (fictief)"),
    "Een gelijk resultaat geeft een rechte lijn in het midden: geen verloop suggereren dat er niet is."),
  variant("Met uitklapbare tabel", `<div class="${X}tab"><figure class="${X}kader" aria-label="Omzet per maand 2026 (fictief)"><div class="${X}vlak">${basis("g")}</div>${labels}</figure><details><summary>Waarden tonen</summary>${tabel("Omzet per maand 2026 (fictief)", "")}</details></div>`,
    "De waarden staan ook voor ziende gebruikers achter één klik, in dezelfde tabel die een schermlezer krijgt. Voor wie de exacte bedragen wil zien."),
  variant("Dalend verloop", kader(basis("h", { pad: DAAL, vlakKlasse: `${X}v` }), `${X}daal`, "Resultaat per maand 2026 (fictief)").replace("</figure>", `<p class="${X}notitie">Dalend: de lijn kleurt mee, de richting staat ook in de tabel.</p></figure>`),
    "Een dalende reeks krijgt de foutkleur op de lijn. Kleur is niet het enige signaal: de waarden en de richting staan ook in de tabel voor schermlezers."),
];
