// Immersieve varianten van de kleinere uitbreidingen van ronde 2 (packages/ui): compacte Melding, TabelKop rijkop,
// TabelScroller maxHoogte, Tabel caption en de invoervelden met id, mono en zoek/wisknop. Klassen: .im-x-uitbreidingen-ronde2-
// Elke variant toont één uitbreiding met dezelfde opmaak als de toestanden; alleen transform en opacity bewegen,
// reacties 100-200 ms.
import { variant } from "../runtime.mjs";

const p = "im-x-uitbreidingen-ronde2-";
const zacht = "cubic-bezier(.2,.8,.2,1)";

export const css = `
.${p}w { width: 100%; max-width: 380px; min-width: 0; text-align: left; display: grid; gap: 8px; }
.${p}w p { margin: 0; overflow-wrap: anywhere; }
.${p}w .input { min-width: 0; width: 100%; }
.${p}w :is(input, button, [tabindex]):focus-visible { outline: 3px solid var(--primary); outline-offset: 2px; }
/* Zoekveld met wisknop */
.${p}zoek { position: relative; display: flex; align-items: center; min-width: 0; }
.${p}zoek .input { padding-left: 32px; padding-right: 44px; }
.${p}zoek > span { position: absolute; left: 10px; color: var(--on-surface-variant); pointer-events: none; }
.${p}zoek .icon-btn { position: absolute; right: 0; width: 44px; height: 44px; transition: opacity 160ms ease, transform 180ms ${zacht}; }
.${p}zoek.${p}leeg .icon-btn { opacity: 0; transform: scale(.7); pointer-events: none; }
/* Compacte melding */
.${p}melding { font-size: .85rem; }
.${p}melding:not([hidden]) { animation: ${p}in 180ms ${zacht}; }
.${p}melding[hidden], .${p}ok[hidden] { display: none; }
@keyframes ${p}in { from { opacity: 0; transform: translateY(-3px); } to { opacity: 1; transform: none; } }
.${p}ok { color: var(--succes-tekst); font-size: .85rem; animation: ${p}in 180ms ${zacht}; }
.${p}w .table { width: 100%; }
.${p}w .table td, .${p}w .table th { overflow-wrap: anywhere; }
/* Scroller met vaste kop */
.${p}scroll tbody th { text-transform: none; font-weight: 400; color: var(--on-surface); letter-spacing: normal; font-size: inherit; }
.${p}scroll { max-height: 132px; overflow-y: auto; border: 1px solid var(--outline-variant); border-radius: 8px; }
.${p}scroll thead th { position: sticky; top: 0; z-index: 1; background: var(--surface-lowest); }
.${p}scroll thead th::after { content: ""; position: absolute; inset: auto 0 -8px 0; height: 8px; background: linear-gradient(rgb(11 28 48 / .12), transparent); opacity: 0; transition: opacity 200ms ease; pointer-events: none; }
.${p}scroll.${p}los thead th::after { opacity: 1; }
/* Sleutel kopiëren en tonen */
.${p}sleutel { display: flex; gap: 8px; min-width: 0; }
.${p}sleutel .input { flex: 1 1 auto; }
.${p}sleutel .btn { flex: none; position: relative; }
.${p}knoplabel { display: inline-grid; }
.${p}knoplabel > span { grid-area: 1 / 1; transition: opacity 160ms ease, transform 180ms ${zacht}; }
.${p}knoplabel .${p}na { opacity: 0; transform: translateY(5px); color: var(--succes-tekst); }
.${p}klaar .${p}knoplabel .${p}voor { opacity: 0; transform: translateY(-5px); }
.${p}klaar .${p}knoplabel .${p}na { opacity: 1; transform: none; }
/* Rijkop licht op */
.${p}rijen tbody tr { transition: background-color 160ms ${zacht}; }
.${p}rijen tbody tr:hover, .${p}rijen tbody tr:focus-within { background: var(--surface-low); }
.${p}rijen th[scope="row"] { text-transform: none; font-weight: 400; color: var(--on-surface); }
/* Cel met toestand */
.${p}cel { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
.${p}cel .input { width: 7.5em; flex: 1 1 6em; }
/* Randvervaging */
.${p}rand { position: relative; }
.${p}rand .${p}scroll { -webkit-mask: linear-gradient(#000 calc(100% - 22px), transparent); mask: linear-gradient(#000 calc(100% - 22px), transparent); }
.${p}rand .${p}scroll.${p}eind { -webkit-mask: none; mask: none; }
.${p}meer { font-size: .78rem; color: var(--on-surface-variant); transition: opacity 200ms ease; }
.${p}rand:has(.${p}eind) .${p}meer { opacity: 0; }
@media (prefers-reduced-motion: reduce) { .${p}w *, .${p}w *::before, .${p}w *::after { transition-duration: 0s !important; animation: none !important; } }
`;

export const js = `
(() => {
  const P = "${p}";
  document.addEventListener("input", (e) => {
    const z = e.target.closest && e.target.closest("." + P + "zoek");
    if (z) z.classList.toggle(P + "leeg", e.target.value === "");
    const c = e.target.closest && e.target.closest("." + P + "cel");
    if (c) {
      const ok = e.target.value.trim() !== "";
      e.target.setAttribute("aria-invalid", String(!ok));
      c.querySelector("." + P + "melding").hidden = ok; c.querySelector("." + P + "ok").hidden = !ok;
    }
  });
  document.addEventListener("focusout", (e) => {
    const v = e.target.closest && e.target.closest("." + P + "blur input");
    if (!v) return;
    const leeg = v.value.trim() === "";
    v.setAttribute("aria-invalid", String(leeg));
    v.closest("." + P + "w").querySelector("." + P + "melding").hidden = !leeg;
  });
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("." + P + "w button");
    if (!b) return;
    const w = b.closest("." + P + "w");
    if (b.classList.contains(P + "wis")) { const i = w.querySelector("input"); i.value = ""; b.closest("." + P + "zoek").classList.add(P + "leeg"); i.focus(); return; }
    if (b.classList.contains(P + "kopieer")) {
      const i = w.querySelector("input"), klaar = () => { b.classList.add(P + "klaar"); clearTimeout(b._t); b._t = setTimeout(() => b.classList.remove(P + "klaar"), 2000); };
      const status = w.querySelector("[role=status]");
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(i.value).then(() => { klaar(); status.textContent = "Sleutel gekopieerd."; }, () => { i.select(); status.textContent = "Kopiëren lukte niet; de sleutel is geselecteerd, kopieer met Ctrl+C."; });
      else { i.select(); status.textContent = "Kopiëren lukte niet; de sleutel is geselecteerd, kopieer met Ctrl+C."; }
      return;
    }
    if (b.classList.contains(P + "toon")) {
      const i = w.querySelector("input"), aan = b.getAttribute("aria-pressed") !== "true";
      b.setAttribute("aria-pressed", String(aan)); i.type = aan ? "text" : "password"; b.classList.toggle(P + "klaar", aan);
    }
  });
  document.querySelectorAll("." + P + "scroll").forEach((s) => {
    const zet = () => { s.classList.toggle(P + "los", s.scrollTop > 0); s.classList.toggle(P + "eind", s.scrollTop + s.clientHeight >= s.scrollHeight - 2); };
    s.addEventListener("scroll", zet, { passive: true }); zet();
  });
})();
`;

const w = (klasse, inhoud) => `<div class="${p}w ${klasse}">${inhoud}</div>`;
const rollen = ["Eigenaar", "Boekhouder", "Medewerker", "Lezer", "Accountant", "Loonadministrateur"];
const scroller = (n, klasse = "") => `<div class="table-scroll ${p}scroll ${klasse}" role="region" tabindex="0" aria-label="Rechten per rol, ${n}"><table class="table"><caption class="sr-only">Rechten per rol</caption><thead><tr><th scope="col">Rol</th><th scope="col">Lezen</th></tr></thead><tbody>${rollen.map((r) => `<tr><th scope="row">${r}</th><td>Ja</td></tr>`).join("")}</tbody></table></div>`;

export const varianten = [
  variant(
    "Wisknop verschijnt bij tekst",
    w("", `<div class="${p}zoek"><span aria-hidden="true">⌕</span><input class="input" type="search" value="huur" aria-label="Zoeken"><button type="button" class="icon-btn ${p}wis" aria-label="Zoekveld wissen">×</button></div>`),
    "De wisknop komt pas op (160 ms) zodra er tekst staat en verdwijnt na wissen; daarna staat de focus weer in het veld. Voor elk zoekveld met de prop zoek."
  ),
  variant(
    "Compacte melding valt zacht in",
    w(`${p}blur`, `<label class="label" for="${p}bedrag">Bedrag</label><input class="input" id="${p}bedrag" aria-describedby="${p}bedrag-m" placeholder="€ 0,00"><span class="error ${p}melding" id="${p}bedrag-m" role="alert" hidden>⚠ Bedrag ontbreekt.</span>`),
    "De compacte melding verschijnt pas na het verlaten van een leeg veld en valt in 180 ms zacht in; het veld krijgt aria-invalid en de melding is via aria-describedby gekoppeld."
  ),
  variant(
    "Melding in een cel herstelt",
    w("", `<table class="table"><caption class="sr-only">Regels met een ontbrekend bedrag</caption><tbody><tr><th scope="row" style="text-transform:none;font-weight:400;white-space:nowrap">Hosting</th><td><div class="${p}cel"><input class="input" aria-label="Bedrag, Hosting" aria-invalid="true" aria-describedby="${p}cel-m"><span class="error ${p}melding" id="${p}cel-m" role="alert">⚠ Ontbreekt</span><span class="${p}ok" role="status" hidden>✓ In orde</span></div></td></tr></tbody></table>`),
    "In een tabelcel staat de compacte melding naast het veld; zodra er een bedrag staat, maakt zij op dezelfde plek plaats voor een klein vinkje met tekst."
  ),
  variant(
    "Rijkop licht op met de rij",
    w(`${p}rijen`, `<table class="table"><caption class="sr-only">Saldi</caption><tbody><tr><th scope="row">Debiteuren</th><td class="amount">€ 4.200,00</td></tr><tr><th scope="row">Crediteuren</th><td class="amount">€ 1.875,50</td></tr><tr><th scope="row">Bank</th><td class="amount">€ 12.450,00</td></tr></tbody></table>`),
    "De rijkop in celstijl kleurt samen met de rij zacht in bij aanwijzen; de structuur (scope=row) blijft voor schermlezers gelijk."
  ),
  variant(
    "Sleutel kopiëren",
    w("", `<label class="label" for="${p}sl1">API-sleutel</label><div class="${p}sleutel"><input class="input mono" id="${p}sl1" value="pk_voorbeeld_51H" readonly><button type="button" class="btn btn-secondary ${p}kopieer"><span class="${p}knoplabel"><span class="${p}voor">Kopiëren</span><span class="${p}na" aria-hidden="true">✓ Gekopieerd</span></span></button></div><p class="sr-only" role="status"></p>`),
    "Kopiëren zet op de knop zelf twee seconden ✓ Gekopieerd; lukt het klembord niet, dan wordt de sleutel geselecteerd en zegt de status hoe je hem kopieert."
  ),
  variant(
    "Sleutel tonen en verbergen",
    w("", `<label class="label" for="${p}sl2">API-sleutel</label><div class="${p}sleutel"><input class="input mono" id="${p}sl2" type="password" value="pk_voorbeeld_51H" readonly><button type="button" class="btn btn-secondary ${p}toon" aria-pressed="false"><span class="${p}knoplabel"><span class="${p}voor">Tonen</span><span class="${p}na" aria-hidden="true">Zichtbaar</span></span></button></div>`),
    "De sleutel in mono staat standaard verborgen; Tonen maakt hem zichtbaar en de knop wisselt zacht van tekst. De stand staat in aria-pressed."
  ),
  variant(
    "Vaste kopregel met schaduw",
    w("", scroller(1)),
    "Met een maximale hoogte scrollt de tabel binnen zijn vak; de kopregel blijft staan en krijgt pas een zachte schaduw als er rijen onder doorschuiven."
  ),
  variant(
    "Scroller met randvervaging",
    w(`${p}rand`, `${scroller(2)}<p class="${p}meer" aria-hidden="true">Scroll voor meer rollen</p>`),
    "Zolang er meer rijen onder de rand liggen, vervaagt de onderkant zacht en staat er een korte hint; aan het eind verdwijnen beide. Voor scrollers zonder zichtbare schuifbalk."
  ),
];
