// Immersieve varianten, deel A: basisbediening, invoer, getallen en status.
// Alle selectors beginnen met .im-a-; keyframes met im-a-. Alleen transform, opacity, filter en
// @property-variabelen worden geanimeerd.
import { glansrand, variant } from "./runtime.mjs";

export const css = `
@property --im-a-hoek { syntax: "<angle>"; inherits: false; initial-value: 0deg; }
@property --im-a-vul { syntax: "<percentage>"; inherits: false; initial-value: 0%; }
@property --im-a-loper { syntax: "<color>"; inherits: false; initial-value: transparent; }
.im-a-rij { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; justify-content: center; width: 100%; }
.im-a-kol { display: grid; gap: 6px; width: 100%; max-width: 280px; }
.im-a-kol label { font-size: .82rem; font-weight: 600; color: var(--on-surface); }
.im-a-hulp { font-size: .76rem; color: var(--on-surface-variant); }
.im-a-num { font-variant-numeric: tabular-nums; font-family: var(--mono); }
/* Knop: spotlight */
.im-a-spot { position: relative; overflow: hidden; background: var(--primary); color: #fff; isolation: isolate; }
.im-a-spot::before { content: ""; position: absolute; inset: 0; z-index: -1; opacity: 0; transition: opacity .2s; background: radial-gradient(120px circle at var(--mx) var(--my), rgba(255,255,255,.28), transparent 60%); }
.im-a-spot:hover::before, .im-a-spot:focus-visible::before { opacity: 1; }
.im-a-spot:focus-visible, .im-a-rand:focus-visible, .im-a-glans:focus-visible, .im-a-vink:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
/* Knop: draaiende verlooprand */
.im-a-rand { position: relative; background: var(--surface-lowest); color: var(--primary); border: 2px solid transparent; background: linear-gradient(var(--surface-lowest), var(--surface-lowest)) padding-box, ${glansrand("--im-a-hoek")} border-box; animation: im-a-draai 4s linear 2; }
@keyframes im-a-draai { to { --im-a-hoek: 360deg; } }
/* Knop: glans */
.im-a-glans { position: relative; overflow: hidden; background: linear-gradient(135deg, var(--primary), var(--secondary)); color: #fff; }
.im-a-glans::after { content: ""; position: absolute; inset: 0; background: linear-gradient(100deg, transparent 30%, rgba(255,255,255,.35) 50%, transparent 70%); transform: translateX(-120%); }
.im-a-glans:hover::after, .im-a-glans:focus-visible::after { animation: im-a-veeg .8s ease-out; }
@keyframes im-a-veeg { to { transform: translateX(120%); } }
/* Knop: bevestiging met vinkje */
.im-a-vink { position: relative; background: var(--primary); color: #fff; min-width: 170px; transition: background .3s; }
.im-a-vink .im-a-v { display: inline-block; width: 16px; height: 16px; transform: scale(0); transition: transform .35s cubic-bezier(.3,1.6,.5,1); }
.im-a-vink[aria-pressed="true"] { background: var(--succes-tekst); }
.im-a-vink[aria-pressed="true"] .im-a-v { transform: scale(1); }
.im-a-vink .im-a-uit, .im-a-vink[aria-pressed="true"] .im-a-aan-t { display: inline; }
.im-a-vink .im-a-aan-t, .im-a-vink[aria-pressed="true"] .im-a-uit { display: none; }
/* Kaart */
.im-a-kaart { width: 100%; max-width: 280px; padding: 18px; border-radius: 12px; border: 1px solid var(--outline-variant); background: var(--surface-lowest); position: relative; overflow: hidden; }
.im-a-kaart h4 { margin: 0 0 4px; font-size: .82rem; color: var(--on-surface-variant); font-weight: 600; }
.im-a-kaart .im-a-groot { font-size: 1.5rem; font-weight: 700; color: var(--on-surface); white-space: nowrap; }
/* Lichtvlek alleen bij aanwijzen, focus of tik; in rust geen vlek. */
.im-a-kaart-spot::before { content: ""; position: absolute; inset: 0; pointer-events: none; opacity: 0; transition: opacity .3s cubic-bezier(.2,.8,.2,1); background: radial-gradient(220px circle at var(--mx) var(--my), rgba(0,81,213,.08), transparent 65%); }
.im-a-kaart-spot:hover::before, .im-a-kaart-spot:focus-within::before, .im-a-kaart-spot:active::before { opacity: 1; }
.im-a-glas { background: linear-gradient(140deg, rgba(255,255,255,.75), rgba(255,255,255,.45)); border-color: rgba(255,255,255,.8); }
.im-a-aurora { position: absolute; inset: -40%; z-index: -1; background: conic-gradient(from 0deg, #c7d7ff, #e3d9ff, #cdeaff, #c7d7ff); filter: blur(30px); animation: im-a-tol 10s ease-in-out 1; }
@keyframes im-a-tol { to { transform: rotate(360deg); } }
.im-a-podium-glas { position: relative; isolation: isolate; width: 100%; display: flex; justify-content: center; padding: 10px; border-radius: 12px; overflow: hidden; }
/* Kaartrand: in rust een gewone rand van 1 px; het lichtpunt loopt twee keer rond en dooft dan uit. */
.im-a-kaart-rand { --im-a-loper: var(--outline-variant); border-color: transparent; background: linear-gradient(var(--surface-lowest), var(--surface-lowest)) padding-box, conic-gradient(from var(--im-a-hoek), var(--outline-variant) 60%, var(--im-a-loper) 70%, var(--outline-variant) 80%) border-box; animation: im-a-scan 8s linear 1; }
@keyframes im-a-scan { 0%, 85% { --im-a-loper: var(--secondary); } 100% { --im-a-hoek: 720deg; --im-a-loper: var(--outline-variant); } }
.im-a-sparkline { display: block; margin-top: 8px; max-width: 100%; height: auto; }
.im-a-sparkline path { stroke-dasharray: 200; stroke-dashoffset: 200; animation: im-a-teken 1.6s ease-out forwards; }
@keyframes im-a-teken { to { stroke-dashoffset: 0; } }
/* Invoerveld */
.im-a-veld { position: relative; }
.im-a-veld .input { position: relative; z-index: 1; background: var(--surface-lowest); }
.im-a-ring { position: absolute; inset: -3px; border-radius: 9px; background: ${glansrand("--im-a-hoek")}; opacity: 0; transform: scale(.97); transition: opacity .25s, transform .25s; }
/* De ring draait alleen bij focus, en dan één keer; zonder focus loopt er niets. */
.im-a-veld:focus-within .im-a-ring { opacity: 1; transform: scale(1); animation: im-a-draai 1.6s cubic-bezier(.2,.8,.2,1) 1; }
.im-a-veld .input:focus-visible { outline: 2px solid #fff; outline-offset: -3px; }
.im-a-zwevend { position: relative; }
.im-a-zwevend .input { padding-top: 16px; min-height: 52px; }
.im-a-zwevend label { position: absolute; left: 12px; top: 16px; pointer-events: none; color: var(--on-surface-variant); font-weight: 500; transform-origin: left top; transition: transform .2s; }
.im-a-zwevend .input:focus + label, .im-a-zwevend .input:not(:placeholder-shown) + label { transform: translateY(-10px) scale(.78); color: var(--primary); }
.im-a-lijn { position: relative; }
.im-a-lijn::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: linear-gradient(90deg, var(--primary), var(--secondary)); transform: scaleX(0); transition: transform .3s; }
.im-a-lijn:focus-within::after { transform: scaleX(1); }
/* Keuzelijst */
.im-a-keuze { display: grid; gap: 6px; width: 100%; max-width: 280px; }
.im-a-optie { position: relative; overflow: hidden; display: flex; justify-content: space-between; align-items: center; min-height: 44px; padding: 0 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); color: var(--on-surface); font: inherit; cursor: pointer; text-align: left; transition: transform .15s; }
.im-a-optie:hover { transform: translateX(3px); }
.im-a-optie:focus-visible { outline: 2px solid var(--secondary); outline-offset: 1px; }
.im-a-optie[aria-checked="true"] { border-color: var(--primary); background: var(--surface-low); font-weight: 600; }
.im-a-optie .im-a-stip { width: 10px; height: 10px; border-radius: 50%; background: var(--primary); transform: scale(0); transition: transform .3s cubic-bezier(.3,1.6,.5,1); }
.im-a-optie[aria-checked="true"] .im-a-stip { transform: scale(1); }
.im-a-optie .im-a-stip { flex: none; margin-left: 8px; }
.im-a-select { position: relative; }
.im-a-select select { appearance: none; padding-right: 36px; }
.im-a-select::after { content: ""; position: absolute; right: 14px; top: 50%; width: 8px; height: 8px; border: solid var(--primary); border-width: 0 2px 2px 0; transform: translateY(-70%) rotate(45deg); transition: transform .25s; pointer-events: none; }
.im-a-select:focus-within::after { transform: translateY(-30%) rotate(225deg); }
/* Veldfout */
.im-a-fout .input { border-color: var(--error); }
.im-a-fout.im-a-schud .input { animation: im-a-schud .4s; }
@keyframes im-a-schud { 20%,60% { transform: translateX(-4px); } 40%,80% { transform: translateX(4px); } }
.im-a-foutt { display: flex; gap: 6px; align-items: flex-start; min-width: 0; color: var(--error); font-size: .8rem; font-weight: 600; }
.im-a-foutt .im-a-ico { flex: none; margin-top: 1px; width: 18px; height: 18px; border-radius: 50%; background: var(--error); color: #fff; display: grid; place-items: center; font-size: .7rem; }
.im-a-foutt > span:last-child { min-width: 0; overflow-wrap: break-word; }
.im-a-type { clip-path: inset(0 100% 0 0); animation: im-a-typ 1.2s steps(30) .2s forwards; }
@keyframes im-a-typ { to { clip-path: inset(0 0 0 0); } }
.im-a-opgelost .input { border-color: var(--succes-tekst); }
.im-a-opgelost .im-a-foutt { color: var(--succes-tekst); }
.im-a-opgelost .im-a-ico { background: var(--succes-tekst); animation: im-a-plop .45s cubic-bezier(.3,1.6,.5,1); }
@keyframes im-a-plop { from { transform: scale(0); } }
/* Percentage (en optellend groot percentage) */
.im-a-saldo { font-size: 1.8rem; font-weight: 700; color: var(--on-surface); }

.im-a-donut { width: 96px; height: 96px; border-radius: 50%; display: grid; place-items: center; background: conic-gradient(var(--primary) var(--im-a-vul), var(--surface-container) 0); animation: im-a-vul 1.4s ease-out forwards; }
.im-a-donut span { width: 74px; height: 74px; border-radius: 50%; background: var(--surface-lowest); display: grid; place-items: center; font-weight: 700; }
@keyframes im-a-vul { to { --im-a-vul: var(--doel); } }
.im-a-vloei { position: relative; width: 100%; max-width: 260px; height: 28px; border-radius: 14px; background: var(--surface-container); overflow: hidden; }
.im-a-vloei i { position: absolute; inset: 0; transform-origin: left; transform: scaleX(.68); background: linear-gradient(90deg, var(--primary), var(--secondary)); animation: im-a-groeix 1.2s ease-out both; }
.im-a-vloei i::after { content: ""; position: absolute; inset: 0; background: linear-gradient(100deg, transparent 30%, rgba(255,255,255,.3) 50%, transparent 70%); animation: im-a-veegl 2.4s linear 2; }
@keyframes im-a-veegl { from { transform: translateX(-100%); } to { transform: translateX(100%); } }
@keyframes im-a-groeix { from { transform: scaleX(0); } }
.im-a-vloei b { position: absolute; inset: 0; display: grid; place-items: center; color: #fff; font-size: .8rem; z-index: 1; }
/* Statuslabel */
.im-a-adem { position: relative; padding-left: 20px; }
.im-a-adem::before, .im-a-adem::after { content: ""; position: absolute; left: 7px; top: 50%; width: 7px; height: 7px; margin-top: -3.5px; border-radius: 50%; background: currentColor; }
/* Decoratief: elke stip pulseert twee keer bij in beeld komen en staat dan stil (WCAG 2.2.2). */
.im-a-adem::after { animation: im-a-adem 2s ease-out 2; }
@keyframes im-a-adem { from { transform: scale(1); opacity: .6; } to { transform: scale(3); opacity: 0; } }
.im-a-chip { padding: 4px 10px; border-radius: 999px; font-size: .75rem; transition: transform .2s; }
.im-a-chip:hover { transform: translateY(-2px); }
.im-a-schuif { position: relative; overflow: hidden; }
.im-a-schuif::after { content: ""; position: absolute; inset: 0; background: linear-gradient(100deg, transparent 35%, rgba(255,255,255,.7) 50%, transparent 65%); animation: im-a-veegl 2.2s linear infinite; }
/* Melding */
.im-a-mld { width: 100%; max-width: 320px; display: grid; grid-template-columns: auto 1fr; gap: 10px; position: relative; overflow: hidden; animation: im-a-in .5s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-a-in { from { transform: translateY(10px); opacity: 0; } }
.im-a-mld strong { display: block; }
.im-a-mld > div { min-width: 0; overflow-wrap: break-word; }
/* Melding: kritiek met accentrand die vanaf boven groeit */
.im-a-mld-k { padding-left: 18px; }
.im-a-mld-k::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 4px; background: linear-gradient(var(--kritiek-tekst), #e0787a); transform-origin: top; animation: im-a-groei .6s .15s cubic-bezier(.2,.8,.2,1) both; }
.im-a-mld-k .im-a-mico { border-radius: 7px; }
.im-a-mld-k .btn { margin-top: 8px; min-height: 44px; }
.im-a-mld-k .btn:focus-visible { outline: 3px solid var(--kritiek-tekst); outline-offset: 2px; }
@keyframes im-a-groei { from { transform: scaleY(0); } }
.im-a-mld .im-a-mico { width: 26px; height: 26px; border-radius: 50%; display: grid; place-items: center; font-weight: 700; background: currentColor; }
.im-a-mld .im-a-mico span { color: #fff; }
.im-a-tijd { position: absolute; left: 0; bottom: 0; height: 3px; width: 100%; background: currentColor; opacity: .5; transform-origin: left; animation: im-a-krimp 6s linear both; }
@keyframes im-a-krimp { from { transform: scaleX(1); } to { transform: scaleX(0); } }
.im-a-feest { position: absolute; top: 14px; left: 22px; width: 4px; height: 4px; border-radius: 50%; background: currentColor; opacity: 0; animation: im-a-vonk 2.4s ease-out 2; }
.im-a-feest:nth-child(2) { --dx: 18px; --dy: -14px; } .im-a-feest:nth-child(3) { --dx: -16px; --dy: -12px; animation-delay: .1s; } .im-a-feest:nth-child(4) { --dx: 14px; --dy: 16px; animation-delay: .2s; } .im-a-feest:nth-child(5) { --dx: -12px; --dy: 14px; animation-delay: .15s; }
@keyframes im-a-vonk { 0% { transform: translate(0,0); opacity: 1; } 35%,100% { transform: translate(var(--dx), var(--dy)); opacity: 0; } }
/* Toestanden */
.im-a-skelet { width: 100%; max-width: 280px; display: grid; gap: 8px; }
.im-a-skelet i { display: block; height: 12px; border-radius: 6px; background: var(--surface-container); position: relative; overflow: hidden; }
.im-a-skelet i::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, transparent, rgba(255,255,255,.8), transparent); animation: im-a-veegl 1.4s linear infinite; }
.im-a-leeg { text-align: center; display: grid; gap: 8px; justify-items: center; }
.im-a-map { width: 56px; height: 44px; border-radius: 8px; background: linear-gradient(var(--surface-high), var(--surface-container)); border: 1px solid var(--outline-variant); animation: im-a-zweef 3s ease-in-out 2; }
@keyframes im-a-zweef { 50% { transform: translateY(-5px); } }
.im-a-laad { display: inline-flex; gap: 6px; }
.im-a-laad i { width: 9px; height: 9px; border-radius: 50%; background: var(--primary); animation: im-a-stuit 1s ease-in-out infinite; }
.im-a-laad i:nth-child(2) { animation-delay: .15s; } .im-a-laad i:nth-child(3) { animation-delay: .3s; }
@keyframes im-a-stuit { 50% { transform: translateY(-7px); opacity: .5; } }
.im-a-gelukt { display: grid; justify-items: center; gap: 6px; color: var(--succes-tekst); font-weight: 600; }
.im-a-gelukt svg circle { stroke-dasharray: 126; stroke-dashoffset: 126; animation: im-a-teken 1s ease-out forwards; }
.im-a-gelukt svg path { stroke-dasharray: 30; stroke-dashoffset: 30; animation: im-a-teken .5s .8s ease-out forwards; }
@media (prefers-reduced-motion: reduce) {
  .im-a-donut { --im-a-vul: var(--doel); }
  .im-a-type { clip-path: none; }
  .im-a-sparkline path, .im-a-gelukt svg circle, .im-a-gelukt svg path { stroke-dashoffset: 0; }
  .im-a-feest { display: none; }
}
`;

export const js = `
(() => {
  // Keuzelijst: optiekaarten als radiogroep, met klik en pijltoetsen (event delegation, geen inline handlers).
  const kies = (knop) => {
    const groep = knop.closest("[data-im-a-radio]");
    groep.querySelectorAll("[role=radio]").forEach((b) => {
      const aan = b === knop;
      b.setAttribute("aria-checked", String(aan));
      b.tabIndex = aan ? 0 : -1;
    });
  };
  document.addEventListener("click", (e) => {
    const knop = e.target.closest && e.target.closest("[data-im-a-radio] [role=radio]");
    if (knop) kies(knop);
  });
  document.addEventListener("keydown", (e) => {
    const knop = e.target.closest && e.target.closest("[data-im-a-radio] [role=radio]");
    if (!knop || !["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"].includes(e.key)) return;
    e.preventDefault();
    const alle = [...knop.closest("[data-im-a-radio]").querySelectorAll("[role=radio]")];
    const stap = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
    const volgende = alle[(alle.indexOf(knop) + stap + alle.length) % alle.length];
    kies(volgende); volgende.focus();
  });
  // Veldfout: controle bij verlaten; bij een fout schudt het veld en wordt de melding opnieuw getypt.
  document.querySelectorAll("[data-im-a-iban]").forEach((veld) => {
    const inp = veld.querySelector("input"), msg = veld.querySelector(".im-a-melding"), t = msg.querySelector(".im-a-t");
    const check = () => {
      const v = inp.value.replace(/\\s+/g, "").toUpperCase();
      const ok = /^NL\\d{2}[A-Z]{4}\\d{10}$/.test(v);
      veld.classList.toggle("im-a-opgelost", ok);
      inp.setAttribute("aria-invalid", String(!ok));
      t.textContent = ok ? "IBAN-formaat klopt." : "Een Nederlands IBAN heeft 18 tekens, bijvoorbeeld NL91 ABNA 0417 1643 00.";
      msg.querySelector(".im-a-ico").textContent = ok ? "\\u2713" : "!";
      t.classList.remove("im-a-type"); void t.offsetWidth; t.classList.add("im-a-type");
      if (!ok) { veld.classList.remove("im-a-schud"); void veld.offsetWidth; veld.classList.add("im-a-schud"); }
    };
    inp.addEventListener("blur", check);
  });
})();
`;

const vinkSvg = `<svg class="im-a-v" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3 3 7-7" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

export const varianten = {
  knop: [
    variant("Spotlight en magneet", `<button type="button" class="btn im-a-spot" data-im-spot data-im-magneet="6" data-im-rimpel>Factuur opslaan</button>`,
      "Een zachte lichtvlek volgt de cursor en de knop trekt licht mee. Voor de ene primaire actie op een scherm."),
    variant("Draaiende verlooprand", `<button type="button" class="btn im-a-rand">Btw-aangifte voorbereiden</button>`,
      "Een rand die bij in beeld komen twee keer rustig rondloopt en dan stilstaat, vraagt aandacht zonder kleurvlak. Voor een aanbevolen volgende stap."),
    variant("Glansveeg", `<button type="button" class="btn im-a-glans" data-im-rimpel>Betaling klaarzetten</button>`,
      "Een lichtstreep veegt eenmalig over de knop bij hover of focus. Geschikt voor knoppen in een kaart of kop."),
    variant("Bevestiging met vinkje", `<button type="button" class="btn im-a-vink" aria-pressed="false" data-im-wissel>${vinkSvg}<span class="im-a-uit">Boeking goedkeuren</span><span class="im-a-aan-t">Goedgekeurd</span></button>`,
      "Na klikken verschijnt een vinkje en wordt de knop groen; de tekst verandert mee, dus het effect is niet alleen beweging."),
  ],
  kaart: [
    variant("Kantelende kaart met spotlight", `<article class="im-a-kaart im-a-kaart-spot" data-im-tilt="5" data-im-spot><h4>Omzet november</h4><div class="im-a-groot im-a-num" data-im-tel="48215.40">€ 48.215,40</div><span class="im-a-hulp">+6,2% ten opzichte van oktober</span></article>`,
      "Lichte 3D-kanteling en een zachte lichtvlek onder de cursor of vinger, alleen bij aanwijzen; het bedrag telt op bij in beeld komen. Voor kerncijferkaarten op het dashboard."),
    variant("Glas op aurora", `<div class="im-a-podium-glas"><span class="im-a-aurora" aria-hidden="true"></span><article class="im-a-kaart im-a-glas"><h4>Banksaldo zakelijk</h4><div class="im-a-groot im-a-num">€ 12.450,00</div><span class="im-a-hulp">Bijgewerkt om 09:12</span></article></div>`,
      "Een matglazen kaart op een kleurveld dat bij in beeld komen één keer langzaam draait. Spaarzaam gebruiken, bijvoorbeeld als welkomstkaart."),
    variant("Scannende rand met sparkline", `<article class="im-a-kaart im-a-kaart-rand"><h4>Openstaande debiteuren</h4><div class="im-a-groot im-a-num">€ 7.980,25</div><svg class="im-a-sparkline" width="200" height="36" viewBox="0 0 200 36" role="img" aria-label="Verloop laatste 6 maanden, dalend"><path d="M0 8 L40 12 L80 10 L120 20 L160 24 L200 30" fill="none" stroke="#0051d5" stroke-width="2.5" stroke-linecap="round"/></svg></article>`,
      "Een lichtpunt loopt twee keer langs de gewone rand en dooft uit; de lijn tekent zichzelf. Voor een kaart met net bijgewerkte gegevens."),
  ],
  invoerveld: [
    variant("Verloopring bij focus", `<div class="im-a-kol"><label for="im-a-iv1">Omschrijving</label><div class="im-a-veld"><span class="im-a-ring" aria-hidden="true"></span><input id="im-a-iv1" class="input" placeholder="Bijv. kantoorartikelen"></div></div>`,
      "Bij focus groeit een verlooprand om het veld die één keer meedraait. Geschikt voor het eerste veld van een formulier."),
    variant("Zwevend label", `<div class="im-a-kol"><div class="im-a-zwevend"><input id="im-a-iv2" class="input" placeholder=" "><label for="im-a-iv2">Naam relatie</label></div><span class="im-a-hulp">Het label schuift omhoog en blijft zichtbaar.</span></div>`,
      "Het label schuift bij focus of invoer naar boven en blijft leesbaar. Voor compacte formulieren."),
    variant("Groeiende onderlijn", `<div class="im-a-kol"><label for="im-a-iv3">Kenmerk</label><div class="im-a-lijn"><input id="im-a-iv3" class="input" placeholder="2026-0142"></div></div>`,
      "Een onderlijn groeit vanuit links bij focus. Rustige variant voor lange formulieren."),
  ],
  keuzelijst: [
    variant("Optiekaarten met stip", `<div class="im-a-keuze" role="radiogroup" data-im-a-radio aria-label="Btw-tarief"><button type="button" role="radio" aria-checked="true" tabindex="0" class="im-a-optie" data-im-rimpel>21% hoog tarief<span class="im-a-stip" aria-hidden="true"></span></button><button type="button" role="radio" aria-checked="false" tabindex="-1" class="im-a-optie" data-im-rimpel>9% laag tarief<span class="im-a-stip" aria-hidden="true"></span></button><button type="button" role="radio" aria-checked="false" tabindex="-1" class="im-a-optie" data-im-rimpel>0% / verlegd<span class="im-a-stip" aria-hidden="true"></span></button></div>`,
      "Grote keuzevlakken met een verende stip en rimpel; kiezen met klik of pijltoetsen. Voor drie tot vijf opties; de keuze is ook zichtbaar aan rand en vet."),
    variant("Draaiende pijl", `<div class="im-a-kol"><label for="im-a-kl2">Grootboekrekening</label><div class="im-a-select"><select id="im-a-kl2" class="input"><option>6100 Huur bedrijfspand</option><option>6200 Kantoorbehoeften en schrijfgerei</option><option>6700 Autokosten - brandstof/laden</option></select></div></div>`,
      "Een native keuzelijst waarvan de pijl bij focus draait. Behoudt alle toegankelijkheid van select."),
  ],
  veldfout: [
    variant("Schudden en getypte melding", `<div class="im-a-kol im-a-fout" data-im-a-iban><label for="im-a-vf1">IBAN</label><input id="im-a-vf1" class="input" value="NL91 ABNA 0417" aria-invalid="true" aria-describedby="im-a-vf1m"><div id="im-a-vf1m" class="im-a-foutt im-a-melding" role="alert"><span class="im-a-ico" aria-hidden="true">!</span><span class="im-a-t im-a-type">Een Nederlands IBAN heeft 18 tekens.</span></div></div>`,
      "Bij verlaten van het veld schudt het kort bij een fout en wordt de melding opnieuw getypt; lange tekst breekt af binnen de kaart. Bij een geldig IBAN wordt het groen met vinkje. Probeer NL91 ABNA 0417 1643 00."),
    variant("Opgelost", `<div class="im-a-kol im-a-fout im-a-opgelost"><label for="im-a-vf2">Btw-nummer</label><input id="im-a-vf2" class="input" value="NL001234567B01" aria-describedby="im-a-vf2m"><div id="im-a-vf2m" class="im-a-foutt" role="status"><span class="im-a-ico" aria-hidden="true">✓</span><span>Formaat klopt.</span></div></div>`,
      "Als de fout verholpen is, springt een groen vinkje in beeld. Bevestigt herstel zonder extra melding."),
  ],
  percentage: [
    variant("Vullende ring", `<div class="im-a-donut" style="--doel:72%" role="img" aria-label="72 procent afgeletterd"><span class="im-a-num">72%</span></div>`,
      "De ring vult zich tot het percentage via een geanimeerde eigenschap. Voor voortgang zoals afletteren."),
    variant("Vloeibare balk", `<div class="im-a-vloei" role="progressbar" aria-valuenow="68" aria-valuemin="0" aria-valuemax="100" aria-label="Budget gebruikt"><i></i><b class="im-a-num">68%</b></div>`,
      "Een balk die groeit met een lichtstroom erin. Voor budgetten en quota."),
    variant("Optellend percentage", `<span class="im-a-saldo im-a-num" data-im-tel="21.00" data-im-prefix="">21,00</span><span class="im-a-saldo">%</span>`,
      "Het percentage telt op met twee decimalen. Voor een uitgelicht tarief of marge."),
  ],
  statuslabel: [
    variant("Ademende stip", `<span class="badge badge-succes im-a-adem">Gesynchroniseerd</span><span class="badge badge-aandacht im-a-adem">Wacht op akkoord</span><span class="badge badge-kritiek im-a-adem">Te laat</span>`,
      "Een stip met een rustige puls die bij in beeld komen twee keer klopt en dan stilstaat. De tekst blijft de betekenis dragen."),
    variant("Zwevende chips", `<span class="badge badge-info im-a-chip">Concept</span><span class="badge badge-succes im-a-chip">Betaald</span><span class="badge badge-neutraal im-a-chip">Gearchiveerd</span>`,
      "Chips komen licht omhoog bij hover. Voor klikbare filters met status."),
    variant("Bezig-glans", `<span class="badge badge-info im-a-schuif" role="status">Bezig met importeren</span>`,
      "Een lichtveeg over het label geeft aan dat een proces loopt."),
  ],
  melding: [
    variant("Inschuiven met tijdbalk", `<div class="alert alert-info im-a-mld" role="status"><span class="im-a-mico" aria-hidden="true"><span>i</span></span><div><strong>Bankafschrift ingelezen</strong><p>34 mutaties staan klaar om te beoordelen.</p></div><span class="im-a-tijd" aria-hidden="true"></span></div>`,
      "Schuift zacht in; een dunne balk toont hoe lang een tijdelijke melding zichtbaar blijft."),
    variant("Succes met vonkjes", `<div class="alert alert-succes im-a-mld" role="status"><span class="im-a-mico" aria-hidden="true"><span>✓</span></span><span class="im-a-feest" aria-hidden="true"></span><span class="im-a-feest" aria-hidden="true"></span><span class="im-a-feest" aria-hidden="true"></span><span class="im-a-feest" aria-hidden="true"></span><div><strong>Aangifte klaar voor verzending</strong><p>Alle 21 controlepunten zijn doorlopen.</p></div></div>`,
      "Een klein vonkenfeest rond het vinkje bij een mijlpaal. Alleen voor echte afronding, niet bij elke opslag."),
    variant("Kritiek met accentrand", `<div class="alert alert-kritiek im-a-mld im-a-mld-k" role="alert"><span class="im-a-mico" aria-hidden="true"><span>!</span></span><div><strong>ICP-totaal wijkt af van rubriek 3b</strong><p>Verschil €&nbsp;120,00. Verzenden is geblokkeerd.</p><button type="button" class="btn btn-danger">Verschil bekijken</button></div></div>`,
      "Een rode accentrand groeit van boven naar beneden en het pictogram staat in een gevuld vlak; geen knipperen. Rol alert, met één herstelactie."),
  ],
  toestanden: [
    variant("Laden met skelet", `<div class="im-a-skelet" role="status" aria-label="Gegevens laden"><i style="width:60%"></i><i></i><i style="width:80%"></i><div class="im-a-laad" aria-hidden="true"><i></i><i></i><i></i></div></div>`,
      "Skeletregels met een lichtveeg en springende stippen. De rol status meldt het laden."),
    variant("Lege toestand", `<div class="im-a-leeg"><span class="im-a-map" aria-hidden="true"></span><strong>Nog geen facturen</strong><span class="im-a-hulp">Maak je eerste factuur of importeer een overzicht.</span><button type="button" class="btn im-a-spot" data-im-spot>Nieuwe factuur</button></div>`,
      "Een mapje dat bij in beeld komen even zweeft maakt de lege toestand vriendelijk, met één duidelijke actie."),
    variant("Gelukt", `<div class="im-a-gelukt" role="status"><svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20" fill="none" stroke="currentColor" stroke-width="3"/><path d="M15 24l6 6 12-12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>Periode november afgesloten</div>`,
      "De cirkel en het vinkje tekenen zichzelf. Voor de afronding van een belangrijke stap."),
  ],
};
