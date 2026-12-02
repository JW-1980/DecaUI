// Statuslabel: vijf aanvullende varianten op .badge (pictogram, tekst, kleur).
import { variant } from "../runtime.mjs";

export const css = `
.im-x-statuslabel-rij { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; align-items: center; max-width: 100%; }
.im-x-statuslabel-b { transition: color .4s, background-color .4s, border-color .4s; }
/* 1. Statuswissel */
.im-x-statuslabel-knop { border: 0; padding: 0; background: none; font: inherit; cursor: pointer; border-radius: 8px; min-height: 44px; display: inline-flex; align-items: center; }
.im-x-statuslabel-knop:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.im-x-statuslabel-knop .badge span { display: inline-block; }
.im-x-statuslabel-nieuw { animation: im-x-statuslabel-nieuw .4s cubic-bezier(.2,.8,.2,1); }
@keyframes im-x-statuslabel-nieuw { from { opacity: 0; transform: translateY(5px); } }
/* 2. Teller in het label */
.im-x-statuslabel-tel { display: inline-grid; place-items: center; min-width: 20px; height: 20px; padding: 0 6px; margin-left: 2px; border-radius: 10px; background: var(--aandacht-tekst); color: #fff; font-size: .75rem; font-variant-numeric: tabular-nums; }
.im-x-statuslabel-plop { animation: im-x-statuslabel-plop .45s cubic-bezier(.3,1.5,.5,1); }
@keyframes im-x-statuslabel-plop { from { transform: scale(.5); } }
/* 3. Verwijderbaar */
.im-x-statuslabel-weg { display: inline-flex; align-items: center; gap: 4px; padding-right: 0; transition: opacity .35s, transform .35s cubic-bezier(.2,.8,.2,1); }
.im-x-statuslabel-weg button { width: 28px; height: 28px; margin: -6px 0; border: 0; border-radius: 50%; background: none; color: inherit; font: inherit; cursor: pointer; position: relative; display: inline-grid; place-items: center; }
.im-x-statuslabel-weg button::after { content: ""; position: absolute; inset: -8px; }
.im-x-statuslabel-weg button:focus-visible { outline: 2px solid var(--secondary); }
.im-x-statuslabel-uit { opacity: 0; transform: scale(.8); }
.im-x-statuslabel-herstel { font-size: .78rem; color: var(--on-surface-variant); }
.im-x-statuslabel-herstel[hidden], .im-x-statuslabel-weg[hidden] { display: none; }
/* 4. Voortgang in het label */
.im-x-statuslabel-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.im-x-statuslabel-voort { position: relative; overflow: hidden; padding-bottom: 4px; }
.im-x-statuslabel-voort::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: linear-gradient(90deg, #316bf3, #7c3aed); transform-origin: left; transform: scaleX(var(--im-x-statuslabel-v, 0)); transition: transform .5s cubic-bezier(.2,.8,.2,1); }
/* 5. Pictogram tekent zich */
.im-x-statuslabel-teken svg { flex: none; }
.im-x-statuslabel-teken path { stroke-dasharray: 14; stroke-dashoffset: 14; animation: im-x-statuslabel-teken .5s cubic-bezier(.2,.8,.2,1) .2s forwards; }
.im-x-statuslabel-teken:hover path { animation: im-x-statuslabel-teken2 .5s cubic-bezier(.2,.8,.2,1) forwards; }
@keyframes im-x-statuslabel-teken { to { stroke-dashoffset: 0; } }
@keyframes im-x-statuslabel-teken2 { from { stroke-dashoffset: 14; } to { stroke-dashoffset: 0; } }
.im-x-statuslabel-lang { white-space: normal; max-width: 100%; overflow-wrap: anywhere; align-items: flex-start; }
.im-x-statuslabel-lang svg { margin-top: 2px; }
@media (prefers-reduced-motion: reduce) { .im-x-statuslabel-teken path { stroke-dashoffset: 0; } .im-x-statuslabel-voort::after, .im-x-statuslabel-weg { transition: none; } }
`;

export const js = `
(() => {
  const flits = (el, k) => { el.classList.remove(k); void el.offsetWidth; el.classList.add(k); };
  const stappen = [["info", "i", "Concept"], ["aandacht", "\\u26a0", "Verstuurd"], ["succes", "\\u2713", "Betaald"]];
  const zet = (knop, i) => {
    const [toon, ico, tekst] = stappen[i], b = knop.querySelector(".badge");
    knop.dataset.i = String(i); b.className = "badge badge-" + toon + " im-x-statuslabel-b";
    b.innerHTML = "<span aria-hidden='true'></span><span></span>"; b.firstChild.textContent = ico; b.lastChild.textContent = tekst;
    b.querySelectorAll("span").forEach((s) => flits(s, "im-x-statuslabel-nieuw"));
    knop.title = "Status " + tekst + ", klik voor de volgende status";
  };
  document.addEventListener("click", (e) => {
    const t = e.target.closest ? e.target : null; if (!t) return;
    const k = t.closest("[data-im-x-statuslabel-wissel]");
    if (k) zet(k, (Number(k.dataset.i) + 1) % stappen.length);
    const plus = t.closest("[data-im-x-statuslabel-plus]");
    if (plus) { const tel = plus.closest(".im-state").querySelector(".im-x-statuslabel-tel"), n = Number(tel.textContent) + 1; tel.textContent = String(n); tel.parentElement.setAttribute("aria-label", "Te laat: " + n + " facturen"); flits(tel, "im-x-statuslabel-plop"); }
    const x = t.closest(".im-x-statuslabel-weg button");
    if (x) { const b = x.parentElement, h = b.closest(".im-state").querySelector(".im-x-statuslabel-herstel"); b.classList.add("im-x-statuslabel-uit"); setTimeout(() => { b.hidden = true; h.hidden = false; h.querySelector("button").focus({ preventScroll: true }); }, 350); }
    const herstel = t.closest("[data-im-x-statuslabel-herstel]");
    if (herstel) { const st = herstel.closest(".im-state"), b = st.querySelector(".im-x-statuslabel-weg"); herstel.parentElement.hidden = true; b.hidden = false; requestAnimationFrame(() => b.classList.remove("im-x-statuslabel-uit")); b.querySelector("button").focus({ preventScroll: true }); }
  });
  // 4. Voortgang: loopt in stappen, alleen zolang de figuur in beeld is; bij verminderde beweging direct de eindtoestand.
  // Een schermlezer hoort pas iets na Opnieuw afspelen (A11Y-24): de aankondiging staat in een eigen verborgen regio.
  const rustig = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const max = 5;
  const toon = (b, n) => {
    b.style.setProperty("--im-x-statuslabel-v", (n / max).toFixed(2)); b.querySelector(".im-x-statuslabel-n").textContent = n + "/" + max;
    const klaar = n === max;
    b.className = "badge badge-" + (klaar ? "succes" : "info") + " im-x-statuslabel-b im-x-statuslabel-voort";
    b.querySelector(".im-x-statuslabel-t").textContent = klaar ? "Gesynchroniseerd" : "Synchroniseren";
    if (klaar && b._meld) { const r = b.parentElement.querySelector(".im-x-statuslabel-sr"); if (r) r.textContent = "Gesynchroniseerd, 5 van 5"; }
  };
  const loop = (b) => {
    clearInterval(b._t);
    if (b._n >= max) return;
    b._t = setInterval(() => { b._n++; toon(b, b._n); if (b._n >= max) clearInterval(b._t); }, 700);
  };
  const voort = (b) => { clearInterval(b._t); b._meld = true; const r = b.parentElement.querySelector(".im-x-statuslabel-sr"); if (r) r.textContent = ""; b._n = rustig ? max : 0; toon(b, b._n); loop(b); };
  const pauze = (b) => clearInterval(b._t);
  const hervat = (b) => { if (rustig) { b._n = max; toon(b, max); } else loop(b); };
  const voortIo = new IntersectionObserver((items) => { for (const it of items) (it.isIntersecting ? hervat : pauze)(it.target); });
  document.querySelectorAll("[data-im-x-statuslabel-voort]").forEach((b) => { b._n = rustig ? max : 0; toon(b, b._n); voortIo.observe(b); });
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll("[data-im-x-statuslabel-voort]").forEach(voort);
    e.target.querySelectorAll("[data-im-x-statuslabel-wissel]").forEach((k) => zet(k, 0));
  });
})();
`;

const vink = `<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6.5l2.5 2.5L10 3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const kruis = `<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3l-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;

export const varianten = [
  variant("Statuswissel", `<button type="button" class="im-x-statuslabel-knop" data-im-x-statuslabel-wissel data-i="0" title="Status Concept, klik voor de volgende status"><span class="badge badge-info im-x-statuslabel-b"><span aria-hidden="true">i</span><span>Concept</span></span></button>`,
    "Bij een nieuwe status kleurt het label zacht over en schuiven pictogram en tekst opnieuw in. Klik om Concept, Verstuurd en Betaald te doorlopen."),
  variant("Teller in het label", `<span class="im-x-statuslabel-rij"><span class="badge badge-aandacht" role="img" aria-label="Te laat: 3 facturen"><span aria-hidden="true">⚠</span>Te laat<span class="im-x-statuslabel-tel" aria-hidden="true">3</span></span><button type="button" class="btn btn-text" data-im-x-statuslabel-plus>Nog een te late factuur</button></span>`,
    "Een kleine teller in het label veert bij een nieuwe waarde. Voor filters zoals Te laat (3); het aantal staat ook in het toegankelijke label."),
  variant("Verwijderbaar", `<span class="im-x-statuslabel-rij"><span class="badge badge-info im-x-statuslabel-weg"><span aria-hidden="true">i</span>Filter: Concept<button type="button" aria-label="Filter Concept verwijderen">${kruis}</button></span><span class="im-x-statuslabel-herstel" hidden>Filter verwijderd. <button type="button" class="btn btn-text" data-im-x-statuslabel-herstel>Terugzetten</button></span></span>`,
    "Een tijdelijke status of filter krimpt en vervaagt bij verwijderen; op de plek verschijnt Terugzetten. De focus gaat steeds naar de volgende logische knop."),
  variant("Voortgang in het label", `<span class="im-x-statuslabel-rij"><span class="badge badge-info im-x-statuslabel-b im-x-statuslabel-voort" data-im-x-statuslabel-voort><span class="im-x-statuslabel-t">Synchroniseren</span> <span class="im-x-statuslabel-n">0/5</span></span><span class="im-x-statuslabel-sr" role="status"></span></span>`,
    "Een dunne verlooplijn onder in het label loopt mee met de stappen; aan het eind wordt het label groen met de tekst Gesynchroniseerd. Na Opnieuw afspelen leest een verborgen statusregio de uitkomst voor; bij verminderde beweging staat het label direct op Gesynchroniseerd."),
  variant("Pictogram tekent zich", `<span class="im-x-statuslabel-rij"><span class="badge badge-succes im-x-statuslabel-teken">${vink}Betaald</span><span class="badge badge-kritiek im-x-statuslabel-teken">${kruis}Geblokkeerd</span><span class="badge badge-neutraal im-x-statuslabel-teken im-x-statuslabel-lang">${vink}Gecontroleerd door de boekhouder op 12 november</span></span>`,
    "Vinkje en kruis tekenen zich bij in beeld komen en opnieuw bij hover. Het derde label laat zien dat lange tekst afbreekt binnen de kaart (prop afbreken)."),
];
