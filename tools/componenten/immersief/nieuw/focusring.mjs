import { variant, staat } from "../runtime.mjs";

// Kandidaat-component Focusring (de ene zichtbare focusstijl). Ontwerp, geen implementatie in packages/ui (CLAUDE.md §2.1).
let teller = 0;
const nieuwId = (voor) => `${voor}-${++teller}`;

const knop = (tekst, o = {}) =>
  `<button type="button" class="btn ${o.soort || "btn-secondary"} nw-fr-r${o.toon ? " nw-fr-toon" : ""}${o.klasse ? " " + o.klasse : ""}" data-nw-fr-item${o.start ? " data-nw-fr-start" : ""}>${tekst}</button>`;
const volgende = `<button type="button" class="btn btn-text nw-fr-volgende" data-nw-fr-volgende>Volgende focus</button>`;
const status = (tekst) => `<p class="nw-fr-status" data-nw-fr-status role="status">${tekst}</p>`;

const kaartLink = (titel, tekst, bedrag, o = {}) =>
  `<a class="nw-fr-kaartlink nw-fr-r${o.toon ? " nw-fr-toon" : ""}${o.klasse ? " " + o.klasse : ""}" href="#" data-nw-fr-demo data-nw-fr-item${o.start ? " data-nw-fr-start" : ""}><span class="nw-fr-kaart-kop">${titel}</span><span class="nw-fr-kaart-tekst">${tekst}</span><span class="nw-fr-kaart-bedrag">${bedrag}</span></a>`;

export const css = `
.states > .state:has(.nw-fr-breed), .im-grid > .im-state:has(.nw-fr-breed) { grid-column: 1 / -1; }
.nw-fr-rij { display: flex; flex-wrap: wrap; align-items: center; gap: 14px; min-width: 0; max-width: 100%; }
.nw-fr-stuk { min-width: 0; }
.nw-fr-stuk > h4 { margin: 0 0 8px; font-size: .8rem; color: var(--on-surface-variant); font-weight: 700; overflow-wrap: anywhere; }
.nw-fr-status { margin: 8px 0 0; min-height: 2.6em; font-size: .82rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.nw-fr-volgende { min-width: 44px; }
.nw-fr-picto { min-width: 44px; padding: 0 10px; }
.nw-fr-klein { margin: 6px 0 0; font-size: .78rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }

/* De ene focusstijl: alleen bij toetsenbordfocus (focus-visible), 2 px, 2 px afstand, in de focuskleur van het thema. */
.nw-fr-r { --nw-fr-k: var(--secondary); outline: 2px solid transparent; outline-offset: 0; transition: outline-offset .15s cubic-bezier(.2,.8,.2,1); }
.nw-fr-r:focus-visible, .nw-fr-r.nw-fr-toon { outline-color: var(--nw-fr-k); outline-offset: 2px; }
.nw-fr-r:focus:not(:focus-visible):not(.nw-fr-toon) { outline-color: transparent; }

/* Veld */
.nw-fr-veld { display: grid; gap: 4px; min-width: 0; max-width: 340px; }
.nw-fr-veld label { font-size: .84rem; font-weight: 600; }
.nw-fr-veld .input { min-width: 0; }
.nw-fr-veld .input[aria-invalid="true"] { border-color: var(--error); }
.nw-fr-fout { display: flex; gap: 6px; align-items: flex-start; margin: 0; font-size: .8rem; color: var(--kritiek-tekst, var(--error)); overflow-wrap: anywhere; }
.nw-fr-fout svg { flex: none; margin-top: 2px; }

/* Link in lopende tekst */
.nw-fr-tekst { margin: 0; max-width: 46ch; line-height: 1.7; overflow-wrap: anywhere; }
.nw-fr-tekst a { border-radius: 3px; -webkit-box-decoration-break: clone; box-decoration-break: clone; }

/* Kaart als één link; de omlijsting heeft ruimte zodat overflow de ring niet afsnijdt */
.nw-fr-ruimte { padding: 6px; overflow: hidden; border: 1px dashed var(--outline-variant); border-radius: 14px; max-width: 100%; }
.nw-fr-kaartlink { display: grid; gap: 4px; min-width: 0; padding: 14px 16px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); color: var(--on-surface); text-decoration: none; overflow-wrap: anywhere; }
.nw-fr-kaartlink:hover { background: var(--surface-low); }
.nw-fr-kaart-kop { font-weight: 700; color: var(--primary); }
.nw-fr-kaart-tekst { font-size: .84rem; color: var(--on-surface-variant); }
.nw-fr-kaart-bedrag { font-size: .95rem; font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }
.nw-fr-tel { width: 320px; max-width: 100%; margin-inline: auto; padding: 8px; border: 1px solid var(--outline-variant); border-radius: 24px; background: var(--surface-container); }
.nw-fr-tel .nw-fr-kaartlink { border-radius: 14px; }

/* Tabelrij: de ring ligt binnen de cel (inset), want een tabel knipt */
.nw-fr-tabel { width: 100%; border-collapse: collapse; font-size: .86rem; background: var(--surface-lowest); }
.nw-fr-tabel th, .nw-fr-tabel td { padding: 4px 8px; border-bottom: 1px solid var(--outline-variant); text-align: left; overflow-wrap: break-word; }
.nw-fr-tabel th { white-space: nowrap; }
.nw-fr-tabel td:first-child { white-space: nowrap; }
.nw-fr-tabel td.nw-fr-getal, .nw-fr-tabel th.nw-fr-getal { text-align: right; white-space: nowrap; font-variant-numeric: tabular-nums; }
.nw-fr-tabel tr:has(:focus-visible), .nw-fr-tabel tr:has(.nw-fr-toon) { background: var(--surface-low); }
.nw-fr-tabel a { display: inline-flex; align-items: center; min-height: 44px; border-radius: 3px; }
.nw-fr-tabel a.nw-fr-r:focus-visible, .nw-fr-tabel a.nw-fr-r.nw-fr-toon { outline-offset: -2px; }
.nw-fr-tabelkader { max-width: 100%; overflow-x: auto; border: 1px solid var(--outline-variant); border-radius: 8px; background: linear-gradient(to right, var(--surface-lowest) 30%, transparent) left / 24px 100% no-repeat local, linear-gradient(to left, var(--surface-lowest) 30%, transparent) right / 24px 100% no-repeat local, linear-gradient(to right, rgba(15,42,92,.18), transparent) left / 10px 100% no-repeat scroll, linear-gradient(to left, rgba(15,42,92,.18), transparent) right / 10px 100% no-repeat scroll; }

/* Donker en glas */
.nw-fr-vlak { min-width: 0; padding: 14px; border-radius: 12px; display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
.nw-fr-donker { background: #0f1b2d; color: #e6edf9; --nw-fr-k: #9db8ff; }
.nw-fr-donker .btn { background: #1b2b45; color: #e6edf9; border-color: #7d8aa6; }
.nw-fr-donker a { color: #b7ccff; }
.nw-fr-glas { background: linear-gradient(135deg, #1e3a8a, #316bf3 70%, #7aa2ff); color: #fff; }
.nw-fr-glas .nw-fr-paneel { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; min-width: 0; padding: 12px; border-radius: 12px; background: rgba(255,255,255,.18); border: 1px solid rgba(255,255,255,.45); backdrop-filter: blur(6px); }
.nw-fr-glas .btn { background: rgba(255,255,255,.92); color: #00288e; border-color: #fff; }
.nw-fr-glas .nw-fr-r { --nw-fr-k: #00288e; }
.nw-fr-glas .nw-fr-r:focus-visible, .nw-fr-glas .nw-fr-r.nw-fr-toon { box-shadow: 0 0 0 2px #fff; outline-color: #00288e; }
.nw-fr-glas .nw-fr-r.nw-fr-toon { outline-offset: 2px; }

/* Bevinding: de twee stijlen in de code en het voorstel */
.nw-fr-oud-a { outline: 2px solid var(--secondary); outline-offset: 2px; }
.nw-fr-oud-b { outline: 0; box-shadow: 0 0 0 2px var(--primary); }
.nw-fr-voorstel { outline: 2px solid var(--secondary); outline-offset: 2px; }
.nw-fr-etiket { display: block; margin-top: 6px; font-size: .76rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
@media (forced-colors: active) { .nw-fr-r:focus-visible, .nw-fr-r.nw-fr-toon { outline-color: Highlight; } .nw-fr-donker, .nw-fr-glas { forced-color-adjust: none; } }

/* ========== Varianten ========== */
/* 1. Ring met onderlijn in velden (standaard) */
.im-x-focusring-eerste .nw-fr-veldwrap { position: relative; min-width: 0; }
.im-x-focusring-eerste > a { display: inline-flex; align-items: center; min-height: 44px; border-radius: 3px; }
.im-x-focusring-eerste .nw-fr-veldwrap::after { content: ""; position: absolute; left: 6px; right: 6px; bottom: 0; height: 2px; border-radius: 2px; background: var(--secondary); transform: scaleX(0); transform-origin: left; transition: transform .2s cubic-bezier(.2,.8,.2,1); pointer-events: none; }
.im-x-focusring-eerste .nw-fr-veldwrap:has(.nw-fr-toon)::after, .im-x-focusring-eerste .nw-fr-veldwrap:has(:focus-visible)::after { transform: scaleX(1); }

/* 2. Ring binnen een omhulling die knipt (afstand binnen) */
.im-x-focusring-binnen .nw-fr-lijst { list-style: none; margin: 0; padding: 0; max-width: 360px; overflow: hidden; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
.im-x-focusring-binnen .nw-fr-lijstknop { display: flex; align-items: center; justify-content: space-between; gap: 8px; width: 100%; min-height: 44px; padding: 0 14px; border: 0; border-bottom: 1px solid var(--outline-variant); background: transparent; color: var(--on-surface); font: inherit; text-align: left; cursor: pointer; }
.im-x-focusring-binnen li:last-child .nw-fr-lijstknop { border-bottom: 0; }
.im-x-focusring-binnen .nw-fr-r:focus-visible, .im-x-focusring-binnen .nw-fr-r.nw-fr-toon { outline-offset: -2px; background: var(--surface-low); }

/* 3. Ring groeit uit: een tweede rand schaalt in 180 ms op zijn plek */
.im-x-focusring-groei .nw-fr-r { position: relative; transition: none; }
.im-x-focusring-groei .nw-fr-r:focus-visible, .im-x-focusring-groei .nw-fr-r.nw-fr-toon { outline-color: transparent; outline-offset: 0; }
.im-x-focusring-groei .nw-fr-r::after { content: ""; position: absolute; inset: -5px; border: 2px solid var(--secondary); border-radius: 10px; opacity: 0; transform: scale(.93); transition: opacity .18s, transform .18s cubic-bezier(.2,.8,.2,1); pointer-events: none; }
.im-x-focusring-groei .nw-fr-r:focus-visible::after, .im-x-focusring-groei .nw-fr-r.nw-fr-toon::after { opacity: 1; transform: none; }
.im-x-focusring-groei .nw-fr-kaartlink { position: relative; }

/* 4. Ring met toetsaanduiding */
.im-x-focusring-toets .nw-fr-groepje { display: grid; justify-items: start; gap: 6px; min-width: 0; }
.im-x-focusring-toets .nw-fr-hint { display: inline-flex; align-items: center; gap: 6px; min-height: 26px; padding: 2px 8px; border-radius: 6px; background: #eef2ff; border: 1px solid #9db4ee; color: var(--primary); font-size: .76rem; opacity: 0; transform: translateY(-4px); transition: opacity .18s, transform .2s cubic-bezier(.2,.8,.2,1); }
.im-x-focusring-toets .nw-fr-r:focus-visible + .nw-fr-hint, .im-x-focusring-toets .nw-fr-r.nw-fr-toon + .nw-fr-hint { opacity: 1; transform: none; }
.im-x-focusring-toets .nw-fr-check { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; }
.im-x-focusring-toets .nw-fr-check input { width: 22px; height: 22px; margin: 0; }
.im-x-focusring-toets a.nw-fr-r { display: inline-flex; align-items: center; min-height: 44px; border-radius: 3px; }
.im-x-focusring-toets kbd { padding: 0 6px; border: 1px solid #9db4ee; border-radius: 4px; background: #fff; font: 600 .72rem var(--font); }

/* 5. Eén ring die tussen de knoppen glijdt */
.im-x-focusring-glijd .nw-fr-balk { position: relative; display: flex; flex-wrap: wrap; gap: 6px; padding: 6px; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface-low); max-width: 100%; }
.im-x-focusring-glijd .nw-fr-balk .btn { position: relative; z-index: 1; border-color: transparent; background: transparent; }
.im-x-focusring-glijd .nw-fr-balk.nw-fr-js .nw-fr-r { outline-color: transparent !important; }
.im-x-focusring-glijd .nw-fr-glijder { position: absolute; z-index: 2; left: 0; top: 0; width: 0; height: 0; border: 2px solid var(--secondary); border-radius: 8px; opacity: 0; pointer-events: none; transition: transform .22s cubic-bezier(.2,.8,.2,1), opacity .15s; }

/* 6. Glasvlak met zachte gloed */
.im-x-focusring-glas .nw-fr-vlak { background: linear-gradient(135deg, #dbe6ff, #c7d9ff 60%, #e6dcff); width: 100%; }
.im-x-focusring-glas .nw-fr-paneel { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; min-width: 0; padding: 12px; border-radius: 14px; background: rgba(255,255,255,.55); border: 1px solid rgba(255,255,255,.9); backdrop-filter: blur(6px); }
.im-x-focusring-glas .nw-fr-r { transition: box-shadow .2s, outline-offset .15s; }
.im-x-focusring-glas .nw-fr-r:focus-visible, .im-x-focusring-glas .nw-fr-r.nw-fr-toon { outline-color: #00288e; outline-offset: 2px; box-shadow: 0 0 0 2px #fff, 0 0 0 8px rgba(49,107,243,.22); }

/* 7. Ring wisselt van kleur bij een fout */
.im-x-focusring-fout .nw-fr-veld .input { transition: border-color .2s; }
.im-x-focusring-fout .nw-fr-veld .input[aria-invalid="true"] { --nw-fr-k: var(--error); }
.im-x-focusring-fout .nw-fr-r { transition: outline-color .2s, outline-offset .15s; }
.im-x-focusring-fout .nw-fr-melding { display: flex; gap: 6px; align-items: flex-start; margin: 0; min-height: 2.6em; font-size: .8rem; overflow-wrap: anywhere; color: var(--kritiek-tekst, var(--error)); transition: color .2s; }
.im-x-focusring-fout .nw-fr-melding[data-goed] { color: var(--on-surface-variant); }

/* 8. Kaartlink tilt één stap op binnen de ring */
.im-x-focusring-kaart .nw-fr-kaartlink { transition: transform .2s cubic-bezier(.2,.8,.2,1), box-shadow .2s; }
.im-x-focusring-kaart .nw-fr-kaartlink:focus-visible, .im-x-focusring-kaart .nw-fr-kaartlink.nw-fr-toon { transform: translateY(-2px); box-shadow: 0 6px 14px rgba(15,42,92,.14); }
.im-x-focusring-kaart .nw-fr-pijl { display: inline-block; transition: transform .2s cubic-bezier(.2,.8,.2,1); }
.im-x-focusring-kaart .nw-fr-kaartlink:focus-visible .nw-fr-pijl, .im-x-focusring-kaart .nw-fr-kaartlink.nw-fr-toon .nw-fr-pijl { transform: translateX(3px); }
.im-x-focusring-kaart .nw-fr-ruimte { width: 100%; }
.nw-fr-nb { white-space: nowrap; }

@media (prefers-reduced-motion: reduce) {
  .nw-fr-r, .im-x-focusring-eerste .nw-fr-veldwrap::after, .im-x-focusring-toets .nw-fr-hint, .im-x-focusring-glijd .nw-fr-glijder, .im-x-focusring-groei .nw-fr-r::after, .im-x-focusring-glas .nw-fr-r, .im-x-focusring-fout .nw-fr-r, .im-x-focusring-fout .nw-fr-melding, .im-x-focusring-kaart .nw-fr-kaartlink, .im-x-focusring-kaart .nw-fr-pijl { transition: none; }
}
`;

export const js = `(() => {
  const glijd = (fig) => fig.querySelectorAll("[data-nw-fr-glijder]").forEach((g) => {
    const groep = g.parentElement, item = groep.querySelector(".nw-fr-toon");
    groep.classList.add("nw-fr-js");
    if (!item) { g.style.opacity = "0"; return; }
    g.style.opacity = "1";
    g.style.width = (item.offsetWidth + 8) + "px";
    g.style.height = (item.offsetHeight + 8) + "px";
    g.style.transform = "translate(" + (item.offsetLeft - 4) + "px," + (item.offsetTop - 4) + "px)";
  });
  const naam = (el) => el.dataset.nwFrNaam || el.textContent.trim();
  const zet = (fig, item) => {
    fig.querySelectorAll(".nw-fr-toon").forEach((e) => e.classList.remove("nw-fr-toon"));
    if (item) item.classList.add("nw-fr-toon");
    const s = fig.querySelector("[data-nw-fr-status]");
    if (s && item) s.textContent = "De focus staat op: " + naam(item) + ".";
    glijd(fig);
  };
  document.addEventListener("click", (e) => {
    const demo = e.target.closest && e.target.closest("[data-nw-fr-demo]");
    if (demo) { e.preventDefault(); return; }
    const t = e.target.closest && e.target.closest("[data-nw-fr-volgende]");
    if (!t) return;
    const fig = t.closest("figure");
    const items = fig ? [...fig.querySelectorAll("[data-nw-fr-item]")] : [];
    if (!items.length) return;
    const i = items.findIndex((x) => x.classList.contains("nw-fr-toon"));
    zet(fig, items[(i + 1) % items.length]);
  });
  document.addEventListener("focusin", (e) => {
    const el = e.target;
    const fig = el.closest ? el.closest("figure") : null;
    if (!fig || !el.matches || el.matches("[data-nw-fr-volgende]")) return;
    let echt = false;
    try { echt = el.matches(":focus-visible"); } catch (x) { echt = false; }
    if (echt && el.matches("[data-nw-fr-item]")) { zet(fig, el); return; }
    if (fig.querySelector(".nw-fr-toon")) {
      fig.querySelectorAll(".nw-fr-toon").forEach((x) => x.classList.remove("nw-fr-toon"));
      const s = fig.querySelector("[data-nw-fr-status]");
      if (s) s.textContent = "Er staat geen ring: de focus kwam niet van het toetsenbord. Gebruik Tab.";
      glijd(fig);
    }
  });
  document.addEventListener("im-herspeel", (e) => {
    const fig = e.target.closest ? e.target.closest("figure") : null;
    if (!fig) return;
    const start = fig.querySelector("[data-nw-fr-start]");
    if (start) zet(fig, start);
  }, true);
  const controleer = (inp) => {
    const lengte = inp.value.split(" ").join("").length;
    const goed = lengte >= 18;
    const m = document.getElementById(inp.getAttribute("aria-describedby"));
    if (goed) inp.removeAttribute("aria-invalid"); else inp.setAttribute("aria-invalid", "true");
    if (m) {
      const tekst = m.querySelector("[data-nw-fr-meldtekst]");
      if (goed) m.setAttribute("data-goed", ""); else m.removeAttribute("data-goed");
      if (tekst) tekst.textContent = goed ? "Het IBAN heeft de juiste lengte." : "Het IBAN is te kort: een Nederlands IBAN heeft 18 tekens.";
    }
  };
  document.addEventListener("focusout", (e) => { if (e.target.matches && e.target.matches("[data-nw-fr-veld]")) controleer(e.target); });
  document.addEventListener("input", (e) => {
    const t = e.target;
    if (t.matches && t.matches("[data-nw-fr-veld]") && t.getAttribute("aria-invalid") === "true") {
      if (t.value.split(" ").join("").length >= 18) controleer(t);
    }
  });
  const start = () => {
    document.querySelectorAll("[data-nw-fr-glijder]").forEach((g) => {
      const fig = g.closest("figure");
      if (!fig || g.dataset.nwFrOb) return;
      g.dataset.nwFrOb = "1";
      if (window.ResizeObserver) new ResizeObserver(() => glijd(fig)).observe(g.parentElement);
      glijd(fig);
    });
  };
  start();
})();`;

// ---------- Toestanden ----------
const ico = `<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 4.5v4.2M8 10.7v.1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const zoekSvg = `<svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M10.5 10.5L14 14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`;
const pictoSvg = `<svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3 8h10M8 3v10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const veld = (pre, o = {}) =>
  `<div class="nw-fr-veld"><label for="${pre}">${o.label || "IBAN van de leverancier"}</label><input id="${pre}" class="input nw-fr-r${o.toon ? " nw-fr-toon" : ""}" data-nw-fr-item value="${o.waarde || ""}"${o.fout ? ` aria-invalid="true" aria-describedby="${pre}-m"` : ""}>${o.fout ? `<p class="nw-fr-fout" id="${pre}-m">${ico}<span>Het IBAN is te kort: een Nederlands IBAN heeft 18 tekens.</span></p>` : ""}</div>`;

const s1 = nieuwId("nw-focusring");
const s2 = nieuwId("nw-focusring");
const s2b = nieuwId("nw-focusring");
const s6 = nieuwId("nw-focusring");

export const sectie = {
  titel: "Focusring",
  doel: "De ene zichtbare focusstijl voor alle bediening: knop, link, veld, kaart als link en tabelrij, op licht, donker en glas (WCAG 2.4.7 en 2.4.11). Nog geen component in packages/ui; nu bouwen 100 van de 1816 bijgehouden .ts- en .tsx-bestanden hun eigen focusstijl met focus-visible:outline of focus-visible:ring (407 keer, eigen telling 25-11), in twee vormen: outline-2 outline-secondary (apps/web/src/app/frame/Statusitems.tsx, LokaleAi.tsx) en ring-2 ring-primary (apps/web/src/app/frame/Bovenbalk.tsx, de paletknop). Twee stijlen naast elkaar is de bevinding. Dit is de enige ringvorm: de witte binnenrand op glas of beeld is een contrastvoorziening, geen tweede stijl, en de variant 'Dubbele focusring' van de sla-over-link moet deze ring volgen. De weergaven hebben al een token, --weergave-focus in packages/ui/src/tokens.css.",
  props: [
    ["achtergrond", "'effen' | 'beeld'", "Effen (standaard): één ring van 2 px in de focuskleur. Beeld: dezelfde ring met een witte binnenrand van 2 px, voor glas of een foto waarvan de kleur niet vaststaat; geen tweede stijl."],
    ["afstand", "'buiten' | 'binnen'", "Standaard buiten (2 px afstand). Binnen (inset) in tabelcellen, schuiflijsten en elke omhulling die knipt."],
    ["kleur", "'automatisch' | 'licht' | 'donker'", "Standaard automatisch: de focuskleur van het thema. Licht voor een donkere achtergrond, donker voor een lichte."],
    ["radius", "'volgt-element' | number", "Standaard de afronding van het element zelf, zodat de ring de vorm volgt."],
    ["toonBijMuis", "boolean (false)", "Altijd false: de ring staat alleen bij toetsenbordfocus (:focus-visible), niet na een muisklik."],
  ],
  staten: [
    staat("Knop met focus", `<div class="nw-fr-rij">${knop("Factuur opslaan", { soort: "btn-primary", toon: true })}${knop("Annuleren")}${knop(pictoSvg + `<span class="sr-only" style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)">Regel toevoegen</span>`, { klasse: "nw-fr-picto" })}</div><p class="nw-fr-klein">Alleen de eerste knop toont de ring hier; de andere twee wachten op focus. Tab er zelf naartoe: de ring verschijnt bij het toetsenbord en niet na een muisklik.</p>`, "Elke bedienbare knop gebruikt dezelfde ring van 2 px met 2 px afstand. Een pictogramknop houdt zijn 44 px en krijgt dezelfde ring."),
    staat("Veld met focus en fout tegelijk", `<div class="nw-fr-rij">${veld(s1, { toon: true, fout: true, waarde: "NL91 ABNA 0417 16" })}</div>`, "De rand blijft rood en de ring houdt de focuskleur: de ring toont waar je bent, de rand en de tekst tonen wat er mis is. De fout staat in tekst en in `aria-describedby`, niet alleen in kleur."),
    staat("Link in lopende tekst", `<p class="nw-fr-tekst">De btw-aangifte van het derde kwartaal staat klaar. Bekijk eerst <a href="#" class="nw-fr-r nw-fr-toon" data-nw-fr-demo data-nw-fr-item>de openstaande controlepunten van deze aangifte</a> en lees daarna <a href="#" class="nw-fr-r" data-nw-fr-demo data-nw-fr-item>de toelichting</a> voordat u indient.</p>`, "De ring volgt de tekstregels (`box-decoration-break: clone`) en breekt mee over twee regels. De link blijft onderstreept: de ring komt erbij, hij vervangt niets."),
    staat("Kaart als één link", `<div class="nw-fr-breed"><div class="nw-fr-rij" style="align-items:flex-start"><div class="nw-fr-ruimte" style="flex:1 1 240px">${kaartLink("Verkoopfactuur 2026-0142", "Jansen Installatie B.V., verzonden op 12 oktober", "€ 1.512,40", { toon: true })}</div><div class="nw-fr-tel"><div class="nw-fr-ruimte" style="border-style:solid;border-color:transparent">${kaartLink("Inkoopfactuur Van Dijk", "Te betalen voor 3 november", "€ 842,00", { toon: true })}</div></div></div></div>`, "Eén tabstop voor de hele kaart en één ring om de kaart. De omlijsting heeft 6 px ruimte, zodat `overflow: hidden` de ring van 2 px met 2 px afstand niet afsnijdt; rechts dezelfde kaart op telefoonbreedte."),
    staat("Tabelrij met focus", `<div class="nw-fr-breed nw-fr-tabelkader"><table class="nw-fr-tabel"><caption class="sr-only" style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)">Openstaande facturen</caption><thead><tr><th scope="col">Factuur</th><th scope="col">Klant</th><th scope="col" class="nw-fr-getal">Bedrag</th></tr></thead><tbody><tr><td><a href="#" class="nw-fr-r" data-nw-fr-demo data-nw-fr-item>2026-0141</a></td><td>Bakkerij De Graaf</td><td class="nw-fr-getal">€ 648,20</td></tr><tr><td><a href="#" class="nw-fr-r nw-fr-toon" data-nw-fr-demo data-nw-fr-item>2026-0142</a></td><td>Jansen Installatie B.V.</td><td class="nw-fr-getal">€ 1.512,40</td></tr><tr><td><a href="#" class="nw-fr-r" data-nw-fr-demo data-nw-fr-item>2026-0143</a></td><td>Studio Verhoeven</td><td class="nw-fr-getal">€ 239,00</td></tr></tbody></table></div>`, "In een tabel knipt de omhulling, dus de ring ligt binnen de link (`outline-offset: -2px`) en de rij krijgt een lichte tint via `:has(:focus-visible)`. Het aanraakdoel blijft 44 px hoog."),
    staat("Op donker en op glas", `<div class="nw-fr-breed"><div class="nw-fr-rij" style="align-items:stretch"><div class="nw-fr-vlak nw-fr-donker" style="flex:1 1 220px">${knop("Boeking bekijken", { toon: true })}<a href="#" class="nw-fr-r" data-nw-fr-demo data-nw-fr-item>Naar het overzicht</a></div><div class="nw-fr-vlak nw-fr-glas" style="flex:1 1 220px"><div class="nw-fr-paneel">${knop("Bijlage openen", { toon: true })}${knop("Sluiten")}</div></div></div></div>`, "Op donker is de ring lichtblauw (#9db8ff op #0f1b2d, ruim boven 3:1). Op glas staat er een witte binnenrand tussen element en ring (blauw #00288e), zodat de ring op elke menging leesbaar blijft."),
    staat("De bevinding: twee stijlen naast elkaar", `<div class="nw-fr-rij" style="align-items:flex-start"><div class="nw-fr-stuk"><h4>Nu: statusitems</h4>${knop("Synchroon", { klasse: "nw-fr-oud-a" })}<span class="nw-fr-etiket">outline-2 outline-secondary</span></div><div class="nw-fr-stuk"><h4>Nu: bovenbalk</h4>${knop(zoekSvg + `<span class="sr-only" style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)">Zoeken of een commando uitvoeren</span>`, { klasse: "nw-fr-picto nw-fr-oud-b" })}<span class="nw-fr-etiket">ring-2 ring-primary</span></div><div class="nw-fr-stuk"><h4>Voorstel</h4>${knop("Eén stijl", { klasse: "nw-fr-voorstel" })}<span class="nw-fr-etiket">outline 2 px, afstand 2 px, focuskleur</span></div></div>`, "Beide stijlen halen WCAG 2.4.7; de samenhang ontbreekt: in één balk wisselt de ring van vorm en kleur. In de bovenbalk ligt de ring direct tegen de paletknop (`ring-2 ring-primary`, zonder afstand); bij de statusitems staat hij 2 px af (`outline-2 outline-secondary`). De drie knoppen tonen hier de ring altijd, ter vergelijking."),
  ],
  verbeterpunten: [
    "Eén stijl vastleggen en overal gebruiken: nu twee vormen (`outline-2 outline-secondary` en `ring-2 ring-primary`) in 100 bestanden; één klasse of token (bijvoorbeeld `--focus-ring-kleur`, `--focus-ring-breedte`, `--focus-ring-afstand`) maakt een wijziging op één plek mogelijk.",
    "De ring hoort bij het ontwerp, niet bij de overflow: een vaste ruimte rond omhulsels die knippen en `inset` in tabellen voorkomt afgesneden focus (WCAG 2.4.11), en de ring volgt de afronding van het element.",
    "Alleen `:focus-visible` en nooit `outline-none` zonder vervanging; contrast minstens 3:1 op licht, donker en glas, getest per weergave (`--weergave-focus` bestaat al in `packages/ui/src/tokens.css`).",
  ],
};

// ---------- Varianten ----------
const v1 = nieuwId("im-x-focusring");
const v7 = nieuwId("im-x-focusring");

export const varianten = [
  variant("Ring met onderlijn in velden", `<div class="im-x-focusring-eerste nw-fr-rij" style="align-items:flex-end;width:100%">${knop("Opslaan", { soort: "btn-primary" })}<div class="nw-fr-veldwrap"><div class="nw-fr-veld"><label for="${v1}">Zoeken op relatie</label><input id="${v1}" class="input nw-fr-r nw-fr-toon" data-nw-fr-start placeholder="Naam of nummer" data-nw-fr-item data-nw-fr-naam="het zoekveld"></div></div><a href="#" class="nw-fr-r" data-nw-fr-demo data-nw-fr-item>Terug naar het overzicht</a>${volgende}</div>${status("De focus staat op: het zoekveld.")}`, "Volgt de familieregel *Focus invoer*: dezelfde ring overal, in een invoerveld met een onderlijn die in 200 ms uitgroeit. Eén ring van 2 px, 2 px afstand; alleen bij toetsenbord."),
  variant("Ring binnen de omhulling", `<div class="im-x-focusring-binnen" style="width:100%"><ul class="nw-fr-lijst" role="list">${["Verkoopfacturen", "Inkoopfacturen", "Bankmutaties", "Btw-aangifte"].map((t, i) => `<li><button type="button" class="nw-fr-lijstknop nw-fr-r${i === 1 ? " nw-fr-toon" : ""}" data-nw-fr-item${i === 1 ? " data-nw-fr-start" : ""}>${t}<span aria-hidden="true">&rsaquo;</span></button></li>`).join("")}</ul><div class="nw-fr-rij" style="margin-top:8px">${volgende}</div>${status("De focus staat op: Inkoopfacturen.")}</div>`, "Dezelfde ene ring, maar met afstand *binnen*: in een lijst die knipt (`overflow: hidden`) ligt hij 2 px binnen het element, zodat niets wordt afgesneden. Geen beweging; geen tweede stijl."),
  variant("Ring groeit uit", `<div class="im-x-focusring-groei nw-fr-rij" style="padding:8px">${knop("Verzenden voor akkoord", { soort: "btn-primary", toon: true, start: true })}${knop("Concept bewaren")}${knop("Weggooien")}${volgende}</div>${status("De focus staat op: Verzenden voor akkoord.")}`, "De rand schaalt in 180 ms van 93 naar 100 procent en wordt zichtbaar; daarna staat hij stil. Alleen `transform` en `opacity`. Zonder beweging blijft een transparante outline voor hoog contrast."),
  variant("Ring met toetsaanduiding", `<div class="im-x-focusring-toets nw-fr-rij" style="align-items:flex-start;width:100%">${[["a", "Boeking openen", "Enter", true], ["knop", "Regel verwijderen", "Enter</kbd> of <kbd>Spatie", false], ["vak", "Regel selecteren", "Spatie", false]].map(([soort, t, k, st]) => { const id = nieuwId("im-x-focusring-hint"); const kl = `nw-fr-r${st ? " nw-fr-toon" : ""}`; const rest = `aria-describedby="${id}" data-nw-fr-item${st ? " data-nw-fr-start" : ""}`; const el = soort === "a" ? `<a href="#" class="${kl}" ${rest} data-nw-fr-demo>${t}</a>` : soort === "knop" ? `<button type="button" class="btn btn-secondary ${kl}" ${rest}>${t}</button>` : `<label class="nw-fr-check"><input type="checkbox" class="${kl}" ${rest} data-nw-fr-naam="${t}">${t}</label>`; return `<div class="nw-fr-groepje">${el}<span class="nw-fr-hint" id="${id}">${soort === "a" ? "Een link activeer je met" : "Activeer met"} <kbd>${k}</kbd></span></div>`; }).join("")}${volgende}</div>${status("De focus staat op: Boeking openen.")}`, "Naast de ring noemt een klein etiket de toetsen die het element echt bedienen: een link reageert op Enter, een knop op Enter en Spatie, een selectievakje op Spatie. Het etiket staat in de beschrijving van het element, dus ook een schermlezer hoort het."),
  variant("Eén ring glijdt mee", `<div class="im-x-focusring-glijd" style="width:100%"><div class="nw-fr-balk">${["Overzicht", "Verkoop", "Inkoop", "Bank"].map((t, i) => `<button type="button" class="btn nw-fr-r${i === 1 ? " nw-fr-toon" : ""}" data-nw-fr-item${i === 1 ? " data-nw-fr-start" : ""}>${t}</button>`).join("")}<span class="nw-fr-glijder" data-nw-fr-glijder aria-hidden="true"></span></div><div class="nw-fr-rij" style="margin-top:6px">${volgende}</div>${status("De focus staat op: Verkoop.")}</div>`, "Volgt de familieregel *Actieve plek*: één ring glijdt in 220 ms naar het nieuwe item. Zonder script blijft de gewone ring op het item staan."),
  variant("Glasvlak met zachte gloed", `<div class="im-x-focusring-glas" style="width:100%"><div class="nw-fr-vlak"><div class="nw-fr-paneel">${knop("Bijlage openen", { soort: "btn-primary", toon: true, start: true })}${knop("Delen met de accountant")}${knop("Sluiten")}</div></div><div class="nw-fr-rij" style="margin-top:6px">${volgende}</div>${status("De focus staat op: Bijlage openen.")}</div>`, "Alleen op een glasvlak: de dubbele ring krijgt een zachte lichtblauwe gloed van 6 px. Het is een sfeerlaag; de ring zelf blijft de bron van leesbaarheid."),
  variant("Ring wisselt van kleur bij een fout", `<div class="im-x-focusring-fout nw-fr-rij" style="width:100%"><div class="nw-fr-veld"><label for="${v7}">IBAN van de leverancier</label><input id="${v7}" class="input nw-fr-r nw-fr-toon" value="NL91 ABNA 0417 16" aria-invalid="true" aria-describedby="${v7}-m" data-nw-fr-veld data-nw-fr-start data-nw-fr-item><p class="nw-fr-melding" id="${v7}-m">${ico}<span data-nw-fr-meldtekst>Het IBAN is te kort: een Nederlands IBAN heeft 18 tekens.</span></p></div></div>`, "Volgt de familieregel *Fout en herstel*: de fout verschijnt na het verlaten van het veld; de ring en de rand vloeien in 200 ms van blauw naar rood en bij herstel terug. Typ een langer IBAN en ga uit het veld."),
  variant("Kaartlink tilt één stap op", `<div class="im-x-focusring-kaart" style="width:100%"><div class="nw-fr-tel"><div class="nw-fr-ruimte">${kaartLink("Verkoopfactuur <span class=\"nw-fr-nb\">2026-0142</span>", `Jansen Installatie B.V.&nbsp;<span class="nw-fr-pijl" aria-hidden="true">&rarr;</span>`, "€ 1.512,40", { toon: true, start: true })}</div><div class="nw-fr-ruimte" style="margin-top:8px">${kaartLink("Inkoopfactuur Van Dijk", `Te betalen voor 3 november&nbsp;<span class="nw-fr-pijl" aria-hidden="true">&rarr;</span>`, "€ 842,00")}</div></div><div class="nw-fr-rij" style="margin-top:6px">${volgende}</div>${status("De focus staat op: Verkoopfactuur 2026-0142.")}</div>`, "Volgt de familieregel *Optillen en diepte*: alleen de klikbare kaart met focus tilt 2 px op, met de ring eromheen en de pijl 3 px op weg. Getoond op telefoonbreedte."),
];
