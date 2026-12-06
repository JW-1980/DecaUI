// DataTabel: vijf aanvullende varianten op de rapporttabel (werkbalk, tabel, paginering). Elke handeling werkt
// echt op de getoonde rijen; zachte blauwe tinten, rustige overgangen van transform en opacity.
import { variant } from "../runtime.mjs";

export const css = `
.im-x-datatabel-w { width: 100%; min-width: 0; font-size: .86rem; }
.im-x-datatabel-w :focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.im-x-datatabel-w .table th, .im-x-datatabel-w .table td { padding-left: 7px; padding-right: 7px; }
.im-x-datatabel-w .table .amount { white-space: nowrap; }
.im-x-datatabel-w .toolbar { justify-content: space-between; }
.im-x-datatabel-w .pager { justify-content: space-between; flex-wrap: nowrap; }
.im-x-datatabel-w .pager .btn { padding: 0 12px; }
.im-x-datatabel-teller { display: inline-block; font-variant-numeric: tabular-nums; }
/* 1 instellingen */
.im-x-datatabel-inst { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .45s cubic-bezier(.2,.8,.2,1); }
.im-x-datatabel-inst > div { overflow: hidden; min-height: 0; visibility: hidden; transition: visibility .45s; }
.im-x-datatabel-inst.im-x-datatabel-open { grid-template-rows: 1fr; }
.im-x-datatabel-inst.im-x-datatabel-open > div { visibility: visible; }
.im-x-datatabel-inst .filter-panel { margin: 0 0 8px; gap: 6px 14px; }
.im-x-datatabel-inst label { display: flex; align-items: center; gap: 8px; min-height: 44px; cursor: pointer; }
.im-x-datatabel-inst input[type=checkbox] { width: 18px; height: 18px; accent-color: var(--secondary); }
.im-x-datatabel-zebra tbody tr:nth-child(even) { background: var(--zebra); }
.im-x-datatabel-w tbody tr { transition: background-color .4s; }
.im-x-datatabel-uit { display: none; }
/* 2 bladeren */
.im-x-datatabel-blad { overflow: hidden; }
/* 3 filter per kolom */
.im-x-datatabel-veld { display: grid; gap: 4px; margin-bottom: 8px; }
.im-x-datatabel-w tr[hidden] { display: none; }
.im-x-datatabel-geen td { text-align: center; color: var(--on-surface-variant); padding: 16px; }
/* 4 groepen */
.im-x-datatabel-groep th { padding: 0 !important; background: var(--surface-low); }
.im-x-datatabel-groep button { display: flex; align-items: center; gap: 8px; width: 100%; min-height: 44px; padding: 0 8px; border: 0; background: transparent; font: inherit; font-weight: 700; color: var(--on-surface); text-transform: none; letter-spacing: 0; cursor: pointer; text-align: left; }
.im-x-datatabel-groep .im-x-datatabel-st { margin-left: auto; font-variant-numeric: tabular-nums; color: var(--primary); }
.im-x-datatabel-pijl { display: inline-block; transition: transform .4s cubic-bezier(.2,.8,.2,1); }
.im-x-datatabel-groep [aria-expanded="false"] .im-x-datatabel-pijl { transform: rotate(-90deg); }
.im-x-datatabel-kind td:first-child { padding-left: 26px; }
/* 5 scrollschaduw */
.im-x-datatabel-sw { position: relative; border: 1px solid var(--outline-variant); border-radius: 8px; overflow: hidden; }
.im-x-datatabel-scroll { overflow-x: auto; overscroll-behavior-x: contain; }
.im-x-datatabel-w .im-x-datatabel-scroll:focus-visible { outline: 3px solid var(--secondary); outline-offset: -3px; }
.im-x-datatabel-scroll table { min-width: 520px; }
.im-x-datatabel-scroll th:first-child, .im-x-datatabel-scroll td:first-child { position: sticky; left: 0; z-index: 1; background: var(--surface-lowest); }
.im-x-datatabel-sw::before, .im-x-datatabel-sw::after { content: ""; position: absolute; top: 0; bottom: 0; width: 18px; z-index: 2; pointer-events: none; opacity: 0; transition: opacity .35s; }
.im-x-datatabel-sw::before { left: 76px; background: linear-gradient(90deg, #0f2a5c1f, transparent); }
.im-x-datatabel-sw::after { right: 0; background: linear-gradient(270deg, #0f2a5c1f, transparent); }
.im-x-datatabel-sw.im-x-datatabel-l::before, .im-x-datatabel-sw.im-x-datatabel-r::after { opacity: 1; }
.im-x-datatabel-smal table { min-width: 0; }
.im-x-datatabel-smal th:first-child, .im-x-datatabel-smal td:first-child { position: static; background: transparent; }
.im-x-datatabel-sw.im-x-datatabel-sm::before { left: 0; }
.im-x-datatabel-hint { margin: 6px 0 0; font-size: .76rem; color: var(--on-surface-variant); }
`;

export const js = `
(() => {
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ease = "cubic-bezier(.2,.8,.2,1)";
  const tik = (el, t) => { el.textContent = t; if (!rustig) el.animate([{ opacity: 0, transform: "translateY(-5px)" }, { opacity: 1, transform: "none" }], { duration: 400, easing: ease }); };
  // 2 Bladeren: rijen schuiven in de bladerrichting.
  const paginas = [[["Utrecht", "€ 1.000,00"], ["Almere", "€ 500,00"]], [["Zwolle", "€ 840,00"], ["Breda", "€ 275,50"]], [["Delft", "€ 1.320,00"], ["Assen", "€ 96,00"]]];
  const toonPagina = (w, p, richting) => {
    const tb = w.querySelector("tbody");
    tb.innerHTML = paginas[p - 1].map(([a, b]) => "<tr><td>" + a + '</td><td class="amount">' + b + "</td></tr>").join("");
    w.dataset.p = p;
    w.querySelector("[data-l]").textContent = "Pagina " + p + " van 3";
    w.querySelector("[data-v]").disabled = p <= 1; w.querySelector("[data-n]").disabled = p >= 3;
    if (!rustig && richting) [...tb.rows].forEach((r, i) => r.animate([{ opacity: 0, transform: "translateX(" + 24 * richting + "px)" }, { opacity: 1, transform: "none" }], { duration: 420, delay: i * 60, easing: ease, fill: "backwards" }));
  };
  document.addEventListener("click", (e) => {
    const t = e.target.closest ? e.target : null; if (!t) return;
    const inst = t.closest("[data-im-x-datatabel-inst]");
    if (inst) { const open = inst.getAttribute("aria-expanded") !== "true"; inst.setAttribute("aria-expanded", String(open)); document.getElementById(inst.getAttribute("aria-controls")).classList.toggle("im-x-datatabel-open", open); return; }
    const b = t.closest("[data-im-x-datatabel-blad]");
    if (b && !b.disabled) { const w = b.closest(".im-x-datatabel-w"), d = Number(b.dataset.imXDatatabelBlad); toonPagina(w, Number(w.dataset.p) + d, d); return; }
    const g = t.closest("[data-im-x-datatabel-groep]");
    if (g) {
      const open = g.getAttribute("aria-expanded") !== "true"; g.setAttribute("aria-expanded", String(open));
      const kinderen = g.closest("tbody").querySelectorAll(".im-x-datatabel-kind");
      kinderen.forEach((r, i) => { r.hidden = !open; if (open && !rustig) r.animate([{ opacity: 0, transform: "translateY(-6px)" }, { opacity: 1, transform: "none" }], { duration: 380, delay: i * 50, easing: ease, fill: "backwards" }); });
    }
  });
  document.addEventListener("change", (e) => {
    const c = e.target.closest && e.target.closest("[data-im-x-datatabel-optie]");
    if (!c) return;
    const w = c.closest(".im-x-datatabel-w"), t = w.querySelector("table"), o = c.dataset.imXDatatabelOptie;
    if (o === "zebra") t.classList.toggle("im-x-datatabel-zebra", c.checked);
    else t.querySelectorAll("tr").forEach((r) => { const cel = r.children[Number(o)]; cel.classList.toggle("im-x-datatabel-uit", !c.checked); if (c.checked && !rustig) cel.animate([{ opacity: 0, transform: "translateX(-6px)" }, { opacity: 1, transform: "none" }], { duration: 400, easing: ease }); });
    const n = w.querySelectorAll("[data-im-x-datatabel-optie]:not([data-im-x-datatabel-optie=zebra]):checked").length + 1;
    tik(w.querySelector(".im-x-datatabel-teller"), n + " van 3 kolommen");
    const sc = w.querySelector(".im-x-datatabel-scroll");
    if (sc) requestAnimationFrame(() => randen([sc]));
  });
  // 3 Filter per kolom.
  document.addEventListener("input", (e) => {
    const i = e.target.closest && e.target.closest("[data-im-x-datatabel-filter]");
    if (!i) return;
    const w = i.closest(".im-x-datatabel-w"), q = i.value.trim().toLowerCase(), rijen = [...w.querySelectorAll("tbody tr[data-plaats]")];
    let n = 0;
    rijen.forEach((r) => { const raak = r.dataset.plaats.toLowerCase().includes(q); if (raak && r.hidden && !rustig) r.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 }); r.hidden = !raak; if (raak) n++; });
    w.querySelector(".im-x-datatabel-geen").hidden = n > 0;
    tik(w.querySelector(".im-x-datatabel-teller"), n + " van " + rijen.length + " rijen");
  });
  // 5 Schaduwranden tonen dat er meer kolommen zijn; lezen eerst, dan schrijven; pas bij de eerste zichtbaarheid.
  const zichtbaar = new Set();
  const randen = (lijst) => {
    const m = lijst.map((s) => [s.parentNode, s.scrollLeft, s.clientWidth, s.scrollWidth]);
    m.forEach(([w, l, c, b]) => { w.classList.toggle("im-x-datatabel-l", l > 2); w.classList.toggle("im-x-datatabel-r", l + c < b - 2); });
  };
  const io = new IntersectionObserver((lijst) => {
    const nieuw = [];
    lijst.forEach((i) => { if (i.isIntersecting) { if (!zichtbaar.has(i.target)) nieuw.push(i.target); zichtbaar.add(i.target); } else zichtbaar.delete(i.target); });
    if (nieuw.length) randen(nieuw);
  });
  document.querySelectorAll(".im-x-datatabel-scroll").forEach((s) => { io.observe(s); s.addEventListener("scroll", () => requestAnimationFrame(() => randen([s])), { passive: true }); });
  let rz = 0;
  addEventListener("resize", () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => randen([...zichtbaar])); });
  document.addEventListener("im-herspeel", (e) => {
    const s = e.target.querySelector && e.target.querySelector(".im-x-datatabel-scroll");
    if (s) { s.scrollTo({ left: 0 }); setTimeout(() => s.scrollTo({ left: s.scrollWidth, behavior: "smooth" }), 300); setTimeout(() => s.scrollTo({ left: 0, behavior: "smooth" }), 1500); }
    const w = e.target.querySelector && e.target.querySelector("[data-im-x-datatabel-bladw]");
    if (w) toonPagina(w, Number(w.dataset.p) < 3 ? Number(w.dataset.p) + 1 : 1, Number(w.dataset.p) < 3 ? 1 : -1);
  });
})();
`;

const pager = `<nav class="pager" aria-label="Paginering rapport"><button type="button" class="btn btn-secondary" data-im-x-datatabel-blad="-1" data-v disabled>Vorige</button><span aria-live="polite" data-l>Pagina 1 van 3</span><button type="button" class="btn btn-secondary" data-im-x-datatabel-blad="1" data-n>Volgende</button></nav>`;
const plaatsen = [["Utrecht", "Webshop", "€ 1.000,00"], ["Almere", "Winkel", "€ 500,00"], ["Amersfoort", "Webshop", "€ 730,00"], ["Zwolle", "Winkel", "€ 840,00"]];

export const varianten = [
  variant("Instellingen werken direct", `<div class="im-x-datatabel-w"><div class="toolbar"><button type="button" class="btn btn-secondary" data-im-x-datatabel-inst aria-expanded="false" aria-controls="im-x-datatabel-i1">Tabelinstellingen</button><span class="muted im-x-datatabel-teller" aria-live="polite">3 van 3 kolommen</span></div><div class="im-x-datatabel-inst" id="im-x-datatabel-i1"><div><div class="filter-panel"><label><input type="checkbox" checked data-im-x-datatabel-optie="zebra">Zebrastrepen</label><label><input type="checkbox" checked data-im-x-datatabel-optie="1">Kanaal</label><label><input type="checkbox" checked data-im-x-datatabel-optie="2">Omzet</label></div></div></div><div class="im-x-datatabel-sw im-x-datatabel-sm"><div class="im-x-datatabel-scroll im-x-datatabel-smal" tabindex="0" role="region" aria-label="Omzet per plaats, horizontaal scrollbaar"><table class="table im-x-datatabel-zebra"><caption class="sr-only">Omzet per plaats</caption><thead><tr><th scope="col">Plaats</th><th scope="col">Kanaal</th><th scope="col" class="amount">Omzet</th></tr></thead><tbody>${plaatsen.slice(0, 3).map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td class="amount">${c}</td></tr>`).join("")}</tbody></table></div></div></div>`, "Het instellingenpaneel vouwt open onder de werkbalk; zebra en kolommen schakelen direct in de tabel, een teruggezette kolom schuift zacht in en de telling tikt mee."),
  variant("Bladeren schuift de rijen", `<div class="im-x-datatabel-w" data-p="1" data-im-x-datatabel-bladw><table class="table zebra im-x-datatabel-blad"><caption class="sr-only">Omzet per plaats</caption><thead><tr><th scope="col">Plaats</th><th scope="col" class="amount">Omzet</th></tr></thead><tbody><tr><td>Utrecht</td><td class="amount">€ 1.000,00</td></tr><tr><td>Almere</td><td class="amount">€ 500,00</td></tr></tbody></table>${pager}</div>`, "Bij Volgende schuiven de nieuwe rijen van rechts in, bij Vorige van links; zo blijft de richting voelbaar zonder dat de tabel verspringt. De teller is een live-regio."),
  variant("Filter per kolom", `<div class="im-x-datatabel-w"><div class="toolbar"><span class="muted im-x-datatabel-teller" role="status">4 van 4 rijen</span></div><div class="im-x-datatabel-veld"><label class="label" for="im-x-datatabel-f">Plaats bevat</label><input class="input" id="im-x-datatabel-f" type="search" placeholder="Bijv. Am" data-im-x-datatabel-filter></div><table class="table zebra"><caption class="sr-only">Omzet per plaats</caption><thead><tr><th scope="col">Plaats</th><th scope="col" class="amount">Omzet</th></tr></thead><tbody>${plaatsen.map(([a, , c]) => `<tr data-plaats="${a}"><td>${a}</td><td class="amount">${c}</td></tr>`).join("")}<tr class="im-x-datatabel-geen" hidden><td colspan="2">Geen plaats die hieraan voldoet.</td></tr></tbody></table></div>`, "Een filter op één kolom: tijdens het typen vallen niet-passende rijen weg, terugkerende rijen faden in en de telling tikt mee. Bij nul rijen staat er een lege regel in de tabel."),
  variant("Groepen met subtotaal", `<div class="im-x-datatabel-w"><table class="table"><caption class="sr-only">Omzet per kanaal</caption><thead><tr><th scope="col">Plaats</th><th scope="col" class="amount">Omzet</th></tr></thead>${[["Webshop", "€ 1.730,00", [["Utrecht", "€ 1.000,00"], ["Amersfoort", "€ 730,00"]]], ["Winkel", "€ 1.340,00", [["Almere", "€ 500,00"], ["Zwolle", "€ 840,00"]]]].map(([g, st, rij], gi) => `<tbody><tr class="im-x-datatabel-groep"><th colspan="2" scope="rowgroup"><button type="button" data-im-x-datatabel-groep aria-expanded="${gi === 0}"><span class="im-x-datatabel-pijl" aria-hidden="true">▾</span>${g}<span class="im-x-datatabel-st">${st}</span></button></th></tr>${rij.map(([a, b]) => `<tr class="im-x-datatabel-kind"${gi === 0 ? "" : " hidden"}><td>${a}</td><td class="amount">${b}</td></tr>`).join("")}</tbody>`).join("")}</table></div>`, "Rijen per groep met het subtotaal in de groepskop. Een groep klapt in of uit; de regels schuiven een voor een terug. Het subtotaal blijft altijd zichtbaar."),
  variant("Veel kolommen met schaduwrand", `<div class="im-x-datatabel-w"><div class="im-x-datatabel-sw"><div class="im-x-datatabel-scroll" tabindex="0" role="region" aria-label="Rapport, horizontaal scrollbaar"><table class="table"><caption class="sr-only">Resultaat per plaats</caption><thead><tr><th scope="col" style="width:76px">Plaats</th><th scope="col">Kanaal</th><th scope="col">Periode</th><th scope="col" class="amount">Omzet</th><th scope="col" class="amount">Kosten</th><th scope="col" class="amount">Resultaat</th></tr></thead><tbody><tr><td>Utrecht</td><td>Webshop</td><td>2026</td><td class="amount">€ 1.000</td><td class="amount">€ 400</td><td class="amount">€ 600</td></tr><tr><td>Almere</td><td>Winkel</td><td>2026</td><td class="amount">€ 500</td><td class="amount">€ 310</td><td class="amount">€ 190</td></tr></tbody></table></div></div><p class="im-x-datatabel-hint">Scroll opzij voor meer kolommen.</p></div>`, "De eerste kolom blijft staan en een zachte schaduw aan de rand toont dat er nog kolommen naast liggen; de schaduw verdwijnt aan het eind. Opnieuw afspelen scrollt één keer heen en terug."),
];
