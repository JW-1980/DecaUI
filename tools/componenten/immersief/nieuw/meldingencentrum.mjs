// Kandidaat-component Meldingenbel en -centrum: vijf (zes) toestanden en acht immersieve varianten.
// Ontwerpverkenning (status ONTWERP), geen implementatie in packages/ui (CLAUDE.md §2.1).
import { variant, staat } from "../runtime.mjs";

const P = "nw-meldingencentrum-";
const X = "im-x-meldingencentrum-";

const BEL = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>`;

const belLabel = (n, blok) =>
  n > 0 ? `Meldingen: ${n > 99 ? "99+" : n} ongelezen${n > 99 ? ` (precies ${n})` : ""}${blok ? `, waarvan ${blok} blokkerend` : ""}` : "Meldingen: geen ongelezen meldingen";

/** De bel: knop met teller (de teller is aria-hidden; het getal staat in de toegankelijke naam). */
const bel = ({ n = 0, blok = 0, open = null, ctl = "", cls = "", attr = "", teller = "" } = {}) =>
  `<button type="button" class="${P}bel ${cls}" aria-label="${belLabel(n, blok)}" data-aantal="${n}" data-blok="${blok}"${
    open === null ? "" : ` aria-expanded="${open}" aria-haspopup="dialog"`
  }${ctl ? ` aria-controls="${ctl}"` : ""} ${attr}>${BEL}${
    teller || (n > 0 ? `<span class="${P}teller${blok ? ` ${P}kritiek` : ""}" aria-hidden="true">${n > 99 ? "99+" : n}</span>` : "")
  }</button>`;

const balk = (rechts, cls = "") =>
  `<div class="${P}balk ${cls}"><span class="${P}merk">Studio Veld B.V.</span><span class="${P}rechts">${rechts}<span class="${P}avatar" aria-hidden="true">JV</span></span></div>`;

const ERNST = {
  blokkerend: ["kritiek", "✕", "Blokkerend"],
  actie: ["aandacht", "!", "Actie nodig"],
  aandacht: ["info", "i", "Aandacht"],
  info: ["neutraal", "•", "Info"],
};

const binnen = ({ e, titel, ctx = "", tijd, nieuw = false, actie = "", extra = "" }) => {
  const [toon, sym, label] = ERNST[e];
  return `<div class="${P}tekst"><p class="${P}regel"><span class="badge badge-${toon}"><span aria-hidden="true">${sym}</span>${label}</span><strong class="${P}titel">${titel}</strong></p>${
    ctx ? `<p class="${P}ctx">${ctx}</p>` : ""
  }${extra}${actie ? `<div class="${P}acties">${actie}</div>` : ""}</div><span class="${P}meta"><time>${tijd}</time>${
    nieuw ? `<span class="${P}dot"><span class="sr-only">ongelezen</span></span>` : ""
  }</span>`;
};
const item = (o, cls = "", attr = "") => `<li class="${P}item${o.nieuw ? ` ${P}nieuw` : ""} ${cls}" ${attr}>${binnen(o)}</li>`;

const knop = (soort, tekst, attr = "") => `<button type="button" class="btn btn-${soort} ${P}knop" ${attr}>${tekst}</button>`;
const termijn = `<div class="${P}termijn"><span class="${P}balkje" aria-hidden="true"><span></span></span><span>Nog 5 dagen <span class="sr-only">van het tijdvak van 30 dagen</span></span></div>`;

// Verzonnen voorbeeldmeldingen.
const M = {
  btw: (o = {}) => ({ e: "actie", titel: "Btw-aangifte oktober 2026 indienen", ctx: "Uiterlijk 30-11-2026 · te betalen €&nbsp;4.812,40", tijd: "09:12", nieuw: true, extra: termijn, actie: knop("primary", "Aangifte openen"), ...o }),
  bank: (o = {}) => ({ e: "aandacht", titel: "3 bankmutaties wachten op een boeking", ctx: "Zakelijke rekening ··4821", tijd: "08:40", nieuw: true, actie: knop("secondary", "Bekijken"), ...o }),
  betaald: (o = {}) => ({ e: "info", titel: "Factuur 2026-0142 is betaald", ctx: "Bakkerij De Molen · €&nbsp;1.234,56", tijd: "07:55", ...o }),
  icp: (o = {}) => ({ e: "blokkerend", titel: "Opgaaf ICP wijkt af van rubriek 3b", ctx: "Verschil €&nbsp;312,00 · indienen geblokkeerd tot het klopt", tijd: "16:20", nieuw: true, ...o }),
  backup: (o = {}) => ({ e: "info", titel: "Back-up voltooid", ctx: "Lokaal en versleuteld · 48 MB", tijd: "23:00", ...o }),
  versie: (o = {}) => ({ e: "info", titel: "Versie 3.14 is beschikbaar", ctx: "Bijwerken gebeurt pas na uw klik", tijd: "ma 23-11", ...o }),
};

const groep = (dag, items, extra = "") => `<h5 class="${P}dag">${dag}${extra}</h5><ul class="${P}lijst">${items}</ul>`;
const kop = (id, n, rechts = knop("text", "Alles gelezen")) =>
  `<div class="${P}kop"><h4 id="${id}-t">Meldingen <span class="${P}aantal">${n ? `${n} ongelezen` : "alles gelezen"}</span></h4>${rechts}</div>`;
const voet = `<a class="${P}voet" href="#meldingencentrum">Alle meldingen bekijken <span aria-hidden="true">→</span></a>`;

const standaardLijst = (o = {}) =>
  groep("Vandaag", item(M.btw(o.btw)) + item(M.bank(o.bank)) + item(M.betaald())) + groep("Gisteren", item(M.icp()) + item(M.backup()));

/* ---------------------------------------------------------------- CSS */
export const css = `
.${P}balk { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-width: 0; min-height: 52px; padding: 4px 6px 4px 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
.${P}merk { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 600; font-size: .86rem; }
.${P}rechts { display: inline-flex; align-items: center; gap: 4px; flex: none; }
.${P}avatar { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 50%; background: var(--surface-container); color: var(--primary); font-size: .72rem; font-weight: 700; }
.${P}bel { position: relative; display: inline-grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 0; border-radius: 8px; background: transparent; color: var(--on-surface-variant); cursor: pointer; }
.${P}bel:hover { background: var(--surface-low); color: var(--on-surface); }
.${P}bel[aria-expanded="true"] { background: var(--surface-container); color: var(--primary); }
.${P}bel:focus-visible, .${P}focus { outline: 3px solid var(--secondary); outline-offset: 1px; }
.${P}teller { position: absolute; top: 3px; right: 2px; min-width: 20px; height: 20px; padding: 0 5px; border: 2px solid var(--surface-lowest); border-radius: 999px; background: var(--primary); color: #fff; font-size: .68rem; font-weight: 700; line-height: 16px; text-align: center; font-variant-numeric: tabular-nums; }
.${P}teller.${P}kritiek { background: var(--kritiek-tekst); }
.${P}rij { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
.${P}app { display: flex; flex-direction: column; align-items: flex-end; gap: 8px; min-width: 0; width: 100%; }
.${P}app > .${P}balk { align-self: stretch; }
.${P}paneel { width: min(100%, 380px); min-width: 0; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface-lowest); overflow: hidden; text-align: left; }
.${P}kop { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 8px; padding: 6px 6px 6px 14px; border-bottom: 1px solid var(--outline-variant); }
.${P}kop h4 { margin: 0; font-size: .95rem; display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 8px; }
.${P}aantal { color: var(--on-surface-variant); font-size: .78rem; font-weight: 500; }
.${P}knop { min-height: 44px; padding: 0 12px; font-size: .84rem; }
.${P}dag { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 0; padding: 6px 14px; background: var(--surface-low); border-bottom: 1px solid var(--outline-variant); color: var(--on-surface-variant); font-size: .7rem; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }
.${P}lijst { list-style: none; margin: 0; padding: 0; }
.${P}item { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 10px; padding: 10px 14px; border-bottom: 1px solid var(--outline-variant); }
.${P}lijst:last-child > .${P}item:last-child { border-bottom: 0; }
.${P}nieuw { background: #f7f9ff; }
.${P}tekst { min-width: 0; }
.${P}regel { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; margin: 0; }
.${P}titel { font-size: .87rem; font-weight: 500; overflow-wrap: anywhere; }
.${P}nieuw .${P}titel { font-weight: 700; }
.${P}ctx { margin: 2px 0 0; color: var(--on-surface-variant); font-size: .78rem; overflow-wrap: anywhere; }
.${P}acties { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
.${P}meta { display: flex; flex-direction: column; align-items: flex-end; gap: 6px; color: var(--on-surface-variant); font-size: .74rem; white-space: nowrap; }
.${P}dot { width: 8px; height: 8px; border-radius: 50%; background: var(--primary); }
.${P}termijn { display: flex; align-items: center; gap: 8px; margin-top: 6px; color: var(--aandacht-tekst); font-size: .76rem; font-weight: 600; }
.${P}balkje { flex: 1 1 auto; max-width: 140px; height: 6px; border-radius: 3px; background: var(--aandacht-vlak); border: 1px solid var(--aandacht-rand); overflow: hidden; }
.${P}balkje > span { display: block; height: 100%; background: var(--aandacht-tekst); transform-origin: left; transform: scaleX(.833); }
.${P}voet { display: flex; align-items: center; justify-content: center; gap: 6px; min-height: 44px; border-top: 1px solid var(--outline-variant); font-weight: 600; font-size: .85rem; text-decoration: none; }
.${P}voet:hover { background: var(--surface-low); }
.${P}inhoud { padding: 14px; display: flex; flex-direction: column; gap: 10px; align-items: flex-start; }
.${P}tel { position: relative; width: min(100%, 340px); min-width: 0; border: 1px solid var(--outline-variant); border-radius: 22px; background: var(--surface-lowest); overflow: hidden; }
.${P}tel-kop { display: flex; align-items: center; gap: 4px; min-height: 56px; padding: 6px 6px 6px 4px; border-bottom: 1px solid var(--outline-variant); }
.${P}tel-kop h4 { flex: 1; margin: 0; font-size: 1rem; min-width: 0; }
.${P}terug { display: grid; place-items: center; width: 44px; height: 44px; border: 0; border-radius: 8px; background: transparent; color: var(--primary); font-size: 1.5rem; cursor: pointer; }
.${P}tel .${P}item { padding: 12px 14px; }
.${P}tel .${X}veeg { padding: 0; }
.${P}tel > .${P}lijsten { max-height: 420px; overflow: auto; overscroll-behavior: contain; }
`
  /* ------------------------------------------------------------ varianten */ +
  `
.${X}zwaai svg { transform-origin: 50% 3px; animation: ${X}zwaai 1.2s cubic-bezier(.2,.8,.2,1) both; }
.${X}zwaai .${P}teller { animation: ${X}pop .5s cubic-bezier(.2,.8,.2,1) .15s both; }
@keyframes ${X}zwaai { 0% { transform: rotate(0); } 15% { transform: rotate(14deg); } 35% { transform: rotate(-10deg); } 55% { transform: rotate(6deg); } 75% { transform: rotate(-3deg); } 100% { transform: rotate(0); } }
@keyframes ${X}pop { from { transform: scale(.3); opacity: 0; } to { transform: scale(1); opacity: 1; } }
.${X}stapel { display: flex; flex-direction: column; align-items: flex-end; gap: 10px; width: 100%; min-width: 0; }
.${X}stapel > .${P}balk { align-self: stretch; }
.${X}peek { max-width: min(100%, 300px); min-height: 22px; margin: 0; padding: 8px 12px; border: 1px solid var(--info-rand); border-radius: 10px; background: linear-gradient(135deg, #fff, #eef3ff); color: var(--on-surface); font-size: .8rem; opacity: 0; transform: translateY(-6px) scale(.98); transform-origin: top right; transition: opacity .35s ease, transform .45s cubic-bezier(.2,.8,.2,1); overflow-wrap: anywhere; }
.${X}peek.im-aan { opacity: 1; transform: none; }
.${X}pop { position: relative; visibility: hidden; opacity: 0; transform: translateY(-8px) scale(.97); transform-origin: calc(100% - 60px) 0; transition: opacity .25s ease, transform .4s cubic-bezier(.2,.8,.2,1), visibility 0s linear .4s; box-shadow: 0 18px 40px -24px rgba(0,40,142,.45); }
.${X}pop::before { content: ""; position: absolute; inset: 0 0 auto; height: 2px; background: linear-gradient(90deg, #00288e, #316bf3, #7c3aed); z-index: 1; }
.${X}pop.im-open { visibility: visible; opacity: 1; transform: none; transition-delay: 0s; }
.${X}pop.im-open .${P}item { animation: ${X}in .45s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(var(--i, 0) * 55ms + 80ms); }
@keyframes ${X}in { from { opacity: 0; transform: translateY(6px); } }
@property --${X}p { syntax: "<number>"; inherits: false; initial-value: 0; }
.${X}ring { --${X}p: 83.3; position: relative; flex: none; display: grid; place-items: center; width: 64px; height: 64px; border-radius: 50%; background: conic-gradient(#b45309 calc(var(--${X}p) * 1%), var(--aandacht-vlak) 0); animation: ${X}ring 1.4s cubic-bezier(.2,.8,.2,1) both; }
.${X}ring::before { content: ""; position: absolute; inset: 6px; border-radius: 50%; background: var(--surface-lowest); }
.${X}ring > span { position: relative; text-align: center; line-height: 1; font-weight: 700; color: var(--aandacht-tekst); font-size: 1.15rem; }
.${X}ring small { display: block; font-size: .62rem; font-weight: 600; }
@keyframes ${X}ring { from { --${X}p: 0; } }
.${X}pin { display: flex; gap: 12px; align-items: center; padding: 14px; border-bottom: 1px solid var(--outline-variant); background: linear-gradient(135deg, #fffdf7, #fff 55%, #f5f8ff); }
.${X}pin h5 { margin: 0; font-size: .9rem; }
.${X}pin p { margin: 2px 0 0; font-size: .78rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.${X}pin > div { min-width: 0; }
.${X}status { margin: 0; padding: 0 14px; font-size: .78rem; color: var(--succes-tekst); min-height: 0; }
.${X}status:not(:empty) { padding: 8px 14px; border-bottom: 1px solid var(--outline-variant); }
.${X}scroll { max-height: 300px; overflow: auto; overscroll-behavior: contain; }
.${X}scroll .${P}dag { position: sticky; top: 0; z-index: 3; background: rgba(239,244,255,.94); }
.${X}tijd { position: relative; }
.${X}tijd::before { content: ""; position: absolute; left: 21px; top: 0; bottom: 0; width: 2px; background: linear-gradient(#316bf3, #c4d4fb); z-index: 1; transform-origin: top; animation: ${X}lijn .9s cubic-bezier(.2,.8,.2,1) both; }
.${X}tijd .${P}item { position: relative; padding-left: 40px; border-bottom: 0; }
.${X}tijd .${P}item::before { content: ""; position: absolute; left: 16px; top: 15px; width: 12px; height: 12px; border-radius: 50%; border: 2px solid #316bf3; background: var(--surface-lowest); box-sizing: border-box; z-index: 2; animation: ${X}pop .4s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(var(--i, 0) * 90ms + 200ms); }
.${X}tijd .${P}nieuw::before { background: #316bf3; box-shadow: 0 0 0 4px rgba(49,107,243,.15); }
@keyframes ${X}lijn { from { transform: scaleY(0); } }
.${P}dag .${X}dagknop { min-height: 36px; padding: 0 10px; border: 1px solid var(--outline-variant); border-radius: 999px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-size: .72rem; letter-spacing: 0; text-transform: none; cursor: pointer; position: relative; }
.${X}dagknop::after { content: ""; position: absolute; inset: -4px; }
.${X}dagknop:disabled { color: var(--succes-tekst); cursor: default; }
.${X}veld { height: 440px; display: flex; flex-direction: column; }
.${X}veld > .${P}lijsten { flex: 1; overflow: auto; overscroll-behavior: contain; }
.${X}veeg { display: block; position: relative; padding: 0; overflow: hidden; }
.${X}achter { position: absolute; inset: 0; display: flex; align-items: center; justify-content: flex-end; padding-right: 18px; background: linear-gradient(90deg, #e8efff, #316bf3); color: #fff; font-size: .8rem; font-weight: 700; }
.${X}voor { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 10px; padding: 12px 14px; background: var(--surface-lowest); transform: translateX(var(--dx, 0px)); transition: transform .4s cubic-bezier(.2,.8,.2,1); touch-action: pan-y; }
.${P}nieuw > .${X}voor { background: #f7f9ff; }
.${X}veeg.im-sleep > .${X}voor { transition: none; }
.${X}achter { opacity: 0; transition: opacity .2s ease; }
.${X}veeg.im-sleep > .${X}achter { opacity: 1; }
.${X}wenk > .${X}achter { animation: ${X}wenk-a 1.6s ease .4s both; }
@keyframes ${X}wenk-a { 0%, 100% { opacity: 0; } 20%, 65% { opacity: 1; } }
.${X}wenk > .${X}voor { animation: ${X}wenk 1.6s cubic-bezier(.2,.8,.2,1) .4s both; }
@keyframes ${X}wenk { 30%, 55% { transform: translateX(-64px); } }
.${X}scherm { position: relative; height: 440px; overflow: hidden; background: var(--surface); }
.${X}scherm .${P}balk { border-width: 0 0 1px; border-radius: 0; }
.${X}dash { display: grid; gap: 10px; padding: 14px; }
.${X}dash .card { padding: 14px; }
.${X}dash .card p { margin: 0; font-size: .78rem; color: var(--on-surface-variant); }
.${X}dash .card strong { font-size: 1.15rem; font-variant-numeric: tabular-nums; }
.${X}scrim { position: absolute; inset: 0; border: 0; padding: 0; background: rgba(11,28,48,.32); opacity: 0; visibility: hidden; transition: opacity .3s, visibility 0s .4s; cursor: pointer; }
.${X}lade { position: absolute; left: 0; right: 0; bottom: 0; max-height: 82%; display: flex; flex-direction: column; border: 1px solid var(--outline-variant); border-bottom: 0; border-radius: 18px 18px 0 0; background: var(--surface-lowest); transform: translateY(104%); visibility: hidden; transition: transform .45s cubic-bezier(.2,.8,.2,1), visibility 0s .45s; box-shadow: 0 -16px 40px -28px rgba(0,40,142,.5); }
.${X}lade > .${P}lijsten { overflow: auto; overscroll-behavior: contain; }
.${X}greep { width: 40px; height: 4px; margin: 8px auto 2px; border-radius: 2px; background: var(--outline-variant); flex: none; }
.${X}scherm.im-open .${X}lade { transform: none; visibility: visible; transition-delay: 0s; }
.${X}scherm.im-open .${X}scrim { opacity: 1; visibility: visible; transition-delay: 0s; }
.${X}rol { display: block; height: 16px; overflow: hidden; }
.${X}cijfers { display: flex; flex-direction: column; transform: translateY(calc(var(--n, 0) * -16px)); transition: transform .9s cubic-bezier(.2,.8,.2,1); }
.${X}cijfers > span { height: 16px; }
.${X}teller { transition: transform .35s cubic-bezier(.2,.8,.2,1) .8s, opacity .3s ease .8s; }
.${X}nul .${X}teller { transform: scale(0); opacity: 0; }
.${X}lijst .${P}dot { transition: transform .4s cubic-bezier(.2,.8,.2,1), opacity .3s ease; transition-delay: calc(var(--i, 0) * 110ms); }
.${X}lijst .${P}item { transition: background-color .5s ease; transition-delay: calc(var(--i, 0) * 110ms); }
.${X}nul .${X}lijst .${P}dot { transform: scale(0); opacity: 0; }
.${X}nul .${X}lijst .${P}nieuw { background: var(--surface-lowest); }
.${X}nul .${X}lijst .${P}titel { font-weight: 500; }
.${X}advies { position: relative; display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; padding: 12px 14px; border-bottom: 1px solid var(--outline-variant); background: linear-gradient(135deg, #f3f6ff, #f6f3ff); overflow: hidden; }
.${X}advies::after { content: ""; position: absolute; inset: 0; background: linear-gradient(100deg, transparent 30%, rgba(255,255,255,.75) 50%, transparent 70%); transform: translateX(-100%); animation: ${X}glans 1.6s ease .3s both; pointer-events: none; }
@keyframes ${X}glans { to { transform: translateX(100%); } }
.${X}advies p { flex: 1 1 200px; min-width: 0; margin: 0; font-size: .8rem; overflow-wrap: anywhere; }
.${X}advies strong { color: #4c1d95; }
.${X}rang { display: inline-grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; background: #ede9fe; color: #4c1d95; font-size: .7rem; font-weight: 700; opacity: 0; transform: scale(.4); transition: opacity .3s ease, transform .4s cubic-bezier(.2,.8,.2,1); }
.${X}geordend .${X}rang { opacity: 1; transform: none; }
.${X}flip .${P}item { position: relative; }
.${X}flip .${X}rang { position: absolute; right: 14px; bottom: 10px; }
@media (prefers-reduced-motion: reduce) { .${X}voor, .${X}lade, .${X}cijfers, .${X}pop { transition: none !important; } }
`;

/* ---------------------------------------------------------------- JS */
export const js = `(() => {
  const P = "${P}", X = "${X}";
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const label = (n, b) => n > 0 ? "Meldingen: " + (n > 99 ? "99+" : n) + " ongelezen" + (n > 99 ? " (precies " + n + ")" : "") + (b ? ", waarvan " + b + " blokkerend" : "") : "Meldingen: geen ongelezen meldingen";
  const zetBel = (bel, n) => {
    bel.dataset.aantal = n;
    bel.setAttribute("aria-label", label(n, Number(bel.dataset.blok || 0)));
    const t = bel.querySelector("." + P + "teller");
    if (t && !t.classList.contains(X + "teller")) t.textContent = n > 99 ? "99+" : String(n);
  };
  const herstart = (el, k) => { el.classList.remove(k); void el.offsetWidth; el.classList.add(k); };
  const voorbeelden = ["Factuur 2026-0151 is betaald · €\u00a0726,00", "Nieuwe inkoopfactuur in de scaninbox", "Bankkoppeling vraagt binnen 3 dagen om herautorisatie", "Offerte 2026-031 is geaccepteerd"];

  // 1. Slingerbel: een nieuwe melding laat de bel zacht slingeren en toont een korte vooruitblik.
  function nieuw(fig) {
    const bel = fig.querySelector("." + X + "zwaai"), peek = fig.querySelector("." + X + "peek");
    if (!bel) return;
    const n = Number(bel.dataset.aantal) + 1, i = (Number(fig.dataset.imX || 0)) % voorbeelden.length;
    fig.dataset.imX = i + 1;
    zetBel(bel, n); herstart(bel, X + "zwaai");
    if (peek) {
      peek.textContent = "Nieuw: " + voorbeelden[i];
      herstart(peek, "im-aan");
      clearTimeout(peek._t); peek._t = setTimeout(() => peek.classList.remove("im-aan"), 4500);
    }
  }

  // Bel met aria-controls: openen en sluiten van een popover of lade.
  function wissel(bel, open) {
    const doel = document.getElementById(bel.getAttribute("aria-controls"));
    if (!doel) return;
    const houder = doel.closest("." + X + "scherm") || doel;
    bel.setAttribute("aria-expanded", String(open));
    houder.classList.toggle("im-open", open);
    if (open) { const f = doel.querySelector("[data-im-x-mc-eerst]") || doel.querySelector("button, a"); if (f) setTimeout(() => f.focus({ preventScroll: true }), rustig ? 0 : 120); }
  }

  // 4. Per dag als gelezen markeren.
  function dagGelezen(knop) {
    const lijst = knop.closest("h5").nextElementSibling, paneel = knop.closest("." + P + "paneel");
    lijst.querySelectorAll("." + P + "nieuw").forEach((li) => { li.classList.remove(P + "nieuw"); const d = li.querySelector("." + P + "dot"); if (d) d.remove(); });
    knop.disabled = true; knop.textContent = "✓ Gelezen";
    const rest = paneel.querySelectorAll("." + P + "nieuw").length, a = paneel.querySelector("." + P + "aantal");
    if (a) a.textContent = rest ? rest + " ongelezen" : "alles gelezen";
    const st = paneel.querySelector("." + X + "status"); if (st) st.textContent = "Meldingen van " + knop.dataset.dag + " gemarkeerd als gelezen.";
  }

  // 5. Veeg naar links om te markeren als gelezen; de knop doet hetzelfde voor toetsenbord en schermlezer.
  function gelezen(li, aan) {
    li.classList.toggle(P + "nieuw", !aan);
    const meta = li.querySelector("." + P + "meta"); let d = meta.querySelector("." + P + "dot");
    if (aan && d) d.remove();
    if (!aan && !d) { d = document.createElement("span"); d.className = P + "dot"; d.innerHTML = '<span class="sr-only">ongelezen</span>'; meta.appendChild(d); }
    const k = li.querySelector("[data-im-x-mc-gelezen]"); if (k) k.textContent = aan ? "Markeer als ongelezen" : "Markeer als gelezen";
    const fig = li.closest("figure"), n = fig.querySelectorAll("." + P + "nieuw").length, a = fig.querySelector("." + P + "aantal");
    if (a) a.textContent = n ? n + " ongelezen" : "alles gelezen";
    const st = fig.querySelector("." + X + "status"); if (st) st.textContent = (li.querySelector("." + P + "titel").textContent) + (aan ? ": gelezen." : ": ongelezen.");
  }
  let sleep = null;
  document.addEventListener("pointerdown", (e) => {
    const voor = e.target.closest && e.target.closest("." + X + "voor");
    if (!voor || e.target.closest("button, a") || e.button) return;
    sleep = { li: voor.parentElement, voor, x0: e.clientX, y0: e.clientY, dx: 0, actief: false, id: e.pointerId };
  });
  document.addEventListener("pointermove", (e) => {
    if (!sleep || e.pointerId !== sleep.id) return;
    const dx = e.clientX - sleep.x0, dy = e.clientY - sleep.y0;
    if (!sleep.actief) { if (Math.abs(dx) < 8 || Math.abs(dy) > Math.abs(dx)) return; sleep.actief = true; sleep.li.classList.add("im-sleep"); try { sleep.voor.setPointerCapture(e.pointerId); } catch (_) {} }
    sleep.dx = Math.max(-140, Math.min(0, dx));
    sleep.voor.style.setProperty("--dx", sleep.dx + "px");
  }, { passive: true });
  const loslaten = () => {
    if (!sleep) return;
    const { li, voor, dx, actief } = sleep; sleep = null;
    if (!actief) return;
    li.classList.remove("im-sleep"); voor.style.removeProperty("--dx");
    if (dx < -72) gelezen(li, li.classList.contains(P + "nieuw"));
  };
  document.addEventListener("pointerup", loslaten);
  document.addEventListener("pointercancel", loslaten);

  // 7. Alles als gelezen: de teller rolt terug naar nul en de stippen doven één voor één.
  function allesGelezen(knop) {
    const fig = knop.closest("figure"), paneel = fig.querySelector("." + P + "paneel"), nul = !paneel.classList.contains(X + "nul");
    const n = Number(paneel.dataset.n), bel = fig.querySelector("." + P + "bel"), c = fig.querySelector("." + X + "cijfers");
    paneel.classList.toggle(X + "nul", nul);
    if (c) c.style.setProperty("--n", nul ? 0 : n);
    zetBel(bel, nul ? 0 : n);
    knop.textContent = nul ? "Weer als ongelezen tonen" : "Alles als gelezen markeren";
    paneel.querySelector("." + P + "aantal").textContent = nul ? "alles gelezen" : n + " ongelezen";
    paneel.querySelectorAll("." + P + "dot .sr-only").forEach((s) => (s.textContent = nul ? "gelezen" : "ongelezen"));
    fig.querySelector("." + X + "status").textContent = nul ? n + " meldingen gemarkeerd als gelezen." : n + " meldingen weer ongelezen.";
  }

  // 8. Volgorde van de assistent (alleen weergave; FLIP-animatie met transform).
  function orden(knop) {
    const fig = knop.closest("figure"), ul = fig.querySelector("." + X + "flip"), paneel = fig.querySelector("." + P + "paneel");
    const aan = !paneel.classList.contains(X + "geordend"), lis = [...ul.children];
    const voor = new Map(lis.map((li) => [li, li.getBoundingClientRect().top]));
    lis.sort((a, b) => Number(aan ? a.dataset.rang : a.dataset.tijd) - Number(aan ? b.dataset.rang : b.dataset.tijd)).forEach((li) => ul.appendChild(li));
    paneel.classList.toggle(X + "geordend", aan);
    knop.textContent = aan ? "Terug naar tijdvolgorde" : "Volgorde toepassen";
    knop.setAttribute("aria-pressed", String(aan));
    fig.querySelector("." + X + "status").textContent = aan ? "Volgorde van de assistent toegepast. Er is niets gewijzigd aan de meldingen." : "Weer op tijd gesorteerd.";
    if (rustig) return;
    lis.forEach((li) => {
      const d = voor.get(li) - li.getBoundingClientRect().top;
      if (!d) return;
      li.animate([{ transform: "translateY(" + d + "px)" }, { transform: "none" }], { duration: 520, easing: "cubic-bezier(.2,.8,.2,1)" });
    });
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest("button, a");
    if (!t) return;
    if (t.matches("[data-im-x-mc-nieuw]")) return nieuw(t.closest("figure"));
    if (t.matches("[data-im-x-mc-bel]")) return wissel(t, t.getAttribute("aria-expanded") !== "true");
    if (t.matches("[data-im-x-mc-sluit]")) { const fig = t.closest("figure"), b = fig.querySelector("[data-im-x-mc-bel]"); wissel(b, false); b.focus({ preventScroll: true }); return; }
    if (t.matches("[data-im-x-mc-dag]")) return dagGelezen(t);
    if (t.matches("[data-im-x-mc-gelezen]")) return gelezen(t.closest("li"), t.closest("li").classList.contains(P + "nieuw"));
    if (t.matches("[data-im-x-mc-alles]")) return allesGelezen(t);
    if (t.matches("[data-im-x-mc-orden]")) return orden(t);
    if (t.matches("[data-im-x-mc-herinner]")) { const st = t.closest("figure").querySelector("." + X + "status"); st.textContent = "Herinnering gezet voor donderdag 26-11-2026, 09:00."; t.disabled = true; return; }
    if (t.closest("." + P + "acties") && t.closest(".im-state")) { e.preventDefault(); const st = t.closest("figure").querySelector("." + X + "status"); if (st) st.textContent = "Demo: in de app opent " + t.textContent.trim().toLowerCase() + " het juiste scherm."; }
  });
  document.addEventListener("keydown", (e) => {
    // De lade is modaal (aria-modal): Tab en Shift+Tab blijven binnen de lade.
    if (e.key === "Tab") {
      const lade = e.target.closest && e.target.closest("." + X + "lade");
      if (!lade || !lade.closest("." + X + "scherm").classList.contains("im-open")) return;
      const ft = [...lade.querySelectorAll("button:not([disabled]), a[href], [tabindex]:not([tabindex='-1'])")].filter((x) => x.offsetParent !== null);
      if (!ft.length) return;
      const eerste = ft[0], laatste = ft[ft.length - 1];
      if (e.shiftKey && e.target === eerste) { e.preventDefault(); laatste.focus({ preventScroll: true }); }
      else if (!e.shiftKey && e.target === laatste) { e.preventDefault(); eerste.focus({ preventScroll: true }); }
      return;
    }
    if (e.key !== "Escape") return;
    const fig = e.target.closest && e.target.closest(".im-state"), b = fig && fig.querySelector('[data-im-x-mc-bel][aria-expanded="true"]');
    if (b) { wissel(b, false); b.focus({ preventScroll: true }); }
  });
  document.addEventListener("im-herspeel", (e) => {
    const fig = e.target;
    if (fig.querySelector("." + X + "zwaai")) nieuw(fig);
    const b = fig.querySelector("[data-im-x-mc-bel]");
    if (b) { wissel(b, false); setTimeout(() => wissel(b, true), rustig ? 0 : 450); }
    const w = fig.querySelector("." + X + "wenk"); if (w) herstart(w, X + "wenk");
  });
})();`;

/* ---------------------------------------------------------------- sectie */
const id = (s) => P + s;

export const sectie = {
  titel: "Meldingenbel en -centrum",
  doel:
    "De bel in de bovenbalk met het aantal ongelezen meldingen, en het paneel (desktop) of volledige scherm (telefoon) met de meldingen gegroepeerd per dag, elk met ernst in tekst, een korte context en hoogstens één directe actie. Nog geen component in packages/ui; nu `MeldingenBel` en `MeldingenPagina` in apps/web/src/paginas/MeldingenPagina.tsx (de bel is een link naar `#/meldingen` met teller `aria-hidden`, via het slot `meldingenBel` in apps/web/src/app/frame/Bovenbalk.tsx), en de Hub heeft een eigen inbox met `UnreadPill` in apps/web/src/gemeenschap/InboxPage.tsx.",
  props: [
    ["Meldingenbel.aantal", "number", "Aantal ongelezen; boven 99 staat er 99+. Bij 0 geen teller. Het getal staat ook in `aria-label`, de teller zelf is `aria-hidden`."],
    ["Meldingenbel.blokkerend", "number", "Aantal blokkerende meldingen; > 0 kleurt de teller kritiek en noemt het in het label."],
    ["Meldingenbel.href | onOpen", "string | () => void", "Link naar de volledige pagina, of openen als paneel met `aria-expanded` en `aria-controls`."],
    ["Meldingenlijst.meldingen", "{ id; ernst; titel; context?; tijd; gelezen; actie? }[]", "Ernst: blokkerend, actie, aandacht, info; altijd met tekst, nooit alleen kleur."],
    ["Meldingenlijst.groeperen", "'dag' | 'ernst' | 'geen'", "Standaard per dag (Vandaag, Gisteren, Eerder); de pagina groepeert per ernst."],
    ["Meldingenlijst.onGelezen / onAlleGelezen", "(ids: number[]) => void", "Markeert als gelezen; per dag of alles. Een blokkerende melding verdwijnt pas als de oorzaak weg is."],
    ["Meldingenlijst.leeg / fout / onOpnieuw", "ReactNode / string / () => void", "Lege toestand en laadfout met de knop Opnieuw proberen."],
    ["Toetsenbord", "Enter, spatie, Escape, Tab", "De bel opent het paneel en zet de focus op de eerste melding; Escape sluit en geeft de focus terug aan de bel."],
  ],
  staten: [
    staat("Geen ongelezen", balk(bel()), "Geen teller; het label zegt <em>geen ongelezen meldingen</em>. De bel blijft 44 × 44 px."),
    staat(
      "Met teller",
      `<div class="${P}rij">${balk(bel({ n: 3 }))}${balk(bel({ n: 128, blok: 2 }))}</div>`,
      "Ongelezen in de primaire kleur; met een blokkerende melding kritiek. Boven 99 staat er 99+; het label noemt het echte aantal.",
    ),
    staat(
      "Paneel open (desktop)",
      `<div class="${P}app">${balk(bel({ n: 3, blok: 1, open: true, ctl: id("p1"), cls: P + "focus" }))}<div role="group" class="${P}paneel" id="${id("p1")}" aria-labelledby="${id("p1")}-t">${kop(id("p1"), 3)}${standaardLijst()}${voet}</div></div>`,
      "Popover onder de bel, per dag gegroepeerd. De btw-aangifte toont de termijn als balkje én tekst; één actie per melding.",
    ),
    staat(
      "Leeg",
      `<div role="group" class="${P}paneel" aria-labelledby="${id("p2")}-t">${kop(id("p2"), 0, "")}<div class="empty"><div class="empty-icon icoon">${BEL}</div><h4>Alles bijgewerkt</h4><p class="muted">Zodra er iets uw aandacht vraagt, zoals een btw-aangifte die klaarstaat of een factuur die te laat is, staat het hier.</p></div></div>`,
      "Geruststellend en concreet; geen lege lijst zonder uitleg.",
    ),
    staat(
      "Fout bij laden",
      `<div role="group" class="${P}paneel" aria-labelledby="${id("p3")}-t">${kop(id("p3"), 0, "").replace("alles gelezen", "aantal onbekend")}<div class="${P}inhoud"><div class="alert alert-kritiek" role="alert"><strong>De meldingen konden niet worden geladen</strong><p>Uw administratie is niet geraakt. Controleer de verbinding en probeer het opnieuw.</p></div>${knop("secondary", "Opnieuw proberen")}</div></div>`,
      "De bel toont dan geen getal in plaats van een onwaar getal; het aantal is <em>onbekend</em>.",
    ),
    staat(
      "Telefoon: volledig scherm",
      `<div class="${P}tel"><div class="${P}tel-kop"><button type="button" class="${P}terug" aria-label="Terug"><span aria-hidden="true">‹</span></button><h4>Meldingen</h4>${knop("text", "Alles gelezen")}</div><div class="${P}lijsten" role="region" tabindex="0" aria-label="Meldingen">${standaardLijst()}</div></div>`,
      "Op een telefoon opent de bel het volledige scherm met een terugknop; acties staan onder de tekst, niet ernaast.",
    ),
  ],
  verbeterpunten: [
    "Eén component voor de bel van de boekhouding en de inbox van de Hub, met dezelfde teller (99+), hetzelfde label en dezelfde kritieke kleur bij blokkerende meldingen.",
    "Groeperen per dag, de termijn van een aangifte als balkje én tekst en één directe actie per melding zitten in het component in plaats van per scherm.",
    "Focusbeheer (openen naar de eerste melding, Escape terug naar de bel) en de onwaar-getalregel (geen teller bij een laadfout) zijn standaard.",
  ],
};

/* ---------------------------------------------------------------- varianten */
const gelezenKnop = `<button type="button" class="btn btn-text ${P}knop" data-im-x-mc-gelezen>Markeer als gelezen</button>`;
const met = (o, i) => item(o, "", `style="--i:${i}"`);

export const varianten = [
  variant(
    "Slingerbel",
    `<div class="${X}stapel">${balk(bel({ n: 3, cls: X + "zwaai" }))}<p class="${X}peek im-aan" role="status" aria-live="polite">Nieuw: Offerte 2026-031 is geaccepteerd</p>${knop("secondary", "Nieuwe melding simuleren", "data-im-x-mc-nieuw")}</div>`,
    "Bij een nieuwe melding slingert de bel kort uit (één keer, vanuit het ophangpunt) en de teller springt op; een kleine vooruitblik onder de bel noemt de melding en verdwijnt na 4,5 s. Alleen transform en opacity.",
  ),
  variant(
    "Popover uit de bel",
    `<div class="${P}app">${balk(bel({ n: 3, blok: 1, open: true, ctl: X + "p2", attr: "data-im-x-mc-bel" }))}<section class="${P}paneel ${X}pop im-open" id="${X}p2" role="dialog" aria-labelledby="${X}p2-t">${kop(X + "p2", 3)}${groep("Vandaag", met(M.btw(), 0) + met(M.bank(), 1) + met(M.betaald(), 2))}${groep("Gisteren", met(M.icp(), 3))}${voet}<p class="${X}status" role="status"></p></section></div>`,
    "Het paneel groeit uit de bel (schaal en doorzichtigheid vanaf het ophangpunt) en de meldingen schuiven één voor één in. Tik op de bel om te sluiten en te openen; Escape sluit en geeft de focus terug.",
  ),
  variant(
    "Deadline-ring",
    `<div role="group" class="${P}paneel" aria-labelledby="${X}p3-t">${kop(X + "p3", 3)}<div class="${X}pin"><div class="${X}ring" role="img" aria-label="25 van 30 dagen verstreken, nog 5 dagen"><span>5<small>dagen</small></span></div><div><h5>Btw-aangifte oktober 2026</h5><p>Uiterlijk maandag 30-11-2026 · te betalen €&nbsp;4.812,40</p><div class="${P}acties">${knop("primary", "Aangifte openen")}${knop("text", "Morgen herinneren", "data-im-x-mc-herinner")}</div></div></div><p class="${X}status" role="status"></p>${groep("Vandaag", item(M.bank()) + item(M.betaald()))}</div>`,
    "De eerstvolgende aangifte staat vast bovenaan; de ring loopt vloeiend naar het verstreken deel van het tijdvak (een @property-waarde). De termijn komt van de rekenkern; verzenden blijft altijd een handeling van u.",
  ),
  variant(
    "Tijdlijn per dag",
    `<div role="group" class="${P}paneel" aria-labelledby="${X}p4-t">${kop(X + "p4", 3, "")}<p class="${X}status" role="status"></p><div class="${X}scroll" role="region" tabindex="0" aria-label="Meldingen per dag">${groep(
      "Vandaag",
      met(M.btw({ extra: "" }), 0) + met(M.bank({ actie: "" }), 1) + met(M.betaald(), 2),
      `<button type="button" class="${X}dagknop" data-im-x-mc-dag data-dag="vandaag" aria-label="Meldingen van vandaag als gelezen markeren">Gelezen</button>`,
    ).replace(`class="${P}lijst"`, `class="${P}lijst ${X}tijd"`)}${groep(
      "Gisteren",
      met(M.icp(), 3) + met(M.backup(), 4),
      `<button type="button" class="${X}dagknop" data-im-x-mc-dag data-dag="gisteren" aria-label="Meldingen van gisteren als gelezen markeren">Gelezen</button>`,
    ).replace(`class="${P}lijst"`, `class="${P}lijst ${X}tijd"`)}${groep("Maandag 23-11", met(M.versie(), 5)).replace(`class="${P}lijst"`, `class="${P}lijst ${X}tijd"`)}</div></div>`,
    "Een tijdlijn tekent zich per dag; de daglabels blijven bovenaan staan terwijl u scrolt, met per dag een knop om alles van die dag als gelezen te markeren. Ongelezen punten zijn gevuld én de titel is vet.",
  ),
  variant(
    "Telefoon: vegen",
    `<div class="${P}tel ${X}veld"><div class="${P}tel-kop"><button type="button" class="${P}terug" aria-label="Terug"><span aria-hidden="true">‹</span></button><h4>Meldingen <span class="${P}aantal">3 ongelezen</span></h4></div><p class="${X}status" role="status"></p><div class="${P}lijsten">${[
      ["Vandaag", [M.btw({ actie: "" }), M.bank({ actie: "" }), M.betaald()]],
      ["Gisteren", [M.icp(), M.backup()]],
    ]
      .map(
        ([dag, lijst]) =>
          `<h5 class="${P}dag">${dag}</h5><ul class="${P}lijst">${lijst
            .map(
              (o, i) =>
                `<li class="${P}item ${X}veeg${o.nieuw ? ` ${P}nieuw` : ""}${dag === "Vandaag" && i === 0 ? ` ${X}wenk` : ""}"><span class="${X}achter" aria-hidden="true">✓ ${o.nieuw ? "Gelezen" : "Ongelezen"}</span><div class="${X}voor">${binnen({ ...o, actie: gelezenKnop.replace("Markeer als gelezen", o.nieuw ? "Markeer als gelezen" : "Markeer als ongelezen") })}</div></li>`,
            )
            .join("")}</ul>`,
      )
      .join("")}</div></div>`,
    "Volledig scherm op de telefoon. Veeg een melding naar links om haar als gelezen (of weer ongelezen) te markeren; de eerste melding wijst het gebaar één keer voor. Elke melding heeft dezelfde handeling als knop, voor toetsenbord en schermlezer.",
  ),
  variant(
    "Telefoon: lade",
    `<div class="${P}tel"><div class="${X}scherm">${balk(bel({ n: 3, blok: 1, open: false, ctl: X + "p6", attr: "data-im-x-mc-bel" }))}<div class="${X}dash"><div class="card"><p>Te ontvangen</p><strong>€&nbsp;18.240,00</strong></div><div class="card"><p>Te betalen</p><strong>€&nbsp;6.115,25</strong></div><div class="card"><p>Btw oktober</p><strong>€&nbsp;4.812,40</strong></div></div><button type="button" class="${X}scrim" tabindex="-1" aria-hidden="true" data-im-x-mc-sluit></button><section class="${X}lade" id="${X}p6" role="dialog" aria-modal="true" aria-labelledby="${X}p6-t"><span class="${X}greep" aria-hidden="true"></span>${kop(X + "p6", 3, knop("text", "Sluiten", "data-im-x-mc-sluit data-im-x-mc-eerst"))}<div class="${P}lijsten">${standaardLijst()}</div></section></div></div>`,
    "Tik op de bel: de meldingen schuiven als lade van onderen in, met de app gedimd erachter. Sluiten met de knop, een tik op de achtergrond of Escape; de focus gaat terug naar de bel.",
  ),
  variant(
    "Rollende teller",
    `<div role="group" class="${P}paneel" data-n="3" aria-labelledby="${X}p7-t"><div class="${P}kop"><h4 id="${X}p7-t">${bel({
      n: 3,
      teller: `<span class="${P}teller ${X}teller" aria-hidden="true"><span class="${X}rol"><span class="${X}cijfers" style="--n:3"><span>0</span><span>1</span><span>2</span><span>3</span></span></span></span>`,
    })} Meldingen <span class="${P}aantal">3 ongelezen</span></h4></div><p class="${X}status" role="status"></p><ul class="${P}lijst ${X}lijst">${met(M.btw({ extra: "", actie: "" }), 0)}${met(M.bank({ actie: "" }), 1)}${met(M.icp(), 2)}${met(M.betaald(), 3)}</ul><div class="${P}inhoud">${knop("secondary", "Alles als gelezen markeren", "data-im-x-mc-alles")}</div></div>`,
    "Alles als gelezen: de teller rolt cijfer voor cijfer terug naar nul en verdwijnt, de ongelezen stippen doven één voor één van boven naar onder. De knop zet het voor de demo terug.",
  ),
  variant(
    "Volgorde van de assistent",
    `<div role="group" class="${P}paneel" aria-labelledby="${X}p8-t">${kop(X + "p8", 3, "")}<div class="${X}advies"><p><strong>✦ Voorstel van de assistent:</strong> begin met de opgaaf ICP; die blokkeert de btw-aangifte, die over 5 dagen moet.</p>${knop("secondary", "Volgorde toepassen", 'data-im-x-mc-orden aria-pressed="false"')}</div><p class="${X}status" role="status"></p><ul class="${P}lijst ${X}flip">${[
      [M.btw({ extra: "", actie: "" }), 2, 1],
      [M.bank({ actie: "" }), 3, 2],
      [M.betaald(), 4, 3],
      [M.icp({ tijd: "gisteren" }), 1, 4],
    ]
      .map(([o, rang, tijd]) => item({ ...o, extra: `<span class="${X}rang" aria-hidden="true">${rang}</span>` }, "", `data-rang="${rang}" data-tijd="${tijd}"`))
      .join("")}</ul></div>`,
    "De assistent stelt een volgorde voor op titel, ernst en datum; u past haar toe met één klik. De meldingen glijden naar hun plek (FLIP met transform) en krijgen een rangnummer. Er verandert niets aan de meldingen zelf en de termijnen komen van de rekenkern.",
  ),
];
