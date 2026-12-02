// Datatabel met diepte: twee varianten op .datatabel / .table.zebra met bedragen in .amount.
import { diepte } from "../runtime.mjs";

export const css = `
.im-d-datatabel-pod { width: 100%; max-width: 360px; min-width: 0; padding: 8px 6px 26px; }
.im-d-datatabel-kaart { position: relative; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface-lowest);
  box-shadow: 0 1px 2px rgba(15,42,92,.12), 0 1px 3px rgba(15,42,92,.10); }
.im-d-datatabel-kaart .table { font-size: .84rem; }
.im-d-datatabel-kaart .table th, .im-d-datatabel-kaart .table td { overflow-wrap: normal; hyphens: manual; }
.im-d-datatabel-kaart .table .amount { white-space: nowrap; }
.im-d-datatabel-status { margin: 10px 2px 0; font-size: .8rem; color: var(--on-surface-variant); min-height: 1.3em; }
/* 1. Vaste kop die een schaduwband krijgt zodra de rijen eronder schuiven */
.im-d-datatabel-schuif { max-height: 188px; overflow: auto; border-radius: 11px; overscroll-behavior: contain; }
.im-d-datatabel-schuif:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.im-d-datatabel-schuif .table { margin: 0; }
.im-d-datatabel-schuif .table thead th { position: sticky; top: 0; z-index: 2; background: var(--surface-low); border-bottom: 1px solid var(--outline-variant); }
/* Eén band over de volle breedte, vastgemaakt aan de laatste kolomkop: geen naad op de celgrens */
.im-d-datatabel-schuif .table thead th:last-child::after { content: ""; position: absolute; top: 100%; left: -2000px; right: 0; height: 12px; pointer-events: none; opacity: 0;
  background: linear-gradient(to bottom, rgba(15,42,92,.16), color-mix(in srgb, var(--color-overlay) 6%, transparent) 40%, transparent); transition: opacity .3s cubic-bezier(.2,.8,.2,1); }
.im-d-datatabel-gescrold .table thead th:last-child::after { opacity: 1; }
.im-d-datatabel-gescrold .table thead th { background: var(--surface-lowest); border-bottom-color: var(--outline); }
/* 2. Gekozen rij die iets wordt opgetild */
.im-d-datatabel-rijen { position: relative; border-radius: 11px; }
.im-d-datatabel-rijen .table { margin: 0; border-radius: 11px; }
.im-d-datatabel-rijen .table td { vertical-align: middle; }
.im-d-datatabel-rijen .table thead th:first-child { border-top-left-radius: 11px; }
.im-d-datatabel-rijen .table thead th:last-child { border-top-right-radius: 11px; }
.im-d-datatabel-rijen .table tbody tr:last-child td { border-bottom: 0; }
.im-d-datatabel-rijen .table tbody tr { position: relative; transition: transform .3s cubic-bezier(.2,.8,.2,1); }
.im-d-datatabel-rijen .table tbody tr.im-d-datatabel-gekozen { z-index: 1; transform: translateY(-2px); background: var(--surface-lowest); }
.im-d-datatabel-rijen .table tbody tr.im-d-datatabel-gekozen td { border-bottom-color: transparent; font-weight: 600; }
.im-d-datatabel-keuze { position: relative; display: flex; align-items: center; justify-content: center; min-width: 44px; min-height: 44px; margin: -8px -4px -8px 0; cursor: pointer; }
.im-d-datatabel-keuze input { width: 18px; height: 18px; margin: 0; accent-color: var(--primary); }
.im-d-datatabel-keuze:has(input:focus-visible) { outline: 3px solid var(--secondary); outline-offset: -3px; border-radius: 8px; }
.im-d-datatabel-keuzecel { width: 44px; padding-left: 4px !important; padding-right: 0 !important; }
.im-d-datatabel-til { position: absolute; z-index: 2; left: 0; right: 0; top: 0; height: 0; border-radius: 8px; pointer-events: none; opacity: 0;
  transition: transform .3s cubic-bezier(.2,.8,.2,1), opacity .3s; }
.im-d-datatabel-til::before, .im-d-datatabel-til::after { content: ""; position: absolute; inset: 0; border-radius: inherit; }
.im-d-datatabel-til::before { box-shadow: 0 2px 4px rgba(15,42,92,.12), 0 4px 12px rgba(15,42,92,.14); }
.im-d-datatabel-til::after { box-shadow: inset 4px 0 0 var(--primary), 0 0 0 1px var(--outline-variant); }
.im-d-datatabel-til.im-d-datatabel-zichtbaar { opacity: 1; }
/* Donker thema: de schaduw valt weg, dus de hoogte blijft zichtbaar als lichtere rand */
:root[data-theme="dark"] .im-d-datatabel-kaart { border-color: var(--outline); }
:root[data-theme="dark"] .im-d-datatabel-gescrold .table thead th { background: var(--surface-low); border-bottom-color: var(--outline); }
:root[data-theme="dark"] .im-d-datatabel-schuif .table thead th:last-child::after {
  background: linear-gradient(to bottom, var(--immersie-schaduw), var(--immersie-schaduw) 50%, transparent), linear-gradient(to bottom, var(--immersie-schaduw), transparent), linear-gradient(to bottom, var(--immersie-schaduw), var(--immersie-schaduw) 30%, transparent); }
:root[data-theme="dark"] .im-d-datatabel-til::before { box-shadow: 0 2px 4px var(--immersie-schaduw), 0 4px 12px var(--immersie-schaduw); }
:root[data-theme="dark"] .im-d-datatabel-til::after { box-shadow: inset 4px 0 0 var(--primary), 0 0 0 1px var(--outline); }
:root[data-theme="dark"] .im-d-datatabel-rijen .table tbody tr.im-d-datatabel-gekozen { background: var(--surface-low); }
@media (prefers-reduced-motion: reduce) { .im-d-datatabel-schuif .table thead th:last-child::after, .im-d-datatabel-rijen .table tbody tr, .im-d-datatabel-til { transition: none; } }
`;

export const js = `
(() => {
  const euro = (c) => "€\\u00a0" + String(Math.floor(c / 100)).replace(/\\B(?=(\\d{3})+(?!\\d))/g, ".") + "," + String(c % 100).padStart(2, "0");
  const reduceer = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // 1. Kop: schaduw alleen als er rijen onder de kop weggeschoven zijn (scroll bubbelt niet, dus capture).
  document.addEventListener("scroll", (e) => {
    const s = e.target;
    if (!s || !s.matches || !s.matches(".im-d-datatabel-schuif")) return;
    const kaart = s.closest(".im-d-datatabel-kaart");
    const nu = s.scrollTop > 0;
    kaart.classList.toggle("im-d-datatabel-gescrold", nu);
    const st = kaart.parentNode.querySelector(".im-d-datatabel-status");
    if (st) st.textContent = nu ? "Kop staat vast, de rijen schuiven eronder." : "Kop ligt gelijk met de rijen.";
  }, true);
  // 2. Gekozen rij: de rij komt 2 px omhoog en een schaduwlaag schuift mee.
  const plaats = (fig) => {
    const wrap = fig.querySelector(".im-d-datatabel-rijen");
    if (!wrap) return;
    const til = wrap.querySelector(".im-d-datatabel-til");
    const rij = wrap.querySelector("tr.im-d-datatabel-gekozen");
    const st = fig.querySelector(".im-d-datatabel-status");
    if (!rij) { til.classList.remove("im-d-datatabel-zichtbaar"); if (st) st.textContent = "Geen rij gekozen: alle rijen liggen op dezelfde hoogte."; return; }
    const w = wrap.getBoundingClientRect(), r = rij.getBoundingClientRect();
    if (!r.height) return;
    // r.top bevat de lopende translate van de rij zelf; haal die eraf en trek dan de 2 px optilling af.
    const eigen = new DOMMatrixReadOnly(getComputedStyle(rij).transform).m42 || 0;
    til.style.height = r.height + "px";
    til.style.transform = "translateY(" + (r.top - w.top - eigen - 2) + "px)";
    til.classList.add("im-d-datatabel-zichtbaar");
    const inv = rij.querySelector("input");
    if (st) st.textContent = "Gekozen en opgetild: " + inv.dataset.naam + ", " + euro(Number(inv.dataset.cent)) + ".";
  };
  const kies = (fig) => {
    fig.querySelectorAll("tbody tr").forEach((tr) => {
      const i = tr.querySelector("input");
      tr.classList.toggle("im-d-datatabel-gekozen", !!(i && i.checked));
    });
    plaats(fig);
  };
  document.addEventListener("change", (e) => {
    const i = e.target;
    if (!i.matches || !i.matches(".im-d-datatabel-keuze input")) return;
    kies(i.closest("figure"));
  });
  const io = new IntersectionObserver((lijst) => lijst.forEach((l) => { if (l.isIntersecting) kies(l.target); }));
  const ro = new ResizeObserver((lijst) => lijst.forEach((l) => plaats(l.target.closest("figure"))));
  document.querySelectorAll(".im-d-datatabel-rijen").forEach((w) => { io.observe(w.closest("figure")); ro.observe(w); });
  document.addEventListener("im-herspeel", (e) => {
    const fig = e.target;
    const s = fig.querySelector(".im-d-datatabel-schuif");
    if (s) {
      s.scrollTop = 0;
      setTimeout(() => s.scrollTo({ top: 90, behavior: reduceer() ? "auto" : "smooth" }), 450);
    }
    const w = fig.querySelector(".im-d-datatabel-rijen");
    if (w) {
      const radios = w.querySelectorAll("input");
      radios.forEach((r) => { r.checked = false; });
      kies(fig);
      setTimeout(() => { radios[1].checked = true; kies(fig); }, 450);
    }
  });
})();
`;

const bedrag = (c) => "€&nbsp;" + String(Math.floor(c / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "," + String(c % 100).padStart(2, "0");
const data = [["Utrecht", 125000], ["Almere", 50000], ["Zwolle", 98075], ["Breda", 231050], ["Leiden", 64020], ["Groningen", 187500], ["Tilburg", 72310], ["Arnhem", 143990]];

const rijenScroll = data.map(([p, c]) => `<tr><td>${p}</td><td class="amount">${bedrag(c)}</td></tr>`).join("");
const rijenKies = data.slice(0, 5).map(([p, c], i) =>
  `<tr${i === 1 ? ' class="im-d-datatabel-gekozen"' : ""}><td class="im-d-datatabel-keuzecel"><label class="im-d-datatabel-keuze"><input type="radio" name="im-d-datatabel-kies" data-naam="${p}" data-cent="${c}"${i === 1 ? " checked" : ""} aria-label="Kies ${p}"></label></td><td>${p}</td><td class="amount">${bedrag(c)}</td></tr>`).join("");

export const varianten = [
  diepte(
    "Vaste kop met schaduw bij scrollen",
    `<div class="im-d-datatabel-pod"><div class="im-d-datatabel-kaart"><div class="im-d-datatabel-schuif" tabindex="0" role="region" aria-label="Omzet per plaats, scrollbaar"><table class="table zebra"><thead><tr><th scope="col">Plaats</th><th scope="col" class="amount">Omzet</th></tr></thead><tbody>${rijenScroll}</tbody></table></div></div><p class="im-d-datatabel-status" role="status">Kop ligt gelijk met de rijen.</p></div>`,
    "Hier gaat het om hoogte: de kop zweeft boven de rijen. De tabel ligt als kaart op een laag hoogteniveau en de kop heeft een eigen vlak. Zodra je scrolt, valt er een zachte schaduwband van de kop op de rijen die eronder wegschuiven. Dit is geen scrollhint voor extra kolommen, maar het teken dat de kop boven de rijen vastzit. De band staat vooraf op een pseudo-element, alleen de opacity beweegt. De tekst eronder meldt de toestand, dus de diepte is niet het enige teken. Gebruik dit voor lange tabellen waar de kolomkoppen in beeld moeten blijven.",
  ),
  diepte(
    "Gekozen rij opgetild",
    `<div class="im-d-datatabel-pod"><div class="im-d-datatabel-kaart"><div class="im-d-datatabel-rijen"><table class="table zebra"><thead><tr><th scope="col"><span class="sr-only">Kies</span></th><th scope="col">Plaats</th><th scope="col" class="amount">Omzet</th></tr></thead><tbody>${rijenKies}</tbody></table><span class="im-d-datatabel-til" aria-hidden="true"></span></div></div><p class="im-d-datatabel-status" role="status"></p></div>`,
    "Hier komt één rij naar voren; het is geen meervoudige selectie met een lopende som. Kies een rij met de keuzerondjes (pijltjestoetsen werken ook). De gekozen rij komt 2 px omhoog, wordt lichter en krijgt een blauwe balk links en een tweelaagse schaduw; die laag schuift mee naar een andere rij. Alleen transform en opacity bewegen. De regel eronder noemt de keuze en het bedrag, dus de diepte is niet het enige teken. Gebruik dit voor tabellen waar je één rij wilt bekijken voordat je er iets mee doet.",
  ),
];
