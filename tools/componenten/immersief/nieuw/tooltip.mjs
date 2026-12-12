// Kandidaat-component Tooltip en uitlegpopover.
// Ontwerp, geen implementatie in packages/ui (CLAUDE.md §2.1).
// Tooltip: korte beschrijving bij hover EN focus (role="tooltip", aria-describedby), sluit met Escape en blijft
// open zolang de aanwijzer erop staat (WCAG 1.4.13). Uitlegpopover: een knop met aria-expanded voor langere
// uitleg en voor aanraakschermen, waar hover niet bestaat.
import { variant, staat } from "../runtime.mjs";

const N = "nw-tooltip-";
const X = "im-x-tooltip-";
let n = 0;

const svg = {
  info: `<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><circle cx="10" cy="10" r="8"/><path d="M10 9v5M10 6.2v.1"/></svg>`,
  pen: `<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M4 16l1-4 8.5-8.5 3 3L8 15z"/><path d="M12 5l3 3"/></svg>`,
  kopie: `<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><rect x="7" y="7" width="9" height="9" rx="1.5"/><path d="M13 7V5a1.5 1.5 0 0 0-1.5-1.5H5A1.5 1.5 0 0 0 3.5 5v6.5A1.5 1.5 0 0 0 5 13h2"/></svg>`,
  prullenbak: `<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M4 6h12M8 6V4h4v2M6 6l.7 10h6.6L14 6"/></svg>`,
  ster: `<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M10 3l1.9 4.3 4.6.4-3.5 3 1.1 4.5L10 12.8 5.9 15.2 7 10.7 3.5 7.7l4.6-.4z"/></svg>`,
};

const nieuwId = () => `${N}${++n}`;

// Tooltip: wrapper met trigger en bel. `trigger` krijgt het id van de bel voor aria-describedby.
const tip = (trigger, tekst, o = {}) => {
  const id = nieuwId();
  const { cls = "", vast = false, zijde = "", toon = false, attr = "" } = o;
  return `<span class="${N}w ${cls}${toon ? " " + N + "toon" : ""}" data-tt${attr ? " " + attr : ""}${vast ? " data-vast" : ""}${zijde ? ` data-zijde="${zijde}"` : ""}>${trigger(id)}<span class="${N}bel" role="tooltip" id="${id}" data-tt-bel>${tekst}</span></span>`;
};

const iconKnop = (label, icoon, o = {}) => (id) =>
  `<button type="button" class="${N}knop${o.focus ? " " + N + "focus" : ""}" aria-describedby="${id}" aria-label="${label}">${icoon}</button>`;
const term = (tekst, o = {}) => (id) =>
  `<button type="button" class="${N}term${o.focus ? " " + N + "focus" : ""}" aria-describedby="${id}">${tekst}</button>`;
const tekstKnop = (tekst, icoon = "") => (id) => `<button type="button" class="btn btn-secondary ${N}btn" aria-describedby="${id}">${icoon}${tekst}</button>`;

// Uitlegpopover: knop met aria-expanded en een paneel dat het zelf sluit (Escape, buiten klikken, sluitknop).
const pop = (knop, titel, inhoud, o = {}) => {
  const id = nieuwId();
  const { open = false, vast = false, cls = "", zijde = "", sluit = true, actie = "", attr = "" } = o;
  return `<span class="${N}w ${cls}" data-tt data-tt-pop${attr ? " " + attr : ""}${open ? " data-open" : ""}${vast ? " data-vast" : ""}${zijde ? ` data-zijde="${zijde}"` : ""}>${knop(id, open)}<span class="${N}bel ${N}pop" id="${id}" role="group" aria-label="${titel}" data-tt-bel${open ? "" : " hidden"}><strong class="${N}pop-t">${titel}</strong><span class="${N}pop-i">${inhoud}</span>${actie}${sluit ? `<button type="button" class="${N}sluit" data-tt-sluit aria-label="Uitleg sluiten"><svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M4 4l8 8M12 4l-8 8"/></svg></button>` : ""}</span></span>`;
};
const popKnop = (label, icoon = svg.info, o = {}) => (id, open) =>
  `<button type="button" class="${N}knop${o.focus ? " " + N + "focus" : ""}" aria-expanded="${open}" aria-controls="${id}" data-tt-knop aria-label="${label}">${icoon}</button>`;
const popTerm = (tekst) => (id, open) => `<button type="button" class="${N}term" aria-expanded="${open}" aria-controls="${id}" data-tt-knop>${tekst}</button>`;

const scene = (html, cls = "") => `<div class="${N}scene ${cls}">${html}</div>`;

const staten = [
  staat(
    "Verborgen",
    scene(tip(iconKnop("Factuur bewerken", svg.pen), "Factuur bewerken", { cls: "" })),
    "Zonder hover of focus staat er alleen de trigger. De bel is verborgen met `visibility`, maar blijft via `aria-describedby` voor schermlezers beschikbaar.",
  ),
  staat(
    "Bij hover",
    scene(tip(iconKnop("Factuur bewerken", svg.pen), "Factuur bewerken. Alleen mogelijk zolang de factuur een concept is.", { vast: true, toon: true })),
    "Aanwijzen toont de bel na een korte vertraging. De bel is zelf aanwijsbaar, dus de aanwijzer kan erheen zonder dat hij sluit.",
  ),
  staat(
    "Bij focus (toetsenbord)",
    scene(tip(iconKnop("Factuur dupliceren", svg.kopie, { focus: true }), "Factuur dupliceren. De kopie wordt een nieuw concept.", { vast: true, toon: true })),
    "Dezelfde bel verschijnt ook bij toetsenbordfocus, met een zichtbare focusring. Escape sluit hem zonder de focus te verplaatsen.",
  ),
  staat(
    "Uitlegpopover open",
    scene(
      pop(popTerm("Kostenplaats"), "Kostenplaats", "Een afdeling of project waaraan je kosten toerekent. Handig voor een overzicht per afdeling; niet verplicht.", { open: true, vast: true }),
      N + "boven",
    ),
    "Een knop met `aria-expanded` en `aria-controls`; klikken of tikken opent het paneel, Escape en de sluitknop sluiten het weer en zetten de focus terug op de knop.",
  ),
  staat(
    "Omgedraaid bij de rand",
    scene(tip(iconKnop("Factuur verwijderen", svg.prullenbak), "Verwijderen kan alleen voor een concept. Een verstuurde factuur corrigeer je met een creditnota.", { vast: true, toon: true, zijde: "boven" }), N + "onder"),
    "Past de bel niet onder de trigger, dan klapt hij naar boven en schuift hij zijwaarts naar binnen; hij valt nooit buiten het scherm of zijn kader.",
  ),
  staat(
    "Telefoon: tik",
    `<div class="${N}smal">${scene(pop(popTerm("Voorbelasting"), "Voorbelasting", "De btw op je inkopen die je mag aftrekken van de btw op je verkopen.", { open: true, vast: true }), N + "boven")}</div>`,
    "Op een aanraakscherm bestaat geen hover: de uitleg opent alleen met een tik en sluit met een tik buiten het paneel of met de sluitknop (44px).",
  ),
];

export const sectie = {
  titel: "Tooltip en uitlegpopover",
  doel: "Geeft bij een element een korte beschrijving (tooltip, bij hover én focus, `role=tooltip` met `aria-describedby`) of een langere uitleg die je opent met een knop (uitlegpopover, `aria-expanded`, ook op aanraakschermen). Nog geen component in packages/ui; nu los gebouwd in `apps/web/src/hulp/Begrip.tsx` (het enige bestand met `role=\"tooltip\"`) en als eigen popovers in `VeldFout` en `AiToverknop` van packages/ui; daarnaast staat `title=` in 52 bestanden van `apps/web/src` (geteld 25-11-2026), wat geen toegankelijke tooltip is.",
  props: [
    ["inhoud", "ReactNode", "De tekst van de bel of het paneel. Een tooltip bevat alleen tekst; interactieve inhoud hoort in een popover."],
    ["kind", "ReactElement", "De trigger (knop of term). Het component zet `aria-describedby` of `aria-expanded` en `aria-controls`."],
    ["soort", "'tooltip' | 'uitleg'", "`tooltip` alleen voor een korte beschrijving bij hover en focus; `uitleg` is een klikbare popover (toggletip) met sluitknop, ook voor aanraakschermen."],
    ["zijde", "'onder' | 'boven' | 'links' | 'rechts'", "Voorkeurszijde; het component klapt om en schuift naar binnen als er geen ruimte is."],
    ["titel", "string", "Kop van de uitleg; wordt de toegankelijke naam van het paneel."],
    ["vertraging", "number", "Milliseconden voor de bel verschijnt (standaard 300; bij focus direct)."],
    ["Toetsenbord", "Tab, Escape", "Focus toont de bel; Escape sluit zonder de focus te verplaatsen (WCAG 1.4.13). In een popover zet Escape de focus terug op de knop."],
  ],
  staten,
  verbeterpunten: [
    "Eén component vervangt de losse popovers van `Begrip`, `VeldFout` en `AiToverknop`, met één regel voor omklappen en binnen het scherm houden.",
    "Het attribuut `title=` (52 bestanden in `apps/web/src`, geteld 25-11-2026) wordt vervangen door een tooltip die ook bij toetsenbordfocus werkt en niet verdwijnt bij tikken.",
    "Het onderscheid tooltip (alleen tekst, hover en focus) en uitleg (klik, interactieve inhoud) staat vast, zodat aanraakschermen nooit afhankelijk zijn van hover.",
  ],
};

export const css = `
.${N}w { position: relative; display: inline-block; max-width: 100%; }
.${N}scene { width: 100%; min-width: 0; min-height: 190px; display: flex; align-items: center; justify-content: center; position: relative; }
.${N}scene.${N}boven { align-items: flex-start; padding-top: 6px; min-height: 270px; }
.${N}scene.${N}onder { align-items: flex-end; padding-bottom: 6px; min-height: 190px; }
.${N}smal { max-width: 300px; min-width: 0; border: 1px dashed var(--outline-variant); border-radius: 8px; padding: 6px; }
.${N}knop { display: inline-grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); color: var(--primary); cursor: pointer; }
.${N}knop:hover { background: var(--surface-low); }
.${N}knop svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
.${N}knop:focus-visible, .${N}term:focus-visible, .${N}btn:focus-visible, .${N}sluit:focus-visible, .${N}focus { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${N}term { display: inline; min-height: 44px; padding: 0 2px; border: 0; background: transparent; color: var(--on-surface); font: inherit; font-weight: 600; cursor: help; text-decoration: underline dotted; text-underline-offset: 5px; text-decoration-thickness: 1.5px; }
.${N}btn svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
.${N}bel { position: absolute; z-index: 5; left: 50%; top: calc(100% + 10px); transform: translateX(calc(-50% + var(--tt-x, 0px))); width: max-content; max-width: min(220px, 70vw, var(--tt-b, 100vw)); box-sizing: border-box; padding: 8px 10px; border-radius: 6px; background: #0b1c30; color: #fff; font-size: .8rem; font-weight: 500; line-height: 1.4; text-align: left; text-transform: none; letter-spacing: 0; visibility: hidden; opacity: 0; transition: opacity .16s ease, visibility .16s; overflow-wrap: anywhere; }
.${N}bel::before { content: ""; position: absolute; left: -8px; right: -8px; top: -12px; height: 12px; }
.${N}bel::after { content: ""; position: absolute; top: -4px; left: calc(50% - var(--tt-x, 0px)); width: 8px; height: 8px; margin-left: -4px; background: inherit; transform: rotate(45deg); border-radius: 1px; }
.${N}w[data-zijde="boven"] > .${N}bel { top: auto; bottom: calc(100% + 10px); }
.${N}w[data-zijde="boven"] > .${N}bel::before { top: auto; bottom: -12px; }
.${N}w[data-zijde="boven"] > .${N}bel::after { top: auto; bottom: -4px; }
.${N}w:hover > .${N}bel[role="tooltip"], .${N}w:focus-within > .${N}bel[role="tooltip"], .${N}w.${N}toon > .${N}bel[role="tooltip"] { visibility: visible; opacity: 1; }
.${N}w.${N}weg > .${N}bel[role="tooltip"] { visibility: hidden; opacity: 0; }
.${N}pop { background: var(--surface-lowest); color: var(--on-surface); border: 1px solid var(--outline-variant); box-shadow: 0 6px 18px rgba(11,28,48,.12); width: 240px; max-width: min(260px, 78vw, var(--tt-b, 100vw)); padding: 12px 40px 12px 12px; visibility: visible; opacity: 1; }
.${N}pop[hidden] { display: none; }
.${N}pop::after { background: var(--surface-lowest); border-left: 1px solid var(--outline-variant); border-top: 1px solid var(--outline-variant); }
.${N}w[data-zijde="boven"] > .${N}pop::after { border: 0; border-right: 1px solid var(--outline-variant); border-bottom: 1px solid var(--outline-variant); }
.${N}pop-t { display: block; margin-bottom: 4px; font-size: .88rem; }
.${N}pop-i { display: block; color: var(--on-surface-variant); }
.${N}sluit { position: absolute; top: 0; right: 0; display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 0; border-radius: 6px; background: transparent; color: var(--on-surface-variant); cursor: pointer; }
.${N}sluit:hover { color: var(--on-surface); background: var(--surface-low); }
.${N}sluit svg { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; }
@media (prefers-reduced-motion: reduce) { .${N}bel { transition: none; } }

/* ---- Varianten ---- */
.${X}scene { width: 100%; min-width: 0; min-height: 190px; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 10px; position: relative; }
.${X}scene.${X}boven { align-items: flex-start; padding-top: 6px; min-height: 250px; }
.${X}rij { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; }

/* 1 uitgroeien uit de trigger */
.${X}groei .${N}bel { background: linear-gradient(180deg, #14306f, #0b1c30); transform-origin: 50% 0; transform: translateX(calc(-50% + var(--tt-x, 0px))) translateY(-6px) scale(.9); transition: opacity .2s ease, visibility .2s, transform .34s cubic-bezier(.2,.8,.2,1); }
.${X}groei[data-zijde="boven"] .${N}bel { transform-origin: 50% 100%; transform: translateX(calc(-50% + var(--tt-x, 0px))) translateY(6px) scale(.9); }
.${X}groei:hover .${N}bel, .${X}groei:focus-within .${N}bel { transform: translateX(calc(-50% + var(--tt-x, 0px))); }
.${X}groei .${N}knop { transition: transform .2s cubic-bezier(.2,.8,.2,1), border-color .2s, background-color .2s; }
.${X}groei:hover .${N}knop, .${X}groei:focus-within .${N}knop { transform: translateY(-2px); border-color: var(--primary); background: var(--surface-low); }

/* 2 btw-berekening */
.${X}calc { width: 100%; min-width: 0; text-align: center; }
.${X}calc .${N}pop { width: 250px; padding-right: 44px; }
.${X}calc .${N}bedrag { white-space: nowrap; }
.${X}som { margin: 8px 0 0; padding: 0; list-style: none; font-size: .84rem; }
.${X}som li { display: flex; justify-content: space-between; gap: 12px; padding: 4px 0; border-bottom: 1px solid var(--outline-variant); font-variant-numeric: tabular-nums; }
.${X}som li:last-child { border-bottom: 0; font-weight: 700; color: var(--on-surface); }
.${X}som li span:last-child { white-space: nowrap; }
.${X}verdeling { display: flex; height: 6px; margin-top: 8px; border-radius: 999px; overflow: hidden; background: var(--surface-container); }
.${X}verdeling i { display: block; height: 100%; transform-origin: left; animation: ${X}schuif .8s cubic-bezier(.2,.8,.2,1) both; }
.${X}verdeling i:first-child { width: 82.6%; background: #316bf3; }
.${X}verdeling i:last-child { width: 17.4%; background: #7fa3f5; animation-delay: .15s; }
@keyframes ${X}schuif { from { transform: scaleX(0); } }
.${X}bedrag { min-height: 44px; padding: 0 4px; border: 0; background: transparent; color: var(--on-surface); font: inherit; font-size: 1.15rem; font-weight: 700; font-variant-numeric: tabular-nums; cursor: help; text-decoration: underline dotted; text-underline-offset: 6px; }
.${X}bedrag:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }

/* 3 glans */
.${X}glans .${N}bel { background: linear-gradient(135deg, #ffffff, #eef3ff); color: var(--on-surface); border: 1px solid #b9c9f2; box-shadow: 0 8px 22px rgba(0,40,142,.12); isolation: isolate; overflow: hidden; }
.${X}glans .${N}bel::before { inset: 0; left: 0; right: 0; top: 0; height: auto; z-index: -1; background: radial-gradient(circle 90px at var(--mx, 50%) var(--my, 50%), rgba(49,107,243,.20), transparent); opacity: 0; transition: opacity .25s ease; }
.${X}glans:hover .${N}bel::before, .${X}glans:focus-within .${N}bel::before { opacity: 1; }
.${X}glans .${N}bel::after { display: none; }
.${X}glans strong { display: block; margin-bottom: 2px; color: var(--primary); }

/* 4 sneltoets */
.${X}kbd { display: inline-flex; gap: 3px; margin-left: 8px; vertical-align: 1px; }
.${X}kbd kbd { min-width: 20px; padding: 0 5px; border: 1px solid rgba(255,255,255,.35); border-bottom-width: 2px; border-radius: 4px; background: rgba(255,255,255,.12); font: inherit; font-size: .72rem; font-weight: 700; line-height: 18px; text-align: center; }
.${X}sneltoets .${N}bel { white-space: nowrap; }
/* De vaste demonstratiebel wijkt zodra een andere knop in de rij wordt aangewezen of focus heeft: één bel tegelijk. */
.${X}rij:has(.${N}w:not(.${X}demo):is(:hover, :focus-within)) .${X}demo.${N}toon > .${N}bel[role="tooltip"] { visibility: hidden; opacity: 0; }
.${X}scene.${X}glansscene { min-height: 230px; align-items: flex-start; padding-top: 50px; }
.${X}scene.${X}kbdscene { padding-top: 56px; align-items: flex-start; }

/* 5 begrippen in tekst */
.${X}scene.${X}begrippen { align-items: flex-end; min-height: 330px; }
.${X}tekst { width: 100%; max-width: 38ch; margin: 0; line-height: 1.9; font-size: .92rem; }
.${X}begrip { display: inline; min-height: 0; padding: 0 1px; border: 0; background: linear-gradient(90deg, #316bf3, #316bf3) 0 100% / 0% 2px no-repeat, linear-gradient(90deg, #b9c9f2, #b9c9f2) 0 100% / 100% 2px no-repeat; color: var(--primary); font: inherit; font-weight: 600; cursor: help; transition: background-size .45s cubic-bezier(.2,.8,.2,1); }
.${X}begrip { position: relative; }
.${X}begrip::after { content: ""; position: absolute; inset: -8px -4px; }
.${X}begrip:hover, .${X}begrip:focus-visible, .${X}begrip[aria-expanded="true"] { background-size: 100% 2px, 100% 2px; }
.${X}begrip:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; border-radius: 2px; }
.${X}w-i { display: inline; position: relative; }

/* 6 ai-voorstel */
.${X}ai .${N}pop { width: 260px; max-width: min(260px, 78vw, var(--tt-b, 100vw)); border-color: #b9c9f2; background: linear-gradient(180deg, #fff, #f3f6ff); }
.${X}ai .${N}pop::after { background: #fff; }
.${X}ai-kop { display: inline-flex; align-items: center; gap: 6px; margin-bottom: 4px; padding: 1px 8px; border-radius: 999px; border: 1px solid var(--info-rand); background: var(--info-vlak); color: var(--info-tekst); font-size: .7rem; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; }
.${X}ai-acties { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
.${X}ai-acties .btn { min-height: 44px; padding: 0 12px; }
.${X}scene.${X}ai { align-items: center; justify-content: flex-start; flex-direction: column; min-height: 280px; }
.${X}ai-stand { min-height: 1.3em; margin: 0; font-size: .82rem; color: var(--on-surface-variant); text-align: center; }
.${X}ai-knop { gap: 8px; }
.${X}ai-knop svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }

/* 7 lade op telefoon */
.${X}kader { position: relative; width: 100%; max-width: 300px; height: 280px; margin: 0 auto; overflow: hidden; border: 1px solid var(--outline); border-radius: 22px; background: var(--surface); }
.${X}app-kop { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 10px 14px; border-bottom: 1px solid var(--outline-variant); background: var(--surface-lowest); font-size: .85rem; font-weight: 700; }
.${X}app-rij { display: flex; justify-content: space-between; gap: 10px; padding: 10px 14px; border-bottom: 1px solid var(--outline-variant); font-size: .82rem; font-variant-numeric: tabular-nums; }
.${X}kader::after { content: ""; position: absolute; inset: 0; background: rgba(11,28,48,.4); opacity: 0; pointer-events: none; transition: opacity .3s ease; }
.${X}kader[data-open]::after { opacity: 1; pointer-events: auto; }
.${X}lade { position: absolute; z-index: 3; left: 0; right: 0; bottom: 0; box-sizing: border-box; padding: 18px 14px 16px; border-radius: 18px 18px 0 0; background: var(--surface-lowest); border-top: 1px solid var(--outline-variant); font-size: .85rem; color: var(--on-surface-variant); }
.${X}lade[hidden] { display: none; }
.${X}lade:not([hidden]) { animation: ${X}op .38s cubic-bezier(.2,.8,.2,1) both; }
.${X}lade::before { content: ""; position: absolute; top: 7px; left: 50%; width: 36px; height: 4px; margin-left: -18px; border-radius: 2px; background: var(--outline-variant); }
.${X}lade strong { display: block; margin-bottom: 4px; color: var(--on-surface); font-size: .92rem; }
.${X}lade .btn { width: 100%; margin-top: 12px; }
@keyframes ${X}op { from { transform: translateY(100%); } to { transform: none; } }
.${X}app-knop { min-height: 44px; padding: 0 10px; border: 0; background: transparent; color: var(--primary); font: inherit; font-size: .82rem; font-weight: 700; text-decoration: underline dotted; text-underline-offset: 4px; cursor: pointer; }
.${X}app-knop:focus-visible { outline: 3px solid var(--secondary); outline-offset: -2px; border-radius: 6px; }

/* 8 hint bij een veld */
.${X}veld { width: 100%; max-width: 320px; min-width: 0; display: flex; flex-direction: column; gap: 6px; }
.${X}veld > label { font-size: .78rem; font-weight: 700; color: var(--on-surface-variant); text-transform: uppercase; letter-spacing: .04em; }
.${X}veld .${N}w { display: block; }
.${X}veld input { width: 100%; min-height: 44px; box-sizing: border-box; padding: 0 12px; border: 1px solid var(--outline); border-radius: 8px; background: var(--surface-lowest); color: var(--on-surface); font: inherit; font-variant-numeric: tabular-nums; letter-spacing: .02em; }
.${X}veld input:focus-visible { outline: 3px solid var(--secondary); outline-offset: 1px; }
.${X}veld .${N}bel { left: 0; right: 0; width: auto; max-width: none; transform: none; padding: 10px 12px; background: linear-gradient(180deg, #fff, #f3f6ff); color: var(--on-surface); border: 1px solid #b9c9f2; box-shadow: 0 6px 18px rgba(0,40,142,.1); }
.${X}veld .${N}bel::after { left: 28px; margin-left: 0; background: #fff; border-left: 1px solid #b9c9f2; border-top: 1px solid #b9c9f2; }
.${X}veld[data-ok="ja"] input { border-color: var(--succes-tekst); }
.${X}veld[data-ok="nee"] input { border-color: var(--error); }
.${X}stand { display: block; margin-top: 4px; font-weight: 700; }
.${X}veld[data-ok="ja"] .${X}stand { color: var(--succes-tekst); }
.${X}veld[data-ok="nee"] .${X}stand { color: var(--kritiek-tekst); }
.${X}voorbeeld { display: block; color: var(--on-surface-variant); font-variant-numeric: tabular-nums; }
@media (prefers-reduced-motion: reduce) { .${X}groei .${N}bel, .${X}begrip, .${X}kader::after { transition: none; } .${X}lade:not([hidden]) { animation: none; } }
`;

export const js = `(() => {
  const sel = (r, s) => Array.from(r.querySelectorAll(s));
  // Eenmalig verzameld: de klikhandlers lopen alleen over deze lijsten, niet over de hele pagina.
  const alle = new Set(sel(document, "[data-tt]"));
  const geopend = new Set(sel(document, "[data-tt-pop][data-open]"));
  const toon = new Set(sel(document, ".nw-tooltip-toon"));
  const vol = (w) => w.querySelector("[data-tt-bel]");
  // Houd de bel binnen het kader (figuur of scherm) en klap hem om als er onder geen ruimte is.
  function plaats(w) {
    const bel = vol(w);
    if (!bel || !w.hasAttribute("data-tt") || bel.hidden) return;
    reset(w);
    const f = meet(w);
    if (f) f();
  }
  // Eerst alle schrijfbeurten (reset), dan alle metingen, dan alle schrijfbeurten: geen layout thrash.
  function reset(w) {
    if (!w.hasAttribute("data-vast")) w.removeAttribute("data-zijde");
    w.style.setProperty("--tt-x", "0px");
    w.style.removeProperty("--tt-b");
  }
  function meet(w) {
    const bel = vol(w);
    if (!bel || !w.hasAttribute("data-tt") || bel.hidden) return null;
    const vast = w.hasAttribute("data-vast");
    const kader = w.closest(".state, .im-state, [data-tt-kader]");
    const k = kader ? kader.getBoundingClientRect() : { left: 0, right: innerWidth, top: 0, bottom: innerHeight };
    const links = Math.max(k.left, 0) + 8, rechts = Math.min(k.right, innerWidth) - 8;
    const r = bel.getBoundingClientRect();
    if (r.width === 0) return null;
    // Een bel breder dan het kader wordt versmald; daarna schuift hij zijwaarts naar binnen.
    const ruimte = Math.max(rechts - links, 120);
    const breed = Math.min(r.width, ruimte);
    let dx = 0;
    const midden = r.left + r.width / 2;
    let l = midden - breed / 2, rr = midden + breed / 2;
    if (rr > rechts) dx = rechts - rr;
    if (l + dx < links) dx = links - l;
    let boven = false;
    if (!vast) {
      const t = w.getBoundingClientRect();
      if (r.bottom > k.bottom - 6 && t.top - r.height - 12 > k.top + 6) boven = true;
    }
    // Een uitleg die altijd boven de tekst opent, zodat zij de woorden eronder niet bedekt.
    if (w.hasAttribute("data-tt-boven")) boven = true;
    return () => {
      if (r.width > ruimte) w.style.setProperty("--tt-b", Math.floor(ruimte) + "px");
      if (boven) w.setAttribute("data-zijde", "boven");
      w.style.setProperty("--tt-x", Math.round(dx) + "px");
    };
  }
  const zet = (w, open) => {
    const knop = w.querySelector("[data-tt-knop]"), bel = vol(w);
    if (!knop || !bel) return;
    knop.setAttribute("aria-expanded", String(open));
    bel.hidden = !open;
    w.toggleAttribute("data-open", open);
    if (open) { geopend.add(w); plaats(w); } else geopend.delete(w);
  };
  document.addEventListener("mouseover", (e) => {
    const w = e.target.closest && e.target.closest("[data-tt]");
    if (w) plaats(w);
  });
  document.addEventListener("focusin", (e) => {
    const w = e.target.closest && e.target.closest("[data-tt]");
    if (w) plaats(w);
  });
  // Terugzetten van "weggedrukt met Escape" zodra de aanwijzer en de focus weg zijn.
  const klaar = (e) => {
    const w = e.target.closest && e.target.closest("[data-tt]");
    if (w && !w.contains(e.relatedTarget) && !w.matches(":hover, :focus-within")) w.classList.remove("nw-tooltip-weg");
  };
  document.addEventListener("mouseout", klaar);
  document.addEventListener("focusout", (e) => {
    klaar(e);
    const w = e.target.closest && e.target.closest("[data-tt-pop]");
    if (w && !w.hasAttribute("data-vast") && e.relatedTarget && !w.contains(e.relatedTarget)) zet(w, false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    alle.forEach((w) => { if (w.matches(":hover, :focus-within")) w.classList.add("nw-tooltip-weg"); });
    Array.from(geopend).forEach((w) => {
      if (w.hasAttribute("data-vast")) return;
      const had = w.contains(document.activeElement);
      zet(w, false);
      if (had) w.querySelector("[data-tt-knop]").focus({ preventScroll: true });
    });
  });
  document.addEventListener("click", (e) => {
    const knop = e.target.closest && e.target.closest("[data-tt-knop]");
    const sluit = e.target.closest && e.target.closest("[data-tt-sluit]");
    if (knop) {
      const w = knop.closest("[data-tt-pop]");
      const open = knop.getAttribute("aria-expanded") !== "true";
      // In een groep met data-tt-een staat hoogstens één uitleg open; de rest sluit.
      const groep = w.closest("[data-tt-een]");
      if (open && groep) Array.from(geopend).forEach((o) => { if (o !== w && groep.contains(o)) zet(o, false); });
      zet(w, open);
      return;
    }
    if (sluit) {
      const w = sluit.closest("[data-tt-pop]");
      zet(w, false);
      w.querySelector("[data-tt-knop]").focus({ preventScroll: true });
      return;
    }
    // Buiten klikken of tikken sluit open uitleg (niet de vaste voorbeelden in de toestanden).
    Array.from(geopend).forEach((w) => { if (!w.hasAttribute("data-vast") && !w.contains(e.target)) zet(w, false); });
    toon.forEach((w) => { if (!w.hasAttribute("data-vast") && !w.contains(e.target)) { w.classList.remove("nw-tooltip-toon"); toon.delete(w); } });
  });
  // Aanraking: een tik op de trigger toont de bel ook waar hover ontbreekt.
  document.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "touch") return;
    const w = e.target.closest && e.target.closest("[data-tt]:not([data-tt-pop]):not([data-vast])");
    if (w && e.target.closest("button, input")) { w.classList.add("nw-tooltip-toon"); toon.add(w); }
  });
  // AI-voorstel: de actie legt het voorstel alleen vast als open punt; er wordt niets geboekt.
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest("[data-tt-actie]");
    if (!a) return;
    const w = a.closest("[data-tt-pop]"), uit = w.closest("[data-tt-ai]").querySelector("[data-tt-stand]");
    zet(w, false);
    w.querySelector("[data-tt-knop]").focus({ preventScroll: true });
    if (uit) uit.textContent = a.dataset.ttActie === "akkoord" ? "Voorstel klaargezet voor jouw akkoord. Er is niets geboekt." : "Voorstel genegeerd. Er is niets veranderd.";
  });
  // Hint bij een veld: controleer het IBAN (modulo 97) terwijl je typt.
  const ibanGeldig = (s) => {
    const t = s.replace(/\\s+/g, "").toUpperCase();
    if (!/^[A-Z]{2}[0-9]{2}[A-Z0-9]{11,30}$/.test(t)) return false;
    const r = (t.slice(4) + t.slice(0, 4)).replace(/[A-Z]/g, (c) => String(c.charCodeAt(0) - 55));
    let rest = 0;
    for (const ch of r) rest = (rest * 10 + Number(ch)) % 97;
    return rest === 1;
  };
  document.addEventListener("input", (e) => {
    const i = e.target.closest && e.target.closest("[data-tt-iban]");
    if (!i) return;
    const v = i.closest("[data-ok]"), uit = v.querySelector("[data-tt-ibanuit]"), leeg = !i.value.trim();
    const ok = ibanGeldig(i.value);
    v.dataset.ok = leeg ? "" : ok ? "ja" : "nee";
    i.setAttribute("aria-invalid", String(!leeg && !ok));
    uit.textContent = leeg ? "Nog niets ingevuld." : ok ? "Controlegetal klopt." : "Controlegetal klopt nog niet.";
  });
  // Statische voorbeelden en geopende uitleg pas plaatsen als ze in beeld zijn (content-visibility).
  const io = new IntersectionObserver((items) => items.forEach((it) => { if (it.isIntersecting) plaats(it.target); }));
  sel(document, ".nw-tooltip-toon, [data-tt-pop][data-open], [data-tt]").forEach((w) => io.observe(w));
  // Ook vóór het eerste in beeld komen staat alles al goed: één keer meten, dan schrijven (geen verspringende inhoud).
  const eerst = () => {
    const lijst = [...toon, ...geopend].filter((w) => w.isConnected);
    lijst.forEach(reset);
    lijst.map(meet).forEach((f) => f && f());
  };
  requestAnimationFrame(eerst);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(eerst);
  let t = 0;
  addEventListener("resize", () => {
    clearTimeout(t);
    t = setTimeout(() => {
      const lijst = [...toon, ...geopend].filter((w) => w.isConnected);
      lijst.forEach(reset);
      lijst.map(meet).forEach((f) => f && f());
    }, 120);
  });
})();`;

// ---------- Varianten ----------
const v = (html, cls = "") => `<div class="${X}scene ${cls}">${html}</div>`;

// Geld is nooit een float (I1): gehele centen als BigInt, opmaak vanuit centen, btw HALF_UP per regel (I2).
const euro = (cent) => {
  const c = BigInt(cent), a = c < 0n ? -c : c;
  return `${c < 0n ? "-" : ""}\u20ac\u00a0${(a / 100n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")},${String(a % 100n).padStart(2, "0")}`;
};
const NETTO = 100000n, BTW = (NETTO * 21n + 50n) / 100n, TOTAAL = NETTO + BTW;

const kbd = (...k) => `<span class="${X}kbd">${k.map((t) => `<kbd>${t}</kbd>`).join("")}</span>`;

const ibanId = `${X}iban1`;

export const varianten = [
  variant(
    "Uitgroeien uit de trigger",
    v(
      `<div class="${X}rij">${tip(iconKnop("Bewerken", svg.pen), "Factuur bewerken", { cls: X + "groei" })}${tip(iconKnop("Dupliceren", svg.kopie), "Factuur dupliceren", { cls: X + "groei" })}${tip(iconKnop("Verwijderen", svg.prullenbak), "Concept verwijderen", { cls: X + "groei" })}</div>`,
    ),
    "De bel groeit zacht uit de trigger en de knop tilt iets op, bij hover en bij toetsenbordfocus. Met verminderde beweging verschijnt hij direct. Tik op een knop op een telefoon.",
  ),
  variant(
    "Btw-berekening",
    v(
      `<div class="${X}calc">${pop(
        (id, open) => `<button type="button" class="${X}bedrag" aria-expanded="${open}" aria-controls="${id}" data-tt-knop>${euro(TOTAAL)}</button>`,
        "Hoe komt dit bedrag tot stand?",
        `<ul class="${X}som"><li><span>Netto</span><span>${euro(NETTO)}</span></li><li><span>Btw 21%</span><span>${euro(BTW)}</span></li><li><span>Totaal</span><span>${euro(TOTAAL)}</span></li></ul><span class="${X}verdeling" aria-hidden="true"><i></i><i></i></span>`,
        { open: true },
      )}</div>`,
      X + "boven",
    ),
    "Uitleg met een mini-berekening: een verdeelstreepje groeit in als het paneel opengaat. Het tarief komt uit de gegevens van de factuur; het paneel rekent zelf niets en toont alleen de berekening van de rekenkern.",
  ),
  variant(
    "Glans",
    v(
      tip(term("Kostenplaats"), "<strong>Kostenplaats</strong>Een afdeling of project waaraan je kosten toerekent.", { cls: X + "glans", vast: true, toon: true, attr: "data-im-spot" }),
      X + "glansscene",
    ),
    "Een lichte, blauwe bel met een lichtvlek die de aanwijzer volgt (een klein verloop dat meeschuift, geen transform; het wordt alleen herschilderd bij aanwijzen of focus). In rust is de bel egaal.",
  ),
  variant(
    "Sneltoets",
    v(
      `<div class="${X}rij">${tip(tekstKnop("Opslaan"), `Concept opslaan${kbd("Ctrl", "S")}`, { cls: X + "sneltoets " + X + "demo", toon: true, vast: true, zijde: "boven" })}${tip(tekstKnop("Zoeken"), `Zoeken${kbd("Ctrl", "K")}`, { cls: X + "sneltoets", vast: true, zijde: "boven" })}${tip(tekstKnop("Nieuw"), `Nieuwe factuur${kbd("N")}`, { cls: X + "sneltoets", vast: true, zijde: "boven" })}</div>`,
      X + "kbdscene",
    ),
    "De bel toont naast de naam de sneltoets als toetsen. Zo leer je het toetsenbord kennen zonder een handleiding; ook zichtbaar bij focus.",
  ),
  variant(
    "Begrippen in tekst",
    v(
      `<p class="${X}tekst">Deze klant valt onder de ${pop(
        (id, open) => `<button type="button" class="${X}begrip" aria-expanded="${open}" aria-controls="${id}" data-tt-knop>KOR</button>`,
        "KOR",
        "De kleineondernemersregeling: je rekent geen btw aan en draagt geen btw af.",
        { cls: X + "w-i", open: true, vast: true, attr: "data-tt-boven" },
      )} en levert niet aan het buitenland; de ${pop(
        (id, open) => `<button type="button" class="${X}begrip" aria-expanded="${open}" aria-controls="${id}" data-tt-knop>opgaaf ICP</button>`,
        "Opgaaf ICP",
        "De opgave van leveringen en diensten aan btw-ondernemers in andere EU-landen.",
        { cls: X + "w-i", attr: "data-tt-boven" },
      )} is dan niet nodig.</p>`,
      X + "begrippen",
    ).replace(`class="${X}scene`, `data-tt-een class="${X}scene`),
    "Vakwoorden in lopende tekst krijgen een onderlijning die zich vult bij hover, focus en geopende uitleg. Klikken of tikken opent de uitleg; Escape sluit.",
  ),
  variant(
    "Voorstel van de assistent",
    `<div data-tt-ai class="${X}scene ${X}boven ${X}ai">${pop(
      (id, open) => `<button type="button" class="btn btn-secondary ${X}ai-knop" aria-expanded="${open}" aria-controls="${id}" data-tt-knop>${svg.ster}Bekijk voorstel</button>`,
      "Voorstel voor deze mutatie",
      `<span class="${X}ai-kop">Voorstel</span> Voor deze mutatie van ${euro(8470n)} (incl. btw) stelt de assistent rekening 6200 Kantoorbehoeften en schrijfgerei voor. Er is nog niets geboekt.`,
      {
        actie: `<span class="${X}ai-acties"><button type="button" class="btn btn-primary" data-tt-actie="akkoord">Klaarzetten</button><button type="button" class="btn btn-secondary" data-tt-actie="negeer">Negeren</button></span>`,
        sluit: true,
      },
    )}<p class="${X}ai-stand" data-tt-stand aria-live="polite"></p></div>`,
    "Een uitlegpopover met acties: de assistent stelt voor, jij beslist. Klaarzetten legt het voorstel alleen vast als open punt; de tekst zegt steeds dat er niets is geboekt.",
  ),
  variant(
    "Lade op de telefoon",
    `<div class="${X}kader" data-tt-pop><div class="${X}app-kop"><span>Bankmutaties</span><button type="button" class="${X}app-knop" aria-expanded="false" aria-controls="${X}lade1" data-tt-knop>Wat is dit?</button></div><div class="${X}app-rij"><span>Bakkerij De Gouden Korst</span><span>${euro(TOTAAL)}</span></div><div class="${X}app-rij"><span>Van Dijk Transport</span><span>${euro(349995n)}</span></div><div class="${X}app-rij"><span>Studio Noorderlicht</span><span>${euro(84250n)}</span></div><div class="${X}lade" id="${X}lade1" role="group" aria-label="Uitleg bankmutaties" data-tt-bel hidden><strong>Bankmutaties</strong>Mutaties uit je afschrift wachten op jouw beoordeling. De assistent doet voorstellen; boeken doe jij.<button type="button" class="btn btn-primary" data-tt-sluit>Begrepen</button></div></div>`,
    "Op een telefoon wordt de uitleg een lade van onderen binnen een mini-appkader, met een scrim erachter. Dezelfde knop, dezelfde Escape en een sluitknop van 44px.",
  ),
  variant(
    "Hint bij een veld",
    v(
      `<div class="${X}veld" data-ok="" style="padding-bottom:84px"><label for="${ibanId}">IBAN van de klant</label>${tip(
        (id) => `<input id="${ibanId}" type="text" inputmode="text" autocomplete="off" spellcheck="false" aria-describedby="${id}" data-tt-iban placeholder="NL91 ABNA 0417 1643 00">`,
        `<span class="${X}voorbeeld">Voorbeeld: NL91 ABNA 0417 1643 00</span><span class="${X}stand" data-tt-ibanuit>Nog niets ingevuld.</span>`,
        { cls: "", toon: true },
      )}</div>`,
    ),
    "De hint hoort bij het veld: hij verschijnt bij focus, staat vol breedte onder het veld en controleert het controlegetal (modulo 97) terwijl je typt. De rand kleurt met de uitkomst, de tekst zegt het ook.",
  ),
];
