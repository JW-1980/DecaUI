// Codeblok: acht varianten op de maat van Codeblok (packages/ui/src/componenten/Codeblok.tsx). Een code die de gebruiker
// moet bewaren of overtikken vraagt rust: er beweegt niets in de code zelf; alleen de knop en de uitkomst van het
// kopiëren (vinkje) tonen een korte toestandswisseling. Alle codes zijn verzonnen voorbeelden. Klassen: .im-x-codeblok-
import { variant } from "../runtime.mjs";

const X = "im-x-codeblok-";
const ic = (pad) => `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${pad}</svg>`;
const kopie = ic('<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>');
const vink = ic('<path d="M20 6 9 17l-5-5"/>');
const kruis = ic('<path d="M18 6 6 18M6 6l12 12"/>');

const blok = (code, { label = "Herstelcode", extra = "", cls = "", stand = "rust", compact = false, uit = false, groepen = false } = {}) => {
  const icoon = stand === "gelukt" ? vink : stand === "fout" ? kruis : kopie;
  const tekst = stand === "gelukt" ? "Gekopieerd" : stand === "fout" ? "Kopiëren mislukt" : "Kopiëren";
  const naam = stand === "rust" ? `${label} kopiëren` : `${label}: ${tekst}`;
  const status = stand === "rust" ? "" : `${label}: ${tekst}`;
  const inhoud = groepen ? code.split("-").map((g) => `<span class="${X}g">${g}</span>`).join("-") : code;
  const knop = compact
    ? `<button type="button" class="${X}k ${X}icoon${stand === "fout" ? ` ${X}mis` : ""}" aria-label="${naam}"${uit ? " disabled" : ""}>${icoon}</button>`
    : `<button type="button" class="btn btn-secondary ${X}k ${X}tekst${stand === "gelukt" ? ` ${X}ok` : ""}${stand === "fout" ? ` ${X}mis` : ""}" aria-label="${naam}"${uit ? " disabled" : ""}>${icoon}<span>${tekst}</span></button>`;
  return `<div class="${X}blok ${cls}" role="group" aria-label="${label}"${extra}><code class="${X}code" translate="no">${inhoud}</code>${knop}<span class="${X}sr" role="status">${status}</span></div>`;
};

export const css = `
.${X}blok { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; width: 100%; max-width: 32rem; padding: 8px 12px; border: 1px solid var(--outline-variant); border-radius: 6px; background: var(--surface-low); box-sizing: border-box; }
.${X}code { flex: 1 1 10rem; min-width: 0; font-family: var(--mono); font-size: .95rem; font-variant-numeric: tabular-nums; color: var(--on-surface); overflow-wrap: break-word; user-select: all; }
.${X}k { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 44px; }
.${X}icoon { width: 44px; border: 0; border-radius: 6px; background: transparent; color: var(--primary); cursor: pointer; }
.${X}icoon:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${X}sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
/* 1. Rustig met focusrand: de standaard */
.${X}rust:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
/* 2. Groep onder de aanwijzer */
.${X}wijs .${X}g { border-radius: 3px; padding: 0 2px; transition: background-color .12s ease; }
.${X}wijs .${X}g:hover { background: color-mix(in srgb, var(--secondary) 18%, transparent); }
/* 3. Gekopieerd met vinkje */
.${X}ok { border-color: var(--succes-rand); color: var(--succes-tekst); }
.im-actief .${X}ok svg { animation: ${X}in .25s ease both; }
@keyframes ${X}in { from { opacity: 0; transform: scale(.7); } }
/* 4. Kopiëren mislukt: alleen kleur, kruis en tekst, geen schudden */
.${X}mis { color: var(--kritiek-tekst); border-color: var(--kritiek-rand); }
.${X}icoon.${X}mis { border: 0; }
/* 5. Compact in een lijst */
.${X}lijst { display: grid; gap: 8px; width: 100%; max-width: 32rem; margin: 0; padding: 0; list-style: none; }
.${X}lijst .${X}blok { flex-wrap: nowrap; padding: 2px 4px 2px 12px; }
/* 6. Groot en overtikbaar */
.${X}groot .${X}code { font-size: 1.25rem; letter-spacing: .12em; }
/* 7. Aanwijzen op de knop */
.${X}hover .${X}k { transition: background-color .12s ease; }
.${X}hover .${X}k:hover:not(:disabled) { background: color-mix(in srgb, var(--primary) 10%, transparent); }
/* 8. Lege code */
.${X}leeg .${X}code { color: var(--on-surface-variant); }
.${X}k:disabled { opacity: .5; cursor: not-allowed; }
@media (prefers-reduced-motion: reduce) { .${X}wijs .${X}g, .${X}hover .${X}k { transition: none; } .im-actief .${X}ok svg { animation: none; } }
`;

const CODE = "ABCD-EFGH-JKLM-NPQR";

export const varianten = [
  variant("Rustig met focusrand", blok(CODE, { cls: `${X}rust`, extra: ' tabindex="0"' }),
    "Het blok zonder beweging; met het toetsenbord krijgt het een focusrand. De standaard: een code die overgetikt wordt, mag niet verschuiven."),
  variant("Groep onder de aanwijzer", blok(CODE, { cls: `${X}wijs`, groepen: true }),
    "De groep onder de muis krijgt een lichte tint, zodat het oog de plek vasthoudt bij het overtikken. Geen effect op aanraakschermen; de kopie is altijd de hele code."),
  variant("Gekopieerd met vinkje", blok(CODE, { stand: "gelukt" }),
    "Na een geslaagde kopie tekent een vinkje zich kort in de knop met de tekst Gekopieerd; na twee seconden terug naar rust. Alleen bij een echt geslaagde kopie."),
  variant("Kopiëren mislukt", blok(CODE, { stand: "fout" }),
    "Als het klembord weigert staat er Kopiëren mislukt met een kruisje in een kritieke kleur; geen schudden. De code blijft te selecteren."),
  variant("Compact in een lijst", `<ul class="${X}lijst"><li>${blok("7KQM-3XAT", { label: "Herstelcode 1", compact: true })}</li><li>${blok("RDH2-WZ6B", { label: "Herstelcode 2", compact: true })}</li></ul>`,
    "Een vierkante pictogramknop van 44 px per code, met een eigen toegankelijke naam per code. Voor een lijst met herstelcodes."),
  variant("Groot en overtikbaar", blok("PQRS-4TVW", { label: "Nieuwe herstelcode", cls: `${X}groot` }),
    "Grotere letters met ruimere letterafstand voor de code die één keer getoond wordt en overgetikt of bewaard moet worden."),
  variant("Aanwijzen op de knop", blok(CODE, { cls: `${X}hover` }),
    "De kopieerknop krijgt bij aanwijzen een lichte tint; verder blijft alles stil. Een korte indruk van hoogstens 120 ms."),
  variant("Lege code uitgeschakeld", blok("", { cls: `${X}leeg`, uit: true }),
    "Zonder code is de knop uitgeschakeld en gedempt; er wordt niets gekopieerd en niets aangevuld."),
];
