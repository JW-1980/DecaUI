// Bedrag: acht varianten op dezelfde maat als het origineel (<span class="amount">: lopende tekst,
// normaal gewicht, tabelcijfers). Het effect is een laag erop; het bedrag breekt nooit af.
import { variant } from "../runtime.mjs";

export const css = `
.im-x-bedrag-b { font: inherit; font-variant-numeric: tabular-nums; white-space: nowrap; color: var(--on-surface); position: relative; display: inline-block; }
.im-x-bedrag-regel { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: center; gap: 4px 10px; min-width: 0; max-width: 100%; }
.im-x-bedrag-klein { font-size: .78rem; color: var(--on-surface-variant); }
.im-x-bedrag-knop { min-height: 44px; }
/* 1. Optellen: vaste breedte, dus niets verspringt */
.im-x-bedrag-tel { min-width: 10ch; text-align: right; }
/* 2. Glans: één veeg bij hover, focus of opnieuw afspelen */
.im-x-bedrag-glans { background: linear-gradient(100deg, var(--on-surface) 42%, #6b8cff 50%, var(--on-surface) 58%); background-size: 300% 100%; background-position: 100% 0; -webkit-background-clip: text; background-clip: text; color: transparent; animation: im-x-bedrag-glans 1.6s cubic-bezier(.2,.8,.2,1) .2s both; border-radius: 4px; }
.im-x-bedrag-glans::after { content: ""; position: absolute; inset: -12px -6px; }
.im-x-bedrag-glans:hover, .im-x-bedrag-glans:focus-visible { animation: im-x-bedrag-glans2 1.6s cubic-bezier(.2,.8,.2,1); }
@keyframes im-x-bedrag-glans { from { background-position: 100% 0; } to { background-position: 0 0; } }
@keyframes im-x-bedrag-glans2 { from { background-position: 100% 0; } to { background-position: 0 0; } }
/* 3. Trendpijl */
.im-x-bedrag-trend { display: inline-flex; align-items: baseline; gap: 3px; font-size: .8em; font-variant-numeric: tabular-nums; }
.im-x-bedrag-trend b { display: inline-block; font-weight: 400; animation: im-x-bedrag-pijl .6s cubic-bezier(.2,.8,.2,1) .3s both; }
.im-x-bedrag-op { color: var(--succes-tekst); }
.im-x-bedrag-neer { color: var(--kritiek-tekst); }
.im-x-bedrag-neer b { animation-name: im-x-bedrag-pijlneer; }
@keyframes im-x-bedrag-pijl { from { opacity: 0; transform: translateY(4px); } }
@keyframes im-x-bedrag-pijlneer { from { opacity: 0; transform: translateY(-4px); } }
/* 4. Negatief: het teken schuift in */
.im-x-bedrag-teken { display: inline-block; animation: im-x-bedrag-teken .5s cubic-bezier(.2,.8,.2,1) .2s both; }
@keyframes im-x-bedrag-teken { from { opacity: 0; transform: translateX(6px); } }
/* 5. Rollende cijfers */
.im-x-bedrag-rol { display: inline-flex; line-height: 1.45; height: 1.45em; overflow: hidden; vertical-align: bottom; }
.im-x-bedrag-rol .im-x-bedrag-kol { display: inline-flex; flex-direction: column; white-space: pre; transition: transform .6s cubic-bezier(.2,.8,.2,1); }
.im-x-bedrag-rol .im-x-bedrag-kol span { height: 1.45em; }
/* 6. Kopieerbaar */
.im-x-bedrag-kopie { border: 0; padding: 0 2px; margin: 0; background: none; color: var(--on-surface); font: inherit; font-variant-numeric: tabular-nums; cursor: copy; position: relative; border-radius: 4px; background-image: linear-gradient(90deg, #316bf3, #7c3aed); background-size: 0 1px; background-position: 0 100%; background-repeat: no-repeat; transition: background-size .35s cubic-bezier(.2,.8,.2,1); }
.im-x-bedrag-kopie::after { content: ""; position: absolute; inset: -12px -6px; }
.im-x-bedrag-kopie:hover, .im-x-bedrag-kopie:focus-visible { background-size: 100% 1px; }
.im-x-bedrag-tip { font-size: .72rem; color: var(--succes-tekst); opacity: 0; transform: translateY(3px); transition: opacity .3s, transform .3s cubic-bezier(.2,.8,.2,1); }
.im-x-bedrag-tip.im-aan { opacity: 1; transform: none; }
/* 7. Vreemde valuta met omrekening */
.im-x-bedrag-valuta { border: 0; padding: 0 2px; background: none; font: inherit; font-variant-numeric: tabular-nums; color: var(--on-surface); cursor: help; text-decoration: underline dotted #9aa3c7; text-underline-offset: 3px; position: relative; }
.im-x-bedrag-valuta::after { content: ""; position: absolute; inset: -12px -6px; }
.im-x-bedrag-om { pointer-events: none; font-size: .78rem; color: var(--on-surface-variant); opacity: 0; transform: translateY(-3px); transition: opacity .3s, transform .3s cubic-bezier(.2,.8,.2,1); }
.im-x-bedrag-valuta:hover + .im-x-bedrag-om, .im-x-bedrag-valuta:focus-visible + .im-x-bedrag-om, .im-x-bedrag-valuta[aria-expanded="true"] + .im-x-bedrag-om { opacity: 1; transform: none; }
/* 8. Oplichten bij wijziging */
.im-x-bedrag-licht::before { content: ""; position: absolute; inset: -1px -4px; z-index: -1; border-radius: 4px; background: linear-gradient(90deg, rgba(49, 107, 243, .16), rgba(124, 58, 237, .14)); opacity: 0; }
.im-x-bedrag-licht { isolation: isolate; }
.im-x-bedrag-licht.im-x-bedrag-flits::before { animation: im-x-bedrag-flits 1.4s cubic-bezier(.2,.8,.2,1); }
@keyframes im-x-bedrag-flits { 0%, 30% { opacity: 1; } 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .im-x-bedrag-rol .im-x-bedrag-kol, .im-x-bedrag-kopie, .im-x-bedrag-tip, .im-x-bedrag-om { transition: none; } .im-x-bedrag-glans { color: var(--on-surface); background: none; } }
`;

export const js = `
(() => {
  const nl = (c) => { const neg = c < 0; c = Math.abs(c); return (neg ? "−\u00a0" : "") + "€\u00a0" + Math.floor(c / 100).toString().replace(/\\B(?=(\\d{3})+(?!\\d))/g, ".") + "," + String(c % 100).padStart(2, "0"); };
  const flits = (el, k) => { el.classList.remove(k); void el.offsetWidth; el.classList.add(k); };
  // 5. Rollende cijfers: elk cijfer is een kolom 0-9 die naar zijn plaats schuift.
  const rol = (el, tekst) => {
    el.setAttribute("aria-label", tekst);
    if (el.dataset.tekst && el.dataset.tekst.length !== tekst.length) el.innerHTML = "";
    el.dataset.tekst = tekst;
    [...tekst].forEach((t, i) => {
      let kol = el.children[i];
      if (!kol) { kol = document.createElement("span"); kol.className = "im-x-bedrag-kol"; kol.setAttribute("aria-hidden", "true"); el.appendChild(kol); }
      if (/\\d/.test(t)) {
        if (kol.childElementCount !== 10) kol.innerHTML = "<span>0</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span>";
        kol.style.transform = "translateY(" + (-Number(t) * 1.45) + "em)";
      } else { kol.innerHTML = "<span></span>"; kol.firstChild.textContent = t; kol.style.transform = ""; }
    });
  };
  const waarden = [123456, 128940, 97125, 130007]; // centen
  document.querySelectorAll(".im-x-bedrag-rol").forEach((el) => rol(el, nl(waarden[0])));
  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest("[data-im-x-bedrag-volgende]");
    if (k) { const el = k.closest(".im-state").querySelector(".im-x-bedrag-rol"); const i = (Number(el.dataset.i || 0) + 1) % waarden.length; el.dataset.i = i; rol(el, nl(waarden[i])); }
    const b = e.target.closest && e.target.closest("[data-im-x-bedrag-bijwerken]");
    if (b) { const el = b.closest(".im-state").querySelector(".im-x-bedrag-licht"); const i = (Number(el.dataset.i || 0) + 1) % waarden.length; el.dataset.i = i; el.textContent = nl(waarden[i]); flits(el, "im-x-bedrag-flits"); }
    const kopie = e.target.closest && e.target.closest(".im-x-bedrag-kopie");
    if (kopie) {
      const tip = kopie.parentElement.querySelector(".im-x-bedrag-tip");
      const klaar = (ok) => { tip.textContent = ok ? "Gekopieerd: " + kopie.dataset.waarde : "Kopiëren lukte niet"; tip.classList.add("im-aan"); clearTimeout(tip._t); tip._t = setTimeout(() => tip.classList.remove("im-aan"), 2200); };
      try { navigator.clipboard.writeText(kopie.dataset.waarde).then(() => klaar(true), () => klaar(false)); } catch { klaar(false); }
    }
    const val = e.target.closest && e.target.closest(".im-x-bedrag-valuta");
    if (val) val.setAttribute("aria-expanded", String(val.getAttribute("aria-expanded") !== "true"));
  });
  document.addEventListener("keydown", (e) => { if (e.key !== "Escape" || !e.target.closest) return; const fig = e.target.closest(".im-state"); if (fig) fig.querySelectorAll(".im-x-bedrag-valuta[aria-expanded=true]").forEach((v) => v.setAttribute("aria-expanded", "false")); });
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll(".im-x-bedrag-rol").forEach((el) => { rol(el, nl(0)); requestAnimationFrame(() => requestAnimationFrame(() => rol(el, nl(waarden[Number(el.dataset.i || 0)])))); });
    e.target.querySelectorAll(".im-x-bedrag-licht").forEach((el) => flits(el, "im-x-bedrag-flits"));
  });
})();
`;

export const varianten = [
  variant("Optellen", `<span class="amount im-x-bedrag-b im-x-bedrag-tel" data-im-tel="1234.56" data-im-prefix="€&nbsp;">€&nbsp;1.234,56</span>`,
    "Het bedrag telt eenmalig op als het in beeld komt, op de gewone tekstmaat. De breedte ligt vast, dus omliggende tekst verspringt niet."),
  variant("Glans", `<span class="amount im-x-bedrag-b im-x-bedrag-glans">€&nbsp;48.215,40</span>`,
    "Eén trage lichtveeg over het bedrag bij in beeld komen, hover of focus; geen eindeloze lus. Alleen voor één hoofdcijfer per scherm."),
  variant("Met trendpijl", `<span class="im-x-bedrag-regel"><span class="amount im-x-bedrag-b">€&nbsp;3.120,00</span><span class="im-x-bedrag-trend im-x-bedrag-op"><b aria-hidden="true">▲</b>stijging 4,8%</span></span><span class="im-x-bedrag-regel"><span class="amount im-x-bedrag-b">−&nbsp;€&nbsp;845,10</span><span class="im-x-bedrag-trend im-x-bedrag-neer"><b aria-hidden="true">▼</b>daling 1,2%</span></span>`,
    "Het bedrag blijft gewoon; een kleine pijl in de richting van de trend schuift één keer in. De richting staat er ook in woorden."),
  variant("Negatief teken", `<span class="amount im-x-bedrag-b"><span class="im-x-bedrag-teken">−</span>&nbsp;€&nbsp;1.234,56</span>`,
    "Het minteken schuift zacht in vóór het bedrag, zodat een negatief bedrag opvalt zonder kleur. Teken, valuta en getal blijven één eenheid."),
  variant("Rollende cijfers", `<span class="im-x-bedrag-regel"><span class="amount im-x-bedrag-b im-x-bedrag-rol" role="img"></span><button type="button" class="btn btn-text im-x-bedrag-knop" data-im-x-bedrag-volgende>Volgende waarde</button></span>`,
    "Bij een nieuwe waarde rolt elk cijfer naar zijn plaats, zoals een teller. Voor een saldo dat tijdens het werk verandert; schermlezers horen alleen het eindbedrag."),
  variant("Kopieerbaar", `<span class="im-x-bedrag-regel"><button type="button" class="im-x-bedrag-kopie" data-waarde="1234.56" aria-label="€ 1.234,56, kopieer de exacte waarde">€&nbsp;1.234,56</button><span class="im-x-bedrag-tip" role="status"></span></span>`,
    "Een klik kopieert de exacte contractwaarde (1234.56), niet de opmaak. Een verlooplijn onder het bedrag toont dat het klikbaar is; de bevestiging verschijnt ernaast."),
  variant("Vreemde valuta", `<span class="im-x-bedrag-regel"><button type="button" class="im-x-bedrag-valuta" aria-expanded="false" aria-describedby="im-x-bedrag-om">USD&nbsp;1.234,56</button><span class="im-x-bedrag-om" id="im-x-bedrag-om">geboekt als €&nbsp;1.142,10 (koers boekdatum)</span></span>`,
    "Hover, focus of tik toont het geboekte eurobedrag naast het origineel; Escape sluit. De koers komt uit de boeking, niet uit de weergave."),
  variant("Oplichten bij wijziging", `<span class="im-x-bedrag-regel"><span class="amount im-x-bedrag-b im-x-bedrag-licht" aria-live="polite">€&nbsp;1.234,56</span><button type="button" class="btn btn-text im-x-bedrag-knop" data-im-x-bedrag-bijwerken>Bijwerken</button></span>`,
    "Na een wijziging licht de achtergrond van het bedrag kort zacht op en dooft uit. Zo ziet de gebruiker in een lijst welk bedrag net veranderde."),
];
