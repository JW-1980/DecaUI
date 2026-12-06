// Immersieve varianten van Regeltabel (packages/ui). Klassen: .im-x-regeltabel-
// Elke variant is dezelfde regeltabel als de toestanden: kolomkoppen één keer, velden met een unieke verborgen naam
// ("Omschrijving, regel 2"), regelnummer, verwijderknop met naam en een gestippelde toevoegregel. De tabel scrolt
// binnen een eigen gebied als de ruimte te smal is. Alleen transform en opacity bewegen; reacties 100-200 ms,
// toevoegen en verwijderen 200-240 ms. De totaalregel telt alleen de getoonde voorbeeldbedragen op (catalogus).
import { variant } from "../runtime.mjs";

const p = "im-x-regeltabel-";
const zacht = "cubic-bezier(.2,.8,.2,1)";

export const css = `
.${p}w { width: 100%; max-width: 440px; min-width: 0; text-align: left; display: grid; gap: 8px; }
.${p}vak { overflow-x: auto; min-width: 0; }
.${p}w .table { width: 100%; min-width: 0; table-layout: fixed; }
.${p}w .table td { vertical-align: middle; }
.${p}w .table .input { width: 100%; min-width: 0; }
.${p}w .table td.amount, .${p}w .table th.amount { width: 7.6em; }
.${p}w .table .input { padding-left: 6px; padding-right: 6px; }
.${p}w .table td.amount .input { text-align: right; }
.${p}w .table th:first-child { width: 2em; }
.${p}w .table th:last-child { width: 44px; padding-left: 0; padding-right: 0; }
.${p}w .table td { padding-left: 4px; padding-right: 4px; }
.${p}w .table td:first-child { width: 2em; }
.${p}w .table td:last-child { width: 44px; padding-left: 0; padding-right: 0; }
.${p}w .btn-tekst { min-width: 44px; min-height: 44px; padding: 0; border: 0; background: transparent; cursor: pointer; border-radius: 6px; }
.${p}w :is(button, input, [tabindex]):focus-visible { outline: 3px solid var(--primary); outline-offset: 2px; }
.${p}toe { width: 100%; min-height: 44px; border: 1px dashed var(--primary); background: transparent; color: var(--primary); font-weight: 600; cursor: pointer; border-radius: 8px; }
.${p}toe:hover:not(:disabled) { background: var(--surface-low); }
.${p}toe:disabled { color: var(--on-surface-variant); border-color: var(--outline-variant); cursor: not-allowed; }
.${p}w p { margin: 0; overflow-wrap: anywhere; }
/* Nieuwe regel schuift in */
.${p}w tr.${p}nieuw { animation: ${p}in 220ms ${zacht}; }
@keyframes ${p}in { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
/* Verwijderen */
.${p}w tr.${p}weg { opacity: 0; transform: translateX(12px); transition: opacity 200ms ease, transform 200ms ${zacht}; }
.${p}ongedaan { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; font-size: .85rem; }
.${p}ongedaan[hidden] { display: none; }
.${p}ongedaan:not([hidden]) { animation: ${p}op 200ms ${zacht}; }
@keyframes ${p}op { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
/* Totaal licht op */
.${p}totaal { text-align: right; font-variant-numeric: tabular-nums; }
.${p}som { display: inline-block; padding: 0 4px; border-radius: 4px; position: relative; }
.${p}som::before { content: ""; position: absolute; inset: 0; border-radius: inherit; background: var(--secondary); opacity: 0; z-index: -1; }
.${p}som { isolation: isolate; }
.${p}som.${p}licht::before { animation: ${p}licht 600ms ease; }
@keyframes ${p}licht { 0% { opacity: .18; } 100% { opacity: 0; } }
/* Focusregel */
.${p}focus tbody tr { transition: background-color 160ms ${zacht}; }
.${p}focus tbody tr:focus-within { background: var(--surface-low); }
.${p}focus tbody tr td:first-child { position: relative; }
.${p}focus tbody tr td:first-child::before { content: ""; position: absolute; left: 0; top: 6px; bottom: 6px; width: 3px; border-radius: 2px; background: var(--primary); transform: scaleY(0); transition: transform 180ms ${zacht}; }
.${p}focus tbody tr:focus-within td:first-child::before { transform: none; }
/* Detail */
.${p}detail td { padding-top: 0; font-size: .85rem; color: var(--on-surface-variant); }
.${p}detail[hidden] { display: none; }
.${p}detail:not([hidden]) td > div { animation: ${p}in 220ms ${zacht}; }
.${p}pijl { display: inline-block; transition: transform 200ms ${zacht}; }
[aria-expanded="true"] > .${p}pijl { transform: rotate(180deg); }
/* Maximum */
.${p}teller { display: flex; justify-content: space-between; gap: 8px; font-size: .82rem; color: var(--on-surface-variant); }
.${p}balk { height: 4px; border-radius: 2px; background: var(--surface-container); overflow: hidden; }
.${p}balk > span { display: block; height: 100%; background: var(--primary); transform-origin: left; transform: scaleX(var(--v, 0)); transition: transform 220ms ${zacht}; }
/* Kaarten op smal scherm */
.${p}kaartw { container-type: inline-size; }
@container (max-width: 360px) {
  .${p}kaart .table, .${p}kaart .table tbody, .${p}kaart .table tr, .${p}kaart .table td { display: block; min-width: 0; width: auto; }
  .${p}kaart .table { min-width: 0; }
  .${p}kaart .table thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
  .${p}kaart .table tr { position: relative; margin-bottom: 8px; padding: 10px 12px; border: 1px solid var(--outline-variant); border-radius: 8px; }
  .${p}kaart .table td { padding: 2px 0; border: 0; }
  .${p}kaart .table td:first-child::before { content: "Regel "; }
  .${p}kaart .table td:first-child { font-weight: 600; font-family: inherit; white-space: nowrap; }
  .${p}kaart .table td.amount, .${p}kaart .table td.amount .input { text-align: left; }
  .${p}kaart .table td[data-kop]::before { content: attr(data-kop); display: block; font-size: .8rem; color: var(--on-surface-variant); }
  .${p}kaart .table td:last-child { position: absolute; top: 2px; right: 2px; width: auto; }
  .${p}kaart .table td.${p}zetcel { position: absolute; top: 2px; right: 46px; width: auto; padding: 0; }
  .${p}kaart .table td.${p}zetcel::before { content: none; }
}
/* Verplaatsen */
.${p}zet { display: inline-flex; }
.${p}w tr.${p}schuif { transition: transform 200ms ${zacht}; }
@media (prefers-reduced-motion: reduce) { .${p}w *, .${p}w *::before { transition-duration: 0s !important; animation: none !important; } }
`;

export const js = `
(() => {
  const P = "${p}";
  const centen = (t) => { const s = String(t).replace(/[^0-9,-]/g, "").replace(",", "."); const n = Math.round(parseFloat(s) * 100); return Number.isFinite(n) ? n : 0; };
  const euro = (c) => "€ " + (c / 100).toLocaleString("nl-NL", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  function hernummer(w) {
    [...w.querySelectorAll("tbody tr:not(." + P + "detail)")].forEach((tr, i) => {
      const nr = i + 1; tr.querySelector("td").textContent = String(nr);
      tr.querySelectorAll("[data-kolom]").forEach((el) => el.setAttribute("aria-label", el.dataset.kolom + ", regel " + nr));
      tr.querySelectorAll("[data-actie]").forEach((el) => { const t = el.dataset.actie.replace("#", nr); el.setAttribute("aria-label", t); el.title = t; });
    });
    const max = +(w.dataset.max || 0), n = w.querySelectorAll("tbody tr:not(." + P + "detail)").length;
    const toe = w.querySelector("." + P + "toe"); if (max && toe) toe.disabled = n >= max;
    const t = w.querySelector("." + P + "tel"); if (t) t.textContent = n + " van " + max + " regels";
    const b = w.querySelector("." + P + "balk > span"); if (b) b.style.setProperty("--v", max ? n / max : 0);
    const r = w.querySelector("." + P + "reden"); if (r) r.hidden = !(max && n >= max);
    som(w);
  }
  function som(w) {
    const s = w.querySelector("." + P + "som"); if (!s) return;
    const c = [...w.querySelectorAll('[data-kolom="Bedrag"]')].reduce((a, el) => a + centen(el.value), 0);
    const nieuw = euro(c);
    if (s.textContent !== nieuw) { s.textContent = nieuw; s.classList.remove(P + "licht"); void s.offsetWidth; s.classList.add(P + "licht"); }
  }
  document.addEventListener("input", (e) => { const w = e.target.closest && e.target.closest("." + P + "w"); if (w && e.target.dataset.kolom === "Bedrag") som(w); });
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("." + P + "w button");
    if (!b || b.disabled) return;
    const w = b.closest("." + P + "w"), tbody = w.querySelector("tbody");
    if (b.classList.contains(P + "toe")) {
      const sj = w.querySelector("template." + P + "sjabloon"); const tr = sj.content.firstElementChild.cloneNode(true);
      tr.classList.add(P + "nieuw"); tbody.appendChild(tr); hernummer(w); tr.querySelector("input").focus(); return;
    }
    const tr = b.closest("tr");
    if (b.classList.contains(P + "verw")) {
      const volgende = tr.nextElementSibling, nr = [...tbody.querySelectorAll("tr")].indexOf(tr) + 1;
      tr.classList.add(P + "weg");
      setTimeout(() => {
        const ond = w.querySelector("." + P + "ongedaan");
        if (ond) { w._terug = { tr, volgende }; ond.querySelector("span").textContent = "Regel " + nr + " verwijderd."; ond.hidden = false; }
        tr.remove(); tr.classList.remove(P + "weg"); hernummer(w);
        const f = w.querySelector("." + P + "ongedaan button") || w.querySelector("." + P + "toe"); if (f) f.focus();
      }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 200);
      return;
    }
    if (b.classList.contains(P + "terug")) {
      const t = w._terug; if (!t) return;
      tbody.insertBefore(t.tr, t.volgende && t.volgende.isConnected ? t.volgende : null);
      t.tr.classList.add(P + "nieuw"); w._terug = null; b.closest("." + P + "ongedaan").hidden = true; hernummer(w); t.tr.querySelector("input").focus(); return;
    }
    if (b.hasAttribute("aria-expanded")) {
      const open = b.getAttribute("aria-expanded") !== "true"; b.setAttribute("aria-expanded", String(open));
      document.getElementById(b.getAttribute("aria-controls")).hidden = !open; return;
    }
    if (b.dataset.richting) {
      const rijen = [...tbody.children], i = rijen.indexOf(tr), j = b.dataset.richting === "op" ? i - 1 : i + 1;
      if (j < 0 || j >= rijen.length) return;
      const ander = rijen[j], h = tr.offsetHeight, ha = ander.offsetHeight;
      if (j < i) tbody.insertBefore(tr, ander); else tbody.insertBefore(ander, tr);
      [[tr, j < i ? ha : -ha], [ander, j < i ? -h : h]].forEach(([r, d]) => { r.classList.remove(P + "schuif"); r.style.transform = "translateY(" + d + "px)"; void r.offsetWidth; r.classList.add(P + "schuif"); r.style.transform = ""; });
      hernummer(w); b.focus();
    }
  });
})();
`;

let n = 0;
const cel = (kolom, waarde) => `<input class="input" data-kolom="${kolom}" value="${waarde}">`;
const verw = `<button type="button" class="btn-tekst ${p}verw" data-actie="Regel # verwijderen"><span aria-hidden="true">🗑</span></button>`;
function rij(nr, oms, bedrag, { acties = verw, extraVoor = "" } = {}) {
  return `<tr><td class="mono">${nr}</td><td data-kop="Omschrijving">${cel("Omschrijving", oms)}</td><td class="amount" data-kop="Bedrag">${cel("Bedrag", bedrag)}</td>${extraVoor}<td>${acties}</td></tr>`;
}
const kop = (extra = "") => `<thead><tr><th scope="col" aria-label="Regelnummer">#</th><th scope="col">Omschrijving</th><th scope="col" class="amount">Bedrag</th>${extra}<th scope="col"><span class="sr-only">Acties</span></th></tr></thead>`;
// De labels krijgen bij het laden hun unieke naam via hernummer() in het script; hier staan ze al goed.
function tabel(rijen, { klasse = "", na = "", sjabloon = true, kopExtra = "", max = 0, voor = "", vakKlasse = "" } = {}) {
  const g = `${p}${++n}`;
  const html = rijen
    .map((r, i) => r.replace(/data-kolom="([^"]+)"/g, (m, k) => `${m} aria-label="${k}, regel ${i + 1}"`).replace(/data-actie="([^"]+)"/g, (m, t) => `${m} aria-label="${t.replace("#", i + 1)}" title="${t.replace("#", i + 1)}"`))
    .join("");
  return `<div class="${p}w ${klasse}"${max ? ` data-max="${max}"` : ""}>${voor}<div class="${p}vak ${vakKlasse}" role="region" tabindex="0" aria-label="Factuurregels, ${n}"><table class="table" id="${g}"><caption class="sr-only">Factuurregels</caption>${kop(kopExtra)}<tbody>${html}</tbody></table></div>${sjabloon ? `<template class="${p}sjabloon">${rij("", "", "")}</template>` : ""}<button type="button" class="btn btn-secondary ${p}toe"${max && rijen.length >= max ? " disabled" : ""}>+ Regel toevoegen</button>${na}</div>`;
}
const basis = [rij(1, "Advies", "€ 100,00"), rij(2, "Hosting", "€ 49,00")];
const pijlen = `<span class="${p}zet"><button type="button" class="btn-tekst" data-richting="op" data-actie="Regel # omhoog"><span aria-hidden="true">↑</span></button><button type="button" class="btn-tekst" data-richting="neer" data-actie="Regel # omlaag"><span aria-hidden="true">↓</span></button></span>`;

export const varianten = [
  variant(
    "Nieuwe regel schuift in",
    tabel(basis),
    "Een toegevoegde regel komt in 220 ms zacht onder de laatste regel op en de focus gaat naar het eerste veld; de unieke namen (regel 3) en de verwijderknop volgen direct."
  ),
  variant(
    "Verwijderen met ongedaan maken",
    tabel([rij(1, "Advies", "€ 100,00"), rij(2, "Hosting", "€ 49,00"), rij(3, "Licentie", "€ 25,00")], { na: `<p class="${p}ongedaan" role="status" hidden><span></span><button type="button" class="btn btn-text ${p}terug">Ongedaan maken</button></p>` }),
    "Een verwijderde regel schuift in 200 ms weg; daarna staat er een regel met Ongedaan maken die de regel op zijn plek terugzet. De nummers schuiven mee."
  ),
  variant(
    "Totaal licht op bij wijziging",
    tabel(basis, { na: `<p class="${p}totaal"><strong>Totaal <span class="${p}som">€ 149,00</span></strong></p>` }),
    "Wijzigt een bedrag of komt er een regel bij, dan licht het totaal kort op (geen tellen); de eindwaarde staat altijd direct als tekst. In het product rekent de rekenkern het totaal."
  ),
  variant(
    "Regel met focus krijgt tint",
    tabel(basis, { klasse: `${p}focus` }),
    "De regel waarin de focus staat, krijgt een zachte tint en een accentlijn bij het nummer (180 ms); zo blijft in een lange tabel zichtbaar op welke regel je werkt."
  ),
  variant(
    "Detail onder de regel",
    tabel([
      rij(1, "Advies", "€ 100,00", { acties: `<button type="button" class="btn-tekst" aria-expanded="false" aria-controls="${p}d1" data-actie="Details van regel #"><span class="${p}pijl" aria-hidden="true">⌄</span></button>` }),
      `<tr class="${p}detail" id="${p}d1" hidden><td></td><td colspan="3"><div>Btw 21% · grootboek 8000 Omzet · kostenplaats Advies</div></td></tr>`,
    ], { sjabloon: false }).replace(`<button type="button" class="btn btn-secondary ${p}toe">+ Regel toevoegen</button>`, ""),
    "Een pijlknop per regel klapt een detailrij over de volle breedte uit (220 ms) met btw en grootboek; de pijl draait mee en aria-expanded volgt de stand."
  ),
  variant(
    "Maximum met teller",
    tabel(basis, {
      max: 3,
      voor: `<div class="${p}teller"><span class="${p}tel">2 van 3 regels</span></div><div class="${p}balk" aria-hidden="true"><span style="--v:.6667"></span></div>`,
      na: `<p class="note ${p}reden" hidden>Er kunnen hooguit 3 regels worden vastgelegd.</p>`,
    }),
    "Een teller met een dunne balk laat zien hoeveel regels er nog bij kunnen; bij het maximum gaat de toevoegknop uit en staat de reden eronder."
  ),
  variant(
    "Kaarten op smal scherm",
    tabel(basis, { klasse: `${p}kaart`, vakKlasse: `${p}kaartw` }),
    "Is de ruimte smaller dan 360 px, dan wordt elke regel een kaart met de kop Regel n en bij elk veld alleen de kolomnaam; de velden houden hun unieke naam."
  ),
  variant(
    "Regels verplaatsen",
    tabel([rij(1, "Advies", "€ 100,00", { acties: verw, extraVoor: `<td class="${p}zetcel">${pijlen}</td>` }), rij(2, "Hosting", "€ 49,00", { acties: verw, extraVoor: `<td class="${p}zetcel">${pijlen}</td>` }), rij(3, "Licentie", "€ 25,00", { acties: verw, extraVoor: `<td class="${p}zetcel">${pijlen}</td>` })], { klasse: `${p}kaart`, vakKlasse: `${p}kaartw`, kopExtra: `<th scope="col"><span class="sr-only">Volgorde</span></th>`, sjabloon: false }).replace(`<button type="button" class="btn btn-secondary ${p}toe">+ Regel toevoegen</button>`, ""),
    "Met omhoog en omlaag wisselt een regel van plek; beide regels glijden in 200 ms naar hun nieuwe plek, de nummers en namen schuiven mee en de focus blijft op de knop."
  ),
];
