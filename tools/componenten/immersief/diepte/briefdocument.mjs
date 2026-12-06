// BriefDocument met diepte: twee varianten op .brief (brief-head, muted, page-foot) met dezelfde inhoud en maat.
import { diepte } from "../runtime.mjs";

export const css = `
.im-d-briefdocument-pod { --im-d-briefdocument-grond: light-dark(var(--surface-low), var(--surface-lowest)); --im-d-briefdocument-vlak: light-dark(var(--surface-lowest), var(--surface-low)); --im-d-briefdocument-vlak3: light-dark(var(--surface-lowest), var(--surface-high)); --im-d-briefdocument-onder: light-dark(var(--surface-low), var(--surface-lowest)); --im-d-briefdocument-onderst: light-dark(var(--surface), var(--surface-lowest)); width: 100%; max-width: 340px; min-width: 0; display: grid; gap: 10px; justify-items: center; }
/* 1. Vel papier op een verzonken bureauvlak */
.im-d-briefdocument-bureau { position: relative; width: 100%; min-width: 0; padding: 18px 14px 22px; border-radius: 10px; border: 1px solid var(--outline-variant); background: var(--im-d-briefdocument-grond); box-shadow: inset 0 2px 4px rgba(15,42,92,.10), inset 0 1px 1px rgba(15,42,92,.08); perspective: 900px; }
.im-d-briefdocument-vel { position: relative; isolation: isolate; width: 100%; min-width: 0; min-height: 0; padding: 18px; background: var(--im-d-briefdocument-vlak); border: 1px solid var(--outline-variant); border-radius: 3px; text-align: left; font-size: .86rem; overflow-wrap: normal; hyphens: manual;
  box-shadow: 0 1px 2px rgba(15,42,92,.12), 0 1px 3px rgba(15,42,92,.10);
  transform-origin: 50% 100%; transition: transform .45s cubic-bezier(.2,.8,.2,1); }
.im-d-briefdocument-vel::after { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit; pointer-events: none; opacity: 0; transition: opacity .45s cubic-bezier(.2,.8,.2,1);
  box-shadow: 0 8px 16px rgba(15,42,92,.10), 0 24px 56px rgba(15,42,92,.16); }
.im-d-briefdocument-vel p { margin: 0 0 8px; }
.im-d-briefdocument-vel .brief-head { margin-bottom: 12px; flex-wrap: wrap; }
.im-d-briefdocument-opgepakt .im-d-briefdocument-vel { transform: translateY(-8px) scale(1.03) rotateX(2deg); }
.im-d-briefdocument-opgepakt .im-d-briefdocument-vel::after { opacity: 1; }
.im-d-briefdocument-niveau { margin: 0; display: grid; font-size: .78rem; font-weight: 600; color: var(--primary); text-align: center; }
.im-d-briefdocument-niveau > span { grid-area: 1 / 1; }
.im-d-briefdocument-niveau .im-d-briefdocument-n4 { visibility: hidden; }
.im-d-briefdocument-opgepakt .im-d-briefdocument-n1 { visibility: hidden; }
.im-d-briefdocument-opgepakt .im-d-briefdocument-n4 { visibility: visible; }
.im-d-briefdocument-pod .btn { min-height: 44px; min-width: 44px; }
.im-d-briefdocument-pod .btn:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.im-d-briefdocument-bureau.im-d-briefdocument-demo .im-d-briefdocument-vel { animation: im-d-briefdocument-pak 3.4s cubic-bezier(.2,.8,.2,1) .5s 1 both; }
.im-d-briefdocument-bureau.im-d-briefdocument-demo .im-d-briefdocument-vel::after { animation: im-d-briefdocument-schaduw 3.4s cubic-bezier(.2,.8,.2,1) .5s 1 both; }
@keyframes im-d-briefdocument-pak { 0%, 100% { transform: none; } 25%, 65% { transform: translateY(-8px) scale(1.03) rotateX(2deg); } }
.im-d-briefdocument-pod:has(.im-d-briefdocument-demo) .im-d-briefdocument-n1 { animation: im-d-briefdocument-n1 3.4s linear .5s 1 both; }
.im-d-briefdocument-pod:has(.im-d-briefdocument-demo) .im-d-briefdocument-n4 { animation: im-d-briefdocument-n4 3.4s linear .5s 1 both; }
@keyframes im-d-briefdocument-n1 { 0%, 24.9% { visibility: visible; } 25%, 65% { visibility: hidden; } 65.1%, 100% { visibility: visible; } }
@keyframes im-d-briefdocument-n4 { 0%, 24.9% { visibility: hidden; } 25%, 65% { visibility: visible; } 65.1%, 100% { visibility: hidden; } }
@keyframes im-d-briefdocument-schaduw { 0%, 100% { opacity: 0; } 25%, 65% { opacity: 1; } }
/* 2. Bijlage die over de brief schuift, met een sluier op de brief */
.im-d-briefdocument-kader { position: relative; width: 100%; min-width: 0; border-radius: 10px; padding: 12px 8px 36px 8px; }
.im-d-briefdocument-stapel { position: relative; isolation: isolate; width: calc(100% - 12px); min-width: 0; }
.im-d-briefdocument-stapel::before, .im-d-briefdocument-stapel::after { content: ""; position: absolute; z-index: -1; left: 6px; right: -6px; top: 6px; bottom: -6px; border: 1px solid var(--outline-variant); border-radius: 3px; background: var(--im-d-briefdocument-onder); box-shadow: 0 1px 2px rgba(15,42,92,.10), 0 3px 8px rgba(15,42,92,.08); }
.im-d-briefdocument-stapel::before { left: 12px; right: -12px; top: 12px; bottom: -12px; z-index: -2; background: var(--im-d-briefdocument-onderst); }
.im-d-briefdocument-brief { position: relative; width: 100%; min-width: 0; padding: 18px; background: var(--im-d-briefdocument-vlak); border: 1px solid var(--outline-variant); border-radius: 3px; text-align: left; font-size: .86rem; box-shadow: 0 2px 4px rgba(15,42,92,.12), 0 4px 12px rgba(15,42,92,.12); overflow-wrap: normal; hyphens: manual; }
.im-d-briefdocument-brief p { margin: 0 0 8px; }
.im-d-briefdocument-brief .brief-head { flex-wrap: wrap; margin-bottom: 12px; }
.im-d-briefdocument-sluier { position: absolute; inset: 0; border-radius: 3px; background: rgba(15,42,92,.14); opacity: 0; pointer-events: none; transition: opacity .35s ease; }
.im-d-briefdocument-bijlage { position: absolute; z-index: 3; top: 24px; bottom: auto; max-height: calc(100% - 52px); right: 8px; width: 82%; min-width: 0; padding: 14px; background: var(--im-d-briefdocument-vlak3); border: 1px solid var(--outline-variant); border-radius: 3px; font-size: .82rem; overflow: auto;
  box-shadow: 0 4px 8px rgba(15,42,92,.10), 0 12px 28px rgba(15,42,92,.16);
  opacity: 0; visibility: hidden; transform: translateX(16px); transition: transform .45s cubic-bezier(.2,.8,.2,1), opacity .3s ease, visibility 0s linear .45s; }
.im-d-briefdocument-bijlage h5 { margin: 0 0 6px; font-size: .86rem; }
.im-d-briefdocument-bijlage p { margin: 0 0 6px; }
.im-d-briefdocument-bijlage .im-d-briefdocument-voetnoot { margin-top: 8px; }
.im-d-briefdocument-rij { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 2px 8px; padding: 4px 0; border-bottom: 1px solid var(--outline-variant); }
.im-d-briefdocument-rij b { white-space: nowrap; font-variant-numeric: tabular-nums; }
.im-d-briefdocument-open .im-d-briefdocument-bijlage { opacity: 1; visibility: visible; transform: none; transition-delay: 0s; }
.im-d-briefdocument-open .im-d-briefdocument-sluier { opacity: 1; }
.im-d-briefdocument-kaartvoet { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-top: 14px; }
/* Donker thema: een hoger vlak is lichter (zie de variabelen op de pod); de rand houdt de hoogte ook zichtbaar waar de schaduw wegvalt */
:root[data-theme="dark"] .im-d-briefdocument-vel, :root[data-theme="dark"] .im-d-briefdocument-brief, :root[data-theme="dark"] .im-d-briefdocument-bijlage { border-color: var(--outline); }
:root[data-theme="dark"] .im-d-briefdocument-sluier { background: rgba(0,0,0,.35); }
@media (prefers-reduced-motion: reduce) { .im-d-briefdocument-vel, .im-d-briefdocument-vel::after, .im-d-briefdocument-bijlage, .im-d-briefdocument-sluier { transition: none; } .im-d-briefdocument-demo .im-d-briefdocument-vel, .im-d-briefdocument-demo .im-d-briefdocument-vel::after, .im-d-briefdocument-pod:has(.im-d-briefdocument-demo) .im-d-briefdocument-niveau > span { animation: none; } }
`;

export const js = `
(() => {
  document.addEventListener("click", (e) => {
    // 1. Brief oppakken of neerleggen
    const pak = e.target.closest && e.target.closest("[data-im-d-briefdocument-pak]");
    if (pak) {
      const bureau = pak.closest(".im-d-briefdocument-pod").querySelector(".im-d-briefdocument-bureau");
      bureau.classList.remove("im-d-briefdocument-demo");
      const aan = pak.getAttribute("aria-pressed") !== "true";
      pak.setAttribute("aria-pressed", String(aan));
      pak.textContent = aan ? "Brief neerleggen" : "Brief oppakken";
      pak.closest(".im-d-briefdocument-pod").classList.toggle("im-d-briefdocument-opgepakt", aan);
      return;
    }
    // 2. Bijlage openen of sluiten
    const bij = e.target.closest && e.target.closest("[data-im-d-briefdocument-bijlage]");
    if (bij) {
      const pod = bij.closest(".im-d-briefdocument-pod");
      const kader = pod.querySelector(".im-d-briefdocument-kader");
      const open = !kader.classList.contains("im-d-briefdocument-open");
      zet(pod, open);
      if (!open) pod.querySelector("[data-im-d-briefdocument-bijlage='open']").focus({ preventScroll: true });
    }
  });
  function zet(pod, open) {
    const kader = pod.querySelector(".im-d-briefdocument-kader");
    const opener = pod.querySelector("[data-im-d-briefdocument-bijlage='open']");
    const blad = pod.querySelector(".im-d-briefdocument-bijlage");
    kader.classList.toggle("im-d-briefdocument-open", open);
    opener.setAttribute("aria-expanded", String(open));
    blad.inert = !open;
    if (open) pod.querySelector("[data-im-d-briefdocument-bijlage='dicht']").focus({ preventScroll: true });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const pod = e.target.closest && e.target.closest(".im-d-briefdocument-pod");
    if (!pod || !pod.querySelector(".im-d-briefdocument-kader.im-d-briefdocument-open")) return;
    zet(pod, false);
    pod.querySelector("[data-im-d-briefdocument-bijlage='open']").focus({ preventScroll: true });
  });
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll(".im-d-briefdocument-bureau").forEach((b) => {
      b.closest(".im-d-briefdocument-pod").classList.remove("im-d-briefdocument-opgepakt"); b.classList.remove("im-d-briefdocument-demo"); void b.offsetWidth; b.classList.add("im-d-briefdocument-demo");
      const k = b.closest(".im-d-briefdocument-pod").querySelector("[data-im-d-briefdocument-pak]");
      if (k) { k.setAttribute("aria-pressed", "false"); k.textContent = "Brief oppakken"; }
    });
    e.target.querySelectorAll(".im-d-briefdocument-pod").forEach((pod) => { if (pod.querySelector(".im-d-briefdocument-kader")) zet2(pod); });
    function zet2(pod) {
      pod.querySelector(".im-d-briefdocument-kader").classList.remove("im-d-briefdocument-open");
      pod.querySelector("[data-im-d-briefdocument-bijlage='open']").setAttribute("aria-expanded", "false");
      pod.querySelector(".im-d-briefdocument-bijlage").inert = true;
    }
  });
  document.querySelectorAll(".im-d-briefdocument-bijlage").forEach((b) => { b.inert = true; });
})();
`;

const brief = `<div class="brief-head"><strong>Bakkerij De Korf B.V.</strong><p class="muted">Utrecht, 23-11-2026</p></div><p><strong>Betreft: betalingsherinnering</strong></p><p>Geachte heer Jansen,</p><p>Wij verzoeken u het openstaande bedrag te voldoen.</p>`;

export const varianten = [
  diepte(
    "Vel op het bureau",
    `<div class="im-d-briefdocument-pod"><div class="im-d-briefdocument-bureau im-d-briefdocument-demo"><article class="im-d-briefdocument-vel" aria-label="Betalingsherinnering">${brief}<footer class="page-foot">Pagina 1 van 1</footer></article></div><p class="im-d-briefdocument-niveau" role="status"><span class="im-d-briefdocument-n1">Niveau 1: de brief ligt op het bureau</span><span class="im-d-briefdocument-n4">Niveau 4: de brief is opgepakt</span></p><button type="button" class="btn btn-secondary" aria-pressed="false" data-im-d-briefdocument-pak>Brief oppakken</button></div>`,
    "De brief ligt als vel papier op een verzonken bureauvlak met een fijne binnenschaduw bovenaan en een lage contactschaduw (niveau 1). Bij oppakken komt het vel 8 px omhoog, wordt iets groter en krijgt een lichte kanteling en de brede schaduw van niveau 4; de hogere schaduw staat vooraf op een pseudo-element en alleen transform en opacity bewegen. De tekst onder het vel noemt het niveau. Gebruik dit voor een brief of memo die je in de voorbeeldweergave wilt laten uitkomen boven de omgeving.",
  ),
  diepte(
    "Bijlage over de brief",
    `<div class="im-d-briefdocument-pod"><div class="im-d-briefdocument-kader"><div class="im-d-briefdocument-stapel"><article class="im-d-briefdocument-brief" aria-label="Betalingsherinnering">${brief}<footer class="page-foot">Bijlage: factuuroverzicht</footer><span class="im-d-briefdocument-sluier" aria-hidden="true"></span></article></div><section class="im-d-briefdocument-bijlage" id="im-d-briefdocument-bijlage" aria-labelledby="im-d-briefdocument-bijlagekop"><h5 id="im-d-briefdocument-bijlagekop">Bijlage: factuuroverzicht</h5><div class="im-d-briefdocument-rij"><span>F-2026-001</span><b>€&nbsp;1.210,00</b></div><div class="im-d-briefdocument-rij"><span>F-2026-002</span><b>€&nbsp;980,00</b></div><p class="muted im-d-briefdocument-voetnoot">Dit is een voorbeeld van de bijlage bij de brief.</p><button type="button" class="btn btn-text" data-im-d-briefdocument-bijlage="dicht">Bijlage sluiten</button></section></div><div class="im-d-briefdocument-kaartvoet"><button type="button" class="btn btn-secondary" aria-expanded="false" aria-controls="im-d-briefdocument-bijlage" data-im-d-briefdocument-bijlage="open">Bijlage bekijken</button></div></div>`,
    "De brief ligt op niveau 2 boven een stapel van twee vellen. De bijlage schuift als zwevend blad (niveau 3) over de brief, die een lichte sluier krijgt. Escape of de knop Bijlage sluiten haalt haar weg en zet de focus terug op de opener. Alleen transform en opacity bewegen. Gebruik dit voor een brief met bijlagen die je naast de tekst wilt kunnen bekijken.",
  ),
];
