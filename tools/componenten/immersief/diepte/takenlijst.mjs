// Takenlijst met diepte: twee varianten op .tasks/.task (task-head, task-check, task-title, task-desc, badge).
import { diepte } from "../runtime.mjs";

export const css = `
.im-d-takenlijst-pod {
  --im-d-takenlijst-grond: light-dark(var(--surface-low), var(--surface-lowest));
  --im-d-takenlijst-vlak1: light-dark(var(--surface-lowest), var(--surface-high));
  --im-d-takenlijst-vel: light-dark(var(--surface-lowest), var(--surface-low));
  --im-d-takenlijst-vlak3: light-dark(var(--surface-lowest), var(--surface-high));
  --im-d-takenlijst-rand: light-dark(transparent, color-mix(in srgb, var(--on-surface) 14%, transparent));
  --im-d-takenlijst-kuil: light-dark(rgba(15,42,92,.10), rgba(0,0,0,.45));
  width: 100%; max-width: 340px; min-width: 0; padding: 8px 6px 26px; }
.im-d-takenlijst-pod ul { list-style: none; margin: 0; padding: 0; }
/* 1. Taakkaarten op hoogteniveaus: open taken liggen boven, afgevinkte taken zakken in de goot */
.im-d-takenlijst-goot { display: grid; gap: 8px; padding: 8px; border-radius: 12px; background: var(--im-d-takenlijst-grond); border: 1px solid var(--outline-variant); box-shadow: inset 0 2px 3px var(--im-d-takenlijst-kuil), inset 0 1px 1px var(--im-d-takenlijst-kuil); }
.im-d-takenlijst-kaart { position: relative; isolation: isolate; display: block; min-width: 0; padding: 4px 12px 8px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--im-d-takenlijst-vlak1);
  box-shadow: 0 1px 2px rgba(15,42,92,.12), 0 1px 3px rgba(15,42,92,.10), inset 0 1px 0 var(--im-d-takenlijst-rand);
  transition: transform .3s cubic-bezier(.2,.8,.2,1), background-color .3s, border-color .3s; }
.im-d-takenlijst-kaart::after { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit; pointer-events: none; opacity: 0; transition: opacity .3s cubic-bezier(.2,.8,.2,1);
  box-shadow: 0 2px 4px rgba(15,42,92,.12), 0 4px 12px rgba(15,42,92,.14); }
.im-d-takenlijst-kaart:hover, .im-d-takenlijst-kaart:focus-within { transform: translateY(-2px); border-color: var(--secondary); }
.im-d-takenlijst-kaart:hover::after, .im-d-takenlijst-kaart:focus-within::after { opacity: 1; }
.im-d-takenlijst-kaart .task-head { min-width: 0; }
.im-d-takenlijst-kaart .task-check { min-width: 0; flex: 1 1 8em; }
.im-d-takenlijst-kaart .task-check input { flex: none; accent-color: var(--succes-tekst); }
.im-d-takenlijst-kaart .task-check:focus-within { outline: none; }
.im-d-takenlijst-kaart .task-check input:focus-visible { outline: 3px solid var(--secondary); outline-offset: 3px; }
.im-d-takenlijst-kaart .task-title { overflow-wrap: normal; hyphens: manual; }
.im-d-takenlijst-kaart .task-desc { margin: 0 0 0 28px; }
.im-d-takenlijst-kaart.im-d-takenlijst-klaar { transform: none; background: var(--im-d-takenlijst-grond); border-color: var(--outline-variant); box-shadow: inset 0 2px 3px var(--im-d-takenlijst-kuil), inset 0 1px 1px var(--im-d-takenlijst-kuil); }
.im-d-takenlijst-kaart.im-d-takenlijst-klaar::after { opacity: 0; }
.im-d-takenlijst-kaart.im-d-takenlijst-klaar .task-title { color: var(--on-surface-variant); text-decoration: line-through; text-decoration-color: var(--outline); }
.im-d-takenlijst-kaart.im-d-takenlijst-demo { animation: im-d-takenlijst-til 3s cubic-bezier(.2,.8,.2,1) .5s 1 both; }
.im-d-takenlijst-kaart.im-d-takenlijst-demo::after { animation: im-d-takenlijst-schaduw 3s cubic-bezier(.2,.8,.2,1) .5s 1 both; }
@keyframes im-d-takenlijst-til { 0%, 100% { transform: none; } 25%, 60% { transform: translateY(-2px); } }
@keyframes im-d-takenlijst-schaduw { 0%, 100% { opacity: 0; } 25%, 60% { opacity: 1; } }
/* 2. Detailpaneel dat over de lijst schuift */
.im-d-takenlijst-blad { position: relative; isolation: isolate; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--im-d-takenlijst-vel); padding: 4px 10px 6px;
  box-shadow: 0 2px 4px rgba(15,42,92,.12), 0 4px 12px rgba(15,42,92,.14), inset 0 1px 0 var(--im-d-takenlijst-rand); }
.im-d-takenlijst-rij { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 8px; min-height: 48px; padding: 2px 0; border-bottom: 1px solid var(--outline-variant); }
.im-d-takenlijst-rij:last-child { border-bottom: 0; }
.im-d-takenlijst-rij .task-desc { flex: 1 0 100%; margin: 0 0 4px; }
.im-d-takenlijst-rij > .task-title { flex: 1 1 8em; min-width: 0; overflow-wrap: normal; hyphens: manual; }
.im-d-takenlijst-rij .badge { flex: none; }
.im-d-takenlijst-knop { position: relative; min-width: 44px; min-height: 44px; padding: 0 10px; border: 0; border-radius: 8px; background: transparent; font: inherit; font-size: .84rem; font-weight: 600; color: var(--primary); cursor: pointer; }
.im-d-takenlijst-knop:hover { background: var(--surface-low); }
.im-d-takenlijst-knop[aria-expanded="true"] { background: var(--surface-low); }
.im-d-takenlijst-knop:focus-visible, .im-d-takenlijst-sluit:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.im-d-takenlijst-sluier { position: absolute; inset: 0; z-index: 1; border-radius: inherit; background: rgba(15,42,92,.16); }
.im-d-takenlijst-sluier[hidden], .im-d-takenlijst-paneel[hidden] { display: none; }
.im-d-takenlijst-paneel { position: absolute; z-index: 2; left: 8px; right: 8px; bottom: 8px; min-width: 0; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--im-d-takenlijst-vlak3); max-height: calc(100% - 16px); overflow: auto;
  box-shadow: 0 4px 8px rgba(15,42,92,.12), 0 12px 28px rgba(15,42,92,.16), inset 0 1px 0 var(--im-d-takenlijst-rand); }
.im-d-takenlijst-paneel:focus { outline: none; }
.im-d-takenlijst-paneel h4 { margin: 0 0 4px; font-size: .95rem; overflow-wrap: normal; hyphens: manual; }
.im-d-takenlijst-paneel p { margin: 0 0 8px; font-size: .84rem; color: var(--on-surface-variant); }
.im-d-takenlijst-sluit { position: relative; min-width: 44px; min-height: 44px; padding: 0 14px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); font: inherit; font-size: .84rem; font-weight: 600; color: var(--on-surface); cursor: pointer; }
.im-d-takenlijst-paneel:not([hidden]) { animation: im-d-takenlijst-op .32s cubic-bezier(.2,.8,.2,1) both; }
.im-d-takenlijst-sluier:not([hidden]) { animation: im-d-takenlijst-in .32s ease-out both; }
@keyframes im-d-takenlijst-op { from { opacity: 0; transform: translateY(14px) scale(.98); } }
@keyframes im-d-takenlijst-in { from { opacity: 0; } }
/* Donker thema: de schaduw valt weg, dus de hoogte zit in lichtere vlakken en een lichte bovenrand */
:root[data-theme="dark"] .im-d-takenlijst-kaart:not(.im-d-takenlijst-klaar), :root[data-theme="dark"] .im-d-takenlijst-blad, :root[data-theme="dark"] .im-d-takenlijst-paneel { border-color: var(--outline); }
:root[data-theme="dark"] .im-d-takenlijst-kaart:hover, :root[data-theme="dark"] .im-d-takenlijst-kaart:focus-within { border-color: var(--secondary); }
:root[data-theme="dark"] .im-d-takenlijst-sluier { background: rgba(0,0,0,.4); }
@media (prefers-reduced-motion: reduce) { .im-d-takenlijst-kaart, .im-d-takenlijst-kaart::after { transition: none; } .im-d-takenlijst-demo, .im-d-takenlijst-demo::after, .im-d-takenlijst-paneel, .im-d-takenlijst-sluier { animation: none !important; } }
`;

export const js = `
(() => {
  // 1. Afvinken: de kaart zakt in de goot; label en doorhaling noemen de status, niet alleen de schaduw.
  const zet = (kaart, klaar) => {
    kaart.classList.toggle("im-d-takenlijst-klaar", klaar);
    const c = kaart.querySelector("input");
    if (c) c.checked = klaar;
    const b = kaart.querySelector(".badge");
    if (b) {
      b.textContent = klaar ? "Klaar" : kaart.dataset.openTekst;
      b.className = "badge badge-" + (klaar ? "succes" : kaart.dataset.openToon);
    }
  };
  document.addEventListener("change", (e) => {
    const c = e.target;
    if (!c.matches || !c.matches(".im-d-takenlijst-kaart .task-check input")) return;
    const kaart = c.closest(".im-d-takenlijst-kaart");
    kaart.classList.remove("im-d-takenlijst-demo");
    zet(kaart, c.checked);
  });
  // 2. Detailpaneel (modaal): sluier, lijst inert, focusval; Escape, de sluier of Sluiten sluit en geeft de focus terug.
  const sluit = (fig) => {
    const p = fig.querySelector(".im-d-takenlijst-paneel");
    if (!p || p.hidden) return;
    p.hidden = true;
    fig.querySelector(".im-d-takenlijst-sluier").hidden = true;
    fig.querySelector(".im-d-takenlijst-blad ul").inert = false;
    const knop = fig.querySelector('.im-d-takenlijst-knop[aria-expanded="true"]');
    fig.querySelectorAll(".im-d-takenlijst-knop").forEach((k) => k.setAttribute("aria-expanded", "false"));
    if (knop) knop.focus({ preventScroll: true });
  };
  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest(".im-d-takenlijst-knop, .im-d-takenlijst-sluit, .im-d-takenlijst-sluier");
    if (!t) return;
    const fig = t.closest("figure");
    if (t.matches(".im-d-takenlijst-knop")) {
      const p = fig.querySelector(".im-d-takenlijst-paneel");
      fig.querySelectorAll(".im-d-takenlijst-knop").forEach((k) => k.setAttribute("aria-expanded", String(k === t)));
      p.querySelector("h4").textContent = t.dataset.titel;
      p.querySelector(".im-d-takenlijst-uitleg").textContent = t.dataset.uitleg;
      fig.querySelector(".im-d-takenlijst-blad ul").inert = true;
      p.hidden = false;
      fig.querySelector(".im-d-takenlijst-sluier").hidden = false;
      p.querySelector(".im-d-takenlijst-sluit").focus({ preventScroll: true });
    } else {
      sluit(fig);
    }
  });
  document.addEventListener("keydown", (e) => {
    const open = document.querySelectorAll(".im-d-takenlijst-paneel:not([hidden])");
    if (!open.length) return;
    if (e.key === "Escape") { e.stopPropagation(); open.forEach((p) => sluit(p.closest("figure"))); return; }
    if (e.key === "Tab") {
      // Focusval: het paneel heeft één bedienbaar element, de focus blijft daar.
      const p = e.target.closest && e.target.closest(".im-d-takenlijst-paneel");
      if (p) { e.preventDefault(); p.querySelector(".im-d-takenlijst-sluit").focus({ preventScroll: true }); }
      else if (e.target === document.body) { e.preventDefault(); open[0].querySelector(".im-d-takenlijst-sluit").focus({ preventScroll: true }); }
    }
  });
  document.addEventListener("im-herspeel", (e) => {
    sluit(e.target);
    e.target.querySelectorAll(".im-d-takenlijst-kaart").forEach((k) => zet(k, k.dataset.begin === "klaar"));
    const eerste = e.target.querySelector(".im-d-takenlijst-kaart");
    if (eerste) { eerste.classList.remove("im-d-takenlijst-demo"); void eerste.offsetWidth; eerste.classList.add("im-d-takenlijst-demo"); }
  });
})();
`;

const kaart = (titel, tekst, toon, status, klaar, demo = false) =>
  `<li class="task im-d-takenlijst-kaart${klaar ? " im-d-takenlijst-klaar" : ""}${demo ? " im-d-takenlijst-demo" : ""}" data-begin="${klaar ? "klaar" : "open"}" data-open-tekst="${klaar ? "Open" : status}" data-open-toon="${klaar ? "aandacht" : toon}"><div style="flex:1;min-width:0"><div class="task-head"><label class="task-check"><input type="checkbox"${klaar ? " checked" : ""}><span class="task-title">${titel}</span></label><span class="badge badge-${toon}">${status}</span></div><p class="task-desc">${tekst}</p></div></li>`;

const rij = (titel, kort, tekst, toon, status) =>
  `<li class="im-d-takenlijst-rij"><span class="task-title">${titel}</span><span class="badge badge-${toon}">${status}</span><p class="task-desc">${kort}</p><button type="button" class="im-d-takenlijst-knop" aria-expanded="false" aria-controls="im-d-takenlijst-paneel" aria-label="Details van ${titel}" data-titel="${titel}" data-uitleg="${tekst}">Details</button></li>`;

export const varianten = [
  diepte(
    "Taakkaarten op hoogteniveaus",
    `<div class="im-d-takenlijst-pod"><ul class="im-d-takenlijst-goot" aria-label="Taken">${kaart("Btw-aangifte controleren", "De aangifte is nog niet verzonden.", "aandacht", "Open", false, true)}${kaart("Grootboek bijwerken", "De mutaties van deze maand zijn verwerkt.", "succes", "Klaar", true)}${kaart("Jaarrekening opstellen", "Wacht op de accountant.", "info", "Bezig", false)}</ul></div>`,
    "Elke open taak ligt als kaart boven in een verdiepte goot met een fijne binnenschaduw bovenaan. Bij aanwijzen of focus komt de kaart 2 px omhoog met een bredere schaduw; een afgevinkte taak zakt in de goot, wordt doorgestreept en krijgt het label Klaar. Haal je het vinkje weg, dan komt de kaart weer omhoog en toont het label de oorspronkelijke status. De hogere schaduw staat vooraf op een pseudo-element, alleen transform en opacity bewegen. Label en doorhaling noemen de status, dus de diepte is nooit het enige teken. Gebruik dit voor een takenlijst waar je werk wilt zien wegzakken naarmate het klaar is.",
  ),
  diepte(
    "Detailpaneel over de lijst",
    `<div class="im-d-takenlijst-pod"><div class="im-d-takenlijst-blad"><ul aria-label="Taken">${rij("Btw-aangifte controleren", "De aangifte is nog niet verzonden.", "De aangifte is nog niet verzonden. Controleer de rubrieken en bevestig zelf het verzenden.", "aandacht", "Open")}${rij("Grootboek bijwerken", "De mutaties zijn verwerkt.", "De mutaties van deze maand zijn verwerkt.", "succes", "Klaar")}${rij("Jaarrekening opstellen", "Wacht op de accountant.", "De accountant moet de cijfers nog nalopen voordat de jaarrekening definitief is.", "info", "Bezig")}</ul><div class="im-d-takenlijst-sluier" hidden></div><section id="im-d-takenlijst-paneel" class="im-d-takenlijst-paneel" role="dialog" aria-modal="true" aria-labelledby="im-d-takenlijst-kop" tabindex="-1" hidden><h4 id="im-d-takenlijst-kop">Taak</h4><p class="im-d-takenlijst-uitleg"></p><button type="button" class="im-d-takenlijst-sluit">Sluiten</button></section></div></div>`,
    "De lijst ligt als vel op het tweede hoogteniveau. Kies Details bij een taak: een getinte sluier valt over de lijst en een paneel met een brede, zachte schaduw schuift er overheen. Het paneel is modaal: de lijst is niet bedienbaar, de focus blijft in het paneel en Escape, de sluier of Sluiten sluit het en geeft de focus terug aan de knop. Alleen transform en opacity bewegen. Gebruik dit voor een lijst met meer uitleg per taak, zonder naar een ander scherm te gaan.",
  ),
];
