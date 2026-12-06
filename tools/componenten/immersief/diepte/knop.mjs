// Knop met diepte: twee varianten op .btn (minimaal 44 px hoog) met dezelfde maat en opbouw.
import { diepte } from "../runtime.mjs";

export const css = `
.im-d-knop-pod { width: 100%; max-width: 320px; min-width: 0; padding: 14px 10px 26px; }
/* 1. Fysieke druk: rust niveau 1, aanwijzen niveau 2, indrukken zakt in het vlak */
.im-d-knop-rij { display: flex; flex-wrap: wrap; gap: 14px; align-items: center; }
.im-d-knop-druk { position: relative; isolation: isolate; max-width: 100%; white-space: nowrap; overflow-wrap: normal; hyphens: manual;
  box-shadow: 0 1px 2px rgba(15,42,92,.14), 0 1px 3px rgba(15,42,92,.10);
  transition: transform .25s cubic-bezier(.2,.8,.2,1), background-color .25s; }
.im-d-knop-druk.btn-secondary { box-shadow: 0 1px 2px rgba(15,42,92,.10), 0 1px 3px rgba(15,42,92,.08); }
.im-d-knop-druk::after { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit; pointer-events: none; opacity: 0; transition: opacity .25s cubic-bezier(.2,.8,.2,1);
  box-shadow: 0 2px 4px rgba(15,42,92,.12), 0 4px 12px rgba(15,42,92,.16); }
.im-d-knop-druk:hover, .im-d-knop-druk:focus-visible { transform: translateY(-2px); }
.im-d-knop-druk:hover::after, .im-d-knop-druk:focus-visible::after { opacity: 1; }
.im-d-knop-druk:focus-visible { outline: 3px solid var(--secondary); outline-offset: 3px; }
.im-d-knop-druk:active { transform: translateY(1px); box-shadow: inset 0 2px 3px rgba(15,42,92,.14); transition-duration: .06s; }
.im-d-knop-druk:active::after { opacity: 0; transition: none; }
.im-d-knop-druk.im-d-knop-demo { animation: im-d-knop-til 2.8s cubic-bezier(.2,.8,.2,1) .5s 1 backwards; }
.im-d-knop-druk.im-d-knop-demo::after { animation: im-d-knop-schaduw 2.8s cubic-bezier(.2,.8,.2,1) .5s 1 backwards; }
@keyframes im-d-knop-til { 0%, 100% { transform: none; } 25%, 50% { transform: translateY(-2px); } 62%, 74% { transform: translateY(1px); } }
@keyframes im-d-knop-schaduw { 0%, 100% { opacity: 0; } 25%, 50% { opacity: 1; } 60%, 76% { opacity: 0; } }
.im-d-knop-status { margin: 14px 0 0; min-height: 1.3em; font-size: .8rem; color: var(--on-surface-variant); }
/* 2. Zwevende primaire actie op een verzonken ondergrond, met een zachte contactschaduw eronder */
.im-d-knop-vloer { position: relative; display: grid; place-items: center; min-height: 128px; padding: 18px 12px 30px; border-radius: 10px; background: var(--surface-low); border: 1px solid var(--outline-variant); box-shadow: inset 0 2px 3px rgba(15,42,92,.08); }
.im-d-knop-vloer > .muted { margin: 0 0 14px; font-size: .82rem; text-align: center; }
.im-d-knop-zweef { position: relative; display: inline-block; max-width: 100%; }
.im-d-knop-zweef::before { content: ""; position: absolute; left: 12%; right: 12%; bottom: -10px; height: 12px; border-radius: 50%; background: radial-gradient(ellipse at center, var(--immersie-schaduw), transparent 70%); transform-origin: center; transition: transform .3s cubic-bezier(.2,.8,.2,1), opacity .3s; }
.im-d-knop-zweefknop { position: relative; isolation: isolate; border-radius: 999px; padding: 0 22px; max-width: 100%; white-space: nowrap; overflow-wrap: normal; hyphens: manual;
  transform: translateY(-4px);
  box-shadow: 0 4px 8px rgba(15,42,92,.12), 0 12px 28px rgba(15,42,92,.16);
  transition: transform .3s cubic-bezier(.2,.8,.2,1); }
.im-d-knop-zweefknop::after { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit; pointer-events: none; opacity: 0; transition: opacity .3s cubic-bezier(.2,.8,.2,1);
  box-shadow: 0 8px 16px rgba(15,42,92,.12), 0 20px 40px rgba(15,42,92,.16); }
.im-d-knop-zweef:hover .im-d-knop-zweefknop, .im-d-knop-zweefknop:focus-visible { transform: translateY(-7px); }
.im-d-knop-zweef:hover .im-d-knop-zweefknop::after, .im-d-knop-zweefknop:focus-visible::after { opacity: 1; }
.im-d-knop-zweef:hover::before, .im-d-knop-zweef:has(.im-d-knop-zweefknop:focus-visible)::before { transform: scale(.82); opacity: .7; }
.im-d-knop-zweefknop:focus-visible { outline: 3px solid var(--secondary); outline-offset: 3px; }
.im-d-knop-zweef .im-d-knop-zweefknop:active { transform: translateY(-1px); box-shadow: 0 1px 2px rgba(15,42,92,.14), 0 2px 6px rgba(15,42,92,.12); transition-duration: .06s; }
.im-d-knop-zweef .im-d-knop-zweefknop:active::after { opacity: 0; transition: none; }
.im-d-knop-zweef:has(.im-d-knop-zweefknop:active)::before { transform: scale(1.1); opacity: 1; }
.im-d-knop-zweef.im-d-knop-demo .im-d-knop-zweefknop { animation: im-d-knop-opkomst .8s cubic-bezier(.2,.8,.2,1) both; }
.im-d-knop-zweef.im-d-knop-demo::before { animation: im-d-knop-contact .8s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-d-knop-opkomst { from { transform: translateY(8px); opacity: 0; } }
@keyframes im-d-knop-contact { from { transform: scale(1.3); opacity: 0; } }
/* Donker thema: de schaduw valt weg, dus de hoogte blijft zichtbaar als lichtere rand */
:root[data-theme="dark"] .im-d-knop-druk, :root[data-theme="dark"] .im-d-knop-zweefknop { border-color: var(--outline); }
:root[data-theme="dark"] .im-d-knop-druk { box-shadow: inset 0 1px 0 rgba(255,255,255,.16), 0 1px 2px rgba(15,42,92,.14), 0 1px 3px rgba(15,42,92,.10); }
:root[data-theme="dark"] .im-d-knop-druk.btn-secondary { background: var(--surface-low); }
:root[data-theme="dark"] .im-d-knop-druk:active { box-shadow: inset 0 2px 3px rgba(15,42,92,.14); }
:root[data-theme="dark"] .im-d-knop-zweef::before { background: radial-gradient(ellipse at center, rgba(0,0,0,.5), transparent 70%); }
:root[data-theme="dark"] .im-d-knop-vloer { border-color: var(--outline); }
@media (prefers-reduced-motion: reduce) { .im-d-knop-druk, .im-d-knop-druk::after, .im-d-knop-zweefknop, .im-d-knop-zweefknop::after, .im-d-knop-zweef::before { transition: none; } .im-d-knop-demo, .im-d-knop-demo::before, .im-d-knop-demo::after, .im-d-knop-demo .im-d-knop-zweefknop { animation: none; } }
`;

export const js = `
(() => {
  // Een klik meldt het resultaat in tekst, zodat de diepte nooit het enige teken is.
  const meldingen = { opslaan: "Opgeslagen als concept. Er is niets verzonden.", annuleren: "Geannuleerd. Er is niets gewijzigd.", nieuw: "Concept aangemaakt. Verzenden vraagt nog uw bevestiging." };
  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest("[data-im-d-knop]");
    if (!k) return;
    const fig = k.closest("figure");
    const s = fig && fig.querySelector(".im-d-knop-status");
    if (s) s.textContent = meldingen[k.dataset.imDKnop] || "";
  });
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll(".im-d-knop-demo").forEach((el) => { el.classList.remove("im-d-knop-demo"); void el.offsetWidth; el.classList.add("im-d-knop-demo"); });
    e.target.querySelectorAll(".im-d-knop-status").forEach((s) => { s.textContent = ""; });
  });
})();
`;

export const varianten = [
  diepte(
    "Fysieke druk",
    `<div class="im-d-knop-pod"><div class="im-d-knop-rij"><button type="button" class="btn btn-primary im-d-knop-druk im-d-knop-demo" data-im-d-knop="opslaan">Opslaan</button><button type="button" class="btn btn-secondary im-d-knop-druk" data-im-d-knop="annuleren">Annuleren</button></div><p class="im-d-knop-status" role="status"></p></div>`,
    "In rust ligt de knop op niveau 1 met een korte contactschaduw. Bij aanwijzen of focus komt hij 2 px omhoog en verschijnt de brede schaduw van niveau 2; bij klikken zakt hij 1 px in het vlak met een binnenschaduw, als een echte toets. De hogere schaduw staat vooraf op een pseudo-element, alleen transform en opacity bewegen. Het resultaat van een klik staat ook als tekst onder de knoppen. Gebruik dit voor gewone knoppen in formulieren en dialogen.",
  ),
  diepte(
    "Zwevende primaire actie",
    `<div class="im-d-knop-pod"><div class="im-d-knop-vloer"><p class="muted">Facturen</p><span class="im-d-knop-zweef im-d-knop-demo"><button type="button" class="btn btn-primary im-d-knop-zweefknop" data-im-d-knop="nieuw"><span aria-hidden="true">+</span> Nieuwe factuur</button></span></div><p class="im-d-knop-status" role="status"></p></div>`,
    "De hoofdactie zweeft op niveau 3 boven een verzonken ondergrond, met een zachte contactschaduw eronder die kleiner wordt als de knop stijgt (aanwijzen of focus) en groter als hij wordt ingedrukt. Alleen transform en opacity bewegen. Het resultaat van een klik staat als tekst onder de ondergrond en een concept wordt nooit zonder bevestiging verzonden. Gebruik dit spaarzaam, voor één hoofdactie per scherm.",
  ),
];
