// Sleepzones met diepte: twee varianten op de zones en regels van Sleepzones (.dropzone, .drop-item).
// Klassen .im-d-sleepzones-; alleen transform en opacity bewegen, de hogere schaduwen staan vooraf op pseudo-elementen.
import { diepte } from "../runtime.mjs";

const p = "im-d-sleepzones-";
const zacht = "cubic-bezier(.2,.8,.2,1)";

export const css = `
.${p}pod { width: 100%; max-width: 360px; min-width: 0; padding: 6px 6px 22px; }
.${p}wrap { display: grid; gap: 10px; min-width: 0; }
.${p}duo { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(190px, 100%), 1fr)); gap: 12px; }
.${p}vak { min-width: 0; }
.${p}vak h5 { margin: 0 0 6px; font-size: .78rem; font-weight: 700; color: var(--on-surface-variant); }
/* Regel: niveau 1 in rust; opgepakt is groter met niveau 4-schaduw (voorbereid op ::after) */
.${p}item { position: relative; isolation: isolate; display: flex; align-items: center; gap: 8px; width: 100%; min-width: 0; min-height: 44px; padding: 0 10px; border: 1px solid var(--outline-variant); border-radius: 6px; background: var(--surface-lowest); font: inherit; font-size: .88rem; color: var(--on-surface); text-align: left; cursor: grab; touch-action: manipulation;
  box-shadow: 0 1px 2px rgba(15,42,92,.12), 0 1px 3px rgba(15,42,92,.10); transition: transform .3s ${zacht}, border-color .3s; }
.${p}item::before { content: "\\22EE\\22EE"; letter-spacing: -2px; color: var(--outline); font-size: .8rem; }
.${p}item::after { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit; pointer-events: none; opacity: 0; transition: opacity .3s ${zacht};
  box-shadow: 0 8px 16px rgba(15,42,92,.12), 0 20px 40px rgba(15,42,92,.16); }
.${p}item:hover { transform: translateY(-1px); }
.${p}item:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${p}tag { margin-left: auto; display: none; font-size: .72rem; font-weight: 700; color: var(--primary); white-space: nowrap; }
.${p}item.${p}opg { transform: translateY(-3px) scale(1.04); border-color: var(--secondary); cursor: grabbing; z-index: 2; }
.${p}item.${p}opg::after { opacity: 1; }
.${p}item.${p}opg .${p}tag { display: inline; }
.${p}item.${p}sleept { opacity: .95; }
/* Zone: in rust licht verzonken, als doel diep verzonken met donkerder vlak, rand en tekst */
.${p}zone { position: relative; isolation: isolate; display: flex; flex-direction: column; gap: 8px; min-height: 128px; padding: 10px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); transition: border-color .3s; }
.${p}zone::before, .${p}zone::after { content: ""; position: absolute; inset: 0; z-index: 0; border-radius: inherit; pointer-events: none; }
.${p}zone::before { box-shadow: inset 0 2px 3px rgba(15,42,92,.08), inset 0 1px 1px rgba(15,42,92,.06); }
.${p}zone::after { background: var(--surface); opacity: 0; transition: opacity .3s ${zacht}; box-shadow: inset 0 5px 10px rgba(15,42,92,.16), inset 0 1px 3px rgba(15,42,92,.14); }
.${p}zone > * { position: relative; z-index: 1; }
.${p}zone > .${p}uitleg { margin: auto 0 0; font-size: .76rem; color: var(--on-surface-variant); }
.${p}zone > .${p}doeltekst { display: none; margin: auto 0 0; font-size: .78rem; font-weight: 700; color: var(--primary); }
.${p}zone.${p}doel { border-color: var(--primary); }
.${p}zone.${p}doel::after { opacity: 1; }
.${p}zone.${p}doel > .${p}doeltekst { display: block; }
.${p}zone.${p}doel > .${p}uitleg { display: none; }
.${p}zone.${p}vol.${p}doel { border-color: var(--error); }
.${p}zone.${p}vol.${p}doel > .${p}doeltekst { color: var(--error); }
.${p}hint { margin: 0; font-size: .78rem; color: var(--on-surface-variant); }
.${p}status { margin: 0; min-height: 1.3em; font-size: .8rem; color: var(--on-surface-variant); }
.${p}fout { color: var(--error); }
/* Voorbeeld in beeld: Resultaat wordt opgepakt, de rapportzone verzinkt, daarna zakt alles terug */
.${p}wrap.${p}demo .${p}item[data-demo] { animation: ${p}til 3.4s ${zacht} .5s 1 backwards; }
.${p}wrap.${p}demo .${p}item[data-demo]::after { animation: ${p}schaduw 3.4s ${zacht} .5s 1 backwards; }
.${p}wrap.${p}demo .${p}zone[data-demo]::after { animation: ${p}kuil 3.4s ${zacht} .5s 1 backwards; }
@keyframes ${p}til { 0%, 100% { transform: none; } 20%, 62% { transform: translateY(-3px) scale(1.04); } }
@keyframes ${p}schaduw { 0%, 100% { opacity: 0; } 20%, 62% { opacity: 1; } }
@keyframes ${p}kuil { 0%, 100% { opacity: 0; } 20%, 62% { opacity: 1; } }
/* 2. Voorraadlade en plekken */
.${p}lade { padding: 10px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); box-shadow: 0 2px 4px rgba(15,42,92,.10), 0 4px 12px rgba(15,42,92,.12); }
.${p}lade h5, .${p}plekken h5 { margin: 0 0 8px; font-size: .78rem; font-weight: 700; color: var(--on-surface-variant); }
.${p}rij { margin: 0; padding: 0; list-style: none; display: grid; gap: 8px; min-width: 0; }
.${p}rij:empty::before { content: "Voorraad is leeg."; font-size: .8rem; color: var(--on-surface-variant); }
.${p}plekken { padding: 10px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-low); }
.${p}slot { position: relative; isolation: isolate; display: flex; align-items: center; gap: 8px; min-height: 56px; padding: 5px 8px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface); transition: border-color .3s; }
.${p}slot::before, .${p}slot::after { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit; pointer-events: none; }
.${p}slot::before { box-shadow: inset 0 2px 3px rgba(15,42,92,.10), inset 0 1px 1px rgba(15,42,92,.08); }
.${p}slot::after { opacity: 0; transition: opacity .3s ${zacht}; box-shadow: inset 0 4px 8px rgba(15,42,92,.16), inset 0 1px 2px rgba(15,42,92,.12); }
.${p}slot:has(.${p}item)::after { opacity: 1; }
.${p}slot:has(.${p}item) { border-color: var(--outline); }
.${p}nr { flex: none; display: inline-grid; place-items: center; width: 24px; height: 24px; border-radius: 50%; font-size: .74rem; font-weight: 700; background: var(--surface-low); color: var(--on-surface-variant); border: 1px solid var(--outline-variant); }
.${p}vrij { font-size: .82rem; color: var(--on-surface-variant); }
.${p}slot:has(.${p}item) .${p}vrij { display: none; }
.${p}slot .${p}item { flex: 1 1 auto; width: auto; }
.${p}teller { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 10px 0 0; font-size: .82rem; font-weight: 600; color: var(--on-surface); }
.${p}teller .${p}volbadge { display: none; }
.${p}teller.${p}isvol .${p}volbadge { display: inline-flex; }
.${p}item.${p}land { animation: ${p}land .5s ${zacht} backwards; }
.${p}item.${p}land::after { animation: ${p}landschaduw .5s ${zacht} backwards; }
@keyframes ${p}land { from { transform: translateY(-8px) scale(1.05); } to { transform: none; } }
@keyframes ${p}landschaduw { from { opacity: 1; } to { opacity: 0; } }
.${p}teller.${p}nee { animation: ${p}duw .5s ${zacht}; }
@keyframes ${p}duw { 30% { transform: translateX(-3px); } 60% { transform: translateX(2px); } }
/* Donker thema: opgetilde vlakken zijn lichter dan hun ondergrond (tonale hoogte), de zwarte schaduw valt weg en wordt een lichtere bovenrand */
:root[data-theme="dark"] .${p}item, :root[data-theme="dark"] .${p}lade { border-color: var(--outline); background: var(--surface-high); box-shadow: inset 0 1px 0 rgba(255,255,255,.10), 0 1px 2px rgba(0,0,0,.5); }
:root[data-theme="dark"] .${p}lade { box-shadow: inset 0 1px 0 rgba(255,255,255,.10), 0 4px 12px rgba(0,0,0,.5); }
:root[data-theme="dark"] .${p}item::after { box-shadow: 0 8px 16px rgba(0,0,0,.55), 0 20px 40px rgba(0,0,0,.6); }
:root[data-theme="dark"] .${p}item.${p}opg { border-color: var(--secondary); background: color-mix(in srgb, var(--surface-high) 82%, white); }
:root[data-theme="dark"] .${p}zone, :root[data-theme="dark"] .${p}plekken { background: var(--surface-lowest); }
:root[data-theme="dark"] .${p}slot { background: var(--surface-lowest); }
:root[data-theme="dark"] .${p}zone.${p}doel { border-color: var(--primary); }
:root[data-theme="dark"] .${p}zone.${p}vol.${p}doel { border-color: var(--error); }
:root[data-theme="dark"] .${p}slot { border-color: var(--outline-variant); }
:root[data-theme="dark"] .${p}slot:has(.${p}item) { border-color: var(--outline); }
@media (prefers-reduced-motion: reduce) { .${p}item, .${p}item::after, .${p}zone::after, .${p}slot::after { transition: none; } .${p}wrap.${p}demo .${p}item, .${p}wrap.${p}demo .${p}item::after, .${p}wrap.${p}demo .${p}zone::after, .${p}item.${p}land, .${p}item.${p}land::after, .${p}teller.${p}nee { animation: none; } }
`;

export const js = `
(() => {
  const P = "${p}";
  const MAX = 3;
  const eerste = new WeakMap();
  const bewaar = () => document.querySelectorAll("." + P + "wrap").forEach((w) => { if (!eerste.has(w)) eerste.set(w, w.innerHTML); });
  bewaar();
  document.addEventListener("DOMContentLoaded", bewaar);
  const zeg = (w, t, fout) => { const s = w.querySelector("." + P + "status"); if (s) { s.textContent = t; s.classList.toggle(P + "fout", !!fout); } };
  let vast = null;  // item dat is opgepakt
  let aanwijzer = false;  // een aanwijzer is binnen een figuur ingedrukt: focusverlies is dan geen annulering
  let aanTimer = 0;
  document.addEventListener("pointerdown", (e) => { clearTimeout(aanTimer); aanwijzer = !!(e.target.closest && e.target.closest("." + P + "duo")); });
  const aanUit = () => { clearTimeout(aanTimer); aanTimer = setTimeout(() => { aanwijzer = false; }, 500); };
  document.addEventListener("pointerup", aanUit); document.addEventListener("pointercancel", aanUit);
  const teltel = (w) => { const z = w.querySelector("[data-zone=doel]"); return z ? z.querySelectorAll("." + P + "item").length : 0; };
  const kop = (w) => { const k = w.querySelector("[data-doelkop]"); if (k) k.textContent = "In het rapport (" + teltel(w) + " van " + MAX + ")"; };
  const wis = (w) => w.querySelectorAll("." + P + "zone").forEach((z) => z.classList.remove(P + "doel"));
  function loslaten(w) { if (vast) { vast.classList.remove(P + "opg"); vast.setAttribute("aria-pressed", "false"); } vast = null; wis(w); }
  function doelzone(it) { return [...it.closest("." + P + "duo").querySelectorAll("." + P + "zone")].find((z) => !z.contains(it)); }
  function opppakken(it) {
    const w = it.closest("." + P + "wrap"); loslaten(w);
    vast = it; it.classList.add(P + "opg"); it.setAttribute("aria-pressed", "true");
    const z = doelzone(it); z.classList.add(P + "doel");
    const vol = z.dataset.zone === "doel" && teltel(w) >= MAX;
    z.classList.toggle(P + "vol", vol);
    zeg(w, vol ? "Opgepakt: " + it.dataset.naam + ". Alle plekken in het rapport zijn bezet." : "Opgepakt: " + it.dataset.naam + ". De zone " + z.dataset.naam + " is verzonken: spatie zet neer, Escape annuleert.", vol);
  }
  function neerzetten(it, z) {
    const w = it.closest("." + P + "wrap");
    if (z.contains(it)) { loslaten(w); zeg(w, it.dataset.naam + " blijft staan."); return; }
    if (z.dataset.zone === "doel" && teltel(w) >= MAX) { loslaten(w); zeg(w, "Alle plekken zijn bezet. Haal eerst een regel weg.", true); return; }
    const voor = it.getBoundingClientRect().top;
    const uitleg = z.querySelector("." + P + "uitleg");
    z.insertBefore(it, uitleg || z.querySelector("." + P + "doeltekst"));
    loslaten(w); kop(w);
    it.focus({ preventScroll: true });
    zeg(w, it.dataset.naam + " staat nu in " + z.dataset.naam + ".");
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) { it.classList.remove(P + "land"); void it.offsetWidth; it.classList.add(P + "land"); }
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest("." + P + "duo");
    if (!t) return;
    const it = e.target.closest("." + P + "item");
    if (it) { if (it.classList.contains(P + "opg")) { loslaten(it.closest("." + P + "wrap")); zeg(it.closest("." + P + "wrap"), "Neergezet op dezelfde plek."); } else opppakken(it); return; }
    const z = e.target.closest("." + P + "zone");
    if (z && vast && vast.closest("." + P + "wrap") === z.closest("." + P + "wrap")) neerzetten(vast, z);
  });
  document.addEventListener("keydown", (e) => {
    const it = e.target.closest && e.target.closest("." + P + "duo ." + P + "item");
    if (!it) return;
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      if (it.classList.contains(P + "opg")) neerzetten(it, doelzone(it)); else opppakken(it);
    } else if (e.key === "Escape" && it.classList.contains(P + "opg")) { loslaten(it.closest("." + P + "wrap")); zeg(it.closest("." + P + "wrap"), "Verplaatsen geannuleerd."); }
  });
  document.addEventListener("focusout", (e) => { const it = e.target.closest && e.target.closest("." + P + "duo ." + P + "item"); if (it && it === vast && !aanwijzer && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest("." + P + "wrap") === it.closest("." + P + "wrap"))) { const w = it.closest("." + P + "wrap"); loslaten(w); zeg(w, "Verplaatsen geannuleerd."); } });
  // Slepen met de muis
  document.addEventListener("dragstart", (e) => { const it = e.target.closest && e.target.closest("." + P + "duo ." + P + "item"); if (!it) return; opppakken(it); it.classList.add(P + "sleept"); e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", it.dataset.naam); });
  document.addEventListener("dragover", (e) => { const z = vast && e.target.closest && e.target.closest("." + P + "duo ." + P + "zone"); if (z && !z.contains(vast)) e.preventDefault(); });
  document.addEventListener("drop", (e) => { const z = vast && e.target.closest && e.target.closest("." + P + "duo ." + P + "zone"); if (!z) return; e.preventDefault(); neerzetten(vast, z); });
  document.addEventListener("dragend", () => { if (vast) { const w = vast.closest("." + P + "wrap"); vast.classList.remove(P + "sleept"); loslaten(w); } });
  // Variant 2: tik op een regel in de lade zet hem in de eerste vrije plek, tik op een regel in een plek zet hem terug
  const teller = (w) => {
    const n = w.querySelectorAll("." + P + "slot ." + P + "item").length, t = w.querySelector("." + P + "teller");
    w.querySelector("[data-aantal]").textContent = n + " van " + MAX + " plekken bezet";
    t.classList.toggle(P + "isvol", n >= MAX);
  };
  const naam = (b, plek) => { b.setAttribute("aria-label", b.dataset.naam + (plek ? ", op plek " + plek + ", kies om terug te zetten" : ", in de lade, kies om op een vrije plek te zetten")); };
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("." + P + "stel ." + P + "item");
    if (!b) return;
    const w = b.closest("." + P + "wrap"), slot = b.closest("." + P + "slot"), rij = w.querySelector("." + P + "rij");
    if (slot) { const li = document.createElement("li"); li.appendChild(b); rij.appendChild(li); naam(b, 0); zeg(w, b.dataset.naam + " ligt weer in de lade."); }
    else {
      const vrij = [...w.querySelectorAll("." + P + "slot")].find((s) => !s.querySelector("." + P + "item"));
      if (!vrij) { const t = w.querySelector("." + P + "teller"); t.classList.remove(P + "nee"); void t.offsetWidth; t.classList.add(P + "nee"); zeg(w, "Alle plekken zijn bezet. Haal eerst een regel weg.", true); return; }
      const li = b.parentElement; vrij.appendChild(b); li.remove();
      naam(b, vrij.dataset.plek); zeg(w, b.dataset.naam + " staat nu op plek " + vrij.dataset.plek + ".");
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) { b.classList.remove(P + "land"); void b.offsetWidth; b.classList.add(P + "land"); }
    }
    teller(w); b.focus({ preventScroll: true });
  });
  document.addEventListener("im-herspeel", (e) => e.target.querySelectorAll("." + P + "wrap").forEach((w) => {
    vast = null; if (eerste.has(w)) w.innerHTML = eerste.get(w);
    w.classList.remove(P + "demo"); void w.offsetWidth; w.classList.add(P + "demo");
  }));
})();
`;

const item = (naam, extra = "") => `<button type="button" class="${p}item" aria-pressed="false" draggable="true" data-naam="${naam}"${extra}><span>${naam}</span><span class="${p}tag" aria-hidden="true">Opgepakt</span></button>`;
const lijst = (naam, extra = "") => `<button type="button" class="${p}item" data-naam="${naam}" aria-label="${naam}, in de lade, kies om op een vrije plek te zetten"${extra}><span>${naam}</span></button>`;

export const varianten = [
  diepte(
    "Oppakken en verzinken",
    `<div class="${p}pod"><div class="${p}wrap ${p}demo"><div class="${p}duo"><section class="${p}vak"><h5>Beschikbaar</h5><div class="${p}zone" role="group" aria-label="Beschikbare regels" data-zone="bron" data-naam="Beschikbaar">${item("Resultaat", " data-demo")}${item("Btw-saldo")}<p class="${p}uitleg">Pak een regel op.</p><p class="${p}doeltekst">Laat hier los</p></div></section><section class="${p}vak"><h5 data-doelkop>In het rapport (2 van 3)</h5><div class="${p}zone" role="group" aria-label="Regels in het rapport" data-zone="doel" data-naam="Rapport" data-demo>${item("Omzet")}${item("Kosten")}<p class="${p}uitleg">Nog één plek vrij.</p><p class="${p}doeltekst">Laat hier los om te plaatsen</p></div></section></div><p class="${p}hint">Slepen kan, of tik een regel aan: de andere zone verzinkt. Met het toetsenbord pakt spatie op en zet spatie neer.</p><p class="${p}status" role="status" aria-live="polite"></p></div></div>`,
    "Een regel ligt in rust op niveau 1. Opgepakt wordt hij iets groter en krijgt hij de hoge schaduw van een zwevend vlak, terwijl de doelzone verzinkt: donkerder vlak, diepe binnenschaduw bovenaan en een rand in de hoofdkleur met de tekst Laat hier los. Is het rapport vol, dan kleurt de rand rood en meldt de tekst dat. De hogere schaduw en de diepe kuil staan vooraf op pseudo-elementen; alleen transform en opacity bewegen. Gebruik dit voor slepen tussen twee gebieden.",
  ),
  diepte(
    "Lade met verzonken plekken",
    `<div class="${p}pod"><div class="${p}wrap ${p}stel"><section class="${p}lade" aria-labelledby="${p}kop1"><h5 id="${p}kop1">Beschikbaar</h5><ul class="${p}rij"><li>${lijst("Resultaat")}</li><li>${lijst("Btw-saldo")}</li></ul></section><section class="${p}plekken" aria-labelledby="${p}kop2" style="margin-top:10px"><h5 id="${p}kop2">Plekken in het rapport</h5><ol class="${p}rij" style="padding:0"><li class="${p}slot" data-plek="1"><span class="${p}nr" aria-hidden="true">1</span><span class="${p}vrij">Vrij</span><button type="button" class="${p}item" data-naam="Omzet" aria-label="Omzet, op plek 1, kies om terug te zetten"><span>Omzet</span></button></li><li class="${p}slot" data-plek="2"><span class="${p}nr" aria-hidden="true">2</span><span class="${p}vrij">Vrij</span><button type="button" class="${p}item" data-naam="Kosten" aria-label="Kosten, op plek 2, kies om terug te zetten"><span>Kosten</span></button></li><li class="${p}slot" data-plek="3"><span class="${p}nr" aria-hidden="true">3</span><span class="${p}vrij">Vrij</span></li></ol><p class="${p}teller"><span data-aantal>2 van 3 plekken bezet</span><span class="badge badge-warning ${p}volbadge">Vol</span></p></section><p class="${p}status" role="status" aria-live="polite"></p></div></div>`,
    "De voorraad ligt als een opgetild paneel (niveau 2) boven een lager gelegen vak met drie verzonken plekken. Een regel in een plek ligt als een los blad in de kuil; bij het plaatsen zakt hij uit lichte zweving op zijn plek, de kuil wordt dieper en de teller telt mee. Is alles bezet, dan toont de teller het label Vol. Alleen transform en opacity bewegen. Gebruik dit voor een beperkt aantal plekken met een voorraad.",
  ),
];
