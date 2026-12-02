// Kbd: acht varianten op de maat van Kbd (KBD-1): een toets of sneltoets als <kbd>. Een toetsweergave is informatie,
// geen versiering: de varianten blijven stil; alleen een ingedrukt-effect bij echte toetsen en een zachte hint bij
// aanwijzen. Klassen: .im-x-kbd-
import { variant } from "../runtime.mjs";

const X = "im-x-kbd-";

export const css = `
.${X}k { display: inline-block; min-width: 1.6em; padding: 2px 6px; border: 1px solid var(--outline-variant); border-radius: 4px; background: var(--surface-low); color: var(--on-surface); font: 600 .78rem monospace; text-align: center; }
.${X}rij { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; font-size: .9rem; }
/* 1. Rustig: de standaard */
/* 2. Lichte onderrand (toetsrelief) */
.${X}relief { border-bottom-width: 3px; }
/* 3. Ingedrukt bij actief */
.${X}druk { border-bottom-width: 3px; transition: transform .08s ease, border-bottom-width .08s ease; cursor: default; }
.${X}druk:active { transform: translateY(2px); border-bottom-width: 1px; }
/* 4. Groot, voor een overzicht */
.${X}groot { padding: 4px 9px; font-size: .95rem; border-radius: 6px; }
/* 5. Tekst in een menuregel */
.${X}menu { display: flex; justify-content: space-between; gap: 24px; width: 100%; max-width: 260px; padding: 6px 8px; border-radius: 6px; }
.${X}menu:hover { background: var(--surface-low); }
.${X}menu kbd { border: 0; background: transparent; color: var(--on-surface-variant); }
/* 6. Combinatie met plusteken */
.${X}plus { color: var(--on-surface-variant); font-size: .8rem; }
/* 7. Op een donker vlak (zoekknop) */
.${X}donker { display: inline-flex; align-items: center; gap: 10px; padding: 6px 10px; border-radius: 8px; background: var(--on-surface); color: var(--surface-lowest); font-size: .85rem; }
.${X}donker kbd { border-color: color-mix(in srgb, var(--surface-lowest) 40%, transparent); background: transparent; color: var(--surface-lowest); }
/* 8. Met uitleg bij aanwijzen */
.${X}uitleg { position: relative; }
.${X}uitleg::after { content: attr(data-uitleg); position: absolute; left: 50%; top: calc(100% + 6px); transform: translateX(-50%); padding: 3px 8px; border-radius: 6px; background: var(--on-surface); color: var(--surface-lowest); font: .74rem var(--font); white-space: nowrap; opacity: 0; pointer-events: none; transition: opacity .15s ease; }
.${X}uitleg:hover::after, .${X}uitleg:focus-visible::after { opacity: 1; }
.${X}uitleg:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) { .${X}druk, .${X}uitleg::after { transition: none; } .${X}druk:active { transform: none; } }
`;

const k = (t, klasse = "") => `<kbd class="${X}k ${klasse}">${t}</kbd>`;

export const varianten = [
  variant("Rustige toets", `<div class="${X}rij">Sluiten met ${k("Esc")}</div>`,
    "De toets met rand en lichte vulling, zonder beweging. De standaard: een sneltoets is informatie en hoort rustig te blijven."),
  variant("Met toetsrelief", `<div class="${X}rij">Zoeken: ${k("Ctrl", `${X}relief`)} + ${k("K", `${X}relief`)}</div>`,
    "Een dikkere onderrand geeft de toets een beetje reliëf, zonder schaduw of kleur. Voor een overzicht van sneltoetsen."),
  variant("Ingedrukt bij klik", `<div class="${X}rij">Probeer: ${k("Ctrl", `${X}druk`)} + ${k("S", `${X}druk`)}</div>`,
    "De toets zakt twee pixels bij klikken of aanraken. Alleen voor een uitlegscherm waar de toets echt te proberen is."),
  variant("Groot in een overzicht", `<div class="${X}rij">${k("Ctrl K", `${X}groot`)} <span>Commandopalet openen</span></div>`,
    "Grotere toets met meer ruimte voor een overzicht van sneltoetsen, waar de toets de hoofdzaak is."),
  variant("Tekst in een menuregel", `<span class="${X}menu"><span>Bewaren</span><kbd class="${X}k">Ctrl S</kbd></span>`,
    "Zonder rand rechts in een menuregel; de regel krijgt bij aanwijzen een lichte ondergrond."),
  variant("Combinatie met plusteken", `<div class="${X}rij">${k("Ctrl")} <span class="${X}plus" aria-hidden="true">+</span> ${k("Shift")} <span class="${X}plus" aria-hidden="true">+</span> ${k("P")}</div>`,
    "De toetsen van een combinatie met een stil plusteken ertussen, dat voor een schermlezer wordt overgeslagen."),
  variant("Op een donker vlak", `<span class="${X}donker">Zoeken… ${k("Ctrl K").replace("<kbd", '<kbd aria-hidden="true"')}</span>`,
    "In een donkere zoekknop: rand en tekst nemen de lichte kleur over. De herhaling is decoratief verborgen omdat de sneltoets al in aria-keyshortcuts staat."),
  variant("Uitleg bij aanwijzen", `<div class="${X}rij">${k("F1", `${X}uitleg" tabindex="0" data-uitleg="Hulp bij dit scherm`)}</div>`,
    "Een korte uitleg onder de toets bij muis of focus; voor een toets waarvan de functie niet uit de context blijkt."),
];
