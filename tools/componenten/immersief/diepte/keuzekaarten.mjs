// Keuzekaarten met diepte: twee varianten op de radiokaarten (.choices, .choice) met dezelfde maat en inhoud.
import { diepte } from "../runtime.mjs";

const p = "im-d-keuzekaarten-";
const zacht = "cubic-bezier(.2,.8,.2,1)";

export const css = `
.${p}pod { width: 100%; max-width: 480px; min-width: 0; padding: 10px 8px 24px; }
.${p}set { border: 0; margin: 0; padding: 0; min-width: 0; }
.${p}set legend { font-weight: 700; margin-bottom: 10px; padding: 0; }
.${p}kaart { position: relative; display: block; min-width: 0; padding: 12px 12px 12px 40px; border: 2px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); cursor: pointer; isolation: isolate; overflow-wrap: normal; hyphens: manual;
  transition: transform .35s ${zacht}; }
.${p}kaart input { position: absolute; left: 12px; top: 14px; width: 18px; height: 18px; margin: 0; accent-color: var(--primary); }
.${p}kaart strong { display: block; font-size: .9rem; }
.${p}kaart p { margin: 2px 0 0; font-size: .8rem; color: var(--on-surface-variant); }
.${p}kaart::after { content: ""; position: absolute; inset: -2px; z-index: -1; border-radius: inherit; pointer-events: none; opacity: 0; transition: opacity .35s ${zacht};
  box-shadow: 0 4px 8px rgba(15,42,92,.12), 0 12px 28px rgba(15,42,92,.16); }
.${p}kaart:has(input:focus-visible) { outline: 3px solid var(--secondary); outline-offset: 3px; }
.${p}tekst { visibility: hidden; margin-top: 8px; font-size: .78rem; font-weight: 700; color: var(--primary); }
.${p}kaart:has(input:checked) .${p}tekst { visibility: visible; }

/* 1. Gekozen kaart komt naar voren, de andere zakken terug */
.${p}rooster { display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; }
.${p}terug { border-color: var(--outline-variant); background: var(--surface-low); transform: translateY(2px) scale(.975); }
.${p}rooster:has(input:checked) .${p}terug:not(:has(input:checked)) { background: var(--surface-low); }
.${p}rooster:not(:has(input:checked)) .${p}terug { transform: none; background: var(--surface-lowest); box-shadow: 0 1px 2px rgba(15,42,92,.12), 0 1px 3px rgba(15,42,92,.10); }
.${p}terug:has(input:checked) { transform: translateY(-4px) scale(1.02); border-color: var(--primary); background: var(--surface-lowest);
  box-shadow: 0 2px 4px rgba(15,42,92,.12), 0 4px 12px rgba(15,42,92,.14); }
.${p}terug:has(input:checked)::after { opacity: 1; }
.${p}terug:not(:has(input:checked)):hover { transform: translateY(0) scale(.99); }
.${p}terug:active { transform: translateY(1px) scale(.99); }

/* 2. Verzonken bak: de gekozen kaart komt uit de bak omhoog */
.${p}bak { display: grid; gap: 6px; padding: 8px; border-radius: 12px; background: var(--surface-low); border: 1px solid var(--outline-variant);
  box-shadow: inset 0 2px 4px rgba(15,42,92,.12), inset 0 1px 1px rgba(15,42,92,.10); }
.${p}vlak { border-color: transparent; background: transparent; }
.${p}vlak:hover { background: var(--surface-lowest); border-color: var(--outline-variant); }
.${p}vlak:has(input:checked) { transform: translateY(-3px) scale(1.015); border-color: var(--primary); background: var(--surface-lowest);
  box-shadow: 0 2px 4px rgba(15,42,92,.12), 0 4px 12px rgba(15,42,92,.14); }
.${p}vlak:has(input:checked)::after { opacity: 1; }
.${p}vlak:active { transform: translateY(1px); }
.${p}pill { display: inline-block; margin-left: 6px; padding: 1px 7px; border-radius: 4px; background: var(--surface-container); font-size: .72rem; font-weight: 700; color: var(--on-surface); vertical-align: 1px; }
:root[data-theme="dark"] .${p}terug:has(input:checked), :root[data-theme="dark"] .${p}vlak:has(input:checked) { border-color: var(--secondary); background: var(--surface-container); }
:root[data-theme="dark"] .${p}terug, :root[data-theme="dark"] .${p}bak { background: var(--surface-lowest); }
:root[data-theme="dark"] .${p}rooster:has(input:checked) .${p}terug:not(:has(input:checked)) { background: var(--surface-lowest); }
:root[data-theme="dark"] .${p}vlak:hover { background: var(--surface-low); }
:root[data-theme="dark"] .${p}vlak:has(input:checked):hover { background: var(--surface-container); }
:root[data-theme="dark"] .${p}terug:not(:has(input:checked)), :root[data-theme="dark"] .${p}bak { border-color: var(--outline); }
@media (prefers-reduced-motion: reduce) { .${p}kaart, .${p}kaart::after { transition: none; } }
`;

export const js = `
(() => {
  // Opnieuw afspelen: alles terug naar zonder keuze en dan weer de beginkeuze, zodat de overgang zichtbaar is.
  document.addEventListener("im-herspeel", (e) => {
    const sets = e.target.querySelectorAll(".${p}set");
    sets.forEach((s) => s.querySelectorAll("input[type=radio]").forEach((r) => { r.checked = false; }));
    requestAnimationFrame(() => requestAnimationFrame(() => {
      sets.forEach((s) => { const eerste = s.querySelector("input[data-start]"); if (eerste) eerste.checked = true; });
    }));
  });
})();
`;

export const varianten = [
  diepte(
    "Gekozen kaart naar voren",
    `<div class="${p}pod"><fieldset class="${p}set"><legend>Boekingsmethode</legend><div class="${p}rooster"><label class="${p}kaart ${p}terug"><input type="radio" name="${p}a" data-start checked> <strong>Vier stappen</strong><p>Eerst bruto op 2310.</p><span class="${p}tekst" aria-hidden="true">✓ Gekozen</span></label><label class="${p}kaart ${p}terug"><input type="radio" name="${p}a"> <strong>Netto op 2310</strong><p>Direct netto.</p><span class="${p}tekst" aria-hidden="true">✓ Gekozen</span></label><label class="${p}kaart ${p}terug"><input type="radio" name="${p}a"> <strong>Zelf boeken</strong><p>Handmatig.</p><span class="${p}tekst" aria-hidden="true">✓ Gekozen</span></label></div></fieldset></div>`,
    "De gekozen kaart komt 4 px omhoog en wordt iets groter, met een tweelaagse schaduw van niveau 3 die vooraf op een pseudo-element staat. De andere kaarten zakken 2 px terug, worden iets kleiner en tonaal donkerder, met alleen de randlijn en geen schaduw. Het zijn gewone radioknoppen met pijltoetsen, en de keuze staat ook als tekst op de kaart (Gekozen). Alleen transform en opacity bewegen; kleur en rand wisselen direct. In het donkere thema is hoger ook lichter. Gebruik dit als de keuze belangrijk is en je wilt dat één kaart duidelijk boven de rest uitsteekt.",
  ),
  diepte(
    "Kaart uit de verzonken bak",
    `<div class="${p}pod"><fieldset class="${p}set"><legend>Boekingsmethode</legend><div class="${p}bak"><label class="${p}kaart ${p}vlak"><input type="radio" name="${p}b" data-start checked> <strong>Vier stappen</strong><span class="${p}pill">Standaard</span><p>Eerst bruto op 2310.</p><span class="${p}tekst" aria-hidden="true">✓ Gekozen</span></label><label class="${p}kaart ${p}vlak"><input type="radio" name="${p}b"> <strong>Netto op 2310</strong><p>Direct netto.</p><span class="${p}tekst" aria-hidden="true">✓ Gekozen</span></label><label class="${p}kaart ${p}vlak"><input type="radio" name="${p}b"> <strong>Zelf boeken</strong><p>Handmatig.</p><span class="${p}tekst" aria-hidden="true">✓ Gekozen</span></label></div></fieldset></div>`,
    "De opties liggen in een verzonken bak met een fijne binnenschaduw bovenaan; ongekozen kaarten liggen vlak in de bak. De gekozen kaart komt eruit omhoog met een eigen schaduw, een gekleurde rand en de tekst Gekozen. Bij aanwijzen licht een vlakke kaart op, bij indrukken zakt hij terug. Alleen transform en opacity bewegen; kleur en rand wisselen direct. In het donkere thema is hoger ook lichter. Gebruik dit voor een lijst opties onder elkaar, bijvoorbeeld in instellingen.",
  ),
];
