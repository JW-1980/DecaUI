// Vingerafdruk: acht varianten op de maat van VingerafdrukBlok (VINGERAFDRUK-1). Vergelijken vraagt rust: geen beweging
// die de tekens verschuift; alleen focus, een markering van de groep onder de aanwijzer en toestandsranden.
// Alle codes zijn verzonnen voorbeelden.
import { variant } from "../runtime.mjs";

const X = "im-x-vingerafdruk-";
const A = ["3f9a", "71c2", "08de", "b4e5", "9a10", "c7f3", "552b", "e81d", "a0c4", "6e9f", "13b7", "d2a8", "f05e", "7c91", "4b36", "e2d0"];
const B = ["c81e", "4d07", "92fa", "3b6c", "e5a1", "0f48", "d7b2", "693e", "15ac", "f2d9", "8e30", "b74f", "06c5", "a9e2", "3d18", "7f61"];

/** Vier regels van vier groepen; elke groep een eigen <span> zodat varianten per groep kunnen markeren. */
const regels = (g, klasse = "") =>
  [0, 4, 8, 12].map((i) => `<p class="${X}r">${g.slice(i, i + 4).map((x) => `<span class="${X}g${klasse}">${x}</span>`).join(" ")}</p>`).join("");
const blok = (label, g, extra = "", klasse = "") => `<div class="${X}blok ${extra}" role="group" aria-label="${label}">${regels(g, klasse)}</div>`;

export const css = `
.${X}blok { width: 100%; max-width: 300px; border: 1px solid var(--outline-variant); border-radius: 6px; background: var(--surface-lowest); padding: 10px 12px; font-family: var(--mono); font-variant-numeric: tabular-nums; font-size: .9rem; }
.${X}r { margin: 0; white-space: nowrap; user-select: all; }
.${X}g { border-radius: 3px; padding: 0 1px; }
.${X}label { margin: 0 0 6px; font-size: .8rem; font-weight: 600; }
/* 1. Rustig met focusrand */
.${X}rust:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
/* 2. Regelnummers */
.${X}nr { counter-reset: r; }
.${X}nr .${X}r::before { counter-increment: r; content: counter(r); display: inline-block; width: 1.4em; color: var(--on-surface-variant); font-size: .75em; }
/* 3. Groep onder de aanwijzer */
.${X}wijs .${X}g { transition: background-color .12s ease; }
.${X}wijs .${X}g:hover { background: color-mix(in srgb, var(--secondary) 18%, transparent); }
/* 4. Afwisselende groepen */
.${X}zebra .${X}g:nth-child(even) { background: var(--surface-low); }
/* 5. Kop met kopieerknop */
.${X}kop { display: flex; align-items: center; justify-content: space-between; gap: 8px; max-width: 300px; margin-bottom: 6px; }
.${X}kop .btn { min-height: 36px; padding: 0 10px; font-size: .8rem; }
/* 6. Naast elkaar */
.${X}twee { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; width: 100%; }
.${X}twee .${X}blok { font-size: .8rem; padding: 8px; }
/* 7. Bevestigd */
.${X}ok { border-color: var(--succes-rand); }
.${X}status { display: inline-flex; align-items: center; gap: 4px; margin-top: 8px; font-size: .78rem; font-weight: 600; color: var(--succes-tekst); }
/* 8. Verschilt */
.${X}mis { border-color: var(--kritiek-rand); }
.${X}status.${X}fout { color: var(--kritiek-tekst); }
/* Rustig verschijnen, alleen dekking */
.im-actief .${X}in .${X}r { animation: ${X}in .4s ease both; }
.im-actief .${X}in .${X}r:nth-child(2) { animation-delay: .06s; }
.im-actief .${X}in .${X}r:nth-child(3) { animation-delay: .12s; }
.im-actief .${X}in .${X}r:nth-child(4) { animation-delay: .18s; }
@keyframes ${X}in { from { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .${X}wijs .${X}g { transition: none; } .im-actief .${X}in .${X}r { animation: none; } }
`;

export const varianten = [
  variant("Rustig met focusrand", blok("Code van deze computer", A, `${X}rust" tabindex="0`),
    "Het blok zelf zonder beweging; met het toetsenbord krijgt het een focusrand. De standaard: vergelijken vraagt dat niets verschuift."),
  variant("Regelnummers", blok("Code van deze computer", A, `${X}nr`),
    "Een klein nummer voor elke regel, zodat twee mensen aan de telefoon of aan één bureau kunnen zeggen welke regel zij lezen."),
  variant("Groep onder de aanwijzer", blok("Code van deze computer", A, `${X}wijs`),
    "De groep onder de muis krijgt een lichte tint; zo houdt het oog de plek vast. Geen effect op aanraakschermen."),
  variant("Afwisselende groepen", blok("Code van deze computer", A, `${X}zebra`),
    "Elke tweede groep op een lichte ondergrond; groepen blijven ook bij kleine tekst gescheiden."),
  variant("Met kopieerknop", `<div><div class="${X}kop"><span class="${X}label" style="margin:0">Code van deze computer</span><button type="button" class="btn btn-secondary">Kopieer</button></div>${blok("Code van deze computer", A)}</div>`,
    "Een kopieerknop in de kop, voor een beheerder die de code in een eigen register bewaart. Vergelijken gebeurt nog steeds op de twee schermen."),
  variant("Twee codes naast elkaar", `<div class="${X}twee"><div><p class="${X}label">Deze computer</p>${blok("Code van deze computer", A)}</div><div><p class="${X}label">Werkomgeving</p>${blok("Code van de werkomgeving", B)}</div></div>`,
    "Op een breed scherm de twee codes van VINGERAFDRUK-1b naast elkaar; onder 320 px onder elkaar."),
  variant("Bevestigd", `<div>${blok("Bevestigde code", A, `${X}ok`)}<span class="${X}status"><span aria-hidden="true">✓</span>Bevestigd op 30-11-2026</span></div>`,
    "Na bevestigen een groene rand en een regel met datum; de tekst draagt de betekenis, de kleur is extra."),
  variant("Rustig verschijnen", `<div>${blok("Code van deze computer", A, `${X}in`)}<span class="${X}status ${X}fout" style="display:none"></span></div>`,
    "De regels verschijnen kort na elkaar door alleen de dekking te veranderen; de tekens bewegen niet. Uit bij minder beweging."),
];
