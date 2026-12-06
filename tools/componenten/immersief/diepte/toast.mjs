// Twee varianten met diepte voor Toast (kandidaat-component, ontwerpverkenning, geen implementatie in packages/ui).
// 1 Hoogte naar urgentie: info ligt op niveau 1, succes op 2, kritiek op 3; bij aanwijzen of focus tilt de toast op.
// 2 Oppakken en wegvegen: een toast op niveau 2 in een verzonken meldingenband; bij slepen wordt hij opgepakt.
import { diepte } from "../runtime.mjs";

const D = "im-d-toast-";
const ICOON = { succes: "✓", info: "i", aandacht: "!" };
const NIV = { info: 1, succes: 2, aandacht: 3 };
const LABEL = { info: "Info", succes: "Gelukt", aandacht: "Aandacht" };

const kaart = (toon, titel, tekst) =>
  `<div class="${D}k ${D}${toon} ${D}n${NIV[toon]}" data-dto-k><span class="${D}ico" aria-hidden="true">${ICOON[toon]}</span><div class="${D}tekst"><strong>${titel}</strong><p>${tekst}</p><span class="${D}niv">${LABEL[toon]}</span></div><button type="button" class="${D}sluit" data-dto-sluit aria-label="Melding sluiten: ${titel}">×</button></div>`;

export const css = `
.${D}scene { width: 100%; min-width: 0; padding: 10px 6px 14px; }
.${D}kader { box-sizing: border-box; width: 100%; max-width: 340px; margin: 0 auto; min-width: 0; padding: 12px 12px 18px; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface-low); overflow-x: clip; }
.${D}kop { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 0 0 8px; min-width: 0; }
.${D}kop-t { margin: 0; font-size: .8rem; font-weight: 700; color: var(--on-surface-variant); }
.${D}sluit:focus-visible, .${D}actie:focus-visible, .${D}terug:focus-visible, .${D}k:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }

/* ---- Variant 1: hoogte naar urgentie ---- */
.${D}lijst { display: grid; gap: 12px; padding: 4px 2px 8px; }
.${D}k { position: relative; box-sizing: border-box; min-height: 64px; display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 0 8px; align-items: start; padding: 10px 2px 10px 10px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); text-align: left; transition: transform .22s cubic-bezier(.2,.8,.2,1); }
.${D}n1 { box-shadow: 0 1px 2px rgba(15,42,92,.10), 0 1px 3px rgba(15,42,92,.08); }
.${D}n2 { box-shadow: 0 2px 4px rgba(15,42,92,.10), 0 4px 12px rgba(15,42,92,.12); }
.${D}n3 { box-shadow: 0 4px 8px rgba(15,42,92,.10), 0 12px 28px rgba(15,42,92,.16); }
.${D}k::after { content: ""; position: absolute; inset: -1px; border-radius: inherit; box-shadow: 0 4px 8px rgba(15,42,92,.10), 0 12px 28px rgba(15,42,92,.16); opacity: 0; transition: opacity .22s ease; pointer-events: none; }
.${D}n3::after { box-shadow: 0 8px 16px rgba(15,42,92,.12), 0 24px 56px rgba(15,42,92,.16); }
.${D}k:hover, .${D}k:focus-within { transform: translateY(-2px); }
.${D}k:hover::after, .${D}k:focus-within::after { opacity: 1; }
.${D}k:active { transform: translateY(0); }
.${D}k:active::after { opacity: 0; }
.${D}k[hidden] { display: none; }
.${D}ico { display: grid; place-items: center; width: 24px; height: 24px; margin-top: 1px; border: 1px solid; border-radius: 50%; font-size: .72rem; font-weight: 700; }
.${D}succes .${D}ico { color: var(--succes-tekst); background: var(--succes-vlak); border-color: var(--succes-rand); }
.${D}info .${D}ico { color: var(--info-tekst); background: var(--info-vlak); border-color: var(--info-rand); }
.${D}aandacht { border-color: var(--aandacht-rand); }
.${D}aandacht .${D}ico { color: var(--aandacht-tekst); background: var(--aandacht-vlak); border-color: var(--aandacht-rand); }
.${D}tekst { min-width: 0; padding-top: 2px; }
.${D}tekst strong { display: block; font-size: .86rem; overflow-wrap: break-word; hyphens: auto; }
.${D}tekst p { margin: 2px 0 0; color: var(--on-surface-variant); font-size: .79rem; overflow-wrap: break-word; hyphens: auto; }
.${D}niv { display: inline-block; margin-top: 4px; color: var(--on-surface-variant); font-size: .72rem; font-weight: 700; }
.${D}sluit { display: grid; place-items: center; width: 44px; height: 44px; margin: -8px 0 -8px; padding: 0; border: 0; border-radius: 8px; background: transparent; color: var(--on-surface-variant); font: inherit; font-size: 1.25rem; line-height: 1; cursor: pointer; }
.${D}sluit:hover { background: var(--surface-low); color: var(--on-surface); }
.${D}leeg { margin: 0; padding: 14px 4px; color: var(--on-surface-variant); font-size: .84rem; }
.${D}leeg[hidden] { display: none; }
.${D}terug { min-height: 44px; padding: 0 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-size: .84rem; font-weight: 700; cursor: pointer; }
.${D}terug[hidden] { display: none; }
:root[data-theme="dark"] .${D}n2, :root[data-theme="dark"] .${D}n3 { border-color: var(--outline); background: var(--surface-high); }
:root[data-theme="dark"] .${D}n3 { border-color: var(--aandacht-rand); }
:root[data-theme="dark"] .${D}k:hover, :root[data-theme="dark"] .${D}k:focus-within { border-color: var(--outline); background: var(--surface-high); }

/* ---- Variant 2: oppakken en wegvegen ---- */
.${D}goot { position: relative; box-sizing: border-box; min-height: 128px; padding: 14px 10px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface); display: grid; align-items: center; }
.${D}goot::before { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 2px 4px rgba(15,42,92,.10), inset 0 1px 1px rgba(15,42,92,.06); pointer-events: none; }
.${D}v { position: relative; box-sizing: border-box; display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 0 8px; align-items: start; padding: 10px 2px 10px 10px; border: 1px solid var(--aandacht-rand); border-radius: 10px; background: var(--surface-lowest); box-shadow: 0 2px 4px rgba(15,42,92,.10), 0 4px 12px rgba(15,42,92,.12); touch-action: pan-y; cursor: grab; user-select: none; -webkit-user-select: none; transition: transform .38s cubic-bezier(.2,.8,.2,1), opacity .3s ease; text-align: left; }
.${D}v::after { content: ""; position: absolute; inset: -1px; border-radius: inherit; box-shadow: 0 8px 16px rgba(15,42,92,.12), 0 24px 56px rgba(15,42,92,.16); opacity: 0; transition: opacity .2s ease; pointer-events: none; }
.${D}v:hover { transform: translateY(-2px); }
:root[data-theme="dark"] .${D}v.${D}op, :root[data-theme="dark"] .${D}v:hover { border-color: var(--outline); background: var(--surface-high); }
.${D}terugmeld { min-height: 1.2em; margin: 8px 0 0; color: var(--on-surface-variant); font-size: .78rem; }
.${D}v.${D}op { cursor: grabbing; transition: none; }
.${D}v.${D}op::after { opacity: 1; }
.${D}v.${D}weg { transform: translateX(120%); opacity: 0; transition: transform .38s cubic-bezier(.2,.8,.2,1), opacity .3s ease; pointer-events: none; }
.${D}v.${D}weg::after { opacity: 0; }
.${D}v[hidden] { display: none; }
.${D}v .${D}ico { color: var(--aandacht-tekst); background: var(--aandacht-vlak); border-color: var(--aandacht-rand); }
.${D}actie { min-height: 44px; margin: 0 0 -8px -8px; padding: 0 8px; border: 0; border-radius: 8px; background: transparent; color: var(--primary); font: inherit; font-size: .84rem; font-weight: 700; cursor: pointer; }
.${D}actie:hover { background: var(--surface-low); }
.${D}tip { margin: 8px 0 0; color: var(--on-surface-variant); font-size: .76rem; }
.${D}gesloten { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 6px 10px; margin: 0; color: var(--on-surface-variant); font-size: .84rem; text-align: center; }
.${D}gesloten[hidden] { display: none; }
@media (max-width: 380px) { .${D}kader { padding: 10px 8px 14px; } .${D}scene { padding: 8px 0 12px; } }
@media (prefers-reduced-motion: reduce) { .${D}k, .${D}k::after, .${D}v, .${D}v::after { transition: none; } }
`;

export const js = `(() => {
  const S = ".${D}scene";
  const sc = (el) => (el && el.closest ? el.closest(S) : null);

  /* Variant 1 */
  const zichtbaar = (st) => [...st.querySelectorAll("[data-dto-k]")].filter((k) => !k.hidden);
  const tel = (s) => {
    const n = zichtbaar(s.querySelector("[data-dto-lijst]")).length;
    s.querySelector("[data-dto-tel]").textContent = n === 1 ? "1 melding" : n + " meldingen";
    s.querySelector("[data-dto-leeg]").hidden = n > 0;
    s.querySelector("[data-dto-terug]").hidden = n > 0;
  };
  document.addEventListener("click", (e) => {
    const s = sc(e.target);
    if (!s) return;
    const st = s.querySelector("[data-dto-lijst]");
    if (st) {
      if (e.target.closest("[data-dto-sluit]")) {
        const k = e.target.closest("[data-dto-k]");
        const lijst = zichtbaar(st);
        const nu = lijst.indexOf(k);
        k.hidden = true;
        tel(s);
        const rest = zichtbaar(st);
        const doel = rest.length ? rest[Math.min(nu, rest.length - 1)].querySelector("[data-dto-sluit]") : s.querySelector("[data-dto-terug]");
        if (doel) doel.focus({ preventScroll: true });
      } else if (e.target.closest("[data-dto-terug]")) {
        st.querySelectorAll("[data-dto-k]").forEach((k) => { k.hidden = false; });
        tel(s);
        const x = st.querySelector("[data-dto-k] [data-dto-sluit]");
        if (x) x.focus({ preventScroll: true });
      }
    }
    const v = s.querySelector("[data-dto-v]");
    if (v) {
      if (e.target.closest("[data-dto-sluit]")) weg(s);
      else if (e.target.closest("[data-dto-terug]")) terugzet(s, true);
      else if (e.target.closest("[data-dto-actie]")) { const m = s.querySelector("[data-dto-meld]"); if (m) m.textContent = "Voorbeeld: in de app opent dit de bankmutatie."; }
    }
  });

  /* Variant 2 */
  const weg = (s) => {
    const v = s.querySelector("[data-dto-v]");
    const g = s.querySelector("[data-dto-gesloten]");
    v.classList.remove("${D}op");
    v.style.transform = "";
    v.classList.add("${D}weg");
    setTimeout(() => { if (v.classList.contains("${D}weg")) { v.hidden = true; if (g) { g.hidden = false; const b = g.querySelector("[data-dto-terug]"); if (b) b.focus({ preventScroll: true }); } } }, 380);
  };
  const terugzet = (s, focus) => {
    const v = s.querySelector("[data-dto-v]");
    const g = s.querySelector("[data-dto-gesloten]");
    if (!v) return;
    v.classList.remove("${D}weg", "${D}op");
    v.style.transform = "";
    v.hidden = false;
    if (g) g.hidden = true;
    const m = s.querySelector("[data-dto-meld]"); if (m) m.textContent = "";
    if (focus) v.querySelector("[data-dto-sluit]").focus({ preventScroll: true });
  };
  let sleep = null;
  document.addEventListener("pointerdown", (e) => {
    const v = e.target.closest && e.target.closest("[data-dto-v]");
    if (!v || e.target.closest("button") || e.button > 0) return;
    sleep = { v, x: e.clientX, id: e.pointerId, dx: 0 };
    v.setPointerCapture(e.pointerId);
    v.classList.add("${D}op");
  });
  document.addEventListener("pointermove", (e) => {
    if (!sleep || e.pointerId !== sleep.id) return;
    sleep.dx = e.clientX - sleep.x;
    sleep.v.style.transform = "translateX(" + sleep.dx + "px) scale(1.02)";
  });
  const los = (e) => {
    if (!sleep || e.pointerId !== sleep.id) return;
    const { v, dx } = sleep;
    sleep = null;
    const s = sc(v);
    if (Math.abs(dx) > 90 && e.type === "pointerup") {
      v.classList.remove("${D}op");
      v.style.transform = "translateX(" + (dx > 0 ? "120%" : "-120%") + ")";
      v.style.opacity = "0";
      setTimeout(() => { v.hidden = true; v.style.opacity = ""; v.style.transform = ""; const g = s.querySelector("[data-dto-gesloten]"); if (g) g.hidden = false; }, 380);
    } else { v.classList.remove("${D}op"); v.style.transform = ""; }
  };
  document.addEventListener("pointerup", los);
  document.addEventListener("pointercancel", los);

  document.addEventListener("im-herspeel", (e) => {
    const f = e.target;
    if (!f || !f.querySelector) return;
    const s = f.querySelector(S);
    if (!s) return;
    const st = s.querySelector("[data-dto-lijst]");
    if (st) {
      st.querySelectorAll("[data-dto-k]").forEach((k) => { k.hidden = false; });
      tel(s);
    }
    if (s.querySelector("[data-dto-v]")) terugzet(s, false);
  });
})();`;

const v1 = `<div class="${D}scene"><div class="${D}kader">
<div class="${D}kop"><p class="${D}kop-t" data-dto-tel aria-live="polite">3 meldingen</p></div>
<div class="${D}lijst" data-dto-lijst role="region" aria-label="Meldingen">${kaart("info", "12 bankmutaties ingelezen", "Ter beoordeling")}${kaart("succes", "Concept opgeslagen", "Factuur F-2026-0142")}${kaart("aandacht", "Btw-aangifte wacht op u", "Controleer en verstuur zelf")}</div>
<p class="${D}leeg" data-dto-leeg hidden>Geen meldingen meer.</p><button type="button" class="${D}terug" data-dto-terug hidden>Meldingen terughalen</button>
</div></div>`;

const v2 = `<div class="${D}scene"><div class="${D}kader">
<div class="${D}kop"><p class="${D}kop-t">Meldingen</p></div>
<div class="${D}goot"><div class="${D}v" data-dto-v><span class="${D}ico" aria-hidden="true">!</span><div class="${D}tekst"><strong>Mutatie nog niet gekoppeld</strong><p>Een betaling van €&nbsp;1.234,56 past op geen factuur.</p><button type="button" class="${D}actie" data-dto-actie>Koppelen</button></div><button type="button" class="${D}sluit" data-dto-sluit aria-label="Melding sluiten: Mutatie nog niet gekoppeld">×</button></div>
<p class="${D}gesloten" data-dto-gesloten hidden>Melding gesloten.<button type="button" class="${D}terug" data-dto-terug>Terughalen</button></p></div>
<p class="${D}tip">Pak de melding vast en veeg opzij, of kies ×.</p><p class="${D}terugmeld" data-dto-meld aria-live="polite"></p>
</div></div>`;

export const varianten = [
  diepte("Hoogte naar urgentie", v1, "De hoogte volgt het belang: info ligt op niveau 1, een gelukte actie op niveau 2 en een melding die aandacht vraagt op niveau 3 met een bredere schaduw. Bij aanwijzen of focus tilt de toast een niveau op, bij indrukken zakt hij terug. Het niveau staat ook als tekst en pictogram in de melding. Gebruik dit als meldingen van verschillend gewicht samen zichtbaar zijn."),
  diepte("Oppakken en wegvegen", v2, "De toast ligt op niveau 2 in een verzonken meldingenband met een fijne binnenschaduw. Bij slepen wordt hij opgepakt: iets groter en met de hoge schaduw. Veeg je ver genoeg, dan vliegt hij weg; anders zakt hij terug. De knop × en Terughalen werken zonder slepen. Gebruik dit op touchschermen waar wegvegen gewoon is, met × als vast alternatief."),
];
