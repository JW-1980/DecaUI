// VeldUitleg: acht varianten op de maat van VeldUitlegKnop (HULP-3): het i-icoon naast een label en de korte uitleg in
// een niet-modale popover. Uitleg vraagt rust: geen beweging die de aandacht van het veld trekt; alleen een zachte
// opkomst van de popover, een tint bij aanwijzen en de ring bij open. Alle teksten zijn voorbeelden.
// Klassen: .im-x-velduitleg-
import { variant } from "../runtime.mjs";

const X = "im-x-velduitleg-";
const zacht = "cubic-bezier(.2,.8,.2,1)";

export const css = `
.${X}rij { position: relative; width: 100%; max-width: 300px; min-height: 120px; }
.${X}kop { display: flex; align-items: center; gap: 2px; }
.${X}label { font-size: .875rem; font-weight: 600; }
.${X}i { display: inline-grid; place-items: center; width: 44px; height: 44px; margin: -8px 0; padding: 0; border: 0; background: transparent; cursor: pointer; }
.${X}i span { display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; font: 700 .8rem var(--font); color: var(--on-surface-variant); }
.${X}i:focus-visible { outline: 2px solid var(--secondary); outline-offset: -4px; border-radius: 50%; }
.${X}i[aria-expanded="true"] span { color: var(--primary); background: color-mix(in srgb, var(--primary-container) 14%, transparent); }
.${X}veld { margin-top: 4px; width: 100%; }
.${X}pop { position: absolute; z-index: 2; left: 0; top: 40px; width: 100%; padding: 10px 12px; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface-lowest); box-shadow: 0 4px 12px color-mix(in srgb, var(--on-surface) 12%, transparent); font-size: .84rem; }
.${X}pop[hidden] { display: none; }
.${X}pop p { margin: 0 0 6px; }
.${X}pop strong { display: block; margin-bottom: 4px; font-size: .84rem; }
.${X}pop .btn { min-height: 36px; padding: 0 8px; font-size: .8rem; }
/* 1. Rustig met focusrand: geen beweging */
/* 2. Zachte opkomst */
.${X}zacht .${X}pop:not([hidden]) { animation: ${X}op .18s ${zacht}; }
@keyframes ${X}op { from { opacity: 0; transform: translateY(-4px); } }
/* 3. Tint bij aanwijzen */
.${X}tint .${X}i span { transition: background-color .15s ease, color .15s ease; }
.${X}tint .${X}i:hover span { color: var(--primary); background: color-mix(in srgb, var(--primary-container) 14%, transparent); }
/* 4. Pijl schuift bij aanwijzen */
.${X}pijl .btn span { display: inline-block; transition: transform .15s ease; }
.${X}pijl .btn:hover span, .${X}pijl .btn:focus-visible span { transform: translateX(3px); }
/* 5. Popover naar boven */
.${X}boven .${X}rij, .${X}rij.${X}boven { padding-top: 0; min-height: 150px; }
.${X}boven .${X}kop { position: absolute; left: 0; bottom: 0; }
.${X}boven .${X}pop { top: auto; bottom: 40px; }
/* 7. Ring bij open */
.${X}ring .${X}i[aria-expanded="true"] span { box-shadow: 0 0 0 2px var(--secondary); }
/* 8. Telefoonbreedte */
.${X}tel { max-width: 260px; }
.${X}tel .${X}pop { padding: 12px; font-size: .9rem; }
@media (prefers-reduced-motion: reduce) { .${X}zacht .${X}pop:not([hidden]) { animation: none; } .${X}tint .${X}i span, .${X}pijl .btn span { transition: none; } }
`;

export const js = `
(() => {
  const P = "${X}";
  const sluit = (rij) => { const k = rij.querySelector("." + P + "i"); const v = rij.querySelector("." + P + "pop"); if (k) k.setAttribute("aria-expanded", "false"); if (v) v.hidden = true; return k; };
  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest("." + P + "i");
    if (k) {
      const rij = k.closest("." + P + "rij"); const v = rij.querySelector("." + P + "pop");
      const open = k.getAttribute("aria-expanded") !== "true";
      k.setAttribute("aria-expanded", String(open)); v.hidden = !open;
      return;
    }
    document.querySelectorAll("." + P + "rij").forEach((r) => { if (!r.contains(e.target)) sluit(r); });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const rij = e.target.closest && e.target.closest("." + P + "rij");
    if (!rij) return;
    const k = sluit(rij); if (k) k.focus();
  });
})();
`;

const knop = (label, open) => `<button type="button" class="${X}i" aria-label="Uitleg over ${label}" aria-expanded="${open}"><span aria-hidden="true">i</span></button>`;
const meer = `<button type="button" class="btn btn-ghost">Meer uitleg <span aria-hidden="true">→</span></button>`;
const pop = (titel, tekst, open, doorklik = true) =>
  `<div class="${X}pop" role="group" aria-label="${titel}"${open ? "" : " hidden"}><strong>${titel}</strong><p>${tekst}</p>${doorklik ? meer : ""}</div>`;
const rij = (label, titel, tekst, { klasse = "", open = false, doorklik = true, veld = true } = {}) =>
  `<div class="${X}rij ${klasse}"><div class="${X}kop"><span class="${X}label">${label}</span>${knop(label, open)}</div>${veld ? `<input class="input ${X}veld" value="30" aria-label="${label}">` : ""}${pop(titel, tekst, open, doorklik)}</div>`;

const T = "Het aantal dagen dat de klant heeft om te betalen.";

export const varianten = [
  variant("Rustig met focusrand", rij("Betalingstermijn in dagen", "Betalingstermijn in dagen", T),
    "Icoon en popover zonder beweging; met het toetsenbord krijgt het icoon een focusrand. Klikken of Enter opent, Escape sluit en zet de focus terug. De standaard."),
  variant("Zachte opkomst", rij("Betalingstermijn in dagen", "Betalingstermijn in dagen", T, { klasse: `${X}zacht` }),
    "De popover komt in een paar tienden van een seconde op en schuift vier pixels naar zijn plek. Eenmaal per opening; voor wie de uitleg liever merkt dan mist."),
  variant("Tint bij aanwijzen", rij("Betalingstermijn in dagen", "Betalingstermijn in dagen", T, { klasse: `${X}tint` }),
    "Het icoon krijgt bij aanwijzen een lichte indigo tint, zodat duidelijk is dat het klikbaar is. Geen effect op aanraakschermen."),
  variant("Pijl schuift bij aanwijzen", rij("Betalingstermijn in dagen", "Betalingstermijn in dagen", T, { klasse: `${X}pijl`, open: true }),
    "In de open popover schuift de pijl van Meer uitleg een paar pixels op bij aanwijzen of focus; de knop zelf blijft op zijn plek."),
  variant("Popover naar boven", rij("Btw-code", "Btw-code", "Het tarief van deze regel.", { klasse: `${X}boven`, veld: false }),
    "Voor een veld onderaan het scherm: de popover opent boven het label in plaats van eronder, zodat hij niet buiten beeld valt."),
  variant("Zonder doorklik", rij("Aantal", "Aantal", "Het aantal eenheden.", { doorklik: false, open: true }),
    "Zonder uitgebreide uitleg toont de popover alleen de korte tekst en geen knop Meer uitleg."),
  variant("Ring bij open", rij("Betalingstermijn in dagen", "Betalingstermijn in dagen", T, { klasse: `${X}ring`, open: true }),
    "Het icoon behoudt een duidelijke ring zolang de popover open is, zodat zichtbaar blijft bij welk veld de uitleg hoort."),
  variant("Telefoonbreedte", rij("Btw-code", "Btw-code", "Het tarief van deze regel.", { klasse: `${X}tel`, open: true }),
    "Op een smal scherm blijft de popover binnen het beeld en krijgt hij iets meer ruimte en grotere tekst; het aanraakdoel blijft 44 × 44 px."),
];
