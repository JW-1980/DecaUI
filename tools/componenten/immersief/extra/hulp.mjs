// Aanvullende immersieve varianten van HulpPaneel en Schermhulp. Klassen: .im-x-hulp-
import { variant } from "../runtime.mjs";

const p = "im-x-hulp-";
const zacht = "cubic-bezier(.2,.8,.2,1)";

export const css = `
.${p}paneel { width: 100%; max-width: 330px; min-width: 0; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); box-shadow: 0 18px 40px rgba(12,25,56,.10); padding: 14px; text-align: left; overflow-wrap: anywhere; }
.${p}kop { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.${p}kop h4 { margin: 0; min-width: 0; }
.${p}paneel > p { margin: 8px 0; font-size: .88rem; }
.${p}help { width: 100%; max-width: 330px; min-width: 0; border: 1px solid var(--outline-variant); border-radius: 8px; padding: 14px; background: var(--surface-lowest); text-align: left; overflow-wrap: anywhere; }
.${p}help h4, .${p}help h5 { margin: 0 0 6px; }
.${p}help > p { margin: 0 0 10px; font-size: .88rem; }
/* 1. Inschuivend paneel */
.${p}buis { display: grid; width: 100%; max-width: 330px; }
.${p}buis > * { grid-area: 1 / 1; }
.${p}buis .${p}paneel { transform: translateX(24px); opacity: 0; visibility: hidden; transition: transform .55s ${zacht}, opacity .4s ease, visibility 0s linear .55s; }
.${p}buis.${p}open .${p}paneel { transform: none; opacity: 1; visibility: visible; transition: transform .55s ${zacht}, opacity .4s ease, visibility 0s; }
.${p}dicht { align-self: center; display: grid; justify-items: center; gap: 8px; padding: 18px; border: 1px dashed var(--outline-variant); border-radius: 10px; text-align: center; transition: opacity .35s ease; }
.${p}buis.${p}open .${p}dicht { opacity: 0; visibility: hidden; transition: opacity .3s ease, visibility 0s linear .3s; }
.${p}dicht p { margin: 0; }
/* details met vaste kolom */
.${p}uit summary { display: grid; grid-template-columns: minmax(0, 1fr) 24px; align-items: center; gap: 10px; min-height: 44px; cursor: pointer; list-style: none; font-weight: 600; font-size: .88rem; color: var(--primary); }
.${p}uit summary::-webkit-details-marker { display: none; }
.${p}uit summary::after { content: ""; width: 8px; height: 8px; justify-self: center; border: solid currentColor; border-width: 0 2px 2px 0; transform: translateY(-2px) rotate(45deg); transition: transform .45s ${zacht}; }
.${p}uit[open] summary::after { transform: translateY(2px) rotate(-135deg); }
.${p}uit summary:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; border-radius: 4px; }
.${p}uit p { margin: 0 0 4px; font-size: .84rem; color: var(--on-surface-variant); animation: ${p}in .45s ${zacht}; }
@keyframes ${p}in { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
/* 2. Velden die oplichten */
.${p}velden { position: relative; margin: 0; }
.${p}velden > div { position: relative; padding: 8px 10px; border-radius: 6px; }
.${p}velden > div::before { content: ""; position: absolute; inset: 0; border-radius: 6px; background: var(--surface-low); box-shadow: inset 3px 0 0 var(--secondary); opacity: 0; transform: scaleX(.96); transition: opacity .4s ease, transform .45s ${zacht}; z-index: 0; }
.${p}velden > div:hover::before, .${p}velden > div:focus-within::before, .${p}velden > div:focus::before { opacity: 1; transform: none; }
.${p}velden > div:focus-visible { outline: 3px solid var(--secondary); outline-offset: 1px; }
.${p}velden dt, .${p}velden dd { position: relative; z-index: 1; }
.${p}velden dt { font-weight: 600; font-size: .86rem; }
.${p}velden dd { margin: 0; font-size: .82rem; color: var(--on-surface-variant); }
/* 3. Let op */
.${p}letop { display: grid; grid-template-columns: 28px minmax(0, 1fr); gap: 10px; align-items: start; }
.${p}letop .${p}ico { position: relative; display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: var(--aandacht-rand); color: var(--aandacht-tekst); font-weight: 800; }
.${p}letop .${p}ico::after { content: ""; position: absolute; inset: 0; border-radius: 50%; border: 2px solid var(--aandacht-rand); opacity: 0; }
.im-actief .${p}letop:hover .${p}ico::after, .im-actief .${p}letop:focus-within .${p}ico::after { animation: ${p}ring2 1.4s ${zacht}; }
.im-actief .${p}letop .${p}ico::after { animation: ${p}ring 1.4s ${zacht} .4s; }
@keyframes ${p}ring2 { 0% { opacity: 0; transform: scale(1); } 20% { opacity: .9; } 100% { opacity: 0; transform: scale(1.9); } }
@keyframes ${p}ring { 0% { opacity: 0; transform: scale(1); } 20% { opacity: .9; } 100% { opacity: 0; transform: scale(1.9); } }
.${p}letop p { margin: 2px 0 0; font-size: .84rem; }
/* 5. Stappen */
.${p}stappen { position: relative; list-style: none; margin: 0; padding: 0; counter-reset: s; }
.${p}stappen::before { content: ""; position: absolute; left: 13px; top: 14px; bottom: 14px; width: 2px; background: var(--surface-container); }
.${p}stappen::after { content: ""; position: absolute; left: 13px; top: 14px; bottom: 14px; width: 2px; background: var(--secondary); transform-origin: top; transform: scaleY(0); animation: ${p}lijn 1.6s ${zacht} .3s forwards; }
@keyframes ${p}lijn { to { transform: scaleY(1); } }
.${p}stappen li { position: relative; display: grid; grid-template-columns: 28px minmax(0, 1fr); gap: 10px; align-items: center; min-height: 40px; font-size: .86rem; counter-increment: s; }
.${p}stappen li::before { content: counter(s); position: relative; z-index: 1; display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: var(--surface-lowest); border: 2px solid var(--secondary); color: var(--secondary); font-size: .76rem; font-weight: 700; transform: scale(.7); opacity: 0; animation: ${p}stip .5s ${zacht} forwards; animation-delay: calc(.3s + var(--i) * .45s); }
@keyframes ${p}stip { to { transform: none; opacity: 1; } }
@media (prefers-reduced-motion: reduce) {
  .${p}stappen::after { transform: none; }
  .${p}stappen li::before { transform: none; opacity: 1; }
}
/* 6. Zoeken */
.${p}zoek { width: 100%; min-height: 44px; padding: 0 12px; border: 1px solid var(--outline); border-radius: 6px; font: inherit; margin-bottom: 8px; }
.${p}onderwerpen { list-style: none; margin: 0; padding: 0; }
.${p}onderwerpen li { padding: 8px 2px; border-bottom: 1px solid var(--outline-variant); font-size: .86rem; transition: opacity .35s ease, transform .4s ${zacht}; }
.${p}onderwerpen li.${p}weg { opacity: .25; transform: translateX(4px); }
.${p}onderwerpen li:last-child { border-bottom: 0; }
.${p}telling { margin: 6px 0 0; font-size: .78rem; color: var(--on-surface-variant); }
`;

export const js = `
(() => {
  const P = "${p}";
  document.addEventListener("click", (e) => {
    const o = e.target.closest && e.target.closest("[data-" + P + "open]");
    if (o) { const b = o.closest("." + P + "buis"); b.classList.add(P + "open"); o.setAttribute("aria-expanded", "true"); setTimeout(() => b.querySelector("[data-" + P + "sluit]").focus({ preventScroll: true }), 80); }
    const s = e.target.closest && e.target.closest("[data-" + P + "sluit]");
    if (s) { const b = s.closest("." + P + "buis"); b.classList.remove(P + "open"); const k = b.querySelector("[data-" + P + "open]"); k.setAttribute("aria-expanded", "false"); setTimeout(() => k.focus({ preventScroll: true }), 80); }
  });
  document.addEventListener("input", (e) => {
    const z = e.target.closest && e.target.closest("." + P + "zoek");
    if (!z) return;
    const q = z.value.trim().toLowerCase(), help = z.closest("." + P + "help");
    let n = 0;
    help.querySelectorAll("." + P + "onderwerpen li").forEach((li) => { const ja = !q || li.textContent.toLowerCase().includes(q); li.classList.toggle(P + "weg", !ja); if (ja) n++; });
    help.querySelector("." + P + "telling").textContent = n === 1 ? "1 onderwerp gevonden" : n + " onderwerpen gevonden";
  });
  document.addEventListener("im-herspeel", (e) => e.target.querySelectorAll("." + P + "buis." + P + "open").forEach((b) => { b.classList.remove(P + "open"); b.querySelector("[data-" + P + "open]").setAttribute("aria-expanded", "false"); }));
})();
`;

const sluit = `<button type="button" class="icon-btn" data-${p}sluit aria-label="Uitleg sluiten">×</button>`;

export const varianten = [
  variant(
    "Paneel dat inschuift",
    `<div class="${p}buis"><div class="${p}dicht"><p class="muted">Het hulppaneel is dicht.</p><button type="button" class="btn btn-secondary" data-${p}open aria-expanded="false" aria-controls="${p}p1">Uitleg openen</button></div><aside class="${p}paneel" id="${p}p1" aria-label="Uitleg"><div class="${p}kop"><h4>Uitleg</h4>${sluit}</div><p>Hier koppel je bankmutaties aan facturen.</p></aside></div>`,
    "Uitleg openen schuift het paneel rustig van rechts in en zet de focus op Sluiten; sluiten brengt de focus terug naar de knop. Voor de toestanden Paneel open en Paneel dicht."
  ),
  variant(
    "Meer uitleg die openvouwt",
    `<aside class="${p}paneel" aria-label="Uitleg"><div class="${p}kop"><h4>Uitleg</h4><button type="button" class="icon-btn" aria-label="Uitleg sluiten">×</button></div><p>Wat doet dit scherm?</p><details class="${p}uit"><summary>Meer uitleg</summary><p>Kies de rekening en de periode. Een gekoppelde factuur houdt bedrag en tegenpartij bij elkaar.</p></details></aside>`,
    "Het pijltje staat in een vaste kolom op de hoogte van de regel en draait rustig om; de tekst schuift zacht in. Voor de uitklapbare extra uitleg in het paneel."
  ),
  variant(
    "Schermhulp met oplichtende velden",
    `<section class="${p}help" aria-labelledby="${p}h3"><h4 id="${p}h3">Hulp bij dit scherm</h4><p>Vul de gegevens in en controleer de totalen.</p><h5>Velden</h5><dl class="${p}velden"><div tabindex="0"><dt>Bedrag</dt><dd>Het bedrag exclusief btw.</dd></div><div tabindex="0"><dt>Btw-code</dt><dd>Bepaalt tarief en rubriek.</dd></div></dl></section>`,
    "Bij aanwijzen of toetsenbordfocus krijgt een veldbeschrijving een zachte achtergrond met een blauwe streep. Handig om de uitleg naast het formulier te lezen."
  ),
  variant(
    "Let op met zachte aandacht",
    `<section class="${p}help" aria-labelledby="${p}h4"><h4 id="${p}h4">Let op</h4><div class="alert alert-aandacht ${p}letop" tabindex="0"><span class="${p}ico" aria-hidden="true">!</span><div><strong>De periode is afgesloten.</strong><p>Correcties lopen via een wijzigingsboeking.</p></div></div></section>`,
    "Eén zachte ring rond het uitroepteken als het blok in beeld komt, en opnieuw bij aanwijzen of focus; daarna staat het stil. Voor de toestand Schermhulp let-op."
  ),
  variant(
    "Stappen die zich aftekenen",
    `<section class="${p}help" aria-labelledby="${p}h5"><h4 id="${p}h5">Zo werkt dit scherm</h4><ol class="${p}stappen"><li style="--i:0">Kies de bankrekening.</li><li style="--i:1">Selecteer een mutatie.</li><li style="--i:2">Koppel een factuur of memoriaal.</li></ol></section>`,
    "Een lijn trekt zich rustig van boven naar beneden en de stapnummers verschijnen een voor een. Voor schermhulp met een vaste volgorde."
  ),
  variant(
    "Zoeken in de hulp",
    `<section class="${p}help" aria-labelledby="${p}h6"><h4 id="${p}h6">Hulp bij dit scherm</h4><label class="label" for="${p}z" style="display:block;font-size:.82rem;margin-bottom:4px">Zoek in de uitleg</label><input class="${p}zoek" id="${p}z" type="search" placeholder="Bijv. btw"><ul class="${p}onderwerpen"><li>Bedrag exclusief btw invullen</li><li>Btw-code kiezen</li><li>Periode afsluiten</li><li>Factuur koppelen</li></ul><p class="${p}telling" role="status" aria-live="polite">4 onderwerpen gevonden</p></section>`,
    "Typen dimt de onderwerpen die niet passen in plaats van ze te verbergen, zodat de lijst niet springt; het aantal wordt voorgelezen. Voor een langere schermhulp."
  ),
];
