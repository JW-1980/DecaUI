// Kandidaat-component Lijst (opsomming, genummerde lijst, itemlijst met iconen en acties).
// Ontwerp, geen implementatie in packages/ui (§2.1).
import { variant, staat } from "../runtime.mjs";

const sv = (d) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICO = {
  doc: sv('<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>'),
  bank: sv('<path d="M3 10 12 4l9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>'),
  klok: sv('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  vink: sv('<path d="m5 12.5 4.5 4.5L19 7.5"/>'),
};

const item = ({ ico = "doc", titel, tekst, meta = "", actie = "", stapel = false }) =>
  `<li class="nw-lijst-it${stapel ? " nw-lijst-stapel" : ""}"><span class="nw-lijst-ico">${ICO[ico]}</span><div class="nw-lijst-tk"><strong>${titel}</strong><span>${tekst}</span></div>${meta ? `<span class="nw-lijst-meta">${meta}</span>` : ""}${actie ? `<span class="nw-lijst-act">${actie}</span>` : ""}</li>`;
const knop = (t, label) => `<button type="button" class="btn btn-secondary nw-lijst-knop" aria-label="${label}">${t}</button>`;

export const css = `
/* Toestanden */
.nw-lijst-ul { margin: 0; padding-left: 1.25rem; color: var(--on-surface); font-size: .9375rem; line-height: 1.375rem; }
.nw-lijst-ul li { padding-left: 4px; margin-bottom: 6px; overflow-wrap: anywhere; }
.nw-lijst-ul li::marker { color: var(--primary); }
ol.nw-lijst-ul li::marker { font-weight: 700; }
.nw-lijst-items { margin: 0; padding: 0; list-style: none; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); overflow: hidden; }
.nw-lijst-it { display: grid; grid-template-columns: auto minmax(0, 1fr) auto auto; align-items: center; gap: 4px 12px; min-height: 64px; padding: 10px 14px; border-top: 1px solid var(--outline-variant); }
.nw-lijst-it:first-child { border-top: 0; }
.nw-lijst-ico { display: inline-flex; align-items: center; justify-content: center; width: 40px; height: 40px; border-radius: 10px; background: var(--surface-container); color: var(--primary); }
.nw-lijst-tk { display: grid; min-width: 0; }
.nw-lijst-tk strong { color: var(--on-surface); font-size: .875rem; line-height: 1.25rem; overflow-wrap: anywhere; }
.nw-lijst-tk span { color: var(--on-surface-variant); font-size: .8125rem; line-height: 1.125rem; overflow-wrap: anywhere; }
.nw-lijst-meta { color: var(--on-surface); font-size: .875rem; font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }
.nw-lijst-act { display: inline-flex; }
.nw-lijst-knop { min-height: 44px; padding: 0 12px; }
.nw-lijst-items, .im-x-lijst-uit { container-type: inline-size; }
@container (max-width: 420px) {
  .nw-lijst-it { grid-template-columns: auto minmax(0, 1fr); }
  .nw-lijst-meta { grid-column: 2; }
  .nw-lijst-act { grid-column: 1 / -1; }
  .nw-lijst-act .btn { width: 100%; }
}
.nw-lijst-it.nw-lijst-stapel { grid-template-columns: auto minmax(0, 1fr); }
.nw-lijst-stapel .nw-lijst-meta { grid-column: 2; }
.nw-lijst-stapel .nw-lijst-act { grid-column: 1 / -1; }
.nw-lijst-stapel .nw-lijst-act .btn { width: 100%; }
.nw-lijst-smal { max-width: 300px; }
.nw-lijst-leeg { display: grid; justify-items: center; gap: 6px; padding: 22px 16px; border: 1px dashed var(--outline); border-radius: 10px; text-align: center; background: var(--surface-low); }
.nw-lijst-leeg .nw-lijst-ico { background: var(--surface-lowest); }
.nw-lijst-leeg strong { color: var(--on-surface); }
.nw-lijst-leeg p { margin: 0; color: var(--on-surface-variant); font-size: .8125rem; }
.nw-lijst-leeg .btn { margin-top: 6px; }

/* Varianten: gedeelde opmaak */
.im-x-lijst { width: 100%; min-width: 0; margin: 0; padding: 0; list-style: none; }
.im-x-lijst > li { min-width: 0; }
.im-x-lijst .nw-lijst-tk strong { display: block; }

/* 1 gestaffeld inschuiven */
.im-x-lijst-stapel > li { animation: im-x-lijst-in .6s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(var(--i) * 110ms); }
@keyframes im-x-lijst-in { from { opacity: 0; transform: translateX(-14px); } to { opacity: 1; transform: none; } }
.im-x-lijst-stapel.nw-lijst-items { background: var(--surface-lowest); }

/* 2 tijdlijn */
.im-x-lijst-tijd { counter-reset: stap; position: relative; padding-left: 0; }
.im-x-lijst-tijd::before { content: ""; position: absolute; left: 15px; top: 16px; bottom: 16px; width: 2px; background: linear-gradient(180deg, #316bf3, #bfd3ff); transform-origin: top center; animation: im-x-lijst-lijn 1.4s .2s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-x-lijst-lijn { from { transform: scaleY(0); } to { transform: scaleY(1); } }
.im-x-lijst-tijd > li { position: relative; display: grid; grid-template-columns: 32px minmax(0, 1fr); gap: 12px; padding: 0 0 18px; counter-increment: stap; }
.im-x-lijst-tijd > li:last-child { padding-bottom: 0; }
.im-x-lijst-stip { display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 50%; border: 2px solid #316bf3; background: var(--surface-lowest); color: var(--primary); font-size: .8125rem; font-weight: 700; position: relative; z-index: 1; animation: im-x-lijst-stip .5s cubic-bezier(.3,1.4,.5,1) both; animation-delay: calc(.3s + var(--i) * 280ms); }
.im-x-lijst-stip::before { content: counter(stap); }
.im-x-lijst-klaar .im-x-lijst-stip { background: var(--primary); border-color: var(--primary); color: #fff; }
.im-x-lijst-wacht .im-x-lijst-stip { border-style: dashed; }
@keyframes im-x-lijst-stip { from { opacity: 0; transform: scale(.4); } to { opacity: 1; transform: none; } }
.im-x-lijst-tijd .nw-lijst-tk { padding-top: 3px; animation: im-x-lijst-in .6s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(.35s + var(--i) * 280ms); }

/* 3 zachte spot op de rij */
.im-x-lijst-spot > li { position: relative; }
.im-x-lijst-spot > li > * { position: relative; z-index: 1; }
.im-x-lijst-spot > li::before { content: ""; position: absolute; inset: 0; z-index: 0; background: radial-gradient(circle 120px at var(--mx) var(--my), rgba(49,107,243,.16), transparent 70%); opacity: 0; transition: opacity .3s; pointer-events: none; }
.im-x-lijst-spot > li:hover::before, .im-x-lijst-spot > li:focus-within::before, .im-x-lijst-spot > li:active::before { opacity: 1; }
.im-x-lijst-spot > li:focus-within { outline: 2px solid var(--secondary); outline-offset: -2px; }

/* 4 vinkjes aftekenen */
.im-x-lijst-vink > li + li { border-top: 1px solid var(--outline-variant); }
.im-x-lijst-rij { display: grid; grid-template-columns: 28px minmax(0, 1fr); align-items: center; gap: 12px; width: 100%; min-height: 48px; padding: 6px 8px; border: 0; border-radius: 8px; background: transparent; color: var(--on-surface); font: inherit; text-align: left; cursor: pointer; }
.im-x-lijst-rij:hover { background: var(--surface-low); }
.im-x-lijst-rij:focus-visible { outline: 2px solid var(--secondary); outline-offset: 1px; }
.im-x-lijst-doos { position: relative; display: inline-flex; align-items: center; justify-content: center; width: 24px; height: 24px; border: 2px solid var(--outline); border-radius: 6px; background: var(--surface-lowest); color: #fff; transition: background-color .25s, border-color .25s; }
.im-x-lijst-doos svg { width: 16px; height: 16px; stroke-dasharray: 22; stroke-dashoffset: 22; transition: stroke-dashoffset .35s .05s cubic-bezier(.2,.8,.2,1); }
.im-x-lijst-rij[aria-checked="true"] .im-x-lijst-doos { background: var(--primary); border-color: var(--primary); }
.im-x-lijst-rij[aria-checked="true"] .im-x-lijst-doos svg { stroke-dashoffset: 0; }
.im-x-lijst-tekst { justify-self: start; max-width: 100%; overflow-wrap: anywhere; transition: color .3s; }
.im-x-lijst-streep { background: linear-gradient(currentColor, currentColor) no-repeat 0 58% / 0 2px; -webkit-box-decoration-break: clone; box-decoration-break: clone; transition: background-size .4s cubic-bezier(.2,.8,.2,1); }
.im-x-lijst-rij[aria-checked="true"] .im-x-lijst-tekst { color: var(--on-surface-variant); }
.im-x-lijst-rij[aria-checked="true"] .im-x-lijst-streep { background-size: 100% 2px; }
.im-x-lijst-tel { margin: 10px 0 0; color: var(--on-surface-variant); font-size: .8125rem; }

/* 5 acties schuiven uit */
.im-x-lijst-uit > li { position: relative; display: flex; align-items: center; gap: 8px; min-height: 56px; padding: 6px 10px 6px 14px; border-bottom: 1px solid var(--outline-variant); overflow: hidden; }
.im-x-lijst-uit > li > .nw-lijst-tk { flex: 1 1 auto; min-width: 0; }
.im-x-lijst-acties { display: inline-flex; flex: none; gap: 4px; transform: translateX(14px); opacity: 0; transition: transform .3s cubic-bezier(.2,.8,.2,1), opacity .25s; }
.im-x-lijst-uit > li:hover .im-x-lijst-acties, .im-x-lijst-uit > li:focus-within .im-x-lijst-acties, .im-x-lijst-uit > li:active .im-x-lijst-acties { transform: none; opacity: 1; }
@media (hover: none) { .im-x-lijst-acties { transform: none; opacity: 1; } }
@container (max-width: 420px) {
  .im-x-lijst-uit > li { flex-wrap: wrap; }
  .im-x-lijst-uit > li > .nw-lijst-tk { flex: 1 1 calc(100% - 60px); }
  .im-x-lijst-acties { flex: 1 1 100%; transform: none; opacity: 1; }
  .im-x-lijst-acties .btn { flex: 1 1 0; }
}
@media (max-width: 380px) { .im-x-lijst-acties .btn { padding: 0 8px; } }
.im-x-lijst-uit > li::after { content: ""; position: absolute; left: 0; top: 10px; bottom: 10px; width: 3px; border-radius: 2px; background: #316bf3; transform: scaleY(0); transition: transform .3s cubic-bezier(.2,.8,.2,1); }
.im-x-lijst-uit > li:hover::after, .im-x-lijst-uit > li:focus-within::after { transform: scaleY(1); }

/* 6 glijdende selectie */
.im-x-lijst-kies { container-type: inline-size; position: relative; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface-lowest); padding: 4px; }
.im-x-lijst-glijder { position: absolute; left: 4px; right: 4px; top: 4px; height: 56px; border-radius: 9px; background: #dbe6ff; border: 1px solid #b6ccff; transform: translateY(calc(var(--k, 0) * 56px)); transition: transform .4s cubic-bezier(.2,.8,.2,1); pointer-events: none; }
.im-x-lijst-kies li { position: relative; z-index: 1; height: 56px; }
.im-x-lijst-keuze { position: relative; display: grid; grid-template-columns: 32px minmax(0, 1fr); align-items: center; gap: 10px; width: 100%; height: 56px; padding: 0 36px 0 12px; border: 0; border-radius: 9px; background: transparent; color: var(--on-surface); font: inherit; text-align: left; cursor: pointer; }
.im-x-lijst-keuze:focus-visible { outline: 2px solid var(--secondary); outline-offset: -2px; }
.im-x-lijst-keuze b { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: .875rem; }
.im-x-lijst-keuze small { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--on-surface-variant); font-size: .75rem; }
.im-x-lijst-keuze .nw-lijst-ico { width: 32px; height: 32px; border-radius: 8px; }
.im-x-lijst-keuze > i { position: absolute; right: 12px; top: 50%; translate: 0 -50%; color: var(--primary); font-style: normal; font-weight: 700; opacity: 0; transition: opacity .25s; }
@container (max-width: 300px) {
  .im-x-lijst-keuze { grid-template-columns: minmax(0, 1fr); }
  .im-x-lijst-keuze .nw-lijst-ico { display: none; }
}
.im-x-lijst-keuze[aria-current="true"] > i { opacity: 1; }

/* 7 uitklapbare items */
.im-x-lijst-uitklap { container-type: inline-size; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); overflow: hidden; }
.im-x-lijst-uitklap > li + li { border-top: 1px solid var(--outline-variant); }
.im-x-lijst-uitklap summary { display: grid; grid-template-columns: minmax(0, 1fr) auto auto; align-items: center; gap: 10px; min-height: 52px; padding: 6px 14px; cursor: pointer; list-style: none; font-size: .875rem; font-weight: 600; color: var(--on-surface); }
.im-x-lijst-uitklap summary::-webkit-details-marker { display: none; }
.im-x-lijst-uitklap summary:focus-visible { outline: 2px solid var(--secondary); outline-offset: -2px; }
.im-x-lijst-uitklap summary > span:first-child { overflow-wrap: break-word; hyphens: auto; }
@container (max-width: 340px) {
  .im-x-lijst-uitklap summary { grid-template-columns: minmax(0, 1fr) auto; }
  .im-x-lijst-uitklap summary .nw-lijst-meta { grid-column: 1; grid-row: 2; }
  .im-x-lijst-uitklap summary .im-x-lijst-chevron { grid-column: 2; grid-row: 1; }
}
.im-x-lijst-chevron { display: inline-flex; width: 24px; height: 24px; align-items: center; justify-content: center; color: var(--primary); transition: transform .3s cubic-bezier(.2,.8,.2,1); }
.im-x-lijst-uitklap details[open] .im-x-lijst-chevron { transform: rotate(180deg); }
.im-x-lijst-inhoud { padding: 0 14px 12px; color: var(--on-surface-variant); font-size: .8125rem; line-height: 1.25rem; animation: im-x-lijst-open .35s cubic-bezier(.2,.8,.2,1) both; }
.im-x-lijst-inhoud p { margin: 0 0 4px; overflow-wrap: anywhere; }
@keyframes im-x-lijst-open { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }

/* 8 voorstel van de assistent */
.im-x-lijst-voorstel > li { position: relative; overflow: hidden; padding: 12px; border: 1px dashed #7fa3f5; border-radius: 10px; background: #f3f7ff; transition: background-color .4s, border-color .4s, opacity .3s; }
.im-x-lijst-voorstel > li + li { margin-top: 8px; }
.im-x-lijst-voorstel > li[data-st="voorstel"]::after { content: ""; position: absolute; top: 0; bottom: 0; left: 0; width: 40%; background: linear-gradient(90deg, transparent, rgba(255,255,255,.75), transparent); transform: translateX(-120%); animation: im-x-lijst-veeg 3.4s ease-in-out 2 both; pointer-events: none; }
@keyframes im-x-lijst-veeg { to { transform: translateX(320%); } }
.im-x-lijst-voorstel > li[data-st="concept"] { border: 1px solid #a7f3d0; background: #ecfdf5; }
.im-x-lijst-voorstel > li[data-st="genegeerd"] { border-style: solid; border-color: var(--outline-variant); background: var(--surface-low); opacity: .8; }
.im-x-lijst-kop { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; }
.im-x-lijst-kop strong { font-size: .875rem; color: var(--on-surface); overflow-wrap: anywhere; }
.im-x-lijst-voorstel p { margin: 4px 0 0; color: var(--on-surface-variant); font-size: .8125rem; line-height: 1.125rem; overflow-wrap: anywhere; }
.im-x-lijst-knoppen { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
.im-x-lijst-knoppen .btn { flex: 1 1 8rem; }
.im-x-lijst-voorstel > li:not([data-st="voorstel"]) .im-x-lijst-knoppen .im-x-lijst-ja, .im-x-lijst-voorstel > li:not([data-st="voorstel"]) .im-x-lijst-knoppen .im-x-lijst-nee { display: none; }
.im-x-lijst-voorstel > li[data-st="voorstel"] .im-x-lijst-terug { display: none; }
.im-x-lijst-voorstel > li[data-st="concept"] .im-x-lijst-terug .nw-t1 { display: none; }
.im-x-lijst-voorstel > li[data-st="genegeerd"] .im-x-lijst-terug .nw-t2 { display: none; }

@media (prefers-reduced-motion: reduce) {
  .im-x-lijst-stapel > li, .im-x-lijst-tijd::before, .im-x-lijst-stip, .im-x-lijst-tijd .nw-lijst-tk, .im-x-lijst-inhoud, .im-x-lijst-voorstel > li::after { animation: none !important; }
  .im-x-lijst-acties, .im-x-lijst-glijder, .im-x-lijst-doos, .im-x-lijst-doos svg, .im-x-lijst-streep, .im-x-lijst-chevron { transition: none; }
}
`;

export const js = `(() => {
  // 4 vinkjes: role=checkbox met aria-checked, teller met aria-live.
  document.addEventListener("click", (e) => {
    const rij = e.target.closest && e.target.closest(".im-x-lijst-rij");
    if (rij) {
      rij.setAttribute("aria-checked", String(rij.getAttribute("aria-checked") !== "true"));
      const lijst = rij.closest(".im-x-lijst-vink"), tel = lijst && lijst.parentElement.querySelector(".im-x-lijst-tel");
      if (tel) {
        const n = lijst.querySelectorAll('[aria-checked="true"]').length, t = lijst.querySelectorAll(".im-x-lijst-rij").length;
        tel.textContent = n + " van " + t + " controles afgerond";
      }
      return;
    }
    // 6 glijdende selectie.
    const keuze = e.target.closest && e.target.closest(".im-x-lijst-keuze");
    if (keuze) {
      const ul = keuze.closest(".im-x-lijst-kies");
      ul.querySelectorAll(".im-x-lijst-keuze").forEach((k) => k.removeAttribute("aria-current"));
      keuze.setAttribute("aria-current", "true");
      const index = Array.prototype.indexOf.call(ul.querySelectorAll(".im-x-lijst-keuze"), keuze);
      ul.style.setProperty("--k", String(index));
      const st = ul.parentElement.querySelector(".im-x-lijst-tel");
      if (st) st.textContent = "Actieve administratie: " + keuze.querySelector("b").textContent + ".";
      return;
    }
    // 8 voorstel: accepteren maakt alleen een concept; boeken blijft aan de gebruiker.
    const knop = e.target.closest && e.target.closest(".im-x-lijst-ja, .im-x-lijst-nee, .im-x-lijst-terug");
    if (!knop) return;
    const li = knop.closest("li"), status = li.querySelector(".im-x-lijst-stat"), badge = li.querySelector(".badge");
    let st = "voorstel", tekst = "Voorstel van de assistent. Er is nog niets geboekt.", b = "Voorstel";
    if (knop.classList.contains("im-x-lijst-ja")) { st = "concept"; tekst = "Concept aangemaakt. Het wordt pas een boeking nadat u het zelf boekt."; b = "Concept"; }
    if (knop.classList.contains("im-x-lijst-nee")) { st = "genegeerd"; tekst = "Voorstel genegeerd. Er is niets vastgelegd."; b = "Genegeerd"; }
    li.dataset.st = st;
    const volgende = li.querySelector(st === "voorstel" ? ".im-x-lijst-ja" : ".im-x-lijst-terug"); if (volgende) volgende.focus({ preventScroll: true });
    if (status) status.textContent = tekst; if (badge) badge.textContent = b;
    badge.className = "badge " + (st === "concept" ? "badge-succes" : st === "genegeerd" ? "badge-neutraal" : "badge-info");
  });
  document.addEventListener("im-herspeel", (e) => {
    const f = e.target;
    f.querySelectorAll(".im-x-lijst-voorstel > li").forEach((li) => { li.dataset.st = "voorstel"; const s = li.querySelector(".im-x-lijst-stat"), b = li.querySelector(".badge"); if (s) s.textContent = "Voorstel van de assistent. Er is nog niets geboekt."; if (b) { b.textContent = "Voorstel"; b.className = "badge badge-info"; } });
  });
})();`;

const lijstItems = [
  { ico: "doc", titel: "Factuur 2026-0142", tekst: "Bakkerij De Linde, vervalt op 12 december 2026", meta: "€&nbsp;1.234,56" },
  { ico: "doc", titel: "Factuur 2026-0151", tekst: "Van der Meer Installatie, vervalt op 20 december 2026", meta: "€&nbsp;842,00" },
  { ico: "bank", titel: "Betaling ontvangen", tekst: "Hoekstra Advies, 24 november 2026", meta: "€&nbsp;2.500,00" },
];

export const sectie = {
  titel: "Lijst",
  doel: "Een opsomming, een genummerde lijst of een itemlijst met icoon, titel, beschrijving, meta en actie. Nog geen component in packages/ui; nu los gebouwd in 311 bestanden met `<ul>` of `<ol>`, met 157 verschillende klassen op `<ul>` (o.a. apps/web/src/paginas/BtwXbrlKaart.tsx, apps/web/src/paginas/TransitoriaPagina.tsx).",
  props: [
    ["Opsomming · genummerd", "boolean", "`ol` in plaats van `ul`; nummers in `primary` en vet."],
    ["Opsomming · ruimte", "'compact' | 'ruim'", "Afstand tussen punten (6px of 12px)."],
    ["Itemlijst · label", "string", "Toegankelijke naam van de lijst (`aria-label`) wanneer er geen zichtbare kop is."],
    ["Item · icoon", "ReactNode", "Decoratief icoon in een vak van 40px (`aria-hidden`)."],
    ["Item · titel / beschrijving", "ReactNode", "Titel (14/20, vet) en beschrijving (13/18, gedempt); beide breken af."],
    ["Item · meta", "ReactNode", "Bedrag, datum of status rechts; cijfers tabulair uitgelijnd."],
    ["Item · actie", "ReactNode", "Knop of koppeling rechts; heeft altijd een eigen toegankelijke naam, zoals `Openen: factuur 2026-0142`."],
    ["Item · href", "string", "Maakt de hele rij een koppeling; de actieknop vervalt dan."],
    ["Leeg", "ReactNode", "Wordt getoond wanneer er geen items zijn (`LegeToestand`), met een uitleg en eventueel een eerste stap."],
  ],
  staten: [
    staat("Opsomming", `<ul class="nw-lijst-ul"><li>Controleer de btw-codes van de verkoopfacturen.</li><li>Koppel de openstaande bankmutaties.</li><li>Leg de afschrijving van de bedrijfsauto vast.</li></ul>`, "Gewone `ul` met een marker in `primary`; geen losse klassen per scherm."),
    staat("Genummerd", `<ol class="nw-lijst-ul"><li>Sluit de maand december af.</li><li>Draai de btw-controle (21 punten).</li><li>Verstuur de aangifte zelf na uw akkoord.</li></ol>`, "Genummerde lijst voor een vaste volgorde; verzenden blijft een menselijke stap."),
    staat("Itemlijst", `<ul class="nw-lijst-items" aria-label="Recente documenten">${lijstItems.map((i) => item(i)).join("")}</ul>`, "Icoon, titel, beschrijving en meta; rijen minimaal 64px hoog, 1px-scheidingslijnen."),
    staat("Item met actie", `<ul class="nw-lijst-items" aria-label="Openstaande facturen">${item({ ...lijstItems[0], actie: knop("Openen", "Openen: factuur 2026-0142") })}${item({ ...lijstItems[1], actie: knop("Openen", "Openen: factuur 2026-0151") })}</ul>`, "De actieknop is 44px hoog en benoemt het item in zijn toegankelijke naam."),
    staat("Lege lijst", `<div class="nw-lijst-leeg"><span class="nw-lijst-ico">${ICO.klok}</span><strong>Geen openstaande facturen</strong><p>Nieuwe facturen verschijnen hier zodra ze zijn vastgelegd.</p><button type="button" class="btn btn-secondary">Factuur maken</button></div>`, "`LegeToestand`: wat er ontbreekt, waarom en wat de eerste stap is."),
    staat("Smal scherm (acties onder het item)", `<div class="nw-lijst-smal"><ul class="nw-lijst-items" aria-label="Openstaande facturen op een telefoon">${item({ ...lijstItems[0], actie: knop("Openen", "Openen: factuur 2026-0142"), stapel: true })}</ul></div>`, "Op 480px en smaller zakken bedrag en actie onder de tekst; de knop vult de breedte."),
  ],
  verbeterpunten: [
    "Eén `Opsomming` en één `Itemlijst` vervangen 157 klassencombinaties op `<ul>`; alleen echte opsommingen blijven een gewone lijst.",
    "De itemlijst legt icoon, titel, beschrijving, meta en actie vast, inclusief een toegankelijke naam per actie en het smalle gedrag; nu bouwt elk scherm dat zelf.",
    "De lege toestand hoort bij het component, zodat een lijst nooit leeg en zonder uitleg verschijnt.",
  ],
};

const stap = (i, klasse, titel, tekst) =>
  `<li class="${klasse}" style="--i:${i}"><span class="im-x-lijst-stip" style="--i:${i}" aria-hidden="true"></span><div class="nw-lijst-tk" style="--i:${i}"><strong>${titel}</strong><span>${tekst}</span></div></li>`;

const vink = (t, aan) =>
  `<li><button type="button" class="im-x-lijst-rij" role="checkbox" aria-checked="${aan}"><span class="im-x-lijst-doos"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></span><span class="im-x-lijst-tekst"><span class="im-x-lijst-streep">${t}</span></span></button></li>`;

const uitkl = (t, meta, tekst) =>
  `<li><details><summary><span>${t}</span><span class="nw-lijst-meta">${meta}</span><span class="im-x-lijst-chevron" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span></summary><div class="im-x-lijst-inhoud"><p>${tekst}</p></div></details></li>`;

const keuze = (i, titel, sub, aan) =>
  `<li><button type="button" class="im-x-lijst-keuze"${aan ? ' aria-current="true"' : ""}><span class="nw-lijst-ico">${ICO.bank}</span><span style="min-width:0"><b>${titel}</b><small>${sub}</small></span><i aria-hidden="true">&#10003;</i></button></li>`;

const voorstel = (i, titel, tekst) =>
  `<li data-st="voorstel"><div class="im-x-lijst-kop"><strong>${titel}</strong><span class="badge badge-info">Voorstel</span></div><p>${tekst}</p><p class="im-x-lijst-stat" role="status">Voorstel van de assistent. Er is nog niets geboekt.</p><div class="im-x-lijst-knoppen"><button type="button" class="btn btn-primary im-x-lijst-ja">Concept maken</button><button type="button" class="btn btn-secondary im-x-lijst-nee">Negeren</button><button type="button" class="btn btn-secondary im-x-lijst-terug"><span class="nw-t1">Opnieuw bekijken</span><span class="nw-t2">Ongedaan maken</span></button></div></li>`;

export const varianten = [
  variant("Gestaffeld inschuiven", `<ul class="im-x-lijst nw-lijst-items im-x-lijst-stapel" aria-label="Recente documenten">${lijstItems.map((i, n) => item(i).replace('<li class="nw-lijst-it"', `<li class="nw-lijst-it" style="--i:${n}"`)).join("")}</ul>`, "De rijen schuiven na elkaar rustig binnen (opacity en transform). Opnieuw afspelen toont de volgorde nogmaals."),
  variant("Tijdlijn die zich opbouwt", `<ol class="im-x-lijst im-x-lijst-tijd" aria-label="Stappen van de btw-aangifte">${stap(0, "im-x-lijst-klaar", "Facturen vastgelegd", "42 verkoop- en inkoopfacturen")}${stap(1, "im-x-lijst-klaar", "Btw gecontroleerd", "21 van 21 punten in orde")}${stap(2, "im-x-lijst-wacht", "Aangifte klaar voor akkoord", "Wacht op uw controle")}${stap(3, "im-x-lijst-wacht", "Verzenden door u", "Gebeurt nooit automatisch")}</ol>`, "Een lijn trekt zich van boven naar beneden en de stappen lichten na elkaar op. Gestippelde stappen wachten op u."),
  variant("Zachte spot op de rij", `<ul class="im-x-lijst nw-lijst-items im-x-lijst-spot" aria-label="Documenten met spot">${lijstItems.map((i) => item(i).replace('<li class="nw-lijst-it"', '<li data-im-spot class="nw-lijst-it"')).join("")}</ul>`, "Een lichtblauwe gloed volgt de aanwijzer; bij toetsenbordfocus of aanraking staat de gloed er ook."),
  variant("Vinkjes die zich aftekenen", `<div style="width:100%"><ul class="im-x-lijst im-x-lijst-vink" aria-label="Controles voor het afsluiten">${vink("Bankmutaties gekoppeld", true)}${vink("Btw-codes gecontroleerd", true)}${vink("Afschrijvingen vastgelegd", false)}${vink("Periode klaar voor afsluiting", false)}</ul><p class="im-x-lijst-tel" role="status">2 van 4 controles afgerond</p></div>`, "Het vinkje wordt getekend en de tekst krijgt een doorhaling die inschuift; de stand staat ook als aria-checked."),
  variant("Acties schuiven uit", `<ul class="im-x-lijst nw-lijst-items im-x-lijst-uit" aria-label="Openstaande facturen">${lijstItems.slice(0, 2).map((i, n) => `<li><span class="nw-lijst-ico">${ICO.doc}</span><div class="nw-lijst-tk"><strong>${i.titel}</strong><span>${i.tekst}</span></div><span class="im-x-lijst-acties"><button type="button" class="btn btn-secondary nw-lijst-knop" aria-label="Openen: ${i.titel}">Openen</button><button type="button" class="btn btn-text nw-lijst-knop" aria-label="Herinner: ${i.titel}">Herinner</button></span></li>`).join("")}</ul>`, "De acties glijden zacht in bij hover, focus of tik; op een aanraakscherm staan ze altijd zichtbaar."),
  variant("Glijdende selectie", `<div style="width:100%"><div class="im-x-lijst-kies" style="--k:0"><span class="im-x-lijst-glijder" aria-hidden="true"></span><ul class="im-x-lijst" aria-label="Administratie kiezen">${keuze(0, "Bakkerij De Linde", "Boekjaar 2026", true)}${keuze(1, "Hoekstra Advies", "Boekjaar 2026", false)}${keuze(2, "Van der Meer Installatie", "Boekjaar 2025", false)}</ul></div><p class="im-x-lijst-tel" role="status">Actieve administratie: Bakkerij De Linde.</p></div>`, "Een zachte markering glijdt naar het gekozen item; de stand staat ook in aria-current en in de tekst eronder."),
  variant("Uitklapbare items", `<ul class="im-x-lijst im-x-lijst-uitklap" aria-label="Posten met uitleg">${uitkl("Voorbelasting kantoorkosten", "€&nbsp;312,40", "Berekend over de facturen van het derde kwartaal; de rekenkern heeft het bedrag nagerekend.")}${uitkl("Afschrijving bedrijfsauto", "€&nbsp;1.200,00", "Lineair over 5 jaar, eerste termijn in oktober 2026.")}</ul>`, "Echte details en summary; de inhoud schuift zacht binnen en de pijl draait mee. Toetsenbord: Enter of spatie."),
  variant("Voorstel van de assistent", `<ul class="im-x-lijst im-x-lijst-voorstel" aria-label="Voorstellen">${voorstel(0, "Hoekstra Advies, €&nbsp;2.500,00", "Matcht met factuur 2026-0119.")}</ul>`, "Een zachte veeg laat zien dat het een voorstel is. Accepteren maakt alleen een concept; boeken doet u zelf."),
];
