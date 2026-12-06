// Wizard en FormulierVoet: zes aanvullende varianten op het meerstapsformulier (.wizard met .stepper en
// .form-footer). Eén gedeelde stapmotor; elke beweging volgt op Volgende, Vorige of een knop in de voet.
import { variant } from "../runtime.mjs";

export const css = `
.im-x-wizard-w { width: 100%; min-width: 0; box-sizing: border-box; font-size: .86rem; padding: 14px; }
.im-x-wizard-w :focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.im-x-wizard-w .stepper { margin-bottom: 12px; }
.im-x-wizard-w .stepper.cards { grid-template-columns: repeat(auto-fit, minmax(min(110px, 100%), 1fr)); }
.im-x-wizard-w .step { min-width: 0; transition: background-color .4s, border-color .4s, color .4s, box-shadow .4s; }
.im-x-wizard-w .step > span:last-child { min-width: 0; overflow-wrap: normal; hyphens: manual; }
@container (max-width: 460px) { .im-x-wizard-w .stepper.cards .step { flex-direction: column; align-items: center; text-align: center; gap: 4px; padding-inline: 6px; } }
.im-x-wizard-w .step .num { flex: none; transition: background-color .4s, border-color .4s, color .4s, transform .4s cubic-bezier(.2,.8,.2,1); }
.im-x-wizard-w .step.active .num { transform: scale(1.08); }
.im-x-wizard-w .form-footer { margin-top: 12px; padding-top: 12px; }
.im-x-wizard-w .form-footer > div { display: flex; flex-wrap: wrap; gap: 8px; }
.im-x-wizard-w .form-footer .btn { transition: opacity .3s; }
.im-x-wizard-w .form-footer .btn[hidden], .im-x-wizard-w .form-footer[hidden] { display: none; }
.im-x-wizard-w { container-type: inline-size; }
.im-x-wizard-naam { display: none; }
@container (min-width: 380px) { .im-x-wizard-naam { display: inline; } }
.im-x-wizard-podium { display: grid; overflow: hidden; }
.im-x-wizard-podium > [data-paneel] { grid-area: 1 / 1; min-width: 0; }
.im-x-wizard-podium > [data-paneel][hidden] { display: block; visibility: hidden; }
.im-x-wizard-podium p { margin: 0; overflow-wrap: anywhere; }
.im-x-wizard-w .field { margin-top: 8px; }
.im-x-wizard-fout { margin: 4px 0 0; min-height: 1.2em; color: var(--kritiek-tekst); font-size: .8rem; }
.im-x-wizard-w .input[aria-invalid="true"] { border-color: var(--kritiek-tekst); box-shadow: 0 0 0 3px var(--kritiek-vlak); }
/* 2 concept */
.im-x-wizard-concept { display: inline-grid; }
.im-x-wizard-concept > span { grid-area: 1 / 1; display: inline-flex; align-items: center; justify-content: center; gap: 6px; transition: opacity .3s, transform .4s cubic-bezier(.2,.8,.2,1); }
.im-x-wizard-concept > span:not(.im-x-wizard-nu) { opacity: 0; transform: translateY(6px); }
.im-x-wizard-concept[data-s="2"] { color: var(--succes-tekst); }
/* 3 voortgang */
.im-x-wizard-w .progress > span { width: 100%; transform-origin: left; transform: scaleX(var(--p, .333)); transition: transform .6s cubic-bezier(.2,.8,.2,1); }
.im-x-wizard-teller { display: inline-block; margin-top: 6px; color: var(--on-surface-variant); }
/* 4 chips */
.im-x-wizard-w .stepper.chips { scroll-behavior: smooth; scrollbar-width: thin; padding: 0 16px 4px; scroll-snap-type: x proximity; -webkit-mask-image: linear-gradient(90deg, transparent, #000 16px, #000 calc(100% - 16px), transparent); mask-image: linear-gradient(90deg, transparent, #000 16px, #000 calc(100% - 16px), transparent); }
.im-x-wizard-w .stepper.chips:focus-visible { -webkit-mask-image: none; mask-image: none; outline-offset: -3px; }
.im-x-wizard-w .stepper.chips .step { flex: none; scroll-snap-align: center; border-radius: 999px; }
/* 6 voltooien */
.im-x-wizard-klaar[hidden] { display: none; }
.im-x-wizard-klaar { grid-area: 1 / 1; display: grid; justify-items: center; gap: 6px; text-align: center; padding: 6px 0; }
.im-x-wizard-klaar svg { width: 52px; height: 52px; }
.im-x-wizard-klaar circle { fill: var(--succes-vlak); stroke: var(--succes-tekst); stroke-width: 2.5; stroke-dasharray: 151; stroke-dashoffset: 151; }
.im-x-wizard-klaar path { fill: none; stroke: var(--succes-tekst); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 30; stroke-dashoffset: 30; }
.im-x-wizard-klaar.im-x-wizard-teken circle { animation: im-x-wizard-lijn .6s ease-out forwards; }
.im-x-wizard-klaar.im-x-wizard-teken path { animation: im-x-wizard-lijn .4s .5s ease-out forwards; }
@keyframes im-x-wizard-lijn { to { stroke-dashoffset: 0; } }
@media (prefers-reduced-motion: reduce) { .im-x-wizard-klaar circle, .im-x-wizard-klaar path { stroke-dashoffset: 0; } }
`;

export const js = `
(() => {
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ease = "cubic-bezier(.2,.8,.2,1)";
  const zet = (w, i, richting, scroll) => {
    const lis = [...w.querySelectorAll(".stepper .step")], n = lis.length, namen = lis.map((l) => l.querySelector("span:last-child").firstChild.textContent.replace(/\u00ad/g, "").trim());
    lis.forEach((l, j) => {
      const was = l.classList.contains("done");
      l.classList.toggle("done", j < i); l.classList.toggle("active", j === i);
      if (j === i) l.setAttribute("aria-current", "step"); else l.removeAttribute("aria-current");
      l.querySelector(".num").textContent = j < i ? "✓" : j + 1;
      const sr = l.querySelector(".sr-only"); if (sr) sr.textContent = j === i ? " (huidige stap)" : j < i ? " (afgerond)" : "";
      if (j < i && !was && !rustig && richting) l.querySelector(".num").animate([{ transform: "scale(1)" }, { transform: "scale(1.3)", offset: .4 }, { transform: "scale(1)" }], { duration: 500, easing: ease });
    });
    w.dataset.i = i;
    // Panelen: het nieuwe paneel komt uit de bladerrichting.
    const panelen = [...w.querySelectorAll("[data-paneel]")];
    panelen.forEach((p, j) => { const toon = j === Math.min(i, panelen.length - 1); if (toon && p.hidden && !rustig && richting) p.animate([{ opacity: 0, transform: "translateX(" + (w.hasAttribute("data-im-x-wizard-ver") ? 32 : 14) * richting + "px)" }, { opacity: 1, transform: "none" }], { duration: w.hasAttribute("data-im-x-wizard-ver") ? 480 : 380, easing: ease }); p.hidden = !toon; });
    const vorige = w.querySelector("[data-im-x-wizard-stap='-1']"), volgende = w.querySelector("[data-im-x-wizard-stap='1']");
    if (vorige) vorige.disabled = i === 0;
    if (volgende) volgende.innerHTML = i === n - 1 ? (w.dataset.laatste || "Opslaan") : 'Volgende<span class="im-x-wizard-naam">: ' + namen[i + 1] + "</span>";
    w.style.setProperty("--p", ((i + 1) / n).toFixed(3));
    const pb = w.querySelector("[role=progressbar]"); if (pb) { pb.setAttribute("aria-valuenow", Math.round((i + 1) / n * 100)); pb.setAttribute("aria-valuetext", "stap " + (i + 1) + " van " + n); }
    const t = w.querySelector("[data-teller]"); if (t) t.textContent = "Stap " + (i + 1) + " van " + n;
    if (scroll !== false) schuifChip(w, lis[i]);
  };
  // Alle maten worden gelezen in een eigen frame, na de schrijfbeurten van zet().
  const schuifChip = (w, chip) => { if (!chip || !w.querySelector(".stepper.chips")) return; requestAnimationFrame(() => { const s = chip.parentNode; s.scrollTo({ left: chip.offsetLeft - s.clientWidth / 2 + chip.offsetWidth / 2, behavior: rustig ? "auto" : "smooth" }); }); };
  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest("[data-im-x-wizard-stap]");
    if (k) {
      const w = k.closest("[data-im-x-wizard]"), i = Number(w.dataset.i || 0), d = Number(k.dataset.imXWizardStap), n = w.querySelectorAll(".stepper .step").length;
      if (d > 0) {
        // Validatie: een verplicht veld in het huidige paneel houdt Volgende tegen.
        const p = [...w.querySelectorAll("[data-paneel]")][i], veld = p && p.querySelector("[data-verplicht]");
        if (veld && !veld.value.trim()) {
          veld.setAttribute("aria-invalid", "true"); p.querySelector(".im-x-wizard-fout").textContent = veld.dataset.verplicht;
          if (!rustig) veld.animate([{ transform: "translateX(0)" }, { transform: "translateX(-3px)", offset: .25 }, { transform: "translateX(3px)", offset: .5 }, { transform: "translateX(-2px)", offset: .75 }, { transform: "none" }], { duration: 500, easing: "ease-in-out" });
          veld.focus({ preventScroll: true }); return;
        }
        if (veld) { veld.removeAttribute("aria-invalid"); p.querySelector(".im-x-wizard-fout").textContent = ""; }
        if (i === n - 1) { if (w.hasAttribute("data-im-x-wizard-voltooi")) voltooi(w); return; }
      }
      zet(w, Math.max(0, Math.min(n - 1, i + d)), d);
      return;
    }
    const c = e.target.closest && e.target.closest("[data-im-x-wizard-concept]");
    if (c && c.dataset.s !== "1") {
      const toon = (s) => { c.dataset.s = s; c.querySelectorAll(":scope > span").forEach((x, j) => x.classList.toggle("im-x-wizard-nu", j === s)); };
      toon(1); c.setAttribute("aria-busy", "true");
      setTimeout(() => { toon(2); c.removeAttribute("aria-busy"); c.closest("[data-im-x-wizard]").querySelector("[role=status]").textContent = "Concept bewaard om 10:42."; setTimeout(() => toon(0), 2600); }, rustig ? 0 : 700);
      return;
    }
    const o = e.target.closest && e.target.closest("[data-im-x-wizard-opnieuw]");
    if (o) { const w = o.closest("[data-im-x-wizard]"); herstel(w); const v = w.querySelector("[data-im-x-wizard-stap='1']"); if (v) v.focus({ preventScroll: true }); }
  });
  const voltooi = (w) => {
    w.querySelector(".form-footer").hidden = true;
    w.querySelectorAll("[data-paneel]").forEach((p) => p.hidden = true);
    const k = w.querySelector(".im-x-wizard-klaar"); k.hidden = false;
    w.querySelectorAll(".stepper .step").forEach((l) => { l.classList.add("done"); l.classList.remove("active"); l.removeAttribute("aria-current"); l.querySelector(".num").textContent = "✓"; });
    k.classList.remove("im-x-wizard-teken"); requestAnimationFrame(() => k.classList.add("im-x-wizard-teken"));
    if (!rustig) k.animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], { duration: 450, easing: ease });
    k.querySelector("button").focus({ preventScroll: true });
  };
  const herstel = (w) => {
    const k = w.querySelector(".im-x-wizard-klaar"); if (k) k.hidden = true;
    w.querySelector(".form-footer").hidden = false;
    w.querySelectorAll("[data-paneel]").forEach((p) => p.hidden = false);
    zet(w, Number(w.dataset.begin || 0), 0);
  };
  const start = (w) => { schuifChip(w, w.querySelectorAll(".stepper .step")[Number(w.dataset.i || 0)]); };
  const io = "IntersectionObserver" in window ? new IntersectionObserver((lijst) => lijst.forEach((x) => { if (x.isIntersecting) { io.unobserve(x.target); start(x.target); } }), { rootMargin: "200px" }) : null;
  document.querySelectorAll("[data-im-x-wizard]").forEach((w) => { w.dataset.begin = w.dataset.i || 0; zet(w, Number(w.dataset.i || 0), 0, false); if (io) io.observe(w); else start(w); });
  document.addEventListener("input", (e) => {
    const v = e.target.closest && e.target.closest("[data-verplicht][aria-invalid=true]");
    if (v && v.value.trim()) { v.removeAttribute("aria-invalid"); v.closest("[data-paneel]").querySelector(".im-x-wizard-fout").textContent = ""; }
  });
  document.addEventListener("im-herspeel", (e) => {
    const w = e.target.querySelector && e.target.querySelector("[data-im-x-wizard]");
    if (!w) return;
    herstel(w); const v = w.querySelector("[data-verplicht]"); if (v) v.value = "Laptop";
    let n = w.querySelectorAll(".stepper .step").length, i = Number(w.dataset.i);
    const stap = () => { if (i >= n - 1) return; i++; zet(w, i, 1); setTimeout(stap, 900); };
    setTimeout(stap, 500);
  });
})();
`;

const stappen = (namen, vorm) => `<ol class="stepper ${vorm}" aria-label="Stappen"${vorm === "chips" ? ' tabindex="0"' : ""}>${namen.map((s, i) => `<li class="step"><span class="num" aria-hidden="true">${i + 1}</span><span>${s}<span class="sr-only"></span></span></li>`).join("")}</ol>`;
const voet = (links = `<button type="button" class="btn btn-secondary" data-im-x-wizard-stap="-1">Vorige</button>`) => `<div class="form-footer"><div>${links}</div><div><button type="button" class="btn btn-primary" data-im-x-wizard-stap="1">Volgende</button></div></div>`;
const activa = ["Basis", "Afschrijving", "Btw", "Controle"];
const paneel = (t) => `<div data-paneel><p class="muted">${t}</p></div>`;

export const varianten = [
  variant("Validatie houdt Volgende tegen", `<div class="wizard im-x-wizard-w" data-im-x-wizard data-i="0">${stappen(["Basis", "Afschrijving", "Controle"], "cards")}<div class="im-x-wizard-podium"><div data-paneel><div class="field" style="margin:0"><label class="label" for="im-x-wizard-oms">Omschrijving van het activum</label><input class="input" id="im-x-wizard-oms" data-verplicht="Vul eerst een omschrijving in." aria-describedby="im-x-wizard-f1" placeholder="Bijv. Laptop"></div><p class="im-x-wizard-fout" id="im-x-wizard-f1" role="alert"></p></div>${paneel("Kies de afschrijvingsmethode: lineair over 5 jaar.")}${paneel("Controleer en sla op.")}</div>${voet()}</div>`, "Stapvalidatie: met een leeg verplicht veld blijft de wizard staan, het veld schudt rustig en de reden staat eronder. Is het goed, dan springt het vinkje in de stapkaart en schuift de volgende stap in."),
  variant("Concept bewaren in de voet", `<div class="wizard im-x-wizard-w" data-im-x-wizard data-i="1">${stappen(["Basis", "Afschrijving", "Controle"], "compact")}<div class="im-x-wizard-podium">${paneel("Vul de basisgegevens in.")}${paneel("Kies de afschrijvingsmethode.")}${paneel("Controleer en sla op.")}</div><div class="form-footer"><div><button type="button" class="btn btn-text im-x-wizard-concept" data-im-x-wizard-concept data-s="0"><span class="im-x-wizard-nu">Concept bewaren</span><span><span class="spinner" aria-hidden="true"></span>Bewaren…</span><span>✓ Bewaard 10:42</span></button></div><div><button type="button" class="btn btn-secondary" data-im-x-wizard-stap="-1">Vorige</button><button type="button" class="btn btn-primary" data-im-x-wizard-stap="1">Volgende</button></div></div><p class="sr-only" role="status"></p></div>`, "De actie conceptBewaren in de voet: de knop toont kort dat hij bewaart en daarna het tijdstip, en valt na een paar seconden terug. Geen aparte melding nodig."),
  variant("Voortgang met waardetekst", `<div class="wizard im-x-wizard-w" data-im-x-wizard data-i="1">${stappen(["Basis", "Afschrijving", "Controle"], "compact")}<div class="progress" role="progressbar" aria-label="Voortgang van de wizard" aria-valuemin="0" aria-valuemax="100" aria-valuenow="66"><span></span></div><span class="im-x-wizard-teller" data-teller aria-hidden="true">Stap 2 van 3</span><div class="im-x-wizard-podium" style="margin-top:8px">${paneel("Vul de basisgegevens in.")}${paneel("Kies de afschrijvingsmethode.")}${paneel("Controleer en sla op.")}</div>${voet()}</div>`, "De optionele voortgangsbalk groeit vloeiend mee met elke stap; de waardetekst (stap 2 van 3) staat eronder en in aria-valuetext."),
  variant("Chips die meescrollen", `<div class="wizard im-x-wizard-w" data-im-x-wizard data-i="2">${stappen(["Bedrijf", "Periode", "Rubrieken", "Correcties", "Controle", "Indienen"], "chips")}<div class="im-x-wizard-podium">${["Bedrijfsgegevens.", "Kies het tijdvak.", "Vul de rubrieken.", "Verwerk correcties.", "21 controlepunten.", "Je verstuurt zelf, na bevestiging."].map(paneel).join("")}</div>${voet()}</div>`, "Op een smal scherm staan de stappen als chips op één regel; bij elke stap schuift de rij vloeiend zodat de actieve chip in het midden staat."),
  variant("Panelen schuiven met de richting", `<div class="wizard im-x-wizard-w" data-im-x-wizard data-im-x-wizard-ver data-i="0">${stappen(activa, "cards")}<div class="im-x-wizard-podium">${["Vul de basisgegevens in.", "Kies de afschrijvingsmethode.", "Kies het btw-tarief van de aanschaf.", "Controleer en sla op."].map(paneel).join("")}</div>${voet()}</div>`, "Volgende laat het nieuwe paneel van rechts inschuiven, Vorige van links; de kaarten lopen mee. Zo voelt de wizard als één doorlopende baan."),
  variant("Voltooien met bevestiging", `<div class="wizard im-x-wizard-w" data-im-x-wizard data-im-x-wizard-voltooi data-laatste="Opslaan" data-i="2">${stappen(["Basis", "Afschrijving", "Controle"], "compact")}<div class="im-x-wizard-podium">${paneel("Vul de basisgegevens in.")}${paneel("Kies de afschrijvingsmethode.")}${paneel("Controleer: laptop, €&nbsp;1.210,00, 5 jaar lineair.")}<div class="im-x-wizard-klaar" hidden role="status"><svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24"/><path d="M16 27l7 7 13-14"/></svg><strong>Activum opgeslagen</strong><span class="muted">De afschrijving staat klaar als concept.</span><button type="button" class="btn btn-text" data-im-x-wizard-opnieuw>Terug naar de wizard</button></div></div>${voet()}</div>`, "De laatste stap heet Opslaan (onVoltooien). Na de klik tekent een rustig vinkje zich in een cirkel, alle stappen staan op klaar en de voet maakt plaats voor de bevestiging."),
];
