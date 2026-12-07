// Kandidaat-component QR-code met alternatieve tekst. Ontwerp, geen implementatie in packages/ui (CLAUDE.md §2.1).
// De codes in deze catalogus worden bij het bouwen van de catalogus gemaakt met qrcode-generator (dezelfde bibliotheek
// als packages/ui/src/componenten/QrCode.tsx) en bevatten uitsluitend een voorbeeldtekst, nooit een echte
// koppelcode of TOTP-sleutel.
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { variant, staat } from "../runtime.mjs";

const N = "nw-qr-code-";
const X = "im-x-qr-code-";

const require = createRequire(import.meta.url);
const zoekPaden = [
  fileURLToPath(new URL("../../../../packages/ui/", import.meta.url)),
  fileURLToPath(new URL("../../../../", import.meta.url)),
];
let qrcodePad;
try {
  qrcodePad = require.resolve("qrcode-generator", { paths: zoekPaden });
} catch {
  throw new Error("Het pakket qrcode-generator is niet gevonden (gezocht in packages/ui en in de hoofdmap). Draai eerst `npm install` in de hoofdmap van de repository.");
}
const qrcode = require(qrcodePad);

const RAND = 4; // stille zone van vier modules (QR-norm)
const VOORBEELD = "VOORBEELD: geen echte koppelcode";

/** Donkere modules, of null als de tekst niet past (zelfde gedrag als maakQrModules in de app). */
const maakModules = (tekst) => {
  try {
    const qr = qrcode(0, "M");
    qr.addData(tekst);
    qr.make();
    const n = qr.getModuleCount();
    return Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, k) => qr.isDark(r, k)));
  } catch {
    return null;
  }
};
const pad = (m) => {
  const d = [];
  m.forEach((rij, y) => {
    let x = 0;
    while (x < rij.length) {
      if (!rij[x]) { x += 1; continue; }
      const b = x;
      while (x < rij.length && rij[x]) x += 1;
      d.push(`M${b} ${y}h${x - b}v1h-${x - b}z`);
    }
  });
  return d.join("");
};
const MODULES = maakModules(VOORBEELD);
if (!MODULES) throw new Error("qr-code: voorbeeldtekst past niet in een QR-code");
const NM = MODULES.length;
const PAD = pad(MODULES);
const GROOTTE = NM + 2 * RAND;
const RANDPCT = ((RAND / GROOTTE) * 100).toFixed(3);
// Bewijs voor de toestand "te lange waarde": 2332 tekens past niet bij foutcorrectie M.
const TELANG = maakModules("x".repeat(2332));
if (TELANG !== null) throw new Error("qr-code: te lange waarde had moeten falen");

/** QR als SVG: altijd zwart op wit, met stille zone, role=img en alternatieve tekst. */
const qr = (alt, cls = "", stijl = "") =>
  `<svg class="${N}svg ${cls}" role="img" aria-label="${alt}" viewBox="${-RAND} ${-RAND} ${GROOTTE} ${GROOTTE}" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg"${stijl ? ` style="${stijl}"` : ""}><rect x="${-RAND}" y="${-RAND}" width="${GROOTTE}" height="${GROOTTE}" fill="#ffffff"/><path d="${PAD}" fill="#000000"/></svg>`;

const ALT = "QR-code om de telefoon te koppelen";
const TEKENS = ["VOOR", "BEELD", "0000"];
const codeTekst = TEKENS.join("-");
const code = (cls = "") => `<code class="${N}code ${cls}" translate="no" data-qr-tekst>${TEKENS.map((t) => `<span>${t}</span>`).join("<i aria-hidden=\"true\">-</i>")}</code>`;
const kopie = (cls = "") => `<button type="button" class="${N}knop ${cls}" data-nw-qr-kopie><span data-qr-kopie-tekst>Kopieer code</span></button>`;
const st = (toon, tekst, extra = "") => `<span class="${N}st ${N}st-${toon}"${extra}><i class="${N}punt" aria-hidden="true"></i>${tekst}</span>`;
const ico = (p) => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${p}</svg>`;
const I = {
  tel: ico('<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>'),
  vink: ico('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  klok: ico('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  let: ico('<path d="M12 8v5M12 16.5v.01"/><path d="M10.3 3.9L2.6 17.3A2 2 0 004.3 20.3h15.4a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z"/>'),
  ogen: ico('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
};

export const css = `
[class*="${N}"][hidden], [class*="${X}"][hidden] { display: none !important; }
.states > .state:has(.${N}breed), .im-grid > .im-state:has(.${N}breed) { grid-column: 1 / -1; }
.${N}kaart { --qr: 208px; display: flex; flex-direction: column; align-items: center; gap: 10px; width: 100%; max-width: 100%; min-width: 0; text-align: center; }
.${N}vak { position: relative; width: min(100%, var(--qr)); min-width: 0; }
.${N}svg { display: block; width: min(100%, var(--qr, 208px)); height: auto; aspect-ratio: 1; box-sizing: border-box; border: 1px solid var(--outline-variant); border-radius: 6px; background: #fff; }
.${N}vak > .${N}svg { width: 100%; }
.${N}bij { margin: 0; max-width: 100%; font-size: .88rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.${N}bij strong { color: var(--on-surface); }
.${N}uitleg { margin: 0; font-size: .82rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.${N}st { display: inline-flex; align-items: center; gap: 6px; max-width: 100%; padding: 3px 10px; border: 1px solid var(--outline-variant); border-radius: 999px; font-size: .78rem; font-weight: 600; line-height: 1.3; font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }
.${N}punt { flex: none; width: 8px; height: 8px; border-radius: 50%; background: currentColor; }
.${N}st-ok { color: var(--succes-tekst); background: var(--succes-vlak); border-color: var(--succes-rand); }
.${N}st-info { color: var(--info-tekst); background: var(--info-vlak); border-color: var(--info-rand); }
.${N}st-aandacht { color: var(--aandacht-tekst); background: var(--aandacht-vlak); border-color: var(--aandacht-rand); }
.${N}st-aandacht .${N}punt { border-radius: 2px; transform: rotate(45deg); }
.${N}code { display: inline-flex; flex-wrap: wrap; justify-content: center; align-items: baseline; gap: 2px 4px; max-width: 100%; padding: 8px 12px; border: 1px solid var(--outline-variant); border-radius: 6px; background: var(--surface-low); color: var(--on-surface); font-family: var(--mono); font-size: 1.05rem; font-weight: 600; letter-spacing: .08em; line-height: 1.3; user-select: all; }
.${N}code span { white-space: nowrap; }
.${N}code i { font-style: normal; color: var(--on-surface-variant); }
.${N}knop { position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-height: 44px; min-width: 44px; max-width: 100%; padding: 0 16px; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-size: .9rem; font-weight: 600; cursor: pointer; transition: background-color .18s, border-color .18s; }
.${N}knop:hover { background: var(--surface-low); border-color: var(--primary); }
.${N}knop:focus-visible, .${N}link:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${N}knop-v { background: var(--primary); border-color: var(--primary); color: #fff; }
.${N}knop-v:hover { background: var(--primary-container); border-color: var(--primary-container); }
.${N}link { min-height: 44px; padding: 0 10px; border: 0; border-radius: 6px; background: transparent; color: var(--primary); font: inherit; font-size: .9rem; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
.${N}live { margin: 0; min-height: 1.1em; font-size: .78rem; color: var(--on-surface-variant); }
.${N}vervang { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; width: min(100%, var(--qr)); aspect-ratio: 1; box-sizing: border-box; padding: 14px; border: 2px dashed var(--aandacht-rand); border-radius: 6px; background: var(--aandacht-vlak); color: var(--aandacht-tekst); font-size: .86rem; line-height: 1.35; text-align: center; }
.${N}vervang svg { flex: none; width: 24px; height: 24px; }
.${N}vervang p { margin: 0; max-width: 100%; overflow-wrap: anywhere; }
.${N}vervang b { color: var(--on-surface); }
.${N}waarde { display: block; width: 100%; margin: 0; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; line-clamp: 2; overflow: hidden; color: var(--on-surface-variant); font-family: var(--mono); font-size: .72rem; line-height: 1.3; overflow-wrap: anywhere; }
.${N}donker { --qr: 208px; display: flex; flex-direction: column; align-items: center; gap: 10px; width: 100%; max-width: 100%; box-sizing: border-box; padding: 16px; border-radius: 10px; background: #0f1a2e; color: #e3ebf8; --on-surface: #f2f6fd; --on-surface-variant: #b6c3da; --outline-variant: #3b4a66; --surface-low: #17243d; text-align: center; }
.${N}donker .${N}svg { border-color: #fff; }
.${N}donker .${N}knop { background: #17243d; border-color: #5a6c8f; color: #cfe0ff; }
.${N}donker .${N}knop:hover { background: #1f2f4e; border-color: #8aa8f0; }
.${N}donker .${N}st-info { background: #12285a; border-color: #2f4f9d; color: #bcd0ff; }
.${N}donker .${N}code { background: #17243d; border-color: #3b4a66; color: #f2f6fd; }
.${N}zwak { opacity: .16; filter: grayscale(1); }
.${N}over { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; padding: 10px; text-align: center; font-size: .9rem; font-weight: 700; color: var(--aandacht-tekst); }
.${N}over .${N}st { background: var(--surface-lowest); }
.${N}breed { container-type: inline-size; width: 100%; }
.${N}rooster { display: grid; gap: 16px; align-items: start; justify-items: center; padding: 16px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
.${N}rooster > div { min-width: 0; width: 100%; }
.${N}rooster .${N}kaart { padding: 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-low); }
.${N}rooster h4 { margin: 0 0 6px; font-size: .98rem; color: var(--on-surface); text-align: left; }
.${N}stappen { margin: 0; padding: 0; list-style: none; display: grid; gap: 8px; text-align: left; }
.${N}stappen li { display: flex; gap: 10px; align-items: flex-start; min-width: 0; font-size: .88rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.${N}stappen b { flex: none; display: inline-grid; place-items: center; width: 24px; height: 24px; border-radius: 50%; background: var(--surface-container); color: var(--primary); font-size: .78rem; }
@container (min-width: 520px) { .${N}rooster { grid-template-columns: minmax(0, 260px) minmax(0, 1fr); justify-items: stretch; } }
.${N}tel { width: min(100%, 320px); margin: 0 auto; padding: 10px; border: 6px solid #2a3550; border-radius: 26px; background: var(--surface); box-sizing: border-box; }
.${N}tel .${N}rooster { padding: 12px; }
@media (prefers-reduced-motion: reduce) { .${N}knop { transition: none; } }

/* ---- Varianten ---- */
.${X}vol { width: 100%; min-width: 0; display: flex; justify-content: center; }
/* 1 lichtrand: een zachte lichtstreep loopt drie keer om de lijst heen, de code zelf blijft onaangeroerd */
@property --${X}hoek { syntax: "<angle>"; inherits: false; initial-value: 0deg; }
.${X}rand { position: relative; padding: 10px; border-radius: 14px; background: var(--surface-low); }
.${X}rand::before { content: ""; position: absolute; inset: 0; padding: 3px; border-radius: 14px; background: conic-gradient(from var(--${X}hoek), rgba(49,107,243,0) 0 55%, rgba(49,107,243,.75) 80%, rgba(0,81,213,0) 100%); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0); animation: ${X}rond 3.2s linear 3 both; pointer-events: none; }
@keyframes ${X}rond { to { --${X}hoek: 360deg; } }
/* 2 zoeker: hoekmarkeringen die aanspannen */
.${X}zoek { position: relative; padding: 18px; }
.${X}hoek { position: absolute; width: 26px; height: 26px; border: 0 solid var(--secondary); transition: transform .45s cubic-bezier(.2,.8,.2,1), opacity .3s; opacity: .45; pointer-events: none; }
.${X}h1 { top: 0; left: 0; border-width: 3px 0 0 3px; border-top-left-radius: 8px; transform: translate(-6px, -6px); }
.${X}h2 { top: 0; right: 0; border-width: 3px 3px 0 0; border-top-right-radius: 8px; transform: translate(6px, -6px); }
.${X}h3 { bottom: 0; left: 0; border-width: 0 0 3px 3px; border-bottom-left-radius: 8px; transform: translate(-6px, 6px); }
.${X}h4 { bottom: 0; right: 0; border-width: 0 3px 3px 0; border-bottom-right-radius: 8px; transform: translate(6px, 6px); }
.${X}zoek:has(.im-aan) .${X}hoek { transform: none; opacity: 1; }
.${X}zoek:has(.im-aan) .${N}svg { box-shadow: 0 0 0 3px rgba(49,107,243,.18); }
.${X}wissel { min-height: 44px; padding: 0 14px; border: 1px solid var(--outline); border-radius: 999px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-size: .88rem; font-weight: 600; cursor: pointer; }
.${X}wissel[aria-pressed="true"], .${X}wissel[aria-checked="true"] { background: var(--surface-container); border-color: #6f93ec; }
.${X}wissel:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
/* 3 aftellen */
.${X}balk { width: min(100%, var(--qr)); height: 6px; border-radius: 3px; background: var(--surface-high); overflow: hidden; }
.${X}vul { display: block; width: 100%; height: 100%; border-radius: 3px; background: linear-gradient(90deg, #316bf3, #0051d5); transform-origin: left center; transition: transform 1s linear; }
.${X}af .${X}vul { background: var(--aandacht-tekst); }
.${X}af .${N}svg { opacity: .16; filter: grayscale(1); }
.${X}tijd { margin: 0; font-size: .84rem; color: var(--on-surface-variant); font-variant-numeric: tabular-nums; }
/* 4 vergroten */
.${X}zoom { display: flex; flex-direction: column; align-items: center; gap: 12px; width: 100%; padding: 4px 0; }
.${X}zknop { transition: padding .5s cubic-bezier(.2,.8,.2,1); display: flex; flex-direction: column; align-items: center; gap: 10px; max-width: 100%; padding: 6px; border: 0; border-radius: 12px; background: transparent; color: inherit; font: inherit; cursor: zoom-in; }
.${X}zknop:focus-visible { outline: 3px solid var(--secondary); outline-offset: 3px; }
.${X}zkader { display: block; width: min(100%, var(--qr)); transition: transform .5s cubic-bezier(.2,.8,.2,1); transform-origin: center top; }
.${X}zkader .${N}svg { width: 100%; }
.${X}zoom[data-groot="true"] .${X}zkader { transform: scale(1.16); box-shadow: 0 10px 28px rgba(0,40,142,.14); border-radius: 8px; }
.${X}zoom[data-groot="true"] .${X}zknop { cursor: zoom-out; padding-inline: 20px; }
.${X}zoom[data-groot="true"] .${X}ztip { margin-top: 36px; }
.${X}ztip { transition: margin .5s cubic-bezier(.2,.8,.2,1); font-size: .84rem; font-weight: 600; color: var(--primary); }
/* 5 koppelverloop */
.${X}flow { position: relative; }
.${X}flow .${N}svg { transition: opacity .4s, transform .5s cubic-bezier(.2,.8,.2,1); }
.${X}flow[data-stap="1"] .${N}svg { opacity: .2; transform: scale(.96); }
.${X}flow[data-stap="2"] .${N}svg { opacity: .1; transform: scale(.92); }
.${X}fover { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; padding: 10px; text-align: center; font-size: .88rem; font-weight: 600; color: var(--info-tekst); opacity: 0; transform: scale(.94); transition: opacity .4s, transform .5s cubic-bezier(.2,.8,.2,1); pointer-events: none; }
.${X}fover svg { width: 36px; height: 36px; padding: 8px; border-radius: 50%; background: var(--info-vlak); border: 1px solid var(--info-rand); box-sizing: border-box; }
.${X}flow[data-stap="1"] .${X}fover, .${X}flow[data-stap="2"] .${X}fover { opacity: 1; transform: none; }
.${X}flow[data-stap="2"] .${X}fover { color: var(--succes-tekst); }
.${X}flow[data-stap="2"] .${X}fover svg { background: var(--succes-vlak); border-color: var(--succes-rand); }
.${X}fover > span { max-width: 100%; overflow-wrap: anywhere; }
.${X}fase { display: flex; justify-content: center; gap: 6px; margin: 0; padding: 0; list-style: none; }
.${X}fase li { flex: none; display: inline-flex; align-items: center; gap: 6px; padding: 3px 10px; border: 1px solid var(--outline-variant); border-radius: 999px; font-size: .76rem; color: var(--on-surface-variant); transition: background-color .3s, border-color .3s, color .3s; }
.${X}fase li[aria-current="step"] { background: var(--surface-container); border-color: #6f93ec; color: var(--primary); font-weight: 700; }
.${X}fase li[data-klaar="true"] { color: var(--succes-tekst); border-color: var(--succes-rand); }
@media (max-width: 380px) { .${X}fase li span { display: none; } .${X}fase li[aria-current="step"] span { display: inline; } }
/* 6 handmatige code onthullen */
.${X}hand { display: flex; flex-direction: column; align-items: center; gap: 6px; width: 100%; }
.${X}paneel { display: flex; flex-direction: column; align-items: center; gap: 10px; width: 100%; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-low); }
.${X}paneel p { margin: 0; font-size: .86rem; color: var(--on-surface-variant); }
.${X}paneel .${N}code span { display: inline-block; }
.${X}hand[data-open="true"] .${X}paneel .${N}code span { animation: ${X}in .5s cubic-bezier(.2,.8,.2,1) both; }
.${X}hand[data-open="true"] .${X}paneel .${N}code span:nth-of-type(2) { animation-delay: .12s; }
.${X}hand[data-open="true"] .${X}paneel .${N}code span:nth-of-type(3) { animation-delay: .24s; }
@keyframes ${X}in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
/* 7 stille zone zichtbaar maken */
.${X}stil { display: flex; flex-direction: column; align-items: center; gap: 10px; width: 100%; }
.${X}gids { position: absolute; inset: 0; border-radius: 6px; pointer-events: none; opacity: 0; transition: opacity .35s; background: rgba(49,107,243,.2); clip-path: polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${RANDPCT}% ${RANDPCT}%, ${RANDPCT}% ${(100 - RANDPCT).toFixed(3)}%, ${(100 - RANDPCT).toFixed(3)}% ${(100 - RANDPCT).toFixed(3)}%, ${(100 - RANDPCT).toFixed(3)}% ${RANDPCT}%, ${RANDPCT}% ${RANDPCT}%); }
.${X}kader { position: absolute; inset: ${RANDPCT}%; border: 1px dashed var(--secondary); pointer-events: none; opacity: 0; transition: opacity .35s .1s; }
.${X}stil:has([aria-checked="true"]) .${X}gids, .${X}stil:has([aria-checked="true"]) .${X}kader { opacity: 1; }
.${X}stiltekst { margin: 0; font-size: .84rem; color: var(--on-surface-variant); }
/* 8 koppelkaart met glans */
.${X}kk { --mx: 30%; --my: 18%; position: relative; isolation: isolate; width: min(100%, 288px); padding: 16px 16px 14px; border: 1px solid #b4c8f6; border-radius: 16px; background: linear-gradient(160deg, #e9f0ff, #f6f8ff 60%, #eef0ff); text-align: center; box-sizing: border-box; }
.${X}kk::before { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit; pointer-events: none; opacity: 0; transition: opacity .3s; background: radial-gradient(circle 160px at var(--mx) var(--my), rgba(255,255,255,.95), rgba(255,255,255,0) 70%); }
.${X}kk:hover::before, .${X}kk:focus-within::before, .${X}kk:active::before { opacity: 1; }
.${X}kk h4 { margin: 0 0 10px; font-size: .86rem; letter-spacing: .06em; text-transform: uppercase; color: var(--primary); }
.${X}kk .${N}svg { width: min(100%, 208px); margin-inline: auto; border-color: #fff; box-shadow: 0 1px 0 rgba(0,40,142,.08); }
.${X}perf { position: relative; margin: 14px -16px 10px; border-top: 2px dashed #b4c8f6; }
.${X}perf::before, .${X}perf::after { content: ""; position: absolute; top: -9px; width: 16px; height: 16px; border-radius: 50%; background: var(--surface-lowest); border: 1px solid #b4c8f6; }
.${X}perf::before { left: -9px; clip-path: inset(0 0 0 50%); }
.${X}perf::after { right: -9px; clip-path: inset(0 50% 0 0); }
.${X}kk .${N}code { font-size: .95rem; }
@media (prefers-reduced-motion: reduce) { .${X}rand::before { animation: none; --${X}hoek: 200deg; } .${X}hoek, .${X}zkader, .${X}zknop, .${X}ztip, .${X}kk::before, .${X}fover, .${X}flow .${N}svg, .${X}vul, .${X}gids, .${X}kader { transition: none; } .${X}hand[data-open="true"] .${X}paneel .${N}code span { animation: none; } }
`;

export const js = `(() => {
  const N = "${N}", X = "${X}";
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Kopieerknop: leest de code uit de tekst naast de knop; er verlaat niets het apparaat.
  document.addEventListener("click", async (e) => {
    const k = e.target.closest && e.target.closest("[data-nw-qr-kopie]");
    if (!k) return;
    const wrap = k.closest("[data-qr-kopieerplek]") || k.parentElement;
    const c = wrap.querySelector("[data-qr-tekst]");
    const live = wrap.querySelector("[data-qr-live]");
    const t = k.querySelector("[data-qr-kopie-tekst]");
    let ok = false;
    try { await navigator.clipboard.writeText(c.textContent.trim()); ok = true; } catch { /* ongeldig in dit voorbeeld */ }
    const msg = ok ? "Gekopieerd" : "Kopiëren lukt hier niet; selecteer de code zelf";
    if (t) t.textContent = ok ? "Gekopieerd" : "Selecteer de code";
    if (live) live.textContent = msg;
    clearTimeout(k._t);
    k._t = setTimeout(() => { if (t) t.textContent = "Kopieer code"; if (live) live.textContent = ""; }, 2200);
  });
  // Variant 2: zoeker (data-im-wissel regelt aria-pressed en .im-aan); niets extra nodig.
  // Variant 3: aftellen. Eén interval; telt alleen terwijl de variant in beeld is.
  const tijd = (s) => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  const zet = (el, rest) => {
    const duur = Number(el.dataset.duur);
    el._rest = rest;
    const vul = el.querySelector("." + X + "vul"), t = el.querySelector("[data-qr-rest]");
    if (vul) vul.style.transform = "scaleX(" + (rest / duur).toFixed(4) + ")";
    if (t) t.textContent = rest > 0 ? "Geldig nog " + tijd(rest) : "Verlopen";
    const af = rest <= 0;
    el.classList.toggle(X + "af", af);
    const over = el.querySelector("[data-qr-over]"); if (over) over.hidden = !af;
    const nieuw = el.querySelector("[data-qr-nieuw]"); if (nieuw) nieuw.hidden = !af;
    const m = el.querySelector("[data-qr-melding]"); if (m) m.textContent = af ? "De koppelcode is verlopen. Maak een nieuwe code." : "";
  };
  // Elementen eenmalig bewaard; het interval loopt alleen als minstens één teller in beeld is en nog telt.
  const tellers = Array.from(document.querySelectorAll("[data-qr-aftel]"));
  let klok = 0;
  const tik = () => {
    let door = false;
    tellers.forEach((el) => { if (el._zicht && el._rest > 0) { zet(el, el._rest - 1); if (el._rest > 0) door = true; } });
    if (!door || document.hidden) stop();
  };
  const stop = () => { clearInterval(klok); klok = 0; };
  const start = () => { if (!klok && tellers.some((el) => el._zicht && el._rest > 0)) klok = setInterval(tik, 1000); };
  tellers.forEach((el) => zet(el, Number(el.dataset.duur)));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((lijst) => {
      lijst.forEach((l) => { l.target._zicht = l.isIntersecting; });
      if (tellers.some((el) => el._zicht)) start(); else stop();
    }, { threshold: 0.3 });
    tellers.forEach((el) => io.observe(el));
  }
  document.addEventListener("im-herspeel", (e) => { if (e.target.querySelectorAll) e.target.querySelectorAll("[data-qr-aftel]").forEach((el) => zet(el, Number(el.dataset.duur))); start(); });
  document.addEventListener("click", (e) => {
    const n = e.target.closest && e.target.closest("[data-qr-nieuw]");
    if (n) { const el = n.closest("[data-qr-aftel]"); zet(el, Number(el.dataset.duur)); start(); }
    // Variant 4: vergroten en verkleinen.
    const z = e.target.closest && e.target.closest("[data-qr-zoom]");
    if (z) {
      const w = z.closest("[data-qr-zoomwrap]"), groot = w.dataset.groot !== "true";
      w.dataset.groot = String(groot); z.setAttribute("aria-expanded", String(groot));
      w.querySelector("[data-qr-ztip]").textContent = groot ? "Verklein de code" : "Vergroot de code";
      w.querySelector("[data-qr-zlive]").textContent = groot ? "Code vergroot. Houd de telefoon stil tot de code is herkend." : "Code weer op normale grootte.";
    }
    // Variant 5: koppelverloop (demo; er wordt niets gekoppeld).
    const f = e.target.closest && e.target.closest("[data-qr-volgende]");
    if (f) {
      const w = f.closest("[data-qr-flow]"), nu = (Number(w.dataset.stap) + 1) % 3;
      w.dataset.stap = String(nu);
      const tekst = [
        ["info", "Wacht op scan", "Simuleer scan met de telefoon", "Scan de code met de mobiele app."],
        ["info", "Gescand", "Simuleer bevestiging op de telefoon", "De telefoon heeft de code gescand. Bevestig de koppeling op de telefoon."],
        ["ok", "Gekoppeld", "Opnieuw beginnen", "Telefoon gekoppeld. De mobiele app boekt niets; de koppeling is in te trekken."],
      ][nu];
      const stat = w.querySelector("[data-qr-status]");
      stat.className = N + "st " + N + "st-" + tekst[0];
      stat.lastChild.textContent = tekst[1];
      f.textContent = tekst[2];
      w.querySelector("[data-qr-uitleg]").textContent = tekst[3];
      w.querySelector("[data-qr-fover-tekst]").textContent = nu === 1 ? "Wacht op bevestiging" : nu === 2 ? "Gekoppeld" : "";
      w.querySelectorAll("[data-qr-fase]").forEach((li, i) => {
        li.toggleAttribute("aria-current", false); li.removeAttribute("aria-current"); li.dataset.klaar = String(i < nu);
        if (i === nu) li.setAttribute("aria-current", "step");
      });
    }
    // Variant 6: handmatige code onthullen.
    const o = e.target.closest && e.target.closest("[data-qr-onthul]");
    if (o) {
      const w = o.closest("[data-qr-hand]"), open = o.getAttribute("aria-expanded") !== "true";
      o.setAttribute("aria-expanded", String(open)); w.dataset.open = String(open);
      w.querySelector("[data-qr-paneel]").hidden = !open;
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const w = e.target.closest && e.target.closest("[data-qr-zoomwrap][data-groot='true']");
    if (w) w.querySelector("[data-qr-zoom]").click();
  });
})();`;

export const sectie = {
  titel: "QR-code met alternatieve tekst",
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/QrCode.tsx",
  exports: ["QrCode", "maakQrModules", "qrPad"],
  doel: "Een QR-code om een telefoon of ander apparaat te koppelen of een authenticator-app in te schrijven: altijd zwart op wit met een witte stille zone van vier modules, ook in het donkere thema, en een beschrijvende naam voor schermlezers. Gebouwd in packages/ui (sleutelscherm, ONTWERP-REGIE-1, 30-11-2026) als `QrCode`: een SVG uit een tekst met `qrcode-generator` (MIT, zonder afhankelijkheden, al in de workspace); de code wordt in de browser gemaakt, de tekst verlaat het apparaat niet. De beschrijving (`label`) noemt het doel, nooit de waarde. Past de tekst niet in een QR-code (meer dan 2.331 bytes bij foutcorrectie M), dan staat er een melding in plaats van niets. De overige toestanden hieronder (bijschrift, handmatige code, verlopen) zijn deels het vervolgontwerp en nu gesplitst: de code als tekst om over te typen is `Vergelijkcode`, het aftellen is `Aftelling`, het bijschrift en de knop *Nieuwe code maken* zet de aanroeper eronder. `apps/web/src/paginas/medewerkerportaal/QrCode.tsx` heeft nog een eigen kopie met `alt` en `className`; overstappen op dit onderdeel is een vervolgstap. De voorbeeldcodes bevatten alleen een voorbeeldtekst, nooit een echte koppelcode of TOTP-sleutel.",
  props: [
    ["waarde", "string", "De tekst of URL in de code. Past die niet in een QR-code, dan toont het onderdeel een melding (`role=alert`) in plaats van niets."],
    ["label", "string", "Verplicht. Beschrijft het doel (\"QR-code om het andere apparaat te koppelen\"), niet de zwarte en witte vakjes; geef de waarde zelf nooit in het label. Wordt de `aria-label` van de SVG (`role=img`)."],
    ["grootte", "number (176)", "Zijde in px. Het vierkant krimpt mee met de beschikbare breedte (`width: min(100%, grootte)`); onder ongeveer 160 px wordt scannen moeilijk."],
    ["className", "string", "Extra klassen op de SVG, bijvoorbeeld afstand."],
    ["maakQrModules(tekst)", "boolean[][] | null", "De donkere modules, of `null` als de tekst niet past."],
    ["qrPad(modules)", "string", "Eén SVG-pad: per rij een rechthoek voor elke aaneengesloten reeks donkere modules."],
    ["Kleur", "vast", "De code is altijd #000 op #fff, ook in het donkere thema: scanners hebben dat contrast nodig. De omgeving mag donker worden, het vierkant met stille zone niet."],
  ],
  staten: [
    staat(
      "Code met bijschrift",
      `<div class="${N}kaart">${qr(ALT)}<p class="${N}bij"><strong>Scan met de mobiele app</strong></p>${st("info", "Geldig nog 1:32")}</div>`,
      "Standaard: vierkant van 208 px op wit met 1px-rand, stille zone van vier modules binnen het vierkant, `role=img` met een alt die het doel noemt. De rest van de pagina blijft ook zonder scannen bruikbaar (zie de volgende toestand)."
    ),
    staat(
      "Met bijschrift en handmatige code",
      `<div class="${N}kaart" data-qr-kopieerplek>${qr(ALT)}<p class="${N}bij">Scan de code met de mobiele app.</p><p class="${N}uitleg">Lukt scannen niet? Typ deze code over:</p>${code()}${kopie()}<p class="${N}live" role="status" data-qr-live></p></div>`,
      "De code staat ook als tekst, zodat een schermlezer of een telefoon zonder camera de koppeling kan afmaken. De kopieerknop kopieert alleen de tekst en meldt het resultaat in een `role=status`. Onderscheid met `Kopieerknop`: dat component kopieert elke waarde; hier hoort de knop bij de code."
    ),
    staat(
      "Te lange waarde (melding)",
      `<div class="${N}kaart"><div class="${N}vervang" role="status">${I.let}<p><b>Deze waarde past niet in een QR-code.</b></p><p>De waarde is 2.332 bytes lang; hoogstens 2.331 bytes passen. Kopieer de waarde als tekst.</p><code class="${N}waarde" translate="no">voorbeeldtekst voorbeeldtekst voorbeeldtekst voorbeeldtekst voorbeeldtekst voorbeeldtekst …</code></div></div>`,
      "Het kleine voorbeeld toont wat nu ontbreekt: de huidige `QrCode` rendert dan niets. Het component toont in dezelfde maat een melding met wat er aan de hand is en geeft de waarde als tekst, zodat de gebruiker niet vastloopt. Ontwerpkeuze: de grens volgt uit de bibliotheek (foutcorrectie M), de tekst noemt geen vaste fiscale waarde."
    ),
    staat(
      "Donker thema",
      `<div class="${N}donker" data-qr-kopieerplek>${qr(ALT)}<p class="${N}bij"><strong>Scan met de mobiele app</strong></p>${st("info", "Geldig nog 1:32")}${kopie()}</div>`,
      "De omgeving wordt donker; het vierkant blijft zwart op wit met zijn eigen witte stille zone en een witte rand, anders valt het contrast weg en lukt scannen niet. Alleen bijschrift, statuslabel en knop volgen het thema."
    ),
    staat(
      "Verlopen koppelcode",
      `<div class="${N}kaart"><div class="${N}vak">${qr("Verlopen koppelcode; niet meer te scannen", `${N}zwak`)}<div class="${N}over">${st("aandacht", "Code verlopen")}</div></div><p class="${N}bij">Deze code werkt niet meer. Maak een nieuwe code om de telefoon te koppelen.</p><button type="button" class="${N}knop ${N}knop-v">Nieuwe code maken</button></div>`,
      "Na afloop is de code niet meer te scannen: gedempt, met een statuslabel (vorm en tekst, niet alleen kleur) en een primaire actie voor een nieuwe code. De code zelf is een voorbeeldtekst."
    ),
    staat(
      "Naast uitleg op een breed scherm",
      `<div class="${N}breed"><div class="${N}rooster"><div><div class="${N}kaart" data-qr-kopieerplek>${qr(ALT)}${st("info", "Geldig nog 1:32")}${code()}${kopie()}<p class="${N}live" role="status" data-qr-live></p></div></div><div><h4>Telefoon koppelen</h4><ol class="${N}stappen"><li><b aria-hidden="true">1</b><span>Open de mobiele app en kies Koppelen.</span></li><li><b aria-hidden="true">2</b><span>Scan de code of typ de code over.</span></li><li><b aria-hidden="true">3</b><span>Bevestig de koppeling op de telefoon. De mobiele app boekt niets.</span></li></ol></div></div></div>`,
      "Vanaf ongeveer 520 px breedte van de figuur staat de code links en de uitleg rechts (container query); daaronder staat alles onder elkaar."
    ),
    staat(
      "Telefoonbreedte (320 px)",
      `<div class="${N}tel"><div class="${N}breed"><div class="${N}rooster"><div><div class="${N}kaart" data-qr-kopieerplek>${qr(ALT, "", "--qr: 240px")}${st("info", "Geldig nog 1:32")}${code()}${kopie()}<p class="${N}live" role="status" data-qr-live></p></div></div><div><h4>Telefoon koppelen</h4><ol class="${N}stappen"><li><b aria-hidden="true">1</b><span>Open de mobiele app en kies Koppelen.</span></li><li><b aria-hidden="true">2</b><span>Scan de code of typ de code over.</span></li></ol></div></div></div></div>`,
      "Op een telefoon staat alles onder elkaar; de code vult de beschikbare breedte tot maximaal 240 px, met de stille zone erbij. De knop heeft een raakvlak van 44 px."
    ),
  ],
  verbeterpunten: [
    "De eigen kopie in `apps/web/src/paginas/medewerkerportaal/QrCode.tsx` en de losse `img`-codes (`TelefoonKoppelenPagina`, `BeveiligingPagina`, `ToegangWizard`) laten overstappen op `QrCode` uit packages/ui, zodat zwart op wit, de stille zone en het label overal gelijk zijn.",
    "Bij een te lange waarde toont het onderdeel een melding zonder de waarde zelf; de aanroeper toont de gegevens als tekst. Een `Kopieerknop` bij de code is een vervolg.",
    "De handmatige code (`Vergelijkcode`) en het aftellen (`Aftelling`) horen bij de code maar zijn aparte onderdelen: wie niet kan scannen heeft dezelfde gegevens als tekst nodig.",
  ],
};

export const varianten = [
  variant(
    "Lichtrand",
    `<div class="${X}vol"><div class="${N}kaart"><div class="${X}rand">${qr(ALT)}</div><p class="${N}bij"><strong>Wacht op scan</strong></p>${st("info", "Geldig nog 1:32")}</div></div>`,
    "Een zachte lichtstreep loopt drie keer om het vierkant en blijft daarna rusten; de code zelf wordt niet aangeraakt, dus het contrast blijft intact. De knop *Opnieuw afspelen* herhaalt de beweging."
  ),
  variant(
    "Zoeker met hoekmarkeringen",
    `<div class="${X}vol"><div class="${N}kaart"><div class="${X}zoek"><i class="${X}hoek ${X}h1" aria-hidden="true"></i><i class="${X}hoek ${X}h2" aria-hidden="true"></i><i class="${X}hoek ${X}h3" aria-hidden="true"></i><i class="${X}hoek ${X}h4" aria-hidden="true"></i><div class="${N}vak">${qr(ALT)}</div></div><button type="button" class="${X}wissel" aria-pressed="false" data-im-wissel>Richt de zoeker</button><p class="${N}uitleg">Houd het vierkant in het midden van het cameraveld.</p></div></div>`,
    "Vier hoekmarkeringen staan in rust ruim om de code en trekken aan als je op de knop drukt; ze tonen hoe de telefoon de code zoekt. De stand staat ook in `aria-pressed`."
  ),
  variant(
    "Aftellen met verlopen-stand",
    `<div class="${X}vol"><div class="${N}kaart" data-qr-aftel data-duur="30"><div class="${N}vak">${qr(ALT)}<div class="${N}over" data-qr-over hidden>${st("aandacht", "Code verlopen")}</div></div><div class="${X}balk" aria-hidden="true"><span class="${X}vul"></span></div><p class="${X}tijd"><span data-qr-rest>Geldig nog 0:30</span></p><p class="${N}live" role="status" data-qr-melding></p><button type="button" class="${N}knop ${N}knop-v" data-qr-nieuw hidden>Nieuwe code maken</button></div></div>`,
    "Een balk en de tekst tellen af (hier in 30 seconden als demo); bij nul wordt de code gedempt en meldt `role=status` dat de code is verlopen. De timer loopt alleen terwijl de variant in beeld is."
  ),
  variant(
    "Vergroten voor het scannen",
    `<div class="${X}vol"><div class="${X}zoom" data-qr-zoomwrap data-groot="false"><button type="button" class="${X}zknop" aria-expanded="false" aria-controls="${X}zoom-live" data-qr-zoom><span class="${X}zkader" style="--qr:200px">${qr(ALT)}</span><span class="${X}ztip" data-qr-ztip>Vergroot de code</span></button><p class="${N}live" id="${X}zoom-live" role="status" data-qr-zlive></p></div></div>`,
    "Een tik op de code vergroot het vierkant met 16 procent en een zachte schaduw, handig als de telefoon wat verder weg moet. Escape of een tweede tik zet het terug; de stand staat in `aria-expanded`."
  ),
  variant(
    "Koppelverloop met stappen",
    `<div class="${X}vol"><div class="${N}kaart ${X}flow" data-qr-flow data-stap="0"><ol class="${X}fase" aria-label="Voortgang van het koppelen"><li data-qr-fase aria-current="step" data-klaar="false">1<span>Scannen</span></li><li data-qr-fase data-klaar="false">2<span>Bevestigen</span></li><li data-qr-fase data-klaar="false">3<span>Klaar</span></li></ol><div class="${N}vak">${qr(ALT)}<div class="${X}fover" aria-hidden="true">${I.tel}<span data-qr-fover-tekst></span></div></div><span class="${N}st ${N}st-info" data-qr-status><i class="${N}punt" aria-hidden="true"></i>Wacht op scan</span><p class="${N}uitleg" role="status" data-qr-uitleg>Scan de code met de mobiele app.</p><button type="button" class="${N}knop" data-qr-volgende>Simuleer scan met de telefoon</button></div></div>`,
    "Drie fases: wachten, gescand en gekoppeld. De code dimt en een overlay noemt de fase; de knop speelt de stappen na (demo, er wordt niets gekoppeld). De mobiele app boekt niets."
  ),
  variant(
    "Handmatige code onthullen",
    `<div class="${X}vol"><div class="${X}hand" data-qr-hand data-open="false"><div class="${N}kaart" data-qr-kopieerplek>${qr(ALT)}<button type="button" class="${N}link" aria-expanded="false" aria-controls="${X}hand-paneel" data-qr-onthul>Lukt scannen niet?</button><div class="${X}paneel" id="${X}hand-paneel" data-qr-paneel hidden><p>Typ deze code over in de mobiele app:</p>${code()}${kopie()}<p class="${N}live" role="status" data-qr-live></p></div></div></div></div>`,
    "De alternatieve invoer staat achter *Lukt scannen niet?*. Bij openen schuiven de drie groepen van de code na elkaar in beeld; de knop is een echte disclosure met `aria-expanded`."
  ),
  variant(
    "Stille zone zichtbaar maken",
    `<div class="${X}vol"><div class="${X}stil"><div class="${N}vak" style="--qr:208px">${qr(ALT)}<div class="${X}gids" aria-hidden="true"></div><div class="${X}kader" aria-hidden="true"></div></div><button type="button" class="${X}wissel" role="switch" aria-checked="false" data-im-wissel>Toon de stille zone</button><p class="${X}stiltekst">De blauwe rand is de stille zone van vier modules; zij blijft altijd wit.</p></div></div>`,
    "Een schakelaar tekent de stille zone over de code. Het is een uitleg voor ontwerpers en beheerders: de zone hoort bij het vierkant en mag nooit worden weggesneden of ingekleurd."
  ),
  variant(
    "Koppelkaart met glans",
    `<div class="${X}vol"><div class="${X}kk" data-im-tilt="4" data-im-spot><h4>Koppelkaart</h4>${qr(ALT)}<div class="${X}perf" aria-hidden="true"></div><div data-qr-kopieerplek>${code()}<p class="${N}uitleg" style="margin-top:8px">Eenmalig te gebruiken voorbeeldcode.</p></div></div></div>`,
    "De code staat op een kaart met een zachte lichtvlek die de aanwijzer volgt en een lichte kanteling; de kaart is ook in rust af. De glans ligt op de kaart, nooit over de code."
  ),
];
