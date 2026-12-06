// Kandidaat-component Sectiekop met acties of status rechts. Ontwerp, geen implementatie in packages/ui (§2.1).
import { variant, staat } from "../runtime.mjs";

const pijl = `<svg class="im-x-sectiekop-pijl" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`;
const plus = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`;

// Een sectie zoals de pagina haar toont: kop (titel links, rechts status/telling/knop) en daaronder inhoud.
const sk = (id, { n = 3, titel, sub = "", rechts = "", corps = "Hieronder staat de inhoud van de sectie.", klasse = "" }) =>
  `<section class="nw-sectiekop-sectie ${klasse}" aria-labelledby="nw-sectiekop-${id}"><div class="nw-sectiekop-kop"><div class="nw-sectiekop-tekst"><h4 id="nw-sectiekop-${id}" class="nw-sectiekop-h nw-sectiekop-n${n}">${titel}</h4>${sub ? `<p class="nw-sectiekop-sub">${sub}</p>` : ""}</div>${rechts ? `<div class="nw-sectiekop-rechts">${rechts}</div>` : ""}</div><p class="nw-sectiekop-corps">${corps}</p></section>`;

const badge = (toon, icoon, tekst) => `<span class="badge badge-${toon}"><span aria-hidden="true">${icoon}</span>${tekst}</span>`;

export const css = `
/* Gedeelde kop (toestanden en varianten) */
.nw-sectiekop-sectie, .im-x-sectiekop-vak { min-width: 0; max-width: 100%; }
.nw-sectiekop-kop, .im-x-sectiekop-kop { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 16px; min-width: 0; }
.nw-sectiekop-tekst { flex: 1 1 15rem; min-width: 0; }
.im-x-sectiekop-tekst { flex: 1 1 7rem; min-width: 0; }
.nw-sectiekop-rechts, .im-x-sectiekop-rechts { flex: 0 1 auto; display: flex; flex-wrap: wrap; align-items: center; gap: 8px; min-width: 0; color: var(--on-surface-variant); font-size: .8125rem; }
.state .nw-sectiekop-h, .im-state .im-x-sectiekop-h { margin: 0; color: var(--on-surface); font-family: var(--font); font-weight: 600; overflow-wrap: break-word; min-width: 0; }
.state .nw-sectiekop-n2 { font-size: 1.25rem; line-height: 1.75rem; letter-spacing: -.01em; }
.state .nw-sectiekop-n3, .im-state .im-x-sectiekop-h { font-size: 1.125rem; line-height: 1.5rem; letter-spacing: -.005em; }
.state .nw-sectiekop-n4 { font-size: 1rem; line-height: 1.5rem; }
.state .nw-sectiekop-sub, .im-state .im-x-sectiekop-sub { margin: 2px 0 0; color: var(--on-surface-variant); font-size: .8125rem; line-height: 1.125rem; }
.state .nw-sectiekop-corps, .im-state .im-x-sectiekop-corps { margin: 10px 0 0; padding: 10px 12px; border: 1px dashed var(--outline-variant); border-radius: 8px; color: var(--on-surface-variant); font-size: .875rem; line-height: 1.25rem; }
.nw-sectiekop-telling, .im-x-sectiekop-telling { color: var(--on-surface-variant); font-size: .8125rem; font-variant-numeric: tabular-nums; white-space: nowrap; }
.nw-sectiekop-telling b, .im-x-sectiekop-telling b { color: var(--on-surface); font-weight: 600; }
.nw-sectiekop-smal { max-width: 280px; }
.states > .state:has(.nw-sectiekop-breed), .im-grid > .im-state:has(.nw-sectiekop-breed) { grid-column: 1 / -1; }
.nw-sectiekop-ruimte { display: grid; gap: 14px; }
.nw-sectiekop-rij { display: flex; align-items: center; gap: 10px; min-width: 0; }
.nw-sectiekop-rij code { flex: none; min-width: 3.5rem; color: var(--on-surface-variant); font-family: var(--mono); font-size: .72rem; }
.nw-sectiekop-rij .nw-sectiekop-kop { flex: 1 1 auto; }
.nw-sectiekop-pagina { display: grid; gap: 16px; padding: 14px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-low); }
.nw-sectiekop-pagina > section { padding: 12px; border-radius: 8px; background: var(--surface-lowest); border: 1px solid var(--outline-variant); }
.nw-sectiekop-pagina .nw-sectiekop-pagtitel { margin: 0; font-size: 1.5rem; line-height: 2rem; font-weight: 600; letter-spacing: -.015em; color: var(--on-surface); }
@media (max-width: 480px) { .state .nw-sectiekop-pagtitel { font-size: 1.25rem; line-height: 1.75rem; } }

/* Varianten: gedeelde delen */
.im-state .im-x-sectiekop-vak { width: 100%; }
.im-x-sectiekop-knop { display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-height: 44px; min-width: 44px; padding: 0 14px; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-size: .875rem; font-weight: 600; cursor: pointer; position: relative; transition: background-color .2s, transform .25s cubic-bezier(.2,.8,.2,1); }
.im-x-sectiekop-knop:hover { background: var(--surface-low); }
.im-x-sectiekop-knop:focus-visible, .im-x-sectiekop-trek:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.im-x-sectiekop-knop:active { transform: scale(.97); }

/* 1 onderlijn die zich tekent */
.im-x-sectiekop-lijn { position: relative; padding-bottom: 12px; }
.im-x-sectiekop-lijn::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 1px; background: var(--outline-variant); }
.im-x-sectiekop-lijn::before { content: ""; position: absolute; z-index: 1; left: 0; bottom: 0; width: 64px; max-width: 40%; height: 3px; border-radius: 2px; background: linear-gradient(90deg, #00288e, #316bf3); transform-origin: left center; animation: im-x-sectiekop-teken .9s .15s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-x-sectiekop-teken { from { transform: scaleX(0); } to { transform: scaleX(1); } }

/* 2 levende status */
.im-x-sectiekop-chip { display: inline-flex; align-items: center; gap: 8px; min-height: 28px; padding: 2px 10px 2px 8px; border: 1px solid #c3d4fb; border-radius: 999px; background: #eef3ff; color: #0b3a8c; font-size: .8125rem; font-weight: 600; }
.im-x-sectiekop-punt { position: relative; flex: none; width: 8px; height: 8px; border-radius: 50%; background: #316bf3; }
.im-x-sectiekop-punt::after { content: ""; position: absolute; inset: 0; border-radius: 50%; background: #316bf3; opacity: 0; }
.im-x-sectiekop-live .im-x-sectiekop-punt::after { animation: im-x-sectiekop-puls 1.8s ease-out infinite; }
@keyframes im-x-sectiekop-puls { from { opacity: .5; transform: scale(1); } to { opacity: 0; transform: scale(3); } }
.im-x-sectiekop-klaar .im-x-sectiekop-chip { border-color: #b7e0c4; background: #eaf7ee; color: #14532d; }
.im-x-sectiekop-klaar .im-x-sectiekop-punt { background: #1f8a4c; }

/* 3 inklapbare kop */
.im-x-sectiekop-trek { display: flex; align-items: center; gap: 8px; width: 100%; min-height: 44px; margin: 0 0 0 -8px; padding: 0 8px; border: 0; border-radius: 6px; background: transparent; color: inherit; font: inherit; text-align: left; cursor: pointer; }
.im-x-sectiekop-trek:hover { background: var(--surface-low); }
.im-x-sectiekop-trek > span:first-child { min-width: 0; overflow-wrap: break-word; }
.im-x-sectiekop-pijl { flex: none; color: var(--primary); transition: transform .3s cubic-bezier(.2,.8,.2,1); }
.im-x-sectiekop-trek[aria-expanded="false"] .im-x-sectiekop-pijl { transform: rotate(-90deg); }
.im-x-sectiekop-paneel { display: grid; grid-template-rows: 1fr; transition: grid-template-rows .35s cubic-bezier(.2,.8,.2,1), opacity .25s, visibility .35s; }
.im-x-sectiekop-paneel > div { overflow: hidden; min-height: 0; }
.im-x-sectiekop-paneel[data-open="false"] { grid-template-rows: 0fr; opacity: 0; visibility: hidden; }
.im-state .im-x-sectiekop-paneel .im-x-sectiekop-corps { margin-top: 6px; }
.im-x-sectiekop-tekst > .im-x-sectiekop-h { margin: 0; }

/* 4 telling met voortgang */
.im-x-sectiekop-spoor { height: 4px; margin-top: 10px; border-radius: 2px; background: var(--surface-container); overflow: hidden; }
.im-x-sectiekop-spoor i { display: block; width: 100%; height: 100%; border-radius: 2px; background: linear-gradient(90deg, #00288e, #316bf3); transform-origin: left center; transform: scaleX(.667); animation: im-x-sectiekop-vul 1.1s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-x-sectiekop-vul { from { transform: scaleX(0); } to { transform: scaleX(.667); } }

/* 5 lichtvlek bij aanwijzen of focus */
.im-x-sectiekop-spot { position: relative; margin: -8px; padding: 8px; border-radius: 10px; isolation: isolate; }
.im-x-sectiekop-spot::before { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: 10px; background: radial-gradient(220px circle at var(--mx) var(--my), rgba(49,107,243,.13), transparent 70%); opacity: 0; transition: opacity .3s; pointer-events: none; }
.im-x-sectiekop-spot:hover::before, .im-x-sectiekop-spot:focus-within::before, .im-x-sectiekop-spot:active::before { opacity: 1; }
.im-x-sectiekop-spot::after { content: ""; position: absolute; left: 0; top: 10px; bottom: 10px; width: 3px; border-radius: 2px; background: linear-gradient(180deg, #00288e, #316bf3); }
.im-x-sectiekop-spot > .im-x-sectiekop-kop { padding-left: 10px; }

/* 6 plakkende kop */
.im-x-sectiekop-scroll { position: relative; max-height: 190px; overflow: auto; overscroll-behavior: contain; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
.im-x-sectiekop-scroll:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.im-x-sectiekop-plak { position: sticky; top: 0; z-index: 2; padding: 10px 12px; background: var(--surface-lowest); border-bottom: 1px solid transparent; transition: border-color .25s; }
.im-x-sectiekop-plak::after { content: ""; position: absolute; left: 0; right: 0; top: 100%; height: 10px; background: linear-gradient(rgba(15,23,42,.10), transparent); opacity: 0; transition: opacity .25s; pointer-events: none; }
.im-x-sectiekop-scroll.im-x-sectiekop-geschoven .im-x-sectiekop-plak { border-bottom-color: var(--outline-variant); }
.im-x-sectiekop-scroll.im-x-sectiekop-geschoven .im-x-sectiekop-plak::after { opacity: 1; }
.im-x-sectiekop-regels { list-style: none; margin: 0; padding: 0 12px 8px; }
.im-x-sectiekop-regels li { display: flex; justify-content: space-between; gap: 12px; padding: 10px 0; border-top: 1px solid var(--surface-container); font-size: .875rem; }
.im-x-sectiekop-regels li:first-child { border-top: 0; }
.im-x-sectiekop-regels b { font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }

/* 7 acties schuiven uit */
.im-x-sectiekop-meer { position: relative; display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 8px; }
.im-x-sectiekop-extra { display: flex; flex-wrap: wrap; gap: 8px; max-width: 100%; transition: opacity .3s, transform .35s cubic-bezier(.2,.8,.2,1), visibility .35s; }
.im-x-sectiekop-extra[data-open="false"] { opacity: 0; transform: translateX(16px); visibility: hidden; position: absolute; pointer-events: none; }
.im-x-sectiekop-toggle[aria-expanded="true"] { background: var(--surface-container); }
.im-x-sectiekop-toggle svg { transition: transform .3s cubic-bezier(.2,.8,.2,1); }
.im-x-sectiekop-toggle[aria-expanded="true"] svg { transform: rotate(90deg); }

/* 8 segmentwissel */
.im-x-sectiekop-seg { position: relative; display: inline-grid; grid-template-columns: repeat(3, 1fr); padding: 3px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); }
.im-x-sectiekop-seg::before { content: ""; position: absolute; top: 3px; bottom: 3px; left: 3px; width: calc((100% - 6px) / 3); border-radius: 6px; background: var(--surface-lowest); border: 1px solid var(--outline-variant); transform: translateX(calc(var(--i, 0) * 100%)); transition: transform .35s cubic-bezier(.2,.8,.2,1); }
.im-x-sectiekop-seg button { position: relative; min-width: 44px; min-height: 44px; padding: 0 12px; border: 0; border-radius: 6px; background: transparent; color: var(--on-surface-variant); font: inherit; font-size: .8125rem; font-weight: 600; cursor: pointer; transition: color .2s; }
.im-x-sectiekop-seg button[aria-pressed="true"] { color: var(--primary); }
.im-x-sectiekop-seg button:focus-visible { outline: 2px solid var(--secondary); outline-offset: 1px; }
.im-x-sectiekop-uitleg { min-height: 1.25rem; margin: 8px 0 0; color: var(--on-surface-variant); font-size: .8125rem; }

@media (prefers-reduced-motion: reduce) {
  .im-x-sectiekop-lijn::before, .im-x-sectiekop-spoor i, .im-x-sectiekop-live .im-x-sectiekop-punt::after { animation: none !important; }
  .im-x-sectiekop-paneel, .im-x-sectiekop-extra, .im-x-sectiekop-seg::before, .im-x-sectiekop-pijl, .im-x-sectiekop-spot::before { transition: none; }
}
`;

export const js = `(() => {
  const NS = "im-x-sectiekop-";
  // Binnen de figuur zoeken, nooit pagina-breed.
  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest("[data-sk]");
    if (!t) return;
    const vak = t.closest("." + NS + "vak");
    if (!vak) return;
    const soort = t.dataset.sk;
    if (soort === "wissel") {
      const klaar = vak.classList.toggle(NS + "klaar");
      vak.classList.toggle(NS + "live", !klaar);
      const tekst = vak.querySelector("[data-sk-tekst]");
      if (tekst) tekst.textContent = klaar ? "Bijgewerkt om 09:14" : "Bezig met bijwerken";
      t.textContent = klaar ? "Opnieuw bijwerken" : "Markeer als klaar";
    } else if (soort === "trek") {
      const open = t.getAttribute("aria-expanded") !== "true";
      t.setAttribute("aria-expanded", String(open));
      const paneel = vak.querySelector("#" + t.getAttribute("aria-controls"));
      if (paneel) paneel.dataset.open = String(open);
    } else if (soort === "meer") {
      const open = t.getAttribute("aria-expanded") !== "true";
      t.setAttribute("aria-expanded", String(open));
      const extra = vak.querySelector("#" + t.getAttribute("aria-controls"));
      if (extra) extra.dataset.open = String(open);
    } else if (soort === "seg") {
      const knoppen = Array.from(vak.querySelectorAll("[data-sk=seg]"));
      knoppen.forEach((k) => k.setAttribute("aria-pressed", String(k === t)));
      const groep = t.parentElement;
      groep.style.setProperty("--i", String(knoppen.indexOf(t)));
      const uitleg = vak.querySelector("[data-sk-uitleg]");
      if (uitleg) uitleg.textContent = "Weergave: " + t.dataset.naam + ".";
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const meer = e.target.closest && e.target.closest("." + NS + "meer");
    if (!meer) return;
    const tg = meer.querySelector("[data-sk=meer]");
    if (!tg || tg.getAttribute("aria-expanded") !== "true") return;
    tg.setAttribute("aria-expanded", "false");
    const extra = meer.querySelector(".im-x-sectiekop-extra");
    if (extra) extra.dataset.open = "false";
    tg.focus({ preventScroll: true });
  });
  // Plakkende kop: schaduw pas als er onder de kop is gescrold. Scroll bubbelt niet, dus vangen in de capture-fase.
  let gepland = false, doel = null;
  document.addEventListener("scroll", (e) => {
    const el = e.target;
    if (!el || !el.classList || !el.classList.contains(NS + "scroll")) return;
    doel = el;
    if (gepland) return;
    gepland = true;
    requestAnimationFrame(() => { gepland = false; doel.classList.toggle(NS + "geschoven", doel.scrollTop > 2); });
  }, { capture: true, passive: true });
})();`;

export const sectie = {
  titel: "Sectiekop met acties of status rechts",
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/Sectiekop.tsx",
  exports: ["Sectiekop"],
  doel: "De kop van een sectie binnen een pagina: links de titel in een echt kopniveau (h2 tot h4), rechts acties of status. Op een smal scherm lopen de acties door naar een volgende regel en breekt een lange titel af. Gebouwd in packages/ui (COMPONENT-STANDAARD-1, 30-11-2026) uit de lokale `Kop` in `apps/web/src/paginas/controle/Acc60Gedeeld.tsx`, die nu een dunne laag is. De overige losse bouwsels (41 bestanden met een kop en rechts een status of knop in een `justify-between`-rij, onder meer `PortaalInhoud.tsx` en `AdminPage.tsx`) volgen; een kaartkop hoort bij Kaart, de paginatitel bij Paginakop. De ondertitel en de staten hieronder die meer tonen dan titel en acties zijn het vervolgontwerp.",
  props: [
    ["titel","ReactNode","De tekst van de kop. Verplicht."],
    ["kopNiveau","2 | 3 | 4","Het echte kopniveau uit de pagina-opbouw; standaard 2. De maat volgt het niveau (title-lg, title-md, title-sm)."],
    ["acties","ReactNode","Knoppen, een menu, een statuslabel of een telling rechts; zonder acties geen rechterdeel."],
    ["id","string","Id van de kop, bijvoorbeeld voor `aria-labelledby` van de sectie."],
  ],
  staten: [
    staat("Alleen titel", sk("t1", { n: 3, titel: "Openstaande posten", corps: "De sectie zonder acties: de kop is alleen een titel." }), "Het eenvoudigste geval: in de app een `h3` in een `section` met `aria-labelledby`; in deze catalogus is het een `h4`, omdat de figuur onder een `h3`-blok staat en de maatklasse `n3` de maat van niveau 3 geeft. Zonder rechterkant blijft de kop even hoog."),
    staat("Met statuslabel rechts", `<div class="nw-sectiekop-breed">${sk("t2", { titel: "Bankkoppeling", sub: "Laatst gecontroleerd op 25 november 2026", rechts: badge("succes", "✓", "Actief"), corps: "Rekeningen en afschriften van deze koppeling." })}</div>`, "Het label draagt tekst en icoon, niet alleen kleur. De status staat rechts en wikkelt onder de titel op een smal scherm."),
    staat("Met knop rechts", `<div class="nw-sectiekop-breed">${sk("t3", { titel: "Factuurregels", rechts: `<button type="button" class="btn btn-secondary">${plus}Regel toevoegen</button>`, corps: "De regels van de factuur; de knop werkt alleen op deze sectie." })}</div>`, "Een knop van minstens 44 px hoog. De actie hoort bij de sectie, niet bij de pagina."),
    staat("Met telling", `<div class="nw-sectiekop-breed">${sk("t4", { titel: "Taken van deze week", rechts: `<span class="nw-sectiekop-telling"><b>5</b> van 12 afgerond</span>`, corps: "De takenlijst van de afdeling." })}</div>`, "De telling is gewone tekst met tabelcijfers; geen badge nodig als er geen status is."),
    staat("Lange titel naast acties", `<div class="nw-sectiekop-breed">${sk("t5", { titel: "Correctie van de voorbelasting op representatiekosten van het derde kwartaal", rechts: `${badge("aandacht", "!", "Te controleren")}<button type="button" class="btn btn-text">Alles bekijken</button>`, corps: "De titel breekt af tussen woorden; de acties blijven heel en schuiven eventueel onder de titel." })}</div>`, "De titel krijgt de ruimte die overblijft (`flex: 1 1 15rem`, `min-width: 0`) en wikkelen pas onder de titel als de kaart te smal wordt; acties krimpen niet door de titel heen."),
    staat("Smal scherm: acties eronder", `<div class="nw-sectiekop-smal">${sk("t6", { titel: "Bijlagen bij deze boeking", rechts: `${badge("info", "i", "3 bestanden")}<button type="button" class="btn btn-secondary">${plus}Toevoegen</button>`, corps: "Op 280 px staan de acties onder de titel." })}</div>`, "Op 320 px en smaller zet `flex-wrap` de acties onder de titel, links uitgelijnd; de pagina scrolt niet horizontaal."),
    staat("Kopniveaus in de pagina", `<div class="nw-sectiekop-breed nw-sectiekop-pagina"><h3 class="nw-sectiekop-pagtitel">Jaarafsluiting 2026</h3><section aria-labelledby="nw-sectiekop-p1"><div class="nw-sectiekop-kop"><h4 id="nw-sectiekop-p1" class="nw-sectiekop-h nw-sectiekop-n2">Voorbereiding</h4><div class="nw-sectiekop-rechts">${badge("info", "i", "In uitvoering")}</div></div><div style="margin-top:12px" class="nw-sectiekop-ruimte"><section aria-labelledby="nw-sectiekop-p2"><div class="nw-sectiekop-kop"><h5 id="nw-sectiekop-p2" class="nw-sectiekop-h nw-sectiekop-n3">Openstaande posten</h5><div class="nw-sectiekop-rechts"><span class="nw-sectiekop-telling"><b>4</b> open</span></div></div></section><section aria-labelledby="nw-sectiekop-p3"><div class="nw-sectiekop-kop"><h5 id="nw-sectiekop-p3" class="nw-sectiekop-h nw-sectiekop-n3">Afschrijvingen</h5><div class="nw-sectiekop-rechts"><button type="button" class="btn btn-text">Overzicht</button></div></div></section></div></section></div>`, "Op desktopbreedte (volle rasterbreedte) volgt het kopniveau de pagina: de paginatitel staat boven (Paginakop), de sectiekoppen eronder op niveau 2 en 3. In de catalogus staan die als `h4` (maat van niveau 2) en `h5` (maat van niveau 3), omdat de figuur zelf onder een `h3`-blok staat; in een pagina zijn het `h2` en `h3`. Een kop wordt nooit een hoger niveau om groter te zijn."),
  ],
  verbeterpunten: [
    "Eén `Sectiekop` met `titel`, `niveau` en een `rechts`-slot vervangt de justify-between-rijen in 41 bestanden; kop en acties wikkelen overal op dezelfde manier en halen 44 px voor aanraakdoelen.",
    "Het `id` van de kop en `aria-labelledby` op de omringende `section` worden vanzelf gekoppeld, zodat schermlezers de sectie bij naam kunnen aanspringen; nu staat dat meestal niet op de plek.",
    "Het kopniveau is een prop en de maat volgt het niveau, dus de documentstructuur klopt zonder dat een schermontwerper een `h2` kiest om de maat. Kaartkoppen blijven bij Kaart horen.",
  ],
};

export const varianten = [
  variant("Onderlijn die zich tekent", `<div class="im-x-sectiekop-vak"><div class="im-x-sectiekop-kop im-x-sectiekop-lijn"><div class="im-x-sectiekop-tekst"><h4 class="im-x-sectiekop-h">Openstaande posten</h4></div><div class="im-x-sectiekop-rechts">${badge("succes", "✓", "Afgestemd")}</div></div><p class="im-x-sectiekop-corps">De sectie eronder begint met een rustige scheiding.</p></div>`, "Onder de kop trekt een korte blauwe streep zich uit over een dunne lijn (`transform: scaleX`, één keer). De lijn zelf staat er al; de kop verandert niet van maat."),
  variant("Levende status", `<div class="im-x-sectiekop-vak im-x-sectiekop-live"><div class="im-x-sectiekop-kop"><div class="im-x-sectiekop-tekst"><h4 class="im-x-sectiekop-h">Bankkoppeling</h4></div><div class="im-x-sectiekop-rechts"><span class="im-x-sectiekop-chip" role="status"><span class="im-x-sectiekop-punt" aria-hidden="true"></span><span data-sk-tekst>Bezig met bijwerken</span></span><button type="button" class="im-x-sectiekop-knop" data-sk="wissel">Markeer als klaar</button></div></div><p class="im-x-sectiekop-corps">De stip pulseert alleen zolang er iets loopt.</p></div>`, "In een smalle kaart (zoals hier) staan status en knop onder de titel, in een bredere kaart rechts ervan. Een stip pulseert (`transform`, `opacity`) alleen in de toestand *bezig*. De knop *Markeer als klaar* zet de status op *Bijgewerkt*; dan stopt de beweging en wordt de status groen met tekst."),
  variant("Inklapbare sectie", `<div class="im-x-sectiekop-vak"><div class="im-x-sectiekop-kop"><div class="im-x-sectiekop-tekst"><h4 class="im-x-sectiekop-h"><button type="button" class="im-x-sectiekop-trek" data-sk="trek" aria-expanded="true" aria-controls="im-x-sectiekop-p3"><span>Bijlagen bij de boeking</span>${pijl}</button></h4></div><div class="im-x-sectiekop-rechts"><span class="im-x-sectiekop-telling"><b>3</b> bestanden</span></div></div><div class="im-x-sectiekop-paneel" id="im-x-sectiekop-p3" data-open="true"><div><p class="im-x-sectiekop-corps">Factuur, creditnota en een bankafschrift.</p></div></div></div>`, "De titel is de knop (`aria-expanded`, `aria-controls`) met een draaiende pijl; de inhoud klapt zacht dicht en is dan ook niet meer met Tab bereikbaar. De telling blijft zichtbaar."),
  variant("Telling met voortgang", `<div class="im-x-sectiekop-vak"><div class="im-x-sectiekop-kop"><div class="im-x-sectiekop-tekst"><h4 class="im-x-sectiekop-h">Taken van deze week</h4></div><div class="im-x-sectiekop-rechts"><span class="im-x-sectiekop-telling"><b data-im-tel="8" data-im-prefix="" data-im-decimalen="0">8</b> van 12 afgerond</span></div></div><div class="im-x-sectiekop-spoor" role="img" aria-label="8 van 12 taken afgerond"><i></i></div></div>`, "Het getal telt rustig op en een dunne balk vult zich naar de verhouding (twee derde). De eindwaarde staat ook zonder script in de tekst."),
  variant("Lichtvlek bij aanwijzen", `<div class="im-x-sectiekop-vak"><div class="im-x-sectiekop-spot" data-im-spot><div class="im-x-sectiekop-kop"><div class="im-x-sectiekop-tekst"><h4 class="im-x-sectiekop-h">Factuurregels</h4><p class="im-x-sectiekop-sub">Beweeg of tik op de kop</p></div><div class="im-x-sectiekop-rechts"><button type="button" class="im-x-sectiekop-knop">${plus}Regel toevoegen</button></div></div></div><p class="im-x-sectiekop-corps">Een zachte lichtvlek volgt de aanwijzer; ook focus op de knop toont haar.</p></div>`, "In een smalle kaart staat de knop onder de titel, in een bredere rechts ervan. Alleen bij aanwijzen, aanraken of focus verschijnt een lichtblauwe vlek achter de kop (`opacity`); in rust staat er een accentstreep links. Werkt ook met toetsenbord."),
  variant("Plakkende kop", `<div class="im-x-sectiekop-vak"><div class="im-x-sectiekop-scroll" tabindex="0" role="region" aria-labelledby="im-x-sectiekop-h6"><div class="im-x-sectiekop-plak"><div class="im-x-sectiekop-kop"><div class="im-x-sectiekop-tekst"><h4 id="im-x-sectiekop-h6" class="im-x-sectiekop-h">Kosten november</h4></div><div class="im-x-sectiekop-rechts"><span class="im-x-sectiekop-telling"><b>8</b> regels</span></div></div></div><ul class="im-x-sectiekop-regels"><li><span>Huur kantoor</span><b>€ 1.250,00</b></li><li><span>Telefoon en internet</span><b>€ 89,95</b></li><li><span>Kantoorartikelen</span><b>€ 42,30</b></li><li><span>Reiskosten november</span><b>€ 215,40</b></li><li><span>Software-abonnement</span><b>€ 59,00</b></li><li><span>Verzekering</span><b>€ 134,75</b></li><li><span>Representatie</span><b>€ 96,20</b></li><li><span>Bankkosten</span><b>€ 12,50</b></li></ul></div></div>`, "De kop blijft bovenaan staan terwijl de lijst scrolt; zodra er onder de kop is gescrold krijgt hij een lijn en een zachte schaduw. Het scrollvak is met toetsenbord te bereiken."),
  variant("Acties schuiven uit", `<div class="im-x-sectiekop-vak"><div class="im-x-sectiekop-kop"><div class="im-x-sectiekop-tekst"><h4 class="im-x-sectiekop-h">Kasboek november</h4><p class="im-x-sectiekop-sub">12 boekingen</p></div><div class="im-x-sectiekop-rechts"><div class="im-x-sectiekop-meer"><div class="im-x-sectiekop-extra" id="im-x-sectiekop-x7" data-open="false"><button type="button" class="im-x-sectiekop-knop">Exporteren</button><button type="button" class="im-x-sectiekop-knop">Filteren</button></div><button type="button" class="im-x-sectiekop-knop im-x-sectiekop-toggle" data-sk="meer" aria-expanded="false" aria-controls="im-x-sectiekop-x7" aria-label="Meer acties voor Kasboek november"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></svg></button></div></div></div><p class="im-x-sectiekop-corps">De secundaire acties zitten achter één knop en schuiven zijwaarts uit.</p></div>`, "Rust houden in de kop: één knop (`aria-expanded`) onthult de extra acties met `transform` en `opacity`; dicht zijn ze niet focusbaar. Op een telefoon wikkelen ze onder de titel."),
  variant("Weergave wisselen in de kop", `<div class="im-x-sectiekop-vak"><div class="im-x-sectiekop-kop"><div class="im-x-sectiekop-tekst"><h4 class="im-x-sectiekop-h">Resultaat per periode</h4></div><div class="im-x-sectiekop-rechts"><div class="im-x-sectiekop-seg" role="group" aria-label="Periode" style="--i:1"><button type="button" data-sk="seg" data-naam="per maand" aria-pressed="false">Maand</button><button type="button" data-sk="seg" data-naam="per kwartaal" aria-pressed="true">Kwartaal</button><button type="button" data-sk="seg" data-naam="per jaar" aria-pressed="false">Jaar</button></div></div></div><p class="im-x-sectiekop-uitleg" data-sk-uitleg role="status">Weergave: per kwartaal.</p></div>`, "Rechts van de titel staat een segmentkeuze als de kaart breed genoeg is (vanaf ongeveer 400 px); in een smalle kaart zoals hier wikkelt zij onder de titel. Zij heeft een glijdende markering (`transform`); de gekozen waarde wordt benoemd in een statusregel. Knoppen zijn 44 px hoog en met toetsenbord te bedienen."),
];
