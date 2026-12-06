// Kandidaat-component Pictogramknop (knop zonder zichtbare tekst).
// Ontwerp, geen implementatie in packages/ui (CLAUDE.md §2.1). De toestanden tonen het sobere standaardontwerp
// (44 px, aria-label, tooltip bij hover en focus); de varianten leggen er een immersieve laag op. Alle voorbeeldgegevens
// zijn verzonnen; verwijderen en opslaan zijn demo's: er wordt niets echt verwijderd of opgeslagen (I6, I7).
import { variant, staat } from "../runtime.mjs";

const N = "nw-pictogramknop-";
const X = "im-x-pictogramknop-";
let n = 0;
const nieuwId = (k = "") => `${N}${k}${++n}`;

const PADEN = {
  sluiten: `<path d="M6 6l12 12M18 6 6 18"/>`,
  omhoog: `<path d="M12 19V5M5 12l7-7 7 7"/>`,
  omlaag: `<path d="M12 5v14M19 12l-7 7-7-7"/>`,
  verwijderen: `<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>`,
  menu: `<path d="M4 7h16M4 12h16M4 17h16"/>`,
  meer: `<circle cx="5.5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="18.5" cy="12" r="1.2"/>`,
  ster: `<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9L3.5 9.7l5.9-.8z"/>`,
  bel: `<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15zM10 21h4"/>`,
  zoeken: `<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.2-4.2"/>`,
  bewerken: `<path d="M4 20l1-4L16.5 4.5l3 3L8 19zM14 7l3 3"/>`,
  opslaan: `<path d="M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9.5 4 4 0 0 1 17.5 18zM12 15v-5M9.5 12.2 12 9.7l2.5 2.5"/>`,
  vinkje: `<path d="M5 12.5l5 5L19.5 7"/>`,
  afdrukken: `<path d="M7 9V4h10v5M7 17H5a1 1 0 0 1-1-1v-5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5a1 1 0 0 1-1 1h-2M7 14h10v6H7z"/>`,
  downloaden: `<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>`,
  pin: `<path d="M9 4h6l-1 6 3 3H7l3-3zM12 13v7"/>`,
  lijst: `<path d="M9 7h11M9 12h11M9 17h11M4.5 7h.01M4.5 12h.01M4.5 17h.01"/>`,
  raster: `<rect x="4" y="4" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1"/>`,
  kaarten: `<rect x="4" y="5" width="16" height="6" rx="1.2"/><rect x="4" y="13" width="16" height="6" rx="1.2"/>`,
};
const ic = (naam, klasse = "") => `<svg class="${N}ic${klasse ? " " + klasse : ""}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${PADEN[naam]}</svg>`;

/**
 * Eén pictogramknop met wrapper en tooltip (de tooltip is aria-hidden: de naam komt uit aria-label).
 * o: label (verplicht), icoon, v ("sec" | "gev"), g ("compact"), attrs, uit, toon, hover, focus, zijde, onder, tip.
 */
const kn = (o) => {
  const { label, icoon, v = "", g = "", cls = "", attrs = "", uit = false, toon = false, hover = false, focus = false, zijde = "", onder = false, tip = true, tipHtml = "", binnen = "", wrapAttr = "" } = o;
  const klasse = [`${N}k`, ...v.split(" ").filter(Boolean).map((x) => N + x), ...g.split(" ").filter(Boolean).map((x) => N + x), hover && N + "hover", focus && N + "focus", cls].filter(Boolean).join(" ");
  return `<span class="${N}w${toon ? " " + N + "toon" : ""}"${zijde ? ` data-zijde="${zijde}"` : ""}${onder ? " data-onder" : ""}${wrapAttr ? " " + wrapAttr : ""}><button type="button" class="${klasse}" aria-label="${label}"${uit ? " disabled" : ""}${attrs ? " " + attrs : ""}>${binnen || ic(icoon)}</button>${tip ? `<span class="${N}tip" aria-hidden="true">${tipHtml || label}</span>` : ""}</span>`;
};

export const css = `
/* ===== Toestanden ===== */
.${N}w { position: relative; display: inline-flex; flex: none; }
.${N}k { position: relative; display: inline-grid; place-items: center; flex: none; width: 44px; height: 44px; min-width: 44px; padding: 0; border: 1px solid transparent; border-radius: 6px; background: transparent; color: var(--primary); font: inherit; cursor: pointer; transition: background-color .15s, border-color .15s, color .15s, transform .15s; }
.${N}ic { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; pointer-events: none; }
.${N}k:active:not(:disabled) { transform: scale(.96); }
.${N}sec { background: var(--surface-lowest); border-color: var(--outline); }
.${N}gev { color: var(--error); }
.${N}k[aria-pressed="true"], .${N}k[aria-expanded="true"] { background: var(--info-vlak); border-color: var(--info-rand); color: var(--info-tekst); }
@media (hover: hover) {
  .${N}k:hover:not(:disabled) { background: var(--surface-low); }
  .${N}gev:hover:not(:disabled) { background: var(--kritiek-vlak); border-color: var(--kritiek-rand); }
  .${N}k[aria-pressed="true"]:hover:not(:disabled), .${N}k[aria-expanded="true"]:hover:not(:disabled) { background: var(--info-vlak); }
}
.${N}k.${N}hover { background: var(--surface-low); }
.${N}gev.${N}hover { background: var(--kritiek-vlak); border-color: var(--kritiek-rand); }
.${N}k:disabled { background: var(--surface-low); color: var(--on-surface-variant); border-color: var(--outline-variant); border-style: dashed; cursor: not-allowed; }
.${N}k:disabled .${N}ic { opacity: .5; }
.${N}k[aria-pressed="true"] .${N}ic { fill: currentColor; }
.${N}k:focus-visible, .${N}k.${N}focus { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${N}compact { width: 44px; height: 44px; }
@media (pointer: fine) {
  .${N}compact { width: 36px; height: 36px; min-width: 36px; }
  .${N}compact::after { content: ""; position: absolute; inset: -4px; }
}

.${N}tip { position: absolute; z-index: 6; bottom: calc(100% + 6px); left: 50%; transform: translateX(-50%); translate: 0 4px; padding: 5px 9px; border-radius: 6px; background: var(--on-surface); color: var(--surface-lowest); font-size: .78rem; font-weight: 500; line-height: 1.3; white-space: nowrap; opacity: 0; visibility: hidden; pointer-events: none; transition: opacity .15s, translate .15s, visibility 0s .15s; }
.${N}w[data-onder] .${N}tip { bottom: auto; top: calc(100% + 6px); translate: 0 -4px; }
.${N}w[data-zijde="l"] .${N}tip { left: 0; transform: none; }
.${N}w[data-zijde="r"] .${N}tip { left: auto; right: 0; transform: none; }
.${N}w:has(.${N}k:focus-visible) .${N}tip, .${N}toon .${N}tip, .${N}w[data-tik] .${N}tip { opacity: 1; visibility: visible; translate: 0 0; transition-delay: 0s; }
@media (hover: hover) { .${N}w:hover .${N}tip { opacity: 1; visibility: visible; translate: 0 0; transition-delay: 0s; } }
.${N}w:has(.${N}k:disabled) .${N}tip { display: none; }
.${N}w[data-weg] .${N}tip { opacity: 0 !important; visibility: hidden !important; }
.${N}w:has(.${N}k[aria-expanded="true"]) .${N}tip { opacity: 0 !important; visibility: hidden !important; }

.${N}stapel { display: grid; gap: 14px; min-width: 0; }
.${N}rij { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; min-width: 0; }
.${N}ruim { padding-top: 34px; }
.${N}kopje { margin: 0 0 6px; font-size: .74rem; font-weight: 700; color: var(--on-surface-variant); text-transform: uppercase; letter-spacing: .04em; }
.${N}hint { margin: 0; font-size: .8rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.${N}lijst { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
.${N}lijst li, .${N}rijen li { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 10px; padding: 4px 6px 4px 12px; border: 1px solid var(--outline-variant); border-radius: 6px; background: var(--surface-lowest); min-width: 0; }
.${N}naam { flex: 1 1 130px; min-width: 0; overflow-wrap: anywhere; font-size: .9rem; }
.${N}acties { display: flex; flex: none; gap: 4px; }
.${N}rijen { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
.${N}bedrag { white-space: nowrap; font-variant-numeric: tabular-nums; font-size: .9rem; }
.${N}maten { display: flex; flex-wrap: wrap; gap: 18px; align-items: flex-start; }
.${N}maat { display: grid; justify-items: center; gap: 4px; font-size: .74rem; color: var(--on-surface-variant); text-align: center; max-width: 130px; }
.${N}tel { width: 100%; max-width: 320px; margin-inline: auto; border: 1px solid var(--outline); border-radius: 14px; overflow: hidden; background: var(--surface-lowest); }
.${N}tel-kop { display: flex; align-items: center; gap: 2px; padding: 2px 4px; border-bottom: 1px solid var(--outline-variant); background: var(--surface-low); }
.${N}tel-titel { flex: 1 1 auto; min-width: 0; padding: 0 6px; font-weight: 700; overflow-wrap: anywhere; }
.${N}tel-body { margin: 0; padding: 16px 12px 22px; font-size: .86rem; color: var(--on-surface-variant); }
.${N}paneel { margin: 6px 0 0; padding: 4px; list-style: none; display: grid; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); max-width: 240px; }
.${N}paneel[hidden] { display: none; }
.${N}paneel .btn { justify-content: flex-start; width: 100%; font-weight: 500; }
.${N}menugroep { display: grid; justify-items: start; min-width: 0; }
.${N}bevestig { display: grid; gap: 10px; padding: 12px; border: 1px solid var(--kritiek-rand); border-radius: 8px; background: var(--kritiek-vlak); color: var(--kritiek-tekst); font-size: .88rem; }
.${N}bevestig[hidden] { display: none; }
.${N}bevestig p { margin: 0; overflow-wrap: anywhere; }
.${N}status { margin: 0; min-height: 1.3em; font-size: .82rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.${N}status:focus { outline: none; }
.${N}weg { text-decoration: line-through; color: var(--on-surface-variant); }

/* ===== Variant 1: Rimpel en lichtspoor ===== */
.${X}rijv { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; padding-top: 8px; max-width: 100%; }
.${X}rim { overflow: hidden; transition: transform .2s cubic-bezier(.2,.8,.2,1), background-color .15s, border-color .15s; }
.${X}rim::before { content: ""; position: absolute; inset: 0; border-radius: inherit; background: radial-gradient(circle at var(--mx) var(--my), rgba(49,107,243,.18), transparent 64%); opacity: 0; transition: opacity .25s; pointer-events: none; }
.${X}rim:focus-visible::before { opacity: 1; }
@media (hover: hover) { .${X}rim:hover::before { opacity: 1; } }
.${X}rim:active:not(:disabled) { transform: scale(.92); }
.${X}rim .${N}ic { transition: transform .25s cubic-bezier(.2,.8,.2,1); }
.${X}rim:active .${N}ic { transform: translateY(1px) scale(.88); }

/* ===== Variant 2: Menu wordt kruis ===== */
.${X}frame { position: relative; width: 100%; max-width: 340px; min-height: 270px; border: 1px solid var(--outline); border-radius: 14px; overflow: hidden; background: var(--surface-lowest); }
.${X}balk { display: flex; align-items: center; gap: 4px; padding: 2px 6px 2px 4px; border-bottom: 1px solid var(--outline-variant); background: var(--surface-low); }
.${X}titel { flex: 1 1 auto; min-width: 0; font-weight: 700; overflow-wrap: anywhere; }
.${X}streep { position: relative; display: block; width: 20px; height: 14px; }
.${X}streep i { position: absolute; left: 0; right: 0; height: 2px; border-radius: 2px; background: currentColor; transition: transform .35s cubic-bezier(.2,.8,.2,1), opacity .2s; }
.${X}streep i:nth-child(1) { top: 0; }
.${X}streep i:nth-child(2) { top: 6px; }
.${X}streep i:nth-child(3) { top: 12px; }
.${X}mb[aria-expanded="true"] .${X}streep i:nth-child(1) { transform: translateY(6px) rotate(45deg); }
.${X}mb[aria-expanded="true"] .${X}streep i:nth-child(2) { opacity: 0; transform: scaleX(.2); }
.${X}mb[aria-expanded="true"] .${X}streep i:nth-child(3) { transform: translateY(-6px) rotate(-45deg); }
.${X}paneel { position: absolute; z-index: 3; top: 49px; left: 0; right: 0; margin: 0; padding: 6px; list-style: none; display: grid; gap: 2px; background: var(--surface-lowest); border-bottom: 1px solid var(--outline-variant); opacity: 0; visibility: hidden; transform: translateY(-8px); transition: opacity .25s, transform .3s cubic-bezier(.2,.8,.2,1), visibility 0s .3s; }
.${X}frame:has(.${X}mb[aria-expanded="true"]) .${X}paneel { opacity: 1; visibility: visible; transform: none; transition-delay: 0s; }
.${X}paneel button { display: flex; align-items: center; width: 100%; min-height: 44px; padding: 0 12px; border: 0; border-radius: 6px; background: transparent; color: var(--on-surface); font: inherit; text-align: left; cursor: pointer; }
.${X}paneel button[aria-current="page"] { background: var(--info-vlak); color: var(--info-tekst); font-weight: 700; }
.${X}paneel button:hover { background: var(--surface-low); }
.${X}paneel button:focus-visible { outline: 2px solid var(--secondary); outline-offset: -2px; }
.${X}inhoud { padding: 14px 12px; display: grid; gap: 8px; font-size: .86rem; color: var(--on-surface-variant); }
.${X}inhoud p { margin: 0; }

/* ===== Variant 3: Tooltip met sneltoets ===== */
.${X}cellen { display: flex; flex-wrap: wrap; gap: 14px 22px; justify-content: center; padding-top: 34px; max-width: 100%; }
.${X}cel { display: grid; justify-items: center; gap: 6px; }
.${X}kbd { padding: 1px 6px; border: 1px solid var(--outline-variant); border-bottom-width: 2px; border-radius: 4px; background: var(--surface-low); font: .72rem var(--mono); color: var(--on-surface-variant); white-space: nowrap; }
.${X}cel .${N}tip { background: var(--primary); }
.${X}cel .${N}tip::after { content: ""; position: absolute; top: 100%; left: 50%; margin-left: -5px; border: 5px solid transparent; border-top-color: var(--primary); }
.${X}uitleg { margin: 10px 0 0; width: 100%; text-align: center; font-size: .78rem; color: var(--on-surface-variant); }

/* ===== Variant 4: Glijdende selectie ===== */
.${X}weerg { display: grid; justify-items: center; gap: 10px; width: 100%; }
.${X}werk { position: relative; display: inline-flex; padding: 2px; border: 1px solid var(--outline); border-radius: 10px; background: var(--surface-lowest); }
.${X}selpil { position: absolute; top: 2px; left: 2px; width: 44px; height: 44px; border-radius: 7px; background: var(--info-vlak); border: 1px solid var(--info-rand); box-sizing: border-box; transform: translateX(calc(var(--i, 0) * 44px)); transition: transform .35s cubic-bezier(.2,.8,.2,1); }
.${X}werk .${X}tb, .${X}werk .${X}tb[aria-pressed="true"], .${X}werk .${X}tb:hover:not(:disabled) { position: relative; z-index: 1; background: transparent; border-color: transparent; border-radius: 7px; }
.${X}werk .${X}tb[aria-pressed="true"] { color: var(--info-tekst); }
.${X}werk .${X}tb:focus-visible { outline: 2px solid var(--secondary); outline-offset: 1px; }
.${X}uit { margin: 0; font-size: .84rem; color: var(--on-surface-variant); text-align: center; }

/* ===== Variant 5: Meldingenbel met teller ===== */
.${X}app { width: 100%; max-width: 340px; border: 1px solid var(--outline); border-radius: 14px; overflow: hidden; background: var(--surface-lowest); }
.${X}app-kop { display: flex; align-items: center; gap: 4px; padding: 2px 6px 2px 8px; border-bottom: 1px solid var(--outline-variant); background: var(--surface-low); }
.${X}app-body { display: grid; gap: 8px; padding: 12px; justify-items: start; }
.${X}belknop { overflow: visible; }
.${X}telling { position: absolute; top: -4px; right: -4px; min-width: 20px; height: 20px; padding: 0 5px; box-sizing: border-box; border-radius: 10px; background: var(--error); color: #fff; font-size: .72rem; font-weight: 700; line-height: 20px; text-align: center; border: 2px solid var(--surface-lowest); transition: transform .3s cubic-bezier(.2,.8,.2,1), opacity .2s; }
.${X}telling[data-leeg] { transform: scale(0); opacity: 0; }
.${X}belknop .${N}ic { transform-origin: 50% 3px; }
.${X}zwaai .${N}ic { animation: ${X}zwaai .9s cubic-bezier(.2,.8,.2,1) 1; }
.${X}zwaai .${X}telling { animation: ${X}pop .45s cubic-bezier(.2,.8,.2,1) 1; }
@keyframes ${X}zwaai { 0% { transform: rotate(0); } 20% { transform: rotate(16deg); } 45% { transform: rotate(-12deg); } 70% { transform: rotate(6deg); } 100% { transform: rotate(0); } }
@keyframes ${X}pop { 0% { transform: scale(.4); } 60% { transform: scale(1.2); } 100% { transform: scale(1); } }
.${X}stand { margin: 0; font-size: .84rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }

/* ===== Variant 6: Voortgangsring ===== */
@property --${X}p { syntax: "<number>"; inherits: false; initial-value: 0; }
.${X}ring { position: relative; display: inline-flex; --${X}p: 0; }
.${X}ring::before { content: ""; position: absolute; inset: -4px; border-radius: 50%; background: conic-gradient(var(--secondary) calc(var(--${X}p) * 1%), var(--outline-variant) 0); -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2px)); mask: radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2px)); opacity: .9; }
.${X}ring[data-stand="rust"]::before { opacity: .55; }
.${X}ring[data-stand="bezig"] { --${X}p: 100; transition: --${X}p 1.6s linear; }
.${X}ring[data-stand="klaar"] { --${X}p: 100; }
.${X}ring[data-stand="klaar"]::before { background: var(--succes-rand); opacity: 1; }
.${X}rk { border-radius: 50%; }
.${X}rk .${X}vink { position: absolute; opacity: 0; transform: scale(.5); transition: opacity .2s, transform .3s cubic-bezier(.2,.8,.2,1); }
.${X}rk .${X}wolk { transition: opacity .2s, transform .3s cubic-bezier(.2,.8,.2,1); }
.${X}ring[data-stand="klaar"] .${X}vink { opacity: 1; transform: none; color: var(--succes-tekst); }
.${X}ring[data-stand="klaar"] .${X}wolk { opacity: 0; transform: scale(.5); }
.${X}ring[data-stand="bezig"] .${X}wolk { transform: translateY(-2px); }
.${X}ringrij { display: flex; flex-wrap: wrap; align-items: center; gap: 14px; justify-content: center; padding: 8px 4px; }

/* ===== Variant 7: Veer met stippen ===== */
.${X}sw { display: grid; justify-items: center; gap: 6px; min-width: 70px; }
.${X}st { overflow: visible; }
.${X}st .${N}ic { transition: fill .25s, transform .3s cubic-bezier(.2,.8,.2,1); }
.${X}st[aria-pressed="true"] .${N}ic { fill: currentColor; }
.${X}stip { position: absolute; left: 50%; top: 50%; width: 0; height: 0; pointer-events: none; }
.${X}stip i { position: absolute; left: -2.5px; top: -2.5px; width: 5px; height: 5px; border-radius: 50%; background: var(--secondary); opacity: 0; transform: rotate(var(--r)) translateY(0) scale(.4); }
.${X}burst .${N}ic { animation: ${X}veer .5s cubic-bezier(.2,.8,.2,1) 1; }
.${X}burst .${X}stip i { animation: ${X}stip .55s cubic-bezier(.2,.8,.2,1) 1 both; }
@keyframes ${X}veer { 0% { transform: scale(.7); } 55% { transform: scale(1.25); } 100% { transform: scale(1); } }
@keyframes ${X}stip { 0% { opacity: 1; transform: rotate(var(--r)) translateY(-10px) scale(.6); } 100% { opacity: 0; transform: rotate(var(--r)) translateY(-26px) scale(1); } }
.${X}bijschrift { font-size: .78rem; color: var(--on-surface-variant); text-align: center; }

/* ===== Variant 8: Bevestigingspil ===== */
.${X}groep { display: grid; gap: 8px; width: 100%; min-width: 0; }
.${X}pilrij { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; min-width: 0; padding: 4px 6px 4px 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
.${X}item { flex: 1 1 140px; min-width: 0; overflow-wrap: anywhere; font-size: .9rem; }
.${X}bevpil { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; padding: 4px 6px 4px 12px; border-radius: 22px; background: var(--kritiek-vlak); border: 1px solid var(--kritiek-rand); color: var(--kritiek-tekst); font-size: .86rem; transform-origin: left center; animation: ${X}uit .3s cubic-bezier(.2,.8,.2,1) 1; }
.${X}bevpil[hidden] { display: none; }
.${X}bevpil button { min-height: 44px; padding: 0 12px; border: 0; border-radius: 22px; background: transparent; font: inherit; font-weight: 700; color: inherit; cursor: pointer; }
.${X}bevpil button:hover { background: rgba(185,28,28,.1); }
.${X}bevpil button:focus-visible { outline: 2px solid var(--secondary); outline-offset: -2px; }
@keyframes ${X}uit { from { opacity: 0; transform: scaleX(.6); } to { opacity: 1; transform: none; } }
`;

export const js = `(() => {
  const N = "nw-pictogramknop-", X = "im-x-pictogramknop-";
  const timers = new Map();
  const zet = (el, naam, w) => el.setAttribute(naam, String(w));
  const speel = (el, k) => { el.classList.remove(k); void el.offsetWidth; el.classList.add(k); };
  const stop = (sleutel) => { const t = timers.get(sleutel); if (t) { t.forEach(clearTimeout); timers.delete(sleutel); } };
  const plan = (sleutel, f, ms) => { const l = timers.get(sleutel) || []; l.push(setTimeout(f, ms)); timers.set(sleutel, l); };

  function bel(b) {
    const g = b.closest("[data-pk-groep]");
    const aantal = Number(b.dataset.n || 0);
    const tel = b.querySelector("[data-pk-telling]");
    b.setAttribute("aria-label", "Meldingen, " + (aantal === 0 ? "geen ongelezen" : aantal + " ongelezen"));
    tel.textContent = aantal > 9 ? "9+" : String(aantal);
    if (aantal === 0) tel.setAttribute("data-leeg", ""); else tel.removeAttribute("data-leeg");
    const s = g.querySelector("[data-pk-stand]");
    if (s) s.textContent = aantal === 0 ? "Alle meldingen zijn als gelezen gemarkeerd." : aantal + (aantal === 1 ? " ongelezen melding." : " ongelezen meldingen.");
  }

  function herstel(f) {
    timers.forEach((_, k) => { if (f.contains(k)) stop(k); });
    f.querySelector(".im-podium").innerHTML = f._pk0;
  }

  document.querySelectorAll(".im-state").forEach((f) => {
    if (f.querySelector("[data-pk]")) f._pk0 = f.querySelector(".im-podium").innerHTML;
  });
  document.addEventListener("im-herspeel", (e) => { if (e.target._pk0) herstel(e.target); });

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-pk]");
    if (!b) return;
    const t = b.dataset.pk;
    const g = b.closest("[data-pk-groep]");
    if (t === "wissel") { zet(b, "aria-pressed", b.getAttribute("aria-pressed") !== "true"); return; }
    if (t === "uitklap") {
      const open = b.getAttribute("aria-expanded") !== "true";
      zet(b, "aria-expanded", open);
      g.querySelector("[data-pk-paneel]").hidden = !open;
      return;
    }
    if (t === "v-menu") {
      const open = b.getAttribute("aria-expanded") !== "true";
      zet(b, "aria-expanded", open);
      b.setAttribute("aria-label", open ? "Menu sluiten" : "Menu openen");
      return;
    }
    if (t === "bevestig-open") {
      const p = g.querySelector("[data-pk-bevestiging]");
      const open = p.hidden;
      p.hidden = !open;
      zet(b, "aria-expanded", open);
      if (open) { const nee = p.querySelector('[data-pk="bevestig-nee"]'); if (nee) nee.focus({ preventScroll: true }); }
      return;
    }
    if (t === "bevestig-ja" || t === "bevestig-nee") {
      const p = g.querySelector("[data-pk-bevestiging]");
      const opener = g.querySelector('[data-pk="bevestig-open"]');
      const s = g.querySelector("[data-pk-status]");
      p.hidden = true;
      zet(opener, "aria-expanded", false);
      if (t === "bevestig-ja") {
        g.querySelector("[data-pk-item]").classList.add(N + "weg");
        opener.disabled = true;
        s.textContent = "Concept verwijderd (demo: er is niets echt verwijderd).";
        s.tabIndex = -1;
        s.focus({ preventScroll: true });
      } else {
        s.textContent = "Niet verwijderd.";
        opener.focus({ preventScroll: true });
      }
      return;
    }
    if (t === "v-tb") {
      const balk = b.closest("[data-pk-bar]");
      const alle = Array.from(balk.querySelectorAll('[data-pk="v-tb"]'));
      alle.forEach((k, i) => {
        const aan = k === b;
        zet(k, "aria-pressed", aan);
        k.tabIndex = aan ? 0 : -1;
        if (aan) balk.style.setProperty("--i", i);
      });
      const u = g.querySelector("[data-pk-uit]");
      if (u) u.textContent = "Weergave: " + b.dataset.naam + ".";
      return;
    }
    if (t === "v-bel") { b.dataset.n = "0"; bel(b); return; }
    if (t === "v-melding") {
      const knop = g.querySelector('[data-pk="v-bel"]');
      knop.dataset.n = String(Math.min(99, Number(knop.dataset.n || 0) + 1));
      bel(knop);
      speel(knop, X + "zwaai");
      return;
    }
    if (t === "v-opslaan") {
      const ring = b.closest("[data-pk-ring]");
      if (ring.dataset.stand === "bezig") return;
      const s = g.querySelector("[data-pk-stand]");
      ring.dataset.stand = "bezig";
      zet(b, "aria-busy", true);
      b.setAttribute("aria-label", "Concept opslaan, bezig");
      s.textContent = "Bezig met opslaan\\u2026";
      plan(ring, () => {
        ring.dataset.stand = "klaar";
        zet(b, "aria-busy", false);
        b.setAttribute("aria-label", "Concept opgeslagen");
        s.textContent = "Concept opgeslagen (demo: er is niets echt opgeslagen).";
      }, 1700);
      plan(ring, () => {
        ring.dataset.stand = "rust";
        b.setAttribute("aria-label", "Concept opslaan");
      }, 4600);
      return;
    }
    if (t === "v-ster") {
      const aan = b.getAttribute("aria-pressed") !== "true";
      zet(b, "aria-pressed", aan);
      const c = b.closest("[data-pk-sw]").querySelector("[data-pk-tekst]");
      if (c) c.textContent = b.dataset.naam + ": " + (aan ? "aan" : "uit");
      if (aan) speel(b, X + "burst"); else b.classList.remove(X + "burst");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const w = e.target.closest && e.target.closest("." + N + "w");
      if (w) w.setAttribute("data-weg", "");
      const g = e.target.closest && e.target.closest("[data-pk-groep]");
      const o = g && g.querySelector('[data-pk][aria-expanded="true"]');
      if (o) { o.click(); o.focus({ preventScroll: true }); }
      return;
    }
    const b = e.target.closest && e.target.closest('[data-pk="v-tb"]');
    if (!b || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
    const alle = Array.from(b.closest("[data-pk-bar]").querySelectorAll('[data-pk="v-tb"]'));
    const nu = alle.indexOf(b);
    const nieuw = e.key === "Home" ? 0 : e.key === "End" ? alle.length - 1 : (nu + (e.key === "ArrowRight" ? 1 : -1) + alle.length) % alle.length;
    e.preventDefault();
    alle.forEach((k, i) => { k.tabIndex = i === nieuw ? 0 : -1; });
    alle[nieuw].focus();
  });

  const klaar = (e) => {
    const w = e.target.closest && e.target.closest("." + N + "w[data-weg]");
    if (w && !w.contains(e.relatedTarget)) w.removeAttribute("data-weg");
  };
  document.addEventListener("pointerout", klaar);
  document.addEventListener("focusout", klaar);

  document.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "touch") return;
    const w = e.target.closest && e.target.closest("[data-pk-tik]");
    if (!w) return;
    stop(w);
    w.setAttribute("data-tik", "");
    plan(w, () => w.removeAttribute("data-tik"), 1400);
  });
})();`;

const euro = (centen) => {
  const abs = centen < 0n ? -centen : centen;
  const hele = (abs / 100n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `€ ${centen < 0n ? "-" : ""}${hele},${(abs % 100n).toString().padStart(2, "0")}`;
};

const lijstRij = (naam, omhoogUit, omlaagUit) =>
  `<li><span class="${N}naam">${naam}</span><span class="${N}acties">${kn({ label: `${naam} omhoog verplaatsen`, icoon: "omhoog", uit: omhoogUit, onder: true, zijde: "r" })}${kn({ label: `${naam} omlaag verplaatsen`, icoon: "omlaag", uit: omlaagUit, onder: true, zijde: "r" })}</span></li>`;

const tabelRij = (nummer, klant, bedrag) =>
  `<li><span class="${N}naam">${nummer} · ${klant}</span><span class="${N}bedrag">${euro(bedrag)}</span><span class="${N}acties">${kn({ label: `${nummer} bewerken`, icoon: "bewerken", g: "compact", onder: true, zijde: "r" })}${kn({ label: `${nummer} verwijderen`, icoon: "verwijderen", g: "compact", v: "gev", onder: true, zijde: "r" })}</span></li>`;

const bevestigId = () => nieuwId("bv");

export const sectie = {
  titel: "Pictogramknop",
  doel: "Knop met alleen een pictogram en een verplichte toegankelijke naam: sluiten, omhoog, omlaag, verwijderen, menu. De naam is aria-label en tooltip tegelijk, het pictogram is aria-hidden en het aanraakdoel is altijd 44 bij 44 px. Nog geen component in packages/ui; nu bouwen 20 bestanden hem los als kale button (eigen telling in de inventaris), onder meer apps/web/src/app/frame/Bovenbalk.tsx, apps/web/src/app/MenuAanpassen.tsx, apps/web/src/app/Frame.tsx en apps/mobiel/src/Meer.tsx. Daar wisselen de focusring, de rand en de hoverkleur per plek; MenuAanpassen.tsx gebruikt één eigen klassenreeks voor omhoog, omlaag, verbergen en tonen.",
  props: [
    ["label", "string (verplicht)", "Wordt aria-label en tooltip. Zonder label bouwt het component niet (typefout, geen runtimegok)."],
    ["icoon", "pictogram", "Het pictogram; het component zet het zelf op aria-hidden en focusable=false."],
    ["variant", "'tekst' | 'secundair' | 'gevaar'", "Uiterlijk. Standaard 'tekst'. 'gevaar' kleurt rood bij hover; het vervangt de bevestiging niet."],
    ["grootte", "'normaal' | 'compact'", "Standaard 'normaal' (44 px). 'compact' is 36 px, maar alleen bij pointer: fine; bij aanraking blijft het 44 px."],
    ["tooltip", "boolean", "Standaard aan: toont het label bij hover en toetsenbordfocus; Escape sluit hem (WCAG 1.4.13)."],
    ["sneltoets", "string", "Optioneel. Zet aria-keyshortcuts en toont de toets in de tooltip."],
    ["...knop-props", "ButtonHTMLAttributes", "Onder meer aria-expanded, aria-pressed, aria-controls, disabled, onClick. type is standaard 'button'."],
  ],
  staten: [
    staat(
      "Normaal",
      `<div class="${N}stapel"><div><p class="${N}kopje">Tekst (standaard)</p><div class="${N}rij">${kn({ label: "Venster sluiten", icoon: "sluiten" })}${kn({ label: "Regel omhoog", icoon: "omhoog" })}${kn({ label: "Regel omlaag", icoon: "omlaag" })}${kn({ label: "Menu openen", icoon: "menu" })}</div></div><div><p class="${N}kopje">Secundair</p><div class="${N}rij">${kn({ label: "Regel bewerken", icoon: "bewerken", v: "sec" })}${kn({ label: "Downloaden", icoon: "downloaden", v: "sec" })}${kn({ label: "Afdrukken", icoon: "afdrukken", v: "sec" })}</div></div><div><p class="${N}kopje">Gevaar</p><div class="${N}rij">${kn({ label: "Regel verwijderen", icoon: "verwijderen", v: "gev" })}${kn({ label: "Regel verwijderen", icoon: "verwijderen", v: "gev sec" })}</div></div></div>`,
      "Drie varianten op dezelfde maat. Elke knop heeft een label dat zijn doel noemt; de tooltip verschijnt bij hover en focus. Verwijderen is een knop als alle andere: de bevestiging komt uit de stroom, niet uit de kleur.",
    ),
    staat(
      "Hover met tooltip",
      `<div class="${N}rij ${N}ruim">${kn({ label: "Regel verwijderen", icoon: "verwijderen", v: "gev", hover: true, toon: true, zijde: "l" })}</div>`,
      "De tooltip is hier vastgezet om hem te tonen. In het echt verschijnt hij bij hover (alleen met `pointer: fine` en `hover: hover`) en bij toetsenbordfocus, niet bij een tik. Hij is aria-hidden: de naam komt uit `aria-label`, dus er wordt niets dubbel voorgelezen. Hij vervangt het `title`-attribuut, dat op aanraking en toetsenbord niet werkt.",
    ),
    staat(
      "Focus met zichtbare ring",
      `<div class="${N}stapel"><div class="${N}rij ${N}ruim">${kn({ label: "Venster sluiten", icoon: "sluiten", v: "sec", focus: true, toon: true, zijde: "l" })}</div><div><p class="${N}hint">Probeer het zelf met Tab:</p><div class="${N}rij">${kn({ label: "Regel omhoog", icoon: "omhoog", v: "sec", onder: true, zijde: "l" })}${kn({ label: "Regel omlaag", icoon: "omlaag", v: "sec", onder: true })}${kn({ label: "Regel verwijderen", icoon: "verwijderen", v: "sec gev", onder: true })}</div></div></div>`,
      "Eén focusring voor elke plek: 2 px in het accentblauw met 2 px afstand, alleen bij `:focus-visible`. Nu wisselt de ring per bestand (`ring-2 ring-primary`, een eigen outline of niets).",
    ),
    staat(
      "Uitgeschakeld",
      `<div class="${N}stapel"><ol class="${N}lijst">${lijstRij("Kantoorkosten", true, false)}${lijstRij("Reiskosten", false, false)}${lijstRij("Softwarelicenties", false, true)}</ol><p class="${N}hint">Omhoog is uitgeschakeld bij de eerste regel, omlaag bij de laatste. De reden staat zichtbaar in de tekst, want een uitgeschakelde knop krijgt geen focus en geen tooltip.</p></div>`,
      "Zoals in `MenuAanpassen.tsx` (`kanOmhoog`, `kanOmlaag`). Uitgeschakeld is grijs met de standaardmarkering van het ontwerp; de reden moet naast de knop in tekst staan.",
    ),
    (() => {
      const id = nieuwId("pn");
      return staat(
        "Ingedrukt en uitgeklapt",
        `<div class="${N}stapel" data-pk-groep><div class="${N}rij">${kn({ label: "Favoriet", icoon: "ster", v: "sec", attrs: `data-pk="wissel" aria-pressed="true"`, onder: true, zijde: "l" })}${kn({ label: "Vastgezet", icoon: "pin", v: "sec", attrs: `data-pk="wissel" aria-pressed="false"`, onder: true })}</div><div class="${N}menugroep">${kn({ label: "Acties voor factuur FAC-2026-0142", icoon: "meer", v: "sec", attrs: `data-pk="uitklap" aria-expanded="true" aria-controls="${id}"`, onder: true, zijde: "l" })}<ul class="${N}paneel" id="${id}" data-pk-paneel><li><button type="button" class="btn btn-text">Dupliceren</button></li><li><button type="button" class="btn btn-text">Als pdf downloaden</button></li><li><button type="button" class="btn btn-text">Afdrukken</button></li></ul></div></div>`,
        "Twee betekenissen, twee attributen: `aria-pressed` voor een aan-uitknop (favoriet), `aria-expanded` met `aria-controls` voor een knop die iets opent. De aan-stand heeft een blauw vlak én een gevuld pictogram, dus hij is niet alleen aan kleur te herkennen; het label blijft gelijk. Klik om te wisselen, Escape sluit het paneel.",
      );
    })(),
    staat(
      "Compact in een tabelrij",
      `<div class="${N}stapel"><div class="${N}maten"><div class="${N}maat">${kn({ label: "Voorbeeld normaal", icoon: "bewerken", v: "sec", tip: false })}<span>Normaal<br>44 px</span></div><div class="${N}maat">${kn({ label: "Voorbeeld compact", icoon: "bewerken", v: "sec", g: "compact", tip: false })}<span>Compact<br>36 px bij muis, 44 px bij aanraking</span></div></div><ul class="${N}rijen">${tabelRij("FAC-2026-0142", "Voorbeeld Bouw B.V.", 123456n)}${tabelRij("FAC-2026-0143", "Atelier De Linde", 48000n)}</ul></div>`,
      "Compact is alleen voor dichte tabellen met een muis. Het raakvlak blijft 44 px (een onzichtbare marge), en op een aanraakscherm is de knop gewoon 44 px (`pointer: coarse`).",
    ),
    staat(
      "Op de telefoon: bovenbalk",
      `<div class="${N}tel"><div class="${N}tel-kop">${kn({ label: "Menu openen", icoon: "menu", onder: true, zijde: "l" })}<span class="${N}tel-titel">Facturen</span>${kn({ label: "Zoeken", icoon: "zoeken", onder: true })}${kn({ label: "Meldingen, 2 ongelezen", icoon: "bel", onder: true, zijde: "r" })}</div><p class="${N}tel-body">Drie pictogramknoppen in een bovenbalk van 320 px: elk 44 bij 44 px, met de naam in aria-label. Er is geen tooltip nodig op aanraking.</p></div>`,
      "De balk past op 320 px. Tooltips klappen naar binnen (links of rechts uitgelijnd) zodat ze nooit buiten het scherm vallen.",
    ),
    (() => {
      const id = bevestigId();
      return staat(
        "Verwijderen vraagt bevestiging",
        `<div class="${N}stapel" data-pk-groep><ul class="${N}rijen"><li><span class="${N}naam" data-pk-item>Concept FAC-2026-0143</span>${kn({ label: "Concept FAC-2026-0143 verwijderen", icoon: "verwijderen", v: "gev", g: "compact", attrs: `data-pk="bevestig-open" aria-expanded="false" aria-controls="${id}"`, onder: true, zijde: "r" })}</li></ul><div class="${N}bevestig" id="${id}" role="group" aria-label="Bevestiging verwijderen" data-pk-bevestiging hidden><p>Concept FAC-2026-0143 verwijderen? Dit kan niet ongedaan worden gemaakt. Dit is een demo: er wordt niets echt verwijderd.</p><div class="${N}rij"><button type="button" class="btn btn-danger" data-pk="bevestig-ja">Concept verwijderen</button><button type="button" class="btn btn-secondary" data-pk="bevestig-nee">Annuleren</button></div></div><p class="${N}status" data-pk-status aria-live="polite"></p></div>`,
        "Een pictogramknop voor verwijderen of verzenden vraagt dezelfde bevestiging als een gewone knop (I7). De bevestiging noemt het object bij naam, de focus gaat naar Annuleren en Escape keert terug naar de opener.",
      );
    })(),
  ],
  verbeterpunten: [
    "Eén maat, één naam en één focusring: nu bouwen 20 bestanden de knop los, met wisselende klassen (`size-11`, `min-h-11 min-w-11`, eigen rand en ring) in web en mobiel, en de bevestiging van een pictogram dat verwijdert of verzendt is niet overal gelijk.",
    "Voorstel: `label` verplicht in het type, zodat een pictogramknop zonder toegankelijke naam niet kan worden gebouwd; de tooltip komt uit hetzelfde veld, dus aria-label en title kunnen niet uit elkaar lopen.",
    "Voorstel: compact (36 px) alleen bij een muis, met een raakvlak van 44 px, en een aria-pressed- of aria-expanded-stand die ook zonder kleur herkenbaar is (gevuld pictogram, andere vorm).",
  ],
};

const sw = (naam, icoon, aan, extra = "") => `<div class="${X}sw" data-pk-sw><button type="button" class="${N}k ${N}sec ${X}st" data-pk="v-ster" data-naam="${naam}" aria-label="${naam}" aria-pressed="${aan}">${ic(icoon)}<span class="${X}stip" aria-hidden="true">${[0, 60, 120, 180, 240, 300].map((r) => `<i style="--r:${r}deg"></i>`).join("")}</span></button><span class="${X}bijschrift" data-pk-tekst aria-hidden="true">${naam}: ${aan ? "aan" : "uit"}</span>${extra}</div>`;

export const varianten = [
  variant(
    "Rimpel en lichtspoor",
    `<div class="${X}rijv">${[
      ["Regel bewerken", "bewerken"],
      ["Downloaden", "downloaden"],
      ["Afdrukken", "afdrukken"],
    ]
      .map(([l, i]) => kn({ label: l, icoon: i, v: "sec", cls: `${X}rim`, attrs: "data-im-rimpel data-im-spot" }))
      .join("")}</div>`,
    "Bij een klik of tik trekt een rimpel uit het midden van het raakpunt en veert het pictogram licht in. Bij focus (en met een muis bij hover) volgt een zachte lichtvlek de aanwijzer. Alles gebeurt binnen de 44 px van de knop.",
  ),
  variant(
    "Menu wordt kruis",
    `<div class="${X}frame" data-pk-groep><div class="${X}balk">${kn({ label: "Menu openen", icoon: "menu", binnen: `<span class="${X}streep" aria-hidden="true"><i></i><i></i><i></i></span>`, cls: `${X}mb`, attrs: `data-pk="v-menu" aria-expanded="false" aria-controls="${X}paneel1"`, onder: true, zijde: "l", tip: false })}<span class="${X}titel">Facturen</span></div><nav class="${X}paneel" id="${X}paneel1" aria-label="Hoofdmenu"><ul style="list-style:none;margin:0;padding:0;display:grid;gap:2px"><li><button type="button" aria-current="page">Facturen</button></li><li><button type="button">Offertes</button></li><li><button type="button">Bankmutaties</button></li><li><button type="button">Btw-aangifte</button></li></ul></nav><div class="${X}inhoud"><p>3 conceptfacturen wachten op akkoord.</p><p>De laatste wijziging was vandaag om 09:14.</p></div></div>`,
    "De drie strepen draaien naar een kruis en het label wisselt van Menu openen naar Menu sluiten; `aria-expanded` volgt. Het paneel schuift over de inhoud en Escape sluit het weer. Past op 320 px: de balk is 44 px hoog.",
  ),
  variant(
    "Tooltip met sneltoets",
    `<div class="${X}cellen">${[
      ["Zoeken", "zoeken", "Ctrl K", "Control+K"],
      ["Concept opslaan", "opslaan", "Ctrl S", "Control+S"],
      ["Afdrukken", "afdrukken", "Ctrl P", "Control+P"],
    ]
      .map(([l, i, toets, sc]) => `<div class="${X}cel">${kn({ label: l, icoon: i, v: "sec", attrs: `aria-keyshortcuts="${sc}"`, wrapAttr: "data-pk-tik" })}<kbd class="${X}kbd">${toets.replace(" ", "&nbsp;")}</kbd></div>`)
      .join("")}<p class="${X}uitleg">Beweeg, tab of tik: de naam verschijnt boven de knop.</p></div>`,
    "De sneltoets staat zichtbaar onder de knop en in `aria-keyshortcuts`. De tooltip toont de naam bij hover en focus; op aanraking blijft hij na een tik 1,4 seconde staan, daarna verdwijnt hij vanzelf. Escape sluit hem.",
  ),
  variant(
    "Glijdende selectie",
    `<div class="${X}weerg" data-pk-groep><div class="${X}werk" role="toolbar" aria-label="Weergave" data-pk-bar style="--i:0"><span class="${X}selpil" aria-hidden="true"></span>${[
      ["Lijstweergave", "lijst", "lijst", true],
      ["Rasterweergave", "raster", "raster", false],
      ["Kaartweergave", "kaarten", "kaarten", false],
    ]
      .map(([l, i, naam, aan]) => kn({ label: l, icoon: i, cls: `${X}tb`, attrs: `data-pk="v-tb" data-naam="${naam}" aria-pressed="${aan}" tabindex="${aan ? 0 : -1}"`, onder: true, zijde: i === "kaarten" ? "r" : i === "lijst" ? "l" : "" }))
      .join("")}</div><p class="${X}uit" data-pk-uit aria-live="polite">Weergave: lijst.</p></div>`,
    "Eén blauwe selectie glijdt naar de gekozen knop. Klik of Enter kiest; de pijltjestoetsen, Home en End bewegen de focus door de werkbalk (één tabstop). `aria-pressed` zegt wat gekozen is, ook zonder het blauwe vlak.",
  ),
  variant(
    "Meldingenbel met teller",
    `<div class="${X}app" data-pk-groep><div class="${X}app-kop">${kn({ label: "Menu openen", icoon: "menu", onder: true, zijde: "l" })}<span class="${X}titel" style="padding:0 6px">Overzicht</span><span class="${N}w"><button type="button" class="${N}k ${N}sec ${X}belknop" data-pk="v-bel" data-n="3" aria-label="Meldingen, 3 ongelezen">${ic("bel")}<span class="${X}telling" data-pk-telling aria-hidden="true">3</span></button><span class="${N}tip" aria-hidden="true" style="left:auto;right:0;transform:none">Meldingen</span></span></div><div class="${X}app-body"><p class="${X}stand" data-pk-stand aria-live="polite">3 ongelezen meldingen.</p><button type="button" class="btn btn-secondary" data-pk="v-melding">Nieuwe melding (demo)</button></div></div>`,
    "Het aantal staat in de knop en in `aria-label` (Meldingen, 3 ongelezen), niet alleen in het bolletje. Een klik markeert alles als gelezen; een nieuwe melding laat de bel eenmaal wuiven en het bolletje terugspringen.",
  ),
  variant(
    "Voortgangsring",
    `<div class="${X}ringrij" data-pk-groep><span class="${X}ring" data-pk-ring data-stand="rust"><button type="button" class="${N}k ${N}sec ${X}rk" data-pk="v-opslaan" aria-label="Concept opslaan"><span class="${X}wolk" style="display:grid">${ic("opslaan")}</span>${ic("vinkje", X + "vink")}</button></span><p class="${X}stand" data-pk-stand aria-live="polite">Concept niet opgeslagen.</p></div>`,
    "Tijdens het opslaan vult een ring rond de knop zich; de knop meldt `aria-busy` en een tweede klik doet niets. Aan het eind verschijnt een vinkje en de tekst ernaast zegt het ook. Dit is een demo: er wordt niets opgeslagen.",
  ),
  variant(
    "Veer met stippen",
    `<div class="${X}rijv">${sw("Favoriet", "ster", true)}${sw("Vastgezet", "pin", false)}</div>`,
    "Het pictogram vult zich bij aan en veert eenmaal terug, met zes stippen die kort uitwaaieren. Bij uit is het pictogram weer leeg. De stand staat ook in tekst eronder en in `aria-pressed`.",
  ),
  variant(
    "Bevestigingspil",
    `<div class="${X}groep" data-pk-groep><div class="${X}pilrij"><span class="${X}item" data-pk-item>Concept FAC-2026-0143</span>${kn({ label: "Concept FAC-2026-0143 verwijderen", icoon: "verwijderen", v: "gev", attrs: `data-pk="bevestig-open" aria-expanded="false" aria-controls="${X}pil1"`, onder: true, zijde: "r" })}<div class="${X}bevpil" id="${X}pil1" role="group" aria-label="Bevestiging verwijderen" data-pk-bevestiging hidden><span>Verwijderen?</span><button type="button" data-pk="bevestig-ja">Verwijderen</button><button type="button" data-pk="bevestig-nee">Annuleren</button></div></div><p class="${N}status" data-pk-status aria-live="polite"></p></div>`,
    "De bevestiging klapt als een pil uit de knop open, met de keuzes Verwijderen en Annuleren (elk 44 px hoog). Op een smal scherm loopt de pil door naar een tweede regel. Het is een demo: er wordt niets echt verwijderd.",
  ),
];
