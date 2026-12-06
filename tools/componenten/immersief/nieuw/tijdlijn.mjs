// Kandidaat-component Tijdlijn: gebeurtenissen in volgorde van tijd, bijvoorbeeld het verloop van een factuur.
// Anders dan `revisiehistorie` (versies van één record) toont de tijdlijn wat er gebeurde, niet hoe een record
// veranderde. Ontwerp, geen implementatie in packages/ui (§2.1).
import { variant, staat } from "../runtime.mjs";

const P = {
  plus: '<path d="M12 5v14M5 12h14"/>',
  send: '<path d="m22 2-11 11"/><path d="M22 2 15 22l-4-9-9-4z"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a2 2 0 0 0 3.4 0"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  warn: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
};
const ic = (n) =>
  `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[n]}</svg>`;

// Verzonnen voorbeeld: factuur 2026-0142 aan Van Dijk Installatie B.V., bedrag € 1.452,00, termijn 14 dagen.
const A = { titel: "Aangemaakt", iso: "2026-11-02T09:14", tijd: "2 nov 2026, 09:14", tekst: "Concept opgesteld voor €&nbsp;1.452,00.", meta: "Door Sanne de Vries", toon: "info", icoon: "plus", soort: "verzending", dagenNa: 0, detail: "Factuur 2026-0142, vervaldatum 16 november 2026. Het concept is opgesteld uit offerte 2026-0087." };
const B = { titel: "Verzonden", iso: "2026-11-02T10:02", tijd: "2 nov 2026, 10:02", tekst: "Per e-mail verstuurd na bevestiging.", meta: "Door Sanne de Vries", toon: "info", icoon: "send", soort: "verzending", dagenNa: 1, detail: "Verstuurd naar inkoop@vandijk-installatie.example met de factuur als pdf en als e-factuur (UBL)." };
const C = { titel: "Bekeken door klant", iso: "2026-11-03T14:31", tijd: "3 nov 2026, 14:31", tekst: "De klant heeft de factuur geopend.", meta: "Melding van de e-mailverbinding", toon: "info", icoon: "eye", soort: "verzending", dagenNa: 15, detail: "Geopend op een computer in Utrecht. Dit is een leesbevestiging en geen betaalbelofte." };
const V = { titel: "Vervallen", iso: "2026-11-17T00:00", tijd: "17 nov 2026", tekst: "De betaaltermijn van 14 dagen is verstreken.", meta: "Automatisch vastgesteld", toon: "kritiek", icoon: "warn", soort: "herinnering", dagenNa: 1, detail: "Vervaldatum was 16 november 2026; er is nog geen betaling gekoppeld." };
const D = { titel: "Herinnering verstuurd", iso: "2026-11-18T08:30", tijd: "18 nov 2026, 08:30", tekst: "Eerste herinnering na bevestiging verstuurd.", meta: "Door Sanne de Vries", toon: "aandacht", icoon: "bell", soort: "herinnering", dagenNa: 3, detail: "De tekst was een voorstel van de assistent; Sanne de Vries heeft hem nagelezen en bevestigd vóór verzending." };
const E = { titel: "Betaald", iso: "2026-11-21T11:05", tijd: "21 nov 2026, 11:05", tekst: "€&nbsp;1.452,00 ontvangen en gekoppeld.", meta: "Bankmutatie van 21 nov", toon: "succes", icoon: "check", soort: "betaling", dagenNa: 0, detail: "Gekoppeld aan bankmutatie van Van Dijk Installatie B.V.; de factuur staat op betaald." };
const F = { titel: "Tweede herinnering", iso: "2026-11-25", tijd: "Gepland: 25 nov 2026", tekst: "Wordt als voorstel klaargezet; verzenden blijft aan jou.", meta: "", toon: "gepland", icoon: "clock", soort: "herinnering", dagenNa: 0, detail: "Er wordt niets automatisch verstuurd; je bevestigt het bericht zelf." };

let teller = 0;
/** Tijdlijn als echte lijst. opties: label, cls, spot, knop, details, gat, n (aantal kolommen), huidig (index). */
const tl = (items, { label = "Verloop van factuur 2026-0142", cls = "", spot = false, knop = false, details = false, gat = false, wrap = "" } = {}) => {
  const huidigIdx = items.reduce((m, it, i) => (it.toon !== "gepland" ? i : m), -1);
  const li = items.map((it, i) => {
    const laatst = i === items.length - 1;
    const voor = !laatst && items[i + 1].toon === "gepland";
    const id = `im-x-tijdlijn-d${++teller}`;
    const klassen = ["nw-tijdlijn-item", `nw-tijdlijn-${it.toon}`, i === huidigIdx ? "nw-tijdlijn-huidig" : "", laatst ? "nw-tijdlijn-laatst" : "", voor ? "nw-tijdlijn-voorgepland" : ""].filter(Boolean).join(" ");
    const badge = it.toon === "gepland" ? '<span class="badge badge-neutraal">Gepland</span>' : "";
    const sr = i === huidigIdx ? '<span class="sr-only"> (laatste gebeurtenis)</span>' : "";
    const knopHtml = details
      ? `<button type="button" class="nw-tijdlijn-knop" data-im-tl-wissel aria-expanded="false" aria-controls="${id}">Details<span class="sr-only"> bij ${it.titel}</span></button><div id="${id}" class="nw-tijdlijn-detail" hidden>${it.detail}</div>`
      : knop
        ? `<button type="button" class="nw-tijdlijn-knop">Openen<span class="sr-only">: ${it.titel}</span></button>`
        : "";
    return `<li class="${klassen}" style="--i:${i};--d:${Math.min(it.dagenNa, 15)}" data-soort="${it.soort}"><span class="nw-tijdlijn-lijn" aria-hidden="true"></span><span class="nw-tijdlijn-punt" aria-hidden="true">${ic(it.icoon)}</span><div class="nw-tijdlijn-inh"${spot ? " data-im-spot" : ""}><div class="nw-tijdlijn-kop"><strong>${it.titel}</strong>${badge}<time datetime="${it.iso}">${it.tijd}</time>${sr}</div>${it.tekst ? `<p>${it.tekst}</p>` : ""}${it.meta ? `<span class="nw-tijdlijn-meta">${it.meta}</span>` : ""}${knopHtml}</div>${gat && !laatst && it.dagenNa > 0 ? `<span class="im-x-tijdlijn-gat">${it.dagenNa === 1 ? "1 dag later" : `${it.dagenNa} dagen later`}</span>` : ""}</li>`;
  });
  return `<div class="nw-tijdlijn-wrap ${wrap}"><ol class="nw-tijdlijn ${cls}" style="--n:${items.length}" aria-label="${label}">${li.join("")}</ol></div>`;
};

export const css = `
.nw-tijdlijn-wrap { width: 100%; container-type: inline-size; min-width: 0; max-width: 100%; }
.nw-tijdlijn { list-style: none; margin: 0; padding: 0; }
.nw-tijdlijn-item { position: relative; min-width: 0; padding: 0 0 20px 44px; }
.nw-tijdlijn-laatst { padding-bottom: 0; }
.nw-tijdlijn-punt { position: absolute; left: 0; top: 0; z-index: 1; box-sizing: border-box; display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 50%; border: 2px solid var(--primary); background: var(--info-vlak); color: var(--primary); }
.nw-tijdlijn-lijn { position: absolute; left: 15px; top: 36px; bottom: 4px; width: 2px; border-radius: 1px; background: var(--outline-variant); overflow: hidden; }
.nw-tijdlijn-laatst .nw-tijdlijn-lijn { display: none; }
.nw-tijdlijn-voorgepland .nw-tijdlijn-lijn { background: repeating-linear-gradient(to bottom, var(--outline) 0 4px, transparent 4px 8px); }
.nw-tijdlijn-succes .nw-tijdlijn-punt { border-color: var(--succes-tekst); background: var(--succes-vlak); color: var(--succes-tekst); }
.nw-tijdlijn-aandacht .nw-tijdlijn-punt { border-color: var(--aandacht-tekst); background: var(--aandacht-vlak); color: var(--aandacht-tekst); }
.nw-tijdlijn-kritiek .nw-tijdlijn-punt { border-color: var(--kritiek-tekst); background: var(--kritiek-vlak); color: var(--kritiek-tekst); }
.nw-tijdlijn-gepland .nw-tijdlijn-punt { border-style: dashed; border-color: var(--outline); background: var(--surface-lowest); color: var(--on-surface-variant); }
.nw-tijdlijn-huidig .nw-tijdlijn-punt { box-shadow: 0 0 0 4px rgba(0, 40, 142, .12); }
.nw-tijdlijn-inh { min-width: 0; padding-top: 4px; }
.nw-tijdlijn-kop { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 10px; }
.nw-tijdlijn-kop strong { font-size: .92rem; overflow-wrap: anywhere; }
.nw-tijdlijn-kop time { font-size: .78rem; color: var(--on-surface-variant); font-variant-numeric: tabular-nums; }
.nw-tijdlijn-inh p { margin: 2px 0 0; font-size: .85rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.nw-tijdlijn-meta { display: block; margin-top: 2px; font-size: .75rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.nw-tijdlijn-knop { display: inline-flex; align-items: center; min-height: 44px; margin-top: 2px; padding: 0 8px; margin-left: -8px; border: 0; border-radius: 6px; background: transparent; color: var(--primary); font: inherit; font-size: .82rem; font-weight: 600; cursor: pointer; }
.nw-tijdlijn-knop:hover { background: var(--surface-low); }
.nw-tijdlijn-knop:focus-visible { outline: 3px solid var(--primary); outline-offset: 1px; }
.nw-tijdlijn-knop[aria-expanded]::after { content: ""; width: 7px; height: 7px; margin-left: 8px; border-right: 2px solid currentColor; border-bottom: 2px solid currentColor; transform: rotate(45deg) translateY(-2px); transition: transform .25s cubic-bezier(.2,.8,.2,1); }
.nw-tijdlijn-knop[aria-expanded="true"]::after { transform: rotate(225deg); }
.nw-tijdlijn-detail { margin: 2px 0 0; padding: 8px 10px; border-left: 2px solid var(--outline-variant); background: var(--surface-low); border-radius: 0 6px 6px 0; font-size: .82rem; overflow-wrap: anywhere; }
.nw-tijdlijn-detail[hidden] { display: none; }
.nw-tijdlijn-leeg { padding: 14px; border: 1px dashed var(--outline); border-radius: 8px; color: var(--on-surface-variant); font-size: .85rem; }
.nw-tijdlijn-leeg strong { display: block; color: var(--on-surface); margin-bottom: 2px; }
.nw-tijdlijn-smal { max-width: 280px; }
.nw-tijdlijn-focus { outline: 3px solid var(--primary); outline-offset: 2px; border-radius: 6px; }
@container (max-width: 340px) {
  .nw-tijdlijn-item { padding-left: 36px; padding-bottom: 16px; }
  .nw-tijdlijn-punt { width: 24px; height: 24px; }
  .nw-tijdlijn-punt svg { width: 13px; height: 13px; }
  .nw-tijdlijn-lijn { left: 11px; top: 28px; }
  .nw-tijdlijn-inh { padding-top: 0; }
  .nw-tijdlijn-kop { flex-direction: column; align-items: flex-start; }
  .nw-tijdlijn-kop strong { font-size: .88rem; }
}

/* Varianten */
.im-grid:has(.im-x-tijdlijn-hor) > .im-state { grid-column: 1 / -1; }
/* 1. Tekent zich */
.im-x-tijdlijn-teken .nw-tijdlijn-lijn { transform-origin: top; animation: im-x-tijdlijn-trek .6s cubic-bezier(.2,.8,.2,1) backwards; animation-delay: calc(var(--i) * .45s + .25s); }
.im-x-tijdlijn-teken .nw-tijdlijn-punt { animation: im-x-tijdlijn-pop .45s cubic-bezier(.2,.8,.2,1) backwards; animation-delay: calc(var(--i) * .45s); }
.im-x-tijdlijn-teken .nw-tijdlijn-inh { animation: im-x-tijdlijn-in .5s cubic-bezier(.2,.8,.2,1) backwards; animation-delay: calc(var(--i) * .45s + .1s); }
@keyframes im-x-tijdlijn-trek { from { transform: scaleY(0); } }
@keyframes im-x-tijdlijn-pop { from { transform: scale(.4); opacity: 0; } }
@keyframes im-x-tijdlijn-in { from { transform: translateX(-8px); opacity: 0; } }
/* 2. Puls op de laatste gebeurtenis */
.im-x-tijdlijn-puls .nw-tijdlijn-huidig .nw-tijdlijn-punt::after { content: ""; position: absolute; inset: -2px; border-radius: 50%; border: 2px solid #316bf3; opacity: 0; animation: im-x-tijdlijn-ring 2.8s cubic-bezier(.25,.6,.35,1) 2; pointer-events: none; }
@keyframes im-x-tijdlijn-ring { 0% { transform: scale(1); opacity: 0; } 15% { opacity: .7; } 100% { transform: scale(1.9); opacity: 0; } }
/* 3. Stroom langs de lijn */
.im-x-tijdlijn-stroom .nw-tijdlijn-item:not(.nw-tijdlijn-voorgepland) .nw-tijdlijn-lijn::after { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 60%; background: linear-gradient(transparent, #316bf3, transparent); transform: translateY(-100%); animation: im-x-tijdlijn-stroom 2.6s linear 2; animation-delay: calc(var(--i) * .5s); }
@keyframes im-x-tijdlijn-stroom { to { transform: translateY(170%); } }
/* 5. Kaarten met licht */
.im-x-tijdlijn-spot .nw-tijdlijn-item { padding-bottom: 12px; }
.im-x-tijdlijn-spot .nw-tijdlijn-inh { position: relative; overflow: hidden; padding: 8px 12px 4px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); isolation: isolate; transition: border-color .25s; }
.im-x-tijdlijn-spot .nw-tijdlijn-inh::before { content: ""; position: absolute; inset: 0; z-index: -1; background: radial-gradient(circle 120px at var(--mx) var(--my), rgba(49,107,243,.16), transparent 70%); opacity: 0; transition: opacity .25s; pointer-events: none; }
.im-x-tijdlijn-spot .nw-tijdlijn-inh:hover, .im-x-tijdlijn-spot .nw-tijdlijn-inh:focus-within { border-color: #7fa3f5; }
.im-x-tijdlijn-spot .nw-tijdlijn-inh:hover::before, .im-x-tijdlijn-spot .nw-tijdlijn-inh:focus-within::before { opacity: 1; }
.im-x-tijdlijn-spot .nw-tijdlijn-lijn { top: 36px; }
/* 6. Horizontaal vanaf 560 px */
@container (min-width: 560px) {
  .im-x-tijdlijn-hor { display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); column-gap: 12px; }
  .im-x-tijdlijn-hor .nw-tijdlijn-item { padding: 44px 0 0; }
  .im-x-tijdlijn-hor .nw-tijdlijn-lijn { left: 36px; right: -8px; top: 15px; bottom: auto; width: auto; height: 2px; }
  .im-x-tijdlijn-hor .nw-tijdlijn-voorgepland .nw-tijdlijn-lijn { background: repeating-linear-gradient(to right, var(--outline) 0 4px, transparent 4px 8px); }
  .im-x-tijdlijn-hor .nw-tijdlijn-inh { padding-top: 0; }
  .im-x-tijdlijn-hor .nw-tijdlijn-kop { flex-direction: column; align-items: flex-start; }
  .im-x-tijdlijn-hor .nw-tijdlijn-item { animation: im-x-tijdlijn-in .5s cubic-bezier(.2,.8,.2,1) backwards; animation-delay: calc(var(--i) * .15s); }
}
/* 7. Tijdschaal */
.im-x-tijdlijn-schaal .nw-tijdlijn-item { padding-bottom: calc(18px + var(--d) * 6px); }
.im-x-tijdlijn-schaal .nw-tijdlijn-laatst { padding-bottom: 0; }
.im-x-tijdlijn-gat { position: absolute; left: 44px; bottom: 0; padding: 1px 8px; border-radius: 999px; background: var(--surface-container); color: var(--on-surface-variant); font-size: .7rem; font-weight: 600; }
@container (max-width: 340px) { .im-x-tijdlijn-gat { left: 36px; } }
/* 8. Filter */
.im-x-tijdlijn-filter { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px; }
.im-x-tijdlijn-chip { min-height: 44px; padding: 0 14px; border: 1px solid var(--outline-variant); border-radius: 999px; background: var(--surface-lowest); color: var(--on-surface); font: inherit; font-size: .82rem; font-weight: 600; cursor: pointer; transition: background .2s, border-color .2s; }
.im-x-tijdlijn-chip[aria-pressed="true"] { background: var(--info-vlak); border-color: #7fa3f5; color: var(--primary); }
.im-x-tijdlijn-chip:focus-visible { outline: 3px solid var(--primary); outline-offset: 2px; }
.im-x-tijdlijn-telling { margin: 0 0 8px; font-size: .75rem; color: var(--on-surface-variant); }
.im-x-tijdlijn-filtreer .nw-tijdlijn-item { animation: im-x-tijdlijn-in .4s cubic-bezier(.2,.8,.2,1) backwards; }
@media (prefers-reduced-motion: reduce) {
  .im-x-tijdlijn-teken .nw-tijdlijn-lijn, .im-x-tijdlijn-teken .nw-tijdlijn-punt, .im-x-tijdlijn-teken .nw-tijdlijn-inh, .im-x-tijdlijn-puls .nw-tijdlijn-punt::after, .im-x-tijdlijn-stroom .nw-tijdlijn-lijn::after, .im-x-tijdlijn-hor .nw-tijdlijn-item, .im-x-tijdlijn-filtreer .nw-tijdlijn-item { animation: none !important; }
  .nw-tijdlijn-knop::after { transition: none; }
}
`;

export const js = `(() => {
  const zetLaatst = (ol) => {
    const zichtbaar = [...ol.children].filter((li) => !li.hidden);
    ol.querySelectorAll(".nw-tijdlijn-item").forEach((li) => li.classList.remove("nw-tijdlijn-laatst"));
    if (zichtbaar.length) zichtbaar[zichtbaar.length - 1].classList.add("nw-tijdlijn-laatst");
    return zichtbaar.length;
  };
  const filter = (groep, soort) => {
    const blok = groep.parentElement;
    const ol = blok.querySelector(".nw-tijdlijn");
    groep.querySelectorAll("[data-im-tl-filter]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.imTlFilter === soort)));
    ol.querySelectorAll(".nw-tijdlijn-item").forEach((li, i) => {
      li.hidden = soort !== "alles" && li.dataset.soort !== soort;
      li.style.setProperty("--i", String(i));
    });
    const n = zetLaatst(ol);
    const tel = blok.querySelector("[data-im-tl-telling]");
    if (tel) tel.textContent = n + " van " + ol.children.length + " gebeurtenissen";
    ol.classList.remove("im-x-tijdlijn-filtreer"); void ol.offsetWidth; ol.classList.add("im-x-tijdlijn-filtreer");
  };
  document.addEventListener("click", (e) => {
    const k = e.target.closest("[data-im-tl-wissel]");
    if (k) {
      const open = k.getAttribute("aria-expanded") !== "true";
      k.setAttribute("aria-expanded", String(open));
      const p = document.getElementById(k.getAttribute("aria-controls"));
      if (p) p.hidden = !open;
      return;
    }
    const f = e.target.closest("[data-im-tl-filter]");
    if (f) filter(f.closest(".im-x-tijdlijn-filter"), f.dataset.imTlFilter);
  });
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll("[data-im-tl-wissel][aria-expanded='true']").forEach((k) => k.click());
    e.target.querySelectorAll(".im-x-tijdlijn-filter").forEach((g) => filter(g, "alles"));
  });
})();`;

export const sectie = {
  titel: "Tijdlijn",
  doel: "Toont gebeurtenissen in volgorde van tijd als verticale, genummerde lijst, bijvoorbeeld het verloop van een factuur: aangemaakt, verzonden, herinnering, betaald. Het verschilt van `revisiehistorie`, dat de versies van één record vergelijkt: de tijdlijn vertelt wat er gebeurde en wie het deed, niet hoe velden veranderden. Gebouwd in packages/ui als `Tijdlijn` (02-12-2026, REVISIE-UNDO) met de immersieve standaard *Uitklapbare details*; de losse lijsten in de schermen zijn nog niet omgezet.",
  props: [
    ["gebeurtenissen", "{ id; tijd: string | Date; titel; tekst?; wie?; toon?; icoon? }[]", "De gebeurtenissen, oudste bovenaan (of nieuwste bovenaan met `volgorde`). `tijd` wordt als `<time datetime>` weergegeven."],
    ["label", "string", "Verplichte toegankelijke naam van de lijst (`aria-label`), bijvoorbeeld 'Verloop van factuur 2026-0142'."],
    ["toon", "'info' | 'succes' | 'aandacht' | 'kritiek' | 'gepland'", "Kleur en pictogram van het punt. De toon is nooit alleen kleur: het pictogram en de titel dragen de betekenis; gepland heeft een gestippelde rand en een label."],
    ["volgorde", "'oud-eerst' | 'nieuw-eerst'", "Standaard oudste eerst, zoals een verloop leest; nieuw eerst voor een activiteitenlogboek."],
    ["details", "ReactNode?", "Optionele uitklapbare toelichting per gebeurtenis, met `aria-expanded` en `aria-controls`."],
    ["dichtheid", "'normaal' | 'compact'", "Compact schakelt automatisch in onder 340 px containerbreedte: kleiner punt en de tijd onder de titel."],
    ["Semantiek", "ol, li, time", "Echte `<ol>`; elke tijd in `<time datetime>`; de laatste gebeurtenis krijgt een verborgen tekst '(laatste gebeurtenis)'. Het punt en de lijn zijn `aria-hidden`."],
  ],
  staten: [
    staat(
      "Verloop van een factuur",
      tl([A, B, C, D, E]),
      "Vijf gebeurtenissen, oudste bovenaan, met de tijd in een time-element; de laatste gebeurtenis heeft een lichte ring en schermlezers horen dat hij de laatste is.",
    ),
    staat(
      "Tonen",
      tl([B, V, D, E], { label: "Verloop met herinnering" }),
      "Informatief (blauw), kritiek (vervallen), aandacht (herinnering) en succes (betaald). Elk heeft een eigen pictogram, dus de betekenis hangt niet aan kleur alleen.",
    ),
    staat(
      "Met geplande stap",
      tl([A, B, C, D, F]),
      "Een stap die nog moet komen heeft een gestippelde rand, een label 'Gepland' en een gestippelde lijn ervoor. De app stelt voor, maar verzendt nooit zelf.",
    ),
    staat(
      "Met uitklapbare details",
      tl([B, D, E], { details: true, label: "Verloop met details" }),
      "De knop Details heeft `aria-expanded` en minimaal 44 px hoogte; de toelichting klapt eronder open zonder de lijn te breken.",
    ),
    staat(
      "Telefoon (compact)",
      `<div class="nw-tijdlijn-smal">${tl([A, B, D, E], { label: "Verloop op de telefoon" })}</div>`,
      "Op 280 px breed krijgt het punt 24 px en staat de tijd onder de titel; er is geen horizontale scroll en niets loopt uit de kaart.",
    ),
    staat(
      "Leeg en focus",
      `<div class="nw-tijdlijn-leeg"><strong>Nog geen gebeurtenissen</strong>Zodra je de factuur verstuurt, verschijnt hier het verloop.</div><div style="margin-top:12px"><button type="button" class="nw-tijdlijn-knop nw-tijdlijn-focus">Alle gebeurtenissen tonen</button></div>`,
      "Zonder gebeurtenissen staat er een uitleg in plaats van een lege lijst; bedienbare onderdelen tonen een zichtbare focusring.",
    ),
  ],
  verbeterpunten: [
    "Eén component vervangt losse lijsten met eigen lijnen en punten en geeft elke gebeurtenis dezelfde opbouw: titel, tijd in `<time>`, toelichting en wie.",
    "De toon draagt een pictogram en een tekstlabel, zodat 'vervallen', 'herinnering' en 'betaald' ook zonder kleur te onderscheiden zijn, en een geplande stap kan nooit voor een voltooide worden aangezien.",
    "Eén containerquery regelt de telefoonvorm; schermen hoeven zelf geen compacte versie te bouwen en het onderscheid met `revisiehistorie` blijft helder: gebeurtenissen hier, versies daar.",
  ],
};

const open = [A, B, C, D, F];

export const varianten = [
  variant("Tekent zich", tl([A, B, C, D, E], { cls: "im-x-tijdlijn-teken" }), "De lijn trekt zich van gebeurtenis naar gebeurtenis en de punten verschijnen een voor een; de eindstand is gewoon de volledige tijdlijn."),
  variant("Puls op nu", tl(open, { cls: "im-x-tijdlijn-puls" }), "Een zachte ring rond de laatste echte gebeurtenis laat zien waar het verloop nu staat; de gepland-stap blijft rustig en gestippeld."),
  variant("Stroom langs de lijn", tl(open, { cls: "im-x-tijdlijn-stroom" }), "Een smalle lichtstreep reist langs de afgeronde stukken van de lijn en stopt voor het gestippelde deel dat nog moet komen."),
  variant("Uitklapbare details", tl([B, C, D, E], { details: true, label: "Verloop met details" }), "Elke gebeurtenis klapt zijn toelichting open met een draaiend pijltje; elke knop noemt zijn gebeurtenis voor schermlezers."),
  variant("Kaarten met licht", tl([B, D, E], { cls: "im-x-tijdlijn-spot", spot: true, knop: true, label: "Verloop als kaarten" }), "Elke gebeurtenis is een kaart waarover een lichtvlek de aanwijzer volgt; bij focus op de knop licht de kaart op, dus het werkt ook zonder muis."),
  variant("Horizontaal naar verticaal", tl([A, B, D, E], { cls: "im-x-tijdlijn-hor", label: "Verloop, horizontaal op brede schermen" }), "Vanaf 560 px containerbreedte loopt de tijdlijn horizontaal in kolommen; daaronder en op de telefoon wordt hij vanzelf verticaal."),
  variant("Tijdschaal", tl([A, B, C, D, E], { cls: "im-x-tijdlijn-schaal", gat: true, label: "Verloop op tijdschaal" }), "De afstand tussen gebeurtenissen volgt de verstreken tijd (begrensd) en het tussenliggende aantal dagen staat als label, zodat je het gat van twee weken ziet."),
  variant(
    "Filter op soort",
    `<div class="im-x-tijdlijn-blok" style="min-width:0"><div class="im-x-tijdlijn-filter" role="group" aria-label="Filter op soort gebeurtenis"><button type="button" class="im-x-tijdlijn-chip" data-im-tl-filter="alles" aria-pressed="true">Alles</button><button type="button" class="im-x-tijdlijn-chip" data-im-tl-filter="herinnering" aria-pressed="false">Herinneringen</button><button type="button" class="im-x-tijdlijn-chip" data-im-tl-filter="betaling" aria-pressed="false">Betaling</button></div><p class="im-x-tijdlijn-telling" role="status" data-im-tl-telling>5 van 5 gebeurtenissen</p>${tl([A, B, C, D, E], { label: "Gefilterd verloop van factuur 2026-0142" })}</div>`,
    "Drukknoppen met `aria-pressed` filteren de lijst; de lijn sluit na het filteren netjes af en een live-regel meldt hoeveel gebeurtenissen overblijven.",
  ),
];
