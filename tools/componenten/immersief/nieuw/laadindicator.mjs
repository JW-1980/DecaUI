// Component Laadindicator in packages/ui (packages/ui/src/componenten/Laadindicator.tsx, gebouwd 30-11-2026); de toestanden en varianten hieronder zijn het ontwerp.
// Ontwerpverkenning (status ONTWERP), geen implementatie in packages/ui (CLAUDE.md §2.1, §4.12).
// Een eindeloze animatie is hier toegestaan omdat zij de toestand "bezig" toont; alleen transform en opacity, rustig.
import { variant, staat } from "../runtime.mjs";

export const css = `
.nw-laadindicator { --nw-ld: 20px; display: inline-flex; align-items: center; gap: 8px; max-width: 100%; color: var(--primary); font-size: .9rem; line-height: 1.3; }
.nw-laadindicator-ring { flex: none; background: var(--surface-lowest); box-sizing: border-box; width: var(--nw-ld); height: var(--nw-ld); border-radius: 50%; border: 2px solid var(--surface-high); border-top-color: currentColor; animation: nw-laadindicator-draai .8s linear infinite; }
.nw-laadindicator-tekst { min-width: 0; color: var(--on-surface); overflow-wrap: break-word; }
.nw-laadindicator-sr { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
.nw-laadindicator-klein { --nw-ld: 14px; }
.nw-laadindicator-groot { --nw-ld: 40px; }
.nw-laadindicator-groot .nw-laadindicator-ring { border-width: 3px; }
.nw-laadindicator-gedempt { color: var(--on-surface-variant); }
.nw-laadindicator-op-primair { color: #fff; }
.nw-laadindicator-op-primair .nw-laadindicator-ring { border-color: rgba(255, 255, 255, .35); border-top-color: #fff; }
@keyframes nw-laadindicator-draai { to { transform: rotate(360deg); } }
/* minder beweging: een vaste weglatingstekens in plaats van een draaiende ring; de zichtbare tekst blijft staan */
.nw-laadindicator-stil .nw-laadindicator-ring, .nw-laadindicator-stil.nw-laadindicator-ring { animation: none; width: auto; height: auto; border: 0; border-radius: 0; }
.nw-laadindicator-stil .nw-laadindicator-ring::before { content: "\\2026"; font-weight: 700; letter-spacing: .05em; }
@media (prefers-reduced-motion: reduce) {
  .nw-laadindicator-ring { animation: none; width: auto; height: auto; border: 0; border-radius: 0; }
  .nw-laadindicator-ring::before { content: "\\2026"; font-weight: 700; letter-spacing: .05em; }
}
/* vertraagd tonen: pas na 400 ms zichtbaar, zodat een snelle taak niet knippert */
.nw-laadindicator-vertraagd { opacity: 0; animation: nw-laadindicator-in .25s .4s ease-out forwards; }
@keyframes nw-laadindicator-in { to { opacity: 1; } }
.nw-laadindicator-knoprij { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 12px; }
.nw-laadindicator-demo { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.nw-laadindicator-plek { display: flex; align-items: center; min-height: 28px; padding: 8px 12px; border: 1px dashed var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); }
.nw-laadindicator-plek:empty::before { content: "Hier verschijnt de indicator"; font-size: .84rem; color: var(--on-surface-variant); }
.nw-laadindicator-uitslag { margin: 0; font-size: .84rem; color: var(--on-surface-variant); overflow-wrap: break-word; }
.nw-laadindicator-rijen { display: flex; flex-direction: column; gap: 10px; width: 100%; margin: 0; padding: 0; list-style: none; }
.nw-laadindicator-rijen li { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 6px 12px; min-height: 44px; padding: 8px 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); font-size: .9rem; }
.nw-laadindicator-app { width: 100%; border: 1px solid var(--outline-variant); border-radius: 10px; overflow: hidden; background: var(--surface); }
.nw-laadindicator-app-kop { display: flex; align-items: center; gap: 10px; padding: 8px 12px; border-bottom: 1px solid var(--outline-variant); background: var(--surface-lowest); font-size: .82rem; font-weight: 600; color: var(--primary); }
.nw-laadindicator-app-kop span:last-child { margin-left: auto; font-weight: 400; color: var(--on-surface-variant); }
.nw-laadindicator-app-lijf { display: grid; place-items: center; min-height: 190px; padding: 20px 16px; }
.nw-laadindicator-groot-blok { display: flex; flex-direction: column; align-items: center; gap: 12px; text-align: center; }
.nw-laadindicator-groot-blok p { margin: 0; font-size: .84rem; color: var(--on-surface-variant); }
.nw-laadindicator-kaart { display: flex; flex-direction: column; gap: 12px; width: 100%; padding: 16px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
.nw-laadindicator-kaart h4 { margin: 0; font-size: .95rem; }
.nw-laadindicator-kaart-midden { display: grid; place-items: center; min-height: 120px; }
.nw-laadindicator-tel { width: 100%; max-width: 300px; margin: 0 auto; border: 1px solid var(--outline-variant); border-radius: 22px; background: var(--surface); overflow: hidden; }
.nw-laadindicator-tel .nw-laadindicator-app-lijf { min-height: 220px; }
/* varianten: gemeenschappelijk */
.im-x-laadindicator-vak { width: 100%; max-width: 360px; min-width: 0; }
.im-x-laadindicator-vak :focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.im-x-laadindicator-sr { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
.im-x-laadindicator-midden { display: flex; flex-direction: column; align-items: center; gap: 12px; text-align: center; padding: 8px 0; }
.im-x-laadindicator-midden p { margin: 0; font-size: .9rem; color: var(--on-surface); overflow-wrap: break-word; }
.im-x-laadindicator-midden small { display: block; margin-top: 2px; font-size: .78rem; color: var(--on-surface-variant); }
@keyframes im-x-laadindicator-draai { to { transform: rotate(360deg); } }
/* 1 zachte staart */
.im-x-laadindicator-boog { display: block; flex: none; width: 48px; height: 48px; border-radius: 50%; background: conic-gradient(from 0deg, rgba(49, 107, 243, 0), #316bf3); -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 5px), #000 calc(100% - 4px)); mask: radial-gradient(farthest-side, transparent calc(100% - 5px), #000 calc(100% - 4px)); animation: im-x-laadindicator-draai 1.05s linear infinite; }
/* 2 stippen in een assistentbel */
.im-x-laadindicator-bel { display: flex; align-items: center; gap: 12px; padding: 10px 14px; border: 1px solid #c9d6f5; border-radius: 16px 16px 16px 4px; background: linear-gradient(180deg, #f6f8ff, #fff); }
.im-x-laadindicator-stippen { display: inline-flex; gap: 5px; align-items: center; height: 20px; }
.im-x-laadindicator-stippen i { display: block; width: 8px; height: 8px; border-radius: 50%; background: #316bf3; animation: im-x-laadindicator-golf 1.2s ease-in-out infinite; }
.im-x-laadindicator-stippen i:nth-child(2) { animation-delay: .15s; }
.im-x-laadindicator-stippen i:nth-child(3) { animation-delay: .3s; }
@keyframes im-x-laadindicator-golf { 0%, 70%, 100% { transform: none; opacity: .4; } 35% { transform: translateY(-5px); opacity: 1; } }
.im-x-laadindicator-bel p { margin: 0; font-size: .86rem; overflow-wrap: break-word; min-width: 0; }
.im-x-laadindicator-bel small { display: block; color: var(--on-surface-variant); font-size: .76rem; }
/* 3 radar */
.im-x-laadindicator-radar { position: relative; flex: none; width: 56px; height: 56px; display: grid; place-items: center; }
.im-x-laadindicator-radar::before, .im-x-laadindicator-radar::after { content: ""; position: absolute; inset: 0; border: 1.5px solid #316bf3; border-radius: 50%; opacity: 0; animation: im-x-laadindicator-golfring 2.4s cubic-bezier(.2, .8, .2, 1) infinite; }
.im-x-laadindicator-radar::after { animation-delay: 1.2s; }
.im-x-laadindicator-radar b { width: 12px; height: 12px; border-radius: 50%; background: linear-gradient(135deg, #00288e, #316bf3); }
@keyframes im-x-laadindicator-golfring { 0% { transform: scale(.25); opacity: .6; } 100% { transform: scale(1); opacity: 0; } }
/* 4 paginabalk */
.im-x-laadindicator-pagina { position: relative; width: 100%; border: 1px solid var(--outline-variant); border-radius: 10px; overflow: hidden; background: var(--surface-lowest); }
.im-x-laadindicator-balkspoor { position: relative; height: 3px; overflow: hidden; background: var(--surface-container); }
.im-x-laadindicator-balk { position: absolute; inset: 0 auto 0 0; width: 40%; border-radius: 2px; background: linear-gradient(90deg, #00288e, #316bf3); animation: im-x-laadindicator-schuif 1.5s cubic-bezier(.45, .05, .25, 1) infinite; }
@keyframes im-x-laadindicator-schuif { from { transform: translateX(-100%); } to { transform: translateX(250%); } }
.im-x-laadindicator-paginakop { display: flex; justify-content: space-between; gap: 8px; padding: 8px 12px; font-size: .78rem; color: var(--on-surface-variant); border-bottom: 1px solid var(--outline-variant); }
.im-x-laadindicator-skelet { display: flex; flex-direction: column; gap: 10px; padding: 14px 12px 16px; }
.im-x-laadindicator-skelet i { display: block; height: 12px; border-radius: 6px; background: var(--surface-high); opacity: .7; }
.im-x-laadindicator-skelet i:nth-child(2) { width: 82%; } .im-x-laadindicator-skelet i:nth-child(3) { width: 64%; }
/* 5 knop die verandert */
.im-x-laadindicator-knop { position: relative; min-width: 232px; }
.im-x-laadindicator-wiel { position: absolute; left: 14px; top: 50%; width: 18px; height: 18px; margin-top: -9px; opacity: 0; transform: scale(.4); transition: transform .3s cubic-bezier(.2, .8, .2, 1), opacity .25s; }
.im-x-laadindicator-wiel::before { content: ""; position: absolute; inset: 0; box-sizing: border-box; border: 2px solid rgba(255, 255, 255, .35); border-top-color: #fff; border-radius: 50%; animation: im-x-laadindicator-draai .8s linear infinite; }
.im-x-laadindicator-knop[aria-busy="true"] .im-x-laadindicator-wiel { opacity: 1; transform: none; }
.im-x-laadindicator-knop[aria-busy="true"] { cursor: progress; }
.im-x-laadindicator-knop.im-x-laadindicator-klaar { background: var(--succes-tekst); }
.im-x-laadindicator-knop.im-x-laadindicator-klaar .im-x-laadindicator-wiel::before { animation: none; border: 0; content: "\\2713"; display: grid; place-items: center; font-weight: 700; color: #fff; }
.im-x-laadindicator-knop.im-x-laadindicator-klaar .im-x-laadindicator-wiel { opacity: 1; transform: none; }
/* 6 stappen */
.im-x-laadindicator-stappen { display: flex; flex-direction: column; gap: 6px; margin: 0; padding: 0; list-style: none; }
.im-x-laadindicator-stappen li { display: flex; align-items: center; gap: 12px; min-height: 40px; font-size: .88rem; color: var(--on-surface-variant); animation: im-x-laadindicator-tekst .4s calc(var(--i) * 1.4s) both; }
.im-x-laadindicator-icoon { position: relative; flex: none; width: 22px; height: 22px; }
.im-x-laadindicator-icoon > * { position: absolute; inset: 0; border-radius: 50%; }
.im-x-laadindicator-wacht { margin: 7px; inset: auto !important; width: 8px; height: 8px; background: var(--outline-variant); }
.im-x-laadindicator-wiel2 { box-sizing: border-box; background: var(--surface-lowest); border: 2px solid var(--surface-high); border-top-color: #316bf3; opacity: 0; animation: im-x-laadindicator-draai .8s linear infinite, im-x-laadindicator-aan .25s calc(var(--i) * 1.4s) forwards, im-x-laadindicator-uit .25s calc((var(--i) + 1) * 1.4s) forwards; }
.im-x-laadindicator-laatste .im-x-laadindicator-wiel2 { animation: im-x-laadindicator-draai .8s linear infinite, im-x-laadindicator-aan .25s calc(var(--i) * 1.4s) forwards; }
.im-x-laadindicator-vink { display: grid; place-items: center; opacity: 0; background: var(--succes-vlak); border: 1px solid var(--succes-rand); color: var(--succes-tekst); font-size: .7rem; font-weight: 700; animation: im-x-laadindicator-aan .3s calc((var(--i) + 1) * 1.4s) forwards; }
@keyframes im-x-laadindicator-aan { to { opacity: 1; } }
@keyframes im-x-laadindicator-uit { to { opacity: 0; } }
@keyframes im-x-laadindicator-tekst { from { opacity: .55; } to { opacity: 1; } }
.im-x-laadindicator-stappen li:not(.im-x-laadindicator-laatste) { color: var(--on-surface); }
/* 7 kaart vernieuwen */
.im-x-laadindicator-kaart { position: relative; overflow: hidden; padding: 14px 16px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
.im-x-laadindicator-inhoud { display: flex; flex-direction: column; gap: 4px; transition: opacity .35s, filter .35s; }
.im-x-laadindicator-inhoud strong { font-size: 1.4rem; font-variant-numeric: tabular-nums; white-space: nowrap; }
.im-x-laadindicator-bedrag { flex: none; white-space: nowrap; font-variant-numeric: tabular-nums; }
.im-x-laadindicator-inhoud span { font-size: .78rem; color: var(--on-surface-variant); }
.im-x-laadindicator-dek { position: absolute; inset: 0; display: grid; place-items: center; opacity: 0; pointer-events: none; transition: opacity .3s; background: rgba(255, 255, 255, .5); }
.im-x-laadindicator-kaart[aria-busy="true"] .im-x-laadindicator-inhoud { opacity: .4; filter: blur(1.5px); }
.im-x-laadindicator-kaart[aria-busy="true"] .im-x-laadindicator-dek { opacity: 1; }
.im-x-laadindicator-dek .im-x-laadindicator-boog { width: 32px; height: 32px; }
.im-x-laadindicator-voet { display: flex; align-items: center; flex-wrap: wrap; gap: 8px 12px; margin-top: 10px; }
.im-x-laadindicator-voet .btn { min-height: 44px; }
/* 8 trek om te vernieuwen */
.im-x-laadindicator-trek { --p: 0; position: relative; width: 100%; max-width: 280px; margin: 0 auto; border: 1px solid var(--outline-variant); border-radius: 22px; background: var(--surface); overflow: hidden; }
.im-x-laadindicator-trekkop { padding: 10px 14px; font-size: .8rem; font-weight: 600; color: var(--primary); border-bottom: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.im-x-laadindicator-trekvlak { position: relative; height: 170px; overflow: hidden; }
.im-x-laadindicator-trekbol { z-index: 1; position: absolute; left: 50%; top: 0; width: 32px; height: 32px; margin-left: -16px; display: grid; place-items: center; border: 1px solid #c9d6f5; border-radius: 50%; background: var(--surface-lowest); opacity: calc(var(--p) * 1); transform: translateY(calc(var(--p) * 58px - 30px)) scale(calc(.6 + var(--p) * .4)); }
.im-x-laadindicator-trekbol::before { content: ""; width: 16px; height: 16px; box-sizing: border-box; border: 2px solid var(--surface-high); border-top-color: #316bf3; border-radius: 50%; transform: rotate(calc(var(--p) * 270deg)); }
.im-x-laadindicator-trek.im-x-laadindicator-draait .im-x-laadindicator-trekbol::before { animation: im-x-laadindicator-draai .8s linear infinite; }
.im-x-laadindicator-treklijst { margin: 0; padding: 8px 12px; list-style: none; display: flex; flex-direction: column; gap: 6px; transform: translateY(calc(var(--p) * 58px)); transition: transform .35s cubic-bezier(.2, .8, .2, 1); font-size: .84rem; }
.im-x-laadindicator-treklijst li { display: flex; justify-content: space-between; gap: 8px; overflow-wrap: break-word; padding: 8px 10px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); }
.im-x-laadindicator-trekstuur { display: flex; flex-direction: column; gap: 4px; padding: 10px 14px 14px; border-top: 1px solid var(--outline-variant); background: var(--surface-lowest); font-size: .78rem; color: var(--on-surface-variant); }
.im-x-laadindicator-trekstuur input { width: 100%; min-height: 44px; margin: 0; accent-color: #316bf3; }
@media (prefers-reduced-motion: reduce) {
  .im-x-laadindicator-treklijst, .im-x-laadindicator-wiel { transition: none; }
  /* zonder animatie moet de eindtoestand zichtbaar zijn: vertraagd tonen en de stappen starten anders op opacity 0 */
  .nw-laadindicator-vertraagd { opacity: 1; animation: none; }
  .im-x-laadindicator-wiel2, .im-x-laadindicator-vink { opacity: 1; }
  .im-x-laadindicator-stappen li:not(.im-x-laadindicator-laatste) .im-x-laadindicator-wiel2 { opacity: 0; }
  .im-x-laadindicator-radar::before { opacity: .45; transform: scale(.7); }
}
`;

export const js = `(() => {
  // Vertraagd tonen: de indicator staat pas na 400 ms in beeld; een snelle taak laat niets knipperen.
  document.addEventListener("click", (e) => {
    const knop = e.target.closest && e.target.closest("[data-nw-ld-duur]");
    if (!knop) return;
    const demo = knop.closest(".nw-laadindicator-demo");
    const plek = demo.querySelector(".nw-laadindicator-plek");
    const uitslag = demo.querySelector(".nw-laadindicator-uitslag");
    if (demo.dataset.bezig) return;
    demo.dataset.bezig = "1";
    const duur = Number(knop.dataset.nwLdDuur);
    plek.innerHTML = '<span class="nw-laadindicator nw-laadindicator-vertraagd" role="status"><span class="nw-laadindicator-ring" aria-hidden="true"></span><span class="nw-laadindicator-tekst">Bezig met laden</span></span>';
    uitslag.textContent = "Taak loopt\\u2026";
    setTimeout(() => {
      plek.textContent = "";
      delete demo.dataset.bezig;
      uitslag.textContent = duur <= 400
        ? "Klaar na " + (duur / 1000).toLocaleString("nl-NL") + " s. De indicator is nooit getoond, dus er knipperde niets."
        : "Klaar na " + (duur / 1000).toLocaleString("nl-NL") + " s. De indicator verscheen na 0,4 s en bleef tot het einde.";
    }, duur);
  });
  // Variant 5: knop die bezig wordt en weer klaar is.
  document.addEventListener("click", (e) => {
    const knop = e.target.closest && e.target.closest(".im-x-laadindicator-knop");
    if (!knop || knop.getAttribute("aria-busy") === "true") return;
    const tekst = knop.querySelector(".im-x-laadindicator-knoptekst");
    const status = knop.parentElement.querySelector("[role=status]");
    knop.setAttribute("aria-busy", "true"); knop.classList.remove("im-x-laadindicator-klaar");
    tekst.textContent = "Bezig met opslaan\\u2026"; status.textContent = "Bezig met opslaan";
    knop._t = [setTimeout(() => {
      knop.removeAttribute("aria-busy"); knop.classList.add("im-x-laadindicator-klaar");
      tekst.textContent = "Opgeslagen"; status.textContent = "Opgeslagen";
      knop._t = [setTimeout(() => { knop.classList.remove("im-x-laadindicator-klaar"); tekst.textContent = "Concept opslaan"; status.textContent = ""; }, 1600)];
    }, 1800)];
  });
  // Variant 7: kaart vernieuwen met aria-busy.
  document.addEventListener("click", (e) => {
    const knop = e.target.closest && e.target.closest("[data-im-x-ld-vernieuw]");
    if (!knop) return;
    const kaart = knop.closest(".im-x-laadindicator-vak").querySelector(".im-x-laadindicator-kaart");
    if (kaart.getAttribute("aria-busy") === "true") return;
    const uitslag = knop.closest(".im-x-laadindicator-vak").querySelector(".im-x-laadindicator-stand");
    kaart.setAttribute("aria-busy", "true"); knop.disabled = true; uitslag.textContent = "Bezig met vernieuwen";
    kaart._t = setTimeout(() => { kaart.removeAttribute("aria-busy"); knop.disabled = false; uitslag.textContent = "Zojuist bijgewerkt"; }, 2200);
  });
  // Variant 8: een schuif als trekgebaar; op 100 begint het vernieuwen.
  document.addEventListener("input", (e) => {
    const veld = e.target.closest && e.target.closest(".im-x-laadindicator-trekstuur input");
    if (!veld) return;
    const trek = veld.closest(".im-x-laadindicator-trek");
    if (trek.classList.contains("im-x-laadindicator-draait")) { veld.value = 100; return; }
    trek.style.setProperty("--p", (veld.value / 100).toFixed(2));
    if (Number(veld.value) >= 100) {
      trek.classList.add("im-x-laadindicator-draait");
      trek.querySelector("[role=status]").textContent = "Bezig met vernieuwen";
      trek._t = setTimeout(() => {
        trek.classList.remove("im-x-laadindicator-draait"); veld.value = 0; trek.style.setProperty("--p", "0");
        trek.querySelector("[role=status]").textContent = "Vernieuwd";
      }, 1800);
    }
  });
  // Opnieuw afspelen van variant 5, 7 en 8 zet ze terug (lopende timers eerst stoppen).
  document.addEventListener("im-herspeel", (e) => {
    const fig = e.target;
    fig.querySelectorAll(".im-x-laadindicator-trek").forEach((t) => {
      clearTimeout(t._t); t.style.setProperty("--p", "0"); t.classList.remove("im-x-laadindicator-draait");
      const v = t.querySelector("input"); if (v) v.value = 0;
      const st = t.querySelector("[role=status]"); if (st) st.textContent = "";
    });
    fig.querySelectorAll(".im-x-laadindicator-knop").forEach((k) => {
      (k._t || []).forEach(clearTimeout); k._t = null;
      k.removeAttribute("aria-busy"); k.classList.remove("im-x-laadindicator-klaar");
      const tk = k.querySelector(".im-x-laadindicator-knoptekst"); if (tk) tk.textContent = "Concept opslaan";
      const st = k.parentElement.querySelector("[role=status]"); if (st) st.textContent = "";
    });
    fig.querySelectorAll(".im-x-laadindicator-kaart").forEach((k) => {
      clearTimeout(k._t); k.removeAttribute("aria-busy");
      const b = k.closest(".im-x-laadindicator-vak").querySelector("[data-im-x-ld-vernieuw]"); if (b) b.disabled = false;
      const st = k.querySelector(".im-x-laadindicator-stand"); if (st) st.textContent = "Bijgewerkt om 14:02";
    });
  });
})();`;

const sr = (t = "Bezig met laden") => `<span class="nw-laadindicator-sr">${t}</span>`;
const ring = `<span class="nw-laadindicator-ring" aria-hidden="true"></span>`;
const spinner = (opt = {}) => `<span class="nw-laadindicator${opt.klas ? " " + opt.klas : ""}" role="status">${ring}${opt.tekst ? `<span class="nw-laadindicator-tekst">${opt.tekst}</span>` : sr(opt.sr)}</span>`;
const knopRing = `<span class="nw-laadindicator-ring" aria-hidden="true" style="--nw-ld:14px;border-color:rgba(255,255,255,.35);border-top-color:#fff"></span>`;

export const sectie = {
  titel: "Laadindicator",
  doel: "Een draaiende ring die zegt dat er iets bezig is: klein in een knop, in een regel met tekst, in een blok of over de hele pagina. Hij heeft altijd een tekst voor schermlezers, verschijnt pas na een korte vertraging en staat stil bij minder beweging. In de schermen nog 75 bestanden met `animate-spin`, waarvan 73 met `Loader2` of `LoaderCircle` uit lucide (onder meer `apps/web/src/app/frame/AutosaveStatus.tsx`, `apps/web/src/paginas/RollenPagina.tsx`, `apps/web/src/paginas/InkoopPagina.tsx`), met en zonder `motion-reduce:animate-none`.",
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/Laadindicator.tsx",
  exports: ["Laadindicator"],
  props: [
    ["label", "string", "Spraaktekst; standaard *Bezig met laden*. De indicator is `role=\"status\"`, de ring `aria-hidden`."],
    ["grootte", "'klein' | 'normaal' | 'groot'", "14, 20 of 40 px."],
    ["inline / blok", "boolean / boolean", "Naast tekst in een regel, of als blok met minimale hoogte."],
    ["toon", "'standaard' | 'gedempt' | 'op-primair'", "Kleur van de ring."],
    ["zichtbaarLabel", "boolean", "Toont het label naast de ring."],
    ["vertraging", "number (ms)", "Standaard 400: een taak die eerder klaar is, toont nooit een ring. `0` toont direct."],
    ["Beweging", "—", "Standaardvariant *Zachte staart*; staat stil bij `prefers-reduced-motion` (`motion-reduce:animate-none`) en met `html.animaties-uit`."],
  ],
  staten: [
    staat("Klein in een knop", `<div class="nw-laadindicator-knoprij"><button type="button" class="btn btn-primary" aria-busy="true" aria-disabled="true">${knopRing}Bezig met opslaan…</button><span class="nw-laadindicator-sr" role="status">Bezig met opslaan</span><button type="button" class="btn btn-secondary">Annuleren</button></div>`, "De knop blijft focusbaar (<code>aria-disabled</code>), toont <code>aria-busy</code> en een witte ring van 14 px; een aparte <code>role=\"status\"</code> naast de knop leest de tekst voor. De breedte springt niet."),
    staat("In een regel met tekst", `<ul class="nw-laadindicator-rijen"><li><span>Bankmutaties van ING</span>${spinner({ klas: "nw-laadindicator-klein nw-laadindicator-gedempt", tekst: "Bijwerken…" })}</li><li><span>Openstaande facturen</span><span class="badge badge-succes">Bijgewerkt</span></li></ul>`, "De ring volgt de tekstgrootte (14 px) en staat in de regel zelf, zoals nu naast <em>Automatisch bewaren</em>. De tekst is zichtbaar, dus er is geen aparte spraaktekst nodig."),
    staat("Paginabreed", `<div class="nw-laadindicator-app"><div class="nw-laadindicator-app-kop"><span>Boekhouder</span><span>Inkoopfacturen</span></div><div class="nw-laadindicator-app-lijf" aria-busy="true"><div class="nw-laadindicator-groot-blok"><span class="nw-laadindicator nw-laadindicator-groot" role="status">${ring}${sr()}</span><p>Bezig met laden</p></div></div></div>`, "Voor een hele pagina of route: groot (40 px), gecentreerd in het contentvlak onder de bovenbalk, met <code>aria-busy</code> op het vlak. De kop blijft staan, zodat de pagina niet verspringt."),
    staat("Hele kaart", `<div class="nw-laadindicator-kaart" aria-busy="true"><h4>Omzet per maand</h4><div class="nw-laadindicator-kaart-midden"><div class="nw-laadindicator-groot-blok"><span class="nw-laadindicator" role="status">${ring}<span class="nw-laadindicator-tekst">Grafiek wordt opgebouwd…</span></span><p>De rekenkern berekent de cijfers.</p></div></div></div>`, "In een kaart die zijn inhoud nog niet heeft: de kop blijft, het midden toont ring en tekst. De cijfers komen uit de rekenkern en worden nooit als nul getoond."),
    staat("Vertraagd tonen", `<div class="nw-laadindicator-demo"><div class="nw-laadindicator-knoprij"><button type="button" class="btn btn-secondary" data-nw-ld-duur="300">Snelle taak (0,3 s)</button><button type="button" class="btn btn-secondary" data-nw-ld-duur="2200">Trage taak (2,2 s)</button></div><div class="nw-laadindicator-plek"></div><p class="nw-laadindicator-uitslag" aria-live="polite">Kies een taak om het te zien.</p></div>`, "Probeer beide knoppen. De indicator is pas na 400 ms zichtbaar (opacity-overgang): de snelle taak toont niets, de trage taak toont de ring tot het einde."),
    staat("Minder beweging", `<div class="nw-laadindicator-knoprij"><span class="nw-laadindicator nw-laadindicator-stil" role="status">${ring}<span class="nw-laadindicator-tekst">Bezig met laden</span></span></div>`, "Bij <code>prefers-reduced-motion</code> staat de ring stil: een vast weglatingsteken met de zichtbare tekst. Dit geldt overal hetzelfde, in plaats van per bestand <code>motion-reduce:animate-none</code>."),
    staat("Telefoon: paginabreed", `<div class="nw-laadindicator-tel"><div class="nw-laadindicator-app-kop"><span>Boekhouder</span><span>25-11-2026</span></div><div class="nw-laadindicator-app-lijf" aria-busy="true"><div class="nw-laadindicator-groot-blok"><span class="nw-laadindicator nw-laadindicator-groot" role="status">${ring}${sr()}</span><p>Bezig met laden</p></div></div></div>`, "Op 320 tot 599 px blijft de ring 40 px en staat hij midden in het contentvlak tussen kop en onderbalk; er is geen horizontale scroll en het label breekt netjes af."),
  ],
  verbeterpunten: [
    "75 bestanden tekenen elk hun eigen `Loader2` met `animate-spin`; één component geeft overal dezelfde ring, kleur en grootte en een verplichte spraaktekst via `role=\"status\"`.",
    "Minder beweging werkt nu per bestand (`motion-reduce:animate-none` staat lang niet overal); één component zet het overal hetzelfde om in een stilstaand teken met tekst.",
    "Een vaste vertraging van 400 ms voorkomt knipperen bij snelle taken en laat de indicator alleen zien als het echt even duurt.",
  ],
};

const kapStap = (i, tekst, laatste) => `<li class="${laatste ? "im-x-laadindicator-laatste" : ""}" style="--i:${i}"><span class="im-x-laadindicator-icoon" aria-hidden="true"><span class="im-x-laadindicator-wacht"></span><span class="im-x-laadindicator-wiel2"></span>${laatste ? "" : `<span class="im-x-laadindicator-vink">✓</span>`}</span><span>${tekst}</span></li>`;

export const varianten = [
  variant(
    "Zachte staart",
    `<div class="im-x-laadindicator-vak"><div class="im-x-laadindicator-midden"><span role="status"><span class="im-x-laadindicator-boog" aria-hidden="true"></span><span class="im-x-laadindicator-sr">Bezig met laden</span></span><p>Bankmutaties worden opgehaald<small>Dit duurt meestal enkele seconden</small></p></div></div>`,
    "Een ring met een vloeiende staart van doorzichtig naar blauw, in plaats van een harde streep. Dezelfde maat als de groot-toestand; alleen een rotatie, ook zichtbaar zonder hover.",
  ),
  variant(
    "Stippen in een assistentbel",
    `<div class="im-x-laadindicator-vak"><div class="im-x-laadindicator-bel" role="status"><span class="im-x-laadindicator-stippen" aria-hidden="true"><i></i><i></i><i></i></span><p>De assistent stelt een voorstel op<small>Je keurt het eerst goed; er wordt niets geboekt.</small></p><span class="im-x-laadindicator-sr">Bezig met laden</span></div></div>`,
    "Drie stippen die om de beurt omhoog komen, voor het wachten op een AI-voorstel. De tekst herinnert eraan dat de assistent alleen voorstelt en nooit boekt.",
  ),
  variant(
    "Zoekende golven",
    `<div class="im-x-laadindicator-vak"><div class="im-x-laadindicator-midden"><span class="im-x-laadindicator-radar" role="status"><b aria-hidden="true"></b><span class="im-x-laadindicator-sr">Bezig met laden</span></span><p>Verbinding maken met de bank<small>De bank vraagt je straks om toestemming</small></p></div></div>`,
    "Twee ringen die vanuit een punt uitzetten en vervagen, voor wachten op een externe partij (bank, Belastingdienst). Alleen schaal en doorzichtigheid, twee elementen.",
  ),
  variant(
    "Balk bovenin de pagina",
    `<div class="im-x-laadindicator-vak"><div class="im-x-laadindicator-pagina" aria-busy="true"><div class="im-x-laadindicator-balkspoor" role="status"><span class="im-x-laadindicator-sr">Bezig met laden</span><div class="im-x-laadindicator-balk"></div></div><div class="im-x-laadindicator-paginakop"><span>Verkoopfacturen</span><span>Wordt vernieuwd</span></div><div class="im-x-laadindicator-skelet" aria-hidden="true"><i></i><i></i><i></i></div></div></div>`,
    "Een dunne balk die over de bovenrand glijdt wanneer de pagina blijft staan en alleen de gegevens vernieuwen. De inhoud verspringt niet; de balk beweegt alleen met translateX.",
  ),
  variant(
    "Knop die meebeweegt",
    `<div class="im-x-laadindicator-vak"><div class="nw-laadindicator-knoprij"><button type="button" class="btn btn-primary im-x-laadindicator-knop"><span class="im-x-laadindicator-wiel" aria-hidden="true"></span><span class="im-x-laadindicator-knoptekst">Concept opslaan</span></button><span class="im-x-laadindicator-sr" role="status"></span></div><p class="note" style="margin-top:8px">Klik op de knop om het te zien.</p></div>`,
    "De ring schuift de knop in, de tekst wordt <em>Bezig met opslaan…</em> en daarna verschijnt kort een vinkje. De knop blijft focusbaar en <code>aria-busy</code> staat aan; een tweede klik tijdens het opslaan doet niets.",
  ),
  variant(
    "Stappen die afvinken",
    `<div class="im-x-laadindicator-vak"><div role="status"><span class="im-x-laadindicator-sr">Bezig met laden</span></div><ul class="im-x-laadindicator-stappen" aria-label="Voortgang van de import">${kapStap(0, "Bestand gelezen", false)}${kapStap(1, "Mutaties gekoppeld aan facturen", false)}${kapStap(2, "Voorstellen opstellen", true)}</ul></div>`,
    "Voor een lange taak met herkenbare stappen: elke stap draait, krijgt een vinkje en de volgende neemt het over. Zo is zichtbaar wat er gebeurt; de laatste stap blijft draaien tot de taak klaar is. Opnieuw afspelen herstart de reeks.",
  ),
  variant(
    "Kaart wordt vernieuwd",
    `<div class="im-x-laadindicator-vak"><div class="im-x-laadindicator-kaart"><div class="im-x-laadindicator-inhoud"><span>Banksaldo</span><strong>€&nbsp;24.318,65</strong><span class="im-x-laadindicator-stand" role="status">Bijgewerkt om 14:02</span></div><div class="im-x-laadindicator-dek" aria-hidden="true"><span class="im-x-laadindicator-boog"></span></div></div><div class="im-x-laadindicator-voet"><button type="button" class="btn btn-secondary" data-im-x-ld-vernieuw>Vernieuwen</button></div></div>`,
    "Tijdens het vernieuwen wordt de bestaande inhoud zacht gedempt en komt er een kleine ring overheen; het oude cijfer blijft zichtbaar in plaats van een lege kaart. <code>aria-busy</code> staat op de kaart.",
  ),
  variant(
    "Trek om te vernieuwen",
    `<div class="im-x-laadindicator-vak"><div class="im-x-laadindicator-trek" style="--p:0"><div class="im-x-laadindicator-trekkop">Meldingen</div><div class="im-x-laadindicator-trekvlak"><span class="im-x-laadindicator-trekbol" aria-hidden="true"></span><ul class="im-x-laadindicator-treklijst"><li><span>Factuur 2026-0412 is betaald</span><span class="im-x-laadindicator-bedrag">€&nbsp;1.210,00</span></li><li><span>Nieuw afschrift ING</span><span>4 mutaties</span></li><li><span>Btw-aangifte Q4 staat klaar</span><span>concept</span></li></ul></div><div class="im-x-laadindicator-trekstuur"><label for="im-x-laadindicator-trek-1">Sleep naar rechts om te vernieuwen</label><input id="im-x-laadindicator-trek-1" type="range" min="0" max="100" step="5" value="0"><span role="status"></span></div></div></div>`,
    "Het trekgebaar van een telefoon als schuif, zodat het ook met toetsenbord en muis werkt: de ring komt omlaag en draait mee, en bij het einde begint het vernieuwen. De lijst schuift mee met transform.",
  ),
];
