// Immersieve varianten van Uitklapkop (packages/ui, ronde 2). Klassen: .im-x-uitklapkop-
// Elke kop is een echte knop met aria-expanded en aria-controls; het paneel is een gewoon element met hidden.
// Samenhang: de beweging volgt Uitklapper (standaard "Zachte hoogte"): vervagen met een kleine verschuiving en de
// chevron draait mee, 200-240 ms, alleen transform en opacity.
import { variant } from "../runtime.mjs";

const p = "im-x-uitklapkop-";
const zacht = "cubic-bezier(.2,.8,.2,1)";

export const css = `
.${p}w { width: 100%; max-width: 400px; min-width: 0; text-align: left; }
.${p}w .uitklapkop { padding: 0 10px; color: var(--on-surface); transition: background-color 160ms ${zacht}; }
.${p}w .uitklapkop > span:first-child { min-width: 0; overflow-wrap: anywhere; }
.${p}w .uitklapkop:focus-visible { outline: 3px solid var(--primary); outline-offset: 2px; }
.${p}pijl { display: inline-block; flex: none; transition: transform 220ms ${zacht}; }
.${p}w [aria-expanded="true"] .${p}pijl { transform: rotate(180deg); }
.${p}paneel { padding: 6px 10px 10px; font-size: .88rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.${p}paneel[hidden] { display: none; }
.${p}paneel:not([hidden]) { animation: ${p}in 220ms ${zacht}; }
@keyframes ${p}in { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
.${p}groep > * + * { border-top: 1px solid var(--outline-variant); }
.${p}meta { margin-left: 6px; font-weight: 400; color: var(--on-surface-variant); font-variant-numeric: tabular-nums; }
.${p}getal { display: inline-block; }
.${p}getal.${p}rol { animation: ${p}rol 180ms ${zacht}; }
@keyframes ${p}rol { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
.${p}paneel .keuze { min-height: 44px; }
/* Kop blijft staan */
.${p}scroll { max-height: 180px; overflow-y: auto; border: 1px solid var(--outline-variant); border-radius: 8px; }
.${p}scroll .uitklapkop { position: sticky; top: 0; z-index: 1; border-radius: 0; background: var(--surface-lowest); }
.${p}scroll .uitklapkop::after { content: ""; position: absolute; inset: auto 0 -8px 0; height: 8px; background: linear-gradient(rgb(11 28 48 / .12), transparent); opacity: 0; transition: opacity 200ms ease; pointer-events: none; }
.${p}scroll.${p}los .uitklapkop::after { opacity: 1; }
/* Alles openen */
.${p}balk { display: flex; justify-content: flex-end; }
/* Getinte kop */
.${p}tint .uitklapkop { position: relative; overflow: hidden; }
.${p}tint .uitklapkop::before { content: ""; position: absolute; inset: 0; background: var(--surface-low); opacity: 0; transition: opacity 200ms ease; z-index: -1; }
.${p}tint .uitklapkop { isolation: isolate; }
.${p}tint .uitklapkop::after { content: ""; position: absolute; left: 0; top: 8px; bottom: 8px; width: 3px; border-radius: 2px; background: var(--primary); transform: scaleY(0); transition: transform 220ms ${zacht}; }
.${p}tint [aria-expanded="true"]::before { opacity: 1; }
.${p}tint [aria-expanded="true"]::after { transform: none; }
/* Uitgeschakeld met reden */
.${p}w .uitklapkop[aria-disabled="true"] { color: var(--on-surface-variant); cursor: not-allowed; }
.${p}reden { margin: 2px 10px 0; font-size: .8rem; color: var(--on-surface-variant); }
/* Samenvatting */
.${p}sam { display: block; font-weight: 400; font-size: .8rem; color: var(--on-surface-variant); transition: opacity 200ms ease; }
.${p}w [aria-expanded="true"] .${p}sam { opacity: 0; }
.${p}kopkol { display: flex; flex-direction: column; min-width: 0; }
@media (prefers-reduced-motion: reduce) { .${p}w *, .${p}w *::before, .${p}w *::after { transition-duration: 0s !important; animation: none !important; } }
`;

export const js = `
(() => {
  const P = "${p}";
  function zet(kop, open) {
    kop.setAttribute("aria-expanded", String(open));
    const pn = document.getElementById(kop.getAttribute("aria-controls"));
    if (pn) pn.hidden = !open;
  }
  document.addEventListener("click", (e) => {
    const alles = e.target.closest && e.target.closest("." + P + "alles");
    if (alles) {
      const w = alles.closest("." + P + "w"), open = alles.getAttribute("aria-pressed") !== "true";
      w.querySelectorAll(".uitklapkop").forEach((k) => zet(k, open));
      alles.setAttribute("aria-pressed", String(open));
      alles.textContent = open ? "Alles sluiten" : "Alles openen";
      return;
    }
    const kop = e.target.closest && e.target.closest("." + P + "w .uitklapkop");
    if (!kop || kop.disabled) return;
    const w = kop.closest("." + P + "w");
    if (kop.getAttribute("aria-disabled") === "true") {
      const r = document.getElementById(kop.dataset.reden); if (r) r.hidden = false; return;
    }
    const open = kop.getAttribute("aria-expanded") !== "true";
    if (open && w.classList.contains(P + "een")) w.querySelectorAll(".uitklapkop").forEach((k) => k !== kop && zet(k, false));
    zet(kop, open);
  });
  document.addEventListener("change", (e) => {
    const vak = e.target.closest && e.target.closest("." + P + "teller input[type=checkbox]");
    if (!vak) return;
    const w = vak.closest("." + P + "w"), g = w.querySelector("." + P + "getal");
    const n = w.querySelectorAll("input[type=checkbox]:not(:checked)").length;
    g.textContent = String(n);
    g.classList.remove(P + "rol"); void g.offsetWidth; g.classList.add(P + "rol");
  });
  document.querySelectorAll("." + P + "scroll").forEach((s) => s.addEventListener("scroll", () => s.classList.toggle(P + "los", s.scrollTop > 0), { passive: true }));
})();
`;

let teller = 0;
const kop = (titel, paneel, { open = false, extra = "", na = "" } = {}) => {
  const g = `${p}${++teller}`;
  return `<div><button type="button" class="uitklapkop" aria-expanded="${open}" aria-controls="${g}"${extra}><span>${titel}</span><span class="${p}pijl" aria-hidden="true">⌄</span></button>${na}<div class="${p}paneel" id="${g}"${open ? "" : " hidden"}>${paneel}</div></div>`;
};
const w = (klasse, inhoud) => `<div class="${p}w ${klasse}">${inhoud}</div>`;

export const varianten = [
  variant(
    "Zachte hoogte",
    w("", kop("Waarom zie ik dit?", "Deze factuur staat open en de vervaldatum is verstreken. Stuur een herinnering of leg een afspraak vast.")),
    "Het paneel komt in 220 ms op met een kleine verschuiving en de chevron draait mee, net als bij Uitklapper. Voor uitleg en details die niet altijd nodig zijn."
  ),
  variant(
    "Meta telt mee",
    w(`${p}teller`, `<div><button type="button" class="uitklapkop" aria-expanded="true" aria-controls="${p}tel-p"><span>Signaleringen<span class="${p}meta"><span class="${p}getal">3</span> open</span></span><span class="${p}pijl" aria-hidden="true">⌄</span></button><div class="${p}paneel" id="${p}tel-p">${["Btw-nummer van Jansen BV ontbreekt", "Factuur F-2026-014 is vervallen", "Bankregel van 12-11-2026 is niet gekoppeld"].map((t, i) => `<label class="keuze" for="${p}tel-${i}"><input type="checkbox" id="${p}tel-${i}"> ${t}</label>`).join("")}</div></div>`),
    "De telling naast de titel rolt kort (180 ms) zodra een signalering wordt afgevinkt; het getal staat altijd als tekst in de knop. Voor koppen met een open aantal."
  ),
  variant(
    "Kop blijft staan bij scrollen",
    w(`${p}scroll`, kop("Grootboekrekeningen", ["0100 Inventaris", "1100 Debiteuren", "1300 Bank", "1600 Crediteuren", "1800 Te betalen btw", "8000 Omzet"].map((r) => `<p style="margin:0 0 10px">${r}</p>`).join(""), { open: true })),
    "In een scrollende lijst blijft de kop bovenaan staan; pas als de inhoud eronder doorschuift, verschijnt een zachte schaduw. Voor lange panelen in een vak met vaste hoogte."
  ),
  variant(
    "Alles openen en sluiten",
    w(`${p}groep`, `<div class="${p}balk"><button type="button" class="btn btn-text ${p}alles" aria-pressed="false">Alles openen</button></div>${kop("Algemeen", "Naam, adres en KvK-nummer.")}${kop("Facturen", "Nummerreeks en betaaltermijn.")}${kop("Btw", "Tijdvak en afrondingsmethode.")}`),
    "Eén knop opent of sluit alle koppen tegelijk; elke kop klapt met dezelfde zachte beweging. Voor instellingen met veel groepen."
  ),
  variant(
    "Eén tegelijk open",
    w(`${p}groep ${p}een`, `${kop("Hoe werkt de btw-aangifte?", "De app stelt de aangifte op uit uw boekingen; u controleert en verzendt zelf.", { open: true })}${kop("Wat is de KOR?", "De kleineondernemersregeling stelt u vrij van btw als uw omzet onder de grens blijft.")}${kop("Wanneer moet ik aangeven?", "Per tijdvak dat u in de instellingen kiest.")}`),
    "Openen van een kop sluit de andere, zodat de lijst kort blijft. Voor veelgestelde vragen en uitleg."
  ),
  variant(
    "Uitgeschakeld met reden",
    w("", `<div><button type="button" class="uitklapkop" aria-expanded="false" aria-disabled="true" data-reden="${p}red" aria-describedby="${p}red"><span>Consolidatie</span><span class="${p}pijl" aria-hidden="true">⌄</span></button><p class="${p}reden" id="${p}red" hidden>Niet beschikbaar: daarvoor is een tweede administratie nodig.</p></div>`),
    "De kop blijft focusbaar (aria-disabled); activeren toont zonder beweging de reden onder de kop. Voor onderdelen die nog niet kunnen."
  ),
  variant(
    "Getinte kop als open",
    w(`${p}tint ${p}groep`, `${kop("Betaalgegevens", "IBAN en betaaltermijn van de relatie.", { open: true })}${kop("Leveradres", "Wijkt af van het vestigingsadres.")}`),
    "Een open kop krijgt een zachte tint en een accentlijn links die in 220 ms ingroeit; de stand staat ook in aria-expanded en de draaiende pijl."
  ),
  variant(
    "Samenvatting als dicht",
    w("", `<div><button type="button" class="uitklapkop" aria-expanded="false" aria-controls="${p}sam-p"><span class="${p}kopkol"><span>Btw-instellingen</span><span class="${p}sam">Maand · per regel afronden</span></span><span class="${p}pijl" aria-hidden="true">⌄</span></button><div class="${p}paneel" id="${p}sam-p" hidden><p style="margin:0 0 6px">Tijdvak: maand</p><p style="margin:0">Afronding: per regel</p></div></div>`),
    "In dichte stand staat onder de titel een samenvatting van de inhoud; bij openen vervaagt die en komt de volledige inhoud. Voor groepen die je meestal alleen hoeft te zien."
  ),
];
