// Immersieve varianten van Tabs (packages/ui, ronde 2). Klassen: .im-x-tabs-
// Elke variant is een echte tablist volgens WAI-ARIA: klik, pijl links/rechts (loopt rond), Home en End, roving
// tabindex en automatische activering. Uitgeschakelde tabs worden overgeslagen, zoals in het component.
// Samenhang: de markering glijdt zoals bij Tabbladen (standaard "Glijdende onderstreping").
import { variant } from "../runtime.mjs";

const p = "im-x-tabs-";
const zacht = "cubic-bezier(.2,.8,.2,1)";

export const css = `
.${p}w { width: 100%; max-width: 400px; min-width: 0; text-align: left; }
.${p}w .tabs, .${p}w .tabs-pil { position: relative; max-width: 100%; }
.${p}w .tabs { overflow-x: auto; scrollbar-width: thin; }
.${p}icoon .tab { padding: 0 8px; }
.${p}w .tab { position: relative; z-index: 1; display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; flex: none; transition: color 160ms ${zacht}; }
.${p}w .tab:focus-visible { outline: 3px solid var(--primary); outline-offset: -3px; border-radius: 4px; }
.${p}paneel { padding: 12px 4px; font-size: .88rem; overflow-wrap: anywhere; }
.${p}paneel[hidden] { display: none; }
.${p}paneel:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; border-radius: 4px; }
/* Glijdende markering (onderstreping en pil) */
.${p}glij .tab.actief { border-bottom-color: transparent; }
.${p}streep { position: absolute; left: 0; bottom: -1px; width: 1px; height: 2px; background: var(--primary); transform-origin: left; transform: translateX(var(--x, 0px)) scaleX(var(--b, 0)); transition: transform 240ms ${zacht}; pointer-events: none; }
.${p}pil .tabs-pil { display: flex; width: max-content; }
.${p}pil .tab.actief { background: transparent; }
.${p}vlak { position: absolute; left: 0; top: 4px; bottom: 4px; width: 1px; border-radius: 4px; background: var(--surface-lowest); box-shadow: 0 1px 2px rgb(11 28 48 / .12); transform-origin: left; transform: translateX(var(--x, 0px)) scaleX(var(--b, 0)); transition: transform 240ms ${zacht}; pointer-events: none; }
/* Paneel vervaagt in */
.${p}vervaag .${p}paneel:not([hidden]) { animation: ${p}in 200ms ${zacht}; }
@keyframes ${p}in { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
/* Tellers */
.${p}tellers .tab { padding: 0 8px; gap: 4px; }
.${p}tellers .tabs { gap: 0; }
.${p}tel { min-width: 22px; padding: 0 7px; border-radius: 999px; background: var(--surface-container); color: var(--on-surface); font-size: .75rem; font-variant-numeric: tabular-nums; text-align: center; transition: background-color 160ms ${zacht}, color 160ms ${zacht}; }
.${p}tellers .tab.actief .${p}tel { background: var(--primary); color: var(--on-primary); }
.${p}tellers .tab.actief .${p}tel { animation: ${p}pop 180ms ${zacht}; }
@keyframes ${p}pop { from { transform: scale(.85); } to { transform: none; } }
/* Scrollbaar met zachte randen */
.${p}rol { overflow-x: auto; scrollbar-width: none; -webkit-mask: linear-gradient(90deg, transparent, #000 16px, #000 calc(100% - 16px), transparent); mask: linear-gradient(90deg, transparent, #000 16px, #000 calc(100% - 16px), transparent); }
.${p}rol::-webkit-scrollbar { display: none; }
.${p}rol .tabs { width: max-content; min-width: 100%; padding: 0 12px; }
/* Uitgeschakeld met uitleg */
.${p}waarom { display: flex; gap: 6px; align-items: baseline; margin: 6px 0 0; font-size: .8rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
/* Pictogram en label */
.${p}pic { display: inline-block; transition: transform 160ms ${zacht}; }
.${p}icoon .tab.actief .${p}pic { transform: scale(1.12); }
/* Toetsenbordhulp */
.${p}hulp { margin: 6px 0 0; font-size: .78rem; color: var(--on-surface-variant); opacity: 0; transform: translateY(-2px); transition: opacity 200ms ease, transform 200ms ${zacht}; }
.${p}toets:focus-within .${p}hulp { opacity: 1; transform: none; }
.${p}toets kbd { font-family: var(--mono); font-size: .75rem; padding: 0 4px; border: 1px solid var(--outline-variant); border-radius: 4px; background: var(--surface-low); }
@media (prefers-reduced-motion: reduce) { .${p}w *, .${p}w *::before { transition-duration: 0s !important; animation: none !important; } }
`;

export const js = `
(() => {
  const P = "${p}";
  function zet(w) {
    const m = w.querySelector("." + P + "streep, ." + P + "vlak"), t = w.querySelector('[role=tab][aria-selected="true"]');
    if (!m || !t) return;
    const smal = m.classList.contains(P + "streep") ? 8 : 0;
    m.style.setProperty("--x", (t.offsetLeft + smal) + "px");
    m.style.setProperty("--b", Math.max(t.offsetWidth - 2 * smal, 0));
  }
  function kies(tab, focus) {
    if (tab.disabled) return;
    const w = tab.closest("." + P + "w");
    w.querySelectorAll("[role=tab]").forEach((t) => {
      const ja = t === tab;
      t.setAttribute("aria-selected", String(ja)); t.tabIndex = ja ? 0 : -1; t.classList.toggle("actief", ja);
      const pn = document.getElementById(t.getAttribute("aria-controls")); if (pn) pn.hidden = !ja;
    });
    if (focus) tab.focus();
    tab.scrollIntoView({ block: "nearest", inline: "nearest" });
    zet(w);
  }
  const alle = () => document.querySelectorAll("." + P + "w");
  const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) zet(e.target); })) : null;
  alle().forEach((w) => (io ? io.observe(w) : zet(w)));
  addEventListener("resize", () => alle().forEach(zet), { passive: true });
  document.addEventListener("click", (e) => { const t = e.target.closest && e.target.closest("." + P + "w [role=tab]"); if (t) kies(t, false); });
  document.addEventListener("keydown", (e) => {
    const t = e.target.closest && e.target.closest("." + P + "w [role=tab]");
    if (!t) return;
    const tabs = [...t.closest("[role=tablist]").querySelectorAll("[role=tab]")].filter((x) => !x.disabled);
    const i = tabs.indexOf(t);
    let n = null;
    if (e.key === "ArrowRight") n = (i + 1) % tabs.length; else if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") n = 0; else if (e.key === "End") n = tabs.length - 1;
    if (n === null) return;
    e.preventDefault();
    kies(tabs[n], true);
  });
})();
`;

let teller = 0;
// namen: [label, inhoud, { tel, uit, pic }]
function tabs(label, items, { klasse = "", lijst = "tabs", marker = "", omhul = (x) => x, na = "" } = {}) {
  const g = `${p}${++teller}`;
  const knoppen = items
    .map(([naam, , o = {}], i) => {
      const sel = i === 0;
      const pic = o.pic ? `<span class="${p}pic" aria-hidden="true">${o.pic}</span>` : "";
      const tel = o.tel !== undefined ? ` <span class="${p}tel">${o.tel}</span>` : "";
      return `<button type="button" role="tab" class="tab${sel ? " actief" : ""}" id="${g}-t${i}" aria-controls="${g}-p${i}" aria-selected="${sel}" tabindex="${sel ? 0 : -1}"${o.uit ? " disabled" : ""}>${pic}${naam}${tel}</button>`;
    })
    .join("");
  const panelen = items
    .map(([, inhoud], i) => `<div class="${p}paneel" role="tabpanel" id="${g}-p${i}" aria-labelledby="${g}-t${i}" tabindex="0"${i === 0 ? "" : " hidden"}>${inhoud}</div>`)
    .join("");
  return `<div class="${p}w ${klasse}">${omhul(`<div role="tablist" aria-label="${label}" class="${lijst}">${knoppen}${marker}</div>`)}${na}${panelen}</div>`;
}
const streep = `<span class="${p}streep" aria-hidden="true"></span>`;

export const varianten = [
  variant(
    "Glijdende onderstreping",
    tabs("Relatie", [["Overzicht", "Gegevens en contactpersonen van de relatie."], ["Facturen", "Zes facturen, waarvan één open."], ["Historie", "Wijzigingen van de afgelopen twaalf maanden."]], { klasse: `${p}glij`, marker: streep }),
    "De onderstreping glijdt in 240 ms naar de gekozen tab (alleen transform), zoals bij Tabbladen. Pijltjes, Home en End werken; de stand staat in aria-selected en niet alleen in de lijn."
  ),
  variant(
    "Glijdende pil",
    tabs("Periode", [["Maand", "Cijfers van november 2026."], ["Kwartaal", "Cijfers van het vierde kwartaal 2026."], ["Jaar", "Cijfers van 2026 tot en met vandaag."]], { klasse: `${p}pil`, lijst: "tabs-pil", marker: `<span class="${p}vlak" aria-hidden="true"></span>` }),
    "De pilvariant: het witte vlak schuift onder de gekozen tab door. Voor een korte segmentkeuze boven een overzicht."
  ),
  variant(
    "Paneel vervaagt in",
    tabs("Rapporten", [["Balans", "Activa en passiva per 31-12-2026."], ["W&amp;V", "Omzet, kosten en resultaat over 2026."], ["Kasstroom", "Mutatie liquide middelen over 2026."]], { klasse: `${p}vervaag` }),
    "Het nieuwe paneel komt in 200 ms op met een kleine verschuiving; de tabs zelf bewegen niet. Voor panelen met veel inhoud, zodat de wissel zichtbaar is."
  ),
  variant(
    "Tellers in de tab",
    tabs("Meldingen", [["Open", "Drie open meldingen.", { tel: 3 }], ["Opgelost", "Achttien opgeloste meldingen.", { tel: 18 }], ["Archief", "Het archief is leeg."]], { klasse: `${p}tellers ${p}glij`, marker: streep }),
    "De teller hoort bij de naam van de tab (bijvoorbeeld \"Open 3\"); bij de actieve tab kleurt hij in en veert kort op (180 ms)."
  ),
  variant(
    "Uitgeschakeld met uitleg",
    tabs("Rapporten", [["Balans", "Balans per 31-12-2026."], ["W&amp;V", "Winst-en-verliesrekening 2026."], ["Consolidatie", "", { uit: true }]], {
      klasse: `${p}glij`,
      marker: streep,
      na: `<p class="${p}waarom"><span aria-hidden="true">🔒</span><span>Consolidatie is uitgeschakeld: daarvoor is een tweede administratie nodig.</span></p>`,
    }),
    "De uitgeschakelde tab wordt met de pijltjes overgeslagen, zoals in het component; de reden staat zonder beweging als tekst onder de tablijst, zodat hij ook zonder aanwijzen leesbaar is."
  ),
  variant(
    "Scrollbaar met zachte randen",
    tabs("Instellingen", [["Algemeen", "Naam en adres."], ["Facturen", "Nummerreeks en betaaltermijn."], ["Btw", "Tijdvak en afrondingsmethode."], ["Gebruikers", "Leden en rollen."], ["Koppelingen", "Bank en webshop."]], { omhul: (x) => `<div class="${p}rol">${x}</div>` }),
    "Op een smal scherm scrolt alleen de tablijst; de randen vervagen zodat je ziet dat er meer is, en de gekozen tab schuift in beeld. De pagina krijgt geen horizontale scroll."
  ),
  variant(
    "Pictogram en label",
    tabs("Document", [["Gegevens", "Factuurgegevens en regels.", { pic: "📄" }], ["Bijlagen", "Twee bijlagen.", { pic: "📎" }], ["Notities", "Nog geen notities.", { pic: "✎" }]], { klasse: `${p}icoon ${p}glij`, marker: streep }),
    "Een pictogram vóór het label; bij de actieve tab wordt het een fractie groter (160 ms). Het label blijft altijd zichtbaar; het pictogram is alleen ondersteuning."
  ),
  variant(
    "Toetsenbordhulp bij focus",
    tabs("Boekjaar", [["2026", "Boekjaar 2026, open."], ["2025", "Boekjaar 2025, afgesloten."], ["2024", "Boekjaar 2024, afgesloten."]], {
      klasse: `${p}toets ${p}glij`,
      marker: streep,
      na: `<p class="${p}hulp"><kbd>←</kbd> <kbd>→</kbd> wisselen · <kbd>Home</kbd> <kbd>End</kbd> eerste en laatste</p>`,
    }),
    "Zodra de focus in de tablijst komt, verschijnt rustig een korte hulpregel met de toetsen. Voor schermen die vaak met het toetsenbord worden bediend."
  ),
];
