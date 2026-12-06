// FormulierVoet: vijf aanvullende varianten op .form-footer (links secundair, rechts primair). Elke beweging
// volgt op een handeling; alleen transform en opacity, behalve de korte schaduw bij het scrollen.
import { variant } from "../runtime.mjs";

export const css = `
.im-x-formuliervoet-w { width: 100%; min-width: 0; font-size: .86rem; }
.im-x-formuliervoet-w :focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.im-x-formuliervoet-w .form-footer { margin-top: 0; }
.im-x-formuliervoet-w .form-footer > div { display: flex; flex-wrap: wrap; gap: 8px; min-width: 0; }
.im-x-formuliervoet-w [hidden] { display: none !important; }
/* 1 bezig */
.im-x-formuliervoet-w .btn .spinner { margin-right: 2px; }
.im-x-formuliervoet-lbl { display: inline-grid; }
.im-x-formuliervoet-lbl > span { grid-area: 1 / 1; display: inline-flex; align-items: center; justify-content: center; gap: 6px; transition: opacity .3s, transform .4s cubic-bezier(.2,.8,.2,1); }
.im-x-formuliervoet-lbl > span:not(.im-x-formuliervoet-nu) { opacity: 0; transform: translateY(6px); }
.im-x-formuliervoet-w .btn-primary.im-x-formuliervoet-ok { background: var(--succes-tekst); }
.im-x-formuliervoet-lbl > span:not(.im-x-formuliervoet-nu) .spinner { animation: none; }
.im-x-formuliervoet-w .btn-primary { transition: background-color .4s; }
/* 2 uitleg */
.im-x-formuliervoet-uitleg { display: grid; margin: 0 0 8px; min-height: 2.6em; font-size: .8rem; color: var(--on-surface-variant); }
.im-x-formuliervoet-uitleg > span { grid-area: 1 / 1; hyphens: auto; transition: opacity .3s, transform .35s cubic-bezier(.2,.8,.2,1); }
.im-x-formuliervoet-uitleg > span:not(.im-x-formuliervoet-nu) { opacity: 0; transform: translateY(4px); }
/* 3 vasthouden */
.im-x-formuliervoet-houd { position: relative; overflow: hidden; isolation: isolate; touch-action: none; user-select: none; -webkit-user-select: none; }
.im-x-formuliervoet-houd::before { content: ""; position: absolute; inset: 0; z-index: -1; background: var(--kritiek-vlak); transform-origin: left; transform: scaleX(0); transition: transform .3s ease-out; }
.im-x-formuliervoet-houd.im-x-formuliervoet-druk::before { transform: scaleX(1); transition: transform 1.4s linear; background: #fcd9d9; }
.im-x-formuliervoet-w .im-x-formuliervoet-houd.im-x-formuliervoet-weg, .im-x-formuliervoet-w .im-x-formuliervoet-houd.im-x-formuliervoet-weg:hover:not(:disabled) { color: #fff; background: var(--error); border-color: var(--error); }
.im-x-formuliervoet-hint { flex-basis: 100%; margin: 0; min-height: 1.2em; font-size: .76rem; color: var(--on-surface-variant); text-align: right; }
/* 4 sticky */
.im-x-formuliervoet-scroll { height: 200px; overflow: auto; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); overscroll-behavior: contain; }
.im-x-formuliervoet-velden { display: grid; gap: 10px; padding: 12px; }
.im-x-formuliervoet-plak { position: sticky; bottom: 0; padding: 10px 12px; background: #fff; border-top: 1px solid var(--outline-variant); box-shadow: 0 -8px 16px #0f2a5c00; transition: box-shadow .35s; }
.im-x-formuliervoet-plak .form-footer { border: 0; padding: 0; }
.im-x-formuliervoet-meer .im-x-formuliervoet-plak { box-shadow: 0 -8px 16px #0f2a5c14; }
/* 5 pijlen */
.im-x-formuliervoet-pijl { display: inline-block; transition: transform .35s cubic-bezier(.2,.8,.2,1); }
.btn:hover .im-x-formuliervoet-pijl[data-r], .btn:focus-visible .im-x-formuliervoet-pijl[data-r] { transform: translateX(3px); }
.btn:hover .im-x-formuliervoet-pijl[data-l], .btn:focus-visible .im-x-formuliervoet-pijl[data-l] { transform: translateX(-3px); }
.im-x-formuliervoet-naam { display: inline-grid; overflow: hidden; }
.im-x-formuliervoet-naam > span { grid-area: 1 / 1; }
`;

export const js = `
(() => {
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ease = "cubic-bezier(.2,.8,.2,1)";
  const toon = (lbl, n) => lbl.querySelectorAll(":scope > span").forEach((x, i) => x.classList.toggle("im-x-formuliervoet-nu", i === n));
  // 1 Bezig: alle knoppen tegelijk uit, daarna bevestiging.
  document.addEventListener("click", (e) => {
    const t = e.target.closest ? e.target : null; if (!t) return;
    const o = t.closest("[data-im-x-formuliervoet-opslaan]");
    if (o) {
      const v = o.closest(".form-footer"), knoppen = v.querySelectorAll("button"), lbl = o.querySelector(".im-x-formuliervoet-lbl"), s = o.closest(".im-x-formuliervoet-w").querySelector("[role=status]");
      clearTimeout(o._t); o.classList.remove("im-x-formuliervoet-ok");
      knoppen.forEach((b) => b.disabled = true); o.setAttribute("aria-busy", "true"); toon(lbl, 1); s.textContent = "Bezig met opslaan…";
      setTimeout(() => {
        knoppen.forEach((b) => b.disabled = false); o.removeAttribute("aria-busy"); toon(lbl, 2); o.classList.add("im-x-formuliervoet-ok"); s.textContent = "Opgeslagen.";
        o._t = setTimeout(() => { toon(lbl, 0); o.classList.remove("im-x-formuliervoet-ok"); }, 2200);
        if (document.activeElement === document.body) o.focus({ preventScroll: true });
      }, rustig ? 0 : 1300);
      return;
    }
    const st = t.closest("[data-im-x-formuliervoet-stap]");
    if (st) {
      const w = st.closest(".im-x-formuliervoet-w"), namen = w.dataset.namen.split("|"), n = namen.length;
      let i = Math.max(0, Math.min(n - 1, Number(w.dataset.i) + Number(st.dataset.imXFormuliervoetStap)));
      const d = i - Number(w.dataset.i); if (!d) return; w.dataset.i = i;
      const vol = w.querySelector("[data-im-x-formuliervoet-stap='1']"), vor = w.querySelector("[data-im-x-formuliervoet-stap='-1']");
      const had = document.activeElement;
      vor.disabled = i === 0; vol.disabled = i === n - 1;
      if (had && had.disabled) (had === vor ? vol : vor).focus({ preventScroll: true });
      const plek = vol.querySelector(".im-x-formuliervoet-naam");
      while (plek.children.length > 1) { plek.firstElementChild.getAnimations().forEach((a) => a.cancel()); plek.firstElementChild.remove(); }
      const oud = plek.lastElementChild, nieuw = document.createElement("span");
      nieuw.textContent = i < n - 1 ? namen[i + 1] : "—"; plek.appendChild(nieuw);
      w.querySelector("[role=status]").textContent = "Stap " + (i + 1) + ": " + namen[i];
      if (rustig) { oud.remove(); return; }
      const opt = { duration: 380, easing: ease, fill: "forwards" };
      oud.animate([{ transform: "none", opacity: 1 }, { transform: "translateX(" + -16 * d + "px)", opacity: 0 }], opt).onfinish = () => oud.remove();
      nieuw.animate([{ transform: "translateX(" + 16 * d + "px)", opacity: 0 }, { transform: "none", opacity: 1 }], opt);
    }
  });
  // 2 Uitleg volgt de knop onder de aanwijzer of met focus.
  const uitleg = (e) => {
    const k = e.target.closest && e.target.closest("[data-im-x-formuliervoet-uitleg]");
    const w = e.target.closest && e.target.closest("[data-im-x-formuliervoet-uitlegw]");
    if (!w) return;
    const n = k ? Number(k.dataset.imXFormuliervoetUitleg) : 0;
    toon(w.querySelector(".im-x-formuliervoet-uitleg"), n);
  };
  document.addEventListener("pointerover", uitleg);
  document.addEventListener("focusin", uitleg);
  document.addEventListener("pointerout", (e) => { const w = e.target.closest && e.target.closest("[data-im-x-formuliervoet-uitlegw]"); if (w && !w.contains(e.relatedTarget) && !w.contains(document.activeElement)) toon(w.querySelector(".im-x-formuliervoet-uitleg"), 0); });
  // 3 Vasthouden om te verwijderen (muis, aanraking of spatie/Enter ingedrukt houden).
  const begin = (k) => {
    if (k._t || k.classList.contains("im-x-formuliervoet-weg")) return;
    k.classList.add("im-x-formuliervoet-druk");
    const h = k.closest(".form-footer").querySelector(".im-x-formuliervoet-hint"); h.textContent = "Blijf vasthouden…";
    k._t = setTimeout(() => { k._t = null; k.classList.remove("im-x-formuliervoet-druk"); k.classList.add("im-x-formuliervoet-weg"); k.textContent = "Verwijderd"; h.textContent = "Relatie Bos verwijderd; de boekingen blijven bewaard."; }, rustig ? 300 : 1400);
  };
  const stop = (k) => { if (!k || !k._t) return; clearTimeout(k._t); k._t = null; k.classList.remove("im-x-formuliervoet-druk"); k.closest(".form-footer").querySelector(".im-x-formuliervoet-hint").textContent = "Losgelaten: er is niets verwijderd."; };
  document.addEventListener("pointerdown", (e) => { const k = e.target.closest && e.target.closest("[data-im-x-formuliervoet-houd]"); if (k) { k.setPointerCapture && k.setPointerCapture(e.pointerId); begin(k); } });
  ["pointerup", "pointercancel"].forEach((t) => document.addEventListener(t, (e) => stop(e.target.closest && e.target.closest("[data-im-x-formuliervoet-houd]"))));
  document.addEventListener("keydown", (e) => { if ((e.key === " " || e.key === "Enter") && e.target.matches && e.target.matches("[data-im-x-formuliervoet-houd]")) { e.preventDefault(); if (!e.repeat) begin(e.target); } });
  document.addEventListener("keyup", (e) => { if ((e.key === " " || e.key === "Enter") && e.target.matches && e.target.matches("[data-im-x-formuliervoet-houd]")) stop(e.target); });
  document.addEventListener("contextmenu", (e) => { if (e.target.closest && e.target.closest("[data-im-x-formuliervoet-houd]")) e.preventDefault(); });
  // 4 Schaduw zolang er inhoud onder de voet zit.
  const meer = (s) => s.classList.toggle("im-x-formuliervoet-meer", s.scrollTop + s.clientHeight < s.scrollHeight - 2);
  document.querySelectorAll(".im-x-formuliervoet-scroll").forEach((s) => { meer(s); s.addEventListener("scroll", () => requestAnimationFrame(() => meer(s)), { passive: true }); new IntersectionObserver((l) => { if (l.some((x) => x.isIntersecting)) meer(s); }).observe(s); });
  document.querySelectorAll(".im-x-formuliervoet-w").forEach((w) => { w._begin = w.innerHTML; });
  document.addEventListener("im-herspeel", (e) => {
    const w = e.target.querySelector && e.target.querySelector(".im-x-formuliervoet-w");
    if (!w) return;
    const s = w.querySelector(".im-x-formuliervoet-scroll");
    if (s) { s.scrollTo({ top: 0 }); setTimeout(() => s.scrollTo({ top: s.scrollHeight, behavior: "smooth" }), 300); return; }
    w.innerHTML = w._begin;
    const o = w.querySelector("[data-im-x-formuliervoet-opslaan]"); if (o) { setTimeout(() => o.click(), 300); return; }
    const v = w.querySelector("[data-im-x-formuliervoet-stap='1']"); if (v) { setTimeout(() => v.click(), 300); return; }
    const u = w.querySelectorAll("[data-im-x-formuliervoet-uitleg]"); if (u.length) { [1, 2, 0].forEach((n, i) => setTimeout(() => toon(w.querySelector(".im-x-formuliervoet-uitleg"), n), 300 + i * 1100)); }
  });
})();
`;

const pijl = (r) => `<span class="im-x-formuliervoet-pijl" aria-hidden="true" ${r ? "data-r>›" : "data-l>‹"}</span>`;

export const varianten = [
  variant("Bezig schakelt alles uit", `<div class="im-x-formuliervoet-w"><div class="form-footer"><div><button type="button" class="btn btn-text">Annuleren</button></div><div><button type="button" class="btn btn-primary" data-im-x-formuliervoet-opslaan><span class="im-x-formuliervoet-lbl"><span class="im-x-formuliervoet-nu">Opslaan</span><span><span class="spinner" aria-hidden="true"></span>Opslaan…</span><span>✓ Opgeslagen</span></span></button></div></div><p class="sr-only" role="status"></p></div>`, "De prop bezig: alle knoppen in de voet gaan tegelijk uit en de primaire knop toont een spinner; daarna schuift er kort een bevestiging in. Geen dubbel opslaan mogelijk. Klik op Opslaan."),
  variant("Uitleg boven de knoppen", `<div class="im-x-formuliervoet-w" data-im-x-formuliervoet-uitlegw><div class="form-footer" style="display:block"><p class="im-x-formuliervoet-uitleg" aria-live="polite"><span class="im-x-formuliervoet-nu">Wijzigingen gelden vanaf de volgende boeking.</span><span>Terug zonder op te slaan; je wijzigingen gaan verloren.</span><span>Opslaan en daarna naar de btw-instellingen.</span></p><div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px"><button type="button" class="btn btn-text" data-im-x-formuliervoet-uitleg="1">Annuleren</button><button type="button" class="btn btn-primary" data-im-x-formuliervoet-uitleg="2">Opslaan</button></div></div></div>`, "Een uitlegregel links boven de knoppen; bij hover of focus op een knop vloeit de regel over naar wat die knop precies doet. Zo hoeft de knoptekst zelf kort te blijven."),
  variant("Verwijderen door vast te houden", `<div class="im-x-formuliervoet-w"><div class="form-footer"><div><button type="button" class="btn btn-secondary">Annuleren</button></div><div><button type="button" class="btn btn-danger im-x-formuliervoet-houd" data-im-x-formuliervoet-houd aria-describedby="im-x-formuliervoet-h1">Houd vast om te verwijderen</button></div><p class="im-x-formuliervoet-hint" id="im-x-formuliervoet-h1" aria-live="polite">Ingedrukt houden, ook met spatie of Enter.</p></div></div>`, "Een gevaar-actie zonder extra venster: houd de knop ongeveer anderhalve seconde vast terwijl een zachte vulling meeloopt. Loslaten breekt af en zegt dat er niets is gebeurd."),
  variant("Plakkende voet met schaduw", `<div class="im-x-formuliervoet-w"><div class="im-x-formuliervoet-scroll" tabindex="0" role="region" aria-label="Formulier relatie, scrollbaar"><div class="im-x-formuliervoet-velden">${[["Naam", "Fietsenmaker Bos"], ["Straat", "Molenweg 12"], ["Postcode", "1234 AB"], ["Plaats", "Zwolle"], ["E-mail", "info@bos.example"]].map(([l, v], i) => `<div class="field"><label class="label" for="im-x-formuliervoet-v${i}">${l}</label><input class="input" id="im-x-formuliervoet-v${i}" value="${v}"></div>`).join("")}</div><div class="im-x-formuliervoet-plak"><div class="form-footer"><div><button type="button" class="btn btn-text">Annuleren</button></div><div><button type="button" class="btn btn-primary">Opslaan</button></div></div></div></div></div>`, "De sticky-variant voor lange formulieren: de voet blijft onderaan staan met een zachte schaduw zolang er nog velden onder zitten; aan het eind verdwijnt de schaduw. Scroll in het kader."),
  variant("Volgende noemt de stap", `<div class="im-x-formuliervoet-w" data-i="1" data-namen="Basis|Afschrijving|Btw|Controle"><div class="form-footer"><div><button type="button" class="btn btn-secondary" data-im-x-formuliervoet-stap="-1">${pijl(false)} Vorige</button></div><div><button type="button" class="btn btn-primary" data-im-x-formuliervoet-stap="1"><span>Volgende:</span> <span class="im-x-formuliervoet-naam"><span>Btw</span></span> ${pijl(true)}</button></div></div><p class="sr-only" role="status"></p></div>`, "Vorige en Volgende met pijlen die bij hover of focus een paar pixels wijken; de naam van de volgende stap schuift in de knop mee in de richting waarin je gaat."),
];
