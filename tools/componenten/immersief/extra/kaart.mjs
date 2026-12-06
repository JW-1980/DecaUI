// Kaart: vijf aanvullende varianten op .card (card-head, big-amount, muted) met dezelfde maat.
import { variant } from "../runtime.mjs";

export const css = `
.im-x-kaart-k { width: 100%; max-width: 300px; min-width: 0; overflow-wrap: normal; hyphens: manual; }
.im-x-kaart-k .big-amount { white-space: nowrap; }
/* 1. Klikbare kaart: accentrand vult zich bij hover of focus */
a.im-x-kaart-link { display: block; color: inherit; text-decoration: none; transition: transform .35s cubic-bezier(.2,.8,.2,1), border-color .35s; }
a.im-x-kaart-link::before { transform: scaleX(.18); transform-origin: left; transition: transform .45s cubic-bezier(.2,.8,.2,1); }
a.im-x-kaart-link:hover, a.im-x-kaart-link:focus-visible { transform: translateY(-2px); border-color: #a9bdf5; }
a.im-x-kaart-link:hover::before, a.im-x-kaart-link:focus-visible::before { transform: scaleX(1); }
a.im-x-kaart-link:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.im-x-kaart-meer { display: inline-flex; gap: 4px; margin-top: 8px; color: var(--primary); font-size: .82rem; font-weight: 600; }
.im-x-kaart-meer i { font-style: normal; transition: transform .4s cubic-bezier(.2,.8,.2,1); }
a.im-x-kaart-link:hover .im-x-kaart-meer i, a.im-x-kaart-link:focus-visible .im-x-kaart-meer i { transform: translateX(4px); }
/* 2. Omdraaien voor toelichting */
.im-x-kaart-flip { perspective: 900px; width: 100%; max-width: 300px; }
.im-x-kaart-flip-in { display: grid; transition: transform .6s cubic-bezier(.2,.8,.2,1); transform-style: preserve-3d; }
.im-x-kaart-flip.im-aan .im-x-kaart-flip-in { transform: rotateY(180deg); }
.im-x-kaart-flip .card { grid-area: 1 / 1; backface-visibility: hidden; -webkit-backface-visibility: hidden; }
.im-x-kaart-achter { transform: rotateY(180deg); }
.im-x-kaart-achter dl { margin: 0; display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 4px 10px; font-size: .85rem; }
.im-x-kaart-achter dd { margin: 0; text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
.im-x-kaart-achter dd.im-x-kaart-tot { font-weight: 700; border-top: 1px solid var(--outline-variant); padding-top: 4px; }
.im-x-kaart-achter dt.im-x-kaart-tot { font-weight: 700; border-top: 1px solid var(--outline-variant); padding-top: 4px; }
.im-x-kaart-flip .btn { min-height: 44px; }
.im-x-kaart-flip.im-aan .im-x-kaart-voor, .im-x-kaart-flip:not(.im-aan) .im-x-kaart-achter { visibility: hidden; transition: visibility 0s .3s; }
/* 3. Vernieuwen: skelet naar inhoud */
.im-x-kaart-wissel { display: grid; }
.im-x-kaart-wissel > * { grid-area: 1 / 1; transition: opacity .4s; }
.im-x-kaart-skelet { display: grid; gap: 8px; align-content: start; }
.im-x-kaart-skelet i { display: block; height: 14px; border-radius: 6px; background: var(--surface-high); position: relative; overflow: hidden; }
.im-x-kaart-skelet i::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, transparent, rgba(255, 255, 255, .8), transparent); transform: translateX(-100%); animation: im-x-kaart-veeg 1.3s linear infinite; }
@keyframes im-x-kaart-veeg { to { transform: translateX(100%); } }
.im-x-kaart-laadt .im-x-kaart-inhoud { opacity: 0; }
.im-x-kaart-k:not(.im-x-kaart-laadt) .im-x-kaart-skelet { opacity: 0; }
.im-x-kaart-k:not(.im-x-kaart-laadt) .im-x-kaart-skelet i::after { animation: none; }
.im-x-kaart-in { animation: im-x-kaart-in .45s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-x-kaart-in { from { opacity: 0; transform: translateY(4px); } }
/* 4. Accent met statuschip */
.im-x-kaart-aandacht::before { background: linear-gradient(90deg, #d39b5a, #f3c98b); }
.im-x-kaart-chip { animation: im-x-kaart-chip .5s cubic-bezier(.3,1.4,.5,1) .25s both; }
@keyframes im-x-kaart-chip { from { opacity: 0; transform: translateY(-4px) scale(.9); } }
/* 5. Lege kaart */
.im-x-kaart-leeg { display: grid; justify-items: center; gap: 6px; text-align: center; padding: 6px 0 2px; }
.im-x-kaart-leeg svg rect { stroke-dasharray: 4 4; animation: im-x-kaart-mars 1.6s cubic-bezier(.2,.8,.2,1) both; }
.im-x-kaart-leeg svg path { stroke-dasharray: 20; stroke-dashoffset: 20; animation: im-x-kaart-teken .6s .4s cubic-bezier(.2,.8,.2,1) forwards; }
@keyframes im-x-kaart-mars { from { stroke-dashoffset: 24; opacity: .3; } }
@keyframes im-x-kaart-teken { to { stroke-dashoffset: 0; } }
.im-x-kaart-leeg .btn { min-height: 44px; }
@media (prefers-reduced-motion: reduce) { .im-x-kaart-skelet i::after, .im-x-kaart-chip, .im-x-kaart-in, .im-x-kaart-leeg svg rect, .im-x-kaart-leeg svg path { animation: none; } .im-x-kaart-flip-in, a.im-x-kaart-link, a.im-x-kaart-link::before { transition: none; } .im-x-kaart-leeg svg path { stroke-dashoffset: 0; } }
`;

export const js = `
(() => {
  const draai = (kaart, aan) => {
    kaart.classList.toggle("im-aan", aan);
    kaart.querySelectorAll("[data-im-x-kaart-draai]").forEach((b) => b.setAttribute("aria-expanded", String(aan)));
    setTimeout(() => kaart.querySelector(aan ? ".im-x-kaart-achter .btn" : ".im-x-kaart-voor .btn").focus({ preventScroll: true }), 320);
  };
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const kaart = e.target.closest && e.target.closest(".im-x-kaart-flip.im-aan");
    if (kaart) draai(kaart, false);
  });
  document.addEventListener("click", (e) => {
    const f = e.target.closest && e.target.closest("[data-im-x-kaart-draai]");
    if (f) { const kaart = f.closest(".im-x-kaart-flip"); draai(kaart, !kaart.classList.contains("im-aan")); }
    const v = e.target.closest && e.target.closest("[data-im-x-kaart-vernieuw]");
    if (v) laad(v.closest(".card"));
    const link = e.target.closest && e.target.closest("a.im-x-kaart-link");
    if (link) e.preventDefault();
  });
  const laad = (kaart) => {
    if (kaart.classList.contains("im-x-kaart-laadt")) return;
    kaart.classList.add("im-x-kaart-laadt"); kaart.setAttribute("aria-busy", "true");
    setTimeout(() => {
      kaart.classList.remove("im-x-kaart-laadt"); kaart.removeAttribute("aria-busy");
      const delen = kaart.querySelectorAll(".im-x-kaart-inhoud > *");
      delen.forEach((el, i) => { el.style.animationDelay = (i * 80) + "ms"; el.classList.remove("im-x-kaart-in"); });
      void kaart.offsetWidth;
      delen.forEach((el) => el.classList.add("im-x-kaart-in"));
      kaart.querySelector(".im-x-kaart-tijd").textContent = "Bijgewerkt zojuist";
    }, 1300);
  };
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll("[data-im-x-kaart-vernieuw]").forEach((v) => laad(v.closest(".card")));
    e.target.querySelectorAll(".im-x-kaart-flip.im-aan").forEach((k) => { k.classList.remove("im-aan"); k.querySelectorAll("[data-im-x-kaart-draai]").forEach((b) => b.setAttribute("aria-expanded", "false")); });
  });
})();
`;

export const varianten = [
  variant("Klikbare kaart", `<a href="#openstaand" class="card im-x-kaart-k im-x-kaart-link"><div class="card-head"><h4>Openstaand</h4></div><p class="big-amount">€ 12.450,00</p><p class="muted" style="margin:4px 0 0">Debiteuren ouder dan 30 dagen</p><span class="im-x-kaart-meer">Bekijk de facturen <i aria-hidden="true">→</i></span></a>`,
    "De hele kaart is één link met één focusstaat. Bij hover of focus vult de accentrand bovenaan zich van links naar rechts, komt de kaart 2 px omhoog en schuift de pijl op."),
  variant("Omdraaien voor toelichting", `<div class="im-x-kaart-flip"><div class="im-x-kaart-flip-in"><section class="card im-x-kaart-k im-x-kaart-voor"><div class="card-head"><h4>Btw-stand</h4><button type="button" class="btn btn-text" data-im-x-kaart-draai aria-expanded="false">Hoe berekend?</button></div><p class="big-amount">€ 3.420,00</p><p class="muted" style="margin:4px 0 0">Te betalen dit kwartaal</p></section><section class="card im-x-kaart-k im-x-kaart-achter" aria-label="Berekening btw-stand"><dl><dt lang="nl">Verschul&shy;digde btw</dt><dd>€ 5.880,00</dd><dt lang="nl">Voor&shy;belasting</dt><dd>− € 2.460,00</dd><dt class="im-x-kaart-tot">Te betalen</dt><dd class="im-x-kaart-tot">€ 3.420,00</dd></dl><button type="button" class="btn btn-text" data-im-x-kaart-draai aria-expanded="true" style="margin-top:8px">Terug</button></section></div></div>`,
    "Een knop draait de kaart rustig om; op de achterkant staat hoe het kerncijfer is opgebouwd. Beide kanten zijn even hoog, dus het raster verspringt niet. De focus gaat mee naar de andere kant."),
  variant("Vernieuwen", `<section class="card im-x-kaart-k"><div class="card-head"><h4>Banksaldo</h4><button type="button" class="btn btn-secondary" data-im-x-kaart-vernieuw>Vernieuwen</button></div><div class="im-x-kaart-wissel"><div class="im-x-kaart-skelet" aria-hidden="true"><i style="width:70%;height:28px"></i><i style="width:55%"></i></div><div class="im-x-kaart-inhoud"><p class="big-amount">€ 8.912,75</p><p class="muted im-x-kaart-tijd" style="margin:4px 0 0">Bijgewerkt om 09:12</p></div></div></section>`,
    "Tijdens het ophalen staat een skelet op precies de plek van de inhoud (aria-busy); daarna vallen bedrag en tijd na elkaar in. De kaart verandert niet van hoogte."),
  variant("Accent met statuschip", `<section class="card im-x-kaart-k im-x-kaart-aandacht"><div class="card-head"><h4>Btw-aangifte Q3</h4><span class="badge badge-aandacht im-x-kaart-chip">Actie nodig</span></div><p class="big-amount">€ 1.980,00</p><p class="muted" style="margin:4px 0 0">Uiterlijk 31 oktober indienen</p></section>`,
    "De accentrand is zacht amber en de statuschip springt bij in beeld komen rustig in de kop. De status staat in tekst, niet alleen in kleur."),
  variant("Lege kaart", `<section class="card im-x-kaart-k"><div class="card-head"><h4>Facturen</h4></div><div class="im-x-kaart-leeg"><svg width="56" height="44" viewBox="0 0 56 44" aria-hidden="true"><rect x="1" y="1" width="54" height="42" rx="8" fill="none" stroke="#a9bdf5" stroke-width="1.5"/><path d="M20 22h16M28 14v16" fill="none" stroke="#316bf3" stroke-width="2" stroke-linecap="round"/></svg><strong>Nog geen facturen</strong><p class="muted" style="margin:0">Maak de eerste factuur aan.</p><button type="button" class="btn btn-primary">Factuur maken</button></div></section>`,
    "Een kaart zonder inhoud toont nooit een kale rand: een gestippeld vak met een plus tekent zich en er is één duidelijke actie."),
];
