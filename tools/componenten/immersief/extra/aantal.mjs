// Aantal: acht varianten op dezelfde maat als het origineel (<span class="amount">: lopende tekst,
// tabelcijfers, Nederlandse notatie). Rondt nooit af; het effect is een laag erop.
import { variant } from "../runtime.mjs";

export const css = `
.im-x-aantal-a { font: inherit; font-variant-numeric: tabular-nums; white-space: nowrap; color: var(--on-surface); display: inline-block; position: relative; }
.im-x-aantal-regel { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: center; gap: 4px 10px; min-width: 0; max-width: 100%; }
.im-x-aantal-muted { color: var(--on-surface-variant); }
.im-x-aantal-knop { min-height: 44px; min-width: 44px; }
/* 1. Telbadge op tekstmaat */
.im-x-aantal-bol { display: inline-block; min-width: 1.6em; padding: 0 .4em; border-radius: 999px; background: var(--surface-container); color: var(--primary); text-align: center; font-size: .85em; font-variant-numeric: tabular-nums; animation: im-x-aantal-plop .5s cubic-bezier(.3,1.5,.5,1) .15s both; }
.im-x-aantal-bol.im-x-aantal-kritiek { background: var(--kritiek-vlak); color: var(--kritiek-tekst); animation-delay: .3s; }
@keyframes im-x-aantal-plop { from { transform: scale(.4); opacity: 0; } }
/* 2. Staafjes op regelhoogte */
.im-x-aantal-staaf { display: inline-flex; align-items: flex-end; gap: 2px; height: 1em; vertical-align: -1px; }
.im-x-aantal-staaf i { width: 4px; border-radius: 1px; background: linear-gradient(#7d9cf2, #316bf3); transform-origin: bottom; animation: im-x-aantal-groei .7s cubic-bezier(.2,.8,.2,1) both; }
.im-x-aantal-staaf i:nth-child(2) { animation-delay: .06s; } .im-x-aantal-staaf i:nth-child(3) { animation-delay: .12s; } .im-x-aantal-staaf i:nth-child(4) { animation-delay: .18s; } .im-x-aantal-staaf i:nth-child(5) { animation-delay: .24s; }
@keyframes im-x-aantal-groei { from { transform: scaleY(0); } }
/* 3. Optellen met vaste breedte */
.im-x-aantal-tel { min-width: 9ch; text-align: center; }
/* 4. Plus één: oud cijfer omhoog, nieuw van onder */
.im-x-aantal-wissel { display: inline-grid; overflow: hidden; height: 1.45em; line-height: 1.45; vertical-align: bottom; }
.im-x-aantal-wissel > span { grid-area: 1 / 1; text-align: right; }
.im-x-aantal-uit { animation: im-x-aantal-uit .45s cubic-bezier(.2,.8,.2,1) forwards; }
.im-x-aantal-in { animation: im-x-aantal-in .45s cubic-bezier(.2,.8,.2,1); }
@keyframes im-x-aantal-uit { to { transform: translateY(-100%); opacity: 0; } }
@keyframes im-x-aantal-in { from { transform: translateY(100%); opacity: 0; } }
/* 5. Decimalen blijven */
.im-x-aantal-dec { color: var(--secondary); animation: im-x-aantal-dec .6s cubic-bezier(.2,.8,.2,1) .3s both; }
@keyframes im-x-aantal-dec { from { opacity: 0; filter: blur(2px); } }
/* 6. Ongeldig met uitleg */
.im-x-aantal-leeg { border: 0; padding: 0 4px; background: none; font: inherit; color: var(--on-surface); cursor: help; text-decoration: underline dotted #9aa3c7; text-underline-offset: 3px; position: relative; }
.im-x-aantal-leeg::after { content: ""; position: absolute; inset: -12px -12px; }
.im-x-aantal-uitleg { font-size: .78rem; color: var(--on-surface-variant); opacity: 0; transform: translateY(-3px); transition: opacity .3s, transform .3s cubic-bezier(.2,.8,.2,1); overflow-wrap: anywhere; }
.im-x-aantal-leeg:is(:hover, :focus-visible):not([data-gesloten]) + .im-x-aantal-uitleg, .im-x-aantal-leeg[aria-expanded="true"] + .im-x-aantal-uitleg { opacity: 1; transform: none; }
/* 7. Met eenheid */
.im-x-aantal-eenheid { color: var(--on-surface-variant); display: inline-block; animation: im-x-aantal-eenheid .5s cubic-bezier(.2,.8,.2,1) .35s both; }
@keyframes im-x-aantal-eenheid { from { opacity: 0; transform: translateX(-4px); } }
/* 8. Verschil sinds gisteren */
.im-x-aantal-delta { font-size: .8em; color: var(--succes-tekst); display: inline-block; animation: im-x-aantal-delta .5s cubic-bezier(.2,.8,.2,1) .4s both; }
@keyframes im-x-aantal-delta { from { opacity: 0; transform: translateY(4px); } }
@media (prefers-reduced-motion: reduce) { .im-x-aantal-uitleg { transition: none; } .im-x-aantal-uit { display: none; } }
`;

export const js = `
(() => {
  const nl = (n) => n.toLocaleString("nl-NL");
  const open = new Set();
  const sluit = (behalve) => open.forEach((x) => { if (x !== behalve) { x.setAttribute("aria-expanded", "false"); open.delete(x); } });
  const wis = (e) => { const t = e.target; if (t && t.closest && t.closest(".im-x-aantal-leeg")) t.closest(".im-x-aantal-leeg").removeAttribute("data-gesloten"); };
  document.addEventListener("focusout", wis);
  document.addEventListener("pointerleave", wis, true);
  document.addEventListener("click", (e) => {
    sluit(e.target.closest && e.target.closest(".im-x-aantal-leeg"));
    const k =e.target.closest && e.target.closest("[data-im-x-aantal-plus]");
    if (k) {
      const w = k.closest(".im-state").querySelector(".im-x-aantal-wissel"), oud = w.querySelector(".im-x-aantal-nu"), n = Number(w.dataset.n) + 1;
      w.dataset.n = String(n); w.setAttribute("aria-label", nl(n));
      w.querySelectorAll(".im-x-aantal-uit").forEach((s) => s.remove());
      oud.className = "im-x-aantal-uit";
      const nieuw = document.createElement("span"); nieuw.className = "im-x-aantal-nu im-x-aantal-in"; nieuw.textContent = nl(n); w.appendChild(nieuw);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) oud.remove();
      else oud.addEventListener("animationend", () => oud.remove(), { once: true });
    }
    const l = e.target.closest && e.target.closest(".im-x-aantal-leeg");
    if (l) {
      const aan = l.getAttribute("aria-expanded") !== "true";
      l.setAttribute("aria-expanded", String(aan));
      l.removeAttribute("data-gesloten");
      if (aan) open.add(l); else open.delete(l);
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    sluit(null);
    const a = document.activeElement;
    if (a && a.classList && a.classList.contains("im-x-aantal-leeg")) { a.setAttribute("aria-expanded", "false"); a.setAttribute("data-gesloten", ""); }
    document.querySelectorAll(".im-x-aantal-leeg:hover").forEach((x) => x.setAttribute("data-gesloten", ""));
  });
})();
`;

export const varianten = [
  variant("Telbadge", `<span class="im-x-aantal-regel"><span>Te beoordelen <span class="im-x-aantal-bol">12</span></span><span>Hulp nodig <span class="im-x-aantal-bol im-x-aantal-kritiek">3</span></span></span>`,
    "Het aantal staat in een zacht getint pilletje op tekstmaat en springt veerkrachtig in beeld. Voor tellers naast een label in een lijst of menu."),
  variant("Staafjes op regelhoogte", `<span class="im-x-aantal-regel"><span class="im-x-aantal-staaf" role="img" aria-label="Boekingen per week: 12, 18, 9, 22, 15"><i style="height:55%"></i><i style="height:80%"></i><i style="height:40%"></i><i style="height:100%"></i><i style="height:68%"></i></span><span><span class="amount im-x-aantal-a">76</span> boekingen</span></span>`,
    "Vijf mini-staafjes zo hoog als de tekst groeien op naast het totaal. Een kort verloop zonder dat het aantal groter wordt dan de omliggende tekst."),
  variant("Optellen", `<span class="amount im-x-aantal-a im-x-aantal-tel" data-im-tel="1234567" data-im-prefix="" data-im-decimalen="0">1.234.567</span>`,
    "Het aantal telt op met duizendtalpunten en vaste cijferbreedte, op de gewone tekstmaat. Eén keer bij in beeld komen of opnieuw afspelen."),
  variant("Plus één", `<span class="im-x-aantal-regel"><span><span class="amount im-x-aantal-a im-x-aantal-wissel" data-n="41" role="img" aria-label="41"><span class="im-x-aantal-nu" aria-hidden="true">41</span></span> betalingen</span><button type="button" class="btn btn-text im-x-aantal-knop" data-im-x-aantal-plus>Nog één</button></span>`,
    "Bij een nieuwe waarde schuift het oude getal omhoog weg en komt het nieuwe van onder. Voor een teller die tijdens het werk oploopt."),
  variant("Decimalen blijven", `<span class="amount im-x-aantal-a">12,3<span class="im-x-aantal-dec">75</span></span><span class="im-x-aantal-muted" style="font-size:.78rem">nooit afgerond tot 12,4</span>`,
    "Een aantal met meer decimalen dan gebruikelijk blijft volledig zichtbaar; een korte toelichting maakt duidelijk dat er niet wordt afgerond."),
  variant("Ongeldig met uitleg", `<span class="im-x-aantal-regel"><button type="button" class="im-x-aantal-leeg" aria-label="Geen aantal ingevuld, uitleg" aria-expanded="false" aria-describedby="im-x-aantal-leeg">—</button><span class="im-x-aantal-uitleg" id="im-x-aantal-leeg">Geen geldige waarde; nooit als 0 getoond.</span></span>`,
    "Het streepje is te focussen; hover, focus of tik toont waarom er geen getal staat. Escape sluit de uitleg."),
  variant("Met eenheid", `<span class="amount im-x-aantal-a">12,5&nbsp;<span class="im-x-aantal-eenheid">uur</span></span><span class="amount im-x-aantal-a">3&nbsp;<span class="im-x-aantal-eenheid">stuks</span></span>`,
    "De eenheid schuift zacht in na het getal met een vaste harde spatie, zodat getal en eenheid nooit over twee regels breken."),
  variant("Verschil sinds gisteren", `<span class="amount im-x-aantal-a">1.234 <span class="im-x-aantal-delta">+12 sinds gisteren</span></span>`,
    "Een klein verschil verschijnt rechts van het aantal in kleinere tekst. Het aantal zelf blijft op de gewone maat."),
];
