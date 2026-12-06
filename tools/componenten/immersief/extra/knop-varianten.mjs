// Immersieve varianten van Knop: link, alleen-icoon, gedrukt en rij (packages/ui, ronde 2). Klassen: .im-x-knop-varianten-
// Gebruikt de catalogusklassen .btn-link, .btn-icoon, .btn-gedrukt en .btn-rij. Samenhang met Knop (standaard
// "Fysieke druk": een korte indruk van hoogstens 120 ms). Alleen transform en opacity bewegen.
import { variant } from "../runtime.mjs";

const p = "im-x-knop-varianten-";
const zacht = "cubic-bezier(.2,.8,.2,1)";

export const css = `
.${p}w { width: 100%; max-width: 380px; min-width: 0; text-align: left; display: grid; gap: 10px; }
.${p}w p { margin: 0; overflow-wrap: anywhere; }
.${p}w .btn, .${p}w .btn-link, .${p}w .btn-rij { transition: transform 120ms ease, background-color 160ms ${zacht}, color 160ms ${zacht}; }
.${p}w :is(.btn, .btn-link, .btn-rij):focus-visible { outline: 3px solid var(--primary); outline-offset: 2px; }
.${p}w .btn-rij { min-width: 0; overflow-wrap: anywhere; border: 1px solid var(--outline-variant); }
/* Inline tekstlink: klikvlak 44 px hoog; negatieve marge houdt de tekstregel gelijk */
.${p}w .btn-link { display: inline-block; min-height: 22px; padding: 11px 4px; margin: -11px -4px; vertical-align: baseline; line-height: inherit; }
/* Fysieke druk */
.${p}druk :is(.btn, .btn-rij):active:not(:disabled) { transform: translateY(1px) scale(.98); }
.${p}druk .btn-link:active { transform: translateY(1px); }
/* Meer/minder */
.${p}meer[hidden] { display: none; }
.${p}meer:not([hidden]) { animation: ${p}in 220ms ${zacht}; }
@keyframes ${p}in { from { opacity: 0; transform: translateY(-3px); } to { opacity: 1; transform: none; } }
/* Tooltip */
.${p}tipw { position: relative; display: inline-flex; }
.${p}tip { position: absolute; left: 50%; bottom: calc(100% + 6px); z-index: 2; padding: 4px 8px; border-radius: 6px; background: var(--on-surface); color: var(--surface-lowest); font-size: .78rem; white-space: nowrap; max-width: calc(100vw - 32px); pointer-events: none; opacity: 0; transform: translate(-50%, 3px); transition: opacity 160ms ease, transform 200ms ${zacht}; }
.${p}tipw:first-child .${p}tip { left: 0; transform: translate(0, 3px); }
.${p}tipw:last-child .${p}tip { left: auto; right: 0; transform: translate(0, 3px); }
.${p}tip::before { content: ""; position: absolute; left: 0; right: 0; top: 100%; height: 8px; }
.${p}tipw:not([data-weg]):hover .${p}tip, .${p}tipw:not([data-weg]):focus-within .${p}tip { opacity: 1; pointer-events: auto; transform: translate(-50%, 0); }
.${p}tipw:first-child:not([data-weg]):hover .${p}tip, .${p}tipw:first-child:not([data-weg]):focus-within .${p}tip, .${p}tipw:last-child:not([data-weg]):hover .${p}tip, .${p}tipw:last-child:not([data-weg]):focus-within .${p}tip { transform: none; }
.${p}rij-i { display: flex; flex-wrap: wrap; gap: 8px; padding-top: 32px; }
/* Gedrukt met vulling */
.${p}vul .btn { position: relative; overflow: hidden; isolation: isolate; }
.${p}vul .btn::before { content: ""; position: absolute; inset: 0; z-index: -1; background: var(--primary); transform: scaleX(0); transform-origin: left; transition: transform 200ms ${zacht}; }
.${p}vul .btn[aria-pressed="true"] { color: var(--on-primary); border-color: var(--primary); }
.${p}vul .btn[aria-pressed="true"]::before { transform: none; }
/* Segment */
.${p}seg { position: relative; display: flex; padding: 4px; border-radius: 8px; background: var(--surface-container); isolation: isolate; }
.${p}seg .btn { flex: 1 1 0; min-width: 0; padding: 0 6px; border: 0; background: transparent; color: var(--on-surface-variant); }
.${p}seg .btn[aria-pressed="true"] { color: var(--primary); }
.${p}merk { position: absolute; z-index: -1; top: 4px; bottom: 4px; left: 4px; width: calc((100% - 8px) / 3); border-radius: 6px; background: var(--surface-lowest); box-shadow: 0 1px 2px rgb(11 28 48 / .12); transform: translateX(calc(var(--i, 0) * 100%)); transition: transform 220ms ${zacht}; }
/* Rij tilt op */
.${p}til .btn-rij { position: relative; background: var(--surface-lowest); transition: transform 160ms ${zacht}; }
.${p}til .btn-rij::after { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: 0 6px 16px -8px rgb(11 28 48 / .35); opacity: 0; transition: opacity 160ms ease; pointer-events: none; }
.${p}til .btn-rij:hover, .${p}til .btn-rij:focus-visible { transform: translateY(-2px); }
.${p}til .btn-rij:hover::after, .${p}til .btn-rij:focus-visible::after { opacity: 1; }
/* Rij met pijl */
.${p}pijlrij .btn-rij { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; column-gap: 8px; }
.${p}pijlrij .btn-rij > span:first-child { display: flex; flex-direction: column; min-width: 0; }
.${p}pijl { color: var(--primary); transition: transform 160ms ${zacht}; }
.${p}pijlrij .btn-rij:hover .${p}pijl, .${p}pijlrij .btn-rij:focus-visible .${p}pijl { transform: translateX(4px); }
/* Filterchips */
.${p}chips { display: flex; flex-wrap: wrap; gap: 8px; }
.${p}chips .btn { gap: 6px; }
.${p}vink { display: inline-block; width: 0; overflow: hidden; opacity: 0; transform: scale(.6); transition: opacity 160ms ease, transform 180ms ${zacht}; }
.${p}chips .btn[aria-pressed="true"] .${p}vink { width: auto; opacity: 1; transform: none; }
.${p}telling { font-size: .8rem; color: var(--on-surface-variant); }
@media (prefers-reduced-motion: reduce) { .${p}w *, .${p}w *::before, .${p}w *::after { transition-duration: 0s !important; animation: none !important; } }
`;

export const js = `
(() => {
  const P = "${p}";
  // Tooltip sluiten met Escape (WCAG 1.4.13); hij komt terug zodra de aanwijzer of de focus de knop opnieuw betreedt.
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    document.querySelectorAll("." + P + "tipw").forEach((t) => { if (t.matches(":hover, :focus-within")) t.dataset.weg = ""; });
  });
  const terug = (e) => { const t = e.target.closest && e.target.closest("." + P + "tipw"); if (t && !t.contains(e.relatedTarget)) delete t.dataset.weg; };
  document.addEventListener("pointerout", terug); document.addEventListener("focusout", terug);
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("." + P + "w button");
    if (!b || b.disabled) return;
    const w = b.closest("." + P + "w");
    if (b.hasAttribute("aria-expanded")) {
      const open = b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", String(open)); b.textContent = open ? "minder" : "meer…";
      document.getElementById(b.getAttribute("aria-controls")).hidden = !open;
      return;
    }
    if (!b.hasAttribute("aria-pressed")) return;
    if (w.classList.contains(P + "segw")) {
      const knoppen = [...w.querySelectorAll("." + P + "seg button")];
      knoppen.forEach((k) => k.setAttribute("aria-pressed", String(k === b)));
      w.querySelector("." + P + "seg").style.setProperty("--i", knoppen.indexOf(b));
      return;
    }
    b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true"));
    const t = w.querySelector("." + P + "telling");
    if (t) { const n = w.querySelectorAll('[aria-pressed="true"]').length; t.textContent = n === 0 ? "Geen filter actief" : n === 1 ? "1 filter actief" : n + " filters actief"; }
  });
})();
`;

const w = (klasse, inhoud) => `<div class="${p}w ${klasse}">${inhoud}</div>`;
const tip = (naam, teken, n) => `<span class="${p}tipw"><button type="button" class="btn btn-secondary btn-icoon" aria-label="${naam}"><span aria-hidden="true">${teken}</span></button><span class="${p}tip" aria-hidden="true">${naam}</span></span>`;

export const varianten = [
  variant(
    "Fysieke druk",
    w(`${p}druk`, `<p>Lees de <button type="button" class="btn-link">voorwaarden</button> voordat u verzendt.</p><div class="rij-knoppen"><button type="button" class="btn btn-secondary btn-icoon" aria-label="Instellingen"><span aria-hidden="true">⚙</span></button><button type="button" class="btn btn-gedrukt" aria-pressed="true">Open</button><button type="button" class="btn btn-secondary" aria-pressed="false">Betaald</button></div><button type="button" class="btn-rij"><strong>Factuur F-2026-014</strong><span class="muted">Vervalt over 3 dagen · € 1.210,00</span></button>`),
    "Alle vier de vormen geven bij indrukken dezelfde korte indruk (120 ms) als de gewone Knop; verder bewegen ze niet. De rustige basis voor elke plek."
  ),
  variant(
    "Meer en minder klapt uit",
    w("", `<p>De app stelt de btw-aangifte op uit uw boekingen. <button type="button" class="btn-link" aria-expanded="false" aria-controls="${p}meer-1">meer…</button><span class="${p}meer" id="${p}meer-1" hidden> U controleert de 21 punten en verzendt de aangifte zelf; de app verzendt nooit zonder uw bevestiging.</span></p>`),
    "De linkknop in een zin klapt de rest van de uitleg ter plaatse uit (220 ms) en heet daarna minder; aria-expanded en aria-controls volgen de stand."
  ),
  variant(
    "Alleen-icoon met tooltip",
    w("", `<div class="${p}rij-i">${tip("Afdrukken", "⎙", 1)}${tip("Downloaden als PDF", "⇩", 2)}${tip("Instellingen", "⚙", 3)}</div>`),
    "Bij aanwijzen of toetsenbordfocus komt de naam van de knop als tooltip op (160 ms). De naam staat alleen in aria-label (de tooltip is voor het oog en verborgen voor hulpsoftware, dus geen dubbele naam); Escape sluit de tooltip en de tooltip blijft aanwijsbaar."
  ),
  variant(
    "Gedrukt met vulling",
    w(`${p}vul`, `<div class="rij-knoppen"><button type="button" class="btn btn-secondary" aria-pressed="true">Open</button><button type="button" class="btn btn-secondary" aria-pressed="false">Betaald</button><button type="button" class="btn btn-secondary" aria-pressed="false">Vervallen</button></div>`),
    "Aanzetten laat de primaire vulling in 200 ms van links over de knop schuiven; uitzetten trekt haar terug. De stand staat in aria-pressed."
  ),
  variant(
    "Segment met glijdende markering",
    w(`${p}segw`, `<div class="${p}seg" role="group" aria-label="Weergave"><span class="${p}merk" aria-hidden="true"></span><button type="button" class="btn" aria-pressed="true">Lijst</button><button type="button" class="btn" aria-pressed="false">Kaarten</button><button type="button" class="btn" aria-pressed="false">Kalender</button></div>`),
    "Gedrukte knoppen als segmentkeuze: het witte vlak glijdt in 220 ms naar de gekozen knop, zoals de markering van Tabs en Keuzevelden."
  ),
  variant(
    "Rij tilt op",
    w(`${p}til`, `<button type="button" class="btn-rij"><strong>Factuur F-2026-014</strong><span class="muted">Vervalt over 3 dagen · € 1.210,00</span></button><button type="button" class="btn-rij"><strong>Factuur F-2026-015</strong><span class="muted">Betaald op 20-11-2026 · € 484,00</span></button>`),
    "Een klikbare rij tilt bij aanwijzen of focus één stap op met een zachte schaduw (160 ms). Voor kaarten en rijen die naar een detail gaan."
  ),
  variant(
    "Rij met pijl die meeschuift",
    w(`${p}pijlrij`, `<button type="button" class="btn-rij"><span><strong>Btw-aangifte 4e kwartaal</strong><span class="muted">Klaar om te controleren</span></span><span class="${p}pijl" aria-hidden="true">→</span></button><button type="button" class="btn-rij"><span><strong>Jaarafsluiting 2026</strong><span class="muted">Nog 4 stappen</span></span><span class="${p}pijl" aria-hidden="true">→</span></button>`),
    "De pijl achteraan schuift bij aanwijzen of focus een paar pixels mee en wijst de weg; de rij zelf blijft liggen. Voor lijsten in dichte schermen."
  ),
  variant(
    "Filterchips met vinkje",
    w(`${p}chips-w`, `<div class="${p}chips" role="group" aria-label="Status"><button type="button" class="btn btn-secondary" aria-pressed="true"><span class="${p}vink" aria-hidden="true">✓</span>Open</button><button type="button" class="btn btn-secondary" aria-pressed="false"><span class="${p}vink" aria-hidden="true">✓</span>Betaald</button><button type="button" class="btn btn-secondary" aria-pressed="false"><span class="${p}vink" aria-hidden="true">✓</span>Vervallen</button></div><p class="${p}telling" role="status">1 filter actief</p>`),
    "Een gedrukte chip krijgt een vinkje dat in 180 ms opkomt, zodat de stand niet alleen aan kleur hangt; een regel eronder noemt het aantal actieve filters."
  ),
];
