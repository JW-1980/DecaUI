// Aanvullende immersieve varianten van Hulpknop (Uitleg-knop). Klassen: .im-x-hulpknop-
import { variant } from "../runtime.mjs";

const p = "im-x-hulpknop-";
const zacht = "cubic-bezier(.2,.8,.2,1)";

export const css = `
.${p}vraag { display: inline-grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; border: 1.5px solid currentColor; font-size: .78rem; font-weight: 700; line-height: 1; transition: transform .55s ${zacht}; }
.${p}draai:hover .${p}vraag, .${p}draai:focus-visible .${p}vraag { transform: rotate(-14deg) scale(1.08); }
.${p}draai .${p}tekst { position: relative; }
.${p}draai .${p}tekst::after { content: ""; position: absolute; left: 0; right: 0; bottom: -3px; height: 2px; border-radius: 1px; background: currentColor; transform: scaleX(0); transform-origin: left; transition: transform .5s ${zacht}; }
.${p}draai:hover .${p}tekst::after, .${p}draai:focus-visible .${p}tekst::after { transform: scaleX(1); }
/* 2. Tooltip */
.${p}vak { position: relative; display: inline-grid; justify-items: center; gap: 8px; }
.${p}compact { width: 44px; padding: 0; }
.${p}tip { padding: 6px 10px; border-radius: 6px; background: var(--on-surface); color: #fff; font-size: .78rem; white-space: normal; max-width: 220px; text-align: center; opacity: 0; transform: translateY(-4px); transition: opacity .35s ease, transform .45s ${zacht}; pointer-events: none; }
.${p}vak:hover .${p}tip, .${p}vak:focus-within .${p}tip { opacity: 1; transform: none; }
/* 3. Paginakop met paneel */
.${p}kop { width: 100%; max-width: 420px; min-width: 0; text-align: left; }
.${p}kopregel { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; }
.${p}kopregel h3 { margin: 0; font-size: 1.15rem; }
.${p}paneel { margin-top: 10px; padding: 14px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); box-shadow: 0 18px 40px rgba(12,25,56,.10); font-size: .86rem; overflow-wrap: anywhere; transform-origin: top right; transform: scale(.96) translateY(-6px); opacity: 0; visibility: hidden; transition: transform .5s ${zacht}, opacity .35s ease, visibility 0s linear .5s; }
.${p}kop.${p}open .${p}paneel { transform: none; opacity: 1; visibility: visible; transition: transform .5s ${zacht}, opacity .35s ease, visibility 0s; }
.${p}paneel p { margin: 0; }
.${p}pijltje { display: inline-block; transition: transform .45s ${zacht}; }
.${p}kop.${p}open .${p}pijltje { transform: rotate(180deg); }
/* 4. Indrukken */
.${p}druk { position: relative; overflow: hidden; transition: transform .25s ${zacht}, outline-offset .35s ${zacht}; outline-offset: 6px; }
.${p}druk:active { transform: scale(.96); }
.${p}druk:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
/* 5. Morph */
.${p}morph { position: relative; }
.${p}morph .${p}m1, .${p}morph .${p}m2 { position: absolute; inset: 0; display: grid; place-items: center; font-size: 1.05rem; font-weight: 700; transition: transform .5s ${zacht}, opacity .35s ease; }
.${p}morph .${p}m2 { opacity: 0; transform: rotate(-90deg) scale(.6); font-size: 1.3rem; }
.${p}morph[aria-expanded="true"] .${p}m1 { opacity: 0; transform: rotate(90deg) scale(.6); }
.${p}morph[aria-expanded="true"] .${p}m2 { opacity: 1; transform: none; }
.${p}morph[aria-expanded="true"] { background: var(--surface-low); }
.${p}morphvak { display: inline-grid; justify-items: center; gap: 8px; }
.${p}morphvak { max-width: 100%; }
.${p}morphvak .${p}stand { margin: 0; min-height: 3.2em; max-width: 240px; text-align: center; font-size: .8rem; color: var(--on-surface-variant); overflow-wrap: anywhere; transition: opacity .35s ease, visibility 0s; }
.${p}morphvak .${p}stand[hidden] { display: none; }
.${p}morphvak .${p}stand.${p}dicht { opacity: 0; visibility: hidden; transition: opacity .35s ease, visibility 0s linear .35s; }
.${p}vak.${p}weg .${p}tip { opacity: 0; }
`;

export const js = `
(() => {
  const P = "${p}";
  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest("[data-" + P + "paneel]");
    if (k) { const open = k.getAttribute("aria-expanded") !== "true"; k.setAttribute("aria-expanded", String(open)); k.closest("." + P + "kop").classList.toggle(P + "open", open); }
    const m = e.target.closest && e.target.closest("[data-" + P + "morph]");
    if (m) { const open = m.getAttribute("aria-expanded") !== "true"; m.setAttribute("aria-expanded", String(open)); m.closest("." + P + "morphvak").querySelector("." + P + "stand").classList.toggle(P + "dicht", !open); }
  });
  /* Escape sluit het paneel of de uitleg en geeft de focus terug aan de opener; de uitlegwolk verdwijnt ook met Escape. */
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !e.target.closest) return;
    const fig = e.target.closest("." + P + "kop, ." + P + "morphvak, ." + P + "vak");
    if (!fig) return;
    const k = fig.querySelector("[aria-expanded=true]");
    if (k) { k.click(); k.focus({ preventScroll: true }); }
    else if (fig.classList.contains(P + "vak")) { fig.classList.add(P + "weg"); const weg = () => { fig.classList.remove(P + "weg"); fig.removeEventListener("pointerleave", weg); fig.removeEventListener("focusout", weg); }; fig.addEventListener("pointerleave", weg); fig.addEventListener("focusout", weg); }
  });
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll("[data-" + P + "paneel][aria-expanded=true], [data-" + P + "morph][aria-expanded=true]").forEach((k) => k.click());
  });
})();
`;

const vraag = `<span class="${p}vraag" aria-hidden="true">?</span>`;

export const varianten = [
  variant(
    "Vraagteken dat knikt",
    `<button type="button" class="btn btn-secondary ${p}draai" aria-haspopup="dialog" aria-label="Uitleg over Bankmutaties">${vraag}<span class="${p}tekst">Uitleg</span></button>`,
    "De standaardknop; bij aanwijzen of focus knikt het vraagteken licht en trekt zich een lijn onder Uitleg. Klein en zakelijk, geschikt voor elke paginakop."
  ),
  variant(
    "Compact met uitlegwolk",
    `<div class="${p}vak"><button type="button" class="btn btn-secondary ${p}compact" aria-haspopup="dialog" aria-label="Uitleg over Bankmutaties" aria-describedby="${p}t2"><span aria-hidden="true">?</span></button><span class="${p}tip" id="${p}t2" role="tooltip">Uitleg over Bankmutaties</span></div>`,
    "Alleen het pictogram, nog steeds 44 × 44 px; bij aanwijzen of focus schuift een korte uitleg in, gekoppeld met aria-describedby. Voor smalle koppen."
  ),
  variant(
    "In de paginakop met paneel",
    `<div class="${p}kop"><div class="${p}kopregel"><h3>Bankmutaties</h3><button type="button" class="btn btn-secondary" data-${p}paneel aria-expanded="false" aria-controls="${p}p3"><span aria-hidden="true">?</span> Uitleg <span class="${p}pijltje" aria-hidden="true">▾</span></button></div><div class="${p}paneel" id="${p}p3" role="region" aria-label="Uitleg over Bankmutaties"><p>Hier ziet u de mutaties van één bankrekening en koppelt u ze aan een factuur of memoriaal.</p></div></div>`,
    "Klik of Enter laat het paneel vanuit de knop open groeien (schaal en vervaging, geen hoogte-animatie); het pijltje draait mee. Voor de toestanden In de paginakop en Paneel open."
  ),
  variant(
    "Indrukbare knop met rimpel",
    `<button type="button" class="btn btn-secondary ${p}druk" data-im-rimpel aria-haspopup="dialog" aria-label="Uitleg over Bankmutaties"><span aria-hidden="true">?</span> Uitleg</button>`,
    "De knop veert een fractie in bij indrukken en een zachte rimpel loopt uit vanaf de klikplek; de focusring schuift naar binnen. Geeft tastbare bevestiging op een touchscherm."
  ),
  variant(
    "Vraagteken wordt sluitkruis",
    `<div class="${p}morphvak"><button type="button" class="btn btn-secondary ${p}compact ${p}morph" data-${p}morph aria-expanded="false" aria-controls="${p}u5" aria-label="Uitleg over Bankmutaties"><span class="${p}m1" aria-hidden="true">?</span><span class="${p}m2" aria-hidden="true">×</span></button><p class="${p}stand ${p}dicht" id="${p}u5">Hier ziet u de mutaties van één bankrekening en koppelt u ze aan een factuur.</p></div>`,
    "Bij openen draait het vraagteken weg en draait een kruis in op dezelfde plek: dezelfde knop sluit de uitleg weer. De uitleg verschijnt onder de knop op vaste ruimte, dus niets verspringt; Escape sluit hem weer."
  ),
];
