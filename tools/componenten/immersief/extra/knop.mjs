// Knop: vier aanvullende varianten op .btn (primair, secundair, tekst, gevaar); 44 px hoog.
import { variant } from "../runtime.mjs";

export const css = `
.im-x-knop-rij { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; align-items: center; width: 100%; }
.im-x-knop-b:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
/* 1. Bezig-toestand */
.im-x-knop-bezig { position: relative; min-width: 180px; transition: background-color .3s; }
.im-x-knop-bezig .im-x-knop-draai { width: 16px; height: 16px; border: 2px solid rgba(255, 255, 255, .35); border-top-color: #fff; border-radius: 50%; animation: im-x-knop-draai .8s linear infinite; }
@keyframes im-x-knop-draai { to { transform: rotate(360deg); } }
.im-x-knop-bezig[aria-busy="true"] { cursor: progress; }
.im-x-knop-label { display: inline-block; animation: im-x-knop-in .35s cubic-bezier(.2,.8,.2,1); }
@keyframes im-x-knop-in { from { opacity: 0; transform: translateY(4px); } }
.im-x-knop-klaar { background: var(--succes-tekst) !important; }
/* 2. Veerkrachtig indrukken */
.im-x-knop-veer { transition: transform .45s cubic-bezier(.3,1.6,.5,1), background-color .2s; }
.im-x-knop-veer:active { transform: scale(.95); transition-duration: .12s; }
.im-x-knop-veer .im-x-knop-plus { display: inline-block; transition: transform .45s cubic-bezier(.2,.8,.2,1); }
.im-x-knop-veer:hover .im-x-knop-plus, .im-x-knop-veer:focus-visible .im-x-knop-plus { transform: rotate(90deg); }
/* 3. Vasthouden om te verwijderen */
.im-x-knop-houd { position: relative; overflow: hidden; isolation: isolate; min-width: 210px; user-select: none; -webkit-user-select: none; touch-action: none; }
.im-x-knop-houd::before { content: ""; position: absolute; inset: 0; z-index: -1; background: linear-gradient(90deg, #fbd5d5, #f6b9b9); transform-origin: left; transform: scaleX(0); transition: transform .3s cubic-bezier(.2,.8,.2,1); }
.im-x-knop-houd.im-x-knop-vast::before { transform: scaleX(1); transition: transform 1.2s linear; }
.im-x-knop-houd.im-x-knop-gedaan { color: var(--on-surface-variant); border-color: var(--outline-variant); }
.im-x-knop-houd.im-x-knop-gedaan::before { transform: scaleX(0); }
/* 4. Tekstknop met pijl */
.im-x-knop-pijl { position: relative; }
.im-x-knop-pijl span { background: linear-gradient(90deg, #00288e, #7c3aed) 0 100% / 0 1px no-repeat; transition: background-size .4s cubic-bezier(.2,.8,.2,1); padding-bottom: 1px; }
.im-x-knop-pijl i { font-style: normal; display: inline-block; transition: transform .4s cubic-bezier(.2,.8,.2,1); }
.im-x-knop-pijl:hover span, .im-x-knop-pijl:focus-visible span { background-size: 100% 1px; }
.im-x-knop-pijl:hover i, .im-x-knop-pijl:focus-visible i { transform: translateX(4px); }
.im-x-knop-hulp { width: 100%; text-align: center; font-size: .78rem; color: var(--on-surface-variant); min-height: 1.2em; overflow-wrap: anywhere; }
@media (prefers-reduced-motion: reduce) { .im-x-knop-houd.im-x-knop-vast::before { transition: none; transform: scaleX(1); } }
`;

export const js = `
(() => {
  // 1. Bezig: spinner en aria-busy, daarna een korte bevestiging.
  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest("[data-im-x-knop-bezig]");
    if (!k || k.getAttribute("aria-busy") === "true") return;
    k.setAttribute("aria-busy", "true");
    k.innerHTML = "<span class='im-x-knop-draai' aria-hidden='true'></span><span class='im-x-knop-label'>Bezig met opslaan…</span>";
    setTimeout(() => {
      k.removeAttribute("aria-busy"); k.classList.add("im-x-knop-klaar");
      k.innerHTML = "<span class='im-x-knop-label'>\\u2713 Opgeslagen</span>";
      setTimeout(() => { k.classList.remove("im-x-knop-klaar"); k.innerHTML = "<span class='im-x-knop-label'>Factuur opslaan</span>"; }, 1800);
    }, 1500);
  });
  // 3. Vasthouden: muis, aanraken of Spatie/Enter ingedrukt houden.
  const timers = new WeakMap();
  const klaar = (k) => {
    timers.delete(k);
    if (!k.classList.contains("im-x-knop-vast")) return;
    k.classList.remove("im-x-knop-vast"); k.classList.add("im-x-knop-gedaan"); k.textContent = "Concept verwijderd";
    k.closest(".im-state").querySelector(".im-x-knop-hulp").textContent = "Het concept staat 30 dagen in de prullenbak.";
  };
  const start = (k) => { if (k.classList.contains("im-x-knop-gedaan") || timers.has(k)) return; timers.set(k, setTimeout(() => klaar(k), 1200)); k.classList.add("im-x-knop-vast"); k.closest(".im-state").querySelector(".im-x-knop-hulp").textContent = "Blijf vasthouden…"; };
  const stop = (k) => { clearTimeout(timers.get(k)); timers.delete(k); if (!k.classList.contains("im-x-knop-vast")) return; k.classList.remove("im-x-knop-vast"); if (!k.classList.contains("im-x-knop-gedaan")) k.closest(".im-state").querySelector(".im-x-knop-hulp").textContent = "Losgelaten; er is niets verwijderd."; };
  document.addEventListener("pointerdown", (e) => { const k = e.target.closest && e.target.closest("[data-im-x-knop-houd]"); if (k) { k.setPointerCapture(e.pointerId); start(k); } });
  document.addEventListener("pointerup", (e) => { const k = e.target.closest && e.target.closest("[data-im-x-knop-houd]"); if (k) stop(k); });
  document.addEventListener("pointercancel", (e) => { const k = e.target.closest && e.target.closest("[data-im-x-knop-houd]"); if (k) stop(k); });
  document.addEventListener("keydown", (e) => { const k = e.target.closest && e.target.closest("[data-im-x-knop-houd]"); if (k && (e.key === " " || e.key === "Enter")) { e.preventDefault(); if (!e.repeat) start(k); } });
  document.addEventListener("keyup", (e) => { const k = e.target.closest && e.target.closest("[data-im-x-knop-houd]"); if (k && (e.key === " " || e.key === "Enter")) stop(k); });
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll("[data-im-x-knop-houd]").forEach((k) => { clearTimeout(timers.get(k)); timers.delete(k); k.classList.remove("im-x-knop-gedaan", "im-x-knop-vast"); k.textContent = "Houd vast om te verwijderen"; });
    e.target.querySelectorAll(".im-x-knop-hulp").forEach((h) => { h.textContent = h.dataset.start || ""; });
  });
})();
`;

export const varianten = [
  variant("Bezig en opgeslagen", `<button type="button" class="btn btn-primary im-x-knop-b im-x-knop-bezig" data-im-x-knop-bezig>Factuur opslaan</button>`,
    "Na een klik toont de knop een spinner met tekst en aria-busy; daarna kort Opgeslagen in groen en weer de gewone tekst. Een tweede klik tijdens het bezig zijn doet niets."),
  variant("Veerkrachtig indrukken", `<button type="button" class="btn btn-secondary im-x-knop-b im-x-knop-veer"><span class="im-x-knop-plus" aria-hidden="true">+</span> Regel toevoegen</button>`,
    "De secundaire knop veert bij indrukken licht in en terug; het plusteken draait een kwartslag bij hover of focus. Voor herhaalde acties in een formulier."),
  variant("Vasthouden om te verwijderen", `<div class="im-x-knop-rij"><button type="button" class="btn btn-danger im-x-knop-b im-x-knop-houd" data-im-x-knop-houd>Houd vast om te verwijderen</button><p class="im-x-knop-hulp" aria-live="polite" data-start="Houd de knop 1,2 seconde vast, ook met Spatie.">Houd de knop 1,2 seconde vast, ook met Spatie.</p></div>`,
    "Een gevaarlijke actie zonder dialoog: een zachtrode vulling loopt in 1,2 seconde vol zolang de knop wordt vastgehouden. Loslaten breekt af; de tekst zegt wat er gebeurde."),
  variant("Tekstknop met pijl", `<button type="button" class="btn btn-text im-x-knop-b im-x-knop-pijl"><span>Meer uitleg</span><i aria-hidden="true">→</i></button>`,
    "Bij hover of focus groeit een verlooplijn onder de tekst en schuift de pijl een paar pixels op. Voor een rustige vervolglink naast andere knoppen."),
];
