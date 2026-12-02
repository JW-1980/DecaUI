// Twee varianten met diepte voor TipPromptKaart (ontwerpverkenning, geen implementatie in packages/ui).
// 1 Tip met verzonken uitleg: kaart op niveau 1 die bij aanwijzen of focus naar niveau 2 optilt; de uitleg ligt in een verzonken goot.
// 2 Stapel tips: de bovenste tip ligt op niveau 3 boven twee vellen; sluiten schuift hem weg en de volgende komt naar voren.
import { diepte } from "../runtime.mjs";

const D = "im-d-tipprompt-";

export const css = `
.${D}pod { width: 100%; max-width: 340px; min-width: 0; padding: 8px 6px 26px; box-sizing: border-box; }

/* ---- Variant 1: opgetilde tip met verzonken uitleg ---- */
.${D}kaart { position: relative; isolation: isolate; box-sizing: border-box; width: 100%; min-width: 0; text-align: left; overflow-wrap: break-word; box-shadow: 0 1px 2px rgba(15,42,92,.10), 0 1px 3px rgba(15,42,92,.08); transition: transform .3s cubic-bezier(.2,.8,.2,1); }
.${D}kaart::after { content: ""; position: absolute; inset: -1px; z-index: -1; border-radius: 8px; pointer-events: none; opacity: 0; box-shadow: 0 2px 4px rgba(15,42,92,.10), 0 4px 12px rgba(15,42,92,.14); transition: opacity .3s cubic-bezier(.2,.8,.2,1); }
.${D}kaart:hover, .${D}kaart:focus-within { transform: translateY(-2px); }
.${D}kaart:hover::after, .${D}kaart:focus-within::after { opacity: 1; }
.${D}kaart .btn { min-height: 44px; }
.${D}kaart .muted { margin: 0 0 8px; font-size: .84rem; }
.${D}kaart details summary { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 44px; cursor: pointer; font-size: .84rem; font-weight: 600; color: var(--primary); }
.${D}kaart details summary::after { content: ""; flex: none; width: 7px; height: 7px; margin: 0 6px 3px 0; border-right: 2px solid currentColor; border-bottom: 2px solid currentColor; transform: rotate(45deg); transition: transform .25s cubic-bezier(.2,.8,.2,1); }
.${D}kaart details[open] > summary::after { transform: rotate(225deg); margin-bottom: -3px; }
.${D}kaart details summary::-webkit-details-marker { display: none; }
.${D}kaart details summary:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; border-radius: 4px; }
.${D}goot { margin: 0 0 6px; padding: 10px 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); box-shadow: inset 0 2px 4px rgba(15,42,92,.10); font-size: .82rem; line-height: 1.45; color: var(--on-surface-variant); }
.${D}goot p { margin: 0; }

/* ---- Variant 2: stapel tips ---- */
.${D}stapel { position: relative; display: grid; width: 100%; min-width: 0; isolation: isolate; }
.${D}stapel > .${D}vel { grid-area: 1 / 1; }
.${D}vel { position: relative; box-sizing: border-box; min-width: 0; text-align: left; overflow-wrap: break-word; transform-origin: 50% 100%; transition: transform .5s cubic-bezier(.2,.8,.2,1), opacity .4s ease, visibility 0s linear 0s; }
.${D}vel > * { transition: opacity .35s ease; }
.${D}vel .btn { min-height: 44px; }
.${D}vel h4 { margin: 2px 0 4px; font-size: .95rem; }
.${D}vel .muted { margin: 0 0 8px; font-size: .84rem; }
.${D}vel[data-pos="0"] { z-index: 3; box-shadow: 0 4px 8px rgba(15,42,92,.10), 0 12px 28px rgba(15,42,92,.14); }
.${D}vel[data-pos="1"] { z-index: 2; transform: translateY(9px) scale(.96); box-shadow: 0 2px 4px rgba(15,42,92,.08), 0 4px 12px rgba(15,42,92,.10); }
.${D}vel[data-pos="2"] { z-index: 1; transform: translateY(18px) scale(.92); box-shadow: 0 1px 2px rgba(15,42,92,.08), 0 1px 3px rgba(15,42,92,.06); }
.${D}vel[data-pos="1"] > *, .${D}vel[data-pos="2"] > * { opacity: 0; }
.${D}vel[data-pos="weg"] { z-index: 4; opacity: 0; visibility: hidden; transform: translateY(-24px) scale(.97); transition: transform .5s cubic-bezier(.2,.8,.2,1), opacity .4s ease, visibility 0s linear .5s; pointer-events: none; }
.${D}vel[data-pos="weg"] > * { opacity: 0; transition-duration: .12s; }
.${D}telling { margin: 6px 0 0; font-size: .74rem; font-weight: 700; color: var(--on-surface-variant); }
.${D}sluit { display: inline-grid; place-items: center; position: absolute; top: 2px; right: 2px; width: 44px; height: 44px; padding: 0; border: 0; border-radius: 8px; background: transparent; color: var(--on-surface-variant); font-size: 1.15rem; cursor: pointer; }
.${D}sluit:hover { background: var(--surface-low); color: var(--on-surface); }
.${D}sluit:focus-visible, .${D}terug:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${D}vel { padding-right: 54px; }
.${D}leeg { grid-area: 1 / 1; align-self: center; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 6px; padding: 14px; border: 1px dashed var(--outline-variant); border-radius: 8px; background: var(--surface-low); box-shadow: inset 0 2px 4px rgba(15,42,92,.08); font-size: .84rem; color: var(--on-surface-variant); visibility: hidden; opacity: 0; transition: opacity .4s ease .2s, visibility 0s linear .6s; }
.${D}leeg[data-zichtbaar] { visibility: visible; opacity: 1; transition-delay: .2s, 0s; }
.${D}terug { min-height: 44px; }
/* Donker thema: schaduw is nauwelijks zichtbaar, dus rand en tonale hoogte dragen de lagen. */
:root[data-theme="dark"] .${D}kaart, :root[data-theme="dark"] .${D}vel { border-color: var(--outline); }
:root[data-theme="dark"] .${D}kaart { background: var(--surface-low); }
:root[data-theme="dark"] .${D}kaart:hover, :root[data-theme="dark"] .${D}kaart:focus-within { border-color: var(--secondary); background: var(--surface-container); }
:root[data-theme="dark"] .${D}goot { background: var(--surface-lowest); border-color: var(--outline-variant); box-shadow: inset 0 3px 6px rgba(0,0,0,.45); }
:root[data-theme="dark"] .${D}vel[data-pos="0"] { background: var(--surface-container); }
:root[data-theme="dark"] .${D}vel[data-pos="1"] { background: var(--surface-low); }
:root[data-theme="dark"] .${D}vel[data-pos="2"] { background: var(--surface-lowest); }
:root[data-theme="dark"] .${D}leeg { background: var(--surface-lowest); border-color: var(--outline); }
@media (prefers-reduced-motion: reduce) { .${D}kaart, .${D}kaart::after, .${D}kaart details summary::after, .${D}vel, .${D}vel > *, .${D}leeg { transition: none; } }
`;

export const js = `(() => {
  const D = "${D}";
  const zet = (st) => {
    const vellen = Array.from(st.querySelectorAll("." + D + "vel"));
    const open = vellen.filter((v) => v.dataset.weg !== "1");
    vellen.forEach((v) => {
      const i = open.indexOf(v);
      if (i < 0) { v.dataset.pos = "weg"; v.inert = true; v.setAttribute("aria-hidden", "true"); return; }
      v.dataset.pos = String(Math.min(i, 2));
      v.inert = i > 0;
      if (i > 0) v.setAttribute("aria-hidden", "true"); else v.removeAttribute("aria-hidden");
    });
    vellen.forEach((v, n) => { const t = v.querySelector("[data-tel]"); if (t) t.textContent = "Tip " + (n + 1) + " van " + vellen.length; });
    const leeg = st.querySelector("." + D + "leeg");
    if (leeg) { if (open.length) leeg.removeAttribute("data-zichtbaar"); else leeg.setAttribute("data-zichtbaar", ""); }
    return open;
  };
  document.addEventListener("click", (e) => {
    const s = e.target.closest && e.target.closest("[data-dtp-sluit]");
    const r = e.target.closest && e.target.closest("[data-dtp-terug]");
    const el = s || r;
    if (!el) return;
    const st = el.closest("." + D + "stapel");
    if (!st) return;
    if (s) {
      s.closest("." + D + "vel").dataset.weg = "1";
      const open = zet(st);
      const focus = open.length ? open[0].querySelector("[data-dtp-sluit]") : st.querySelector("[data-dtp-terug]");
      if (focus) setTimeout(() => focus.focus({ preventScroll: true }), 60);
    } else {
      st.querySelectorAll("." + D + "vel").forEach((v) => { delete v.dataset.weg; });
      const open = zet(st);
      setTimeout(() => open[0].querySelector("[data-dtp-sluit]").focus({ preventScroll: true }), 60);
    }
  });
  document.addEventListener("im-herspeel", (e) => {
    const st = e.target && e.target.querySelector ? e.target.querySelector("." + D + "stapel") : null;
    if (!st) return;
    st.querySelectorAll("." + D + "vel").forEach((v) => { delete v.dataset.weg; });
    zet(st);
    setTimeout(() => { const v = st.querySelector("." + D + "vel"); if (v) { v.dataset.weg = "1"; zet(st); } }, 700);
  });
  document.querySelectorAll("." + D + "stapel").forEach(zet);
})();`;

const v1 = `<div class="${D}pod"><aside class="tip ${D}kaart" aria-label="Partneraanbod"><p class="kicker">Partneraanbod</p><h4>Boekhoudsoftware voor uw branche</h4><p class="muted">Een aanbieding van een partner.</p><details open><summary>Waarom zie ik dit?</summary><div class="${D}goot"><p>Deze tip past bij uw branche en regio. Er worden geen bedrijfsgegevens gedeeld.</p></div></details><button type="button" class="btn btn-secondary">Bekijken</button></aside></div>`;

const vel = (kicker, titel, tekst, extra = "") => `<article class="tip ${D}vel" aria-label="${kicker}: ${titel}"><p class="kicker">${kicker}</p><h4>${titel}</h4><p class="muted">${tekst}</p><button type="button" class="btn btn-secondary">Bekijken</button><p class="${D}telling" data-tel></p><button type="button" class="${D}sluit" data-dtp-sluit aria-label="Tip sluiten: ${titel}"><span aria-hidden="true">×</span></button></article>`;

const v2 = `<div class="${D}pod"><div class="${D}stapel" role="group" aria-label="Tips">${vel("Partneraanbod", "Boekhoudsoftware voor uw branche", "Een aanbieding van een partner.")}${vel("Tip", "Bankafschriften automatisch inlezen", "Importeer een CAMT-bestand in plaats van over te typen.")}${vel("Tip", "Een back-up bewaren", "Maak na elke afsluiting een volledige export.")}<div class="${D}leeg" role="status"><span>Alle tips zijn gesloten.</span><button type="button" class="btn btn-text ${D}terug" data-dtp-terug>Tips terugzetten</button></div></div></div>`;

export const varianten = [
  diepte("Tip met verzonken uitleg", v1, "De tip ligt op niveau 1 en tilt bij aanwijzen of focus op naar niveau 2; de schaduw staat vooraf op een laag die alleen in helderheid verandert. De uitleg Waarom zie ik dit? ligt in een verzonken goot met een fijne binnenschaduw, zodat de uitleg zichtbaar onder de tip hoort. Gebruik dit voor een onopvallende tip met een uitklapbare uitleg."),
  diepte("Stapel tips", v2, "De bovenste tip ligt op niveau 3 boven twee vellen die iets kleiner en lager eronder liggen. Sluiten schuift de tip weg en de volgende komt naar voren; de telling Tip 1 van 3 en de tekst dragen de volgorde, niet alleen de lagen. Tips terugzetten brengt de stapel terug. Gebruik dit waar meerdere tips wachten zonder ruimte in te nemen."),
];
