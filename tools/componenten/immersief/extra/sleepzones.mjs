// Aanvullende immersieve varianten van Sleepzones. Klassen: .im-x-sleepzones-
// Elke variant werkt ook met het toetsenbord (spatie pakt op, pijltjes verplaatsen, spatie zet neer).
import { variant } from "../runtime.mjs";

const p = "im-x-sleepzones-";
const zacht = "cubic-bezier(.2,.8,.2,1)";

export const css = `
.${p}zone { position: relative; width: 100%; max-width: 320px; min-width: 0; display: flex; flex-direction: column; gap: 8px; min-height: 100px; margin: 0; padding: 12px; border: 2px dashed var(--outline); border-radius: 8px; background: var(--surface-lowest); text-align: left; transition: border-color .4s ${zacht}, background-color .4s ${zacht}; }
.${p}zone.${p}over { border-color: var(--primary); background: var(--surface-low); }
.${p}item { position: relative; display: flex; align-items: center; gap: 8px; width: 100%; min-height: 44px; padding: 0 10px; border: 1px solid var(--outline-variant); border-radius: 6px; background: #fff; font: inherit; font-size: .88rem; color: var(--on-surface); text-align: left; cursor: grab; transition: transform .35s ${zacht}, box-shadow .35s ${zacht}, border-color .35s ${zacht}; }
.${p}item::before { content: "⋮⋮"; letter-spacing: -2px; color: var(--outline); font-size: .8rem; }
.${p}item:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${p}item[aria-pressed="true"] { transform: translateY(-2px) rotate(-1deg) scale(1.02); box-shadow: 0 10px 22px rgba(12,25,56,.16); border-color: var(--secondary); cursor: grabbing; z-index: 1; }
.${p}hint { margin: 0; font-size: .78rem; color: var(--on-surface-variant); }
.${p}twee { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(130px, 100%), 1fr)); gap: 10px; width: 100%; max-width: 360px; }
.${p}twee .${p}zone { max-width: none; }
.${p}twee h5 { margin: 0 0 2px; font-size: .78rem; color: var(--on-surface-variant); }
.${p}item.${p}sleept { opacity: .5; }
.${p}leeg { margin: auto 0; padding: 8px; border: 1px dashed var(--outline-variant); border-radius: 6px; text-align: center; font-size: .78rem; color: var(--on-surface-variant); }
.${p}zone:has(.${p}item) .${p}leeg { display: none; }
/* 3. Vol */
.${p}fout { margin: 0; color: var(--error); font-size: .82rem; opacity: 0; transform: translateY(-3px); transition: opacity .4s ease, transform .45s ${zacht}; }
.${p}vol.${p}nee .${p}fout { opacity: 1; transform: none; }
.${p}vol.${p}nee .${p}zone { animation: ${p}duw .5s ${zacht}; border-color: var(--kritiek-rand); }
@keyframes ${p}duw { 30% { transform: translateX(-3px); } 60% { transform: translateX(2px); } }
.${p}vak { display: grid; gap: 8px; width: 100%; max-width: 320px; }
.${p}vak > .btn { justify-self: start; }
/* 4. Toetsen */
.${p}toetsen { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; font-size: .78rem; color: var(--on-surface-variant); }
.${p}toetsen kbd { display: inline-grid; place-items: center; min-width: 28px; height: 26px; padding: 0 6px; border: 1px solid var(--outline-variant); border-bottom-width: 2px; border-radius: 5px; background: #fff; font: .72rem var(--mono); color: var(--on-surface); transition: transform .25s ${zacht}, background-color .3s ${zacht}, border-color .3s ${zacht}; }
.${p}toetsen kbd.${p}druk { transform: translateY(1px); background: var(--surface-container); border-color: var(--secondary); }
`;

export const js = `
(() => {
  const P = "${p}";
  const zeg = (el, t) => { const s = el.closest("." + P + "wrap").querySelector("[role=status]"); if (s) s.textContent = t; };
  const stil = matchMedia("(prefers-reduced-motion: reduce)");
  function flip(lijst, doe) {
    const items = [...lijst.querySelectorAll("." + P + "item")], voor = new Map(items.map((i) => [i, i.getBoundingClientRect().top]));
    doe();
    if (stil.matches) return;
    const na = items.map((i) => voor.get(i) - i.getBoundingClientRect().top);
    items.forEach((i, n) => { const d = na[n]; if (!d) return;
      i.animate([{ translate: "0 " + d + "px" }, { translate: "0 0" }], { duration: 380, easing: "cubic-bezier(.2,.8,.2,1)" }); });
  }
  document.addEventListener("keydown", (e) => {
    const it = e.target.closest && e.target.closest("." + P + "toets ." + P + "item");
    if (!it) return;
    const wrap = it.closest("." + P + "wrap"), kb = wrap.querySelector("[data-" + P + "k='" + (e.key === " " ? "Spatie" : e.key) + "']");
    if (kb) { kb.classList.add(P + "druk"); setTimeout(() => kb.classList.remove(P + "druk"), 220); }
    const op = it.getAttribute("aria-pressed") === "true";
    if (e.key === " " || e.key === "Enter") { e.preventDefault(); it.setAttribute("aria-pressed", String(!op)); zeg(it, (op ? "Neergezet: " : "Opgepakt: ") + it.textContent + (op ? "" : ". Gebruik pijl omhoog of omlaag.")); }
    else if (op && (e.key === "ArrowUp" || e.key === "ArrowDown")) {
      e.preventDefault();
      const lijst = it.parentElement, buur = e.key === "ArrowUp" ? it.previousElementSibling : it.nextElementSibling;
      if (!buur || !buur.classList.contains(P + "item")) return;
      flip(lijst, () => { e.key === "ArrowUp" ? lijst.insertBefore(it, buur) : lijst.insertBefore(buur, it); });
      it.focus({ preventScroll: true });
      const pos = [...lijst.querySelectorAll("." + P + "item")].indexOf(it) + 1;
      zeg(it, it.textContent + " staat nu op plek " + pos + ".");
    } else if (e.key === "Escape" && op) { it.setAttribute("aria-pressed", "false"); zeg(it, "Verplaatsen geannuleerd."); }
  });
  // Echte sleepbeweging tussen twee zones; Enter verplaatst ook.
  let sleep = null;
  document.addEventListener("dragstart", (e) => { const it = e.target.closest && e.target.closest("." + P + "duo ." + P + "item"); if (!it) return; sleep = it; it.classList.add(P + "sleept"); e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", it.textContent); });
  document.addEventListener("dragend", () => { if (sleep) { const d = sleep.closest("." + P + "duo"); sleep.classList.remove(P + "sleept"); if (d) d.querySelectorAll("." + P + "over").forEach((z) => z.classList.remove(P + "over")); } sleep = null; });
  document.addEventListener("dragover", (e) => { const z = sleep && e.target.closest && e.target.closest("." + P + "duo ." + P + "zone"); if (z) { e.preventDefault(); z.classList.add(P + "over"); } });
  document.addEventListener("dragleave", (e) => { const z = e.target.closest && e.target.closest("." + P + "duo ." + P + "zone"); if (z && !z.contains(e.relatedTarget)) z.classList.remove(P + "over"); });
  document.addEventListener("drop", (e) => { const z = sleep && e.target.closest && e.target.closest("." + P + "duo ." + P + "zone"); if (!z) return; e.preventDefault(); z.classList.remove(P + "over"); z.appendChild(sleep); zeg(z, sleep.textContent + " staat nu in " + z.getAttribute("aria-label") + "."); });
  document.addEventListener("click", (e) => {
    const it = e.target.closest && e.target.closest("." + P + "duo ." + P + "item");
    if (it) { const zones = [...it.closest("." + P + "duo").querySelectorAll("." + P + "zone")], doel = zones.find((z) => !z.contains(it)); if (doel) { doel.appendChild(it); it.focus({ preventScroll: true }); } if (doel) zeg(it, it.textContent + " staat nu in " + doel.getAttribute("aria-label") + "."); }
    const v = e.target.closest && e.target.closest("[data-" + P + "voeg]");
    if (v) { const w = v.closest("." + P + "vol"); w.classList.remove(P + "nee"); void w.offsetWidth; w.classList.add(P + "nee"); const f = w.querySelector("." + P + "fout"); if (f) f.textContent = "Alle plekken zijn bezet. Haal eerst een regel weg."; }
  });
  document.addEventListener("im-herspeel", (e) => e.target.querySelectorAll("." + P + "vol").forEach((w) => { w.classList.remove(P + "nee"); const f = w.querySelector("." + P + "fout"); if (f) f.textContent = ""; }));
})();
`;

const item = (t, extra = "", druk = ' aria-pressed="false"') => `<button type="button" class="${p}item"${druk}${extra}>${t}</button>`;
const sleep = (t) => item(t, ' draggable="true"', "");

export const varianten = [
  variant(
    "Volgorde met het toetsenbord",
    `<div class="${p}wrap ${p}vak"><div role="group" class="${p}zone ${p}toets" aria-label="Volgorde van rapportregels">${item("Omzet")}${item("Kosten")}${item("Resultaat")}</div><p class="${p}hint" role="status" aria-live="polite">Focus een regel, spatie pakt op, pijltjes verplaatsen, spatie zet neer.</p></div>`,
    "Een opgepakte regel komt zacht los van de lijst (schaduw, lichte kanteling); verplaatsen schuift de andere regels vloeiend mee in plaats van te springen, en elke stap wordt voorgelezen. Voor de toestanden Gevuld en Toetsenbord."
  ),
  variant(
    "Slepen tussen twee zones",
    `<div class="${p}wrap ${p}twee ${p}duo"><div><h5 id="${p}h1">Beschikbaar</h5><div role="group" class="${p}zone" aria-label="Beschikbaar" aria-describedby="${p}h1">${sleep("Resultaat")}${sleep("Btw")}<div class="${p}leeg" aria-hidden="true">Leeg</div></div></div><div><h5 id="${p}h2">In rapport</h5><div role="group" class="${p}zone" aria-label="In rapport" aria-describedby="${p}h2">${sleep("Omzet")}${sleep("Kosten")}<div class="${p}leeg" aria-hidden="true">Sleep hier een item naartoe</div></div></div><p class="${p}hint" role="status" aria-live="polite" style="grid-column:1/-1">Sleep een item, of klik of druk op Enter om het naar de andere zone te zetten.</p></div>`,
    "Echte sleepbeweging: de zone onder de aanwijzer kleurt zacht in en het gesleepte item wordt half doorzichtig. Klik of Enter verplaatst ook, zodat het zonder muis werkt. Voor de toestand Actief slepen."
  ),
  variant(
    "Volle zone met zachte weigering",
    `<div class="${p}wrap ${p}vak ${p}vol"><div role="group" class="${p}zone" aria-label="Rapportregels, maximaal drie">${item("Omzet")}${item("Kosten")}${item("Resultaat")}</div><p class="${p}fout" role="status" aria-live="polite"></p><button type="button" class="btn btn-secondary" data-${p}voeg>Btw toevoegen</button></div>`,
    "Een item toevoegen aan een volle zone geeft een kleine duw, een rode rand en een foutregel die rustig inschuift; er verdwijnt niets. Voor de toestand Vol."
  ),
  variant(
    "Toetsen die meedrukken",
    `<div class="${p}wrap ${p}vak"><div role="group" class="${p}zone ${p}toets" aria-label="Volgorde van kolommen">${item("Datum")}${item("Omschrijving")}${item("Bedrag")}</div><div class="${p}toetsen"><kbd data-${p}k="Spatie">Spatie</kbd>oppakken<kbd data-${p}k="ArrowUp">↑</kbd><kbd data-${p}k="ArrowDown">↓</kbd>verplaatsen<kbd data-${p}k="Escape">Esc</kbd>annuleren</div><p class="${p}hint" role="status" aria-live="polite"></p></div>`,
    "Onder de zone staan de toetsen; elke toets die je indrukt, drukt op het scherm zichtbaar mee. Zo leer je de bediening zonder handleiding. Voor de toestand Toetsenbord."
  ),
];
