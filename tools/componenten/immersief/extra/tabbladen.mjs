// Aanvullende immersieve varianten van Tabbladen (kandidaat-component). Klassen: .im-x-tabbladen-
// Elke variant is een echte tablist: klik, pijl links/rechts, Home en End; roving tabindex.
import { variant } from "../runtime.mjs";

const p = "im-x-tabbladen-";
const zacht = "cubic-bezier(.2,.8,.2,1)";

export const css = `
.${p}w { width: 100%; max-width: 380px; min-width: 0; text-align: left; }
.${p}lijst { position: relative; display: flex; gap: 2px; border-bottom: 1px solid var(--outline-variant); overflow-x: auto; scrollbar-width: thin; scroll-padding-inline: 28px; }
.${p}lijst [role="tab"] { position: relative; display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 10px; border: 0; background: transparent; color: var(--on-surface-variant); font: inherit; font-weight: 600; white-space: nowrap; flex: none; cursor: pointer; transition: color .4s ${zacht}; }
.${p}lijst [role="tab"]:hover { color: var(--on-surface); }
.${p}lijst [role="tab"][aria-selected="true"] { color: var(--primary); }
.${p}lijst [role="tab"]:focus-visible { outline: 3px solid var(--primary); outline-offset: -3px; border-radius: 4px; }
.${p}paneel { padding: 14px 4px; font-size: .88rem; overflow-wrap: break-word; }
.${p}paneel[hidden] { display: none; }
.${p}paneel:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; border-radius: 4px; }
/* 1. Glijdende onderstreping */
.${p}gl .${p}lijst { scrollbar-width: none; -webkit-mask: linear-gradient(90deg, #000 calc(100% - 22px), transparent); mask: linear-gradient(90deg, #000 calc(100% - 22px), transparent); padding-right: 18px; }
.${p}gl .${p}lijst::-webkit-scrollbar { display: none; }
.${p}streep { position: absolute; left: 0; bottom: 0; width: 1px; height: 3px; border-radius: 3px 3px 0 0; background: var(--primary); transform-origin: left; transform: translateX(var(--x, 0px)) scaleX(var(--b, 0)); transition: transform .45s ${zacht}; pointer-events: none; }
/* 2. Schuivend paneel */
.${p}venster { overflow: hidden; }
.${p}schuif .${p}paneel:not([hidden]) { animation: ${p}van .5s ${zacht}; }
.${p}schuif[data-richting="links"] .${p}paneel:not([hidden]) { animation-name: ${p}vanl; }
@keyframes ${p}van { from { opacity: 0; transform: translateX(24px); } to { opacity: 1; transform: none; } }
@keyframes ${p}vanl { from { opacity: 0; transform: translateX(-24px); } to { opacity: 1; transform: none; } }
.${p}schuif [role="tab"][aria-selected="true"] { box-shadow: inset 0 -2px 0 var(--primary); }
/* 3. Tellers */
.${p}tel { padding: 0 7px; border-radius: 999px; background: var(--surface-container); color: var(--on-surface); font-size: .75rem; font-variant-numeric: tabular-nums; transition: background-color .4s ${zacht}, color .4s ${zacht}; }
.${p}tellers [role="tab"][aria-selected="true"] { box-shadow: inset 0 -2px 0 var(--primary); }
.${p}tellers [role="tab"][aria-selected="true"] .${p}tel { background: var(--primary); color: #fff; animation: ${p}pop .45s ${zacht}; }
@keyframes ${p}pop { from { transform: scale(.75); } to { transform: none; } }
.${p}tellers .${p}lijst, .${p}uitleg .${p}lijst { scrollbar-width: none; -webkit-mask: linear-gradient(90deg, #000 calc(100% - 22px), transparent); mask: linear-gradient(90deg, #000 calc(100% - 22px), transparent); padding-right: 18px; }
.${p}tellers .${p}lijst::-webkit-scrollbar, .${p}uitleg .${p}lijst::-webkit-scrollbar { display: none; }
.${p}tellers [role="tab"] { padding: 0 8px; }
/* 4. Scrollbaar */
.${p}rol { overflow-x: auto; scrollbar-width: none; scroll-behavior: smooth; scroll-padding-inline: 28px; -webkit-mask: linear-gradient(90deg, transparent, #000 18px, #000 calc(100% - 18px), transparent); mask: linear-gradient(90deg, transparent, #000 18px, #000 calc(100% - 18px), transparent); }
.${p}rol::-webkit-scrollbar { display: none; }
.${p}rol .${p}lijst { width: max-content; min-width: 100%; padding: 0 12px; }
.${p}rol [role="tab"][aria-selected="true"] { box-shadow: inset 0 -2px 0 var(--primary); }
.${p}smal { max-width: 300px; }
/* 5. Uitgeschakeld met uitleg */
.${p}uitleg [role="tab"][aria-selected="true"] { box-shadow: inset 0 -2px 0 var(--primary); }
.${p}uitleg [role="tab"][aria-disabled="true"] { color: var(--on-surface-variant); opacity: .6; cursor: not-allowed; }
.${p}slot { font-size: .8rem; }
.${p}waarom { margin: 8px 0 0; padding: 8px 10px; border-radius: 6px; background: var(--surface-low); font-size: .8rem; color: var(--on-surface-variant); opacity: 0; transform: translateY(-3px); transition: opacity .4s ease, transform .45s ${zacht}; }
.${p}uitleg:has([aria-disabled="true"]:hover) .${p}waarom, .${p}uitleg:has([aria-disabled="true"]:focus-visible) .${p}waarom, .${p}uitleg.${p}toon .${p}waarom { opacity: 1; transform: none; }
`;

export const js = `
(() => {
  const P = "${p}";
  // Meten en schrijven zijn gescheiden: eerst alle maten lezen, dan alle schrijfbeurten.
  function maat(w) {
    const s = w.querySelector("." + P + "streep"), t = w.querySelector('[role=tab][aria-selected="true"]');
    if (!s || !t) return null;
    return { s, x: t.offsetLeft + 12, b: Math.max(t.offsetWidth - 24, 0) };
  }
  function zet(m, rek) {
    if (!m) return;
    const { s, x, b } = m;
    if (rek && s.dataset.x !== undefined) {
      // Rekken: eerst over oud en nieuw samen, daarna krimpt de streep naar het nieuwe tabblad.
      const ox = +s.dataset.x, ob = +s.dataset.b, van = Math.min(ox, x), tot = Math.max(ox + ob, x + b);
      s.style.setProperty("--x", van + "px"); s.style.setProperty("--b", tot - van);
      clearTimeout(s._t);
      s._t = setTimeout(() => { s.style.setProperty("--x", x + "px"); s.style.setProperty("--b", b); }, 170);
    } else { s.style.setProperty("--x", x + "px"); s.style.setProperty("--b", b); }
    s.dataset.x = x; s.dataset.b = b;
  }
  const zichtbaar = new Set();
  function streep(w, rek) { zet(maat(w), rek); }
  function allemaal() { const m = [...zichtbaar].map(maat); m.forEach((x) => zet(x, false)); }
  let raf = 0;
  const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => {
    const nieuw = [];
    es.forEach((e) => { if (e.isIntersecting) { if (!zichtbaar.has(e.target)) nieuw.push(e.target); zichtbaar.add(e.target); } else zichtbaar.delete(e.target); });
    const m = nieuw.map(maat); m.forEach((x) => zet(x, false));
  }) : null;
  function bijScroll(tab) { const w = tab.closest("." + P + "w"); let l = tab.parentElement; while (l && l !== w) { if (l.scrollWidth > l.clientWidth) { tab.scrollIntoView({ block: "nearest", inline: "nearest" }); return; } l = l.parentElement; } }
  // Roving tabindex: een uitgeschakeld tabblad krijgt de focus alleen tijdelijk; daarna weer een enkele tabstop.
  function rust(lijst) { const tabs = [...lijst.querySelectorAll("[role=tab]")], sel = tabs.find((t) => t.getAttribute("aria-selected") === "true"); tabs.forEach((t) => { t.tabIndex = t === sel ? 0 : -1; }); }
  function kies(tab, focus) {
    const w = tab.closest("." + P + "w");
    if (tab.getAttribute("aria-disabled") === "true") { w.classList.add(P + "toon"); return; }
    w.classList.remove(P + "toon");
    const tabs = [...w.querySelectorAll("[role=tab]")], oud = tabs.findIndex((t) => t.getAttribute("aria-selected") === "true");
    w.dataset.richting = tabs.indexOf(tab) < oud ? "links" : "rechts";
    tabs.forEach((t) => { const ja = t === tab; t.setAttribute("aria-selected", String(ja)); t.tabIndex = ja ? 0 : -1;
      const pn = document.getElementById(t.getAttribute("aria-controls")); if (pn) pn.hidden = !ja; });
    if (focus) tab.focus({ preventScroll: true });
    streep(w, true);
    bijScroll(tab);
  }
  const alle = document.querySelectorAll("." + P + "w");
  if (io) alle.forEach((w) => io.observe(w)); else alle.forEach((w) => { zichtbaar.add(w); streep(w, false); });
  addEventListener("resize", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(allemaal); }, { passive: true });
  document.addEventListener("click", (e) => { const t = e.target.closest && e.target.closest("." + P + "w [role=tab]"); if (t) kies(t, false); });
  document.addEventListener("focusout", (e) => { const t = e.target.closest && e.target.closest("." + P + "w [role=tab][aria-disabled=true]"); if (t) rust(t.parentElement); });
  document.addEventListener("keydown", (e) => {
    const t = e.target.closest && e.target.closest("." + P + "w [role=tab]");
    if (!t) return;
    const tabs = [...t.closest("[role=tablist]").querySelectorAll("[role=tab]")];
    const i = tabs.indexOf(t);
    let n = null;
    if (e.key === "ArrowRight") n = (i + 1) % tabs.length; else if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") n = 0; else if (e.key === "End") n = tabs.length - 1;
    if (n === null) return;
    e.preventDefault();
    const doel = tabs[n];
    if (doel.getAttribute("aria-disabled") === "true") { tabs.forEach((x) => { x.tabIndex = -1; }); doel.tabIndex = 0; doel.focus({ preventScroll: true }); bijScroll(doel); doel.closest("." + P + "w").classList.add(P + "toon"); return; }
    kies(doel, true);
  });
})();
`;

let teller = 0;
function tabs(namen, { extra = "", lijstExtra = "", na = "", label = "Weergave", tel = [], uit = [], inhoud = [], uitleg = "" } = {}) {
  const g = `${p}${++teller}`;
  const t = namen.map((n, i) => `<button type="button" role="tab" id="${g}-t${i}" aria-controls="${g}-p${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}"${uit.includes(i) ? ` aria-disabled="true" aria-describedby="${g}-waarom"` : ""}>${uit.includes(i) ? `<span class="${p}slot" aria-hidden="true">🔒</span>` : ""}${n}${tel[i] !== undefined ? ` <span class="${p}tel">${tel[i]}</span>` : ""}</button>`).join("");
  const pn = namen.map((n, i) => `<div class="${p}paneel" role="tabpanel" id="${g}-p${i}" aria-labelledby="${g}-t${i}" tabindex="0"${i === 0 ? "" : " hidden"}>${inhoud[i] ?? n}</div>`).join("");
  return { t, pn, g, label, extra, lijstExtra, na: uitleg ? `<p class="${p}waarom" id="${g}-waarom" role="status" aria-live="polite">${uitleg}</p>` : na };
}
const bouw = ({ t, pn, label, extra, lijstExtra, na }, omhul = (x) => x) =>
  `<div class="${p}w ${extra}">${omhul(`<div class="${p}lijst" role="tablist" aria-label="${label}">${t}${lijstExtra}</div>`)}<div class="${p}venster">${pn}</div>${na}</div>`;

export const varianten = [
  variant(
    "Glijdende onderstreping",
    bouw(tabs(["Alle", "Te beoordelen", "Ongekoppeld", "Afgeletterd"], { extra: `${p}gl ${p}smal`, lijstExtra: `<span class="${p}streep" aria-hidden="true"></span>`, label: "Banktransacties", inhoud: ["Alle banktransacties van deze maand.", "Voorstellen die op jouw akkoord wachten.", "Transacties zonder gekoppelde factuur.", "Transacties die al zijn afgeletterd."] })),
    "Een korte, afgeronde streep onder de tekst (boven de dunne lijn onder de rij) glijdt naar het gekozen tabblad en rekt onderweg even over beide tabbladen uit (alleen transform). De rij vervaagt zacht aan de rand als er meer tabbladen zijn."
  ),
  variant(
    "Paneel dat meeschuift",
    bouw(tabs(["Balans", "W&amp;V", "Kasstroom"], { extra: `${p}schuif`, label: "Rapporten", inhoud: ["Activa en passiva per 31-12-2026.", "Omzet €&nbsp;184.250,00, resultaat €&nbsp;50.935,45.", "Saldo liquide middelen steeg met €&nbsp;17.512,18."] })),
    "Het nieuwe paneel schuift zacht in vanuit de kant van het gekozen tabblad (rechts of links), zodat je voelt waar je naartoe gaat. Voor rapporten die je naast elkaar vergelijkt."
  ),
  variant(
    "Tellers die oplichten",
    bouw(tabs(["Open", "Opgelost", "Archief"], { extra: `${p}tellers`, label: "Meldingen", tel: [12, 48], inhoud: ["Twaalf open meldingen.", "Achtenveertig opgeloste meldingen.", "Het archief is leeg."] })),
    "De teller van het actieve tabblad kleurt in en veert een fractie op; de teller hoort bij de toegankelijke naam (bijvoorbeeld \"Open 12\") en een tabblad zonder teller toont alleen de naam. Voor de toestand Met tellers."
  ),
  variant(
    "Scrollbaar met zachte randen",
    bouw(tabs(["Algemeen", "Facturen", "Btw", "Gebruikers", "Koppelingen", "Export"], { extra: `${p}smal`, label: "Instellingen", inhoud: ["Naam en adres van de administratie.", "Nummerreeks en betaaltermijn.", "Tijdvak en afrondingsmethode.", "Leden en rollen.", "Bank en webshop.", "Volledige export als XAF of XLSX."] }), (x) => `<div class="${p}rol">${x}</div>`),
    "Op een smal scherm scrolt alleen de tablist; de randen vervagen zacht zodat je ziet dat er meer is, en het gekozen tabblad schuift vloeiend in beeld. De pagina krijgt geen horizontale scroll."
  ),
  variant(
    "Uitgeschakeld met uitleg",
    bouw(tabs(["Balans", "W&amp;V", "Consolidatie"], { extra: `${p}uitleg`, label: "Rapporten", uit: [2], inhoud: ["Balans per 31-12-2026.", "Winst-en-verliesrekening 2026.", "Consolidatie"], uitleg: "Consolidatie vraagt een tweede administratie." })),
    "Het uitgeschakelde tabblad blijft met de pijltjes bereikbaar (aria-disabled), zodat de reden kan worden getoond: bij aanwijzen, focus of klik schuift de uitleg rustig in. Voor de toestand Uitgeschakeld tabblad."
  ),
];
