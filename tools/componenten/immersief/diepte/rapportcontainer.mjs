// RapportContainer met diepte: twee varianten op .page-a4 (kop, muted, tabel, page-foot). Klassen .im-d-rapportcontainer-
import { diepte } from "../runtime.mjs";

const p = "im-d-rapportcontainer-";
const zacht = "cubic-bezier(.2,.8,.2,1)";

export const css = `
/* Gedeeld: het bureau is een verzonken vlak met een fijne binnenschaduw bovenaan */
.${p}bureau { position: relative; width: 100%; max-width: 340px; min-width: 0; padding: 20px 16px 30px; border-radius: 12px; border: 1px solid var(--outline-variant); background: var(--surface-low); box-shadow: inset 0 2px 4px rgba(15,42,92,.10), inset 0 1px 1px rgba(15,42,92,.08); }
.${p}vel { position: relative; min-width: 0; padding: 16px 14px 8px; border-radius: 4px; border: 1px solid var(--outline-variant); background: var(--surface-lowest); overflow-wrap: normal; hyphens: manual; }
.${p}vel h4 { margin: 0 0 2px; font-size: .95rem; }
.${p}vel .muted { margin: 0 0 8px; font-size: .78rem; }
.${p}tab { width: 100%; border-collapse: collapse; font-size: .84rem; font-variant-numeric: tabular-nums; }
.${p}tab td { padding: 5px 0; border-bottom: 1px solid var(--outline-variant); }
.${p}tab td:last-child { text-align: right; white-space: nowrap; padding-left: 8px; }
.${p}tab tr:last-child td { font-weight: 700; border-bottom: 0; }
.${p}voet { margin-top: 10px; padding-top: 4px; border-top: 1px solid var(--outline-variant); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px; font-size: .76rem; color: var(--on-surface-variant); }
.${p}wis { min-height: 44px; min-width: 44px; padding: 0 12px; border-radius: 8px; border: 1px solid var(--outline-variant); background: var(--surface-lowest); color: var(--primary); font: inherit; font-size: .8rem; font-weight: 600; cursor: pointer; }
.${p}wis:hover { border-color: var(--secondary); }
.${p}wis:focus-visible, .${p}pg:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${p}wis[aria-pressed="true"], .${p}pg[aria-pressed="true"] { border-color: var(--primary); background: var(--surface-low); }
.${p}wis[aria-pressed="true"]::before { content: "✓ "; }
.${p}status { margin: 8px 0 0; min-height: 1.3em; font-size: .78rem; color: var(--on-surface-variant); }

/* 1. Breed of A4: het vel zakt van het scherm naar het papier op een verzonken bureau. Standaard staat A4 aan */
.${p}papier { position: relative; isolation: isolate; transform: scale(.88); transform-origin: 50% 50%; transition: transform .5s ${zacht}; }
.${p}papier .${p}vel { box-shadow: 0 1px 2px rgba(15,42,92,.12), 0 1px 3px rgba(15,42,92,.10); }
.${p}papier .${p}vel::after { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit; pointer-events: none; opacity: 1; transition: opacity .5s ${zacht}; box-shadow: 0 4px 8px rgba(15,42,92,.12), 0 14px 30px rgba(15,42,92,.16); }
.${p}breed .${p}papier { transform: none; }
.${p}breed .${p}papier .${p}vel::after { opacity: 0; }
.${p}papier.${p}demo { animation: ${p}zak 1.2s ${zacht} .4s 1 backwards; }
.${p}papier.${p}demo .${p}vel::after { animation: ${p}schaduw 1.2s ${zacht} .4s 1 backwards; }
@keyframes ${p}zak { from { transform: none; } }
@keyframes ${p}schaduw { from { opacity: 0; } }
.${p}seg { display: flex; gap: 6px; margin-bottom: 14px; }

/* 2. Pagina's in de stapel: de gekozen pagina ligt voor, de andere steken er bovenuit */
.${p}pagina-pod { padding-top: 70px; }
.${p}pagina-zone { position: relative; height: 218px; isolation: isolate; }
.${p}blad { position: absolute; inset: 0; min-width: 0; padding: 0 14px 10px; border-radius: 4px; border: 1px solid var(--outline-variant); background: var(--surface-lowest); overflow: hidden; --pos: 0;
  transform: translateY(calc(var(--pos) * -30px)) scale(calc(1 - var(--pos) * .035)); transform-origin: 50% 100%; z-index: calc(10 - var(--pos));
  box-shadow: 0 1px 2px rgba(15,42,92,.12), 0 1px 3px rgba(15,42,92,.10); transition: transform .5s ${zacht}; overflow-wrap: normal; hyphens: manual; }
.${p}blad[data-pos="0"] { --pos: 0; box-shadow: 0 2px 4px rgba(15,42,92,.12), 0 6px 16px rgba(15,42,92,.14); }
.${p}blad[data-pos="1"] { --pos: 1; }
.${p}blad[data-pos="2"] { --pos: 2; }
.${p}rand { display: block; height: 22px; margin: 0 -14px 8px; padding: 0 14px; line-height: 22px; font-size: .72rem; font-weight: 600; color: var(--on-surface-variant); background: var(--surface-low); border-bottom: 1px solid var(--outline-variant); white-space: nowrap; }
.${p}blad[data-pos="0"] .${p}rand { color: var(--primary); background: var(--surface-lowest); }
.${p}blad h4 { margin: 0 0 2px; font-size: .92rem; }
.${p}blad .muted { margin: 0 0 6px; font-size: .76rem; }
.${p}blad p.${p}tekst { margin: 0 0 6px; font-size: .84rem; }
.${p}pgn { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 14px; }
.${p}pg { min-height: 44px; min-width: 44px; padding: 0 12px; border-radius: 8px; border: 1px solid var(--outline-variant); background: var(--surface-lowest); color: var(--on-surface); font: inherit; font-size: .8rem; font-weight: 600; cursor: pointer; transition: transform .3s ${zacht}, border-color .3s; }
.${p}pg:hover { border-color: var(--secondary); transform: translateY(-2px); }
.${p}pg[aria-pressed="true"] { color: var(--primary); }
.${p}pg[aria-pressed="true"]::before { content: "✓ "; }
.${p}pagina-zone.${p}demo .${p}blad { animation: ${p}uitwaaier .8s ${zacht} backwards; }
.${p}pagina-zone.${p}demo .${p}blad[data-pos="1"] { animation-delay: .08s; }
.${p}pagina-zone.${p}demo .${p}blad[data-pos="2"] { animation-delay: .16s; }
@keyframes ${p}uitwaaier { from { opacity: 0; transform: translateY(0) scale(.96); } }

:root[data-theme="dark"] .${p}vel, :root[data-theme="dark"] .${p}blad { background: var(--surface-container); border-color: var(--outline); }
:root[data-theme="dark"] .${p}bureau { background: var(--surface-lowest); border-color: var(--outline); }
:root[data-theme="dark"] .${p}blad[data-pos="0"] .${p}rand { background: var(--surface-container); }
:root[data-theme="dark"] .${p}blad .${p}rand { background: var(--surface-low); }
@media (max-width: 420px) { .${p}bureau { padding: 14px 10px 26px; } .${p}bureau.${p}pagina-pod { padding-top: 70px; } .${p}vel { padding: 14px 10px 6px; } .${p}blad { padding: 0 10px 8px; } .${p}rand { margin: 0 -10px 8px; padding: 0 10px; } }
@media (prefers-reduced-motion: reduce) { .${p}vel, .${p}vel::after, .${p}blad, .${p}pg { transition: none; } .${p}demo .${p}vel, .${p}demo .${p}vel::after, .${p}demo .${p}blad { animation: none; } }
`;

export const js = `
(() => {
  const p = "${p}";
  const fig = (el) => el.closest("figure") || document;
  // 1. Weergave kiezen: Breed of A4. A4 zet het vel kleiner op het verzonken bureau met een hogere schaduw.
  const weergave = (bureau, w) => {
    bureau.classList.toggle(p + "breed", w === "breed");
    bureau.querySelectorAll("." + p + "wis").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.w === w)));
    const s = bureau.querySelector("." + p + "status");
    if (s) s.textContent = w === "a4" ? "Afdrukvoorbeeld A4: het vel ligt op het bureau." : "Breed: het vel vult de breedte.";
  };
  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest("." + p + "wis");
    if (k) weergave(k.closest("." + p + "bureau"), k.dataset.w);
  });
  // 2. Pagina kiezen: de gekozen pagina komt naar voren, de rest schuift achter hem.
  const kies = (zone, nr) => {
    const bladen = [...zone.querySelectorAll("." + p + "blad")];
    const rest = bladen.filter((b) => b.dataset.nr !== nr);
    const volgorde = [bladen.find((b) => b.dataset.nr === nr), ...rest];
    volgorde.forEach((b, i) => { b.dataset.pos = String(i); if (i === 0) b.removeAttribute("inert"); else b.setAttribute("inert", ""); });
    zone.parentNode.querySelectorAll("." + p + "pg").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.nr === nr)));
    const s = zone.parentNode.querySelector("." + p + "status");
    if (s) s.textContent = "Pagina " + nr + " van 3 ligt voorop.";
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("." + p + "pg");
    if (!b) return;
    kies(b.closest("." + p + "bureau").querySelector("." + p + "pagina-zone"), b.dataset.nr);
  });
  document.addEventListener("im-herspeel", (e) => {
    const f = e.target;
    f.querySelectorAll("." + p + "demo").forEach((el) => { el.classList.remove(p + "demo"); void el.offsetWidth; el.classList.add(p + "demo"); });
    f.querySelectorAll("." + p + "wis").forEach((k) => { if (k.dataset.w === "a4") weergave(k.closest("." + p + "bureau"), "a4"); });
    f.querySelectorAll("." + p + "pagina-zone").forEach((z) => kies(z, "1"));
    f.querySelectorAll("." + p + "status").forEach((s) => { s.textContent = ""; });
  });
})();
`;

export const varianten = [
  diepte(
    "Breed of A4 op het bureau",
    `<div class="${p}bureau"><div class="${p}seg" role="group" aria-label="Weergave van het rapport"><button type="button" class="${p}wis" data-w="breed" aria-pressed="false">Breed</button><button type="button" class="${p}wis" data-w="a4" aria-pressed="true">A4</button></div><div class="${p}papier ${p}demo"><article class="${p}vel" aria-labelledby="${p}k1"><h4 id="${p}k1">Proefbalans 2026</h4><p class="muted">Per 31-12-2026</p><table class="${p}tab"><tbody><tr><td>0100 Inventaris</td><td>€&nbsp;10.000,00</td></tr><tr><td>1300 Debiteuren</td><td>€&nbsp;12.450,00</td></tr><tr><td>Totaal debet</td><td>€&nbsp;22.450,00</td></tr></tbody></table><div class="${p}voet"><span>Pagina 1 van 3</span></div></article></div><p class="${p}status" role="status"></p></div>`,
    "De toestand A4 laat het rapport zien zoals het wordt afgedrukt: het vel ligt kleiner als papier op een verzonken bureau, met een korte contactschaduw en een brede zachte schaduw (niveau 3). Kies je Breed, dan vult het vel de breedte en verdwijnt de hoge schaduw: het blijft plat op het scherm. Het overgaan beweegt alleen transform en opacity; de statusregel en het vinkje melden de keuze in tekst. Gebruik dit om te wisselen tussen lezen op het scherm en het afdrukvoorbeeld.",
  ),
  diepte(
    "Pagina's in de stapel",
    `<div class="${p}bureau ${p}pagina-pod"><div class="${p}pagina-zone ${p}demo"><section class="${p}blad" data-nr="1" data-pos="0" aria-labelledby="${p}b1"><span class="${p}rand" aria-hidden="true">Pagina 1 van 3</span><h4 id="${p}b1">Proefbalans</h4><p class="muted">Per 31-12-2026</p><table class="${p}tab"><tbody><tr><td>Debet</td><td>€&nbsp;22.450,00</td></tr><tr><td>Credit</td><td>€&nbsp;22.450,00</td></tr></tbody></table></section><section class="${p}blad" data-nr="2" data-pos="1" inert aria-labelledby="${p}b2"><span class="${p}rand" aria-hidden="true">Pagina 2 van 3</span><h4 id="${p}b2">Winst-en-verliesrekening</h4><p class="muted">2026</p><table class="${p}tab"><tbody><tr><td>Opbrengsten</td><td>€&nbsp;48.200,00</td></tr><tr><td>Resultaat</td><td>€&nbsp;9.360,00</td></tr></tbody></table></section><section class="${p}blad" data-nr="3" data-pos="2" inert aria-labelledby="${p}b3"><span class="${p}rand" aria-hidden="true">Pagina 3 van 3</span><h4 id="${p}b3">Toelichting</h4><p class="muted">Grondslagen</p><p class="${p}tekst">De cijfers komen uit het grootboek; een mens stelt het rapport vast.</p></section></div><div class="${p}pgn" role="group" aria-label="Pagina kiezen"><button type="button" class="${p}pg" data-nr="1" aria-pressed="true">Pagina 1</button><button type="button" class="${p}pg" data-nr="2" aria-pressed="false">Pagina 2</button><button type="button" class="${p}pg" data-nr="3" aria-pressed="false">Pagina 3</button></div><p class="${p}status" role="status"></p></div>`,
    "Drie vellen liggen in een stapel waarvan de bovenranden zichtbaar blijven, elk met de tekst Pagina n van 3. De gekozen pagina ligt voorop op niveau 2 en de andere schuiven er scherper en kleiner achter; een vinkje en de statusregel melden de keuze, dus de diepte is niet het enige teken. Een pagina die achterligt is niet bedienbaar (inert). Alleen transform en opacity bewegen. Gebruik dit om door een rapport met enkele pagina's te bladeren.",
  ),
];
