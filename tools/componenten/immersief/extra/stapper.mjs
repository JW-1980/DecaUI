// Stapper: zes aanvullende varianten op .stepper/.step. Eén stapmotor; stappen zijn knoppen (onKies) waar
// dat bij de variant hoort. Beweging volgt op klikken, focus of hover; alleen transform en opacity.
import { variant } from "../runtime.mjs";

export const css = `
.im-x-stapper-w { width: 100%; min-width: 0; font-size: .86rem; }
.im-x-stapper-w :focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.im-x-stapper-w .step { min-width: 0; transition: background-color .4s, border-color .4s, color .4s, box-shadow .4s; }
.im-x-stapper-w .step-knop { width: 100%; min-width: 0; cursor: pointer; text-align: left; }
.im-x-stapper-w .step-knop:disabled { cursor: default; }
.im-x-stapper-w .step-knop:disabled:hover { background: transparent; }
.im-x-stapper-w .step .num { flex: none; position: relative; transition: background-color .4s, border-color .4s, color .4s, transform .4s cubic-bezier(.2,.8,.2,1); }
.im-x-stapper-w .stepper.cards { grid-template-columns: repeat(auto-fit, minmax(min(120px, 100%), 1fr)); }
.im-x-stapper-w .stepper.cards .step { padding: 0 4px; }
.im-x-stapper-w .stepper.cards .step-knop { padding: 0 6px; gap: 6px; }
.im-x-stapper-knoppen { display: flex; justify-content: space-between; gap: 8px; margin-top: 12px; }
/* 1 tekenend vinkje */
.im-x-stapper-vink { width: 14px; height: 14px; }
.im-x-stapper-vink path { fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 16; stroke-dashoffset: 0; }
.im-x-stapper-net .im-x-stapper-vink path { animation: im-x-stapper-teken .45s .1s ease-out both; }
@keyframes im-x-stapper-teken { from { stroke-dashoffset: 16; } }
@media (prefers-reduced-motion: reduce) { .im-x-stapper-net .im-x-stapper-vink path, .im-x-stapper-w .step.im-x-stapper-fout.im-x-stapper-flits { animation: none; } .im-x-stapper-pil, .im-x-stapper-w .step .num { transition: none; } }
/* 2 chips met markering */
.im-x-stapper-chipw { position: relative; overflow-x: auto; scrollbar-width: thin; padding-bottom: 4px; }
.im-x-stapper-chipw[data-rand~="l"] { -webkit-mask-image: linear-gradient(90deg, transparent, #000 28px); mask-image: linear-gradient(90deg, transparent, #000 28px); }
.im-x-stapper-chipw[data-rand~="r"] { -webkit-mask-image: linear-gradient(90deg, #000 calc(100% - 28px), transparent); mask-image: linear-gradient(90deg, #000 calc(100% - 28px), transparent); }
.im-x-stapper-chipw[data-rand~="l"][data-rand~="r"] { -webkit-mask-image: linear-gradient(90deg, transparent, #000 28px, #000 calc(100% - 28px), transparent); mask-image: linear-gradient(90deg, transparent, #000 28px, #000 calc(100% - 28px), transparent); }
.im-x-stapper-chipw .stepper.chips { position: static; flex-wrap: nowrap; overflow: visible; width: max-content; }
.im-x-stapper-chipw .step { flex: none; border-radius: 999px; background: transparent; border-color: var(--outline-variant); }
.im-x-stapper-chipw .step.active { background: transparent; box-shadow: none; border-color: transparent; color: var(--primary); }
.im-x-stapper-pil { position: absolute; top: 0; left: 0; height: 100%; width: var(--b, 0px); border-radius: 999px; background: #e8efff; border: 1px solid #9db8f7; box-sizing: border-box; transform: translateX(var(--x, 0px)); transition: transform .5s cubic-bezier(.2,.8,.2,1), width .5s cubic-bezier(.2,.8,.2,1); z-index: 0; }
/* 3 compacte teller */
.im-x-stapper-cq { container-type: inline-size; }
.im-x-stapper-kort { display: none; align-items: center; gap: 10px; min-height: 44px; }
.im-x-stapper-kort svg { width: 40px; height: 40px; transform: rotate(-90deg); flex: none; }
.im-x-stapper-kort circle { fill: none; stroke-width: 4; }
.im-x-stapper-kort .im-x-stapper-bg { stroke: var(--surface-high); }
.im-x-stapper-kort .im-x-stapper-vg { stroke: #316bf3; stroke-linecap: round; stroke-dasharray: 100.5; stroke-dashoffset: calc(100.5 * (1 - var(--p, .5))); transition: stroke-dashoffset .6s cubic-bezier(.2,.8,.2,1); }
.im-x-stapper-kort strong { font-variant-numeric: tabular-nums; }
@container (max-width: 400px) { .im-x-stapper-cq .stepper { display: none; } .im-x-stapper-cq .im-x-stapper-kort { display: flex; } }
/* 4 fouten */
.im-x-stapper-w .step.im-x-stapper-fout { border-color: var(--kritiek-rand); background: var(--kritiek-vlak); color: var(--kritiek-tekst); }
.im-x-stapper-w .step.im-x-stapper-fout .num { border-color: var(--kritiek-tekst); color: var(--kritiek-tekst); background: #fff; }
.im-x-stapper-w .step.im-x-stapper-fout.im-x-stapper-flits { animation: im-x-stapper-flits 1.1s ease-out; }
@keyframes im-x-stapper-flits { 0% { box-shadow: 0 0 0 0 #dc262640; } 60% { box-shadow: 0 0 0 7px #dc262600; } }
.im-x-stapper-melding { margin: 8px 0 0; min-height: 1.2em; font-size: .8rem; color: var(--kritiek-tekst); }
/* 5 verticaal */
.im-x-stapper-vert { list-style: none; margin: 0; padding: 0; position: relative; }
.im-x-stapper-vert::before, .im-x-stapper-vert::after { content: ""; position: absolute; left: 21px; top: 22px; bottom: 22px; width: 2px; background: var(--outline-variant); }
.im-x-stapper-vert::after { background: linear-gradient(180deg, #00288e, #316bf3); transform-origin: top; transform: scaleY(var(--p, 0)); transition: transform .6s cubic-bezier(.2,.8,.2,1); }
.im-x-stapper-vert .step { position: relative; z-index: 1; border: 0; background: transparent; padding: 0; }
.im-x-stapper-vert .step.active, .im-x-stapper-vert .step.done { background: transparent; box-shadow: none; }
.im-x-stapper-vert .step-knop { padding: 4px 8px; }
.im-x-stapper-vert .num { width: 28px; height: 28px; background: var(--surface-lowest); }
.im-x-stapper-vert .step.active .num { border-color: var(--primary); color: var(--primary); box-shadow: 0 0 0 4px #e3ebff; }
.im-x-stapper-vert small { display: block; color: var(--on-surface-variant); font-size: .74rem; }
/* 6 voorbeeld */
.im-x-stapper-voorb { margin-top: 10px; min-height: 44px; padding: 8px 12px; border-radius: 10px; border: 1px solid #dfe6f7; background: linear-gradient(180deg, #f6f8ff, #fff); font-size: .8rem; color: var(--on-surface-variant); display: flex; align-items: center; gap: 8px; }
.im-x-stapper-voorb strong { color: var(--primary); }
.im-x-stapper-voorb span { overflow-wrap: anywhere; min-width: 0; }
`;

export const js = `
(() => {
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const vink = '<svg class="im-x-stapper-vink" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 7.4l2.6 2.6L11 4.4"/></svg>';
  const zet = (w, i, stil) => {
    const lis = [...w.querySelectorAll(".step")], n = lis.length, vorige = Number(w.dataset.i ?? 0);
    const pil = w.querySelector(".im-x-stapper-pil"), s = pil && w.querySelector(".im-x-stapper-chipw"), l0 = lis[i];
    // Eerst alle metingen, dan alle schrijfbeurten.
    const maat = pil ? { x: l0.offsetLeft, b: l0.offsetWidth, c: s.clientWidth } : null;
    w.dataset.max = Math.max(Number(w.dataset.max || 0), i);
    lis.forEach((l, j) => {
      const was = l.classList.contains("done"), fout = l.classList.contains("im-x-stapper-fout");
      l.classList.toggle("done", j < i); l.classList.toggle("active", j === i);
      if (j === i) l.setAttribute("aria-current", "step"); else l.removeAttribute("aria-current");
      const num = l.querySelector(".num");
      if (fout) num.textContent = "!";
      else if (j < i) { if (!was) { num.innerHTML = vink; l.classList.remove("im-x-stapper-net"); if (i !== vorige && !stil) requestAnimationFrame(() => l.classList.add("im-x-stapper-net")); } }
      else num.textContent = j + 1;
      const sr = l.querySelector(".im-x-stapper-stapsr"); if (sr) sr.textContent = j === i ? " (huidige stap)" : j < i ? " (afgerond)" : "";
      const k = l.querySelector(".step-knop"); if (k && !w.hasAttribute("data-vrij")) k.disabled = j > Number(w.dataset.max);
    });
    w.dataset.i = i;
    w.style.setProperty("--p", (n > 1 ? i / (n - 1) : 1).toFixed(3));
    const kort = w.querySelector("[data-kort]");
    if (kort) { w.style.setProperty("--p", ((i + 1) / n).toFixed(3)); kort.textContent = (i + 1) + "/" + n; w.querySelector("[data-kortnaam]").textContent = lis[i].querySelector(".im-x-stapper-naam").textContent; }
    if (pil) { s.style.setProperty("--x", maat.x + "px"); s.style.setProperty("--b", maat.b + "px"); s.scrollTo({ left: maat.x - maat.c / 2 + maat.b / 2, behavior: rustig || stil ? "auto" : "smooth" }); randen(s); }
    w.querySelectorAll("[data-im-x-stapper-stap='-1']").forEach((b) => b.disabled = i === 0);
    w.querySelectorAll("[data-im-x-stapper-stap='1']").forEach((b) => b.disabled = i === n - 1);
  };
  // Zachte rand links en rechts waar de chiprij verder scrolt.
  const randen = (s) => {
    const max = s.scrollWidth - s.clientWidth, x = s.scrollLeft;
    const r = (x > 2 ? "l " : "") + (x < max - 2 ? "r" : "");
    if (s.dataset.rand !== r) s.dataset.rand = r;
  };
  // Initialiseren pas als de figuur in beeld komt; chiprij volgt zijn eigen breedte.
  const start = (w) => {
    w._begin = Number(w.dataset.i || 0); w.dataset.max = w.dataset.i || 0; zet(w, w._begin, true);
    const s = w.querySelector(".im-x-stapper-chipw");
    if (s) {
      let f = 0;
      const plan = () => { cancelAnimationFrame(f); f = requestAnimationFrame(() => { const l = w.querySelectorAll(".step")[Number(w.dataset.i)]; s.style.setProperty("--x", l.offsetLeft + "px"); s.style.setProperty("--b", l.offsetWidth + "px"); randen(s); }); };
      if (window.ResizeObserver) new ResizeObserver(plan).observe(s);
      s.addEventListener("scroll", plan, { passive: true });
    }
  };
  const io = "IntersectionObserver" in window ? new IntersectionObserver((lijst) => lijst.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); start(e.target); } }), { rootMargin: "200px 0px" }) : null;
  document.querySelectorAll("[data-im-x-stapper]").forEach((w) => io ? io.observe(w) : start(w));
  document.addEventListener("click", (e) => {
    const t = e.target.closest ? e.target : null; if (!t) return;
    const k = t.closest("[data-im-x-stapper] .step-knop");
    if (k && !k.disabled) { const w = k.closest("[data-im-x-stapper]"); zet(w, [...w.querySelectorAll(".step")].indexOf(k.closest(".step"))); return; }
    const s = t.closest("[data-im-x-stapper-stap]");
    if (s) { const w = s.closest("[data-im-x-stapper]"), n = w.querySelectorAll(".step").length; zet(w, Math.max(0, Math.min(n - 1, Number(w.dataset.i) + Number(s.dataset.imXStapperStap)))); return; }
    const c = t.closest("[data-im-x-stapper-controleer]");
    if (c) {
      const w = c.closest("[data-im-x-stapper]"), l = w.querySelectorAll(".step")[1], m = w.querySelector(".im-x-stapper-melding"), fout = !l.classList.contains("im-x-stapper-fout");
      l.classList.toggle("im-x-stapper-fout", fout);
      l.querySelector(".im-x-stapper-foutsr").textContent = fout ? " (1 fout)" : "";
      if (fout) l.querySelector(".num").textContent = "!";
      else if (l.classList.contains("done")) l.querySelector(".num").innerHTML = vink;
      else l.querySelector(".num").textContent = "2";
      m.textContent = fout ? "Stap 2 Rubrieken: rubriek 1a sluit niet aan op het grootboek." : "Alle stappen in orde.";
      c.textContent = fout ? "Fout opgelost" : "Controleren";
      if (fout && !rustig) { l.classList.remove("im-x-stapper-flits"); requestAnimationFrame(() => l.classList.add("im-x-stapper-flits")); }
    }
  });
  // Voorbeeld bij aanwijzen of focus: de tekst van die stap vloeit in het voorbeeldvak.
  const voorbeeld = (e) => {
    const l = e.target.closest && e.target.closest("[data-im-x-stapper-voorbeeld] .step");
    if (!l) return;
    const w = l.closest("[data-im-x-stapper]"), v = w.querySelector(".im-x-stapper-voorb span"), tekst = l.dataset.voorbeeld;
    if (v.dataset.nu === tekst) return; v.dataset.nu = tekst;
    v.innerHTML = "<strong>" + l.querySelector(".im-x-stapper-naam").textContent + ":</strong> " + tekst;
    if (!rustig) v.animate([{ opacity: 0, transform: "translateY(4px)" }, { opacity: 1, transform: "none" }], { duration: 320, easing: "cubic-bezier(.2,.8,.2,1)" });
  };
  document.addEventListener("pointerover", voorbeeld);
  document.addEventListener("focusin", voorbeeld);
  document.addEventListener("im-herspeel", (e) => {
    const w = e.target.querySelector && e.target.querySelector("[data-im-x-stapper]");
    if (!w) return;
    const n = w.querySelectorAll(".step").length;
    w.querySelectorAll(".step").forEach((l) => l.classList.remove("done", "im-x-stapper-fout", "im-x-stapper-flits"));
    w.querySelectorAll(".im-x-stapper-foutsr").forEach((x) => { x.textContent = ""; });
    const mld = w.querySelector(".im-x-stapper-melding"); if (mld) mld.textContent = "";
    const ctl = w.querySelector("[data-im-x-stapper-controleer]"); if (ctl) ctl.textContent = "Controleren";
    w.dataset.max = 0; w.dataset.i = 0; zet(w, 0, true);
    clearTimeout(w._t);
    let i = 0; const stap = () => { if (i >= n - 1) return; i++; zet(w, i); w._t = setTimeout(stap, 800); }; w._t = setTimeout(stap, 450);
  });
})();
`;

const stap = (naam, i, extra = "", knop = true) => {
  const inhoud = `<span class="num" aria-hidden="true">${i + 1}</span><span><span class="im-x-stapper-naam">${naam}</span><span class="sr-only im-x-stapper-stapsr"></span>${extra}</span>`;
  return `<li class="step">${knop ? `<button type="button" class="step-knop">${inhoud}</button>` : inhoud}</li>`;
};
const rij = (namen, vorm, f = (n, i) => stap(n, i)) => `<ol class="stepper ${vorm}" aria-label="Stappen">${namen.map(f).join("")}</ol>`;
const knoppen = `<div class="im-x-stapper-knoppen"><button type="button" class="btn btn-secondary" data-im-x-stapper-stap="-1">Vorige</button><button type="button" class="btn btn-primary" data-im-x-stapper-stap="1">Volgende</button></div>`;
const drie = ["Bestand", "Koppelen", "Klaar"];

export const varianten = [
  variant("Kaarten met tekenend vinkje", `<div class="im-x-stapper-w" data-im-x-stapper data-i="1">${rij(drie, "cards")}${knoppen}</div>`, "Een afgeronde stap krijgt een vinkje dat zich tekent, in de stapkaart én als tekst voor de schermlezer. Bezochte stappen zijn knoppen (onKies); nog niet bezochte stappen staan uit."),
  variant("Chips met glijdende markering", `<div class="im-x-stapper-w" data-im-x-stapper data-vrij data-i="0"><div class="im-x-stapper-chipw"><span class="im-x-stapper-pil" aria-hidden="true"></span><ol class="stepper chips" aria-label="Stappen">${["Gegevens", "Btw", "Controle", "Indienen"].map((n, i) => stap(n, i)).join("")}</ol></div>${knoppen}</div>`, "Chips op één regel; een zacht blauwe markering glijdt naar de gekozen stap en past zijn breedte aan, en de rij scrollt mee op een smal scherm. Alle stappen zijn vrij kiesbaar."),
  variant("Compacte teller op smal scherm", `<div class="im-x-stapper-w im-x-stapper-cq" data-im-x-stapper data-i="1">${rij(["Bestand", "Koppelen", "Controle", "Klaar"], "compact")}<div class="im-x-stapper-kort"><svg viewBox="0 0 40 40"><circle class="im-x-stapper-bg" cx="20" cy="20" r="16"/><circle class="im-x-stapper-vg" cx="20" cy="20" r="16"/></svg><span><strong data-kort>2/4</strong> · <span data-kortnaam>Koppelen</span></span></div>${knoppen}</div>`, "Op een smal scherm (compacteTeller) wordt de stapper een teller 2/4 met de naam van de stap en een ring die meeloopt; op een breed scherm staat de gewone rij. De schermlezer leest op een smal scherm de teller met de naam van de stap, op een breed scherm de volledige lijst."),
  variant("Foutmarkering per stap", `<div class="im-x-stapper-w" data-im-x-stapper data-vrij data-i="2">${rij(["Gegevens", "Rubrieken", "Controle"], "compact", (n, i) => stap(n, i, i === 1 ? '<span class="sr-only im-x-stapper-foutsr"></span>' : ""))}<p class="im-x-stapper-melding" role="status"></p><div class="im-x-stapper-knoppen" style="justify-content:flex-start"><button type="button" class="btn btn-secondary" data-im-x-stapper-controleer>Controleren</button></div></div>`, "Een stap met een fout (prop fouten) krijgt een rood kader, een uitroepteken en de tekst (1 fout); één zachte golf trekt de aandacht. De reden staat eronder. Klik op Controleren."),
  variant("Verticaal met groeiende lijn", `<div class="im-x-stapper-w" data-im-x-stapper data-i="1"><ol class="im-x-stapper-vert stepper" style="flex-direction:column;gap:6px" aria-label="Stappen jaarafsluiting">${[["Controle", "Proefbalans sluit"], ["Afsluiten", "Periode vastzetten"], ["Klaar", "Jaarrekening opstellen"]].map(([n, s], i) => stap(n, i, `<small>${s}</small>`)).join("")}</ol>${knoppen}</div>`, "Verticaal, met een omschrijving per stap; de lijn tussen de bollen groeit vloeiend mee naar de huidige stap, die een zachte halo krijgt."),
  variant("Voorbeeld bij aanwijzen", `<div class="im-x-stapper-w" data-im-x-stapper data-im-x-stapper-voorbeeld data-vrij data-i="0">${rij(drie, "compact", (n, i) => `<li class="step" data-voorbeeld="${["Kies een CAMT- of MT940-bestand.", "Koppel mutaties aan facturen.", "Overzicht van wat is geboekt."][i]}"><button type="button" class="step-knop"><span class="num" aria-hidden="true">${i + 1}</span><span><span class="im-x-stapper-naam">${n}</span><span class="sr-only im-x-stapper-stapsr"></span></span></button></li>`)}<p class="im-x-stapper-voorb" aria-live="polite"><span>Wijs een stap aan of geef hem focus voor een voorbeeld.</span></p></div>`, "Vrij kiesbare stappen tonen bij hover of toetsenbordfocus in een vast vak eronder wat er in die stap gebeurt; de tekst vloeit in zonder dat er iets verspringt. Klikken kiest de stap."),
];
