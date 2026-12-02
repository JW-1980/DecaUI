// Uitbreidingen (ronde 4): acht varianten op de additieve props van ronde 4 (Keuzerondjegroep richting en compact,
// Gegevenslijst in kolommen, Paginakop met meer…, KnopLink, Schakelaar zonder zichtbaar label). Het zijn kleine
// bouwstenen: de varianten blijven rustig en tonen vooral de toestanden. Alle gegevens zijn verzonnen voorbeelden.
// Klassen: .im-x-uitbreidingen-ronde4-
import { variant } from "../runtime.mjs";

const X = "im-x-uitbreidingen-ronde4-";

export const css = `
.${X}w { width: 100%; max-width: 320px; }
.${X}set { margin: 0; padding: 0; border: 0; }
.${X}set legend { padding: 0; font-weight: 600; font-size: .875rem; }
.${X}rij { display: flex; flex-wrap: wrap; gap: 0 20px; margin-top: 4px; }
.${X}rij label { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; font-size: .9rem; }
.${X}fout { margin: 2px 0 0; font-size: .8rem; color: var(--error); }
.${X}lijst { display: grid; grid-template-columns: minmax(6rem, 10rem) 1fr; gap: 6px 16px; margin: 0; font-size: .9rem; }
.${X}lijst dt { color: var(--on-surface-variant); }
.${X}lijst dd { margin: 0; }
.${X}lijst .mono { font-variant-numeric: tabular-nums; }
.${X}kop h4 { margin: 0 0 4px; font-size: 1.1rem; }
.${X}kop p { margin: 0; font-size: .88rem; color: var(--on-surface-variant); }
.${X}kop button { min-height: 36px; padding: 0 4px; border: 0; background: transparent; color: var(--secondary); font: inherit; cursor: pointer; }
.${X}kop button:focus-visible, .${X}schakel:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; border-radius: 4px; }
.${X}kop [hidden] { display: none; }
/* Aanwijzen op een knoplink */
.${X}link { display: inline-flex; align-items: center; min-height: 44px; padding: 0 16px; border: 1px solid var(--outline); border-radius: 8px; color: var(--primary); font-size: .9rem; font-weight: 600; text-decoration: none; transition: background-color .15s ease; }
.${X}link:hover { background: var(--surface-low); }
.${X}link:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${X}schakel { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 6px; border: 0; background: transparent; font: inherit; cursor: pointer; }
.${X}schakel i { position: relative; width: 36px; height: 20px; border-radius: 10px; background: var(--outline); transition: background-color .15s ease; }
.${X}schakel i::after { content: ""; position: absolute; top: 2px; left: 2px; width: 16px; height: 16px; border-radius: 50%; background: var(--surface-lowest); transition: transform .15s ease; }
.${X}schakel[aria-checked="true"] i { background: var(--primary); }
.${X}schakel[aria-checked="true"] i::after { transform: translateX(16px); }
.${X}tabel { width: 100%; border-collapse: collapse; font-size: .85rem; }
.${X}tabel th, .${X}tabel td { padding: 4px 6px; border-top: 1px solid var(--outline-variant); text-align: left; }
.${X}tabel fieldset { margin: 0; padding: 0; border: 0; }
.${X}tabel label { display: inline-flex; align-items: center; gap: 4px; min-height: 36px; }
@media (prefers-reduced-motion: reduce) { .${X}link, .${X}schakel i, .${X}schakel i::after { transition: none; } }
`;

export const js = `
(() => {
  const P = "${X}";
  document.addEventListener("click", (e) => {
    const m = e.target.closest && e.target.closest("[data-" + P + "meer]");
    if (m) {
      const open = m.getAttribute("aria-expanded") !== "true";
      m.setAttribute("aria-expanded", String(open));
      m.closest("." + P + "kop").querySelector("[data-" + P + "rest]").hidden = !open;
      m.textContent = open ? "minder" : "meer…";
      return;
    }
    const s = e.target.closest && e.target.closest("." + P + "schakel");
    if (s) s.setAttribute("aria-checked", String(s.getAttribute("aria-checked") !== "true"));
  });
})();
`;

const groep = (naam, legenda, { fout = false, vast = "" } = {}) =>
  `<div class="${X}w"><fieldset class="${X}set"${fout ? ` aria-describedby="${X}${naam}-f"` : ""}><legend>${legenda}</legend><div class="${X}rij"><label><input type="radio" name="${X}${naam}"${vast === "ja" ? " checked" : ""}> Ja</label><label><input type="radio" name="${X}${naam}"${vast === "nee" ? " checked" : ""}> Nee</label></div>${fout ? `<p class="${X}fout" id="${X}${naam}-f">Maak een keuze.</p>` : ""}</fieldset></div>`;
const lijst = `<dl class="${X}lijst"><dt>Naam</dt><dd>Jansen BV</dd><dt>KvK-nummer</dt><dd>12345678</dd><dt>Saldo</dt><dd class="mono">€ 1.250,00</dd></dl>`;
const kop = (id) => `<header class="${X}kop"><h4>Btw-aangifte</h4><p>Uw aangifte per tijdvak. <button type="button" aria-expanded="false" aria-controls="${X}${id}" data-${X}meer>meer…</button></p><p id="${X}${id}" data-${X}rest hidden>De rest van de uitleg.</p></header>`;

export const varianten = [
  variant("Keuzerondjes horizontaal", groep("a", "Btw-plichtig"),
    "De keuzerondjes naast elkaar met de legend erboven. De standaard: rustig, zonder beweging."),
  variant("Horizontaal met fout", groep("b", "Btw-plichtig", { fout: true }),
    "De foutmelding hoort bij de groep (aria-describedby) en staat in woorden onder de keuzes; kleur is niet het enige signaal."),
  variant("Compact in een tabelrij", `<div class="${X}w"><table class="${X}tabel"><caption class="sr-only">Regels</caption><thead><tr><th>Omschrijving</th><th>Btw-plichtig</th></tr></thead><tbody><tr><td>Advies</td><td><fieldset><legend class="sr-only">Btw-plichtig: Advies</legend><label><input type="radio" name="${X}c" checked> Ja</label> <label><input type="radio" name="${X}c"> Nee</label></fieldset></td></tr></tbody></table></div>`,
    "De groep past in een tabelcel; de legend staat alleen voor schermlezers en noemt de rij."),
  variant("Gegevenslijst in twee kolommen", `<div class="${X}w">${lijst}</div>`,
    "Namen links in gedempte kleur en de waarde ernaast; cijfers staan onder elkaar dankzij tabelcijfers."),
  variant("Paginakop met meer…", `<div class="${X}w">${kop("m")}</div>`,
    "De intro is één korte zin; de rest klapt ter plaatse open en dicht, met aria-expanded en aria-controls."),
  variant("Knoplink", `<a class="${X}link" href="#uitbreidingen-ronde4">Naar de aangifte</a>`,
    "Een link in knopstijl met een lichte tint bij aanwijzen en een focusrand. Voor navigatie, niet voor een handeling."),
  variant("Schakelaar zonder zichtbaar label", `<button type="button" role="switch" class="${X}schakel" aria-checked="true"><span class="sr-only">Actief: Advies</span><i aria-hidden="true"></i></button>`,
    "Het label staat alleen voor schermlezers; in een tabelrij is de kolomkop het zichtbare label. Klikken wisselt de stand."),
  variant("Gegevenslijst met fout", `<div class="${X}w">${lijst}${`<p class="${X}fout" role="alert">Het saldo kon niet worden gecontroleerd.</p>`}</div>`,
    "Een melding onder de lijst in woorden, voor een waarde die niet is gecontroleerd; de lijst blijft leesbaar."),
];
