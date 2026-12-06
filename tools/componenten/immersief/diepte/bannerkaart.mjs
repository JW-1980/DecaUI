// BannerKaart met diepte: twee varianten op .banner (banner-img, kicker, h4, muted, btn) met dezelfde maat.
import { diepte } from "../runtime.mjs";

const D = "im-d-bannerkaart-";

export const css = `
.${D}pod { width: 100%; max-width: 340px; min-width: 0; padding: 10px 8px 30px; }
/* 1. Zwevende banner: niveau 2 in rust, niveau 3 bij aanwijzen of focus, ingedrukte actie */
.${D}lift { position: relative; isolation: isolate; border-radius: 10px; transition: transform .3s cubic-bezier(.2,.8,.2,1); box-shadow: 0 2px 4px rgba(15,42,92,.10), 0 4px 12px rgba(15,42,92,.12); }
.${D}lift::after { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit; pointer-events: none; opacity: 0; transition: opacity .3s cubic-bezier(.2,.8,.2,1); box-shadow: 0 4px 8px rgba(15,42,92,.12), 0 12px 28px rgba(15,42,92,.16); }
.${D}lift:hover, .${D}lift:focus-within { transform: translateY(-3px); }
.${D}lift:hover::after, .${D}lift:focus-within::after { opacity: 1; }
.${D}lift .banner { position: relative; z-index: 1; min-width: 0; overflow-wrap: normal; hyphens: manual; }
.${D}lift .banner-img { box-shadow: inset 0 3px 5px rgba(15,42,92,.14), inset 0 1px 1px rgba(15,42,92,.10); border-bottom: 1px solid var(--outline-variant); }
.${D}lift .btn { position: relative; min-height: 44px; box-shadow: 0 1px 2px rgba(15,42,92,.12), 0 1px 3px rgba(15,42,92,.10); transition: transform .2s cubic-bezier(.2,.8,.2,1); }
.${D}lift .btn:hover { transform: translateY(-1px); box-shadow: 0 2px 4px rgba(15,42,92,.12), 0 4px 12px rgba(15,42,92,.14); }
.${D}lift .btn:active { transform: translateY(1px); box-shadow: 0 1px 1px rgba(15,42,92,.14); }
.${D}lift .btn:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${D}niveau { margin: 0 14px 10px; font-size: .78rem; font-weight: 600; color: var(--primary); }
.${D}niveau > span { display: none; }
.${D}niveau > .${D}n2 { display: inline; }
.${D}lift:hover .${D}n2, .${D}lift:focus-within .${D}n2 { display: none; }
.${D}lift:hover .${D}n3, .${D}lift:focus-within .${D}n3 { display: inline; }
.${D}status { margin: 0 14px 12px; min-height: 1.3em; font-size: .8rem; color: var(--on-surface-variant); }
.${D}status:empty { margin: 0; min-height: 0; }
.${D}lift.${D}demo { animation: ${D}til 3.2s cubic-bezier(.2,.8,.2,1) .5s 1 backwards; }
.${D}lift.${D}demo::after { animation: ${D}schaduw 3.2s cubic-bezier(.2,.8,.2,1) .5s 1 backwards; }
@keyframes ${D}til { 0%, 100% { transform: none; } 25%, 60% { transform: translateY(-3px); } }
@keyframes ${D}schaduw { 0%, 100% { opacity: 0; } 25%, 60% { opacity: 1; } }
/* 2. Uitleg als onderblad over een sluier, banner op een stapel */
.${D}stapel { position: relative; isolation: isolate; }
.${D}stapel::before, .${D}stapel::after { content: ""; position: absolute; left: 8px; right: 8px; top: 8px; bottom: -8px; z-index: -1; border-radius: 10px; border: 1px solid var(--outline-variant); background: var(--surface-low); box-shadow: 0 1px 2px rgba(15,42,92,.10), 0 3px 8px rgba(15,42,92,.08); }
.${D}stapel::before { left: 16px; right: 16px; top: 16px; bottom: -16px; z-index: -2; background: var(--surface); }
.${D}stapel .banner { position: relative; z-index: 1; min-width: 0; box-shadow: 0 2px 4px rgba(15,42,92,.12), 0 4px 12px rgba(15,42,92,.14); overflow-wrap: normal; hyphens: manual; }
.${D}stapel .banner .btn { min-height: 44px; margin-bottom: 0; }
.${D}acties { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 14px 14px; }
.${D}acties .btn { margin: 0; }
.${D}stapel .btn:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${D}stapel .banner > .${D}sluier, .${D}stapel .banner > .${D}blad { margin: 0; }
.${D}sluier { position: absolute; inset: 0; z-index: 2; background: rgba(15,42,92,.28); opacity: 0; visibility: hidden; transition: opacity .3s cubic-bezier(.2,.8,.2,1), visibility 0s .3s; }
.${D}blad { position: absolute; left: 0; right: 0; bottom: 0; z-index: 3; max-height: 100%; overflow-y: auto; padding: 14px 14px 12px; border-top: 1px solid var(--outline-variant); border-radius: 12px 12px 0 0; background: var(--surface-lowest); box-shadow: 0 -2px 4px rgba(15,42,92,.10), 0 -8px 20px rgba(15,42,92,.14); transform: translateY(100%); visibility: hidden; transition: transform .35s cubic-bezier(.2,.8,.2,1), visibility 0s .35s; }
.${D}blad h5 { margin: 0 0 4px; font-size: .95rem; }
.${D}blad p { margin: 0 0 10px; font-size: .86rem; color: var(--on-surface-variant); }
.${D}stapel.${D}open .${D}sluier { opacity: 1; visibility: visible; transition: opacity .3s cubic-bezier(.2,.8,.2,1); }
.${D}stapel.${D}open .${D}blad { transform: none; visibility: visible; transition: transform .35s cubic-bezier(.2,.8,.2,1); }
.${D}stapel.${D}demo .banner { animation: ${D}in .9s cubic-bezier(.2,.8,.2,1) backwards; }
.${D}stapel.${D}demo::after { animation: ${D}achter .9s cubic-bezier(.2,.8,.2,1) backwards; }
.${D}stapel.${D}demo::before { animation: ${D}achter .9s cubic-bezier(.2,.8,.2,1) .08s backwards; }
@keyframes ${D}in { from { opacity: 0; transform: translateY(8px); } }
@keyframes ${D}achter { from { opacity: 0; transform: translateY(-6px); } }
/* Donker thema: de schaduw valt weg, dus de hoogte blijft zichtbaar als lichtere rand */
:root[data-theme="dark"] .${D}lift .banner, :root[data-theme="dark"] .${D}stapel .banner { border-color: var(--outline); }
:root[data-theme="dark"] .${D}lift .banner, :root[data-theme="dark"] .${D}stapel .banner { background: var(--surface-low); }
:root[data-theme="dark"] .${D}blad { border-top-color: var(--outline); background: var(--surface-container); }
:root[data-theme="dark"] .${D}stapel::after { background: var(--surface-lowest); }
:root[data-theme="dark"] .${D}sluier { background: rgba(0,0,0,.5); }
@media (prefers-reduced-motion: reduce) { .${D}lift, .${D}lift::after, .${D}lift .btn, .${D}sluier, .${D}blad { transition: none; } .${D}demo, .${D}demo::before, .${D}demo::after, .${D}demo .banner { animation: none; } }
`;

export const js = `
(() => {
  const D = "${D}";
  const sluit = (st, terug) => {
    st.classList.remove(D + "open");
    const ac = st.querySelector("." + D + "acties");
    if (ac) ac.inert = false;
    const open = st.querySelector("." + D + "open-knop");
    open.setAttribute("aria-expanded", "false");
    if (terug) open.focus({ preventScroll: true });
  };
  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest("." + D + "pod");
    if (!t) return;
    const bekijk = e.target.closest("." + D + "bekijk");
    if (bekijk) { t.querySelector("." + D + "status").textContent = "Voorbeeld: dit opent de website van de adverteerder in uw browser."; return; }
    const st = t.querySelector("." + D + "stapel");
    if (!st) return;
    if (e.target.closest("." + D + "open-knop")) {
      st.classList.add(D + "open");
      st.querySelector("." + D + "acties").inert = true;
      st.querySelector("." + D + "open-knop").setAttribute("aria-expanded", "true");
      st.querySelector("." + D + "dicht").focus({ preventScroll: true });
    } else if (e.target.closest("." + D + "dicht") || e.target.closest("." + D + "sluier")) sluit(st, true);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const st = e.target.closest && e.target.closest("." + D + "stapel");
    if (st && st.classList.contains(D + "open")) { e.preventDefault(); sluit(st, true); }
  });
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll("." + D + "demo").forEach((el) => { el.classList.remove(D + "demo"); void el.offsetWidth; el.classList.add(D + "demo"); });
    e.target.querySelectorAll("." + D + "stapel").forEach((st) => sluit(st, false));
    e.target.querySelectorAll("." + D + "status").forEach((s) => { s.textContent = ""; });
  });
})();
`;

export const varianten = [
  diepte(
    "Zwevende banner",
    `<div class="${D}pod"><div class="${D}lift ${D}demo"><aside class="banner" aria-label="Advertentie"><div class="banner-img">1200 × 300</div><p class="kicker">Advertentie</p><h4>Boekhoudsoftware voor uw branche</h4><p class="${D}niveau"><span class="${D}n2">Niveau 2, in rust</span><span class="${D}n3">Niveau 3, opgetild</span></p><button type="button" class="btn btn-secondary ${D}bekijk">Bekijken ↗</button><p class="${D}status" role="status"></p></aside></div></div>`,
    "De banner ligt in rust op niveau 2 met een korte contactschaduw en een zachte omgevingsschaduw; het beeldvlak is verzonken met een fijne binnenschaduw bovenaan. Bij aanwijzen of focus binnen de kaart komt hij 3 px omhoog en verschijnt de brede schaduw van niveau 3; de actieknop tilt licht op en zakt in bij indrukken. De hogere schaduw staat vooraf op een pseudo-element, alleen transform en opacity bewegen. De tekst noemt het niveau en de actie meldt in tekst wat zij doet. Gebruik dit voor een advertentie of aankondiging die je kunt aanklikken.",
  ),
  diepte(
    "Uitleg als onderblad",
    `<div class="${D}pod"><div class="${D}stapel ${D}demo"><aside class="banner" aria-label="Advertentie"><div class="banner-img">1200 × 300</div><p class="kicker">Advertentie</p><h4>Boekhoudsoftware voor uw branche</h4><div class="${D}acties"><button type="button" class="btn btn-secondary">Bekijken ↗</button><button type="button" class="btn btn-text ${D}open-knop" aria-expanded="false" aria-controls="${D}blad1">Waarom zie ik dit?</button></div><div class="${D}sluier" aria-hidden="true"></div><section class="${D}blad" id="${D}blad1" aria-labelledby="${D}kop1"><h5 id="${D}kop1">Waarom zie ik dit?</h5><p>Deze advertentie past bij uw doelgroep. Er worden geen boekhoudgegevens gedeeld.</p><button type="button" class="btn btn-secondary ${D}dicht">Sluiten</button></section></aside></div></div>`,
    "De banner ligt op niveau 2 op een stapel van twee vellen. Waarom zie ik dit? schuift een onderblad op niveau 3 omhoog over de banner, met een getinte sluier erachter die de rest naar achteren duwt. Escape, Sluiten of een klik op de sluier sluit het blad en zet de focus terug op de knop. Alleen transform en opacity bewegen; bij verminderde beweging staat het blad direct goed. Het blad toont de uitleg als tekst, dus de diepte is nooit het enige teken. Gebruik dit voor uitleg bij een kaart zonder de pagina te verlaten.",
  ),
];
