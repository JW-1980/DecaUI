// Percentage: vijf aanvullende varianten, op de maat van het origineel (<span class="amount">).
import { variant } from "../runtime.mjs";

export const css = `
@property --im-x-percentage-vul { syntax: "<percentage>"; inherits: false; initial-value: 0%; }
.im-x-percentage-p { font: inherit; font-variant-numeric: tabular-nums; white-space: nowrap; color: var(--on-surface); }
.im-x-percentage-regel { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 6px 10px; min-width: 0; max-width: 100%; }
/* 1. Minibalk achter de tekst */
.im-x-percentage-mini { display: inline-block; width: 48px; height: 6px; border-radius: 3px; background: var(--surface-container); overflow: hidden; vertical-align: middle; }
.im-x-percentage-mini i { display: block; height: 100%; background: linear-gradient(90deg, #316bf3, #7c3aed); transform-origin: left; transform: scaleX(var(--w)); animation: im-x-percentage-groei .9s cubic-bezier(.2,.8,.2,1) .15s both; }
@keyframes im-x-percentage-groei { from { transform: scaleX(0); } }
/* 2. Negatief met richting */
.im-x-percentage-neer { display: inline-flex; align-items: baseline; gap: 4px; color: var(--kritiek-tekst); font-size: .8em; }
.im-x-percentage-neer b { display: inline-block; font-weight: 400; animation: im-x-percentage-zak .6s cubic-bezier(.2,.8,.2,1) .25s both; }
@keyframes im-x-percentage-zak { from { opacity: 0; transform: translateY(-5px); } }
/* 3. Twee percentages vergelijken */
.im-x-percentage-verg { display: grid; gap: 6px; width: 100%; max-width: 260px; font-size: .85rem; }
.im-x-percentage-verg div { display: grid; grid-template-columns: 5.5em minmax(0, 1fr) 3.2em; align-items: center; gap: 8px; }
.im-x-percentage-verg span:last-child { text-align: right; font-variant-numeric: tabular-nums; }
.im-x-percentage-verg i { display: block; height: 6px; border-radius: 3px; transform-origin: left; transform: scaleX(var(--w)); animation: im-x-percentage-groei .9s cubic-bezier(.2,.8,.2,1) both; }
.im-x-percentage-verg div:first-child i { background: #c9d3ee; }
.im-x-percentage-verg div:nth-child(2) i { background: linear-gradient(90deg, #316bf3, #7c3aed); animation-delay: .15s; }
.im-x-percentage-pp { justify-self: start; padding: 0 8px; border-radius: 999px; background: var(--succes-vlak); color: var(--succes-tekst); font-size: .78rem; font-weight: 600; animation: im-x-percentage-in .45s cubic-bezier(.2,.8,.2,1) .7s both; }
@keyframes im-x-percentage-in { from { opacity: 0; transform: translateY(4px); } }
/* 4. In een zin met onderstreping */
.im-x-percentage-zin { margin: 0; text-align: center; overflow-wrap: anywhere; }
.im-x-percentage-zin strong { font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; background: linear-gradient(90deg, #316bf3, #7c3aed) 0 100% / 0 2px no-repeat; padding-bottom: 2px; animation: im-x-percentage-streep .7s cubic-bezier(.2,.8,.2,1) .3s forwards; }
@keyframes im-x-percentage-streep { to { background-size: 100% 2px; } }
.im-x-percentage-zin .im-x-percentage-p { white-space: nowrap; }
/* 5. Ringetje op tekstmaat */
.im-x-percentage-ring { display: inline-block; width: 1em; height: 1em; border-radius: 50%; vertical-align: -.12em; margin-right: 4px; background: conic-gradient(var(--secondary) var(--im-x-percentage-vul), var(--surface-container) 0); -webkit-mask: radial-gradient(circle, transparent 42%, #000 44%); mask: radial-gradient(circle, transparent 42%, #000 44%); animation: im-x-percentage-ring 1s cubic-bezier(.2,.8,.2,1) .15s forwards; }
@keyframes im-x-percentage-ring { to { --im-x-percentage-vul: var(--doel); } }
.im-x-percentage-tabel { border-collapse: collapse; font-size: .88rem; width: 100%; max-width: 260px; }
.im-x-percentage-tabel td { padding: 6px 4px; border-bottom: 1px solid var(--outline-variant); }
.im-x-percentage-tabel td:last-child { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
@media (prefers-reduced-motion: reduce) { .im-x-percentage-ring { --im-x-percentage-vul: var(--doel); } .im-x-percentage-zin strong { background-size: 100% 2px; } }
`;

export const varianten = [
  variant("Met minibalk", `<span class="im-x-percentage-regel"><span class="amount im-x-percentage-p">68%</span><span class="im-x-percentage-mini" aria-hidden="true"><i style="--w:.68"></i></span></span>`,
    "Een balkje van 48 px naast het percentage groeit tot de waarde. Past in een tabelcel of naast een label; het getal blijft op tekstmaat."),
  variant("Negatief met richting", `<span class="im-x-percentage-regel"><span class="amount im-x-percentage-p">− 6,2%</span><span class="im-x-percentage-neer"><b aria-hidden="true">▼</b>daling</span></span>`,
    "Een klein pijltje zakt in naast een negatief percentage; het woord daling draagt de betekenis, kleur en beweging zijn extra."),
  variant("Vergelijken in procentpunten", `<div class="im-x-percentage-verg" role="group" aria-label="Brutomarge vorig en dit jaar"><div><span>Vorig jaar</span><i style="--w:.65"></i><span>65%</span></div><div><span>Dit jaar</span><i style="--w:.72"></i><span>72%</span></div><span class="im-x-percentage-pp">+7 procentpunt</span></div>`,
    "Twee balkjes groeien na elkaar; het verschil verschijnt als procentpunten, niet als procent. Zo wordt 65% naar 72% niet verward met een stijging van 10,8%."),
  variant("In een zin", `<p class="im-x-percentage-zin"><span class="im-x-percentage-p">€ 259,26</span> is <strong>21%</strong> van <span class="im-x-percentage-p">€ 1.234,56</span>.</p>`,
    "Het percentage in lopende tekst krijgt een verlooplijn die zich eenmalig tekent. Voor uitleg bij een berekening; de bedragen breken nooit af."),
  variant("Ringetje in een tabel", `<table class="im-x-percentage-tabel"><tbody><tr><td>Afgeletterd</td><td><span class="im-x-percentage-ring" style="--doel:72%" aria-hidden="true"></span>72%</td></tr><tr><td>Gecontroleerd</td><td><span class="im-x-percentage-ring" style="--doel:40%" aria-hidden="true"></span>40%</td></tr></tbody></table>`,
    "Een ring zo groot als de tekst vult zich tot het percentage. Voor kolommen met voortgang; het getal staat er altijd naast."),
];
