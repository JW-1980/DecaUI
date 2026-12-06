// Kleurveld: acht varianten op de maat van Kleurveld (ronde 4): een kleurcode als tekst met de kleurkiezer van het
// systeem ervoor. Kleur kiezen is precisiewerk: geen beweging die de kleur doet lijken te veranderen. Alle kleuren
// zijn voorbeelden; het onderdeel rekent geen contrast uit. Klassen: .im-x-kleurveld-
import { variant } from "../runtime.mjs";

const X = "im-x-kleurveld-";

export const css = `
.${X}w { width: 100%; max-width: 300px; display: flex; flex-direction: column; gap: 4px; }
.${X}w label.${X}l { font-size: .875rem; font-weight: 600; }
.${X}r { display: flex; align-items: center; gap: 8px; }
.${X}r input[type="color"] { width: 44px; height: 44px; padding: 2px; border: 1px solid var(--outline-variant); border-radius: 8px; background: transparent; cursor: pointer; }
.${X}r input[type="color"]:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${X}r input.input { flex: 1; min-width: 0; font-family: monospace; }
.${X}hint { margin: 0; font-size: .78rem; color: var(--on-surface-variant); }
.${X}fout { margin: 0; font-size: .78rem; color: var(--error); }
/* 2. Staal naast de code */
.${X}staal { width: 28px; height: 28px; border-radius: 6px; border: 1px solid var(--outline-variant); background: var(--k); flex: none; }
/* 3. Voorbeeld op de kleur */
.${X}proef { display: inline-grid; place-items: center; min-width: 64px; height: 36px; padding: 0 10px; border-radius: 6px; background: var(--k); color: #fff; font-size: .8rem; font-weight: 600; flex: none; }
/* 4. Palet met vaste keuzes */
.${X}palet { display: flex; flex-wrap: wrap; gap: 6px; margin: 4px 0 0; padding: 0; list-style: none; }
.${X}palet button { width: 36px; height: 36px; border: 2px solid transparent; border-radius: 50%; background: var(--k); cursor: pointer; position: relative; }
.${X}palet button::after { content: ""; position: absolute; inset: -4px; }
.${X}palet button[aria-pressed="true"] { border-color: var(--on-surface); box-shadow: 0 0 0 2px var(--surface-lowest) inset; }
.${X}palet button:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
/* 6. Fout van buiten bij tekst */
.${X}fout-rand input.input { border-color: var(--error); }
/* 7. Aanwijzen op de kiezer */
.${X}wijs input[type="color"] { transition: box-shadow .15s ease; }
.${X}wijs input[type="color"]:hover { box-shadow: 0 0 0 3px color-mix(in srgb, var(--secondary) 25%, transparent); }
@media (prefers-reduced-motion: reduce) { .${X}wijs input[type="color"] { transition: none; } }
`;

let teller = 0;
const rij = (label, hex, { staal = false, proef = false, uit = false, ongeldig = false, extra = "", tekst = hex, plek = "" } = {}, id = `${X}c-${++teller}`) =>
  `<div class="${X}w" style="--k:${hex}"><label class="${X}l" for="${id}">${label}</label><div class="${X}r"><input type="color" value="${hex}" aria-label="${label}: kleur kiezen"${uit ? " disabled" : ""}>${staal ? `<span class="${X}staal" aria-hidden="true"></span>` : ""}<input class="input" id="${id}" value="${tekst}"${plek ? ` placeholder="${plek}"` : ""} maxlength="7"${uit ? " disabled" : ""}${ongeldig ? ' aria-invalid="true"' : ""}>${proef ? `<span class="${X}proef" aria-hidden="true">Aa</span>` : ""}</div>${extra}</div>`;

export const varianten = [
  variant("Rustig kiezer en code", rij("Accentkleur", "#1a6b3c"),
    "De kiezer van het systeem met de code ernaast; beide bedienen dezelfde waarde. De standaard: geen beweging bij het kiezen van een kleur."),
  variant("Met staal", rij("Accentkleur", "#1a6b3c", { staal: true }),
    "Een klein vierkant staal naast de code laat de gekozen kleur ook zien als de kiezer van het systeem klein is. Voor een smal formulier."),
  variant("Met tekstvoorbeeld", rij("Accentkleur", "#1a6b3c", { proef: true }),
    "Een voorbeeld met witte tekst op de gekozen kleur; het toont het resultaat, het onderdeel rekent geen contrast uit."),
  variant("Met vaste keuzes", rij("Accentkleur", "#1a6b3c", { extra: `<ul class="${X}palet" aria-label="Voorgestelde kleuren">${["#1a6b3c", "#1e40af", "#7c3aed", "#b45309", "#b91c1c"].map((c, i) => `<li><button type="button" style="--k:${c}" aria-pressed="${i === 0}" aria-label="${c}"></button></li>`).join("")}</ul>` }),
    "Vijf voorgestelde kleuren onder het veld; de gekozen krijgt een rand en is niet alleen aan kleur te herkennen. Voor een huisstijlkleur met een beperkte keuze."),
  variant("Leeg met hint", rij("Accentkleur", "#000000", { tekst: "", plek: "#rrggbb", extra: `<p class="${X}hint">Kies de kleur van knoppen en koppen.</p>` }),
    "Leeg veld met het formaat als plaatshouder en een hint eronder; leeg geeft bij een verplicht veld de melding Kies een kleur."),
  variant("Ongeldige code", rij("Accentkleur", "#000000", { ongeldig: true, tekst: "#12zz", extra: `<p class="${X}fout" role="alert">Gebruik een kleurcode als #1a6b3c (een # en zes tekens 0–9 of a–f).</p>` }),
    "De foutmelding staat onder het veld in woorden en de rand wordt rood; de kleur is niet het enige signaal."),
  variant("Aanwijzen op de kiezer", `<div class="${X}wijs">${rij("Accentkleur", "#1e40af")}</div>`,
    "Een zachte ring om de kiezer bij aanwijzen, zodat duidelijk is dat het vak klikbaar is. Geen effect op aanraakschermen."),
  variant("Uitgeschakeld", rij("Accentkleur", "#1a6b3c", { uit: true }),
    "Beide onderdelen zijn uitgeschakeld; de waarde blijft leesbaar. Voor een kleur die een beheerder heeft vastgezet."),
];
