// Kandidaat-component Bestandskiezer (echte <input type="file"> met label-knop, gekozen bestanden, fouten, voortgang).
// Ontwerp, geen implementatie in packages/ui (CLAUDE.md §2.1). Onderscheid: `sleepzones` verplaatst items tussen
// kolommen; de Bestandskiezer haalt een bestand van de computer of telefoon de app in. Niets wordt geboekt.
import { variant, staat } from "../runtime.mjs";

const N = "nw-bestandskiezer-";
const X = "im-x-bestandskiezer-";
let teller = 0;

const nlf = new Intl.NumberFormat("nl-NL", { maximumFractionDigits: 1 });
const fmt = (b) => (b < 1000 ? `${b} B` : b < 1e6 ? `${nlf.format(b / 1e3)} kB` : `${nlf.format(b / 1e6)} MB`);

const kruis = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18"/></svg>`;
const omhoog = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></svg>`;

const SOORT = {
  factuur: { accepteer: ".pdf,application/pdf", max: 10000000, typeNaam: "PDF-bestand", kies: "een PDF", titel: "Inkoopfactuur toevoegen", sleep: "Sleep een PDF hierheen of", knop: "Inkoopfactuur kiezen", hint: "Alleen PDF, hoogstens 10 MB.", meer: false },
  camt: { accepteer: ".xml,text/xml,application/xml", max: 5000000, typeNaam: "CAMT.053-bestand", kies: "een XML-bestand", titel: "Bankafschrift importeren", sleep: "Sleep een CAMT.053-bestand hierheen of", knop: "Bankafschrift kiezen", hint: "CAMT.053 (XML), hoogstens 5 MB per bestand. Je kunt meer bestanden tegelijk kiezen.", meer: true },
};

// Eén bestandsregel. v = voortgang 0-100 (alleen bij een upload), anders ontbreekt de voortgang.
const itemHtml = (b, i = 0, upload = false) => {
  const v = upload ? (b.v ?? 100) : 100;
  const st = upload && v < 100 ? "bezig" : "klaar";
  const e = (b.naam.split(".").pop() || "").toUpperCase().slice(0, 4);
  return `<li class="${N}bestand" data-bk-item data-staat="${st}" data-grootte="${b.grootte}" data-v="${v}" style="--bk-p:${v / 100};--i:${i}"><span class="${N}type" aria-hidden="true"><span>${e}</span></span><span class="${N}bnaam"><span class="${N}bn">${b.naam}</span><span class="${N}bgr">${fmt(b.grootte)}</span></span><span class="${N}pct" data-bk-pct>${upload ? (v < 100 ? `${v}\u00a0%` : "Geladen") : ""}</span><button type="button" class="${N}weg" data-bk-weg aria-label="Verwijder ${b.naam}">${kruis}</button>${upload ? `<progress class="${N}prog" max="100" value="${v}" aria-label="Voortgang van ${b.naam}"></progress>` : ""}</li>`;
};

// De bestandskiezer. `zoneExtra` komt in de zone (bijvoorbeeld een SVG-rand), `voor`/`na` buiten de zone.
const kiezer = (o = {}) => {
  const { soort = "factuur", accepteer = "", typeNaam = "", kies = "", items = [], fouten = [], over = false, upload = false, cls = "", demo = false, zoneExtra = "", zoneAttr = "", voor = "", na = "", som = false, status = "", hint = "" } = o;
  const s = { ...SOORT[soort], ...(accepteer ? { accepteer } : {}), ...(typeNaam ? { typeNaam } : {}), ...(kies ? { kies } : {}) };
  const i = `${N}${++teller}`;
  const lijst = items.map((b, k) => itemHtml(b, k, upload)).join("");
  const tekstLabel = items.length ? (s.meer ? "Meer bestanden toevoegen" : "Ander bestand kiezen") : s.knop;
  return `<div class="${N}wortel ${items.length ? N + "gevuld " : ""}${cls}" data-bk data-accepteer="${s.accepteer}" data-max="${s.max}" data-type-naam="${s.typeNaam}" data-kies="${s.kies}" data-demo="${soort}"${s.meer ? " data-bk-meer" : ""}${upload ? " data-bk-upload" : ""}>
${voor}<div class="${N}zone${over ? " " + N + "over" : ""}" data-bk-zone${zoneAttr}>${zoneExtra}
<span class="${N}ico" aria-hidden="true">${omhoog}</span>
<div class="${N}tekst"><p class="${N}titel"><span class="${N}t-norm">${s.titel}</span><span class="${N}t-over">Laat los om te laden</span></p><p class="${N}sleep">${s.sleep}</p></div>
<input type="file" id="${i}" name="bestand" class="${N}sr" data-bk-synch accept="${s.accepteer}"${s.meer ? " multiple" : ""} aria-describedby="${i}-h ${i}-f"${fouten.length ? ' aria-invalid="true"' : ""}>
<label for="${i}" class="btn btn-secondary ${N}knop" data-bk-label data-leeg="${s.knop}">${tekstLabel}</label>
</div>
<p class="note ${N}hint" id="${i}-h">${hint || s.hint}</p>
<div class="${N}fouten" id="${i}-f" data-bk-fouten role="alert">${fouten.map((f) => `<p>${f}</p>`).join("")}</div>
<ul class="${N}lijst" data-bk-lijst aria-label="Gekozen bestanden">${lijst}</ul>
${som ? `<p class="${N}som" data-bk-som>${items.length ? `${items.filter((b) => (b.v ?? 100) >= 100).length} van ${items.length} geladen · ${fmt(items.reduce((t, b) => t + b.grootte, 0))}` : ""}</p>` : ""}
<p class="note ${N}status" data-bk-status role="status" aria-live="polite">${status}</p>
${na}${demo ? `<button type="button" class="btn btn-text ${N}demo" data-bk-demo>Voorbeeldbestand kiezen</button>` : ""}
</div>`;
};

const fac = { naam: "Factuur-INK-2026-0412.pdf", grootte: 1250000 };
const camt = [
  { naam: "CAMT053-2026-10-01.xml", grootte: 48200 },
  { naam: "CAMT053-2026-10-02.xml", grootte: 51700 },
  { naam: "CAMT053-2026-10-03.xml", grootte: 44900 },
];
const kader = (inhoud, titel = "Nieuwe inkoopfactuur", cls = "") => `<div class="${N}tel ${cls}"><div class="${N}telkop"><strong>${titel}</strong><span class="note">Concept</span></div><div class="${N}telbody">${inhoud}</div></div>`;

const rand = `<svg class="${X}rand" aria-hidden="true" focusable="false"><rect/></svg>`;

export const css = `
.${N}wortel { position: relative; min-width: 0; max-width: 100%; }
.${N}sr { position: absolute; width: 1px; height: 1px; margin: 0; opacity: 0; overflow: hidden; }
.${N}zone { position: relative; display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; min-width: 0; padding: 16px; border: 1.5px dashed var(--outline); border-radius: 10px; background: var(--surface-low); transition: border-color .25s, background-color .25s; }
.${N}ico { flex: none; display: grid; place-items: center; width: 44px; height: 44px; border-radius: 10px; background: var(--info-vlak); border: 1px solid var(--info-rand); color: var(--info-tekst); transition: transform .35s cubic-bezier(.2,.8,.2,1); }
.${N}tekst { flex: 1 1 11rem; min-width: 0; }
.${N}titel { margin: 0; font-weight: 700; overflow-wrap: anywhere; }
.${N}sleep { margin: 2px 0 0; font-size: .85rem; color: var(--on-surface-variant); }
.${N}t-over { display: none; }
.${N}over { border-color: var(--secondary); background: var(--info-vlak); }
.${N}over .${N}t-norm { display: none; } .${N}over .${N}t-over { display: inline; }
.${N}knop { flex: none; max-width: 100%; text-align: center; cursor: pointer; }
.${N}sr:focus-visible + .${N}knop { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${N}sr[aria-invalid="true"] ~ .${N}knop { border-color: var(--error); }
@media (pointer: coarse), (max-width: 599px) { .${N}sleep { display: none; } .${N}knop { flex: 1 1 100%; } }
.${N}tel .${N}sleep { display: none; } .${N}tel .${N}knop { flex: 1 1 100%; }
.${N}hint { margin: 6px 0 0; }
.${N}fouten:empty { display: none; }
.${N}fouten { margin-top: 8px; }
.${N}fouten p { margin: 0 0 6px; padding: 8px 10px; border: 1px solid var(--kritiek-rand); border-radius: 6px; background: var(--kritiek-vlak); color: var(--kritiek-tekst); font-size: .85rem; overflow-wrap: anywhere; }
.${N}fouten p::before { content: "Let op: "; font-weight: 700; }
.${N}lijst { list-style: none; margin: 10px 0 0; padding: 0; }
.${N}lijst:empty { display: none; }
.${N}bestand { display: grid; grid-template-columns: 40px minmax(0, 1fr) auto auto; align-items: center; gap: 4px 6px; margin-bottom: 6px; padding: 6px 2px 6px 6px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); }
.${N}type { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 8px; background: var(--info-vlak); border: 1px solid var(--info-rand); color: var(--info-tekst); font-size: .66rem; font-weight: 700; }
.${N}bnaam { display: flex; flex-direction: column; min-width: 0; }
.${N}bn { overflow-wrap: break-word; word-break: normal; hyphens: manual; font-size: .9rem; }
.${N}bgr { font-size: .76rem; color: var(--on-surface-variant); font-variant-numeric: tabular-nums; }
.${N}pct { font-size: .78rem; color: var(--on-surface-variant); font-variant-numeric: tabular-nums; white-space: nowrap; }
.${N}bestand[data-staat="klaar"] .${N}pct:not(:empty) { color: var(--succes-tekst); font-weight: 600; }
.${N}weg { display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 0; border-radius: 8px; background: transparent; color: var(--on-surface-variant); cursor: pointer; }
.${N}weg:hover { background: var(--surface-container); color: var(--primary); }
.${N}prog { grid-column: 1 / -1; width: 100%; height: 6px; margin: 0 0 4px; border: 0; border-radius: 999px; overflow: hidden; background: var(--surface-container); -webkit-appearance: none; appearance: none; }
.${N}prog::-webkit-progress-bar { background: var(--surface-container); }
.${N}prog::-webkit-progress-value { background: var(--secondary); border-radius: 999px; transition: width .12s linear; }
.${N}prog::-moz-progress-bar { background: var(--secondary); border-radius: 999px; }
.${N}bestand[data-staat="klaar"] .${N}prog { display: none; }
.${N}som { margin: 4px 0 0; font-size: .82rem; color: var(--on-surface-variant); font-variant-numeric: tabular-nums; }
.${N}status { margin: 6px 0 0; min-height: 1.2em; }
.${N}demo { margin-top: 4px; }
.${N}pad { max-width: 520px; }
.${N}tel { width: 100%; max-width: 340px; margin-inline: auto; border: 1px solid var(--outline-variant); border-radius: 20px; background: var(--surface); overflow: hidden; position: relative; }
.${N}telkop .note { white-space: nowrap; }
.${N}telkop { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; padding: 14px 16px 10px; border-bottom: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.${N}telbody { padding: 12px 8px 16px; min-width: 0; }
@media (max-width: 380px) { .${N}pct { font-size: .72rem; } .${N}zone { padding: 12px; } }
@media (prefers-reduced-motion: reduce) { .${X}rand rect, .${X}doc .${N}bestand, .${X}doc .${N}pct::before, .${X}spot .${N}ico::after, .${X}stapel .${N}bestand, .${X}chipszone.${N}schok .${N}zone { animation: none !important; } .${N}zone, .${N}ico { transition: none; } .${N}prog::-webkit-progress-value { transition: none; } }

/* ---- Varianten ---- */
@property --bk-p { syntax: "<number>"; inherits: true; initial-value: 0; }
.${X}vol { width: 100%; min-width: 0; }
/* 1 lopende streeprand */
.${X}marsrand .${N}zone { border-color: transparent; }
.${X}rand { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none; }
.${X}rand rect { x: 1px; y: 1px; width: calc(100% - 2px); height: calc(100% - 2px); rx: 10px; fill: none; stroke: #9db8f2; stroke-width: 1.5; stroke-dasharray: 7 6; transition: stroke .3s; }
.${X}marsrand .${N}zone:focus-within .${X}rand rect { stroke: #316bf3; }
.${X}marsrand .${N}over .${X}rand rect, .${X}marsrand .${N}bezig .${X}rand rect { stroke: #316bf3; animation: ${X}mars 1.1s linear infinite; }
.${X}marsrand .${N}gevuld:not(.${N}bezig) .${X}rand rect { stroke-dasharray: none; stroke: #316bf3; }
@keyframes ${X}mars { to { stroke-dashoffset: -26; } }
/* 2 voortgangsring om het bestandsicoon */
.${X}ring .${N}type { position: relative; width: 44px; height: 44px; border: 0; border-radius: 50%; background: conic-gradient(#316bf3 calc(var(--bk-p) * 360deg), #dce9ff 0); color: var(--info-tekst); transition: --bk-p .12s linear; }
.${X}ring .${N}type > span { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; background: #fff; }
.${X}ring .${N}bestand { grid-template-columns: 44px minmax(0, 1fr) auto auto; }
.${X}ring .${N}prog { display: none; }
.${X}ring .${N}bestand[data-staat="klaar"] .${N}type > span { background: var(--succes-vlak); color: var(--succes-tekst); }
/* 3 document landt met vouwhoek */
.${X}doc .${N}type { width: 34px; height: 42px; margin-left: 3px; border: 0; border-radius: 3px; background: linear-gradient(225deg, #9db8f2 0 7px, transparent 7px), linear-gradient(#fff, #eaf0ff); box-shadow: inset 0 0 0 1px #9db8f2; clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%); align-items: end; padding-bottom: 5px; font-size: .58rem; }
.${X}doc .${N}bestand { animation: ${X}land .6s cubic-bezier(.3,1.4,.5,1) both; grid-template-columns: 40px minmax(0, 1fr) auto auto; }
.${X}doc .${N}bestand[data-staat="klaar"] .${N}pct::before { content: "✓ "; display: inline-block; animation: ${X}pop .5s cubic-bezier(.3,1.6,.5,1) both; }
@keyframes ${X}land { from { opacity: 0; transform: translateY(-16px) scale(.96); } to { opacity: 1; transform: none; } }
@keyframes ${X}pop { from { transform: scale(0); } to { transform: scale(1); } }
/* 4 zacht licht en tillend icoon */
.${X}spot .${N}zone { overflow: hidden; background: var(--surface-low); border-color: #9db8f2; }
.${X}spot .${N}zone:hover, .${X}spot .${N}zone:focus-within { background: radial-gradient(circle 150px at var(--mx, 50%) var(--my, 50%), rgba(49,107,243,.17), transparent 72%), var(--surface-low); }
.${X}spot .${N}zone:focus-within .${N}ico, .${X}spot .${N}over .${N}ico, .${X}spot .${N}gevuld .${N}ico { transform: translateY(-4px); }
.${X}spot .${N}ico::after { content: ""; position: absolute; width: 44px; height: 44px; border-radius: 10px; border: 2px solid #7fa3f5; opacity: 0; }
.${X}spot .${N}ico { position: relative; }
.${X}spot .${N}over .${N}ico::after, .${X}spot .${N}bezig .${N}ico::after { animation: ${X}puls 1.4s cubic-bezier(.2,.8,.2,1) infinite; }
@keyframes ${X}puls { 0% { opacity: .8; transform: scale(1); } 100% { opacity: 0; transform: scale(1.7); } }
/* 5 stapel bestanden met samenvatting */
.${X}stapel .${N}bestand { animation: ${X}in .5s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(var(--i) * 90ms); }
.${X}stapel .${N}prog { display: block !important; height: 4px; background: #dce9ff; }
.${X}stapel .${N}prog::-webkit-progress-value { background: linear-gradient(90deg, #00288e, #316bf3); }
.${X}stapel .${N}bestand[data-staat="klaar"] .${N}prog { opacity: .55; }
.${X}stapel .${N}som { padding: 6px 10px; border: 1px solid var(--info-rand); border-radius: 6px; background: var(--info-vlak); color: var(--info-tekst); }
.${X}stapel .${N}som:empty { display: none; }
@keyframes ${X}in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
/* 6 telefoon: onderlade met drie keuzes (de zone zelf is de lade) */
.${X}lade .${N}telbody { position: relative; height: 330px; overflow: hidden; }
.${X}lade .${N}wortel { position: static; }
.${X}lade .${N}zone { position: absolute; left: 0; right: 0; bottom: 0; z-index: 3; flex-direction: column; align-items: stretch; gap: 4px; padding: 8px 12px 12px; border: 0; border-top: 1px solid var(--outline-variant); border-radius: 18px 18px 0 0; background: var(--surface-lowest); transform: translateY(105%); visibility: hidden; transition: transform .4s cubic-bezier(.2,.8,.2,1), visibility 0s .4s; }
.${X}lade .${N}zone::before { content: ""; display: block; width: 36px; height: 4px; margin: 0 auto 6px; border-radius: 4px; background: var(--outline-variant); }
.${X}lade .${N}ico, .${X}lade .${N}tekst { display: none; }
.${X}lade .${N}knop { order: 2; min-height: 52px; border: 0; justify-content: flex-start; padding: 0 12px; background: transparent; }
.${X}lade .${N}knop:hover { background: var(--surface-low); }
.${X}lade .${N}sr:focus-visible + .${N}knop { outline-offset: -2px; }
.${X}lade .${N}hint { margin-top: 8px; }
.${X}dim { position: absolute; inset: 0; z-index: 2; background: rgba(11,28,48,.32); opacity: 0; visibility: hidden; transition: opacity .3s, visibility 0s .3s; }
.${X}open .${N}zone { transform: none; visibility: visible; transition-delay: 0s; }
.${X}open .${X}dim { opacity: 1; visibility: visible; transition-delay: 0s; }
.${X}optie { order: 1; position: relative; display: flex; align-items: center; min-height: 52px; padding: 0 12px; border-radius: 10px; font-weight: 600; color: var(--primary); cursor: pointer; }
.${X}optie:hover { background: var(--surface-low); }
.${X}optie input { position: absolute; width: 1px; height: 1px; opacity: 0; }
.${X}optie:focus-within { outline: 3px solid var(--secondary); outline-offset: -2px; }
.${X}annuleer { order: 3; width: 100%; }
.${X}open-knop { width: 100%; }
/* 7 typechips en zachte reactie bij een fout */
.${X}chips { display: flex; flex-wrap: wrap; gap: 6px; list-style: none; margin: 0 0 10px; padding: 0; }
.${X}chips li { display: inline-flex; align-items: center; gap: 4px; padding: 3px 10px; border: 1px solid var(--outline-variant); border-radius: 999px; background: var(--surface-lowest); color: var(--on-surface-variant); font-size: .78rem; font-weight: 600; transition: background-color .3s, color .3s, border-color .3s; }
.${X}chips li.${X}raak { background: var(--succes-vlak); color: var(--succes-tekst); border-color: var(--succes-rand); }
.${X}chips li.${X}raak::before { content: "✓"; }
.${X}chipszone.${N}schok .${N}zone { animation: ${X}schok .5s cubic-bezier(.3,.6,.4,1); border-color: var(--error); }
@keyframes ${X}schok { 0%, 100% { transform: none; } 20% { transform: translateX(-4px); } 45% { transform: translateX(3px); } 70% { transform: translateX(-2px); } }
/* 8 stappenspoor */
.${X}spoor { position: relative; display: flex; justify-content: space-between; margin: 12px 0 0; padding: 0; list-style: none; }
.${X}spoor::before, .${X}spoor::after { content: ""; position: absolute; left: 8%; right: 8%; top: 9px; height: 3px; border-radius: 3px; background: var(--surface-high); }
.${X}spoor::after { background: linear-gradient(90deg, #00288e, #316bf3); transform: scaleX(0); transform-origin: left; transition: transform .5s cubic-bezier(.2,.8,.2,1); }
[data-stap="2"] .${X}spoor::after { transform: scaleX(.5); }
[data-stap="3"] .${X}spoor::after { transform: scaleX(1); }
.${X}spoor li { position: relative; z-index: 1; flex: 1; min-width: 0; text-align: center; font-size: .74rem; font-weight: 600; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.${X}spoor li::before { content: ""; display: block; width: 20px; height: 20px; margin: 0 auto 4px; border: 2px solid var(--outline-variant); border-radius: 50%; background: var(--surface-lowest); transition: background-color .3s, border-color .3s; }
.${X}spoor li.${X}klaar { color: var(--primary); }
.${X}spoor li.${X}klaar::before { background: #316bf3; border-color: #316bf3; box-shadow: inset 0 0 0 4px #fff; }
.${X}spoor li[aria-current="step"]::before { border-color: #316bf3; }
@media (max-width: 420px) { .${N}wortel .${N}bestand { grid-template-columns: 44px minmax(0, 1fr) 44px; } .${N}wortel .${N}bestand .${N}type { grid-row: 1 / span 2; } .${N}wortel .${N}bestand .${N}pct { grid-column: 2; grid-row: 2; } .${N}wortel .${N}bestand .${N}weg { grid-column: 3; grid-row: 1 / span 2; } .${N}wortel .${N}bestand .${N}prog { grid-row: 3; } .${N}wortel .${N}bestand .${N}bnaam { grid-column: 2; grid-row: 1; } .${N}wortel .${N}bestand:not(:has(.${N}pct:not(:empty))) .${N}bnaam { grid-row: 1 / span 2; } }
@media (prefers-reduced-motion: reduce) { .${X}lade .${N}zone, .${X}dim, .${X}spoor::after, .${X}spoor li::before, .${X}chips li, .${X}ring .${N}type { transition: none; } }
`;

export const js = `(() => {
  const P = "nw-bestandskiezer-", XP = "im-x-bestandskiezer-";
  const nlf = new Intl.NumberFormat("nl-NL", { maximumFractionDigits: 1 });
  const fmt = (b) => (b < 1000 ? b + " B" : b < 1e6 ? nlf.format(b / 1e3) + " kB" : nlf.format(b / 1e6) + " MB");
  const items = (r) => [...r.querySelectorAll("[data-bk-item]")];
  const wortel = (el) => (el.closest ? el.closest("[data-bk]") : null);
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const ext = (n) => { const m = /\\.([^.]+)$/.exec(n); return m ? m[1].toLowerCase() : ""; };
  const geldig = (r, b) => {
    const tk = (r.dataset.accepteer || "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
    if (!tk.length) return true;
    const n = b.naam.toLowerCase(), t = (b.type || "").toLowerCase();
    return tk.some((k) => (k[0] === "." ? n.endsWith(k) : k.endsWith("/*") ? !!t && t.startsWith(k.slice(0, -1)) : !!t && t === k));
  };
  const meld = (r, regels) => {
    const f = r.querySelector("[data-bk-fouten]");
    if (f) { f.textContent = ""; regels.forEach((t) => f.appendChild(el("p", "", t))); }
    r.querySelectorAll("input[type=file]").forEach((i) => i.setAttribute("aria-invalid", regels.length ? "true" : "false"));
    if (regels.length) { r.classList.remove(P + "schok"); void r.offsetWidth; r.classList.add(P + "schok"); } else r.classList.remove(P + "schok");
  };
  const status = (r, t) => { const s = r.querySelector("[data-bk-status]"); if (s) s.textContent = t; };
  const synch = (r) => {
    const i = r.querySelector("input[data-bk-synch]"); if (!i) return;
    try { const dt = new DataTransfer(); items(r).forEach((li) => { if (li._file) dt.items.add(li._file); }); i.files = dt.files; } catch (e) { /* oudere browser: de lijst blijft leidend */ }
  };
  const bijwerken = (r) => {
    const l = items(r);
    const bezig = l.some((li) => li.dataset.staat === "bezig");
    r.classList.toggle(P + "gevuld", l.length > 0);
    r.classList.toggle(P + "bezig", bezig);
    r.querySelectorAll("[data-bk-label]").forEach((e) => { e.textContent = l.length ? (r.hasAttribute("data-bk-meer") ? "Meer bestanden toevoegen" : "Ander bestand kiezen") : e.dataset.leeg; });
    const klaar = l.filter((li) => li.dataset.staat !== "bezig").length;
    const tot = l.reduce((s, li) => s + Number(li.dataset.grootte || 0), 0);
    r.querySelectorAll("[data-bk-som]").forEach((e) => { e.textContent = l.length ? klaar + " van " + l.length + " geladen \\u00b7 " + fmt(tot) : ""; });
    const sp = r.querySelector("[data-bk-stap]");
    if (sp) {
      let s = 0;
      if (l.length) s = bezig ? (Math.min(...l.map((li) => Number(li.dataset.v || 0))) > 50 ? 2 : 1) : 3;
      r.dataset.stap = String(s);
      [...sp.children].forEach((li, k) => { li.classList.toggle(XP + "klaar", k < s); if (k === Math.max(s - 1, 0) && s > 0) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current"); });
    }
    const exts = l.map((li) => ext(li.querySelector("." + P + "bn").textContent));
    r.querySelectorAll("[data-bk-chip]").forEach((c) => c.classList.toggle(XP + "raak", exts.includes(c.dataset.ext) || (c.dataset.ext === "jpg" && exts.includes("jpeg"))));
  };
  const start = (r, li) => {
    const pct = li.querySelector("[data-bk-pct]"), pr = li.querySelector("progress");
    const stap = 5 + (Number(li.style.getPropertyValue("--i")) % 3) * 3;
    li._t = setInterval(() => {
      const v = Math.min(100, Number(li.dataset.v) + stap);
      li.dataset.v = String(v); li.style.setProperty("--bk-p", String(v / 100));
      if (pr) pr.value = v;
      if (pct) pct.textContent = v < 100 ? v + "\u00a0%" : "Geladen";
      if (v >= 100) { clearInterval(li._t); li.dataset.staat = "klaar"; if (items(r).every((x) => x.dataset.staat === "klaar")) status(r, "Alles is geladen. Er is nog niets geboekt."); }
      bijwerken(r);
    }, 110);
  };
  const maakItem = (r, b, k) => {
    const up = r.hasAttribute("data-bk-upload");
    const li = el("li", P + "bestand"); li.setAttribute("data-bk-item", "");
    li.dataset.staat = up ? "bezig" : "klaar"; li.dataset.grootte = String(b.grootte); li.dataset.v = up ? "0" : "100";
    li.style.setProperty("--bk-p", up ? "0" : "1"); li.style.setProperty("--i", String(k));
    li._file = b.file || null;
    const type = el("span", P + "type"); type.setAttribute("aria-hidden", "true"); type.appendChild(el("span", "", ext(b.naam).toUpperCase().slice(0, 4)));
    const nm = el("span", P + "bnaam"); nm.appendChild(el("span", P + "bn", b.naam)); nm.appendChild(el("span", P + "bgr", fmt(b.grootte)));
    const pct = el("span", P + "pct", up ? "0\u00a0%" : ""); pct.setAttribute("data-bk-pct", "");
    const weg = el("button", P + "weg"); weg.type = "button"; weg.setAttribute("data-bk-weg", ""); weg.setAttribute("aria-label", "Verwijder " + b.naam);
    weg.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    li.append(type, nm, pct, weg);
    if (up) { const p = el("progress", P + "prog"); p.max = 100; p.value = 0; p.setAttribute("aria-label", "Voortgang van " + b.naam); li.appendChild(p); }
    return li;
  };
  const wis = (r) => { items(r).forEach((li) => { clearInterval(li._t); li.remove(); }); };
  const voeg = (r, lijst) => {
    const meer = r.hasAttribute("data-bk-meer"), max = Number(r.dataset.max || 0), fouten = [], goed = [];
    for (const b of lijst) {
      if (!geldig(r, b)) fouten.push(b.naam + " is geen " + (r.dataset.typeNaam || "geldig bestand") + ". Kies " + (r.dataset.kies || "een ander bestand") + ".");
      else if (max && b.grootte > max) fouten.push(b.naam + " is " + fmt(b.grootte) + "; het maximum is " + fmt(max) + ".");
      else goed.push(b);
    }
    if (!meer && goed.length > 1) { fouten.push("Er kan maar één bestand tegelijk worden gekozen; " + goed[0].naam + " is gebruikt."); goed.length = 1; }
    if (goed.length) {
      if (!meer) wis(r);
      const ul = r.querySelector("[data-bk-lijst]"); const begin = items(r).length;
      goed.forEach((b, k) => { const li = maakItem(r, b, begin + k); ul.appendChild(li); if (r.hasAttribute("data-bk-upload")) start(r, li); });
    }
    meld(r, fouten); synch(r); bijwerken(r);
    status(r, goed.length ? (goed.length === 1 ? "1 bestand gekozen: " + goed[0].naam : goed.length + " bestanden gekozen") : fouten.length ? "Er is geen bestand toegevoegd" : "");
    r.classList.remove(XP + "open"); const lk = r.querySelector("[data-bk-lade]"); if (lk) lk.setAttribute("aria-expanded", "false");
  };
  const DEMO = {
    factuur: { ok: [{ naam: "Factuur-INK-2026-0412.pdf", grootte: 1250000 }], fout: [{ naam: "Offerte-Groenhart.docx", grootte: 48000 }, { naam: "Scan-pakbon.pdf", grootte: 14200000 }] },
    camt: { ok: [{ naam: "CAMT053-2026-10-01.xml", grootte: 48200 }, { naam: "CAMT053-2026-10-02.xml", grootte: 51700 }, { naam: "CAMT053-2026-10-03.xml", grootte: 44900 }], fout: [{ naam: "Afschrift-oktober.xlsx", grootte: 23000 }] },
  };
  const demo = (r, soort) => { if (soort !== "fout") wis(r); voeg(r, (DEMO[r.dataset.demo] || DEMO.factuur)[soort || "ok"]); };
  const bestanden = (fl) => [...fl].map((f) => ({ naam: f.name, grootte: f.size, type: f.type, file: f }));
  const lade = (r, open) => {
    const k = r.querySelector("[data-bk-lade]"); if (!k) return;
    r.classList.toggle(XP + "open", open); k.setAttribute("aria-expanded", String(open));
    if (open) setTimeout(() => { const i = r.querySelector("[data-bk-zone] input[type=file]"); if (i) i.focus({ preventScroll: true }); }, 0); else k.focus({ preventScroll: true });
  };
  document.addEventListener("change", (e) => {
    const t = e.target, r = t instanceof HTMLInputElement && t.type === "file" ? wortel(t) : null;
    if (r && t.files && t.files.length) voeg(r, bestanden(t.files));
  });
  const zone = (e) => (e.target.closest ? e.target.closest("[data-bk-zone]") : null);
  const heeftBestanden = (e) => e.dataTransfer && [...(e.dataTransfer.types || [])].includes("Files");
  document.addEventListener("dragover", (e) => { const z = zone(e); if (z && heeftBestanden(e)) { e.preventDefault(); z.classList.add(P + "over"); } });
  document.addEventListener("dragleave", (e) => { const z = zone(e); if (z && !z.contains(e.relatedTarget)) z.classList.remove(P + "over"); });
  document.addEventListener("drop", (e) => { const z = zone(e); if (!z) return; e.preventDefault(); z.classList.remove(P + "over"); const r = wortel(z); if (r && e.dataTransfer.files.length) voeg(r, bestanden(e.dataTransfer.files)); });
  document.addEventListener("click", (e) => {
    const t = e.target.closest ? e.target.closest("[data-bk-weg],[data-bk-demo],[data-bk-lade],[data-bk-sluit]") : null;
    if (!t) return;
    const r = wortel(t); if (!r) return;
    if (t.hasAttribute("data-bk-weg")) {
      const li = t.closest("[data-bk-item]"), naam = li.querySelector("." + P + "bn").textContent;
      clearInterval(li._t); li.remove(); meld(r, []); synch(r); bijwerken(r); status(r, naam + " is verwijderd");
      const i = r.querySelector("input[data-bk-synch]"); if (i) i.focus({ preventScroll: true });
    } else if (t.hasAttribute("data-bk-demo")) demo(r, t.getAttribute("data-bk-demo") || "ok");
    else if (t.hasAttribute("data-bk-lade")) lade(r, t.getAttribute("aria-expanded") !== "true");
    else lade(r, false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const r = e.target.closest ? e.target.closest("[data-bk]") : null;
    if (r && r.classList.contains(XP + "open")) { e.preventDefault(); lade(r, false); }
  });
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll("[data-bk]").forEach((r) => { wis(r); meld(r, []); r.classList.remove(XP + "open"); synch(r); bijwerken(r); demo(r, "ok"); });
  });
})();`;

export const sectie = {
  titel: "Bestandskiezer",
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/Bestandskiezer.tsx",
  exports: ["Bestandskiezer"],
  doel: "Een bestand van de computer of telefoon in de app halen met een gewone `Knop`: de knop opent een verborgen `<input type=\"file\">`. Gebouwd in packages/ui (COMPONENT-STANDAARD-1, 30-11-2026) als de *knopvariant*: alle props van `Knop` (`variant`, `icoon`, `alleenIcoon`, `bezig`, `breed`, `aria-label`, enz.), plus `accept`, `capture` (camera), `multiple` en `onKies(bestanden)`. Alleen de knop is focusbaar en heeft de naam; het veld zit buiten de tabvolgorde en de toegankelijkheidsboom en wordt na elke keuze geleegd, zodat hetzelfde bestand opnieuw gekozen kan worden. Gebruikt in `apps/mobiel/src/Werkbonnen.tsx` (Foto maken, Foto kiezen), `apps/web/src/paginas/RapportbouwerPagina.tsx`, `apps/web/src/paginas/PraktijkVoorstelKaart.tsx` en `apps/web/src/gemeenschap/organisatie/AanbodStap.tsx`. De controle op type en grootte en de foutmelding blijven bij de aanroeper. De overige staten hieronder (sleepgebied, lijst met gekozen bestanden, fouten, voortgang) zijn het **vervolgontwerp** en nog niet gebouwd; de overige bestanden met een eigen `type=\"file\"` (sleepgebieden, een label als knop) volgen daarmee. Bestandskiezer boekt niets. Niet te verwarren met `sleepzones` (items tussen kolommen verplaatsen) of `zoekkeuze`.",
  props: [
    ["children", "ReactNode", "De tekst op de knop (\"Foto kiezen\"); bij `alleenIcoon` ontbreekt hij en vraagt `aria-label` een naam."],
    ["onKies", "(bestanden: File[]) => void", "De gekozen bestanden als gewone lijst, nooit leeg; bij annuleren van het kiesvenster niet aangeroepen."],
    ["accept", "string", "Toegestane typen zoals het native `accept` (\"image/jpeg,image/png\", \".pdf\"); alleen een hint, controle in code blijft bij de aanroeper."],
    ["capture", 'boolean | "user" | "environment"', "Telefoon: opent direct de camera (`environment` is de achtercamera)."],
    ["multiple", "boolean", "Meer dan één bestand tegelijk."],
    ["disabled / bezig", "boolean", "Zetten de knop én het verborgen veld uit."],
    ["(alle Knop-props)", "KnopProps", "`variant`, `icoon`, `alleenIcoon`, `breed`, `badge`, `className`, enz., ongewijzigd doorgegeven."],
    ["ref", "BestandskiezerHandvat", "`knop` (voor focus) en `open()` (opent het kiesvenster zonder klik)."],
  ],
  staten: [
    staat("Knop (gebouwd)", `<div class="${N}pad"><button type="button" class="btn btn-secondary">Foto kiezen</button><p class="note">Een gewone knop; het bestandsveld is verborgen en niet bereikbaar met Tab.</p></div>`, "De knopvariant uit packages/ui: Tab zet de focus op de knop, Enter of spatie opent het kiesvenster. Het component zelf toont geen bestandsnaam of fout; dat doet de aanroeper."),
    staat("Camera en galerij (telefoon)", `<div class="${N}pad" style="display:flex;flex-direction:column;gap:8px;max-width:320px"><button type="button" class="btn btn-primary">Foto maken</button><button type="button" class="btn btn-secondary">Foto kiezen</button></div>`, "Twee knoppen: de eerste met `capture=\"environment\"` opent de camera, de tweede de galerij; zoals in de werkbon van de mobiele app."),
    staat("Leeg", `<div class="${N}pad">${kiezer({ soort: "factuur" })}</div>`, "Een echte bestandskiezer: Tab zet de focus op de knop, Enter of spatie opent het venster. Probeer een bestand te slepen of te kiezen; een PDF wordt getoond, een ander type geeft een fout."),
    staat("Boven het sleepgebied", `<div class="${N}pad">${kiezer({ soort: "factuur", over: true })}</div>`, "Tijdens het slepen kleurt de zone blauw en zegt de tekst \"Laat los om te laden\"; de kleur is niet de enige aanwijzing."),
    staat("Eén bestand gekozen", `<div class="${N}pad">${kiezer({ soort: "factuur", items: [fac], status: "1 bestand gekozen: Factuur-INK-2026-0412.pdf" })}</div>`, "Naam en grootte staan in beeld; de knop wordt \"Ander bestand kiezen\" en elke regel heeft een verwijderknop."),
    staat("Meerdere bankafschriften", `<div class="${N}pad">${kiezer({ soort: "camt", items: camt, status: "3 bestanden gekozen", som: true })}</div>`, "Bij meerdere bestanden komen nieuwe bestanden erbij; de samenvatting telt bestanden en totale grootte."),
    staat("Fout: type en grootte", `<div class="${N}pad">${kiezer({ soort: "factuur", fouten: ["Offerte-Groenhart.docx is geen PDF-bestand. Kies een PDF.", "Scan-pakbon.pdf is 14,2 MB; het maximum is 10 MB."], status: "Er is geen bestand toegevoegd" })}</div>`, "De melding noemt het bestand, de reden en wat te doen; de knop krijgt een rode rand en aria-invalid."),
    staat("Uploaden met voortgang", `<div class="${N}pad">${kiezer({ soort: "factuur", upload: true, items: [{ ...fac, v: 62 }], status: "1 bestand gekozen: Factuur-INK-2026-0412.pdf" })}</div>`, "Een echte voortgangsbalk (progress-element) met een naam; de live-regio meldt pas \"Alles is geladen\" als de laatste klaar is, niet bij elk procent."),
    staat("Telefoonvorm", kader(kiezer({ soort: "factuur" }), "Nieuwe inkoopfactuur"), "Op een telefoon geen sleeptekst en een knop over de volle breedte; zie ook de variant met de onderlade voor Foto maken."),
  ],
  verbeterpunten: [
    "Vervolg op de knopvariant: de overige `type=\"file\"`-bouwsels (sleepgebieden in `BankImportPagina` en `DossierSamensteller`, een label als knop in `DocumentVerzenden` en `SjabloonEditor`, een los veld in `SleutelKaart`) omzetten, met `accept`-controle in code, grootte en foutmeldingen op één plek.",
    "Toetsenbord en schermlezer één keer goed: alleen de knop (of het sleepgebied) is focusbaar en draagt de naam, het verborgen `<input type=\"file\">` zit buiten de focusvolgorde, de foutmelding staat in `role=\"alert\"` en de voortgang is een `<progress>`.",
    "Een gedeelde telefoonvorm met camera (`capture`) en een gedeeld venster voor \"verkeerd type\" en \"te groot\", zodat scannen en uploaden overal hetzelfde aanvoelen; `sleepzones` blijft voor het verplaatsen van items.",
  ],
};

export const varianten = [
  variant("Lopende streeprand", `<div class="${X}vol ${X}marsrand"><div class="${N}pad">${kiezer({ soort: "factuur", zoneExtra: rand, upload: true, demo: true })}</div></div>`, "De stippelrand loopt zolang het bestand wordt geladen en bij slepen of focus, en wordt een gesloten lijn zodra het bestand er is."),
  variant("Voortgangsring om het bestandsicoon", `<div class="${X}vol ${X}ring"><div class="${N}pad">${kiezer({ soort: "factuur", upload: true, items: [{ ...fac, v: 62 }], demo: true })}</div></div>`, "Het type-icoon is een ring die meegroeit met de voortgang en groen wordt als het bestand klaar is; het percentage staat ook als tekst."),
  variant("Document landt met vouwhoek", `<div class="${X}vol ${X}doc"><div class="${N}pad">${kiezer({ soort: "factuur", upload: true, items: [fac], demo: true })}</div></div>`, "Het gekozen bestand verschijnt als klein document met een vouwhoek dat zacht neerkomt; bij klaar tekent een vinkje zich in de status."),
  variant("Zacht licht en tillend icoon", `<div class="${X}vol ${X}spot"><div class="${N}pad">${kiezer({ soort: "factuur", zoneAttr: " data-im-spot", demo: true })}</div></div>`, "Een lichte gloed volgt de aanwijzer in de zone; bij focus, slepen of laden tilt het icoon en gaat er een rustige puls vanaf."),
  variant("Stapel bankafschriften met samenvatting", `<div class="${X}vol ${X}stapel"><div class="${N}pad">${kiezer({ soort: "camt", upload: true, items: camt, som: true, demo: true })}</div></div>`, "Meerdere CAMT.053-bestanden komen na elkaar binnen, elk met een dunne eigen voortgangsbalk; boven staat hoeveel er klaar zijn en de totale grootte."),
  variant("Telefoon: onderlade met drie keuzes", `<div class="${X}vol ${X}lade">${kader(
    kiezer({
      soort: "factuur",
      accepteer: ".pdf,application/pdf,image/jpeg,image/png",
      typeNaam: "PDF of foto",
      kies: "een PDF of een foto",
      zoneExtra: `<label class="${X}optie">Foto maken<input type="file" accept="image/*" capture="environment" aria-label="Foto maken van de factuur"></label><button type="button" class="btn btn-text ${X}annuleer" data-bk-sluit>Annuleren</button>`,
      voor: `<button type="button" class="btn btn-primary ${X}open-knop" data-bk-lade aria-expanded="false">Bijlage toevoegen</button><div class="${X}dim" data-bk-sluit aria-hidden="true"></div>`,
    }),
    "Nieuwe inkoopfactuur",
  )}</div>`, "Een knop opent een lade van onderen met Foto maken (de camera), Bestand kiezen en Annuleren; Esc, Annuleren of een tik naast de lade sluit hem en zet de focus terug. Telefoonvorm."),
  variant("Typechips en zachte reactie bij een fout", `<div class="${X}vol"><div class="${N}pad">${kiezer({ soort: "factuur", cls: `${X}chipszone`, voor: `<ul class="${X}chips" aria-label="Toegestane bestandstypen"><li data-bk-chip data-ext="pdf">PDF</li><li data-bk-chip data-ext="jpg">JPG</li><li data-bk-chip data-ext="png">PNG</li></ul>`, accepteer: ".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png", typeNaam: "PDF of foto", kies: "een PDF, JPG of PNG", hint: "PDF, JPG of PNG, hoogstens 10 MB.", demo: true, na: `<button type="button" class="btn btn-text" data-bk-demo="fout">Voorbeeld met fout</button>` })}</div></div>`, "Chips tonen welk type is gekozen (groen met vinkje). Bij een verkeerd type of een te groot bestand trilt de zone kort en komt de melding."),
  variant("Telefoon: stappenspoor", `<div class="${X}vol">${kader(kiezer({ soort: "camt", upload: true, items: [], demo: true, na: `<ol class="${X}spoor" data-bk-stap aria-label="Voortgang van het importeren"><li>Gekozen</li><li>Controle</li><li>Klaar</li></ol>` }), "Bankafschrift importeren")}</div>`, "Een spoor met drie stappen (Gekozen, Controle, Klaar) vult zich met de voortgang; de actieve stap draagt aria-current. Er wordt niets geboekt. Telefoonvorm."),
];
