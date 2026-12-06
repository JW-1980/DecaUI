// Aanvullende immersieve varianten van AI-knoppen. Klassen: .im-x-ai-knoppen-
// AI stelt alleen voor; geen variant boekt of verstuurt zelf (CLAUDE.md §0.6 I5-I7).
import { glansrand, variant } from "../runtime.mjs";

const p = "im-x-ai-knoppen-";
const zacht = "cubic-bezier(.2,.8,.2,1)";

export const css = `
@property --${p}hoek { syntax: "<angle>"; inherits: false; initial-value: 0deg; }
.${p}knop { position: relative; display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 16px; border-radius: 999px; border: 1px solid var(--primary); background: var(--surface-lowest); color: var(--primary); font: 600 .9rem var(--font); cursor: pointer; transition: background-color .45s ${zacht}, box-shadow .45s ${zacht}; }
.${p}knop:focus-visible { outline: 3px solid var(--secondary); outline-offset: 3px; }
.${p}knop:hover { background: var(--surface-low); }
.${p}ster { display: inline-block; width: 18px; height: 18px; flex: none; }
.${p}ster path { fill: currentColor; transform-box: fill-box; transform-origin: center; transition: transform .6s ${zacht}, opacity .5s ease; }
.${p}ster .${p}klein { opacity: .55; transform: scale(.7); }
.${p}glinster:hover .${p}groot, .${p}glinster:focus-visible .${p}groot { transform: rotate(90deg) scale(1.08); }
.${p}glinster:hover .${p}klein, .${p}glinster:focus-visible .${p}klein { opacity: 1; transform: scale(1.1) rotate(-45deg); }
/* 2. Verlooprand */
.${p}rand { border-color: transparent; background: linear-gradient(var(--surface-lowest), var(--surface-lowest)) padding-box, ${glansrand(`--${p}hoek`)} border-box; }
.${p}rand:hover, .${p}rand:focus-visible { background: linear-gradient(#f6f8ff, #f6f8ff) padding-box, ${glansrand(`--${p}hoek`)} border-box; animation: ${p}een 1.6s ${zacht} both; }
@keyframes ${p}een { from { --${p}hoek: 0deg; } to { --${p}hoek: 360deg; } }
/* 3. Klaar met teller */
.${p}klaar { background: var(--primary); color: #fff; overflow: hidden; }
.${p}klaar:hover { background: var(--primary-container); }
.${p}klaar::after { content: ""; position: absolute; inset: 0; border-radius: inherit; background: linear-gradient(100deg, transparent 30%, rgba(255,255,255,.28) 50%, transparent 70%); transform: translateX(-110%); animation: ${p}glans 1.4s ${zacht} .4s both; pointer-events: none; }
.${p}klaar:hover::after, .${p}klaar:focus-visible::after { animation: ${p}glans2 1.2s ${zacht} both; }
@keyframes ${p}glans { to { transform: translateX(110%); } }
@keyframes ${p}glans2 { from { transform: translateX(-110%); } to { transform: translateX(110%); } }
.${p}tel { display: inline-grid; place-items: center; min-width: 22px; height: 22px; padding: 0 6px; border-radius: 11px; background: #fff; color: var(--primary); font-size: .74rem; font-variant-numeric: tabular-nums; animation: ${p}pop .5s ${zacht} .2s both; }
@keyframes ${p}pop { from { transform: scale(.4); opacity: 0; } to { transform: none; opacity: 1; } }
/* 4. Uit met reden */
.${p}vak { position: relative; display: inline-grid; justify-items: center; gap: 6px; max-width: 100%; }
.${p}uit { color: var(--on-surface-variant); border-color: var(--outline); border-style: dashed; cursor: not-allowed; }
.${p}uit:hover { background: var(--surface-lowest); }
.${p}uitleg { max-width: 260px; padding: 10px 12px; border-radius: 8px; background: var(--on-surface); color: #fff; font-size: .8rem; text-align: center; overflow-wrap: anywhere; opacity: 0; transform: translateY(-4px); transition: opacity .4s ease, transform .45s ${zacht}; }
.${p}uitleg a { display: inline-flex; align-items: center; min-height: 44px; padding: 0 6px; color: #bcd0ff; }
.${p}vak:hover .${p}uitleg, .${p}vak:focus-within .${p}uitleg { opacity: 1; transform: none; }
/* 5. Bezig */
.${p}bezig { position: relative; isolation: isolate; overflow: hidden; border: 0; padding: 0 17px; background: transparent; cursor: progress; }
.${p}bezig::before { content: ""; position: absolute; z-index: -1; left: 50%; top: 50%; width: 400px; aspect-ratio: 1; margin: -200px 0 0 -200px; background: conic-gradient(#c4cff0 0 50%, #316bf3 78%, #7c3aed 92%, #c4cff0); animation: ${p}rond 2.6s linear infinite; will-change: transform; }
.${p}bezig::after { content: ""; position: absolute; z-index: -1; inset: 1px; border-radius: inherit; background: var(--surface-lowest); }
@keyframes ${p}rond { to { transform: rotate(360deg); } }
.${p}rij { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 8px; }
`;

const ster = `<svg class="${p}ster" viewBox="0 0 24 24" aria-hidden="true"><path class="${p}groot" d="M10 2l1.8 5.4L17 9.2l-5.2 1.8L10 16.4 8.2 11 3 9.2l5.2-1.8z"/><path class="${p}klein" d="M18.5 13l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9z"/></svg>`;

export const varianten = [
  variant(
    "Glinsterend pictogram",
    `<button type="button" class="${p}knop ${p}glinster">${ster}Voorstel maken</button>`,
    "De omlijnde AI-knop uit het ontwerp; bij aanwijzen of focus draait de grote ster een kwartslag en licht de kleine ster op. Rustig genoeg voor een knop die vaak in beeld staat."
  ),
  variant(
    "Verlooprand bij aanwijzen",
    `<button type="button" class="${p}knop ${p}rand">${ster}Voorstel maken</button>`,
    "De rand is een verloop van blauw naar een vleug paars en draait één keer rond bij aanwijzen of focus; daarna staat hij weer stil. Onderscheidt AI-acties van gewone knoppen."
  ),
  variant(
    "Voorstel klaar met teller",
    `<button type="button" class="${p}knop ${p}klaar">${ster}Voorstellen bekijken<span class="${p}tel" aria-label="3 voorstellen">3</span></button>`,
    "Gevulde knop zodra er voorstellen klaarstaan: het tellertje veert in en één lichtstreep glijdt over de knop (opnieuw bij aanwijzen). Bekijken is geen boeken: elk voorstel wacht op akkoord."
  ),
  variant(
    "Uit met reden",
    `<div class="${p}vak"><button type="button" class="${p}knop ${p}uit" aria-disabled="true" aria-describedby="${p}r1">${ster}Voorstel maken</button><p class="${p}uitleg" id="${p}r1">AI is nog niet ingesteld. <a href="#">AI instellen</a></p></div>`,
    "Gestippelde, gedempte knop; bij aanwijzen of focus schuift de reden zacht in met een link om AI in te stellen. De reden is ook via aria-describedby gekoppeld. Alles werkt ook zonder AI."
  ),
  variant(
    "Bezig met lopende rand",
    `<div class="${p}rij"><button type="button" class="${p}knop ${p}bezig" aria-busy="true" aria-disabled="true">${ster}Bezig met voorstel…</button><button type="button" class="btn btn-text">Annuleren</button></div>`,
    "Tijdens het wachten op het model loopt een lichtstreep traag langs de rand van de knop (alleen een draaiende transform); Annuleren staat ernaast. Alleen in de toestand Bezig."
  ),
];
