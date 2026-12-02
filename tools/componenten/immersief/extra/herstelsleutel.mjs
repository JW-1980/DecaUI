// Herstelsleutel: acht varianten op de maat van HerstelsleutelBlok (VINGERAFDRUK-1j). Overtypen vanaf papier vraagt rust:
// geen beweging die tekens verschuift; alleen focus, een markering van de groep die moet worden overgetypt en toestandsranden.
// De sleutel is een verzonnen voorbeeld.
import { variant } from "../runtime.mjs";

const X = "im-x-herstelsleutel-";
const G = ["7K3M", "Q9XT", "2BR4", "HW8P", "C6ZD", "1NF5", "V0GE", "J7SA", "4TQ9"];

/** Negen groepen, drie per regel; de laatste is de controlegroep. `doel` markeert de groep die moet worden overgetypt. */
const blok = (extra = "", doel = -1) =>
  `<div class="${X}blok ${extra}" role="group" aria-label="Herstelsleutel, acht groepen en een controlegroep">${G.map(
    (g, i) =>
      `<p class="${X}g${i === 8 ? ` ${X}controle` : ""}${i === doel ? ` ${X}doel` : ""}"><span class="${X}nr">${i === 8 ? "controle" : `groep ${i + 1}`}</span><span class="${X}t">${g}</span></p>`,
  ).join("")}</div>`;

export const css = `
.${X}blok { width: 100%; max-width: 320px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px 8px; border: 1px solid var(--outline-variant); border-radius: 6px; background: var(--surface-lowest); padding: 14px 12px; }
.${X}g { margin: 0; text-align: center; border-radius: 4px; }
.${X}nr { display: block; font-size: .72rem; color: var(--on-surface-variant); margin-bottom: 2px; }
.${X}t { display: block; font-family: var(--mono); font-size: 1.1rem; font-weight: 600; letter-spacing: .06em; user-select: all; }
.${X}controle { border-left: 1px dashed var(--outline); }
.${X}controle .${X}t { color: var(--on-surface-variant); }
/* 1. Rustig met focusrand */
.${X}rust:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
/* 2. Doelgroep gemarkeerd */
.${X}doel { outline: 2px solid var(--secondary); outline-offset: 2px; }
/* 3. Groep onder de aanwijzer */
.${X}wijs .${X}g { transition: background-color .12s ease; }
.${X}wijs .${X}g:hover { background: color-mix(in srgb, var(--secondary) 18%, transparent); }
/* 4. Afwisselende regels */
.${X}zebra .${X}g:nth-child(6n+4), .${X}zebra .${X}g:nth-child(6n+5), .${X}zebra .${X}g:nth-child(6n+6) { background: var(--surface-low); }
/* 5. Kop met kopieerknop */
.${X}kop { display: flex; align-items: center; justify-content: space-between; gap: 8px; max-width: 320px; margin-bottom: 6px; }
.${X}kop .btn { min-height: 36px; padding: 0 10px; font-size: .8rem; }
.${X}label { margin: 0; font-size: .8rem; font-weight: 600; }
/* 6. Afdrukvorm */
.${X}papier { border-style: dashed; background: transparent; }
/* 7. Bewaard */
.${X}ok { border-color: var(--succes-rand); }
.${X}status { display: inline-flex; align-items: center; gap: 4px; margin-top: 8px; font-size: .78rem; font-weight: 600; color: var(--succes-tekst); }
/* 8. Rustig verschijnen, alleen dekking */
.im-actief .${X}in .${X}g { animation: ${X}in .4s ease both; }
.im-actief .${X}in .${X}g:nth-child(n+4) { animation-delay: .06s; }
.im-actief .${X}in .${X}g:nth-child(n+7) { animation-delay: .12s; }
@keyframes ${X}in { from { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .${X}wijs .${X}g { transition: none; } .im-actief .${X}in .${X}g { animation: none; } }
`;

export const varianten = [
  variant("Rustig met focusrand", blok(`${X}rust" tabindex="0`),
    "Het blok zelf zonder beweging; met het toetsenbord krijgt het een focusrand. De standaard: overtypen vraagt dat niets verschuift."),
  variant("Doelgroep gemarkeerd", blok("", 4),
    "De groep die de gebruiker van het papier moet overtypen krijgt een rand. Let op: het venster vraagt juist om van het blad over te typen, niet van het scherm."),
  variant("Groep onder de aanwijzer", blok(`${X}wijs`),
    "De groep onder de muis krijgt een lichte tint; zo houdt het oog de plek vast bij het overschrijven. Geen effect op aanraakschermen."),
  variant("Afwisselende regels", blok(`${X}zebra`),
    "Elke tweede regel van drie groepen op een lichte ondergrond; regels blijven ook bij kleine tekst gescheiden."),
  variant("Met kopieerknop", `<div><div class="${X}kop"><span class="${X}label">Herstelsleutel</span><button type="button" class="btn btn-secondary">Kopiëren</button></div>${blok()}</div>`,
    "Een kopieerknop in de kop, voor wie de sleutel in een wachtwoordkluis bewaart. Het herstelblad op papier blijft de aanbevolen plek."),
  variant("Afdrukvorm", blok(`${X}papier`),
    "Gestippelde rand en geen vlak: zo ziet het blok eruit op papier, zonder tonerzware achtergrond."),
  variant("Bewaard", `<div>${blok(`${X}ok`)}<span class="${X}status"><span aria-hidden="true">✓</span>Blad bewaard en bevestigd</span></div>`,
    "Na de bevestiging een groene rand en een regel; de tekst draagt de betekenis, de kleur is extra."),
  variant("Rustig verschijnen", blok(`${X}in`),
    "De regels verschijnen kort na elkaar door alleen de dekking te veranderen; de tekens bewegen niet. Uit bij minder beweging."),
];
