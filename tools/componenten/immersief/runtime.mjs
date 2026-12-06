// Gedeelde basis voor de immersieve varianten in de componentcatalogus.
// Prestatieregels: alleen transform, opacity en filter animeren; animaties draaien alleen als de
// variant in beeld is (IntersectionObserver zet .im-actief); de haken data-im-spot, -tilt en -magneet
// delen één pointerhandler met hoogstens één schrijfbeurt per frame (modules met eigen gedrag
// registreren hun eigen gedelegeerde luisteraars); prefers-reduced-motion zet alle beweging uit;
// content-visibility op de secties.
export const basisCss = `
.im-blok { margin-top: 22px; padding: 18px; border-radius: 14px; background: linear-gradient(135deg, #f3f6ff, #eef2ff 60%, #f6f3ff); border: 1px solid var(--outline-variant); }
.im-blok > h3 { margin: 0 0 4px; display: flex; align-items: center; gap: 8px; }
.im-blok > h3::before { content: ""; width: 10px; height: 10px; border-radius: 50%; background: conic-gradient(from 0deg, var(--primary), var(--secondary), #7c3aed, var(--primary)); }
.im-blok > p.note { margin: 0 0 12px; }
.im-diepte-kop { margin: 18px 0 4px; font-size: .95rem; display: flex; align-items: center; gap: 8px; }
.im-diepte-kop::before { content: ""; width: 14px; height: 10px; border-radius: 3px; background: var(--surface-lowest); box-shadow: 0 1px 2px rgba(15,42,92,.12), 0 4px 10px rgba(15,42,92,.12); }
.im-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)); gap: 14px; }
.im-state { margin: 0; min-width: 0; padding: 16px; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface-lowest); position: relative; overflow: hidden; isolation: isolate; }
.im-state figcaption { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 28px; margin-bottom: 12px; font-size: .74rem; font-weight: 700; color: var(--primary); text-transform: uppercase; letter-spacing: .05em; }
.im-herspeel { flex: none; width: 28px; height: 28px; padding: 0; border: 1px solid var(--outline-variant); border-radius: 50%; background: var(--surface-lowest); color: var(--primary); font: inherit; font-size: .95rem; line-height: 1; cursor: pointer; position: relative; }
.im-herspeel::after { content: ""; position: absolute; inset: -9px; }
.im-herspeel:hover { background: var(--surface-low); }
.im-herstart *, .im-herstart *::before, .im-herstart *::after { animation: none !important; }
.im-state .note { overflow-wrap: anywhere; }
.im-state .im-podium { min-width: 0; max-width: 100%; min-height: 120px; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 12px; }
.im-state:not(.im-actief) *, .im-state:not(.im-actief) *::before, .im-state:not(.im-actief) *::after { animation-play-state: paused !important; }
.component { content-visibility: auto; contain-intrinsic-size: auto 2300px; }
.component[data-lui] { min-height: var(--lui-h, 2300px); }
.im-lui-plek { color: var(--on-surface-variant); font-size: .85rem; }
.component:not(.in-beeld) .state *, .component:not(.in-beeld) .state *::before, .component:not(.in-beeld) .state *::after { animation-play-state: paused !important; }
[data-im-spot] { --mx: 50%; --my: 50%; }
[data-im-tilt] { transform: perspective(700px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)); transition: transform .25s ease-out; will-change: auto; }
@media (max-width: 480px) {
  .main { padding: 16px 10px 60px !important; }
  .im-blok { padding: 12px 8px; }
  .im-state, .state { padding: 12px; }
}
@media (prefers-reduced-motion: reduce) {
  .im-state *, .im-state *::before, .im-state *::after { animation: none !important; transition: none !important; }
  [data-im-tilt] { transform: none !important; }
}
`;

export const basisJs = `
(() => {
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // 1. Animaties alleen in beeld.
  const io = new IntersectionObserver((items) => {
    for (const it of items) it.target.classList.toggle("im-actief", it.isIntersecting);
  }, { threshold: 0.2 });
  const figuren = (wortel) => wortel.querySelectorAll(".im-state").forEach((el) => {
    io.observe(el);
    // Elke variant krijgt een knop die zijn animaties opnieuw afspeelt (ook de optellende getallen).
    const kop = el.querySelector("figcaption");
    if (!kop || rustig) return;
    const knop = document.createElement("button");
    knop.type = "button"; knop.className = "im-herspeel"; knop.textContent = "\u21bb";
    knop.setAttribute("aria-label", "Animatie opnieuw afspelen: " + kop.textContent.trim());
    knop.title = "Opnieuw afspelen";
    knop.addEventListener("click", () => {
      el.classList.add("im-herstart"); void el.offsetWidth; el.classList.remove("im-herstart");
      el.querySelectorAll("[data-im-tel]").forEach(tel);
      el.dispatchEvent(new CustomEvent("im-herspeel", { bubbles: true }));
    });
    kop.appendChild(knop);
  });
  figuren(document);
  // 1b. Ook de gewone toestanden (skelet, spinner) bewegen alleen als hun sectie in beeld is.
  const sectieIo = new IntersectionObserver((items) => {
    for (const it of items) it.target.classList.toggle("in-beeld", it.isIntersecting);
  });
  document.querySelectorAll("section.component").forEach((el) => sectieIo.observe(el));
  // 1c. Ankernavigatie. De secties buiten beeld hebben een geschatte hoogte (content-visibility), dus de
  // browser landt bij een sprong naast het doel. Daarom: direct springen en bijsturen tot het doel stilstaat.
  const naarAnker = (id) => {
    const doelEl = id && document.getElementById(id);
    if (!doelEl || !doelEl.matches("section.component, main")) return false;
    let pogingen = 90, stil = 0;
    const stap = () => {
      const top = doelEl.getBoundingClientRect().top;
      if (Math.abs(top) > 2) {
        stil = 0;
        window.scrollTo(0, window.scrollY + top);
      } else {
        stil += 1;
      }
      if (stil < 4 && pogingen-- > 0) requestAnimationFrame(stap);
    };
    stap();
    return true;
  };
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || a.getAttribute("href").length < 2) return;
    const id = decodeURIComponent(a.getAttribute("href").slice(1));
    if (!naarAnker(id)) return;
    e.preventDefault();
    history.pushState(null, "", "#" + id);
    const el = document.getElementById(id);
    if (el && !el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
    if (el) el.focus({ preventScroll: true });
  });
  addEventListener("hashchange", () => naarAnker(decodeURIComponent(location.hash.slice(1))));
  if (location.hash) addEventListener("load", () => naarAnker(decodeURIComponent(location.hash.slice(1))));
  // 2. Eén gedeelde pointerhandler, hoogstens één schrijfbeurt per frame.
  let doel = null, ev = null, gepland = false;
  const schrijf = () => {
    gepland = false;
    if (!doel || !ev) return;
    const r = doel.getBoundingClientRect();
    const x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height;
    doel.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
    doel.style.setProperty("--my", (y * 100).toFixed(1) + "%");
    if (doel.hasAttribute("data-im-tilt") && !rustig) {
      const max = Number(doel.dataset.imTilt || 6);
      doel.style.setProperty("--ry", ((x - .5) * max * 2).toFixed(2) + "deg");
      doel.style.setProperty("--rx", ((.5 - y) * max * 2).toFixed(2) + "deg");
    }
    if (doel.hasAttribute("data-im-magneet") && !rustig) {
      const k = Number(doel.dataset.imMagneet || 6);
      doel.style.translate = ((x - .5) * k).toFixed(1) + "px " + ((y - .5) * k).toFixed(1) + "px";
    }
  };
  document.addEventListener("pointermove", (e) => {
    const el = e.target.closest && e.target.closest("[data-im-spot],[data-im-tilt],[data-im-magneet]");
    if (el !== doel && doel) { doel.style.removeProperty("--rx"); doel.style.removeProperty("--ry"); doel.style.translate = ""; }
    doel = el; ev = e;
    if (el && !gepland) { gepland = true; requestAnimationFrame(schrijf); }
  }, { passive: true });
  // 3. Optellende getallen: data-im-tel="12450.00", eenmalig wanneer in beeld.
  const nl = new Intl.NumberFormat("nl-NL", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  function tel(el) {
    const eind = Number(el.dataset.imTel), pre = el.dataset.imPrefix ?? "€ ", post = el.dataset.imSuffix ?? "";
    const dec = Number(el.dataset.imDecimalen ?? 2);
    const fmt = dec === 2 ? nl : new Intl.NumberFormat("nl-NL", { minimumFractionDigits: dec, maximumFractionDigits: dec });
    if (rustig || document.documentElement.classList.contains("animaties-uit")) { el.textContent = pre + fmt.format(eind) + post; return; }
    const t0 = performance.now(), duur = 900, beurt = (el._imBeurt = (el._imBeurt || 0) + 1);
    const stap = (t) => { if (el._imBeurt !== beurt) return;
      const p = Math.min(1, (t - t0) / duur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + fmt.format(eind * e) + post; if (p < 1) requestAnimationFrame(stap); };
    requestAnimationFrame(stap);
  }
  const telIo = new IntersectionObserver((items) => {
    for (const it of items) {
      if (!it.isIntersecting) continue;
      telIo.unobserve(it.target);
      tel(it.target);
    }
  });
  document.querySelectorAll("[data-im-tel]").forEach((el) => telIo.observe(el));
  // 3b. Luie secties: de inhoud staat in een <template> en ontstaat pas als de sectie in de buurt komt (ongeveer
  // één schermhoogte vooraf). Dan worden de figuren voorbereid en draaien de scripts van de modules van die sectie.
  const maak = (sectie) => {
    const sjabloon = sectie.querySelector(":scope > template[data-lui]");
    if (!sjabloon) return;
    sectie.querySelector(":scope > .im-lui-plek")?.remove();
    sjabloon.replaceWith(sjabloon.content);
    sectie.removeAttribute("data-lui");
    sectie.style.removeProperty("--lui-h");
    figuren(sectie);
    sectie.querySelectorAll("[data-im-tel]").forEach((el) => telIo.observe(el));
    document.querySelectorAll('script[type="text/plain"][data-lui-voor="' + sectie.id + '"]').forEach((oud) => {
      const nieuw = document.createElement("script");
      nieuw.textContent = oud.textContent;
      oud.replaceWith(nieuw);
    });
    sectie.dispatchEvent(new CustomEvent("im-gemaakt", { bubbles: true }));
  };
  const luiIo = new IntersectionObserver((items) => {
    for (const it of items) if (it.isIntersecting) { luiIo.unobserve(it.target); maak(it.target); }
  }, { rootMargin: "100% 0px" });
  document.querySelectorAll("section.component[data-lui]").forEach((el) => luiIo.observe(el));
  // Afdrukken en zoeken in de pagina (Ctrl+F) vragen alle inhoud: maak dan alles.
  const alles = () => document.querySelectorAll("section.component[data-lui]").forEach((el) => { luiIo.unobserve(el); maak(el); });
  addEventListener("beforeprint", alles);
  document.addEventListener("keydown", (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "f") alles(); });
  // 4. Rimpel bij klikken: data-im-rimpel.
  document.addEventListener("pointerdown", (e) => {
    const el = e.target.closest && e.target.closest("[data-im-rimpel]");
    if (!el || rustig) return;
    const r = el.getBoundingClientRect(), s = document.createElement("span");
    s.className = "im-rimpel"; s.style.left = (e.clientX - r.left) + "px"; s.style.top = (e.clientY - r.top) + "px";
    el.appendChild(s); s.addEventListener("animationend", () => s.remove(), { once: true });
  });
  // 5. Wisselknop: data-im-wissel schakelt aria-pressed / aria-checked / .im-aan.
  document.addEventListener("click", (e) => {
    const el = e.target.closest && e.target.closest("[data-im-wissel]");
    if (!el) return;
    const attr = el.getAttribute("role") === "switch" ? "aria-checked" : el.hasAttribute("aria-pressed") ? "aria-pressed" : null;
    if (attr) el.setAttribute(attr, String(el.getAttribute(attr) !== "true"));
    el.classList.toggle("im-aan");
  });
})();
`;

export const rimpelCss = `.im-rimpel { position: absolute; width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; background: currentColor; opacity: .35; pointer-events: none; animation: im-rimpel .6s ease-out forwards; }
@keyframes im-rimpel { to { transform: scale(40); opacity: 0; } }`;

const esc = (w) => String(w ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
/**
 * Lichte opmaak in een noot: tekst tussen backticks wordt <code> (met escaping van < en >) en tekst
 * tussen sterretjes wordt nadruk. De rest van de noot is vertrouwde HTML van de auteur.
 */
export const noottekst = (noot) =>
  String(noot)
    .replace(/`([^`]+)`/g, (_, code) => `<code>${code.replaceAll("<", "&lt;").replaceAll(">", "&gt;")}</code>`)
    .replace(/(^|[\s(>])\*([^*<>\n]{1,80})\*(?=[\s.,;:)<]|$)/g, "$1<em>$2</em>");

/** Toestand van een kandidaat-component (zelfde opmaak als `staat` in de generator). */
export const staat = (titel, html, noot = "") =>
  `<figure class="state"><figcaption>${esc(titel)}</figcaption>${html}${noot ? `<p class="note">${noottekst(noot)}</p>` : ""}</figure>`;

/** Eén immersieve variant. Het podium draagt `data-immersief` (THEMA-IMMERSIEF-1, docs/THEMA-IMMERSIEF-FO.md §3.1). */
/**
 * Draaiende verlooprand (knop, invoerveld): een donkere basis in de blauwe familie met één lichte glansband van
 * ongeveer 110 graden (iets meer dan een kwart van de cirkel), zoals gangbare "shine border"-ontwerpen dat doen. De lichte stops zijn
 * een menging met wit, zodat de band in elk thema lichter is dan de basis; het wit staat in een var()-terugval, zodat
 * de themavertaler het niet als vlakkleur omzet. Gebruik: `background: … padding-box, ${"$"}{glansrand("--mijn-hoek")} border-box`.
 */
export const glansrand = (hoek) =>
  `conic-gradient(from var(${hoek}), #00288e 0deg, #1e40af 95deg, #316bf3 135deg, color-mix(in srgb, #316bf3 45%, var(--im-wit, #fff)) 170deg, color-mix(in srgb, #7c3aed 30%, var(--im-wit, #fff)) 200deg, #316bf3 245deg, #1e40af 290deg, #00288e 360deg)`;

/**
 * Een variant met diepte (immersief/diepte/<id>.mjs): zelfde vorm als `variant`, maar gemarkeerd zodat de catalogus
 * hem onder het kopje "Met diepte" toont. Per component hoogstens twee.
 */
export const diepte = (titel, html, noot = "") =>
  `<figure class="im-state im-diepte"><figcaption>${titel}</figcaption><div class="im-podium" data-immersief>${html}</div>${noot ? `<p class="note">${noottekst(noot)}</p>` : ""}</figure>`;

export const variant = (titel, html, noot = "") =>
  `<figure class="im-state"><figcaption>${titel}</figcaption><div class="im-podium" data-immersief>${html}</div>${noot ? `<p class="note">${noottekst(noot)}</p>` : ""}</figure>`;
