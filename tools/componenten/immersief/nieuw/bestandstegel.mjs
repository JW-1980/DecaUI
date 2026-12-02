// Kandidaat-component Bestandstegel (met miniatuur): één bestand of bijlage als tegel met naam, soort, grootte,
// optioneel een miniatuur, voortgang en acties. Ontwerp, geen implementatie in packages/ui (CLAUDE.md §2.1).
// Onderscheid: de Bestandskiezer haalt een bestand binnen, de Documentviewer toont het groot; de tegel is de
// compacte rij van een bestand dat er al is. Alle voorbeeldinhoud is neutraal en verzonnen (een bon of factuur
// is vertrouwelijk); niets wordt geboekt of verzonden.
import { variant, staat } from "../runtime.mjs";

const N = "nw-bestandstegel-";
const X = "im-x-bestandstegel-";
let teller = 0;
const uid = () => `${X}i${++teller}`;

// Zoals `formatGrootte` in packages/ui/src/format.ts: boven 1 kB altijd één decimaal, en een harde spatie.
const nlf = new Intl.NumberFormat("nl-NL", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const fmt = (b) => (b < 1000 ? `${b} B` : b < 1e6 ? `${nlf.format(b / 1e3)} kB` : `${nlf.format(b / 1e6)} MB`);

const prullenbak = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/></svg>`;
const chevron = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 9l6 6 6-6"/></svg>`;

// Neutrale miniaturen: een lege pagina met grijze regels, en een neutrale afbeelding (geen echte bon of factuur).
const paginaSvg = (regels) => `<svg viewBox="0 0 48 48" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false"><path d="M12 6h17l8 8v28H12z" fill="#fff" stroke="#c4c5d5"/><path d="M29 6v8h8" fill="#eff4ff" stroke="#c4c5d5"/>${regels}</svg>`;
const pdfSvg = paginaSvg(`<rect x="16" y="20" width="17" height="2.4" rx="1.2" fill="#d3dbee"/><rect x="16" y="25" width="17" height="2.4" rx="1.2" fill="#d3dbee"/><rect x="16" y="30" width="11" height="2.4" rx="1.2" fill="#d3dbee"/>`);
const xmlSvg = paginaSvg(`<rect x="16" y="19" width="10" height="2.4" rx="1.2" fill="#b9cdf6"/><rect x="19" y="24" width="14" height="2.4" rx="1.2" fill="#d3dbee"/><rect x="19" y="29" width="9" height="2.4" rx="1.2" fill="#d3dbee"/><rect x="16" y="34" width="10" height="2.4" rx="1.2" fill="#b9cdf6"/>`);
const afbSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" fill="#dbe7ff"/><circle cx="35" cy="14" r="5" fill="#fdf3cf"/><path d="M0 40l14-15 11 11 8-7 15 14v5H0z" fill="#9bb7f5"/><path d="M0 48l18-12 14 12z" fill="#6f93ec"/></svg>`;
const afbUrl = `data:image/svg+xml,${encodeURIComponent(afbSvg)}`;

const SOORT = {
  pdf: { naam: "PDF-document", chip: "PDF", svg: pdfSvg },
  afb: { naam: "Afbeelding (PNG)", chip: "", svg: "" },
  xml: { naam: "CAMT-bestand (XML)", chip: "XML", svg: xmlSvg },
};
const wbr = (s) => s.replace(/([-_.])/g, "$1<wbr>");

const A = { naam: "Inkoopfactuur-INK-2026-0412.pdf", soort: "pdf", bytes: 1250000 };
const B = { naam: "Foto-pakbon-leverancier.png", soort: "afb", bytes: 842000 };
const C = { naam: "CAMT053-2026-10-03.xml", soort: "xml", bytes: 44900 };
const LANG = { naam: "Scan-pakbon-bouwmarkt-leverancier-oktober-2026-definitief-versie-2.pdf", soort: "pdf", bytes: 2310000 };
const FOUT = "Uploaden mislukt: de verbinding viel weg. Het bestand is nog niet opgeslagen; probeer het opnieuw.";

const minihtml = (o) => {
  const s = SOORT[o.soort];
  const inhoud = o.soort === "afb" ? `<img src="${afbUrl}" alt="" width="48" height="48" loading="lazy" decoding="async">` : s.svg;
  return `${inhoud}${s.chip ? `<span class="${N}chip" aria-hidden="true">${s.chip}</span>` : ""}`;
};

const mini = (o) => `<span class="${N}minihuis"${o.huisAttr ? " " + o.huisAttr : ""}><span class="${N}mini" data-soort="${o.soort}">${minihtml(o)}</span><span class="${N}vink" aria-hidden="true">✓</span></span>`;

const info = (o) => `<div class="${N}info"><p class="${N}naam">${wbr(o.naam)}</p><p class="${N}meta"><span>${SOORT[o.soort].naam}</span><span>${fmt(o.bytes)}</span><span class="badge badge-info" data-voor="bezig">Bezig · <span data-bt-pct>${o.v ?? 0} %</span></span><span class="badge badge-kritiek" data-voor="fout">Mislukt</span></p><progress class="${N}prog" data-voor="bezig" max="100" value="${o.v ?? 0}" aria-label="Voortgang van ${o.naam}"></progress><p class="${N}foutt" data-voor="fout">${o.fout || FOUT}</p>${o.extraInfo || ""}</div>`;

const acties = (o) => `<div class="${N}acties"><button type="button" class="btn btn-secondary" data-voor="klaar" data-bt-open aria-label="Openen: ${o.naam}">Openen</button><button type="button" class="btn btn-secondary" data-voor="fout" data-bt-opnieuw aria-label="Opnieuw proberen: ${o.naam}">Opnieuw proberen</button><button type="button" class="btn btn-text" data-voor="bezig" data-bt-stop aria-label="Annuleren: ${o.naam}">Annuleren</button>${o.lezen ? "" : `<button type="button" class="${N}weg" data-voor="klaar fout" data-bt-weg aria-label="Verwijderen: ${o.naam}">${prullenbak}</button>`}${o.extraActies || ""}</div>`;

const dataAttr = (o) => `data-bt data-naam="${o.naam}" data-grootte="${o.bytes}" data-staat="${o.staat || "klaar"}" data-v="${o.v ?? (o.staat === "klaar" || !o.staat ? 100 : 0)}"${o.start ? ` data-bt-start="${o.start}"` : ""}${o.eind ? ` data-bt-eind="${o.eind}"` : ""}`;

const tegel = (o) => `<li class="${N}tegel ${o.kl || ""}" ${dataAttr(o)} style="--bt-p:${o.v ?? (o.staat && o.staat !== "klaar" ? 0 : 100)};--i:${o.i ?? 0}"${o.attr ? " " + o.attr : ""}>${o.voor || ""}${mini(o)}${info(o)}${acties(o)}${o.na || ""}</li>`;

const lijst = (tegels, extra = "") => `<ul class="${N}lijst" data-bt-lijst aria-label="Bijlagen"${extra}>${tegels.join("")}</ul>`;
const bar = `<div class="${N}bar" data-bt-bar><span role="status" data-bt-status></span><button type="button" class="btn btn-text" data-bt-undo hidden>Ongedaan maken</button></div>`;
const totaal = (lijstje) => lijstje.reduce((t, b) => t + b.bytes, 0);
const som = (l) => `<p class="${N}som"><span data-bt-n>${l.length} ${l.length === 1 ? "bijlage" : "bijlagen"}</span> · <span data-bt-gr>${fmt(totaal(l))}</span></p>`;
const leeg = `<p class="${N}leeg" data-bt-leeg hidden>Geen bijlagen.</p>`;
const telefoon = (inhoud, titel = "Bijlagen") => `<div class="${N}tel"><div class="${N}telkop"><strong>${titel}</strong><span class="note">INK-2026-0412</span></div><div class="${N}telbody">${inhoud}</div></div>`;
const wortel = (inhoud, kl = "") => `<div class="${N}wortel ${kl}">${inhoud}</div>`;
const sjabloon = `<template data-bt-sjabloon>${tegel({ naam: "{{naam}}", soort: "pdf", bytes: 800000, staat: "bezig", v: 0, kl: X + "nieuw" , attr: "data-bt-nieuw" })}</template>`;
const voegKnop = `<button type="button" class="btn btn-secondary ${N}voeg" data-bt-voeg>Voorbeeldbijlage toevoegen</button>`;

export const css = `
@property --bt-p { syntax: "<number>"; inherits: true; initial-value: 0; }
.${N}wortel { min-width: 0; max-width: 100%; width: 100%; }
.${N}wortel [hidden] { display: none !important; }
.${N}pad { max-width: 560px; }
.${N}lijst { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; width: 100%; min-width: 0; container-type: inline-size; }
.${N}tegel { position: relative; display: grid; grid-template-columns: 48px minmax(0, 1fr); gap: 8px 12px; align-items: start; min-width: 0; padding: 10px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); }
.${N}tegel[data-staat="fout"] { border-color: var(--kritiek-rand); }
.${N}minihuis { position: relative; display: block; width: 48px; height: 48px; flex: none; }
.${N}mini { position: relative; display: block; width: 100%; height: 100%; overflow: hidden; border: 1px solid var(--outline-variant); border-radius: 6px; background: var(--surface-low); }
.${N}mini svg, .${N}mini img { display: block; width: 100%; height: 100%; object-fit: cover; }
.${N}chip { position: absolute; left: 3px; bottom: 3px; padding: 0 3px; border-radius: 3px; background: #1d4ed8; color: #fff; font-size: .56rem; font-weight: 700; line-height: 1.45; letter-spacing: .03em; }
.${N}vink { display: none; position: absolute; right: -6px; bottom: -6px; width: 20px; height: 20px; place-items: center; border: 2px solid var(--surface-lowest); border-radius: 50%; background: var(--succes-tekst); color: #fff; font-size: .7rem; line-height: 1; }
.${N}info { min-width: 0; }
.${N}naam { margin: 0; font-size: .9rem; font-weight: 600; line-height: 1.3; overflow-wrap: anywhere; }
.${N}meta { display: flex; flex-wrap: wrap; align-items: center; gap: 2px 8px; margin: 3px 0 0; font-size: .78rem; color: var(--on-surface-variant); font-variant-numeric: tabular-nums; }
.${N}meta > span:nth-child(1)::after { content: "\\00a0\\00b7"; }
.${N}prog { display: block; width: 100%; height: 6px; margin: 8px 0 0; border: 0; border-radius: 999px; overflow: hidden; background: var(--surface-container); -webkit-appearance: none; appearance: none; }
.${N}prog::-webkit-progress-bar { background: var(--surface-container); }
.${N}prog::-webkit-progress-value { background: var(--secondary); border-radius: 999px; transition: width .14s linear; }
.${N}prog::-moz-progress-bar { background: var(--secondary); border-radius: 999px; }
.${N}foutt { margin: 6px 0 0; font-size: .82rem; line-height: 1.4; color: var(--kritiek-tekst); overflow-wrap: break-word; }
.${N}acties { grid-column: 1 / -1; display: flex; flex-wrap: wrap; align-items: center; gap: 6px; min-width: 0; }
.${N}acties .btn { max-width: 100%; text-align: center; white-space: nowrap; }
.${N}weg, .${N}uit { display: grid; place-items: center; flex: none; width: 44px; height: 44px; padding: 0; border: 0; border-radius: 8px; background: transparent; color: var(--on-surface-variant); cursor: pointer; }
.${N}weg:hover, .${N}uit:hover { background: var(--surface-container); color: var(--primary); }
.${N}tegel button:focus-visible, .${N}wortel button:focus-visible, .${N}wortel input:focus-visible + .${N}box { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${N}tegel[data-staat="klaar"] [data-voor]:not([data-voor~="klaar"]), .${N}tegel[data-staat="bezig"] [data-voor]:not([data-voor~="bezig"]), .${N}tegel[data-staat="fout"] [data-voor]:not([data-voor~="fout"]) { display: none; }
@container (min-width: 440px) {
  .${N}tegel { grid-template-columns: 48px minmax(0, 1fr) auto; align-items: center; }
  .${N}acties { grid-column: 3; grid-row: 1; flex-wrap: nowrap; }
}
.${N}bar { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; min-height: 44px; margin-top: 6px; font-size: .82rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.${N}som { margin: 8px 0 0; font-size: .82rem; color: var(--on-surface-variant); font-variant-numeric: tabular-nums; }
.${N}leeg { margin: 0; padding: 14px; border: 1px dashed var(--outline-variant); border-radius: 8px; color: var(--on-surface-variant); text-align: center; }
.${N}voeg { margin-top: 4px; max-width: 100%; }
.${N}tel { width: 100%; max-width: 320px; margin-inline: auto; border: 1px solid var(--outline-variant); border-radius: 20px; background: var(--surface); overflow: hidden; }
.${N}telkop { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; padding: 14px 16px 10px; border-bottom: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.${N}telkop .note { white-space: nowrap; }
.${N}telbody { padding: 12px; min-width: 0; }
.states > .state:has(.${N}breed), .im-grid > .im-state:has(.${N}breed) { grid-column: 1 / -1; }
.${N}breed { max-width: 760px; }
@media (max-width: 380px) { .${N}tegel { padding: 8px; gap: 8px 10px; } .${N}telbody { padding: 10px; } }

/* ---- Varianten ---- */
@keyframes ${X}glans { from { transform: translateX(-130%); } to { transform: translateX(130%); } }
@keyframes ${X}glans2 { from { transform: translateX(-130%); } to { transform: translateX(130%); } }
@keyframes ${X}in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
@keyframes ${X}pop { 0% { transform: scale(0); } 70% { transform: scale(1.18); } 100% { transform: scale(1); } }
@keyframes ${X}schud { 0%, 100% { transform: none; } 20% { transform: translateX(-4px); } 40% { transform: translateX(4px); } 60% { transform: translateX(-3px); } 80% { transform: translateX(2px); } }
@keyframes ${X}puls { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: .35; transform: scale(.7); } }
@keyframes ${X}open { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
@keyframes ${X}flits { 0% { box-shadow: 0 0 0 0 rgba(4,120,87,.35); } 100% { box-shadow: 0 0 0 10px rgba(4,120,87,0); } }

/* 1 kantelende miniatuur met glans */
.${X}kant .${N}tegel::after { content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; opacity: 0; transition: opacity .3s; background: radial-gradient(220px circle at var(--mx) var(--my), rgba(49,107,243,.10), transparent 65%); }
.${X}kant .${N}tegel:hover::after, .${X}kant .${N}tegel:focus-within::after, .${X}kant .${N}tegel:active::after { opacity: 1; }
.${X}kant .${N}mini::after { content: ""; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(105deg, transparent 36%, rgba(255,255,255,.85) 50%, transparent 64%); transform: translateX(-130%); animation: ${X}glans 1.5s .5s 1 both; }
.${X}kant .${N}tegel:hover .${N}mini::after, .${X}kant .${N}tegel:focus-within .${N}mini::after, .${X}kant .${N}tegel:active .${N}mini::after { animation: ${X}glans2 1.1s ease-out 1 both; }
.${X}kant .${N}minihuis { transition: transform .25s ease-out; }

/* 2 voortgangsring om de miniatuur */
.${X}ring .${N}minihuis::before { content: ""; position: absolute; inset: -5px; border-radius: 11px; padding: 3px; background: conic-gradient(from 0deg, var(--secondary) calc(var(--bt-p) * 1%), var(--surface-container) 0); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0); transition: --bt-p .14s linear; }
.${X}ring .${N}tegel[data-staat="klaar"] .${N}minihuis::before { background: var(--succes-rand); }
.${X}ring .${N}tegel[data-staat="fout"] .${N}minihuis::before { background: var(--kritiek-rand); }
.${X}ring .${N}tegel[data-staat="klaar"] .${N}vink { display: grid; animation: ${X}pop .4s .15s both; }
.${X}ring .${N}tegel { padding-left: 14px; }

/* 3 bijlage landt in de lijst */
.${X}land .${N}tegel { animation: ${X}in .55s cubic-bezier(.2,.8,.2,1) calc(var(--i, 0) * 110ms) both; }
.${X}land .${N}tegel[data-staat="klaar"] .${N}vink { display: grid; animation: ${X}pop .4s .2s both; }

/* 4 uitklapbare details */
.${X}uit .${N}details { display: none; grid-column: 1 / -1; padding-top: 10px; border-top: 1px solid var(--outline-variant); }
.${X}uit .${N}tegel[data-open="1"] .${N}details { display: block; }
.${X}uit .${N}detin { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 12px; align-items: start; animation: ${X}open .35s cubic-bezier(.2,.8,.2,1) both; }
.${X}uit .${N}groot { width: 72px; height: 96px; border: 1px solid var(--outline-variant); border-radius: 6px; background: var(--surface-low); overflow: hidden; }
.${X}uit .${N}groot svg, .${X}uit .${N}groot img { display: block; width: 100%; height: 100%; object-fit: cover; }
.${X}uit dl { margin: 0; display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 4px 12px; font-size: .82rem; }
.${X}uit dt { color: var(--on-surface-variant); }
.${X}uit dd { margin: 0; overflow-wrap: anywhere; }
.${X}uit .${N}uit svg { transition: transform .3s cubic-bezier(.2,.8,.2,1); }
.${X}uit .${N}uit[aria-expanded="true"] svg { transform: rotate(180deg); }
.${X}uit .${N}tegel[data-open="1"] { border-color: #9db8fa; background: #f8faff; }

/* 5 veeg naar links, telefoon */
.${X}veeg .${N}tegel { display: block; padding: 0; overflow: hidden; background: var(--kritiek-vlak); border-color: var(--outline-variant); }
.${X}veeg .${X}voor { position: relative; z-index: 1; display: grid; grid-template-columns: 48px minmax(0, 1fr); gap: 8px 10px; align-items: start; padding: 10px; background: var(--surface-lowest); touch-action: pan-y; transform: translateX(var(--bt-dx, 0px)); transition: transform .3s cubic-bezier(.2,.8,.2,1); }
.${X}veeg .${N}tegel[data-open="1"] .${X}voor { transform: translateX(var(--bt-dx, -96px)); }
.${X}veeg .${N}tegel[data-sleep] .${X}voor { transition: none; }
.${X}veeg .${X}achter { position: absolute; top: 0; right: 0; bottom: 0; width: 96px; display: grid; place-items: center; visibility: hidden; transition: visibility 0s .3s; }
.${X}veeg .${N}tegel[data-open="1"] .${X}achter, .${X}veeg .${N}tegel[data-sleep] .${X}achter { visibility: visible; transition-delay: 0s; }
.${X}veeg .${X}achter .${N}weg { width: 100%; height: 100%; border-radius: 0; color: var(--kritiek-tekst); }
.${X}veeg .${N}acties { grid-column: 2; }
.${X}veeg .${X}voor > .${N}uit { position: absolute; right: 6px; bottom: 10px; }
.${X}veeg .${N}tegel[data-open="1"] { border-color: var(--kritiek-rand); }

/* 6 mislukt, opnieuw, klaar */
.${X}herstel .${N}tegel { transition: border-color .4s, background-color .4s; }
.${X}herstel .${N}tegel[data-staat="fout"] { background: #fffafa; animation: ${X}schud .5s .2s 1 both; }
.${X}herstel .${N}tegel[data-staat="bezig"] .badge::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: var(--secondary); animation: ${X}puls 1.2s ease-in-out infinite; }
.${X}herstel .${N}tegel[data-staat="klaar"] { border-color: var(--succes-rand); animation: ${X}flits .9s .1s 1 both; }
.${X}herstel .${N}tegel[data-staat="klaar"] .${N}vink { display: grid; animation: ${X}pop .4s .1s both; }
.${X}herstel .${N}tegel[data-staat="fout"] .${N}mini svg, .${X}herstel .${N}tegel[data-staat="fout"] .${N}mini img { filter: grayscale(.9); opacity: .7; }

/* 7 stapel die zich uitwaaiert */
.${X}stap { max-width: 520px; }
.${X}samen { display: grid; grid-template-columns: 112px minmax(0, 1fr) 44px; align-items: center; gap: 8px; width: 100%; min-height: 64px; padding: 8px 6px 8px 10px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); color: inherit; font: inherit; text-align: left; cursor: pointer; }
.${X}samen:hover { background: var(--surface-low); }
.${X}stapel { position: relative; display: block; width: 112px; height: 52px; }
.${X}stapel > span { position: absolute; top: 2px; left: 0; width: 48px; height: 48px; transform: translateX(var(--x)) rotate(var(--r)); transition: transform .45s cubic-bezier(.2,.8,.2,1); }
.${X}stap [data-open="1"] .${X}stapel > span, .${X}stap[data-open="1"] .${X}stapel > span { transform: translateX(var(--xo)) rotate(0deg); }
.${X}stapel > span:not(:last-child) .${N}chip { display: none; }
.${X}stapel .${N}mini { box-shadow: 0 1px 0 rgba(11,28,48,.08); }
.${X}samtxt { display: grid; gap: 2px; min-width: 0; font-size: .82rem; color: var(--on-surface-variant); }
.${X}samtxt strong { white-space: nowrap; font-size: .92rem; color: var(--on-surface); }
.${X}samen svg { transition: transform .3s cubic-bezier(.2,.8,.2,1); justify-self: center; }
.${X}samen[aria-expanded="true"] svg { transform: rotate(180deg); }
.${X}paneel { display: none; margin-top: 8px; }
.${X}stap[data-open="1"] .${X}paneel { display: block; animation: ${X}open .35s cubic-bezier(.2,.8,.2,1) both; }

/* 8 raster met selectie, telefoon */
.${X}rooster { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.${X}kaart { position: relative; display: grid; align-content: start; gap: 6px; min-width: 0; padding: 6px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); transition: border-color .25s, box-shadow .25s; }
.${X}kaart[hidden] { display: none; }
.${X}kaart[data-sel="1"] { border-color: var(--secondary); box-shadow: 0 0 0 2px rgba(0,81,213,.18); }
.${X}kaart .${N}groot { position: relative; aspect-ratio: 4 / 3; max-height: 112px; overflow: hidden; border-radius: 6px; background: var(--surface-low); }
.${X}kaart .${N}groot svg, .${X}kaart .${N}groot img { display: block; width: 100%; height: 100%; object-fit: cover; }
.${X}kaart .${N}naam { font-size: .82rem; padding: 0 2px; }
.${X}kaart .${N}meta > span:nth-child(1)::after { content: none; }
.${X}kaart .${N}meta { padding: 0 2px; margin: 0; font-size: .74rem; }
.${X}kies { position: absolute; top: 0; left: 0; z-index: 1; display: grid; place-items: center; width: 44px; height: 44px; cursor: pointer; }
.${X}kies input { position: absolute; width: 1px; height: 1px; opacity: 0; margin: 0; }
.${N}box { display: grid; place-items: center; width: 22px; height: 22px; border: 2px solid var(--outline); border-radius: 6px; background: rgba(255,255,255,.94); color: transparent; font-size: .8rem; font-weight: 700; line-height: 1; transition: background-color .2s, border-color .2s, transform .25s cubic-bezier(.2,.8,.2,1); }
.${X}kies input:checked + .${N}box { background: var(--secondary); border-color: var(--secondary); color: #fff; transform: scale(1.08); }
.${X}kaart .btn { min-height: 44px; width: 100%; padding: 0 8px; }
.${X}selbalk { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px 10px; min-height: 44px; margin-bottom: 8px; font-size: .85rem; }
.${X}selbalk .btn { padding: 0 12px; }
@media (max-width: 340px) { .${X}rooster { grid-template-columns: minmax(0, 1fr); } }

@media (prefers-reduced-motion: reduce) {
  .${X}kant .${N}mini::after, .${X}land .${N}tegel, .${X}land .${N}vink, .${X}ring .${N}vink, .${X}herstel .${N}tegel, .${X}herstel .${N}vink, .${X}herstel .badge::before, .${X}uit .${N}detin, .${X}stap .${X}paneel { animation: none !important; }
  .${X}veeg .${X}voor, .${X}stapel > span, .${X}ring .${N}minihuis::before, .${N}box, .${N}prog::-webkit-progress-value { transition: none !important; }
}
`;

export const js = `(() => {
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nlf = new Intl.NumberFormat("nl-NL", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const fmt = (b) => (b < 1000 ? b + "\\u00a0B" : b < 1e6 ? nlf.format(b / 1e3) + "\\u00a0kB" : nlf.format(b / 1e6) + "\\u00a0MB");
  const zichtbaar = (fig) => Array.from(fig.querySelectorAll("[data-bt]")).filter((l) => !l.hidden);
  const zet = (li, st, v) => {
    li.dataset.staat = st;
    if (v == null) return;
    li.dataset.v = String(v);
    li.style.setProperty("--bt-p", String(v));
    const p = li.querySelector("progress"); if (p) p.value = v;
    const t = li.querySelector("[data-bt-pct]"); if (t) t.textContent = v + "\\u00a0%";
  };
  const stop = (li) => { clearTimeout(li._bt); li._bt = 0; };
  const meld = (fig, tekst, undo) => {
    const s = fig.querySelector("[data-bt-status]"); if (s) s.textContent = tekst;
    const u = fig.querySelector("[data-bt-undo]"); if (u) u.hidden = !undo;
  };
  const samen = (fig) => {
    const lis = zichtbaar(fig);
    const n = fig.querySelector("[data-bt-n]"); if (n) n.textContent = lis.length + (lis.length === 1 ? " bijlage" : " bijlagen");
    const g = fig.querySelector("[data-bt-gr]"); if (g) g.textContent = fmt(lis.reduce((t, l) => t + Number(l.dataset.grootte || 0), 0));
    const e = fig.querySelector("[data-bt-leeg]"); if (e) e.hidden = lis.length > 0;
    const vk = fig.querySelector("[data-bt-voeg]"); if (vk) vk.disabled = lis.length >= 6;
  };
  const loop = (li, eind) => {
    stop(li);
    const stap = () => {
      if (!li.isConnected || li.hidden) return;
      const st = li.closest(".im-state");
      if (st && !st.classList.contains("im-actief")) { li._bt = setTimeout(stap, 300); return; }
      const nw = Math.min(eind, Number(li.dataset.v || 0) + (rustig ? eind : 9));
      zet(li, "bezig", nw);
      if (nw < eind) li._bt = setTimeout(stap, 150);
      else if (eind >= 100) {
        const hadFocus = li.contains(document.activeElement);
        zet(li, "klaar", 100);
        if (hadFocus) { const o = li.querySelector("[data-bt-open]"); if (o) o.focus({ preventScroll: true }); }
        const fig = li.closest("figure"); if (fig) meld(fig, li.dataset.naam + " is geladen.", !!fig._btLaatst);
      }
    };
    li._bt = setTimeout(stap, 150);
  };
  // Eerste echt zichtbare, bruikbare knop of het selectievakje van een tegel; anders de tegel zelf.
  const focusTegel = (li) => {
    if (!li) return;
    const k = Array.from(li.querySelectorAll("button:not([disabled]), input:not([disabled])")).find((b) => b.getClientRects().length > 0 || b.type === "checkbox");
    if (k) { k.focus({ preventScroll: true }); return; }
    if (!li.hasAttribute("tabindex")) li.setAttribute("tabindex", "-1");
    li.focus({ preventScroll: true });
  };
  const verberg = (lis, tekst) => {
    if (!lis.length) return;
    const fig = lis[0].closest("figure");
    lis.forEach((l) => { stop(l); l.hidden = true; });
    fig._btLaatst = lis;
    meld(fig, tekst, true); samen(fig);
    const u = fig.querySelector("[data-bt-undo]"); if (u) u.focus({ preventScroll: true });
  };
  const selTel = (fig) => {
    const sel = zichtbaar(fig).filter((l) => l.dataset.sel === "1");
    const t = fig.querySelector("[data-bt-sel]"); if (t) t.textContent = sel.length + " geselecteerd";
    const k = fig.querySelector("[data-bt-weg-sel]"); if (k) k.disabled = sel.length === 0;
    return sel;
  };
  const sluit = (li) => {
    li.dataset.open = "0";
    const b = li.querySelector("[data-bt-uit]"); if (b) b.setAttribute("aria-expanded", "false");
  };

  document.addEventListener("click", (e) => {
    const knop = e.target.closest && e.target.closest("button");
    if (!knop) return;
    const fig = knop.closest("figure"); if (!fig) return;
    const li = knop.closest("[data-bt]");
    if (knop.hasAttribute("data-bt-open") && li) { meld(fig, "Openen: " + li.dataset.naam + " opent in de documentviewer (voorbeeld).", false); }
    else if (knop.hasAttribute("data-bt-weg") && li) { sluit(li); verberg([li], li.dataset.naam + " is verwijderd."); }
    else if (knop.hasAttribute("data-bt-stop") && li) { verberg([li], "Upload van " + li.dataset.naam + " is geannuleerd."); }
    else if (knop.hasAttribute("data-bt-opnieuw") && li) { zet(li, "bezig", 0); meld(fig, "Opnieuw uploaden: " + li.dataset.naam + ".", false); loop(li, 100); const st = li.querySelector("[data-bt-stop]"); if (st) st.focus({ preventScroll: true }); }
    else if (knop.hasAttribute("data-bt-undo")) {
      const lis = fig._btLaatst || [];
      lis.forEach((l) => { l.hidden = false; });
      fig._btLaatst = null; meld(fig, lis.length > 1 ? lis.length + " bijlagen zijn teruggezet." : "Teruggezet.", false); samen(fig);
      // Staat de tegel in een dichte stapel, open die eerst: een tegel in display:none kan geen focus krijgen.
      const wrapS = lis[0] && lis[0].parentElement && lis[0].parentElement.closest("[data-bt-uitwrap]:not([data-bt])");
      if (wrapS && wrapS.dataset.open !== "1") { wrapS.dataset.open = "1"; const ub = wrapS.querySelector("[data-bt-uit]"); if (ub) ub.setAttribute("aria-expanded", "true"); }
      focusTegel(lis[0]);
      if (lis[0] && document.activeElement !== lis[0] && !lis[0].contains(document.activeElement)) {
        const vb = Array.from(fig.querySelectorAll("button:not([disabled])")).find((b) => b.getClientRects().length > 0);
        if (vb) vb.focus({ preventScroll: true });
      }
    }
    else if (knop.hasAttribute("data-bt-weg-sel")) {
      const sel = selTel(fig);
      sel.forEach((l) => { l.dataset.sel = "0"; const c = l.querySelector("input[type=checkbox]"); if (c) c.checked = false; });
      verberg(sel, sel.length + (sel.length === 1 ? " bijlage is" : " bijlagen zijn") + " verwijderd."); selTel(fig);
    }
    else if (knop.hasAttribute("data-bt-voeg")) {
      const sj = fig.querySelector("template[data-bt-sjabloon]"), l = fig.querySelector("[data-bt-lijst]");
      if (!sj || !l) return;
      l._n = (l._n || 0) + 1;
      const naam = "Bijlage-" + l._n + ".pdf";
      l.insertAdjacentHTML("beforeend", sj.innerHTML.split("{{naam}}").join(naam));
      const nieuw = l.lastElementChild; samen(fig); meld(fig, naam + " wordt geladen.", false); loop(nieuw, 100);
      if (knop.disabled) focusTegel(nieuw);
    }
    else if (knop.hasAttribute("data-bt-uit")) {
      const wrap = knop.closest("[data-bt-uitwrap]"); if (!wrap) return;
      const open = wrap.dataset.open !== "1";
      wrap.dataset.open = open ? "1" : "0"; knop.setAttribute("aria-expanded", String(open));
      if (open && wrap.querySelector("[data-bt-voor]")) { const w = wrap.querySelector("[data-bt-weg]"); if (w) w.focus({ preventScroll: true }); }
    }
  });

  document.addEventListener("change", (e) => {
    const c = e.target.closest && e.target.closest("[data-bt-kies]"); if (!c) return;
    const li = c.closest("[data-bt]"), fig = c.closest("figure");
    if (li) li.dataset.sel = c.checked ? "1" : "0";
    if (fig) selTel(fig);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const li = e.target.closest && e.target.closest("[data-bt][data-open='1']");
    if (!li) return;
    sluit(li); const b = li.querySelector("[data-bt-uit]"); if (b) b.focus({ preventScroll: true });
  });

  // Veeg naar links (telefoon): de knop met de drie puntjes blijft de toetsenbord- en schermlezerroute.
  const BREEDTE = 96;
  let sw = null;
  document.addEventListener("pointerdown", (e) => {
    const v = e.target.closest && e.target.closest("[data-bt-voor]");
    if (!v || e.target.closest("button")) return;
    const li = v.closest("[data-bt]");
    sw = { v, li, x: e.clientX, open: li.dataset.open === "1", dx: 0 };
    try { v.setPointerCapture(e.pointerId); } catch (_) { /* geen capture nodig */ }
  });
  document.addEventListener("pointermove", (e) => {
    if (!sw) return;
    const dx = Math.max(-BREEDTE, Math.min(0, (sw.open ? -BREEDTE : 0) + (e.clientX - sw.x)));
    if (Math.abs(e.clientX - sw.x) > 4) sw.li.dataset.sleep = "1";
    sw.dx = dx; sw.li.style.setProperty("--bt-dx", dx + "px");
  }, { passive: true });
  const loslaten = () => {
    if (!sw) return;
    const { li, dx } = sw, sleepte = li.hasAttribute("data-sleep");
    sw = null;
    li.removeAttribute("data-sleep"); li.style.removeProperty("--bt-dx");
    if (!sleepte) return;
    const open = dx < -BREEDTE / 2;
    li.dataset.open = open ? "1" : "0";
    const b = li.querySelector("[data-bt-uit]"); if (b) b.setAttribute("aria-expanded", String(open));
  };
  document.addEventListener("pointerup", loslaten);
  document.addEventListener("pointercancel", loslaten);

  document.addEventListener("im-herspeel", (e) => {
    const fig = e.target; if (!fig.querySelectorAll) return;
    fig.querySelectorAll("[data-bt-nieuw]").forEach((l) => { stop(l); l.remove(); });
    fig.querySelectorAll("[data-bt]").forEach((li) => {
      stop(li); li.hidden = false; li.dataset.sel = "0";
      const c = li.querySelector("input[type=checkbox]"); if (c) c.checked = false;
      if (li.dataset.open) sluit(li);
      const s = li.dataset.btStart;
      if (!s) return;
      zet(li, s, s === "klaar" ? 100 : 0);
      if (s === "bezig") loop(li, Number(li.dataset.btEind || 100));
    });
    fig.querySelectorAll("[data-bt-uitwrap]:not([data-bt])").forEach((w) => { w.dataset.open = "0"; const b = w.querySelector("[data-bt-uit]"); if (b) b.setAttribute("aria-expanded", "false"); });
    fig._btLaatst = null; meld(fig, "", false); samen(fig); selTel(fig);
  });
})();`;

const lijstA = [A, B, C];

const kaartGroot = (o, id) => {
  const s = SOORT[o.soort];
  const inhoud = o.soort === "afb" ? `<img src="${afbUrl}" alt="" loading="lazy" decoding="async">` : s.svg;
  return `<li class="${X}kaart" data-bt data-naam="${o.naam}" data-grootte="${o.bytes}" data-staat="klaar" data-sel="0"><div class="${N}groot">${inhoud}<label class="${X}kies" for="${id}"><input type="checkbox" id="${id}" data-bt-kies><span class="${N}box" aria-hidden="true">✓</span><span class="note" hidden>Selecteer ${o.naam}</span></label></div><p class="${N}naam">${wbr(o.naam)}</p><p class="${N}meta"><span>${s.naam}</span><span>${fmt(o.bytes)}</span></p><button type="button" class="btn btn-secondary" data-bt-open aria-label="Openen: ${o.naam}">Openen</button></li>`;
};

// De checkbox krijgt zijn naam via aria-label; de verborgen tekst is alleen een reserve voor oudere schermlezers.
const kaartMetNaam = (o) => {
  const id = uid();
  return kaartGroot(o, id).replace(`id="${id}" data-bt-kies`, `id="${id}" data-bt-kies aria-label="Selecteer ${o.naam}"`).replace(/<span class="note" hidden>[^<]*<\/span>/, "");
};

const detailsTegel = (o, details) => {
  const did = uid();
  const s = SOORT[o.soort];
  const groot = o.soort === "afb" ? `<img src="${afbUrl}" alt="" loading="lazy" decoding="async">` : s.svg;
  const knop = `<button type="button" class="${N}uit" data-bt-uit aria-expanded="false" aria-controls="${did}" aria-label="Details van ${o.naam}">${chevron}</button>`;
  const na = `<div class="${N}details" id="${did}"><div class="${X}detin"><span class="${N}groot" aria-hidden="true">${groot}</span><dl>${details.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl></div></div>`;
  return tegel({ ...o, kl: "", attr: 'data-bt-uitwrap data-open="0"', extraActies: knop, na });
};

const veegTegel = (o) => {
  const did = uid();
  const knop = `<button type="button" class="${N}uit" data-bt-uit aria-expanded="false" aria-controls="${did}" aria-label="Acties voor ${o.naam}"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true" focusable="false"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg></button>`;
  const binnen = `${mini(o)}${info(o)}${knop}<div class="${N}acties"><button type="button" class="btn btn-secondary" data-voor="klaar" data-bt-open aria-label="Openen: ${o.naam}">Openen</button><button type="button" class="btn btn-secondary" data-voor="fout" data-bt-opnieuw aria-label="Opnieuw proberen: ${o.naam}">Opnieuw proberen</button></div>`;
  return `<li class="${N}tegel" ${dataAttr(o)} data-bt-uitwrap data-open="0" style="--bt-p:100"><div class="${X}voor" data-bt-voor>${binnen}</div><div class="${X}achter" id="${did}"><button type="button" class="${N}weg" data-bt-weg aria-label="Verwijderen: ${o.naam}">${prullenbak}<span style="font-size:.78rem;font-weight:600">Verwijderen</span></button></div></li>`;
};

const stapel = (items) => {
  const xs = [0, 14, 28], xo = [0, 32, 64], rs = ["-5deg", "0deg", "5deg"];
  return `<span class="${X}stapel" aria-hidden="true">${items.map((o, k) => `<span style="--x:${xs[k]}px;--xo:${xo[k]}px;--r:${rs[k]}"><span class="${N}mini" data-soort="${o.soort}">${minihtml(o)}</span></span>`).join("")}</span>`;
};

export const sectie = {
  titel: "Bestandstegel (met miniatuur)",
  doel: "De tegel voor één bestand of bijlage: naam, soort, grootte, een miniatuur als die er is, de voortgang van een upload en de acties openen en verwijderen. Nog geen component in `packages/ui`; nu toont elke plek bijlagen zelf: 18 bestanden in `apps/web/src` en `packages/ui/src` bevatten het woord `bijlage` (`grep -rlw bijlage apps/web/src packages/ui/src`, tests meegeteld; deels ruis), `apps/web/src/paginas/DocumentenBijlage.tsx` kiest per mediatype (`application/pdf`), `apps/web/src/paginas/InkoopScanPagina.tsx` bouwt een eigen `<img>` met `object-contain` (13 bestanden in `apps/web/src` bouwen een `<img>`: `grep -rl '&lt;img' apps/web/src`) en `packages/ui/src/componenten/BriefDocument.tsx` toont bijlagen als lijst met alleen namen. Onderscheid: de Bestandskiezer haalt een bestand binnen, de Documentviewer toont het groot; de tegel is de compacte rij van een bestand dat er al is. De voorbeelden zijn neutraal en verzonnen: een bon of factuur is vertrouwelijk.",
  props: [
    ["naam", "string", "Bestandsnaam; lange namen breken af bij een streepje, punt of underscore, nooit buiten de tegel."],
    ["type", "'pdf' | 'afbeelding' | 'xml' | string", "Soort voor het label en het standaardpictogram; bij een afbeelding komt de miniatuur uit `miniatuur`."],
    ["grootte", "number (bytes)", "Wordt getoond zoals `formatGrootte` uit `@boekhouder/ui`: boven 1 kB altijd één decimaal en een harde spatie (`1,3 MB`, `842,0 kB`, `512 B`)."],
    ["miniatuur", "string (url) | undefined", "Optioneel; een `<img alt=\"\" loading=\"lazy\">` van 48 px met `object-cover`. Zonder miniatuur het soortpictogram."],
    ["voortgang", "number 0-100 | undefined", "Bij een waarde een echte `<progress>` met naam en het percentage; zonder waarde geen balk."],
    ["acties", "ReactNode", "Slot voor Openen en Verwijderen; ontbreekt het, dan is de tegel alleen-lezen (zonder schrijfrecht)."],
    ["fout", "string | undefined", "Foutmelding bij een mislukte upload; de tegel krijgt het label *Mislukt* en de actie *Opnieuw proberen*."],
  ],
  staten: [
    staat("PDF zonder miniatuur", wortel(`<div class="${N}pad">${lijst([tegel({ ...A })])}${bar}</div>`), "Een PDF heeft geen paginavoorbeeld: het standaardpictogram met het label PDF. Op 320 px staan de acties onder de naam, vanaf de breedte van een kaart rechts. *Openen* meldt in de statusregel wat er in het product zou gebeuren; *Verwijderen* kan met *Ongedaan maken* worden teruggezet."),
    staat("Afbeelding met miniatuur", wortel(`<div class="${N}pad">${lijst([tegel({ ...B })])}${bar}</div>`), "De miniatuur is een `<img alt=\"\">` van 48 px met `object-fit: cover`; de naam staat al in de tegel, dus de afbeelding zelf is decoratief. Hier neutrale demo-inhoud, nooit een echte bon."),
    staat("Bezig met uploaden", wortel(`<div class="${N}pad">${lijst([tegel({ ...A, staat: "bezig", v: 62 })])}${bar}</div>`), "Een echte `<progress>` met de naam van het bestand en het percentage in tekst, niet alleen kleur. *Annuleren* haalt de tegel weg met een melding in de statusregel."),
    staat("Upload mislukt", wortel(`<div class="${N}pad">${lijst([tegel({ ...A, staat: "fout" })])}${bar}</div>`), "De fout staat in woorden en in een label *Mislukt*, naast de rode rand. *Opnieuw proberen* start de voortgang opnieuw en meldt het resultaat in de statusregel."),
    staat("Lijst van drie bijlagen", wortel(`<div class="${N}breed">${lijst([tegel(A), tegel(B), tegel(C)])}${leeg}${som(lijstA)}${bar}${sjabloon}${voegKnop}</div>`), "Meerdere tegels onder elkaar met een samenvatting die meetelt als er iets wordt verwijderd of toegevoegd (hoogstens zes in dit voorbeeld). Op brede schermen staan de acties rechts van de naam, op een smalle breedte eronder."),
    staat("Telefoonvorm met lange naam", wortel(telefoon(`${lijst([tegel({ ...LANG }), tegel({ ...C, staat: "bezig", v: 40 })])}${bar}`)), "Op 320 px: de miniatuur van 48 px links, de naam breekt af waar het kan, de acties staan onder de naam met aanraakdoelen van 44 px en niets loopt de tegel uit."),
    staat("Alleen lezen", wortel(`<div class="${N}pad">${lijst([tegel({ ...B, lezen: true }), tegel({ ...A, lezen: true })])}${bar}</div>`), "Zonder schrijfrecht ontbreekt *Verwijderen*; alleen *Openen* blijft over. Voorstel: de tegel volgt de rechten van het scherm. De huidige bijlagenlijst (`DocumentenBijlage.tsx`) heeft andere acties (*Opslaan als*, met schrijfrecht ook *Toegang* en *Extern*) en toont versie en tijdstip in de meta; die kunnen als optionele meta en extra acties in het slot komen."),
  ],
  verbeterpunten: [
    "Eén tegel in plaats van een eigen bijlagenrij per scherm: naam, soort en grootte staan nu per plek anders of ontbreken, en de grootte wordt niet overal met dezelfde `formatGrootte` getoond.",
    "Voortgang en fout één keer goed: een echte `<progress>` met naam, een foutmelding in woorden naast de kleur en een vaste actie *Opnieuw proberen*, zodat een mislukte upload overal hetzelfde aanvoelt.",
    "Alleen-lezen en de telefoonvorm vanaf het begin meegenomen: de actieslot volgt de rechten, lange bestandsnamen breken af zonder de tegel uit te rekken en elk aanraakdoel is 44 px; de Bestandskiezer en de Documentviewer blijven aparte componenten.",
  ],
};

export const varianten = [
  variant("Miniatuur kantelt en glanst", wortel(`<div class="${X}kant">${lijst([tegel({ ...B, huisAttr: 'data-im-tilt="14"', attr: "data-im-spot" }), tegel({ ...A, attr: "data-im-spot" })])}${bar}</div>`), "Een lichtglans veegt eenmaal over de miniatuur zodra de tegel in beeld komt en opnieuw bij aanwijzen, focus of tik; de miniatuur kantelt licht mee met de aanwijzer en een zachte lichtvlek volgt de muis over de tegel. Het is een laag over dezelfde tegel; zonder beweging blijft de gewone tegel staan."),
  variant("Voortgangsring om de miniatuur", wortel(`<div class="${X}ring">${lijst([tegel({ ...B, staat: "bezig", v: 62, start: "bezig", eind: 62, i: 0 }), tegel({ ...A, i: 1 }), tegel({ ...C, staat: "fout", i: 2 })])}${bar}</div>`), "De voortgang loopt als een ring om de miniatuur en staat ook als percentage en `<progress>` in de tegel; klaar wordt een groene rand met vinkje, mislukt een rode rand. *Opnieuw afspelen* laat de ring van 0 naar 62 lopen; *Opnieuw proberen* laat de rode tegel naar klaar lopen."),
  variant("Bijlage landt in de lijst", wortel(`<div class="${X}land ${N}breed">${lijst([tegel({ ...A, i: 0 }), tegel({ ...B, i: 1 }), tegel({ ...C, i: 2 })])}${leeg}${som(lijstA)}${bar}${sjabloon}${voegKnop}</div>`), "Tegels schuiven één voor één zacht omhoog de lijst in en krijgen een vinkje als ze klaar zijn. Met *Voorbeeldbijlage toevoegen* landt een nieuwe tegel onderaan de rij, laadt en krijgt zijn vinkje; de samenvatting telt mee."),
  variant("Uitklapbare details per bijlage", wortel(`<div class="${X}uit">${lijst([detailsTegel({ ...A }, [["Soort", "PDF-document"], ["Grootte", fmt(A.bytes)], ["Toegevoegd", "12 oktober 2026"], ["Gekoppeld aan", "Inkoopfactuur INK-2026-0412"]]), detailsTegel({ ...B }, [["Soort", "Afbeelding (PNG)"], ["Grootte", fmt(B.bytes)], ["Toegevoegd", "9 oktober 2026"], ["Gekoppeld aan", "Pakbon leverancier"]])])}${bar}</div>`), "De pijl klapt per tegel een paneel met details open (`aria-expanded` en `aria-controls`); Escape sluit het weer. Het paneel toont een klein neutraal voorbeeld en de kerngegevens, zonder het document groot te openen; dat blijft de Documentviewer."),
  variant("Telefoon: veeg om te verwijderen", wortel(telefoon(`<ul class="${N}lijst" data-bt-lijst aria-label="Bijlagen">${veegTegel({ ...A })}${veegTegel({ ...B })}</ul>${leeg}${bar}`), `${X}veeg`), "Veeg een tegel naar links voor *Verwijderen*, of gebruik de knop met de drie puntjes (ook met toetsenbord en schermlezer; Escape sluit). Na het verwijderen blijft *Ongedaan maken* beschikbaar. De veeg is een extra, nooit de enige route."),
  variant("Mislukt, opnieuw proberen, klaar", wortel(`<div class="${X}herstel">${lijst([tegel({ ...A, staat: "fout", start: "fout" })])}${bar}</div>`), "Een mislukte upload schudt één keer zacht en geeft de actie *Opnieuw proberen*; tijdens het laden pulseert een stip in het label *Bezig* en de balk loopt op, bij klaar knippert de rand eenmaal groen en komt het vinkje. *Opnieuw afspelen* zet de tegel terug naar mislukt."),
  variant("Stapel die zich uitwaaiert", wortel(`<div class="${X}stap" data-bt-uitwrap data-open="0"><button type="button" class="${X}samen" data-bt-uit aria-expanded="false" aria-controls="${X}paneel1">${stapel(lijstA)}<span class="${X}samtxt"><strong data-bt-n>3 bijlagen</strong><span data-bt-gr>${fmt(totaal(lijstA))}</span></span>${chevron}</button><div class="${X}paneel" id="${X}paneel1">${lijst([tegel(A), tegel(B), tegel(C)])}${leeg}</div>${bar}</div>`), "Drie bijlagen als compacte regel met een gestapelde rij miniaturen, handig in een lijst of bij een boeking. Tikken waaiert de stapel uit en toont de volledige tegels eronder; de samenvatting telt mee als er iets wordt verwijderd."),
  variant("Telefoon: raster met selectie", wortel(telefoon(`<div class="${X}selbalk"><span aria-live="polite" data-bt-sel>0 geselecteerd</span><button type="button" class="btn btn-danger" data-bt-weg-sel disabled>Verwijderen</button></div><ul class="${X}rooster" data-bt-lijst aria-label="Bijlagen">${[A, B, C, { ...LANG, naam: "Bon-parkeren-0412.pdf" }].map(kaartMetNaam).join("")}</ul>${leeg}${bar}`, "Bijlagen")), "Op een telefoon een raster met grotere miniaturen en echte selectievakjes van 44 px. Selecteren markeert de kaart en telt mee in de balk; *Verwijderen* haalt alle gekozen bijlagen weg, met *Ongedaan maken* om ze terug te zetten."),
];
