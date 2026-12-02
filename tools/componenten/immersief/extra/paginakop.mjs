// Paginakop: zeven aanvullende varianten. Zachte kleuren, geen verloopcirkels; beweging reageert op hover, focus,
// klik of de knop Opnieuw afspelen. Alleen transform en opacity worden geanimeerd.
import { variant } from "../runtime.mjs";

export const css = `
.im-x-paginakop-k { width: 100%; min-width: 0; display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 10px; padding-bottom: 14px; border-bottom: 1px solid var(--outline-variant); position: relative; }
.im-x-paginakop-k > div { min-width: 0; flex: 1 1 160px; }
.im-x-paginakop-k .page-title { line-height: 1.25; overflow-wrap: anywhere; }
.im-x-paginakop-k p { margin: 4px 0 0; color: var(--on-surface-variant); font-size: .86rem; overflow-wrap: anywhere; }
.im-x-paginakop-nb { white-space: nowrap; }
.im-x-paginakop-k .page-actions { flex-wrap: wrap; }
.im-x-paginakop-k :focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
/* 1 onderlijn */
.im-x-paginakop-lijn::after { content: ""; position: absolute; left: 0; right: 0; bottom: -1px; height: 2px; border-radius: 2px; background: linear-gradient(90deg, #00288e, #316bf3 60%, #9db8f7); transform-origin: left; transform: scaleX(.18); transition: transform .6s cubic-bezier(.2,.8,.2,1); }
.im-x-paginakop-lijn:hover::after, .im-x-paginakop-lijn:focus-within::after { transform: scaleX(1); }
.im-state.im-actief .im-x-paginakop-lijn::after { animation: im-x-paginakop-lijn 1.6s .2s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-x-paginakop-lijn { 0% { transform: scaleX(.18); } 55% { transform: scaleX(1); } 100% { transform: scaleX(.18); } }
/* 2 statusbadge */
.im-x-paginakop-tint { padding: 14px 14px 14px; border: 1px solid #dfe6f7; border-radius: 12px; background: linear-gradient(180deg, #f6f8ff, #ffffff); }
.im-x-paginakop-titel { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-start; gap: 6px 10px; }
.im-x-paginakop-titel .page-title { min-width: 0; }
.im-x-paginakop-status { min-height: 32px; padding: 0 10px; border-radius: 999px; border: 1px solid var(--outline-variant); background: var(--surface-lowest); font: inherit; font-size: .74rem; font-weight: 700; cursor: pointer; display: inline-grid; justify-items: start; flex: 0 0 auto; position: relative; }
.im-x-paginakop-status::after { content: ""; position: absolute; inset: -6px 0; }
.im-x-paginakop-status > span { grid-area: 1 / 1; display: inline-flex; align-items: center; gap: 6px; transition: opacity .3s, transform .35s cubic-bezier(.2,.8,.2,1); }
.im-x-paginakop-status > span { white-space: nowrap; }
.im-x-paginakop-status > span:not(.im-x-paginakop-nu) { position: absolute; left: 10px; top: 0; bottom: 0; opacity: 0; transform: translateY(6px); pointer-events: none; }
.im-x-paginakop-status i { width: 7px; height: 7px; border-radius: 50%; background: currentColor; }
.im-x-paginakop-status[data-s="0"] { color: var(--on-surface-variant); background: var(--surface-low); }
.im-x-paginakop-status[data-s="1"] { color: var(--info-tekst); background: var(--info-vlak); border-color: var(--info-rand); }
.im-x-paginakop-status[data-s="2"] { color: var(--succes-tekst); background: var(--succes-vlak); border-color: var(--succes-rand); }
.im-x-paginakop-status { transition: background-color .3s, color .3s, border-color .3s; }
/* 3 terug-link */
.im-x-paginakop-terug { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; margin: -8px 0 0 -6px; padding: 0 6px; border-radius: 8px; color: var(--secondary); font-weight: 600; font-size: .82rem; text-decoration: none; }
.im-x-paginakop-terug span { display: inline-block; transition: transform .35s cubic-bezier(.2,.8,.2,1); }
.im-x-paginakop-terug:hover span, .im-x-paginakop-terug:focus-visible span { transform: translateX(-4px); }
.im-x-paginakop-terug:hover { background: var(--surface-low); }
.im-state.im-actief .im-x-paginakop-schuif { animation: im-x-paginakop-in .55s .1s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-x-paginakop-in { from { opacity: 0; transform: translateX(-10px); } }
/* 4 kerncijfers */
.im-x-paginakop-kpi { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
.im-x-paginakop-kpi > div { flex: 1 1 100px; min-width: 0; padding: 8px 10px; border-radius: 10px; background: var(--surface-low); border: 1px solid #e1e8f8; transition: transform .3s cubic-bezier(.2,.8,.2,1), border-color .3s; }
.im-x-paginakop-kpi > div:hover { transform: translateY(-2px); border-color: #b9cbf3; }
.im-x-paginakop-kpi small { display: block; font-size: .72rem; color: var(--on-surface-variant); }
.im-x-paginakop-kpi strong { font-variant-numeric: tabular-nums; white-space: nowrap; }
/* 5 hulp klapt uit */
.im-x-paginakop-hulpk { width: 44px; height: 44px; margin: -10px 0; padding: 0; border: 0; background: transparent; display: inline-grid; place-items: center; cursor: pointer; border-radius: 50%; vertical-align: middle; }
.im-x-paginakop-hulpk .help-dot { transition: transform .35s cubic-bezier(.2,.8,.2,1), background-color .3s, color .3s; }
.im-x-paginakop-hulpk[aria-expanded="true"] .help-dot { background: var(--primary); color: #fff; border-color: var(--primary); transform: rotate(360deg); }
.im-x-paginakop-uitleg { visibility: hidden; transition: visibility 0s .45s; }
.im-x-paginakop-uitleg.im-x-paginakop-open { visibility: visible; transition-delay: 0s; }
.im-x-paginakop-uitleg p { margin: 8px 0 0; padding: 8px 10px; border-left: 3px solid #9db8f7; background: var(--surface-low); border-radius: 0 8px 8px 0; font-size: .82rem; opacity: 0; transform: translateY(-4px); transition: opacity .35s .1s, transform .45s .1s cubic-bezier(.2,.8,.2,1); }
.im-x-paginakop-open p { opacity: 1; transform: none; }
/* 6 krimpende kop */
.im-x-paginakop-scroll { width: 100%; height: 190px; overflow: auto; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); overscroll-behavior: contain; }
.im-x-paginakop-plak { position: sticky; top: 0; z-index: 1; padding: 12px 12px 10px; background: #fff; border-bottom: 1px solid var(--outline-variant); transition: box-shadow .35s; }
.im-x-paginakop-plak .page-title { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; transition: font-size .3s cubic-bezier(.2,.8,.2,1); }
.im-x-paginakop-klein .im-x-paginakop-plak .page-title { font-size: 1.1rem; }
.im-x-paginakop-intro { display: grid; grid-template-rows: 1fr; transition: grid-template-rows .35s cubic-bezier(.2,.8,.2,1), opacity .25s; }
.im-x-paginakop-intro > div { min-height: 0; overflow: hidden; }
.im-x-paginakop-plak p { margin: 2px 0 0; font-size: .82rem; line-height: 1.3; color: var(--on-surface-variant); }
.im-x-paginakop-klein .im-x-paginakop-plak { box-shadow: 0 6px 14px #0f2a5c14; }
.im-x-paginakop-klein .im-x-paginakop-intro { grid-template-rows: 0fr; opacity: 0; }
.im-x-paginakop-regels { margin: 0; padding: 6px 12px 12px; list-style: none; font-size: .82rem; }
.im-x-paginakop-bedrag { font-variant-numeric: tabular-nums; white-space: nowrap; }
.im-x-paginakop-regels li { display: flex; justify-content: space-between; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--outline-variant); }
/* 7 kruimelpad */
.im-x-paginakop-kruim { position: relative; display: flex; flex-wrap: wrap; align-items: center; gap: 2px; margin: -6px 0 4px -8px; padding: 0; list-style: none; font-size: .8rem; }
.im-x-paginakop-kruim li { display: flex; align-items: center; color: var(--on-surface-variant); }
.im-x-paginakop-kruim li + li::before { content: "›"; padding: 0 2px; color: var(--outline); }
.im-x-paginakop-kruim a { position: relative; display: inline-flex; align-items: center; min-height: 44px; padding: 0 8px; color: var(--secondary); text-decoration: none; border-radius: 6px; }
.im-x-paginakop-kruim a::after { content: ""; position: absolute; left: 8px; right: 8px; bottom: 9px; height: 2px; border-radius: 2px; background: #6f95ee; transform: scaleX(0); transform-origin: left; transition: transform .35s cubic-bezier(.2,.8,.2,1); }
.im-x-paginakop-kruim a:hover::after, .im-x-paginakop-kruim a:focus-visible::after { transform: scaleX(1); }
.im-x-paginakop-kruim [aria-current] { padding: 0 8px; color: var(--on-surface); font-weight: 600; }
@media (prefers-reduced-motion: reduce) { .im-x-paginakop-plak .page-title, .im-x-paginakop-intro { transition: none; } .im-x-paginakop-lijn::after { transform: scaleX(1); } .im-x-paginakop-uitleg p { opacity: 1; transform: none; } }
`;

export const js = `
(() => {
  const statussen = ["Concept", "Gecontroleerd", "Definitief"];
  document.addEventListener("click", (e) => {
    const s = e.target.closest && e.target.closest("[data-im-x-paginakop-status]");
    if (s) {
      const n = (Number(s.dataset.s) + 1) % 3;
      s.dataset.s = n;
      s.querySelectorAll(":scope > span").forEach((x, i) => x.classList.toggle("im-x-paginakop-nu", i === n));
      s.setAttribute("aria-label", "Status: " + statussen[n] + ". Klik voor de volgende status.");
      return;
    }
    const h = e.target.closest && e.target.closest("[data-im-x-paginakop-hulp]");
    if (h) {
      const open = h.getAttribute("aria-expanded") !== "true";
      h.setAttribute("aria-expanded", String(open));
      document.getElementById(h.getAttribute("aria-controls")).classList.toggle("im-x-paginakop-open", open);
      return;
    }
    const t = e.target.closest && e.target.closest("[data-im-x-paginakop-terug]");
    if (t) e.preventDefault();
  });
  document.querySelectorAll("[data-im-x-paginakop-krimp]").forEach((el) => {
    let gepland = false;
    el.addEventListener("scroll", () => {
      if (gepland) return; gepland = true;
      requestAnimationFrame(() => { gepland = false; const k = el.classList.contains("im-x-paginakop-klein"); if (!k && el.scrollTop > 16) el.classList.add("im-x-paginakop-klein"); else if (k && el.scrollTop < 6) el.classList.remove("im-x-paginakop-klein"); });
    }, { passive: true });
  });
  document.addEventListener("im-herspeel", (e) => {
    const el = e.target.querySelector && e.target.querySelector("[data-im-x-paginakop-krimp]");
    if (!el) return;
    el.scrollTo({ top: 0 }); setTimeout(() => el.scrollTo({ top: 90, behavior: "smooth" }), 350);
  });
})();
`;

const kruim = (delen) => `<ol class="im-x-paginakop-kruim" aria-label="Kruimelpad">${delen.map((d, i) => i === delen.length - 1 ? `<li><span aria-current="page">${d}</span></li>` : `<li><a href="#" data-im-x-paginakop-terug>${d}</a></li>`).join("")}</ol>`;

export const varianten = [
  variant("Onderlijn die meegroeit", `<header class="im-x-paginakop-k im-x-paginakop-lijn"><div><h2 class="page-title">Facturen</h2><p>Alle verkoopfacturen van deze administratie.</p></div><div class="page-actions"><button type="button" class="btn btn-primary">Toevoegen</button></div></header>`, "Een smalle lijn in de blauwe familie onder de kop groeit uit over de hele breedte bij hover of focus op de kop, en loopt kort heen en terug bij Opnieuw afspelen. Rustige markering van de actieve pagina."),
  variant("Status bij de titel", `<header class="im-x-paginakop-k im-x-paginakop-tint" style="border-bottom:1px solid #dfe6f7"><div><div class="im-x-paginakop-titel"><h2 class="page-title">Offerte <span class="im-x-paginakop-nb">O-2026-031</span></h2><button type="button" class="im-x-paginakop-status" data-s="0" data-im-x-paginakop-status aria-label="Status: Concept. Klik voor de volgende status."><span class="im-x-paginakop-nu"><i></i>Concept</span><span><i></i>Gecontroleerd</span><span><i></i>Definitief</span></button></div><p>Studio Jansen · geldig tot <span class="im-x-paginakop-nb">15-12-2026</span></p></div></header>`, "De status bij de titel (naast of eronder, naar de breedte). Klik op de status: de tekst schuift omhoog naar de volgende stand en de tint loopt zacht mee. Kleur en tekst zeggen hetzelfde."),
  variant("Terug-link en binnenschuivende titel", `<header class="im-x-paginakop-k"><div><a href="#" class="im-x-paginakop-terug" data-im-x-paginakop-terug><span aria-hidden="true">‹</span> Relaties</a><h2 class="page-title im-x-paginakop-schuif">Bakkerij De Vries B.V.</h2><p>Klant sinds 2021 · KvK 12345678</p></div><div class="page-actions"><button type="button" class="btn btn-secondary">Bewerken</button></div></header>`, "Vaste plaats voor de terug-link; het pijltje wijkt bij hover of focus naar links en de titel schuift rustig binnen. Voor detailpagina's onder een lijst."),
  variant("Kerncijfers in de kop", `<header class="im-x-paginakop-k" style="display:block"><h2 class="page-title">Debiteuren</h2><p>Openstaande posten per <span class="im-x-paginakop-nb">25-11-2026</span>.</p><div class="im-x-paginakop-kpi"><div><small>Openstaand</small><strong data-im-tel="18352.55">€ 18.352,55</strong></div><div><small>Vervallen</small><strong data-im-tel="2064.80">€ 2.064,80</strong></div></div></header>`, "Twee kerncijfers onder de intro tellen op wanneer de kop in beeld komt; de vakjes komen iets omhoog bij hover. Voor een overzichtspagina met één of twee hoofdgetallen."),
  variant("Hulpknop klapt uitleg uit", `<header class="im-x-paginakop-k" style="display:block"><h2 class="page-title">Btw-aangifte <button type="button" class="im-x-paginakop-hulpk" data-im-x-paginakop-hulp aria-expanded="false" aria-controls="im-x-paginakop-uitleg" aria-label="Uitleg over de btw-aangifte"><span class="help-dot" aria-hidden="true">?</span></button></h2><p>Tijdvak Q4 2026 · per kwartaal</p><div class="im-x-paginakop-uitleg" id="im-x-paginakop-uitleg"><div><p>De app vult de rubrieken uit de boekingen; jij controleert en verstuurt zelf. Er gaat niets weg zonder jouw bevestiging.</p></div></div></header>`, "De hulpknop naast de titel draait om en laat de uitleg vloeiend verschijnen onder de intro; de ruimte is vooraf gereserveerd, zodat de titel niet verspringt. Klik op het vraagteken."),
  variant("Kop krimpt bij scrollen", `<div class="im-x-paginakop-scroll" data-im-x-paginakop-krimp tabindex="0" role="region" aria-label="Grootboekkaart, scrollbaar"><header class="im-x-paginakop-plak"><h2 class="page-title">Grootboek 4000</h2><div class="im-x-paginakop-intro"><div><p>Huur bedrijfsruimte · 2026</p></div></div></header><ul class="im-x-paginakop-regels">${[["01-11", "€ 640,00"], ["01-10", "€ 640,00"], ["01-09", "€ 640,00"], ["01-08", "€ 640,00"], ["01-07", "€ 640,00"], ["01-06", "€ 640,00"]].map(([d, b]) => `<li><span><span class="im-x-paginakop-nb">${d}-2026</span> · Huur</span><span class="im-x-paginakop-bedrag">${b}</span></li>`).join("")}</ul></div>`, "In een lange pagina blijft de kop staan en wordt hij compacter zodra je scrolt: de intro klapt vloeiend in zodat de kop lager wordt, en er komt een zachte schaduw. Scroll in het kader."),
  variant("Kruimelpad met groeiende onderstreping", `<header class="im-x-paginakop-k"><div>${kruim(["Rapportages", "Balans"])}<h2 class="page-title">Balans per <span class="im-x-paginakop-nb">31-10-2026</span></h2><p>Bakkerij De Vries B.V.</p></div></header>`, "Elke schakel in het kruimelpad krijgt bij hover of focus een onderstreping die van links groeit; de huidige pagina is vet en geen link. Aanraakdoelen van 44 px."),
];
