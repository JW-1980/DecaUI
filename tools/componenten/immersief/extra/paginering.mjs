// Paginering: zeven aanvullende varianten. Elke variant werkt echt (Vorige/Volgende, kiezen, laden) en beweegt
// alleen als reactie op een handeling. Alleen transform en opacity worden geanimeerd.
import { variant } from "../runtime.mjs";

export const css = `
.im-x-paginering-w { width: 100%; min-width: 0; font-size: .86rem; container-type: inline-size; }
.im-x-paginering-w :focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.im-x-paginering-w .pager { margin-top: 0; justify-content: space-between; flex-wrap: nowrap; gap: 6px; }
.im-x-paginering-w .pager > .btn:not(.im-x-paginering-ico) { padding: 0 12px; flex: none; }
.im-x-paginering-w .pager > span { min-width: 0; text-align: center; white-space: nowrap; }
.im-x-paginering-w .im-x-paginering-kort { display: none; }
@container (max-width: 270px) {
  .im-x-paginering-w .im-x-paginering-lang { display: none; }
  .im-x-paginering-w .im-x-paginering-kort { display: inline; }
  .im-x-paginering-w .pager { gap: 4px; }
  .im-x-paginering-w .pager > .btn:not(.im-x-paginering-ico) { padding: 0 10px; }
}
.im-x-paginering-w .btn { transition: background-color .25s, transform .2s; }
.im-x-paginering-w .btn:active:not(:disabled) { transform: scale(.97); }
/* 1 rollende teller */
.im-x-paginering-rol { display: inline-flex; align-items: baseline; gap: 4px; }
.im-x-paginering-cijfer { display: inline-grid; overflow: hidden; height: 1.3em; line-height: 1.3em; min-width: 1.2ch; font-weight: 700; font-variant-numeric: tabular-nums; text-align: center; }
.im-x-paginering-cijfer > span { grid-area: 1 / 1; }
/* 2 compact */
.im-x-paginering-compact { display: flex; align-items: center; gap: 8px; }
.im-x-paginering-ico { width: 44px; height: 44px; padding: 0; border-radius: 50%; }
.im-x-paginering-ico svg { width: 18px; height: 18px; transition: transform .3s cubic-bezier(.2,.8,.2,1); }
.im-x-paginering-ico:hover:not(:disabled) svg[data-r] { transform: translateX(2px); }
.im-x-paginering-ico:hover:not(:disabled) svg[data-l] { transform: translateX(-2px); }
.im-x-paginering-midden { flex: 1; min-width: 0; display: grid; gap: 6px; text-align: center; }
.im-x-paginering-spoor { height: 4px; border-radius: 2px; background: var(--surface-high); overflow: hidden; }
.im-x-paginering-spoor i { display: block; height: 100%; border-radius: 2px; background: linear-gradient(90deg, #00288e, #316bf3); transform-origin: left; transform: scaleX(var(--im-x-paginering-p, .1667)); transition: transform .5s cubic-bezier(.2,.8,.2,1); }
/* 3 ga naar */
.im-x-paginering-ganaar { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 8px; margin-top: 10px; }
.im-x-paginering-ganaar .field { flex: 0 1 110px; }
.im-x-paginering-ganaar .input { width: 100%; }
.im-x-paginering-fout { flex-basis: 100%; margin: 0; min-height: 1.2em; color: var(--kritiek-tekst); font-size: .8rem; }
.im-x-paginering-schud { animation: im-x-paginering-schud .5s ease-in-out; }
@keyframes im-x-paginering-schud { 25% { transform: translateX(-3px); } 50% { transform: translateX(3px); } 75% { transform: translateX(-2px); } }
.im-x-paginering-flits { animation: im-x-paginering-flits .8s ease-out; }
@keyframes im-x-paginering-flits { from { background: #dbe6ff; } }
/* 4 meer laden */
.im-x-paginering-lijst { list-style: none; margin: 0 0 10px; padding: 0; border-top: 1px solid var(--outline-variant); }
.im-x-paginering-lijst li { display: flex; justify-content: space-between; gap: 8px; padding: 7px 2px; border-bottom: 1px solid var(--outline-variant); min-width: 0; }
.im-x-paginering-lijst li span:first-child { overflow-wrap: break-word; min-width: 0; flex: 1 1 auto; }
.im-x-paginering-lijst li span:last-child { flex: none; white-space: nowrap; font-variant-numeric: tabular-nums; }
.im-x-paginering-nieuw { animation: im-x-paginering-op .45s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-x-paginering-op { from { opacity: 0; transform: translateY(8px); } }
.im-x-paginering-meer { display: flex; flex-direction: column; align-items: center; gap: 6px; }
.im-x-paginering-meer .btn[aria-busy="true"] .spinner { display: inline-block; }
.im-x-paginering-meer .spinner { display: none; }
/* 5 rijen per pagina */
.im-x-paginering-sam { display: inline-grid; overflow: hidden; }
.im-x-paginering-sam > span { grid-area: 1 / 1; white-space: nowrap; }
/* 6 nummers met ellips */
.im-x-paginering-nrs { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 2px; list-style: none; margin: 0; padding: 0; }
.im-x-paginering-nrs button { position: relative; min-width: 44px; min-height: 44px; border: 0; border-radius: 50%; background: transparent; font: inherit; font-variant-numeric: tabular-nums; color: var(--on-surface); cursor: pointer; isolation: isolate; }
.im-x-paginering-nrs button::before { content: ""; position: absolute; left: 50%; top: 50%; width: 34px; height: 34px; margin: -17px 0 0 -17px; border-radius: 50%; background: #e3ebff; border: 1px solid #b9cbf3; z-index: -1; transform: scale(.4); opacity: 0; transition: transform .4s cubic-bezier(.2,.8,.2,1), opacity .3s; }
.im-x-paginering-nrs button:hover::before { transform: scale(.85); opacity: .5; }
.im-x-paginering-nrs button[aria-current="page"] { color: var(--primary); font-weight: 700; }
.im-x-paginering-nrs button[aria-current="page"]::before { transform: none; opacity: 1; }
.im-x-paginering-nrs .im-x-paginering-ell { min-width: 20px; text-align: center; color: var(--on-surface-variant); }
@container (max-width: 270px) {
  .im-x-paginering-nrs { gap: 0; flex-wrap: nowrap; }
  .im-x-paginering-nrs .im-x-paginering-ell { min-width: 10px; }
}
/* 7 ring */
.im-x-paginering-ring { position: relative; width: 52px; height: 52px; flex: none; }
.im-x-paginering-ring svg { width: 52px; height: 52px; transform: rotate(-90deg); }
.im-x-paginering-ring circle { fill: none; stroke-width: 4; }
.im-x-paginering-ring .im-x-paginering-bg { stroke: var(--surface-high); }
.im-x-paginering-ring .im-x-paginering-vg { stroke: #316bf3; stroke-linecap: round; stroke-dasharray: 138.2; stroke-dashoffset: calc(138.2 * (1 - var(--im-x-paginering-p, .25))); transition: stroke-dashoffset .6s cubic-bezier(.2,.8,.2,1); }
.im-x-paginering-ring b { position: absolute; inset: 0; display: grid; place-items: center; font-size: .8rem; font-variant-numeric: tabular-nums; }
`;

export const js = `
(() => {
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const glij = (el, oud, nieuw, omhoog) => {
    // Oude waarde schuift weg, nieuwe schuift in vanuit de bladerrichting.
    el.innerHTML = "";
    const a = document.createElement("span"), b = document.createElement("span");
    a.textContent = oud; b.textContent = nieuw; el.append(a, b);
    if (rustig) { a.remove(); return; }
    const d = omhoog ? -100 : 100, opt = { duration: 420, easing: "cubic-bezier(.2,.8,.2,1)", fill: "forwards" };
    a.animate([{ transform: "none", opacity: 1 }, { transform: "translateY(" + d + "%)", opacity: 0 }], opt).onfinish = () => a.remove();
    b.animate([{ transform: "translateY(" + -d + "%)", opacity: 0 }, { transform: "none", opacity: 1 }], opt);
  };
  const st = (w) => ({ p: Number(w.dataset.p), n: Number(w.dataset.n) });
  const knoppen = (w, p, n) => { w.querySelectorAll("[data-im-x-paginering-stap='-1']").forEach((b) => b.disabled = p <= 1); w.querySelectorAll("[data-im-x-paginering-stap='1']").forEach((b) => b.disabled = p >= n); };
  const zet = (w, p, vorige) => {
    const { n } = st(w);
    w.dataset.p = p; knoppen(w, p, n);
    const c = w.querySelector("[data-im-x-paginering-cijfer]");
    if (c) glij(c, String(vorige), String(p), p > vorige);
    const t = w.querySelector("[data-im-x-paginering-tekst]");
    if (t) t.textContent = p + " / " + n;
    w.style.setProperty("--im-x-paginering-p", (p / n).toFixed(4));
    const r = w.querySelector("[data-im-x-paginering-ringtekst]");
    if (r) r.textContent = p + "/" + n;
    const live = w.querySelector("[data-im-x-paginering-live]");
    if (live) live.innerHTML = live.hasAttribute("data-im-x-paginering-kort") ? '<span class="im-x-paginering-lang">Pagina </span>' + p + '<span class="im-x-paginering-lang"> van </span><span class="im-x-paginering-kort"> / </span>' + n : "Pagina " + p + " van " + n;
    if (w.hasAttribute("data-im-x-paginering-nrs")) nummers(w, p, n);
  };
  const nummers = (w, p, n) => {
    const set = [...new Set([1, p - 1, p, p + 1, n].filter((x) => x >= 1 && x <= n))].sort((a, b) => a - b);
    const ul = w.querySelector(".im-x-paginering-nrs"); let html = "", vorige = 0;
    for (const x of set) {
      if (x - vorige > 1) html += '<li class="im-x-paginering-ell" aria-hidden="true">…</li>';
      html += '<li><button type="button" data-im-x-paginering-ga="' + x + '"' + (x === p ? ' aria-current="page"' : "") + ' aria-label="Pagina ' + x + '">' + x + "</button></li>";
      vorige = x;
    }
    ul.innerHTML = html;
  };
  document.querySelectorAll("[data-im-x-paginering-nrs]").forEach((w) => nummers(w, Number(w.dataset.p), Number(w.dataset.n)));
  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest("[data-im-x-paginering-stap], [data-im-x-paginering-ga]");
    if (k) {
      const w = k.closest("[data-p]"), { p, n } = st(w);
      const doel = k.dataset.imXPagineringGa ? Number(k.dataset.imXPagineringGa) : Math.max(1, Math.min(n, p + Number(k.dataset.imXPagineringStap)));
      if (doel !== p) zet(w, doel, p);
      if (k.dataset.imXPagineringGa) { const nieuw = w.querySelector('[aria-current="page"]'); nieuw && nieuw.focus({ preventScroll: true }); }
      return;
    }
    const m = e.target.closest && e.target.closest("[data-im-x-paginering-meer]");
    if (m && m.getAttribute("aria-busy") !== "true") {
      const w = m.closest(".im-x-paginering-w"), ul = w.querySelector(".im-x-paginering-lijst");
      m.setAttribute("aria-busy", "true"); m.querySelector("[data-l]").textContent = "Laden…";
      setTimeout(() => {
        const bron = w._bron || (w._bron = JSON.parse(w.dataset.rijen)), start = ul.children.length;
        bron.slice(start, start + 3).forEach(([a, b], i) => { const li = document.createElement("li"); li.className = "im-x-paginering-nieuw"; li.style.animationDelay = i * 70 + "ms"; li.innerHTML = "<span>" + a + '</span><span>' + b + "</span>"; ul.appendChild(li); });
        const nu = ul.children.length;
        w.querySelector("[data-im-x-paginering-aantal]").textContent = nu + " van " + bron.length + " boekingen";
        m.setAttribute("aria-busy", "false"); m.querySelector("[data-l]").textContent = "Meer laden";
        if (nu >= bron.length) { m.disabled = true; m.querySelector("[data-l]").textContent = "Alles geladen"; }
      }, rustig ? 0 : 550);
    }
  });
  document.addEventListener("submit", (e) => {
    const f = e.target.closest && e.target.closest("[data-im-x-paginering-ganaar]");
    if (!f) return;
    e.preventDefault();
    const w = f.closest("[data-p]"), i = f.querySelector("input"), fout = f.querySelector(".im-x-paginering-fout"), { p, n } = st(w), v = Number(i.value);
    if (!Number.isInteger(v) || v < 1 || v > n) {
      fout.textContent = "Kies een pagina van 1 tot en met " + n + ".";
      i.setAttribute("aria-invalid", "true");
      if (!rustig) { i.classList.remove("im-x-paginering-schud"); void i.offsetWidth; i.classList.add("im-x-paginering-schud"); }
      return;
    }
    i.removeAttribute("aria-invalid"); fout.textContent = "";
    zet(w, v, p);
    const t = w.querySelector("[data-im-x-paginering-live]");
    if (t && !rustig) { t.classList.remove("im-x-paginering-flits"); void t.offsetWidth; t.classList.add("im-x-paginering-flits"); }
  });
  document.addEventListener("change", (e) => {
    const s = e.target.closest && e.target.closest("[data-im-x-paginering-grootte]");
    if (!s) return;
    const g = Number(s.value), totaal = 240, w = s.closest(".im-x-paginering-w"), sam = w.querySelector(".im-x-paginering-sam");
    const oud = sam.textContent, n = Math.ceil(totaal / g);
    glij(sam, oud, "1–" + g + " van " + totaal, g > Number(s.dataset.vorige || 25));
    s.dataset.vorige = g;
    w.querySelector("[data-im-x-paginering-live]").textContent = "Pagina 1 van " + n;
  });
  document.addEventListener("im-herspeel", (e) => {
    const w = e.target.querySelector && e.target.querySelector("[data-p]");
    if (w) { const p = Number(w.dataset.p), n = Number(w.dataset.n), doel = p < n ? p + 1 : 1; zet(w, doel, p); }
  });
})();
`;

const pijl = (r) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${r ? "data-r" : "data-l"}><path d="${r ? "M9 5l7 7-7 7" : "M15 5l-7 7 7 7"}"/></svg>`;
const boekingen = Array.from({ length: 9 }, (_, i) => [`${String(18 - i).padStart(2, "0")}-11-2026 · ${["Kassa", "Bank", "Inkoop", "Verkoop"][i % 4]}\u00a0${120 - i}`, `€\u00a0${["48,40", "1.210,00", "312,25", "86,90", "640,00", "29,95", "2.064,80", "75,00", "455,10"][i]}`]);

export const varianten = [
  variant("Teller die meerolt", `<div class="im-x-paginering-w" data-p="2" data-n="12"><nav class="pager" aria-label="Paginering facturen"><button type="button" class="btn btn-secondary" data-im-x-paginering-stap="-1">Vorige</button><span class="im-x-paginering-rol"><span class="sr-only" aria-live="polite" data-im-x-paginering-live>Pagina 2 van 12</span><span aria-hidden="true"><span class="im-x-paginering-lang">Pagina </span><span class="im-x-paginering-cijfer" data-im-x-paginering-cijfer><span>2</span></span><span class="im-x-paginering-lang"> van </span><span class="im-x-paginering-kort"> / </span>12</span></span><button type="button" class="btn btn-secondary" data-im-x-paginering-stap="1">Volgende</button></nav></div>`, "De standaardbalk, maar het paginanummer rolt omhoog bij Volgende en omlaag bij Vorige, zodat je voelt welke kant je op bladert. De schermlezer hoort gewoon Pagina x van y."),
  variant("Compact voor telefoon", `<div class="im-x-paginering-w" data-p="1" data-n="6"><nav class="im-x-paginering-compact" aria-label="Paginering boekingen"><button type="button" class="btn btn-secondary im-x-paginering-ico" data-im-x-paginering-stap="-1" aria-label="Vorige pagina" disabled>${pijl(false)}</button><div class="im-x-paginering-midden"><span aria-live="polite" data-im-x-paginering-tekst>1 / 6</span><div class="im-x-paginering-spoor" aria-hidden="true"><i></i></div></div><button type="button" class="btn btn-secondary im-x-paginering-ico" data-im-x-paginering-stap="1" aria-label="Volgende pagina">${pijl(true)}</button></nav></div>`, "Alleen pijlen en een teller, met een dunne balk die vloeiend meeschuift naar je positie in de lijst. Ronde aanraakdoelen van 44 px; voor smalle schermen."),
  variant("Ga naar pagina", `<div class="im-x-paginering-w" data-p="3" data-n="48"><nav class="pager" aria-label="Paginering mutaties"><button type="button" class="btn btn-secondary" data-im-x-paginering-stap="-1">Vorige</button><span aria-live="polite" data-im-x-paginering-live data-im-x-paginering-kort style="border-radius:6px;padding:2px 6px"><span class="im-x-paginering-lang">Pagina </span>3<span class="im-x-paginering-lang"> van </span><span class="im-x-paginering-kort"> / </span>48</span><button type="button" class="btn btn-secondary" data-im-x-paginering-stap="1">Volgende</button></nav><form class="im-x-paginering-ganaar" data-im-x-paginering-ganaar novalidate><div class="field"><label class="label" for="im-x-paginering-nr">Naar pagina</label><input class="input" id="im-x-paginering-nr" inputmode="numeric" placeholder="1–48" aria-describedby="im-x-paginering-f"></div><button type="submit" class="btn btn-primary">Ga</button><p class="im-x-paginering-fout" id="im-x-paginering-f" role="alert"></p></form></div>`, "Voor grote aantallen: typ een paginanummer. Een geldig nummer laat de teller kort oplichten; een ongeldig nummer geeft een rustige schud en een uitleg in tekst. Probeer 60 en daarna 12."),
  variant("Meer laden", `<div class="im-x-paginering-w" data-rijen='${JSON.stringify(boekingen).replace(/'/g, "&#39;")}'><ul class="im-x-paginering-lijst" aria-label="Boekingen">${boekingen.slice(0, 3).map(([a, b]) => `<li><span>${a}</span><span>${b}</span></li>`).join("")}</ul><div class="im-x-paginering-meer"><button type="button" class="btn btn-secondary" data-im-x-paginering-meer aria-busy="false"><span class="spinner" aria-hidden="true"></span><span data-l>Meer laden</span></button><span class="muted" role="status" data-im-x-paginering-aantal>3 van 9 boekingen</span></div></div>`, "De variant voor meer-laden-lijsten: de knop toont kort dat hij laadt, daarna komen drie nieuwe rijen gestaffeld binnen en de telling loopt mee. Aan het eind staat de knop uit."),
  variant("Rijen per pagina met samenvatting", `<div class="im-x-paginering-w" data-p="1" data-n="10"><nav class="pager" aria-label="Paginering relaties"><span class="im-x-paginering-sam" aria-hidden="true"><span>1–25 van 240</span></span><span class="sr-only" aria-live="polite" data-im-x-paginering-live>Pagina 1 van 10</span><label class="pager-size" style="margin-left:0">Rijen <select class="input" data-im-x-paginering-grootte aria-label="Rijen per pagina"><option>10</option><option selected>25</option><option>50</option></select></label></nav></div>`, "Bij een andere paginagrootte schuift de samenvatting (1–25 van 240) naar de nieuwe waarde, in de richting van groter of kleiner. Kies 10 of 50."),
  variant("Paginanummers met weglating", `<div class="im-x-paginering-w" data-p="5" data-n="12" data-im-x-paginering-nrs><nav aria-label="Paginering facturen"><ul class="im-x-paginering-nrs"></ul><p class="sr-only" aria-live="polite" data-im-x-paginering-live>Pagina 5 van 12</p></nav></div>`, "Eerste, laatste en de buren van de huidige pagina, met een weglatingsteken ertussen. De zachte cirkel groeit bij de gekozen pagina; bij hover verschijnt hij half. Klik op een nummer."),
  variant("Ring rond de teller", `<div class="im-x-paginering-w" data-p="3" data-n="12" style="--im-x-paginering-p:.25"><nav class="pager" aria-label="Paginering grootboek" style="flex-wrap:nowrap"><button type="button" class="btn btn-secondary im-x-paginering-ico" data-im-x-paginering-stap="-1" aria-label="Vorige pagina">${pijl(false)}</button><span class="im-x-paginering-ring"><svg viewBox="0 0 52 52" aria-hidden="true"><circle class="im-x-paginering-bg" cx="26" cy="26" r="22"/><circle class="im-x-paginering-vg" cx="26" cy="26" r="22"/></svg><b aria-hidden="true" data-im-x-paginering-ringtekst>3/12</b><span class="sr-only" aria-live="polite" data-im-x-paginering-live>Pagina 3 van 12</span></span><button type="button" class="btn btn-secondary im-x-paginering-ico" data-im-x-paginering-stap="1" aria-label="Volgende pagina">${pijl(true)}</button></nav></div>`, "Een smalle ring rond de teller tekent hoe ver je in de lijst bent en loopt vloeiend mee bij elke stap. Compact genoeg voor een kaart op het dashboard."),
];
