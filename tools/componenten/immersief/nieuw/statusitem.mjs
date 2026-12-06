// Sectie Statusitem (bestaand component in apps/web: `Statusitem` in apps/web/src/app/frame/Statusitems.tsx).
// Ontwerpverkenning (CLAUDE.md §2.1, §4.12): de toestanden tonen het gedrag van de code (toon kiest de tekstkleur,
// live zet role=status en aria-live=polite, met onClick een knop met aria-haspopup="dialog" en aria-expanded) en de
// teksten uit de i18n-bestanden; de varianten zijn een laag erop. Alle voorbeeldgegevens zijn verzonnen.
import { variant, staat } from "../runtime.mjs";

const N = "nw-statusitem-";
const X = "im-x-statusitem-";

// Pictogrammen (lucide, zoals de app ze gebruikt), als pad-inhoud van een viewBox van 24.
const P = {
  lock: `<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>`,
  wifi: `<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><path d="M12 20h.01"/>`,
  wifiUit: `<path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><path d="M5 12.859a10 10 0 0 1 5.17-2.69"/><path d="M19 12.859a10 10 0 0 0-2.007-1.523"/><path d="M2 8.82a15 15 0 0 1 4.177-2.643"/><path d="M22 8.82a15 15 0 0 0-11.288-3.764"/><path d="m2 2 20 20"/>`,
  info: `<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>`,
  oog: `<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>`,
  wolkUit: `<path d="m2 2 20 20"/><path d="M5.782 5.782A7 7 0 0 0 9 19h8.5a4.5 4.5 0 0 0 1.307-.193"/><path d="M21.532 16.5A4.5 4.5 0 0 0 17.5 10h-1.79A7.008 7.008 0 0 0 10 5.07"/>`,
  inbox: `<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>`,
  bewaar: `<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/><path d="M7 3v4a1 1 0 0 0 1 1h7"/>`,
  pijl: `<path d="m6 9 6 6 6-6"/>`,
  vink: `<path d="M20 6 9 17l-5-5"/>`,
  lader: `<path d="M21 12a9 9 0 1 1-6.219-8.56"/>`,
  drie: `<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>`,
};
const ic = (n, cls = "") =>
  `<svg class="${N}ic${cls ? " " + cls : ""}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${P[n]}</svg>`;

/** Een statusitem zoals de code het rendert: een `span` met pictogram en tekst; met `live` een status-regio. */
const item = (toon, icoon, tekst, o = {}) => {
  const { live = false, titel = "", cls = "", attr = "" } = o;
  return `<span class="${N}item${cls ? " " + cls : ""}" data-toon="${toon}"${live ? ' role="status" aria-live="polite"' : ""}${titel ? ` title="${titel}"` : ""}${attr}>${ic(icoon)}${tekst}</span>`;
};
/** De knopvorm (`onClick`): aria-haspopup="dialog" en aria-expanded; `staat` forceert hover of focus in de catalogus. Met `popup: false` een gewone knop zonder die attributen (voor een demo waar geen dialoog opengaat). `sr` is de verborgen tekst achter het zichtbare label, zoals in AutosaveStatus. */
const knop = (icoon, tekst, o = {}) => {
  const { open = false, staat: st = "", titel = "", attr = "", pijl = true, popup = true, sr = "", icoonCls = "" } = o;
  const pop = popup ? ` aria-haspopup="dialog" aria-expanded="${open}"` : "";
  return `<button type="button" class="${N}item ${N}knop${st ? " is-" + st : ""}"${pop}${titel ? ` title="${titel}"` : ""}${attr}>${ic(icoon, icoonCls)}${tekst}${sr ? `<span class="${N}sr"> — ${sr}</span>` : ""}${pijl ? ic("pijl", N + "pijl") : ""}</button>`;
};
const SR = "Automatisch bewaren: bekijk wat is bewaard en wanneer";
/** Een item dat een koppeling is (`MeldingenStatus`): geen kleurtoon van het component, de tekst is de koppeling. */
const meldingen = (n, b, attr = "") =>
  `<span role="status" aria-live="polite" class="${N}wrap"><a class="${N}item ${N}link" href="#/meldingen" data-nw-si-demo aria-label="${n} ongelezen meldingen${b ? `, waarvan ${b} blokkerend` : ""}"${attr}>${ic("inbox")}<span>${n} ongelezen${b ? `<b class="${N}blok"> · ${b} blokkerend</b>` : ""}</span></a></span>`;
const balk = (inhoud, cls = "") => `<div class="${N}balk${cls ? " " + cls : ""}" role="group" aria-label="Statusbalk (voorbeeld)">${inhoud}</div>`;
const ruimte = `<span class="${N}ruimte" aria-hidden="true"></span>`;
const versie = item("neutraal", "info", "Versie 3.4.1", { titel: "Versie van de app; meer in Instellingen → Over" });
const slot = item("succes", "lock", "Lokale database versleuteld");
const online = item("succes", "wifi", "Online");
const app = (binnen, cls = "") =>
  `<div class="${N}app${cls ? " " + cls : ""}"><div class="${N}inhoud"><b>Overzicht</b><span class="${N}regel"></span><span class="${N}regel"></span><span class="${N}regel ${N}kort"></span></div>${binnen}</div>`;

export const css = `
/* ===== Toestanden ===== */
.states:has(.${N}app) > .state { grid-column: 1 / -1; }
.${N}item { position: relative; display: inline-flex; align-items: center; gap: 6px; min-width: 0; max-width: 100%; font-size: .8125rem; line-height: 1.3; white-space: nowrap; color: var(--on-surface-variant); }
.${N}item[data-toon="succes"] { color: var(--succes-tekst); }
.${N}item[data-toon="aandacht"] { color: var(--aandacht-tekst); }
.${N}item[data-toon="info"] { color: var(--info-tekst); }
.${N}ic { flex: none; width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.${N}pijl { width: 12px; height: 12px; }
.${N}knop, .${N}link { min-height: 28px; margin: 0 -4px; padding: 2px 8px; border: 1px solid var(--outline-variant); border-radius: 6px; background: transparent; color: var(--primary); font: inherit; font-size: .8125rem; text-decoration: none; cursor: pointer; }
.${N}link { border-color: transparent; }
.${N}knop::after, .${N}link::after { content: ""; position: absolute; inset: -8px -4px; }
.${N}knop:hover, .${N}knop.is-hover, .${N}knop[aria-expanded="true"], .${N}link:hover { background: var(--surface-container); }
.${N}knop:focus-visible, .${N}knop.is-focus, .${N}link:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${N}draai { animation: ${N}spin 1s linear infinite; }
@keyframes ${N}spin { to { transform: rotate(360deg); } }
.${N}wrapt { white-space: normal; flex-wrap: wrap; }
.${N}tk { position: relative; min-height: 24px; padding: 0 4px; border: 0; border-radius: 4px; background: transparent; color: inherit; font: inherit; text-decoration: underline; text-underline-offset: 2px; cursor: pointer; }
.${N}tk::after { content: ""; position: absolute; inset: -10px -2px; }
.${N}tk:hover { text-decoration: none; }
.${N}tk:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${N}blok { font-weight: 600; color: var(--kritiek-tekst); }
.${N}wrap { display: inline-flex; align-items: center; min-width: 0; }
.${N}rij { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 20px; min-width: 0; }
.${N}stapel { display: grid; gap: 12px; min-width: 0; }
.${N}sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.${N}balk { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px; min-width: 0; min-height: 32px; padding: 6px 12px; border-top: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.${N}ruimte { display: none; flex: 1 1 0; min-width: 0; }
@container (min-width: 600px) { .${N}ruimte { display: block; } }
.${N}app { container-type: inline-size; display: flex; flex-direction: column; width: 100%; min-width: 0; border: 1px solid var(--outline-variant); border-radius: 10px; overflow: hidden; background: var(--surface); text-align: left; }
.${N}inhoud { display: grid; gap: 8px; align-content: start; min-height: 64px; padding: 12px 14px; }
.${N}inhoud b { font-size: .9rem; }
.${N}regel { display: block; height: 8px; border-radius: 4px; background: var(--surface-container); }
.${N}kort { width: 55%; }
.${N}tel { width: 100%; max-width: 320px; margin: 0 auto; border-radius: 18px; border-color: var(--outline); }
.${N}kopje { margin: 0 0 6px; font-size: .74rem; color: var(--on-surface-variant); }

/* ===== Varianten ===== */
.${X}strook { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px; width: 100%; min-width: 0; padding: 8px 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); }
.${X}wrap { display: grid; gap: 12px; width: 100%; min-width: 0; }
.${X}knoppen { display: flex; flex-wrap: wrap; gap: 8px; min-width: 0; }
.${X}k { min-height: 44px; min-width: 44px; padding: 0 14px; border: 1px solid var(--outline); border-radius: 8px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-size: .8125rem; cursor: pointer; transition: background-color .15s, border-color .15s, color .15s; }
.${X}k:hover { background: var(--surface-low); }
.${X}k:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${X}k[aria-pressed="true"] { border-color: var(--primary); background: var(--surface-container); font-weight: 600; }
.${X}k[aria-disabled="true"] { opacity: .6; cursor: progress; }
.${X}strook [hidden] { display: none !important; }

/* 1. Toestand vloeit over */
.${X}vloei { transition: color .25s ease; }
.${X}stapel { position: relative; flex: none; width: 14px; height: 14px; }
.${X}stapel .${N}ic { position: absolute; inset: 0; opacity: 0; transform: scale(.7); transition: opacity .2s ease, transform .2s cubic-bezier(.2,.8,.2,1); }
.${X}vloei[data-stand="online"] .${X}i-online, .${X}vloei[data-stand="offline"] .${X}i-offline, .${X}vloei[data-stand="cloud"] .${X}i-cloud { opacity: 1; transform: none; }

/* 2. Aanwijzen en indrukken */
.${X}aanwijs { transition: background-color .15s ease, border-color .15s ease, transform .1s ease; }
.${X}aanwijs:is(:hover, :focus-visible) { border-color: color-mix(in srgb, var(--primary) 45%, var(--outline-variant)); background: color-mix(in srgb, var(--primary) 7%, transparent); }
.${X}aanwijs:active { transform: translateY(1px) scale(.97); transition-duration: .08s; }
.${X}aanwijs .${N}ic { transition: transform .15s ease; }
.${X}aanwijs:is(:hover, :focus-visible) .${N}ic:first-child { transform: translateY(-1px); }

/* 3. Lade komt uit het item */
.${X}lwrap { position: relative; display: flex; flex-direction: column; justify-content: flex-end; width: 100%; min-width: 0; min-height: 236px; }
.${X}lade { position: absolute; left: 8px; bottom: 56px; z-index: 2; box-sizing: border-box; width: min(300px, calc(100% - 16px)); max-height: 190px; overflow: auto; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); box-shadow: 0 6px 18px rgba(11,28,48,.12); font-size: .8125rem; white-space: normal; transform-origin: 16px 100%; visibility: hidden; opacity: 0; transform: translateY(10px) scale(.96); transition: opacity .22s ease, transform .26s cubic-bezier(.2,.8,.2,1), visibility 0s linear .26s; }
.${X}lade.is-open { visibility: visible; opacity: 1; transform: none; transition-delay: 0s; }
.${X}lade strong { display: block; margin-bottom: 6px; }
.${X}lade ul { margin: 0; padding: 0; list-style: none; display: grid; gap: 6px; }
.${X}lade li { display: flex; flex-wrap: wrap; gap: 2px 8px; padding-top: 6px; border-top: 1px solid var(--outline-variant); color: var(--on-surface-variant); overflow-wrap: anywhere; }
.${X}lade li:first-child { border-top: 0; padding-top: 0; }
.${X}lade time { font-variant-numeric: tabular-nums; color: var(--on-surface); }
.${X}lwrap .${N}knop .${N}pijl { transition: transform .22s cubic-bezier(.2,.8,.2,1); }
.${X}lwrap .${N}knop[aria-expanded="true"] .${N}pijl { transform: rotate(180deg); }

/* 4. Aandacht bij nieuw */
.${X}aand { padding: 2px 4px; }
.${X}aand .${X}aan { display: none; }
.${X}aand[data-stand="online"] .${X}aan { display: inline-flex; }
.${X}aand[data-stand="online"] .${X}uit { display: none; }
.${X}aand[data-stand="offline"]::after { content: ""; position: absolute; inset: -4px -8px; border: 1.5px solid var(--aandacht-tekst); border-radius: 8px; opacity: 0; pointer-events: none; animation: ${X}puls 1.3s ease-out 2; }
@keyframes ${X}puls { 0% { opacity: .55; transform: scale(.94); } 100% { opacity: 0; transform: scale(1.14); } }

/* 5. Getal rolt */
.${X}getal { display: inline-block; min-width: 1ch; font-variant-numeric: tabular-nums; }

/* 6. Bezig en klaar */
.${X}sym { position: relative; flex: none; width: 14px; height: 14px; }
.${X}sym svg { position: absolute; inset: 0; width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.${X}sync .${X}ring, .${X}sync .${X}vink { display: none; }
.${X}sync[data-stand="bezig"] .${X}ring, .${X}sync[data-stand="klaar"] .${X}vink { display: block; }
.${X}spoor { opacity: .25; }
.${X}boog { transform-origin: 12px 12px; animation: ${X}draai 1s linear infinite; }
.${X}vink path { stroke-dasharray: 1; stroke-dashoffset: 0; animation: ${X}teken .3s cubic-bezier(.2,.8,.2,1); }
@keyframes ${X}draai { to { transform: rotate(360deg); } }
@keyframes ${X}teken { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
.${X}sync { transition: color .25s ease; }

/* 7. Slot sluit (decoratief) */
.${X}slot { overflow: hidden; padding: 4px 10px; border: 1px solid var(--succes-rand); border-radius: 999px; background: var(--succes-vlak); }
.${X}slot .${X}beugel { animation: ${X}sluit .55s cubic-bezier(.2,.8,.2,1) .2s both; }
.${X}slot::after { content: ""; position: absolute; inset: 0; background: linear-gradient(105deg, transparent 35%, color-mix(in srgb, var(--im-wit, #fff) 75%, transparent) 50%, transparent 65%); transform: translateX(-130%); animation: ${X}veeg 1.1s ease-out .55s 1 forwards; pointer-events: none; }
@keyframes ${X}sluit { from { transform: translateY(-3px); } to { transform: none; } }
@keyframes ${X}veeg { to { transform: translateX(130%); } }

/* 8. Items schuiven mee */
.${X}glij > * { transform-origin: left center; }

@media (prefers-reduced-motion: reduce) {
  .${N}draai, .${X}boog { animation: none; }
  .${X}aand::after, .${X}slot::after { animation: none; }
  .${X}slot::after { display: none; }
}
`;

export const js = `(() => {
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const speel = (el, kf, duur, ease) => { if (!rustig && el.animate) el.animate(kf, { duration: duur, easing: ease || "cubic-bezier(.2,.8,.2,1)" }); };
  const sluitLade = (lade, terugFocus) => {
    if (!lade || !lade.classList.contains("is-open")) return;
    lade.classList.remove("is-open");
    const fg = lade.closest("figure");
    const k = fg && fg.querySelector("[data-x-si-lade]");
    if (k) { k.setAttribute("aria-expanded", "false"); if (terugFocus) k.focus(); }
  };
  const STAND = { online: ["succes", "Online"], offline: ["aandacht", "Offline"], cloud: ["info", "Clouddienst: niet beschikbaar"] };
  const zetStand = (item, naam) => {
    if (!item || item.dataset.stand === naam) return;
    item.dataset.stand = naam;
    item.dataset.toon = STAND[naam][0];
    const t = item.querySelector("[data-x-si-tekst]");
    t.textContent = STAND[naam][1];
    speel(t, [{ opacity: 0, transform: "translateY(4px)" }, { opacity: 1, transform: "none" }], 200);
    const fig = item.closest("figure");
    fig.querySelectorAll("[data-x-si-stand]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.xSiStand === naam)));
  };
  const tekstAandacht = (item) => {
    const aan = item.dataset.stand === "online";
    item.dataset.toon = aan ? "succes" : "aandacht";
    item.querySelector("[data-x-si-atekst]").textContent = aan ? "Online" : "Offline";
    const k = item.closest("figure").querySelector("[data-x-si-verbinding]");
    k.textContent = aan ? "Verbinding verbreken (voorbeeld)" : "Verbinding herstellen";
  };
  const rol = (el, nieuw) => {
    const oud = Number(el.textContent);
    if (oud === nieuw) return;
    el.textContent = String(nieuw);
    const r = nieuw > oud ? 1 : -1;
    speel(el, [{ transform: "translateY(" + 70 * r + "%)", opacity: 0 }, { transform: "none", opacity: 1 }], 180);
  };
  const zetMeldingen = (fig, n, b) => {
    const a = fig.querySelector("[data-x-si-link]");
    rol(a.querySelector("[data-x-si-n]"), n);
    const bl = a.querySelector("[data-x-si-bl]");
    bl.hidden = b === 0;
    rol(bl.querySelector("[data-x-si-b]"), b);
    a.dataset.n = String(n); a.dataset.b = String(b);
    a.setAttribute("aria-label", n + " ongelezen meldingen" + (b ? ", waarvan " + b + " blokkerend" : ""));
  };
  const glij = (balk, wijzig) => {
    const voor = new Map([...balk.children].map((el) => [el, el.getBoundingClientRect()]));
    wijzig();
    if (rustig) return;
    for (const el of balk.children) {
      if (el.hidden) continue;
      const v = voor.get(el), n = el.getBoundingClientRect();
      if (!v || !v.width) speel(el, [{ opacity: 0, transform: "scale(.9)" }, { opacity: 1, transform: "none" }], 220);
      else if (v.left !== n.left || v.top !== n.top) speel(el, [{ transform: "translate(" + (v.left - n.left) + "px," + (v.top - n.top) + "px)" }, { transform: "none" }], 260);
    }
  };
  const meldGlij = (fig, toon) => {
    const balk = fig.querySelector("[data-x-si-glij]"), m = balk.querySelector("[data-x-si-nieuwe]");
    const k = fig.querySelector("[data-x-si-schuif]"), sr = fig.querySelector("[data-x-si-sr]");
    if (toon === !m.hidden) return;
    const klaar = () => {
      glij(balk, () => { m.hidden = !toon; });
      k.textContent = toon ? "Alles gelezen" : "Melding binnengekomen";
      k.setAttribute("aria-pressed", String(toon));
      sr.textContent = toon ? "Nieuwe melding: 3 ongelezen." : "Alle meldingen gelezen.";
    };
    if (!toon && !rustig && m.animate) { m.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(.9)" }], { duration: 180, easing: "ease-in" }).onfinish = klaar; }
    else klaar();
  };
  const synchroniseer = (fig) => {
    const s = fig.querySelector("[data-x-si-syncitem]"), k = fig.querySelector("[data-x-si-sync]");
    if (s.dataset.stand === "bezig") return;
    s.dataset.stand = "bezig"; s.dataset.toon = "info";
    s.querySelector("[data-x-si-synctekst]").textContent = "Opslaan\\u2026";
    k.setAttribute("aria-disabled", "true");
    setTimeout(() => {
      const m = Number(s.dataset.min) + 1; s.dataset.min = String(m);
      const p2 = (x) => String(x).padStart(2, "0");
      s.dataset.stand = "klaar"; s.dataset.toon = "succes";
      s.querySelector("[data-x-si-synctekst]").textContent = "Opgeslagen om " + p2((14 + Math.floor(m / 60)) % 24) + ":" + p2(m % 60);
      k.removeAttribute("aria-disabled");
    }, rustig ? 300 : 1800);
  };
  document.addEventListener("click", (e) => {
    const t = e.target.closest ? e.target : null;
    if (!t) return;
    const demo = t.closest("[data-nw-si-demo]");
    if (demo) e.preventDefault();
    const st = t.closest("[data-x-si-stand]");
    if (st) zetStand(st.closest("figure").querySelector("[data-x-si-vloei]"), st.dataset.xSiStand);
    const lk = t.closest("[data-x-si-lade]");
    const kfig = t.closest("figure");
    if (lk) {
      const lade = lk.closest("figure").querySelector(".im-x-statusitem-lade");
      if (lade.classList.contains("is-open")) sluitLade(lade, false);
      else { lade.classList.add("is-open"); lk.setAttribute("aria-expanded", "true"); }
    } else {
      const open = kfig && kfig.querySelector(".im-x-statusitem-lade.is-open");
      if (open && !open.contains(t)) sluitLade(open, false);
    }
    const vb = t.closest("[data-x-si-verbinding]");
    if (vb) {
      const item = vb.closest("figure").querySelector("[data-x-si-aandacht]");
      item.dataset.stand = item.dataset.stand === "online" ? "offline" : "online";
      tekstAandacht(item);
    }
    const mb = t.closest("[data-x-si-meld]");
    if (mb) {
      const fig = mb.closest("figure"), a = fig.querySelector("[data-x-si-link]");
      let n = Number(a.dataset.n), b = Number(a.dataset.b);
      if (mb.dataset.xSiMeld === "nieuw") n += 1;
      else if (mb.dataset.xSiMeld === "blok") { n += 1; b += 1; }
      else { n = 0; b = 0; }
      zetMeldingen(fig, n, b);
    }
    const sy = t.closest("[data-x-si-sync]");
    if (sy && sy.getAttribute("aria-disabled") !== "true") synchroniseer(sy.closest("figure"));
    const sc = t.closest("[data-x-si-schuif]");
    if (sc) meldGlij(sc.closest("figure"), sc.getAttribute("aria-pressed") !== "true");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const ae = document.activeElement, fig = ae && ae.closest ? ae.closest("figure") : null;
    const open = fig && fig.querySelector(".im-x-statusitem-lade.is-open");
    if (open && (open.contains(ae) || ae.hasAttribute("data-x-si-lade"))) sluitLade(open, true);
  });
  document.addEventListener("im-herspeel", (e) => {
    const fig = e.target.closest ? e.target.closest("figure") : null;
    if (!fig) return;
    const v = fig.querySelector("[data-x-si-vloei]");
    if (v) { zetStand(v, "offline"); setTimeout(() => zetStand(v, "online"), 1100); }
    const lade = fig.querySelector(".im-x-statusitem-lade");
    if (lade) { sluitLade(lade, false); setTimeout(() => { lade.classList.add("is-open"); fig.querySelector("[data-x-si-lade]").setAttribute("aria-expanded", "true"); }, 350); }
    const a = fig.querySelector("[data-x-si-aandacht]");
    if (a) { a.dataset.stand = "online"; tekstAandacht(a); requestAnimationFrame(() => { a.dataset.stand = "offline"; tekstAandacht(a); }); }
    if (fig.querySelector("[data-x-si-link]")) zetMeldingen(fig, 3, 1);
    if (fig.querySelector("[data-x-si-syncitem]")) synchroniseer(fig);
    if (fig.querySelector("[data-x-si-glij]")) { meldGlij(fig, false); setTimeout(() => meldGlij(fig, true), 450); }
  });
})();`;

export const sectie = {
  titel: "Statusitem (onderdeel van de statusbalk)",
  doel:
    "Eén item in de statusbalk: een pictogram met een korte tekst in de kleur van de toestand (succes, aandacht, info of neutraal). Met `onClick` is het item een knop met `aria-haspopup=\"dialog\"` en `aria-expanded`. Gebruik het voor de stand van de verbinding, de opslag of de versie; de balk zelf, een statuslabel (een pil in de inhoud) en een statusregel (de uitkomst van een handeling) zijn andere onderdelen. Bestaand component, alleen in apps/web (apps/web/src/app/frame/Statusitems.tsx), niet in packages/ui. Eigen telling met grep: 15 keer `<Statusitem` in 6 bestanden (App.tsx, AutosaveStatus.tsx, Statusbalk.tsx, Statusitems.tsx, paginas/dossier/DossierSchil.tsx en paginas/medewerkerportaal/PortaalInhoud.tsx). Alleen AutosaveStatus.tsx gebruikt de knopvorm (`onClick`); App.tsx wikkelt het item zelf in een `<button>` (uitloggen) of een `<a>` (AI-stand), en `MeldingenStatus` (apps/web/src/paginas/MeldingenPagina.tsx) bouwt de meldingentelling als eigen koppeling met een eigen kleur (`text-status-kritiek-tekst`), buiten het component. Het slot heet in de app *Lokale database versleuteld* en staat alleen in de lokale opslag en in het dossier (*Versleutelde verbinding*), niet in de browserversie.",
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/Statusitem.tsx",
  exports: ["Statusitem"],
  props: [
    ["icoon", "ReactNode", "Het pictogram (in de app lucide, 14 px). Staat in een `aria-hidden`-element: kleur en pictogram dragen de toestand nooit alleen, de tekst zegt het."],
    ["children", "ReactNode", "De korte tekst, bijvoorbeeld `Online` of `Versie 3.4.1`."],
    ["toon", "'succes' | 'aandacht' | 'info' | 'neutraal' (neutraal)", "Kiest de tekstkleur: `text-status-succes-tekst`, `text-status-aandacht-tekst`, `text-status-info-tekst` of `text-on-surface-variant`. Bij een knop telt de toon niet; die is `text-primary`."],
    ["titel", "string", "Het `title` van het item of de knop (tooltip), bijvoorbeeld *Versie van de app; meer in Instellingen → Over*."],
    ["live", "boolean (false)", "true zet `role=\"status\"` en `aria-live=\"polite\"`, zodat een schermlezer de verandering aankondigt. Alleen gebruikt voor een mislukte opslag; een stand die vaak wisselt blijft stil."],
    ["onClick", "() => void", "Maakt van het item een knop (`type=\"button\"`, kader, `min-h-7`, hover en focus). Zonder `onClick` is het item een `span`."],
    ["uitgeklapt", "boolean", "Wordt `aria-expanded` van de knop; de knop heeft altijd `aria-haspopup=\"dialog\"`. Bij `true` krijgt de knop de ondergrond van de hoverstaat."],
  ],
  staten: [
    staat(
      "Neutraal: versie",
      `<div class="${N}rij">${versie}</div>`,
      "`toon` weggelaten: `text-on-surface-variant`. In de app staat de versie (`APP_VERSIE`) altijd rechts in de balk; het item toont alleen zijn tekst, de uitleg zit in het `title`.",
    ),
    staat(
      "Succes: versleuteld",
      `<div class="${N}rij">${slot}${online}</div>`,
      "Pictogram (slot of wifi) en tekst dragen de stand; groen is een extra. *Lokale database versleuteld* hoort alleen waar de code het ook toont (lokale opslag en dossier), niet in de browserversie.",
    ),
    staat(
      "Aandacht: offline",
      `<div class="${N}rij">${item("aandacht", "wifiUit", "Offline")}${online}</div>`,
      "`OnlineStatus` wisselt tussen deze twee, zonder `live`: een stand die vaak wisselt blijft stil. Het offline-item heeft een ander pictogram (doorgestreept wifi), zodat de stand niet alleen aan de kleur te zien is.",
    ),
    staat(
      "Aandacht: opslag mislukt",
      `<div class="${N}rij"><span class="${N}item ${N}wrapt" data-toon="aandacht" role="status" aria-live="polite" title="De invoer is niet bewaard. Uw invoer blijft op dit scherm staan; probeer het opnieuw.">${ic("drie")}<span>Niet opgeslagen — <button type="button" class="${N}tk" data-nw-si-demo>Opnieuw proberen</button> · <button type="button" class="${N}tk" data-nw-si-demo>Negeren</button></span></span></div>`,
      "Dit is de enige toestand met `live`: `AutosaveStatus` kondigt een mislukte opslag aan en laat hem staan tot hij lukt, met *Opnieuw proberen* en *Negeren* in de tekst. De knoppen zijn in de app klein (`min-h-6`); het tikvlak van 44 px is hier een voorstel (verbeterpunt 3).",
    ),
    staat(
      "Info: browserversie en cloud",
      `<div class="${N}rij">${item("info", "oog", "Browserversie")}${item("info", "wolkUit", "Clouddienst: niet beschikbaar")}</div>`,
      "Blauw voor een stand die geen fout is: de browserversie draait op de clouddienst, en een scherm zonder cloud meldt dat hij niet beschikbaar is.",
    ),
    staat(
      "Als knop: rust, hover, focus en uitgeklapt",
      `<div class="${N}rij">${knop("bewaar", "Opgeslagen om 14:32", { sr: SR })}${knop("bewaar", "Opgeslagen om 14:32", { staat: "hover", sr: SR })}${knop("bewaar", "Opgeslagen om 14:32", { staat: "focus", sr: SR })}${knop("bewaar", "Opgeslagen om 14:32", { open: true, sr: SR })}</div>`,
      "Met `onClick` krijgt het item een kader en `text-primary`; de gewone tekst is *Opgeslagen om {tijd}* met een verborgen vervolg voor schermlezers. De knoppen tonen na elkaar rust, hover, focus en `aria-expanded=\"true\"` (de laatste krijgt de hoverondergrond). In de catalogus opent er niets; in de app opent de lade als modaal venster. De app heeft nu een knop van 28 px (`min-h-7`); het tikvlak van 44 px in dit voorbeeld is een voorstel (verbeterpunt 3).",
    ),
    staat(
      "Als knop: bezig met opslaan",
      `<div class="${N}rij">${knop("lader", "Opslaan…", { sr: SR, icoonCls: N + "draai" })}${knop("bewaar", "Opgeslagen om 14:32", { sr: SR })}</div>`,
      "`AutosaveStatus` toont tijdens het bewaren een draaiend `Loader2` met *Opslaan…* en daarna *Opgeslagen om {tijd}*; het pictogram draait alleen zolang het bewaren duurt (en niet bij verminderde beweging).",
    ),
    staat(
      "Als koppeling: meldingen",
      `<div class="${N}stapel">${meldingen(3, 1)}${meldingen(5, 0)}</div>`,
      "`MeldingenStatus` is geen `Statusitem` maar een eigen `<a>` in een `role=\"status\"`-regio met *n ongelezen* en, als er blokkerende zijn, *· m blokkerend* in vet rood. Zonder ongelezen meldingen rendert de app niets; de aria-label zegt het getal en het aantal blokkerende.",
    ),
    staat(
      "In de statusbalk: desktop en telefoon",
      `<div class="${N}stapel">${app(balk(`${slot}${ruimte}${meldingen(3, 1)}${knop("bewaar", "Opgeslagen om 14:32", { sr: SR })}${online}${versie}`))}${app(balk(`${slot}${ruimte}${meldingen(3, 1)}${knop("bewaar", "Opgeslagen om 14:32", { sr: SR })}${online}${versie}`), N + "tel")}</div>`,
      "Links de stand van de opslag, rechts meldingen, bewaren, verbinding en versie. Op een breed venster staat alles op één regel met een ruimte ertussen; op 320 px wikkelen de items naar een tweede regel in plaats van af te kappen (schermaudit 07-11 in `Statusbalk.tsx`).",
    ),
  ],
  verbeterpunten: [
    "Voorstel: `Statusitem` verhuizen naar `packages/ui`, zodat Hub, dossier en portalen hetzelfde item gebruiken als de webclient en de balk ook buiten apps/web bruikbaar is.",
    "Voorstel: de meldingentelling (`MeldingenStatus`), de uitlog-knop en de AI-stand krijgen een eigen vorm in het component (een `href` of `onClick`, plus een toon `kritiek`), zodat ze niet meer zelf een `<a>` of `<button>` om het item heen bouwen met eigen kleur en tikvlak.",
    "Voorstel: een vast tikvlak van 44 px (padding of pseudo-element) en dezelfde focusstaat voor elke vorm van het item, en een regel in de documentatie dat kleur nooit de enige drager is (altijd pictogram en tekst).",
  ],
};

const k3 = `<li><time>14:32:08</time><span>Factuur 2026-0142, concept</span><span>Bewaard</span></li><li><time>14:31:40</time><span>Relatie Vos Bouw</span><span>Bewaard</span></li><li><time>14:29:12</time><span>Boeking 1204</span><span>Bewaard</span></li>`;

export const varianten = [
  variant(
    "Toestand vloeit over",
    `<div class="${X}wrap"><div class="${X}strook"><span class="${N}item ${X}vloei" data-toon="succes" data-stand="online" role="status" aria-live="polite" data-x-si-vloei><span class="${X}stapel" aria-hidden="true">${ic("wifi", X + "i-online")}${ic("wifiUit", X + "i-offline")}${ic("wolkUit", X + "i-cloud")}</span><span data-x-si-tekst>Online</span></span></div><div class="${X}knoppen" role="group" aria-label="Stand van de verbinding (voorbeeld)"><button type="button" class="${X}k" aria-pressed="true" data-x-si-stand="online">Online</button><button type="button" class="${X}k" aria-pressed="false" data-x-si-stand="offline">Offline</button><button type="button" class="${X}k" aria-pressed="false" data-x-si-stand="cloud">Geen cloud</button></div></div>`,
    "Het item blijft op zijn plek: kleur, pictogram en tekst vloeien in 200 tot 250 ms over in plaats van te verdwijnen en terug te komen. De schermlezer hoort de wijziging via `role=\"status\"`. Dit is de aanbevolen standaard voor elk item dat van stand wisselt.",
  ),
  variant(
    "Aanwijzen en indrukken",
    `<div class="${X}strook">${knop("bewaar", "Opgeslagen om 14:32", { popup: false, sr: SR }).replace(`class="${N}item ${N}knop`, `class="${N}item ${N}knop ${X}aanwijs`)}${meldingen(3, 1).replace(`class="${N}item ${N}link`, `class="${N}item ${N}link ${X}aanwijs`)}${versie}</div>`,
    "Aanwijzen kleurt de knop zacht blauw en tilt het pictogram één pixel; indrukken geeft een korte indruk van 80 tot 100 ms. Niets volgt de aanwijzer; toetsenbordfocus (`:focus-visible`) toont dezelfde ondergrond en hetzelfde optillen als hover, naast de focusrand. Alleen voor de items die een knop of koppeling zijn; de versie blijft een stil item. De knop opent hier niets, dus hij heeft geen `aria-expanded`.",
  ),
  variant(
    "Lade komt uit het item",
    `<div class="${X}lwrap"><div class="${X}lade is-open" id="${X}lade" role="dialog" aria-label="Bewaargeschiedenis"><strong>Bewaargeschiedenis</strong><ul>${k3}</ul></div><div class="${X}strook"><button type="button" class="${N}item ${N}knop" aria-haspopup="dialog" aria-expanded="true" aria-controls="${X}lade" data-x-si-lade>${ic("bewaar")}Bewaargeschiedenis${ic("pijl", N + "pijl")}</button></div></div>`,
    "De lade komt uit de knop zelf: vervagen en een kleine schaal en verschuiving vanuit de linkeronderhoek, in 220 tot 260 ms; de pijl draait mee. *Esc*, een klik ernaast of de knop sluit hem weer en de focus keert terug. In de app is de lade een modaal venster met focusval en een sluier; dit niet-modale voorbeeld toont alleen de herkomst van de beweging.",
  ),
  variant(
    "Aandacht bij nieuw",
    `<div class="${X}wrap"><div class="${X}strook"><span class="${N}item ${X}aand" data-toon="aandacht" data-stand="offline" role="status" aria-live="polite" data-x-si-aandacht>${ic("wifiUit", X + "uit")}${ic("wifi", X + "aan")}<span data-x-si-atekst>Offline</span></span><button type="button" class="${X}k" data-x-si-verbinding>Verbinding herstellen</button></div></div>`,
    "Zodra het item aandacht vraagt (offline), tekent een zachte rand twee rustige cycli om het item en staat daarna stil. Herstellen zet het item terug op online zonder effect; opnieuw verbreken speelt de twee cycli opnieuw. Nooit een eindeloze puls.",
  ),
  variant(
    "Getal rolt",
    `<div class="${X}wrap"><div class="${X}strook"><span role="status" aria-live="polite" class="${N}wrap"><a class="${N}item ${N}link" href="#/meldingen" data-nw-si-demo data-x-si-link data-n="3" data-b="1" aria-label="3 ongelezen meldingen, waarvan 1 blokkerend">${ic("inbox")}<span><span class="${X}getal" data-x-si-n>3</span> ongelezen<b class="${N}blok" data-x-si-bl> · <span class="${X}getal" data-x-si-b>1</span> blokkerend</b></span></a></span></div><div class="${X}knoppen"><button type="button" class="${X}k" data-x-si-meld="nieuw">Nieuwe melding</button><button type="button" class="${X}k" data-x-si-meld="blok">Blokkerende melding</button><button type="button" class="${X}k" data-x-si-meld="gelezen">Alles gelezen</button></div></div>`,
    "Een aantal dat verandert rolt kort in de richting van de wijziging (omhoog bij meer, omlaag bij minder, 180 ms). Het item blijft op zijn plaats en de aria-label volgt de nieuwe getallen. In de app verdwijnt de koppeling zonder ongelezen meldingen; hier blijft hij met *0* staan.",
  ),
  variant(
    "Bezig en klaar",
    `<div class="${X}wrap"><div class="${X}strook"><span class="${N}item ${X}sync" data-toon="succes" data-stand="klaar" data-min="32" role="status" aria-live="polite" data-x-si-syncitem><span class="${X}sym" aria-hidden="true"><svg class="${X}ring" viewBox="0 0 24 24" focusable="false"><circle class="${X}spoor" cx="12" cy="12" r="9"/><path class="${X}boog" d="M12 3a9 9 0 0 1 9 9"/></svg><svg class="${X}vink" viewBox="0 0 24 24" focusable="false"><path pathLength="1" d="M20 6 9 17l-5-5"/></svg></span><span data-x-si-synctekst>Opgeslagen om 14:32</span></span><button type="button" class="${X}k" data-x-si-sync>Nu opslaan (voorbeeld)</button></div></div>`,
    "`AutosaveStatus` kent al een bezig-stand (draaiend `Loader2`, *Opslaan…*, daarna *Opgeslagen om {tijd}*). Deze variant voegt alleen de overgang toe: het ringetje maakt plaats voor een vinkje dat zich tekent, op dezelfde plek. Het ringetje draait alleen zolang het wacht. De wachttijd van bijna twee seconden is kunstmatig.",
  ),
  variant(
    "Slot sluit",
    `<div class="${X}strook"><span class="${N}item ${X}slot" data-toon="succes"><svg class="${N}ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path class="${X}beugel" d="M7 11V7a5 5 0 0 1 10 0v4"/><rect x="3" y="11" width="18" height="11" rx="2"/></svg>Lokale database versleuteld</span>${item("neutraal", "info", "Versie 3.4.1")}</div>`,
    "Decoratief: de beugel van het slot valt dicht en één zachte glansstreep loopt eenmalig over de pil, alleen als het item in beeld komt. Daarna staat alles stil. Hoort bij een bijzonder moment (een beveiligd scherm openen), niet bij elke balk; de pil zelf draagt de betekenis ook zonder beweging.",
  ),
  variant(
    "Items schuiven mee",
    `<div class="${X}wrap"><div class="${X}strook ${X}glij" data-x-si-glij><a class="${N}item ${N}link" href="#/meldingen" data-nw-si-demo data-x-si-nieuwe hidden aria-label="3 ongelezen meldingen">${ic("inbox")}<span>3 ongelezen</span></a>${slot}${online}${versie}</div><span class="${N}sr" role="status" data-x-si-sr></span><div class="${X}knoppen"><button type="button" class="${X}k" aria-pressed="false" data-x-si-schuif>Melding binnengekomen</button></div></div>`,
    "Komt er een item bij of valt er een weg, dan glijden de andere items in 260 ms naar hun nieuwe plek (ook naar de volgende regel op een smal scherm), het nieuwe item vervaagt binnen en een verdwijnend item krimpt weg. De balk verspringt zo niet. Een verborgen item (`hidden`) is ook voor een schermlezer weg; een onzichtbare regio meldt de wijziging.",
  ),
];
