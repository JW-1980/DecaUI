// Sectie Gidsvermelding (bestaand onderdeel zonder eigen sectie): de tegel van één praktijk in het overzicht van
// Experthulp (apps/web/src/gemeenschap/experthulp/GidsPage.tsx, het <article> in de lijst). De toestanden tonen wat de
// app nu doet; de varianten zijn een laag erop. Alle voorbeeldgegevens zijn verzonnen. Er staat niets over de
// anonieme klikteller (RESTB-1) in; AI komt hier niet in voor.
import { variant, staat } from "../runtime.mjs";

const N = "nw-gidsvermelding-";
const X = "im-x-gidsvermelding-";

const IC = {
  ster: `<svg class="${N}ster" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"/></svg>`,
  schild: `<svg class="${N}ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>`,
  gebouw: `<svg class="${N}leegic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 21V4h10v17M14 9h6v12M8 8h2M8 12h2M8 16h2M3 21h18"/></svg>`,
  pijl: `<svg class="${X}pijl" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
  chevron: `<svg class="${X}chev" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 9l6 6 6-6"/></svg>`,
};

const EXPERTS = {
  sanne: { i: "SV", kop: "Btw-aangifte en kwartaalafsluiting", naam: "Sanne de Vries", rating: ["4,7", "(23 beoordelingen)"], diensten: ["Btw-aangifte", "Jaarrekening", "Loonadministratie"] },
  omar: { i: "OA", kop: "Administratie voor zzp'ers", naam: "Omar Aksoy", rating: ["4,9", "(1 beoordeling)"], diensten: ["Bankboekingen", "Facturatie"] },
  mirjam: { i: "MB", kop: "Winstcijfers en fiscale planning", naam: "Mirjam Bakker", rating: ["4,5", "(8 beoordelingen)"], diensten: ["Inkomstenbelasting", "Fiscale planning", "Jaarwerk"] },
  joris: { i: "JK", kop: "Salarisverwerking voor het mkb", naam: "Joris Kuipers", rating: null, diensten: ["Loonstroken", "Loonaangifte"] },
};

const PRAKTIJKEN = {
  a: {
    naam: "Van Dijk Administratie & Advies",
    slug: "van-dijk-administratie",
    plaats: "Utrecht en 2 andere vestigingen · Accountant en advies · HR en loonadministratie",
    tekst: "Administratie, btw en jaarwerk voor zzp'ers en kleine mkb-bedrijven in de regio Utrecht.",
    labels: [["KvK gecontroleerd op 12-10-2026"], ["Zeggenschap gecontroleerd via e-mail op het domein"], ["Btw-id gecontroleerd"]],
    experthulp: true,
    experts: ["sanne", "omar", "mirjam"],
  },
  b: {
    naam: "Bakker & Smit Boekhouders",
    slug: "bakker-smit",
    plaats: "Zwolle · Accountant en advies",
    tekst: "Een kleine praktijk voor vaste klanten; nieuwe aanmeldingen alleen op afspraak.",
    labels: [["KvK gecontroleerd op 03-11-2026"]],
    experthulp: false,
    experts: [],
  },
  c: {
    naam: "Janssen Fiscaal",
    slug: "janssen-fiscaal",
    plaats: "Eindhoven en 1 andere vestiging · Accountant en advies",
    tekst: "Fiscale vragen van ondernemers, snel beantwoord in een videogesprek.",
    labels: [["KvK gecontroleerd op 21-10-2026"], ["Btw-id gecontroleerd"]],
    experthulp: true,
    beschikbaar: true,
    experts: ["joris"],
  },
};

const beoordeling = (e) =>
  e.rating
    ? `<span class="${N}beo">${IC.ster}<span class="${N}cijfer">${e.rating[0]}</span><span class="${N}beo-n">${e.rating[1]}</span></span>`
    : `<span class="${N}beo ${N}beo-geen">Nog geen beoordelingen</span>`;

const expert = (k) => {
  const e = EXPERTS[k];
  return `<li class="${N}expert"><span class="${N}avatar" aria-hidden="true">${e.i}</span><div class="${N}expertin"><p class="${N}expertkop">${e.kop}</p><p class="${N}expertnaam">${e.naam}</p>${beoordeling(e)}<ul class="${N}diensten" aria-label="Diensten">${e.diensten.map((d) => `<li>${d}</li>`).join("")}</ul></div></li>`;
};

const badges = (labels, experthulp) =>
  labels.map(([t]) => `<span class="badge badge-succes">${IC.schild}${t}</span>`).join("") + (experthulp ? `<span class="badge badge-info">Biedt Experthulp</span>` : "");

/** De tegel zelf. `pre` maakt de id's uniek; `o` stuurt de varianten (klasse, labels, expertslot, beschikbaarheid). */
const tegel = (pre, sleutel, o = {}) => {
  const p = PRAKTIJKEN[sleutel];
  const nu = o.nu ?? p.beschikbaar;
  const labels = o.labels ?? `<div class="${N}labels">${badges(p.labels, p.experthulp)}</div>`;
  const beschikbaar = o.beschikbaar ?? (nu ? `<span class="badge badge-succes">Nu beschikbaar</span>` : "");
  const experts = o.experts ?? (p.experts.length ? `<ul class="${N}experts" aria-label="Experts van deze organisatie">${p.experts.slice(0, 3).map(expert).join("")}</ul>` : "");
  const bekijk = o.bekijk ?? `<a class="${N}bekijk" href="#/gemeenschap/gids/${p.slug}" aria-label="Bekijken: ${p.naam}">Bekijken</a>`;
  return `<article class="${N}tegel ${o.klasse ?? ""}" aria-labelledby="${pre}-k"${o.attr ?? ""}>${o.voor ?? ""}<div class="${N}kop"><h3 id="${pre}-k"><a href="#/gemeenschap/gids/${p.slug}">${p.naam}</a></h3><p class="${N}plaats">${p.plaats}</p></div><p class="${N}tekst">${p.tekst}</p>${labels}${beschikbaar}${experts}<div class="${N}voet">${bekijk}</div></article>`;
};

const lijst = (pre, sleutels, klasse = "") => `<ul class="${N}raster ${klasse}">${sleutels.map((s, i) => `<li>${tegel(`${pre}${i}`, s)}</li>`).join("")}</ul>`;

export const css = `
.states > .state:has(.${N}vol), .im-grid > .im-state:has(.${X}breed) { grid-column: 1 / -1; }
.${N}tegel { position: relative; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; width: 100%; min-width: 0; max-width: 100%; height: 100%; padding: 16px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); color: var(--on-surface); text-align: left; }
.${N}kop h3 { margin: -10px 0 -10px; font-size: 1.05rem; line-height: 1.3; overflow-wrap: anywhere; }
.${N}kop h3 a { display: inline-flex; align-items: center; min-height: 44px; color: var(--on-surface); text-decoration: none; }
.${N}kop h3 a:hover { text-decoration: underline; }
.${N}plaats { margin: 2px 0 0; font-size: .85rem; line-height: 1.4; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.${N}tekst { margin: 0; font-size: .92rem; line-height: 1.5; overflow-wrap: anywhere; }
.${N}labels { display: flex; flex-wrap: wrap; gap: 8px; min-width: 0; }
.${N}labels .badge, .${N}tegel > .badge { white-space: normal; max-width: 100%; align-self: flex-start; line-height: 1.35; }
.${N}ic { flex: none; width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.${N}experts { display: grid; gap: 12px; margin: 0; padding: 12px 0 0; list-style: none; border-top: 1px solid var(--outline-variant); }
.${N}expert { display: flex; gap: 12px; min-width: 0; }
.${N}avatar { flex: none; display: inline-flex; align-items: center; justify-content: center; width: 48px; height: 48px; border-radius: 50%; background: var(--surface-container); color: var(--primary); font-size: .85rem; font-weight: 700; }
.${N}expertin { min-width: 0; flex: 1; }
.${N}expertkop { margin: 0; font-size: .92rem; font-weight: 600; line-height: 1.35; overflow-wrap: anywhere; }
.${N}expertnaam { margin: 2px 0 2px; font-size: .85rem; color: var(--on-surface-variant); }
.${N}beo { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 4px; margin-bottom: 6px; font-size: .85rem; }
.${N}beo-geen { color: var(--on-surface-variant); }
.${N}ster { flex: none; width: 14px; height: 14px; fill: var(--primary); stroke: none; }
.${N}cijfer { font-weight: 600; font-variant-numeric: tabular-nums; }
.${N}beo-n { color: var(--on-surface-variant); }
.${N}diensten { display: flex; flex-wrap: wrap; gap: 4px; margin: 0; padding: 0; list-style: none; }
.${N}diensten li { padding: 2px 8px; border-radius: 6px; background: var(--surface-container); font-size: .8rem; }
.${N}voet { margin-top: auto; }
.${N}bekijk { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; font-weight: 600; color: var(--primary); text-decoration: none; }
.${N}bekijk:hover { text-decoration: underline; }
.${N}tegel a:focus-visible, .${N}tegel button:focus-visible, .${N}leeg .btn:focus-visible, .${N}meer:focus-visible, .${N}filters button:focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; border-radius: 4px; }
.${N}sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.${N}smal { max-width: 340px; margin-inline: auto; }
.${N}smal-tegel { max-width: 340px; width: 100%; }
/* toestanden */
.${N}raster { display: grid; gap: 16px; margin: 0; padding: 0; list-style: none; }
.${N}raster > li { min-width: 0; }
.${N}wrap { container-type: inline-size; width: 100%; min-width: 0; }
@container (min-width: 720px) { .${N}raster-2 { grid-template-columns: 1fr 1fr; } }
.${N}telling { margin: 0 0 12px; font-size: .85rem; color: var(--on-surface-variant); }
.${N}skelet { height: 160px; border-radius: 8px; background: var(--surface-low); }
.${N}leeg { display: grid; justify-items: center; gap: 8px; padding: 28px 16px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); text-align: center; }
.${N}leeg h3 { margin: 0; font-size: 1.05rem; }
.${N}leeg p { margin: 0; max-width: 42ch; font-size: .9rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.${N}leegic { width: 36px; height: 36px; fill: none; stroke: var(--on-surface-variant); stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
.${N}acties { display: flex; flex-direction: column; gap: 8px; width: 100%; margin-top: 8px; }
.${N}acties .btn { width: 100%; }
@media (min-width: 560px) { .${N}acties { flex-direction: row; justify-content: center; width: auto; } .${N}acties .btn { width: auto; } }
.${N}meer { width: 100%; margin-top: 16px; }
@media (min-width: 560px) { .${N}meer { width: auto; } }
.${N}uitleg { margin-top: 16px; padding: 4px 16px; border: 1px solid var(--outline-variant); border-radius: 8px; }
.${N}uitleg summary { display: flex; align-items: center; min-height: 44px; cursor: pointer; font-weight: 600; }
.${N}uitleg p { margin: 0 0 12px; font-size: .9rem; color: var(--on-surface-variant); }

/* variant 1: optillen bij aanwijzen, focus en indrukken (familie optillen) */
.${X}lift { isolation: isolate; transition: transform .18s cubic-bezier(.2,.8,.2,1), border-color .18s; }
.${X}lift::before { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit; box-shadow: 0 1px 2px rgba(15,42,92,.10), 0 8px 18px rgba(15,42,92,.14); opacity: 0; transition: opacity .18s; pointer-events: none; }
.${X}lift .${N}bekijk::after { content: ""; position: absolute; inset: 0; border-radius: inherit; }
.${X}lift { cursor: pointer; }
.${X}lift .${N}kop h3 a { position: relative; z-index: 1; }
.${X}lift:hover, .${X}lift:focus-within, .${X}lift:active { transform: translateY(-3px); border-color: var(--outline); }
.${X}lift:hover::before, .${X}lift:focus-within::before, .${X}lift:active::before { opacity: 1; }
.${X}lift:active { transform: translateY(-1px); transition-duration: .1s; }

/* variant 2: controles in één regel, uitklapbaar (familie uitklappen) */
.${X}ctrl { display: grid; gap: 8px; min-width: 0; }
.${X}ctrlrij { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.${X}meerknop { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0 8px; border: 0; border-radius: 6px; background: transparent; color: var(--primary); font: inherit; font-size: .85rem; font-weight: 600; cursor: pointer; }
.${X}meerknop:hover { background: var(--surface-low); }
.${X}chev { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; transition: transform .25s cubic-bezier(.2,.8,.2,1); }
.${X}meerknop[aria-expanded="true"] .${X}chev { transform: rotate(180deg); }
.${X}paneel { display: grid; grid-template-rows: 0fr; opacity: 0; visibility: hidden; transition: grid-template-rows .25s cubic-bezier(.2,.8,.2,1), opacity .25s, visibility 0s linear .25s; }
.${X}paneel > div { min-height: 0; overflow: hidden; }
.${X}paneel .${N}labels { padding: 2px 0; }
.${X}meerknop[aria-expanded="true"] + .${X}paneel { grid-template-rows: 1fr; opacity: 1; visibility: visible; transition-delay: 0s; }

/* variant 3: beschikbaarheid wisselt op dezelfde plek (familie toestand) */
.${X}slot { display: grid; align-items: center; min-height: 26px; }
.${X}slot > .badge { grid-area: 1 / 1; justify-self: start; transition: opacity .2s, transform .2s cubic-bezier(.2,.8,.2,1), visibility 0s; }
.${X}slot[data-aan="false"] > .${X}aan, .${X}slot[data-aan="true"] > .${X}uit { opacity: 0; visibility: hidden; transform: translateY(4px); transition: opacity .2s, transform .2s, visibility 0s linear .2s; }
.${X}wissel { align-self: flex-start; min-height: 44px; padding: 0 8px; border: 0; border-radius: 6px; background: transparent; color: var(--primary); font: inherit; font-size: .85rem; font-weight: 600; cursor: pointer; }
.${X}wissel:hover { background: var(--surface-low); }

/* variant 4: experts schuiven eenmalig binnen (familie inhoud verschijnt) */
.${X}binnen .${N}experts > li { animation: ${X}in .3s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(var(--i, 0) * 80ms); }
@keyframes ${X}in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }

/* variant 5: skelet in de maat van de tegel, dat in de tegel overgaat (familie bezig) */
.${X}ladend { position: relative; width: 100%; }
.${X}ladend .${N}tegel { animation: ${X}toon 2s ease both; }
@keyframes ${X}toon { 0%, 80% { opacity: 0; } 100% { opacity: 1; } }
.${X}sk { position: absolute; inset: 0; display: grid; align-content: start; gap: 12px; box-sizing: border-box; padding: 16px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); opacity: 0; visibility: hidden; pointer-events: none; animation: ${X}skel 2s ease both; }
.${X}sk i { display: block; height: 12px; border-radius: 4px; background: var(--surface-container); }
.${X}sk i:nth-child(1) { width: 62%; height: 18px; }
.${X}sk i:nth-child(2) { width: 80%; }
.${X}sk i:nth-child(3) { width: 100%; }
.${X}sk i:nth-child(4) { width: 46%; height: 22px; border-radius: 6px; }
.${X}sk .${X}skrij { display: flex; gap: 12px; margin-top: 8px; }
.${X}sk .${X}skrij b { flex: none; width: 48px; height: 48px; border-radius: 50%; background: var(--surface-container); }
.${X}sk .${X}skrij span { flex: 1; display: grid; gap: 8px; align-content: start; }
@keyframes ${X}skel { 0% { opacity: 1; visibility: visible; } 20% { opacity: .55; } 40% { opacity: 1; } 60% { opacity: .55; } 80% { opacity: 1; visibility: visible; } 100% { opacity: 0; visibility: hidden; } }

/* variant 6: filteren laat tegels wegglijden (familie ordenen) */
.${X}filters { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin-bottom: 12px; }
.${X}filters button { min-height: 44px; padding: 0 14px; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-weight: 600; cursor: pointer; }
.${X}filters button[aria-pressed="true"] { background: var(--info-vlak); border-color: var(--info-rand); color: var(--info-tekst); }
.${X}filters .${N}telling { margin: 0; }
.${X}rij { display: grid; margin: 0; padding: 0; list-style: none; }
.${X}rij > li { display: grid; grid-template-rows: 1fr; transition: grid-template-rows .25s cubic-bezier(.2,.8,.2,1), opacity .2s, visibility 0s; }
.${X}rij > li > div { min-height: 0; overflow: hidden; padding: 2px 2px 12px; transition: padding .25s cubic-bezier(.2,.8,.2,1); }
.${X}rij > li.${X}weg > div { padding-block: 0; }
.${X}rij > li.${X}weg { grid-template-rows: 0fr; opacity: 0; visibility: hidden; transition: grid-template-rows .25s cubic-bezier(.2,.8,.2,1), opacity .2s, visibility 0s linear .25s; }

/* variant 7: de pijl bij Bekijken schuift mee (familie aanwijzen) */
.${X}pijl { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; transition: transform .16s cubic-bezier(.2,.8,.2,1); }
.${X}bekijk { position: relative; }
.${X}bekijk::after { content: ""; position: absolute; left: 0; right: 24px; bottom: 8px; height: 2px; border-radius: 1px; background: currentColor; transform: scaleX(0); transform-origin: left; transition: transform .16s cubic-bezier(.2,.8,.2,1); }
.${X}bekijk:hover, .${X}bekijk:focus-visible { text-decoration: none; }
.${X}bekijk:hover .${X}pijl, .${X}bekijk:focus-visible .${X}pijl, .${X}bekijk:active .${X}pijl { transform: translateX(4px); }
.${X}bekijk:hover::after, .${X}bekijk:focus-visible::after, .${X}bekijk:active::after { transform: scaleX(1); }
.${X}bekijk:active .${X}pijl { transform: translateX(2px); transition-duration: .1s; }

/* variant 8: eenmalige lichtrand rond Nu beschikbaar (familie sfeer, decoratief) */
@property --${X}hoek { syntax: "<angle>"; inherits: false; initial-value: 0deg; }
.${X}rand { border-color: color-mix(in srgb, var(--primary) 35%, var(--outline-variant)); }
.${X}rand::before { content: ""; position: absolute; inset: -1px; border-radius: inherit; padding: 1px; background: conic-gradient(from var(--${X}hoek), transparent 0deg, transparent 240deg, color-mix(in srgb, var(--primary) 30%, transparent) 290deg, var(--primary) 340deg, transparent 360deg); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0); mask-composite: exclude; opacity: 0; pointer-events: none; animation: ${X}rond .6s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}rond { 0% { --${X}hoek: 0deg; opacity: 0; } 15% { opacity: 1; } 85% { opacity: 1; } 100% { --${X}hoek: 360deg; opacity: 0; } }
.${X}rand .badge-succes { box-shadow: 0 0 0 3px color-mix(in srgb, var(--succes-rand) 25%, transparent); }

@media (prefers-reduced-motion: reduce) {
  .${X}lift, .${X}lift::before, .${X}paneel, .${X}chev, .${X}rij > li, .${X}pijl, .${X}bekijk::after, .${X}slot > .badge { transition: none !important; }
}
`;

export const js = `(() => {
  const fig = (el) => el.closest(".im-state, .state") || document;
  // variant 2: controles uitklappen
  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest("[data-gv-uit]");
    if (!k) return;
    k.setAttribute("aria-expanded", String(k.getAttribute("aria-expanded") !== "true"));
  });
  // variant 3: beschikbaarheid wisselen
  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest("[data-gv-wissel]");
    if (!k) return;
    const slot = fig(k).querySelector("[data-gv-slot]");
    if (!slot) return;
    const aan = slot.dataset.aan !== "true";
    slot.dataset.aan = String(aan);
    k.textContent = aan ? "Ververs: niet meer beschikbaar" : "Ververs: weer beschikbaar";
  });
  // variant 5: de statusmelding loopt mee met het skelet
  const klaar = "Gids geladen: 1 organisatie", bezig = "Gids wordt geladen";
  const sr = (w) => w.querySelectorAll("[data-gv-sr]");
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll(".${X}ladend").forEach((w) => {
    if (rustig) sr(w).forEach((t) => { t.textContent = klaar; });
    w.addEventListener("animationend", (e) => {
      if (e.animationName === "${X}toon") sr(w).forEach((t) => { t.textContent = klaar; });
    });
    (w.closest(".im-state") || w).addEventListener("im-herspeel", () => sr(w).forEach((t) => { t.textContent = bezig; }));
  });
  // variant 6: filter Nu beschikbaar
  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest("[data-gv-filter]");
    if (!k) return;
    const aan = k.getAttribute("aria-pressed") !== "true";
    k.setAttribute("aria-pressed", String(aan));
    const wortel = fig(k);
    let n = 0, totaal = 0;
    wortel.querySelectorAll("[data-gv-rij] > li").forEach((li) => {
      totaal += 1;
      const weg = aan && li.dataset.nu !== "1";
      li.classList.toggle("${X}weg", weg);
      if (weg) li.setAttribute("inert", ""); else li.removeAttribute("inert");
      if (!weg) n += 1;
    });
    const t = wortel.querySelector("[data-gv-telling]");
    if (t) t.textContent = aan ? n + " van " + totaal + " organisaties getoond" : totaal + " van " + totaal + " organisaties getoond";
  });
})();`;

// 1. met experts
const s1 = staat(
  "Met experts",
  `<div class="${N}smal-tegel">${tegel("nw-gidsvermelding-s1", "a")}</div>`,
  "Zo staat de tegel nu in de lijst: de naam als link, de plaats met het aantal andere vestigingen en de categorieën, de korte tekst, de controlelabels, tot drie experts in de compacte weergave (met kopregel, naam, beoordeling en diensten) en de link *Bekijken* met de naam van de praktijk in de toegankelijke naam. Een tegel is een `article` met een kop; elke tegel staat in een `li` van een lijst. Afwijkingen van de app, bewust: de kop is hier een `h3` (in de app een `h2`, de catalogus heeft zelf al een `h2`) en de naamlink heeft 44 px hoogte (voorstel; de app heeft dat nu niet)."
);
// 2. zonder experts
const s2 = staat(
  "Zonder experts",
  `<div class="${N}smal-tegel">${tegel("nw-gidsvermelding-s2", "b")}</div>`,
  "Een praktijk zonder experts toont het blok met experts niet; de link *Bekijken* blijft onderaan staan, ook als de tegels in een rij verschillen in hoogte (`mt-auto`)."
);
// 3. nu beschikbaar
const s3 = staat(
  "Met Nu beschikbaar",
  `<div class="${N}smal-tegel">${tegel("nw-gidsvermelding-s3", "c")}</div>`,
  "Is minstens één expert van de praktijk beschikbaar, dan staat er een groen label *Nu beschikbaar*, direct onder de controlelabels. Zonder die experts verschijnt het label niet."
);
// 4. laden
const s4 = staat(
  "Laden (skelet)",
  `<div class="${N}smal-tegel"><div role="status" aria-live="polite" aria-busy="true"><span class="${N}sr">Bezig met laden…</span><div class="${N}skelet"></div></div></div>`,
  "Zolang de eerste pagina nog niet binnen is en de lijst leeg is, toont de gids één stilstaand blok van 160 px hoog (`h-40`, geen animatie) binnen het gedeelde laadonderdeel (`Laden`: `role=\"status\"`, `aria-live`, `aria-busy` en de verborgen tekst *Bezig met laden…*). Het blok heeft nog niet de vorm van een tegel."
);
// 5. geen resultaat bij filter
const s5 = staat(
  "Geen resultaat bij een filter",
  `<div class="${N}leeg">${IC.gebouw}<h3>Geen organisaties gevonden</h3><p>Er zijn nog geen organisaties die aan je filters voldoen. Pas je filters aan of kijk later nog eens.</p><div class="${N}acties"><button type="button" class="btn btn-primary">Filters wissen</button><button type="button" class="btn btn-secondary">Nu beschikbaar uitzetten</button></div></div>`,
  "Bij een zoekterm of een actief filter zonder uitkomst toont de gids deze lege toestand met twee acties: alle filters wissen en, als dat filter aan staat, alleen *Nu beschikbaar* uitzetten."
);
// 6. lege gids
const s6 = staat(
  "Lege gids",
  `<div class="${N}leeg">${IC.gebouw}<h3>De gids is nog leeg</h3><p>Zodra organisaties zich aanmelden en zijn gecontroleerd, verschijnen ze hier.</p></div>`,
  "Zonder filters en zonder zoekterm én zonder vermeldingen toont de gids deze lege toestand zonder actie."
);
// 7. raster met telling en meer laden
const s7 = staat(
  "Raster met telling en Meer laden",
  `<div class="${N}vol ${N}wrap"><p class="${N}telling" role="status">3 van 7 organisaties getoond</p>${lijst("nw-gidsvermelding-s7", ["a", "b", "c"], `${N}raster-2`)}<button type="button" class="btn btn-secondary ${N}meer">Meer organisaties tonen</button><details class="${N}uitleg"><summary>Hoe de volgorde werkt</summary><p>Voorbeeldtekst: de uitleg over de volgorde komt van de server en staat in een uitklapblok onder de lijst.</p></details></div>`,
  "Op een telefoon staat de lijst in één kolom en is de knop *Meer organisaties tonen* even breed als de lijst. Vanaf het xl-venster (1280 px) staan twee tegels naast elkaar; hier volgt het raster de breedte van de figuur. De telling staat in een `role=\"status\"`. De knop is uitgeschakeld terwijl er meer wordt geladen."
);

export const sectie = {
  titel: "Gidsvermelding (praktijk in de gids)",
  kandidaat: false,
  bronbestand: "apps/web/src/gemeenschap/experthulp/GidsPage.tsx",
  exports: [],
  doel: "De tegel van één praktijk in het overzicht van Experthulp: de naam als link, de plaats met het aantal andere vestigingen en de categorieën, een korte tekst, de controlelabels, het label *Nu beschikbaar*, tot drie experts in de compacte weergave (`ExpertProfielKop`) en de link *Bekijken*. De tegel is nog geen component in `packages/ui`; nu bouwt 1 bestand hem inline als `article` in `GidsPage` (`apps/web/src/gemeenschap/experthulp/GidsPage.tsx`, in de lijst `ul` met `xl:grid-cols-2`), met de lijst, de telling in een `role=\"status\"` en de knop *Meer organisaties tonen* eromheen. De kaart van één expert (`expertkaart`) en de tegel van een uitbreiding in de winkel zijn verwante maar aparte tegels.",
  props: [
    ["vermelding (afgeleid)", "Gidsvermelding", "Geen prop van een component maar het gegeven waaruit de tegel wordt gebouwd: `name`, `slug`, `city`, `branches`, `categories`, `short_text`, `labels`, `offers_experthulp` en `experts`."],
    ["name en slug", "string", "De naam is de tekst van de link in de kop; de link gaat naar `#/gemeenschap/gids/{slug}`. *Bekijken* krijgt de toegankelijke naam `Bekijken: {naam}`."],
    ["plaats (afgeleid)", "string | null", "`plaatsMetVestigingen(vermelding)`: de plaats, met `en 1 andere vestiging` of `en N andere vestigingen` als er vestigingen zijn die niet de hoofdvestiging zijn. Zonder plaats vervalt dit deel."],
    ["categories", "string[]", "Elke categorie wordt via `label(categorieLabel, c)` vertaald en met ` · ` aan de plaats geplakt."],
    ["short_text", "string | null", "De korte tekst; zonder tekst vervalt de alinea."],
    ["labels (Controlelabels)", "kvk_verified_at, control_verified_at + control_method, vat_verified_at", "Per controle een groen label met schildicoon (KvK met datum, zeggenschap met methode, btw-id) en een blauw label *Biedt Experthulp* als `offers_experthulp` waar is."],
    ["experts", "ExpertAanbod[] (hoogstens 3 getoond)", "De eerste drie experts als compacte `ExpertProfielKop`. `availability === 'beschikbaar'` bij minstens één expert toont het label *Nu beschikbaar*. Zonder experts verdwijnt het hele blok."],
  ],
  staten: [s1, s2, s3, s4, s5, s6, s7],
  verbeterpunten: [
    "Voorstel: de tegel een eigen component maken (met de lijst, de telling en *Meer laden* als omhulsel), zodat de winkel en de gids dezelfde tegelopbouw, kop en voetlink delen en samen met `rasterweergave` één raster gebruiken.",
    "Voorstel: een skelet in de maat van de tegel in plaats van één blok van 160 px, zodat de lijst bij het laden niet verspringt wanneer de eerste tegels binnenkomen.",
    "Voorstel: de hele tegel klikbaar maken met één echte link (uitgerekte link met `::after`), terwijl de kop en *Bekijken* naar dezelfde plek verwijzen; zo is er op een telefoon een groot raakvlak en blijft er voor toetsenbord en schermlezer één duidelijke link per tegel.",
  ],
};

// ---- varianten ----
const v1 = variant(
  "Optillen bij aanwijzen en focus",
  `<div class="${N}smal-tegel">${tegel("im-x-gidsvermelding-v1", "a", { klasse: `${X}lift` })}</div>`,
  "De tegel is als geheel klikbaar (de link *Bekijken* is uitgerekt over de tegel) en tilt daarom één stap op: 3 px omhoog met een tweelaagse schaduw die alleen in `opacity` verschijnt. De naamlink in de kop blijft apart aanwijsbaar; de rest van de tegel is één raakvlak, dus tekst selecteren in de tegel vervalt (bekend nadeel van het patroon). Het werkt ook met het toetsenbord (`:focus-within`) en met een tik (`:active`, 1 px). In rust ligt de tegel stil. Familie *optillen*: de kandidaat-standaard."
);
const v2 = variant(
  "Controles in één regel, uitklapbaar",
  `<div class="${N}smal-tegel">${tegel("im-x-gidsvermelding-v2", "a", {
    labels: `<div class="${X}ctrl"><div class="${X}ctrlrij"><span class="badge badge-succes">${IC.schild}KvK gecontroleerd op 12-10-2026</span><button type="button" class="${X}meerknop" data-gv-uit aria-expanded="false" aria-controls="im-x-gidsvermelding-v2-p">+ 3 meer${IC.chevron}</button><div class="${X}paneel" id="im-x-gidsvermelding-v2-p"><div><div class="${N}labels"><span class="badge badge-succes">${IC.schild}Zeggenschap gecontroleerd via e-mail op het domein</span><span class="badge badge-succes">${IC.schild}Btw-id gecontroleerd</span><span class="badge badge-info">Biedt Experthulp</span></div></div></div></div></div>`,
  })}</div>`,
  "Op een smal scherm kosten vier labels veel hoogte. Deze tegel toont de eerste controle en een knop *+ 3 meer* die de rest in 250 ms laat uitklappen (hoogte en doorzichtigheid samen, de pijl draait). Het paneel is dicht ook echt verborgen voor het toetsenbord. Familie *uitklappen*. Voorstel: de volledige lijst blijft op de pagina van de praktijk."
);
const v3 = variant(
  "Beschikbaarheid wisselt op dezelfde plek",
  `<div class="${N}smal-tegel">${tegel("im-x-gidsvermelding-v3", "c", {
    beschikbaar: `<div class="${X}slot" role="status" data-gv-slot data-aan="true"><span class="badge badge-succes ${X}aan">Nu beschikbaar</span><span class="badge badge-neutraal ${X}uit">Nu niet beschikbaar</span></div><button type="button" class="${X}wissel" data-gv-wissel>Ververs: niet meer beschikbaar</button>`,
  })}</div>`,
  "Wanneer een expert beschikbaar wordt of niet meer, vloeit het label op zijn plek over (200 ms, alleen `opacity` en `transform`) en leest een schermlezer de nieuwe tekst voor. Nieuw patroon uit de markt: in het product verschijnt of verdwijnt nu alleen het label *Nu beschikbaar*. De knop is alleen een demo van een nieuwe stand na verversen. Familie *toestand*."
);
const v4 = variant(
  "Experts schuiven eenmalig binnen",
  `<div class="${N}smal-tegel ${X}binnen">${tegel("im-x-gidsvermelding-v4", "a", {
    experts: `<ul class="${N}experts" aria-label="Experts van deze organisatie">${PRAKTIJKEN.a.experts.map((k, i) => expert(k).replace(`<li class="${N}expert">`, `<li class="${N}expert" style="--i:${i}">`)).join("")}</ul>`,
  })}</div>`,
  "Bij het eerste tonen van de tegel schuiven de experts één voor één 8 px omhoog en worden zichtbaar (300 ms per rij, 80 ms tussen de rijen, samen minder dan 600 ms). Het speelt één keer en nooit bij filteren of bladeren. Zonder bewegingsruimte staan ze er meteen. Familie *inhoud verschijnt*."
);
const v5 = variant(
  "Skelet in de maat van de tegel",
  `<div class="${N}smal-tegel ${X}ladend"><span class="${N}sr" role="status" data-gv-sr>Gids wordt geladen</span>${tegel("im-x-gidsvermelding-v5", "a")}<div class="${X}sk" aria-hidden="true"><i></i><i></i><i></i><i></i><div class="${X}skrij"><b></b><span><i></i><i></i><i></i></span></div></div></div>`,
  "Het skelet heeft de vorm van de tegel (kop, tekst, label, expert), zodat er niets verspringt. Het pulseert tweemaal, gaat dan op dezelfde plek over in de echte tegel en staat daarna stil; de verborgen tekst in de `role=\"status\"` gaat mee: eerst *Gids wordt geladen*, na de overgang *Gids geladen: 1 organisatie* (met minder beweging meteen die laatste). Gebruik *Opnieuw afspelen* om het te zien. Familie *bezig*."
);
const v6 = variant(
  "Filteren laat tegels wegglijden",
  `<div class="${X}breed ${N}wrap"><div class="${X}filters"><button type="button" data-gv-filter aria-pressed="false">Nu beschikbaar</button><p class="${N}telling" role="status" data-gv-telling>3 van 3 organisaties getoond</p></div><ul class="${X}rij" data-gv-rij>${[["a", 0], ["b", 0], ["c", 1]]
    .map(([s, nu], i) => `<li data-nu="${nu}"><div>${tegel(`im-x-gidsvermelding-v6${i}`, s)}</div></li>`)
    .join("")}</ul></div>`,
  "Bij het aanzetten van *Nu beschikbaar* krimpen de tegels die niet voldoen weg en schuiven de andere omhoog (250 ms); een verborgen tegel is ook voor het toetsenbord weg (`inert`). In het product haalt de server de gefilterde lijst op; hier is dat lokaal om de beweging te tonen. De telling meldt de nieuwe stand. Familie *ordenen*."
);
const v7 = variant(
  "Pijl bij Bekijken schuift mee",
  `<div class="${N}smal-tegel">${tegel("im-x-gidsvermelding-v7", "b", {
    bekijk: `<a class="${N}bekijk ${X}bekijk" href="#/gemeenschap/gids/bakker-smit" aria-label="Bekijken: Bakker &amp; Smit Boekhouders">Bekijken${IC.pijl}</a>`,
  })}</div>`,
  "De link krijgt een pijl die er altijd staat (dus ook zonder aanwijzer) en bij aanwijzen, focus of tik 4 px opschuift, met een lijn die in 160 ms onder het woord groeit. Niets volgt de aanwijzer. De toegankelijke naam begint met de zichtbare tekst. Familie *aanwijzen*."
);
const v8 = variant(
  "Eenmalige lichtrand rond Nu beschikbaar",
  `<div class="${N}smal-tegel">${tegel("im-x-gidsvermelding-v8", "c", { klasse: `${X}rand` })}</div>`,
  "Alleen een tegel met *Nu beschikbaar* krijgt een tint in de rand en bij het eerste tonen één lichtstreep die in 600 ms eenmaal langs de rand loopt en dooft. Daarna staat alles stil. Puur decoratief; gebruik het hoogstens op één tegel per scherm en alleen waar het niveau *Rijk* geldt (zie `docs/IMMERSIEF-BEELDTAAL.md`). Familie *sfeer*."
);

export const varianten = [v1, v2, v3, v4, v5, v6, v7, v8];
