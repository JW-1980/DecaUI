// Tabel: vijf aanvullende varianten op de standaardtabel (.table). Zelfde maat en dichtheid als de toestanden;
// beweging alleen op hover, focus of klik. Alleen transform en opacity, plus een korte achtergrondtint.
import { variant } from "../runtime.mjs";

export const css = `
.im-x-tabel-w { width: 100%; min-width: 0; max-width: 100%; font-size: .86rem; overflow-x: auto; overscroll-behavior-x: contain; background:
  linear-gradient(90deg, var(--surface-lowest, #fff) 30%, transparent) 0 0 / 24px 100% no-repeat local,
  linear-gradient(270deg, var(--surface-lowest, #fff) 30%, transparent) 100% 0 / 24px 100% no-repeat local,
  linear-gradient(90deg, #0f2a5c26, transparent) 0 0 / 10px 100% no-repeat scroll,
  linear-gradient(270deg, #0f2a5c26, transparent) 100% 0 / 10px 100% no-repeat scroll; }
.im-x-tabel-w[hidden], .im-x-tabel-w [hidden] { display: none; }
.im-x-tabel-w .table { background: transparent; }
.im-x-tabel-w .table :is(th, td) { background-color: transparent; }
@media (max-width: 420px) { .im-x-tabel-w .table :is(th, td) { padding-left: 3px; padding-right: 3px; } .im-x-tabel-w .table tfoot td, .im-x-tabel-w .table tbody td.mono, .im-x-tabel-w .table tbody td.amount { font-size: .72rem; } .im-x-tabel-w .table th { letter-spacing: .02em; } .im-x-tabel-w .im-x-tabel-tot tbody td { font-size: .76rem; } }
.im-x-tabel-w :focus-visible { outline: 3px solid var(--secondary); outline-offset: -2px; }
.im-x-tabel-w .table td { overflow-wrap: break-word; }
.im-x-tabel-w .table .amount { white-space: nowrap; }
.im-x-tabel-w .table th, .im-x-tabel-w .table td { padding-left: 7px; padding-right: 7px; }
/* 1 kruisdraad */
.im-x-tabel-kruis td, .im-x-tabel-kruis th { transition: background-color .25s ease; }
.im-x-tabel-kruis tbody td, .im-x-tabel-kruis tbody th { height: 44px; }
.im-x-tabel-kruis tbody tr:hover > *, .im-x-tabel-kruis tbody tr:focus-within > * { background: #f1f5ff; }
${[1, 2, 3].map((n) => `.im-x-tabel-kruis:has(tbody :is(td, th):nth-child(${n}):hover) :is(td, th):nth-child(${n}) { background: #f1f5ff; }
.im-x-tabel-kruis:has(tbody :is(td, th):nth-child(${n}):hover) tbody tr:hover > :nth-child(${n}) { background: #dfe8ff; }`).join("\n")}
.im-x-tabel-kruis tbody td[tabindex] { cursor: default; }
/* 2 glijdende markering */
.im-x-tabel-markw { position: relative; }
.im-x-tabel-mark { position: absolute; left: 0; top: 0; width: 4px; height: 1px; transform-origin: 0 0; background: linear-gradient(180deg, #00288e, #316bf3); transform: translateY(var(--y, 0px)) scaleY(var(--h, 0)); transition: transform .45s cubic-bezier(.2,.8,.2,1); pointer-events: none; }
.im-x-tabel-markw tbody tr > * { height: 44px; }
.im-x-tabel-markw tbody tr { cursor: pointer; transition: background-color .35s; }
.im-x-tabel-markw tbody tr[aria-selected="true"] { background: #f1f5ff; }
.im-x-tabel-markw tbody tr:hover { background: var(--surface-low); }
/* 3 totaal */
.im-x-tabel-tot tbody tr { cursor: pointer; transition: opacity .35s, background-color .3s; }
.im-x-tabel-tot tbody tr:hover { background: var(--surface-low); }
.im-x-tabel-tot tbody tr[data-telt="false"] { opacity: .5; }
.im-x-tabel-tot tbody tr[data-telt="false"] :is(td, th) { text-decoration: line-through; text-decoration-color: var(--outline); }
.im-x-tabel-tot tbody th { padding-top: 0; padding-bottom: 0; }
.im-x-tabel-tot tbody :is(th, td) { vertical-align: middle; }
.im-x-tabel-tot tbody td { white-space: nowrap; }
.im-x-tabel-tot tbody th button { display: inline-flex; align-items: center; min-width: 44px; min-height: 44px; padding: 0; border: 0; background: transparent; font: inherit; color: inherit; text-transform: inherit; letter-spacing: inherit; text-decoration: inherit; text-align: left; cursor: pointer; }
.im-x-tabel-tot tfoot th, .im-x-tabel-tot tfoot td { border-top: 2px solid var(--on-surface); border-bottom: 0; font-weight: 700; color: var(--on-surface); font-size: .86rem; text-transform: none; letter-spacing: 0; }
.im-x-tabel-tot tfoot td { font-variant-numeric: tabular-nums; }
/* 4 leeg met actie */
.im-x-tabel-leeg td.empty-cell { padding: 16px 10px; }
.im-x-tabel-leeg .im-x-tabel-lv { display: grid; justify-items: center; gap: 6px; }
.im-x-tabel-leeg .empty-icon { transition: transform .5s cubic-bezier(.2,.8,.2,1); }
.im-x-tabel-leeg tr:hover .empty-icon, .im-x-tabel-leeg tr:focus-within .empty-icon { transform: translateY(-3px) rotate(-6deg); }
.im-x-tabel-in { animation: im-x-tabel-in .5s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-x-tabel-in { from { opacity: 0; transform: translateY(-6px); } }
/* 5 kaarten */
.im-x-tabel-wissel { display: inline-flex; padding: 3px; margin-bottom: 8px; border-radius: 10px; background: var(--surface-low); border: 1px solid var(--outline-variant); }
.im-x-tabel-wissel button { position: relative; min-height: 38px; padding: 0 12px; border: 0; border-radius: 8px; background: transparent; font: inherit; font-size: .8rem; font-weight: 600; color: var(--on-surface-variant); cursor: pointer; transition: background-color .3s, color .3s, box-shadow .3s; }
.im-x-tabel-wissel button::after { content: ""; position: absolute; inset: -3px; }
.im-x-tabel-wissel button[aria-pressed="true"] { background: var(--surface-lowest); color: var(--primary); box-shadow: 0 1px 3px #0f2a5c26; }
.im-x-tabel-kaart .table thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
.im-x-tabel-kaart .table, .im-x-tabel-kaart .table tbody { display: block; background: transparent; }
.im-x-tabel-kaart .table tbody { display: grid; gap: 6px; }
.im-x-tabel-kaart .table tr { display: grid; grid-template-columns: 1fr auto; gap: 2px 10px; padding: 8px 10px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
.im-x-tabel-kaart .table th, .im-x-tabel-kaart .table td { display: block; padding: 0; border: 0; }
.im-x-tabel-kaart .table td[data-l]::before { content: attr(data-l) " "; color: var(--on-surface-variant); font-size: .74rem; }
.im-x-tabel-kaart .table tbody th { grid-column: 1 / -1; color: var(--on-surface); font-size: .86rem; text-transform: none; letter-spacing: 0; font-weight: 600; }
`;

export const js = `
(() => {
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Bedragen in gehele centen (BigInt); opmaak vanuit centen, nooit via een kommagetal.
  const eur = (c) => {
    const neg = c < 0n, a = neg ? -c : c, h = String(a / 100n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, "."), d = String(a % 100n).padStart(2, "0");
    return (neg ? "-" : "") + "€\\u00a0" + h + "," + d;
  };
  // 2 Markering glijdt naar de gekozen rij: eerst meten, dan schrijven.
  const meet = (w, tr) => { const r = w.getBoundingClientRect(), q = tr.getBoundingClientRect(); return { y: q.top - r.top + w.scrollTop, h: q.height }; };
  const zet = (w, tr, m) => {
    w.querySelectorAll("tbody tr").forEach((x) => x.setAttribute("aria-selected", String(x === tr)));
    w.style.setProperty("--y", m.y + "px"); w.style.setProperty("--h", m.h);
  };
  const markeer = (tr) => { const w = tr.closest(".im-x-tabel-markw"); zet(w, tr, meet(w, tr)); };
  const gekozen = (w) => w.querySelector("tbody tr[aria-selected=true]");
  const io = new IntersectionObserver((items) => {
    const lijst = items.filter((i) => i.isIntersecting).map((i) => i.target);
    const metingen = lijst.map((w) => [w, gekozen(w)]).filter((x) => x[1]).map(([w, tr]) => [w, tr, meet(w, tr)]);
    metingen.forEach(([w, tr, m]) => zet(w, tr, m));
    lijst.forEach((w) => io.unobserve(w));
  });
  document.querySelectorAll(".im-x-tabel-markw").forEach((w) => io.observe(w));
  let wacht = 0;
  addEventListener("resize", () => {
    cancelAnimationFrame(wacht);
    wacht = requestAnimationFrame(() => {
      const metingen = [...document.querySelectorAll(".im-x-tabel-markw")].map((w) => [w, gekozen(w)]).filter((x) => x[1]).map(([w, tr]) => [w, tr, meet(w, tr)]);
      metingen.forEach(([w, tr, m]) => zet(w, tr, m));
    });
  });
  // 3 Totaal telt naar de nieuwe som, in gehele centen.
  const totaal = (t) => {
    let som = 0n; t.querySelectorAll("tbody tr[data-telt=true]").forEach((r) => som += BigInt(r.dataset.c));
    const uit = t.querySelector("[data-im-x-tabel-som]"), van = BigInt(uit.dataset.nu || "0"), melding = t.closest(".im-x-tabel-w").querySelector("[role=status]");
    uit.dataset.nu = String(som);
    const klaar = () => { uit.textContent = eur(som); melding.textContent = "Totaal " + eur(som); };
    if (rustig) { klaar(); return; }
    const t0 = performance.now(), beurt = (uit._b = (uit._b || 0) + 1);
    const stap = (n) => { if (uit._b !== beurt) return; const p = Math.min(1, (n - t0) / 600), e = 1 - Math.pow(1 - p, 3);
      if (p >= 1) { klaar(); return; }
      uit.textContent = eur(van + (som - van) * BigInt(Math.round(e * 1000)) / 1000n); requestAnimationFrame(stap); };
    requestAnimationFrame(stap);
  };
  const wissel = (r) => { const aan = r.dataset.telt !== "true"; r.dataset.telt = String(aan); const b = r.querySelector("button"); if (b) b.setAttribute("aria-pressed", String(aan)); totaal(r.closest("table")); };
  document.addEventListener("click", (e) => {
    const doel = e.target.closest && e.target.closest(".im-x-tabel-markw tbody tr, .im-x-tabel-tot tbody tr, [data-im-x-tabel-nieuw], [data-im-x-tabel-weergave]");
    if (!doel) return;
    if (doel.matches(".im-x-tabel-markw tbody tr")) { markeer(doel); return; }
    if (doel.matches(".im-x-tabel-tot tbody tr")) { wissel(doel); return; }
    if (doel.matches("[data-im-x-tabel-nieuw]")) {
      const tb = doel.closest("tbody"), tabel = doel.closest("table"), w = tabel.closest(".im-x-tabel-w");
      tb.innerHTML = '<tr class="im-x-tabel-in"><th scope="row" tabindex="-1">2026-0001</th><td>Studio Jansen</td><td class="amount">€\\u00a00,00</td></tr>';
      tabel.querySelector("thead").hidden = false;
      w.querySelector("[role=status]").textContent = "Conceptfactuur 2026-0001 toegevoegd.";
      tb.querySelector("th").focus({ preventScroll: true });
      return;
    }
    const w = doel.closest(".im-x-tabel-w"), kaart = doel.dataset.imXTabelWeergave === "kaart";
    doel.parentNode.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === doel)));
    w.classList.toggle("im-x-tabel-kaart", kaart);
    if (!rustig) w.querySelector(".table").animate([{ opacity: 0, transform: "translateY(6px) scale(.99)" }, { opacity: 1, transform: "none" }], { duration: 450, easing: "cubic-bezier(.2,.8,.2,1)" });
  });
  document.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches(".im-x-tabel-markw tbody tr")) { e.preventDefault(); markeer(e.target); } });
  document.addEventListener("im-herspeel", (e) => {
    const w = e.target.querySelector && e.target.querySelector(".im-x-tabel-markw");
    if (w) { const rijen = [...w.querySelectorAll("tbody tr")]; rijen.forEach((r, i) => setTimeout(() => markeer(r), i * 450)); }
    const t = e.target.querySelector && e.target.querySelector(".im-x-tabel-tot");
    if (t) { t.querySelector("[data-im-x-tabel-som]").dataset.nu = "0"; totaal(t); }
    const l = e.target.querySelector && e.target.querySelector("[data-im-x-tabel-begin]");
    if (l) {
      l.innerHTML = l._begin; const tb = l.closest("table"); tb.querySelector("thead").hidden = true;
      tb.closest(".im-x-tabel-w").querySelector("[role=status]").textContent = "";
    }
  });
  document.querySelectorAll("[data-im-x-tabel-begin]").forEach((l) => { l._begin = l.innerHTML; });
})();
`;

// Bedragen in gehele centen; opmaak vanuit centen (I1).
const eur = (c) => { const h = String(Math.trunc(c / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, "."); return `€&nbsp;${h},${String(c % 100).padStart(2, "0")}`; };
const eurTekst = (c) => eur(c).replace("&nbsp;", " ");
const rijen = [["Zon", "Advies", 121000], ["Appel", "Hosting", 4900], ["Bakker", "Licenties", 61250]];
const kop3 = `<thead><tr><th scope="col">Klant</th><th scope="col">Post</th><th scope="col" class="amount">Bedrag</th></tr></thead>`;
const som = rijen.reduce((s, r) => s + r[2], 0);
const wrap = (label, inner, klasse = "") => `<div class="im-x-tabel-w${klasse}" role="region" tabindex="0" aria-label="${label}">${inner}</div>`;

export const varianten = [
  variant("Rij en kolom lichten op", wrap("Facturen", `<table class="table im-x-tabel-kruis"><caption class="sr-only">Facturen</caption>${kop3}<tbody>${rijen.map((r) => `<tr><th scope="row">${r[0]}</th><td>${r[1]}</td><td class="amount" tabindex="0">${eur(r[2])}</td></tr>`).join("")}</tbody></table>`), "Onder de aanwijzer krijgen de rij en de kolom een zachte tint en de cel zelf een iets diepere; zo lees je in een brede tabel makkelijk kruisverbanden. De rijtint werkt ook met focus op een bedrag."),
  variant("Markering glijdt naar de rij", wrap("Journaalregels", `<table class="table"><caption class="sr-only">Journaalregels</caption><thead><tr><th scope="col">Regel</th><th scope="col" class="amount">Bedrag</th></tr></thead><tbody>${["Regel 1", "Regel 2", "Regel 3"].map((r, i) => `<tr tabindex="0" aria-selected="${i === 1}"><th scope="row">${r}</th><td class="amount">${eur([1000, 2000, 3000][i])}</td></tr>`).join("")}</tbody></table><span class="im-x-tabel-mark" aria-hidden="true"></span>`, " im-x-tabel-markw"), "De gemarkeerde rij (prop gemarkeerd) krijgt een balk in de hoofdkleur die naar een andere rij glijdt zodra je die kiest, met klik, Enter of spatie."),
  variant("Totaalregel rekent mee", wrap("Facturen met totaal", `<table class="table im-x-tabel-tot"><caption class="sr-only">Facturen met totaal</caption>${kop3}<tbody>${rijen.map((r) => `<tr data-telt="true" data-c="${r[2]}"><th scope="row"><button type="button" aria-pressed="true" aria-label="${r[0]}, ${r[1]}, ${eurTekst(r[2])}, meetellen">${r[0]}</button></th><td>${r[1]}</td><td class="amount mono">${eur(r[2])}</td></tr>`).join("")}</tbody><tfoot><tr><th scope="row" colspan="2">Totaal</th><td class="amount mono" data-im-x-tabel-som data-nu="${som}">${eur(som)}</td></tr></tfoot></table><p class="sr-only" role="status"></p>`), "Bedragen rechts en in monospace, met een totaalregel. Kies een klant om de rij buiten het totaal te houden: de rij vervaagt en het totaal telt vloeiend naar de nieuwe som, in gehele centen. Opnieuw afspelen telt op vanaf nul."),
  variant("Lege tabel met actie", wrap("Facturen", `<table class="table im-x-tabel-leeg"><caption class="sr-only">Facturen</caption><thead hidden><tr><th scope="col">Nummer</th><th scope="col">Klant</th><th scope="col" class="amount">Bedrag</th></tr></thead><tbody data-im-x-tabel-begin><tr><td colspan="3" class="empty-cell"><div class="im-x-tabel-lv"><span class="empty-icon" aria-hidden="true">+</span><span>Nog geen facturen.</span><button type="button" class="btn btn-secondary" data-im-x-tabel-nieuw>Eerste factuur maken</button></div></td></tr></tbody></table><p class="sr-only" role="status"></p>`), "De TabelLeeg-rij met één actie; het icoon komt iets omhoog bij hover of focus. Na de klik verschijnen de koppen en schuift de eerste conceptregel rustig in."),
  variant("Tabel of kaarten", wrap("Boekingen", `<div class="im-x-tabel-wissel" role="group" aria-label="Weergave"><button type="button" aria-pressed="true" data-im-x-tabel-weergave="tabel">Tabel</button><button type="button" aria-pressed="false" data-im-x-tabel-weergave="kaart">Kaarten</button></div><table class="table"><caption class="sr-only">Boekingen</caption><thead><tr><th scope="col">Datum</th><th scope="col">Post</th><th scope="col" class="amount">Bedrag</th></tr></thead><tbody><tr><th scope="row">16-10-2026</th><td data-l="Post:">Advies</td><td class="amount mono">${eur(121000)}</td></tr><tr><th scope="row">17-10-2026</th><td data-l="Post:">Hosting</td><td class="amount mono">${eur(4900)}</td></tr></tbody></table>`), "De mobiele kaartvariant: dezelfde rijen worden kaarten met de datum als kop, en de wissel schuift ze zacht in beeld. Voor telefoons, waar drie kolommen te krap worden."),
];
