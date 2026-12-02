// Aanvullende immersieve varianten van TipPromptKaart. Klassen: .im-x-tipprompt-
import { variant } from "../runtime.mjs";

const p = "im-x-tipprompt-";
const zacht = "cubic-bezier(.2,.8,.2,1)";

export const css = `
.${p}tip { position: relative; width: 100%; max-width: 340px; min-width: 0; padding: 12px 14px 12px 18px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); text-align: left; overflow: hidden; overflow-wrap: anywhere; }
.${p}tip h4 { margin: 2px 0 4px; font-size: .95rem; }
.${p}tip .muted { margin: 0 0 8px; font-size: .84rem; }
.${p}tip .btn { min-height: 44px; }
.${p}acties { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
.${p}balk { position: absolute; left: 0; top: 0; bottom: 0; width: 4px; background: var(--secondary); transform-origin: top; transform: scaleY(.35); transition: transform .6s ${zacht}; }
.${p}groei:hover .${p}balk, .${p}groei:focus-within .${p}balk { transform: scaleY(1); }
.${p}groei .kicker { transition: transform .5s ${zacht}; }
.${p}groei:hover .kicker, .${p}groei:focus-within .kicker { transform: translateX(3px); }
.${p}links { border-left: 4px solid var(--secondary); }
.${p}tip details summary { display: grid; grid-template-columns: minmax(0, 1fr) 20px; align-items: center; gap: 8px; min-height: 44px; cursor: pointer; list-style: none; font-size: .84rem; font-weight: 600; color: var(--primary); }
.${p}tip details summary::-webkit-details-marker { display: none; }
.${p}tip details summary::after { content: ""; width: 8px; height: 8px; justify-self: center; border: solid currentColor; border-width: 0 2px 2px 0; transform: translateY(-2px) rotate(45deg); transition: transform .45s ${zacht}; }
.${p}tip details[open] summary::after { transform: translateY(2px) rotate(-135deg); }
.${p}tip details summary:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; border-radius: 4px; }
.${p}tip details p { margin: 0 0 4px; font-size: .82rem; color: var(--on-surface-variant); animation: ${p}in .45s ${zacht}; }
@keyframes ${p}in { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
.${p}sluit { position: absolute; top: 6px; right: 6px; width: 36px; height: 36px; border: 0; border-radius: 50%; background: transparent; color: var(--on-surface-variant); font-size: 1.1rem; cursor: pointer; }
.${p}sluit::after { content: ""; position: absolute; inset: -4px; }
.${p}sluit:hover { background: var(--surface-low); }
.${p}met-sluit { padding-right: 44px; }
.${p}stapel { display: grid; width: 100%; max-width: 340px; }
.${p}stapel > * { grid-area: 1 / 1; }
.${p}stapel .${p}tip { transition: opacity .45s ease, transform .55s ${zacht}, visibility 0s linear 0s; }
.${p}stapel.${p}dicht .${p}tip { opacity: 0; transform: scale(.96) translateY(-6px); visibility: hidden; transition: opacity .4s ease, transform .5s ${zacht}, visibility 0s linear .5s; }
.${p}leeg { align-self: center; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 6px; padding: 14px; border: 1px dashed var(--outline-variant); border-radius: 8px; font-size: .84rem; color: var(--on-surface-variant); opacity: 0; visibility: hidden; transition: opacity .4s ease .15s, visibility 0s linear .5s; }
.${p}stapel.${p}dicht .${p}leeg { opacity: 1; visibility: visible; transition-delay: .15s, 0s; }
.${p}bevestig { display: flex; align-items: center; gap: 8px; margin-top: 8px; padding: 8px 10px; border-radius: 6px; background: var(--succes-vlak); color: var(--succes-tekst); font-size: .82rem; }
.${p}bevestig[hidden] { display: none; }
.${p}bevestig svg { flex: none; width: 20px; height: 20px; }
.${p}bevestig path { stroke-dasharray: 24; stroke-dashoffset: 24; animation: ${p}teken .55s ${zacht} .1s forwards; }
@keyframes ${p}teken { to { stroke-dashoffset: 0; } }
@media (prefers-reduced-motion: reduce) { .${p}bevestig path { stroke-dashoffset: 0; } }
.${p}bevestig:focus { outline: none; }
.${p}bevestig:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${p}spot { --mx: 50%; --my: 50%; }
.${p}spot:hover, .${p}spot:focus-within { background: radial-gradient(220px circle at var(--mx) var(--my), rgba(49,107,243,.09), transparent 70%), var(--surface-lowest); }
.${p}pijl { display: inline-block; transition: transform .45s ${zacht}; }
.${p}spot .btn:hover .${p}pijl, .${p}spot .btn:focus-visible .${p}pijl { transform: translate(3px, -3px); }
`;

export const js = `
(() => {
  const P = "${p}";
  document.addEventListener("click", (e) => {
    const s = e.target.closest && e.target.closest("[data-" + P + "sluit]");
    if (s) { const st = s.closest("." + P + "stapel"); st.classList.add(P + "dicht"); setTimeout(() => st.querySelector("[data-" + P + "terug]").focus({ preventScroll: true }), 60); }
    const t = e.target.closest && e.target.closest("[data-" + P + "terug]");
    if (t) { const st = t.closest("." + P + "stapel"); st.classList.remove(P + "dicht"); setTimeout(() => st.querySelector("[data-" + P + "sluit]").focus({ preventScroll: true }), 60); }
    const n = e.target.closest && e.target.closest("[data-" + P + "nooit]");
    if (n) { const b = n.closest("." + P + "tip").querySelector("." + P + "bevestig"); b.hidden = false; b.focus({ preventScroll: true }); n.disabled = true; }
  });
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll("." + P + "stapel").forEach((s) => s.classList.remove(P + "dicht"));
    e.target.querySelectorAll("[data-" + P + "nooit]").forEach((n) => { n.disabled = false; n.closest("." + P + "tip").querySelector("." + P + "bevestig").hidden = true; });
  });
})();
`;

const kop = `<p class="kicker">Partneraanbod</p><h4>Boekhoudsoftware voor uw branche</h4>`;

export const varianten = [
  variant(
    "Accentrand die groeit",
    `<aside class="${p}tip ${p}groei" aria-label="Partneraanbod"><span class="${p}balk" aria-hidden="true"></span>${kop}<p class="muted">Een aanbieding van een partner.</p><button type="button" class="btn btn-secondary">Bekijken</button></aside>`,
    "De blauwe accentrand links groeit bij aanwijzen of focus rustig van een kort stukje naar de volle hoogte en het label schuift een fractie mee. Zelfde maat en opbouw als de standaardtip."
  ),
  variant(
    "Waarom zie ik dit, vloeiend",
    `<aside class="${p}tip ${p}links" aria-label="Partneraanbod">${kop}<details><summary>Waarom zie ik dit?</summary><p>Deze tip past bij uw branche en regio. Er gaan geen bedrijfsgegevens naar de partner.</p></details></aside>`,
    "Het pijltje draait in een vaste kolom en de uitleg schuift zacht in. Voor de toestand Uitleg open."
  ),
  variant(
    "Sluiten met ongedaan maken",
    `<div class="${p}stapel"><aside class="${p}tip ${p}links ${p}met-sluit" aria-label="Partneraanbod">${kop}<p class="muted">Een aanbieding van een partner.</p><button type="button" class="btn btn-secondary">Bekijken</button><button type="button" class="${p}sluit" data-${p}sluit aria-label="Tip sluiten">×</button></aside><div class="${p}leeg" role="status"><span>De tip is gesloten.</span><button type="button" class="btn btn-text" data-${p}terug>Ongedaan maken</button></div></div>`,
    "Het kruisje laat de tip rustig wegzakken en vervaagt; op dezelfde plek verschijnt De tip is gesloten met Ongedaan maken, zodat de pagina niet verspringt. De focus gaat mee."
  ),
  variant(
    "Partner niet meer tonen",
    `<aside class="${p}tip ${p}links" aria-label="Partneraanbod">${kop}<div class="${p}acties"><button type="button" class="btn btn-secondary">Bekijken</button><button type="button" class="btn btn-text" data-${p}nooit>Deze partner niet meer tonen</button></div><p class="${p}bevestig" role="status" tabindex="-1" hidden><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9" fill="none" stroke="#047857" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>U ziet geen aanbiedingen meer van deze partner.</p></aside>`,
    "Na de klik tekent zich een vinkje en staat de bevestiging in een groene regel binnen de kaart. Voor de toestand Met partner uitzetten."
  ),
  variant(
    "Spotlicht met externe link",
    `<aside class="${p}tip ${p}links ${p}spot" data-im-spot aria-label="Partneraanbod">${kop}<p class="muted">Opent partner.nl in uw browser.</p><button type="button" class="btn btn-secondary">Bekijken <span class="${p}pijl" aria-hidden="true">↗</span></button></aside>`,
    "Een heel zachte lichtvlek volgt de aanwijzer en het pijltje schuift schuin weg bij aanwijzen of focus van de knop: je ziet dat de link de app verlaat. Voor de toestand Met actiehost."
  ),
];
