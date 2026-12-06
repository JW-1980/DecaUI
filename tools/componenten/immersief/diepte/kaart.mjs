// Kaart met diepte: twee varianten op .card (card-head, big-amount, muted) met dezelfde maat.
import { diepte } from "../runtime.mjs";

export const css = `
.im-d-kaart-pod { width: 100%; max-width: 300px; min-width: 0; padding: 8px 6px 26px; }
/* 1. Hoogteniveaus: rust (niveau 1), aanwijzen of focus (niveau 3), ingedrukt (niveau 1, 1 px lager) */
button.im-d-kaart-niv { display: block; width: 100%; max-width: 300px; min-width: 0; text-align: left; font: inherit; color: inherit; cursor: pointer; isolation: isolate; overflow-wrap: normal; hyphens: manual;
  box-shadow: 0 1px 2px rgba(15,42,92,.12), 0 1px 3px rgba(15,42,92,.10);
  transition: transform .3s cubic-bezier(.2,.8,.2,1), border-color .3s; }
button.im-d-kaart-niv > span { display: block; min-width: 0; }
button.im-d-kaart-niv::after { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit; pointer-events: none; opacity: 0; transition: opacity .3s cubic-bezier(.2,.8,.2,1);
  box-shadow: 0 4px 8px rgba(15,42,92,.12), 0 12px 28px rgba(15,42,92,.16); }
button.im-d-kaart-niv .card-head { display: flex; }
button.im-d-kaart-niv .im-d-kaart-titel { font-size: 1rem; font-weight: 700; }
button.im-d-kaart-niv .big-amount { white-space: nowrap; }
button.im-d-kaart-niv .muted { margin: 4px 0 0; }
.im-d-kaart-niveau { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 10px; font-size: .78rem; font-weight: 600; color: var(--primary); }
.im-d-kaart-niveau > span:not(.badge) { display: none; }
.im-d-kaart-niveau > span.im-d-kaart-n1 { display: inline; }
.im-d-kaart-niveau .badge { display: inline-flex; }
.im-d-kaart-niveau .badge { margin-left: auto; }
.im-d-kaart-niveau .badge[hidden] { display: none; }
button.im-d-kaart-niv:hover, button.im-d-kaart-niv:focus-visible { transform: translateY(-3px); border-color: var(--secondary); }
button.im-d-kaart-niv:hover::after, button.im-d-kaart-niv:focus-visible::after { opacity: 1; }
button.im-d-kaart-niv:hover .im-d-kaart-n1, button.im-d-kaart-niv:focus-visible .im-d-kaart-n1 { display: none; }
button.im-d-kaart-niv:hover .im-d-kaart-n3, button.im-d-kaart-niv:focus-visible .im-d-kaart-n3 { display: inline; }
button.im-d-kaart-niv:active { transform: translateY(1px); box-shadow: 0 1px 1px rgba(15,42,92,.14), 0 1px 2px rgba(15,42,92,.08); border-color: var(--primary); }
button.im-d-kaart-niv:active::after { opacity: 0; transition: none; }
button.im-d-kaart-niv:active .im-d-kaart-n3, button.im-d-kaart-niv:active .im-d-kaart-n1 { display: none; }
button.im-d-kaart-niv:active .im-d-kaart-n0 { display: inline; }
button.im-d-kaart-niv:focus-visible { outline: 3px solid var(--secondary); outline-offset: 3px; }
button.im-d-kaart-niv[aria-pressed="true"] { border-color: var(--primary); background: var(--surface-low); }
/* Voorbeeld in beeld: een keer omhoog, indrukken en terugzakken */
.im-d-kaart-niv.im-d-kaart-demo { animation: im-d-kaart-til 3.2s cubic-bezier(.2,.8,.2,1) .5s 1 backwards; }
.im-d-kaart-niv.im-d-kaart-demo::after { animation: im-d-kaart-schaduw 3.2s cubic-bezier(.2,.8,.2,1) .5s 1 backwards; }
@keyframes im-d-kaart-til { 0%, 100% { transform: none; } 25%, 50% { transform: translateY(-3px); } 62%, 72% { transform: translateY(1px); } }
@keyframes im-d-kaart-schaduw { 0%, 100% { opacity: 0; } 25%, 50% { opacity: 1; } 60%, 75% { opacity: 0; } }
/* 2. Verdiepte inhoudszone op een stapel vellen */
.im-d-kaart-stapel { position: relative; width: 100%; max-width: 300px; isolation: isolate; }
.im-d-kaart-stapel::before, .im-d-kaart-stapel::after { content: ""; position: absolute; left: 0; right: 0; top: 8px; bottom: -8px; z-index: -1; border-radius: 10px; border: 1px solid var(--outline-variant); background: var(--surface-low); }
.im-d-kaart-stapel::before { left: 12px; right: 12px; top: 16px; bottom: -16px; z-index: -2; background: var(--surface); box-shadow: 0 2px 4px rgba(15,42,92,.08), 0 6px 14px rgba(15,42,92,.08); }
.im-d-kaart-stapel::after { left: 6px; right: 6px; box-shadow: 0 1px 2px rgba(15,42,92,.10), 0 3px 8px rgba(15,42,92,.08); }
.im-d-kaart-blad { position: relative; z-index: 1; min-width: 0; box-shadow: 0 2px 4px rgba(15,42,92,.12), 0 4px 12px rgba(15,42,92,.14); overflow-wrap: normal; hyphens: manual; }
.im-d-kaart-blad .big-amount { white-space: nowrap; }
.im-d-kaart-put { margin: 12px 0 0; padding: 4px; display: grid; gap: 2px; list-style: none; border-radius: 8px; background: var(--surface-low); border: 1px solid var(--outline-variant); box-shadow: inset 0 2px 3px rgba(15,42,92,.10), inset 0 1px 1px rgba(15,42,92,.08); }
.im-d-kaart-put li { display: block; }
.im-d-kaart-rij { position: relative; display: flex; align-items: center; justify-content: space-between; gap: 8px; width: 100%; min-height: 44px; padding: 0 10px; border: 1px solid transparent; border-radius: 6px; background: transparent; font: inherit; font-size: .86rem; color: inherit; text-align: left; cursor: pointer; isolation: isolate; transition: transform .3s cubic-bezier(.2,.8,.2,1), background-color .3s; }
.im-d-kaart-rij > span:first-child { min-width: 0; white-space: nowrap; }
.im-d-kaart-rij .im-d-kaart-bedrag { white-space: nowrap; font-variant-numeric: tabular-nums; font-weight: 600; }
.im-d-kaart-rij::after { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit; pointer-events: none; opacity: 0; transition: opacity .3s cubic-bezier(.2,.8,.2,1); box-shadow: 0 1px 2px rgba(15,42,92,.10), 0 2px 8px rgba(15,42,92,.12); }
.im-d-kaart-rij:hover, .im-d-kaart-rij:focus-visible, .im-d-kaart-rij[aria-pressed="true"] { background: var(--surface-lowest); border-color: var(--outline-variant); transform: translateY(-1px); }
.im-d-kaart-rij:hover::after, .im-d-kaart-rij:focus-visible::after, .im-d-kaart-rij[aria-pressed="true"]::after { opacity: 1; }
.im-d-kaart-rij:focus-visible { outline: 3px solid var(--secondary); outline-offset: 1px; }
.im-d-kaart-rij[aria-pressed="true"] { border-color: var(--primary); }
.im-d-kaart-rij .im-d-kaart-vink { display: none; color: var(--primary); font-weight: 700; margin-right: 4px; }
.im-d-kaart-rij[aria-pressed="true"] .im-d-kaart-vink { display: inline; }
.im-d-kaart-status { margin: 10px 0 0; min-height: 1.3em; font-size: .8rem; color: var(--on-surface-variant); }
.im-d-kaart-stapel.im-d-kaart-demo .im-d-kaart-blad { animation: im-d-kaart-blad .9s cubic-bezier(.2,.8,.2,1) both; }
.im-d-kaart-stapel.im-d-kaart-demo::after { animation: im-d-kaart-achter .9s cubic-bezier(.2,.8,.2,1) both; }
.im-d-kaart-stapel.im-d-kaart-demo::before { animation: im-d-kaart-achter .9s cubic-bezier(.2,.8,.2,1) .08s both; }
@keyframes im-d-kaart-blad { from { opacity: 0; transform: translateY(8px); } }
@keyframes im-d-kaart-achter { from { opacity: 0; transform: translateY(-6px); } }
/* Donker thema: de schaduw valt weg, dus de hoogte blijft zichtbaar als lichtere rand */
:root[data-theme="dark"] .im-d-kaart-blad, :root[data-theme="dark"] .im-d-kaart-niv { border-color: var(--outline); }
:root[data-theme="dark"] .im-d-kaart-niv { background: var(--surface-low); }
:root[data-theme="dark"] .im-d-kaart-niv:hover, :root[data-theme="dark"] .im-d-kaart-niv:focus-visible { border-color: var(--secondary); background: var(--surface-container); }
:root[data-theme="dark"] .im-d-kaart-niv[aria-pressed="true"] { background: var(--surface-container); border-color: var(--primary); }
:root[data-theme="dark"] .im-d-kaart-rij:hover, :root[data-theme="dark"] .im-d-kaart-rij:focus-visible, :root[data-theme="dark"] .im-d-kaart-rij[aria-pressed="true"] { border-color: var(--outline); }
:root[data-theme="dark"] .im-d-kaart-rij[aria-pressed="true"] { border-color: var(--primary); }
@media (prefers-reduced-motion: reduce) { .im-d-kaart-niv, .im-d-kaart-niv::after, .im-d-kaart-rij, .im-d-kaart-rij::after { transition: none; } .im-d-kaart-demo, .im-d-kaart-demo::before, .im-d-kaart-demo::after, .im-d-kaart-demo .im-d-kaart-blad { animation: none; } }
`;

export const js = `
(() => {
  // 1. Kaart die je kunt selecteren: de tekst meldt het niveau en de selectie, niet alleen de schaduw.
  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest("button.im-d-kaart-niv");
    if (!k) return;
    const aan = k.getAttribute("aria-pressed") !== "true";
    k.setAttribute("aria-pressed", String(aan));
    const badge = k.querySelector(".badge");
    if (badge) badge.hidden = !aan;
  });
  // 2. Regels in de verdiepte zone: een regel komt omhoog als hij gekozen is.
  const toelichting = { "F-2026-001": "Gekozen: F-2026-001, vervalt op 3 december.", "F-2026-002": "Gekozen: F-2026-002, vervalt op 18 december." };
  document.addEventListener("click", (e) => {
    const r = e.target.closest && e.target.closest(".im-d-kaart-rij");
    if (!r) return;
    const stapel = r.closest(".im-d-kaart-stapel");
    const rijen = stapel.querySelectorAll(".im-d-kaart-rij");
    const aan = r.getAttribute("aria-pressed") !== "true";
    rijen.forEach((x) => x.setAttribute("aria-pressed", String(x === r && aan)));
    stapel.querySelector(".im-d-kaart-status").textContent = aan ? toelichting[r.dataset.nr] : "";
  });
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll(".im-d-kaart-demo").forEach((el) => { el.classList.remove("im-d-kaart-demo"); void el.offsetWidth; el.classList.add("im-d-kaart-demo"); });
    e.target.querySelectorAll("button.im-d-kaart-niv").forEach((k) => { k.setAttribute("aria-pressed", "false"); const b = k.querySelector(".badge"); if (b) b.hidden = true; });
    e.target.querySelectorAll(".im-d-kaart-rij").forEach((x) => x.setAttribute("aria-pressed", "false"));
    e.target.querySelectorAll(".im-d-kaart-status").forEach((s) => { s.textContent = ""; });
  });
})();
`;

export const varianten = [
  diepte(
    "Hoogteniveaus",
    `<div class="im-d-kaart-pod"><button type="button" class="card im-d-kaart-niv im-d-kaart-demo" aria-pressed="false"><span class="card-head"><span class="im-d-kaart-titel">Openstaand</span></span><span class="big-amount">€&nbsp;12.450,00</span><span class="muted">Debiteuren ouder dan 30 dagen</span><span class="im-d-kaart-niveau"><span aria-hidden="true" class="im-d-kaart-n1">Niveau 1, in rust</span><span aria-hidden="true" class="im-d-kaart-n3">Niveau 3, opgetild</span><span aria-hidden="true" class="im-d-kaart-n0">Ingedrukt</span><span class="badge badge-info" hidden>Geselecteerd</span></span></button></div>`,
    "De kaart ligt in rust op niveau 1 met een korte contactschaduw en een zachte omgevingsschaduw. Bij aanwijzen of focus komt hij 3 px omhoog en verschijnt de brede schaduw van niveau 3; bij indrukken zakt hij terug. De hogere schaduw staat vooraf op een pseudo-element, alleen transform en opacity bewegen. De tekst in de kaart noemt het niveau en een selectie krijgt het label Geselecteerd, dus de diepte is nooit het enige teken. Gebruik dit voor kaarten die je kunt kiezen of openen.",
  ),
  diepte(
    "Verdiepte inhoudszone",
    `<div class="im-d-kaart-pod"><div class="im-d-kaart-stapel im-d-kaart-demo"><section class="card im-d-kaart-blad" aria-labelledby="im-d-kaart-kop"><div class="card-head"><h4 id="im-d-kaart-kop">Facturen</h4></div><p class="big-amount">€&nbsp;2.190,00</p><p class="muted" style="margin:4px 0 0">Twee open facturen</p><ul class="im-d-kaart-put" aria-label="Facturen"><li><button type="button" class="im-d-kaart-rij" aria-pressed="false" data-nr="F-2026-001"><span><span class="im-d-kaart-vink" aria-hidden="true">✓</span>F-2026-001</span><span class="im-d-kaart-bedrag">€&nbsp;1.210,00</span></button></li><li><button type="button" class="im-d-kaart-rij" aria-pressed="false" data-nr="F-2026-002"><span><span class="im-d-kaart-vink" aria-hidden="true">✓</span>F-2026-002</span><span class="im-d-kaart-bedrag">€&nbsp;980,00</span></button></li></ul><p class="im-d-kaart-status" role="status"></p></section></div></div>`,
    "Het blad ligt op een stapel van twee vellen en heeft niveau 2. De regels liggen in een verdiepte zone met een fijne binnenschaduw bovenaan; een gekozen regel komt eruit omhoog met een eigen schaduw en een vinkje, en de statusregel noemt de keuze in tekst. Alleen transform en opacity bewegen. Gebruik dit voor een kaart met een lijst of tabel die je wilt laten lezen als een apart vak.",
  ),
];
