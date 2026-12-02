// Sectie AI-geheugenvraag (bestaand onderdeel zonder eigen sectie): GeheugenVraag, GeheugenExtern en GewoonteKaart
// in apps/web/src/paginas/AiGeheugenPagina.tsx. De toestanden tonen wat de code nu doet; de varianten zijn een laag erop.
// AI stelt alleen voor (CLAUDE.md §0.6 I5, I6): een herinnering is nooit een bedrag of een boekingsregel met bedrag
// en er wordt niets bewaard zonder klik van een mens. Alle voorbeeldgegevens zijn verzonnen en alleen voor deze catalogus.
import { variant, staat } from "../runtime.mjs";

const N = "nw-ai-geheugenvraag-";
const X = "im-x-ai-geheugenvraag-";
let teller = 0;
const uid = (p) => `${p}${++teller}`;

const svg = (d, c = "") => `<svg class="${N}ic${c ? " " + c : ""}" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}</svg>`;
const IC = {
  info: svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.1"/>'),
  spark: svg('<path d="M12 3l1.9 5.6 5.6 1.9-5.6 1.9L12 18l-1.9-5.6-5.6-1.9 5.6-1.9z"/><path d="M19 3v4M17 5h4"/>'),
  bulb: svg('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>'),
  vink: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  vinkTeken: svg(`<path class="${X}vp" pathLength="1" d="M5 12.5l4.5 4.5L19 7.5"/>`),
  chev: svg('<path d="m6 9 6 6 6-6"/>', X + "chev"),
  lijst: svg('<path d="M4 6h16M4 12h16M4 18h10"/>'),
};

const ITEMS = [
  "U boekt inkoop bij kantoorleveranciers meestal op Kantoorkosten.",
  "U controleert een nieuwe leverancier eerst zelf voordat u een factuur goedkeurt.",
  "U wilt klantbrieven standaard in het Nederlands.",
];
const TITEL = "Wilt AI dit onthouden?";

const TXT = {
  onthouden: "Onthouden gekozen: de herinneringen gaan naar <code>aiBevestigHerinneringen</code> en de kern keurt elke herinnering opnieuw; daarna verdwijnt de vraag.",
  niet: "Niet onthouden gekozen: er is niets bewaard en de vraag verdwijnt.",
};

// ---------- onderdelen van de toestanden ----------
const knoppen = `<button type="button" class="btn btn-secondary ${N}b" data-gv-a="onthouden">Onthouden</button><button type="button" class="btn btn-text ${N}b" data-gv-a="niet">Niet onthouden</button>`;
const lijst = (items) => `<ul class="${N}lijst">${items.map((t) => `<li>${t}</li>`).join("")}</ul>`;
const kop = (t = TITEL, ic = IC.info) => `<div class="${N}kop"><span class="${N}rond" aria-hidden="true">${ic}</span><p class="${N}titel">${t}</p></div>`;

// Het vlak na de keuze: de component geeft dan niets meer weer; dit kader en de logregel horen alleen bij de catalogus.
const na = (zichtbaar, log) => `<div class="${N}na" data-gv-na${zichtbaar ? "" : " hidden"}><p class="${N}natitel" data-gv-kop>Hier staat niets meer</p><p>In de app geeft de component na deze keuze niets meer weer (hij geeft <code>null</code> terug). Dit kader en de logregel horen alleen bij de catalogus.</p><p class="${N}log" data-gv-log aria-live="polite">${log}</p><button type="button" class="btn btn-text ${N}b" data-gv-a="opnieuw">Vraag opnieuw tonen (catalogus)</button></div>`;

const vraag = (o = {}) => {
  const { items = ITEMS, klaar = false, cls = "", log = "" } = o;
  return `<div class="${N}wrap ${cls}" data-gv="s"><div class="${N}melding" role="status" data-gv-m${klaar ? " hidden" : ""}>${kop()}${lijst(items)}<div class="${N}acties">${knoppen}</div></div>${na(klaar, log)}</div>`;
};

const extern = () => `<div class="${N}wrap" data-gv="s"><div class="${N}melding" role="status" data-gv-m>${kop()}<p class="${N}uitleg">Het lokale model stelde niets voor. Met uw toestemming vraagt de app het aan de externe aanbieder; u ziet eerst wat wordt verstuurd en bevestigt elke herinnering.</p><div class="${N}acties"><button type="button" class="ai-btn ${N}ai" data-gv-a="extern">${IC.spark}<span>Laten voorstellen via een externe aanbieder</span></button></div><p class="${N}uitleg ${N}extra" data-gv-extra role="status" hidden>De aanvraag loopt via de gewone router: eerst de toestemming per functie, dan pseudonimisering (K3) en <em>Wat wordt verstuurd</em>. De desktop weigert deze functie zonder opt-in. Daarna kiest u zelf per herinnering; niets wordt bewaard zonder klik.</p></div></div>`;

const gRij = (t, href, o = {}) => `<li class="${N}grij" data-gv-rij>${IC.spark}<span class="${N}gtekst">${t}</span><a class="${N}nu" href="#${uid(N + "g")}" data-gv-a="nu">Nu doen</a><button type="button" class="btn btn-text ${N}b" data-gv-a="weg">Niet nu</button></li>`;
const GEWOONTEN = [
  "U doet facturen maken meestal op maandag. Wilt u dat nu doen?",
  "U doet een bankimport meestal aan het einde van de maand. Wilt u dat nu doen?",
];
const gKaart = (cls = "") => `<div class="${N}wrap ${cls}" data-gv="g"><div class="card compact ${N}kaart" data-gv-m><div class="card-head"><h4>${IC.bulb} Wilt u …?</h4></div><ul class="${N}glijst">${GEWOONTEN.map((t) => gRij(t)).join("")}</ul><p class="${N}log" data-gv-log aria-live="polite"></p></div><div class="${N}na" data-gv-na hidden><p class="${N}natitel" data-gv-kop>Hier staat niets meer</p><p>Zijn alle suggesties verborgen, dan geeft <code>GewoonteKaart</code> niets weer. Dit kader hoort alleen bij de catalogus.</p><button type="button" class="btn btn-text ${N}b" data-gv-a="opnieuw">Suggesties opnieuw tonen (catalogus)</button></div></div>`;

export const css = `
/* ===== Toestanden ===== */
.${N}wrap { container-type: inline-size; box-sizing: border-box; width: 100%; max-width: 36rem; min-width: 0; }
.${N}wrap [hidden] { display: none !important; }
.${N}wrap :focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${N}melding { box-sizing: border-box; position: relative; min-width: 0; border: 1px solid var(--info-rand); border-left-width: 4px; border-radius: 8px; padding: 16px; background: var(--info-vlak); color: var(--info-tekst); transition: background-color .2s, border-color .2s, color .2s; }
.${N}kop { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.${N}rond { position: relative; display: inline-flex; flex: none; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 999px; background: color-mix(in srgb, var(--surface-lowest) 70%, transparent); }
.${N}ic { flex: none; }
.${N}titel { margin: 0; flex: 1 1 8rem; min-width: 0; font-size: 1rem; font-weight: 600; color: var(--on-surface); overflow-wrap: break-word; }
.${N}uitleg { margin: 8px 0 0; font-size: .86rem; color: var(--on-surface); overflow-wrap: break-word; }
.${N}lijst { margin: 8px 0 0; padding-left: 20px; color: var(--on-surface); }
.${N}lijst li { margin: 2px 0; overflow-wrap: break-word; }
.${N}acties { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
.${N}b { min-width: 44px; }
.${N}ai { height: auto; min-height: 44px; padding: 8px 14px; max-width: 100%; border-radius: 22px; text-align: left; font-size: .9rem; cursor: pointer; }
.${N}ai span { min-width: 0; overflow-wrap: break-word; }
.${N}extra { padding: 10px 12px; border: 1px solid var(--info-rand); border-radius: 6px; background: var(--surface-lowest); }
.${N}vh { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
@container (max-width: 21rem) { .${N}acties > * { flex: 1 1 100%; } }
.${N}na { box-sizing: border-box; min-width: 0; border: 1px dashed var(--outline); border-radius: 8px; padding: 14px 16px; color: var(--on-surface-variant); font-size: .86rem; }
.${N}na p { margin: 0 0 6px; overflow-wrap: break-word; }
.${N}natitel { color: var(--on-surface); font-weight: 600; }
.${N}log { font-size: .78rem; color: var(--on-surface-variant); }
.${N}log:empty { display: none; }
.${N}kaart { min-width: 0; }
.${N}glijst { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }
.${N}grij { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; padding: 4px 0; min-width: 0; color: var(--on-surface); }
.${N}gtekst { flex: 1 1 12rem; min-width: 0; overflow-wrap: break-word; }
.${N}nu { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; padding: 0 12px; border-radius: 6px; background: var(--primary); color: var(--on-primary); font-weight: 600; text-decoration: none; }
.${N}nu:hover { background: var(--primary-container); }
.${N}smal { max-width: 288px; }
.states:has(.${N}wrap), .im-grid:has(.${N}wrap) { grid-template-columns: repeat(auto-fit, minmax(min(26rem, 100%), 1fr)) !important; }

/* ===== Varianten ===== */
.${X}vol { min-width: 0; }
.${X}vol .btn { transition: background-color .15s, transform .12s; }
.${X}vol .btn:active { transform: scale(.98); }
.${X}stat { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; margin: 0; padding: 10px 12px; border: 1px solid var(--succes-rand); border-radius: 8px; background: var(--succes-vlak); color: var(--succes-tekst); font-size: .9rem; }
.${X}stat > span { flex: 1 1 10rem; min-width: 0; overflow-wrap: break-word; }
.${X}in { animation: im-x-ai-geheugenvraag-in .2s cubic-bezier(.2, .8, .2, 1); }
@keyframes im-x-ai-geheugenvraag-in { from { opacity: .4; transform: translateY(4px); } to { opacity: 1; transform: none; } }

/* 1. Rustige vraag met herkomst (standaard) */
.${X}v1 .${N}melding { border-style: dashed; border-left-width: 1px; border-color: var(--secondary); }
.${X}herk { display: inline-flex; align-items: center; gap: 6px; margin: 8px 0 0; padding: 2px 8px; border: 1px solid var(--info-rand); border-radius: 6px; background: var(--surface-lowest); font-size: .74rem; font-weight: 600; color: var(--info-tekst); }
.${X}uit { opacity: 0; transition: opacity .16s; }

/* 2. Per herinnering kiezen */
.${X}kieslijst { list-style: none; margin: 8px 0 0; padding: 0; }
.${X}kies { position: relative; display: flex; align-items: flex-start; gap: 10px; min-height: 44px; padding: 8px 0; cursor: pointer; color: var(--on-surface); overflow-wrap: break-word; }
.${X}kies > span:last-child { flex: 1; min-width: 0; padding-top: 1px; }
.${X}cb { position: absolute; left: 0; top: 0; width: 44px; height: 44px; margin: 0; opacity: 0; cursor: pointer; }
.${X}box { flex: none; display: grid; place-items: center; width: 24px; height: 24px; margin-left: 4px; border: 2px solid var(--outline); border-radius: 6px; background: var(--surface-lowest); color: var(--on-primary); transition: background-color .15s, border-color .15s; }
.${X}box .${N}ic { width: 16px; height: 16px; }
.${X}box path { stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset .18s ease-out; }
.${X}cb:checked + .${X}box { background: var(--primary); border-color: var(--primary); }
.${X}cb:checked + .${X}box path { stroke-dashoffset: 0; }
.${X}cb:focus-visible + .${X}box { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${X}v2 .${N}b:disabled { opacity: .7; }

/* 3. Vinkje op de plek van de knop, dan krimpt de vraag */
.${X}krimp { display: grid; grid-template-rows: 1fr; transition: grid-template-rows .26s cubic-bezier(.2, .8, .2, 1), opacity .26s; }
.${X}krimpin { min-height: 0; overflow: hidden; padding: 3px; margin: -3px; }
[data-stand="dicht"] .${X}krimp { grid-template-rows: 0fr; opacity: 0; }
[data-stand="ok"] .${X}v3knop2 { visibility: hidden; }
[data-stand="ok"] .${X}v3knop1 { pointer-events: none; background: var(--succes-vlak); border-color: var(--succes-rand); color: var(--succes-tekst); }
.${X}v3knop1 { min-width: 8.5rem; }
.${X}vp { stroke-dasharray: 1; stroke-dashoffset: 1; animation: im-x-ai-geheugenvraag-teken .22s ease-out .02s forwards; }
@keyframes im-x-ai-geheugenvraag-teken { to { stroke-dashoffset: 0; } }

/* 4. Waarom deze herinnering? */
.${X}wlijst { list-style: none; margin: 8px 0 0; padding: 0; }
.${X}wrij { display: flex; flex-wrap: wrap; align-items: center; gap: 0 8px; padding: 4px 0; border-top: 1px solid var(--info-rand); color: var(--on-surface); }
.${X}wrij:first-child { border-top: 0; }
.${X}wtekst { flex: 1 1 12rem; min-width: 0; overflow-wrap: break-word; }
.${X}waarom { padding: 0 8px; gap: 4px; font-size: .86rem; }
.${X}chev { width: 14px; height: 14px; transition: transform .22s cubic-bezier(.2, .8, .2, 1); }
.${X}waarom[aria-expanded="true"] .${X}chev { transform: rotate(180deg); }
.${X}pan { flex-basis: 100%; display: grid; grid-template-rows: 0fr; visibility: hidden; opacity: 0; transition: grid-template-rows .24s cubic-bezier(.2, .8, .2, 1), opacity .24s, visibility 0s .24s; }
.${X}pan[data-open="true"] { grid-template-rows: 1fr; visibility: visible; opacity: 1; transition-delay: 0s; }
.${X}pan > p { min-height: 0; overflow: hidden; margin: 0; font-size: .84rem; color: var(--on-surface-variant); }
.${X}pan[data-open="true"] > p { padding: 2px 0 8px; }

/* 5. Rijen die bewaard worden */
.${X}rlijst { list-style: none; margin: 8px 0 0; padding: 0; }
.${X}rrij { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; padding: 6px 0; color: var(--on-surface); }
.${X}rtekst { flex: 1 1 12rem; min-width: 0; overflow-wrap: break-word; }
.${X}slot { display: grid; flex: none; }
.${X}slot > .badge { grid-area: 1 / 1; justify-self: start; transition: opacity .16s, transform .16s; transition-delay: calc(var(--i, 0) * 60ms); }
.${X}slot .${X}sb, .${X}slot .${X}sn { opacity: 0; transform: translateY(4px); }
[data-stand="bewaard"] .${X}slot .${X}sv, [data-stand="niet"] .${X}slot .${X}sv { opacity: 0; transform: translateY(-4px); }
[data-stand="bewaard"] .${X}slot .${X}sb, [data-stand="niet"] .${X}slot .${X}sn { opacity: 1; transform: none; }
[data-stand="bewaard"] .${N}melding { background: var(--succes-vlak); border-color: var(--succes-rand); color: var(--succes-tekst); }
.${X}rond2 { position: absolute; inset: 0; display: inline-flex; align-items: center; justify-content: center; opacity: 0; transition: opacity .16s; }
[data-stand="bewaard"] .${X}rond2 { opacity: 1; }
[data-stand="bewaard"] .${X}rond1 { opacity: 0; }
.${X}rond1 { display: inline-flex; transition: opacity .16s; }

/* 6. Onderlade op de telefoon */
.${X}tel { position: relative; box-sizing: border-box; width: min(100%, 20rem); height: 25rem; margin: 0 auto; overflow: hidden; border: 1px solid var(--outline-variant); border-radius: 22px; background: var(--surface-low); }
.${X}pag { display: flex; flex-direction: column; gap: 10px; height: 100%; padding: 16px; box-sizing: border-box; }
.${X}balk { height: 14px; border-radius: 4px; background: var(--outline-variant); }
.${X}onder { margin-top: auto; padding-bottom: 4px; }
.${X}onder p { margin: 0 0 8px; font-size: .86rem; color: var(--on-surface); }
.${X}lade { position: absolute; left: 0; right: 0; bottom: 0; box-sizing: border-box; padding: 8px 16px 16px; border-top: 1px solid var(--info-rand); border-radius: 18px 18px 0 0; background: var(--surface-lowest); color: var(--on-surface); box-shadow: 0 -6px 18px var(--immersie-schaduw, rgba(15, 42, 92, .10)); transition: transform .26s cubic-bezier(.2, .8, .2, 1), visibility 0s; }
.${X}lade[data-open="false"] { transform: translateY(105%); visibility: hidden; transition: transform .26s cubic-bezier(.2, .8, .2, 1), visibility 0s .26s; }
.${X}greep { width: 36px; height: 4px; margin: 0 auto 10px; border-radius: 2px; background: var(--outline); }
.${X}lade .${N}acties { flex-direction: column; }
.${X}lade .${N}acties > * { flex: none; width: 100%; }

/* 7. Gewoonte wegschuiven met ongedaan maken */
.${X}rij { min-width: 0; }
.${X}inh { display: grid; grid-template-rows: 1fr; transition: grid-template-rows .22s cubic-bezier(.2, .8, .2, 1), opacity .22s; }
.${X}inhin { min-height: 0; overflow: hidden; padding: 4px; margin: -4px; }
.${X}rij[data-weg] .${X}inh { grid-template-rows: 0fr; opacity: 0; }
.${X}ongedaan { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; padding: 2px 0; font-size: .86rem; color: var(--on-surface-variant); }

/* 8. Herinneringen vliegen naar het geheugen (decoratief) */
.${X}kader { position: relative; }
.${X}lucht { visibility: hidden; }
.${X}vlieg { position: absolute; z-index: 2; box-sizing: border-box; max-width: 100%; padding: 4px 10px; border: 1px solid var(--info-rand); border-radius: 999px; background: var(--surface-lowest); color: var(--on-surface); font-size: .8rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; pointer-events: none; will-change: transform, opacity; }
.${X}pil { display: flex; align-items: center; gap: 8px; width: fit-content; max-width: 100%; margin: 12px 0 0 auto; padding: 6px 12px; border: 1px solid var(--info-rand); border-radius: 999px; background: var(--surface-lowest); color: var(--primary); font-size: .86rem; font-weight: 600; }
.${X}getal { display: inline-block; min-width: 1.6em; padding: 0 6px; border-radius: 999px; background: var(--info-vlak); text-align: center; font-variant-numeric: tabular-nums; }
`;

export const js = `(() => {
  const rust = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const TXT = ${JSON.stringify(TXT)};
  const VINK = ${JSON.stringify(IC.vinkTeken)};
  const T = new WeakMap();
  const focus = (el, stil) => { if (!el || stil) return; if (!el.matches("button, a, input, [tabindex]")) el.setAttribute("tabindex", "-1"); el.focus({ preventScroll: true }); };
  const q = (w, s) => w.querySelector(s);
  const H = {};

  // Toestanden: de vraag en de externe route
  H.s = (w, a, stil, k) => {
    const m = q(w, "[data-gv-m]"), n = q(w, "[data-gv-na]"), log = q(w, "[data-gv-log]");
    if (a === "onthouden" || a === "niet") { m.hidden = true; n.hidden = false; log.innerHTML = TXT[a]; focus(q(n, "[data-gv-kop]"), stil); }
    else if (a === "opnieuw") { n.hidden = true; m.hidden = false; focus(q(m, "button"), stil); }
    else if (a === "extern") { const e = q(w, "[data-gv-extra]"); if (e) e.hidden = false; }
  };
  // Toestanden: de gewoontekaart
  H.g = (w, a, stil, k) => {
    const m = q(w, "[data-gv-m]"), n = q(w, "[data-gv-na]"), log = q(w, "[data-gv-log]");
    if (a === "weg") {
      const rij = k.closest("[data-gv-rij]"); if (rij) rij.hidden = true;
      if (!w.querySelector("[data-gv-rij]:not([hidden])")) { m.hidden = true; n.hidden = false; focus(q(n, "[data-gv-kop]"), stil); }
      else focus(q(w, "[data-gv-rij]:not([hidden]) button"), stil);
    } else if (a === "nu") { log.textContent = "Gaat naar het scherm waar u zelf begint; de app voert niets uit en boekt niets."; }
    else if (a === "opnieuw") { w.querySelectorAll("[data-gv-rij]").forEach((r) => { r.hidden = false; }); log.textContent = ""; n.hidden = true; m.hidden = false; focus(q(m, "a"), stil); }
  };
  // 1. Rustige vraag met herkomst
  H.x1 = (w, a, stil, k) => {
    const m = q(w, "[data-gv-m]"), st = q(w, "[data-gv-st]");
    if (a === "onthouden" || a === "niet") {
      if (m.hidden) return;
      q(st, "[data-gv-tekst]").textContent = a === "onthouden" ? "Onthouden. Wijzigen of wissen kan onder AI-geheugen." : "Niet onthouden. Er is niets bewaard.";
      m.classList.add("${X}uit");
      setTimeout(() => { m.hidden = true; m.classList.remove("${X}uit"); st.hidden = false; st.classList.remove("${X}in"); void st.offsetWidth; st.classList.add("${X}in"); focus(st, stil); }, rust ? 0 : 170);
    } else if (a === "opnieuw") {
      st.hidden = true; m.classList.remove("${X}uit"); m.hidden = false; m.classList.remove("${X}in"); void m.offsetWidth; m.classList.add("${X}in"); focus(q(m, "button"), stil);
    }
  };
  // 2. Per herinnering kiezen
  const tel2 = (w) => {
    const n = w.querySelectorAll("[data-gv-cb]:checked").length, b = q(w, "[data-gv-bewaar]");
    b.textContent = n ? "Onthouden (" + n + ")" : "Niets gekozen"; b.disabled = n === 0;
  };
  H.x2 = (w, a, stil, k) => {
    const m = q(w, "[data-gv-m]"), st = q(w, "[data-gv-st]");
    if (a === "onthouden" || a === "niet") {
      const n = w.querySelectorAll("[data-gv-cb]:checked").length, tot = w.querySelectorAll("[data-gv-cb]").length;
      q(st, "[data-gv-tekst]").textContent = a === "niet" || !n ? "Niets onthouden. Er is niets bewaard." : n + " van " + tot + " herinneringen onthouden.";
      m.hidden = true; st.hidden = false; focus(st, stil);
    } else if (a === "opnieuw") {
      w.querySelectorAll("[data-gv-cb]").forEach((c) => { c.checked = true; }); tel2(w); st.hidden = true; m.hidden = false; focus(q(m, "input"), stil);
    }
  };
  // 3. Vinkje op de plek van de knop
  H.x3 = (w, a, stil, k) => {
    const st = q(w, "[data-gv-st]"), k1 = q(w, "[data-gv-a=onthouden]"), k2 = q(w, "[data-gv-a=niet]"), kr = q(w, "[data-gv-krimp]");
    clearTimeout(T.get(w));
    if (a === "onthouden" || a === "niet") {
      if (w.dataset.stand !== "open") return;
      const dicht = (tekst) => { w.dataset.stand = "dicht"; kr.inert = true; q(st, "[data-gv-tekst]").textContent = tekst; st.hidden = false; st.classList.remove("${X}in"); void st.offsetWidth; st.classList.add("${X}in"); focus(st, stil); };
      if (a === "onthouden") {
        w.dataset.stand = "ok"; k1.innerHTML = VINK + "Onthouden"; k2.tabIndex = -1;
        T.set(w, setTimeout(() => dicht("Onthouden. Wijzigen of wissen kan onder AI-geheugen."), rust ? 0 : 1600));
      } else dicht("Niet onthouden. Er is niets bewaard.");
    } else if (a === "opnieuw") {
      w.dataset.stand = "open"; kr.inert = false; st.hidden = true; k1.textContent = "Onthouden"; k2.tabIndex = 0; focus(k1, stil);
    }
  };
  // 4. Waarom deze herinnering?
  H.x4 = (w, a, stil, k) => {
    if (a === "waarom") {
      const open = k.getAttribute("aria-expanded") !== "true";
      k.setAttribute("aria-expanded", String(open));
      const p = q(w, "[id='" + k.getAttribute("aria-controls") + "']"); if (p) p.dataset.open = String(open);
    } else if (a === "onthouden" || a === "niet") {
      const st = q(w, "[data-gv-st]"); q(st, "[data-gv-tekst]").textContent = a === "onthouden" ? "Onthouden. Wijzigen of wissen kan onder AI-geheugen." : "Niet onthouden. Er is niets bewaard.";
      q(w, "[data-gv-m]").hidden = true; st.hidden = false; focus(st, stil);
    } else if (a === "opnieuw") {
      w.querySelectorAll("[data-gv-a=waarom]").forEach((k) => k.setAttribute("aria-expanded", "false"));
      w.querySelectorAll("[data-open]").forEach((p) => { p.dataset.open = "false"; });
      q(w, "[data-gv-st]").hidden = true; q(w, "[data-gv-m]").hidden = false; focus(q(w, "[data-gv-a=onthouden]"), stil);
    }
  };
  // 5. Rijen die bewaard worden
  H.x5 = (w, a, stil, k) => {
    const titel = q(w, "[data-gv-titel]"), acties = q(w, "[data-gv-acties]"), st = q(w, "[data-gv-st]");
    if (a === "onthouden" || a === "niet") {
      if (w.dataset.stand !== "open") return;
      w.dataset.stand = a === "onthouden" ? "bewaard" : "niet"; titel.textContent = a === "onthouden" ? "Onthouden" : "Niet onthouden";
      q(st, "[data-gv-tekst]").textContent = a === "onthouden" ? "De herinneringen staan nu onder AI-geheugen." : "Er is niets bewaard.";
      acties.hidden = true; st.hidden = false; focus(st, stil);
    } else if (a === "opnieuw") {
      w.dataset.stand = "open"; titel.textContent = ${JSON.stringify(TITEL)}; acties.hidden = false; st.hidden = true; focus(q(acties, "button"), stil);
    }
  };
  // 6. Onderlade op de telefoon
  H.x6 = (w, a, stil, k) => {
    const l = q(w, "[data-gv-lade]"), onder = q(w, "[data-gv-onder]"), tekst = q(w, "[data-gv-tekst]"), open = q(w, "[data-gv-a=open]");
    if (a === "onthouden" || a === "niet") {
      tekst.textContent = a === "onthouden" ? "Onthouden. Wijzigen of wissen kan onder AI-geheugen." : "Niet onthouden. Er is niets bewaard.";
      l.dataset.open = "false"; l.inert = true; onder.hidden = false; focus(open, stil);
    } else if (a === "open" || a === "opnieuw") {
      l.dataset.open = "true"; l.inert = false; onder.hidden = true; focus(q(l, "button"), stil);
    }
  };
  // 7. Gewoonte wegschuiven met ongedaan maken
  H.x7 = (w, a, stil, k) => {
    if (a === "weg" || a === "ongedaan") {
      const rij = k.closest("[data-gv-rij]"), inh = q(rij, "[data-gv-inh]"), ong = q(rij, "[data-gv-ong]");
      if (a === "weg") { rij.dataset.weg = "1"; inh.inert = true; ong.hidden = false; focus(q(ong, "button"), stil); }
      else { delete rij.dataset.weg; inh.inert = false; ong.hidden = true; focus(q(inh, "button"), stil); }
    } else if (a === "nu") { q(w, "[data-gv-log]").textContent = "Gaat naar het scherm waar u zelf begint; de app voert niets uit en boekt niets."; }
    else if (a === "opnieuw") {
      w.querySelectorAll("[data-gv-rij]").forEach((rij) => { delete rij.dataset.weg; q(rij, "[data-gv-inh]").inert = false; q(rij, "[data-gv-ong]").hidden = true; });
      q(w, "[data-gv-log]").textContent = "";
    }
  };
  // 8. Herinneringen vliegen naar het geheugen
  H.x8 = (w, a, stil, k) => {
    const m = q(w, "[data-gv-m]"), st = q(w, "[data-gv-st]"), kader = q(w, "[data-gv-kader]"), pil = q(w, "[data-gv-pil]"), tel = q(w, "[data-gv-tel]"), lst = q(w, "[data-gv-lijst]");
    const BASIS = 12;
    if (a === "onthouden") {
      if (w.dataset.stand !== "open") return;
      const items = Array.from(w.querySelectorAll("[data-gv-item]")), n = items.length;
      // eerst alles meten, dan schrijven
      const kr = kader.getBoundingClientRect(), pr = pil.getBoundingClientRect(), rs = items.map((i) => i.getBoundingClientRect());
      const klaar = () => {
        w.querySelectorAll("." + "${X}vlieg").forEach((c) => c.remove());
        m.hidden = true; tel.textContent = String(BASIS + n);
        q(st, "[data-gv-tekst]").textContent = n + " herinneringen onthouden.";
        st.hidden = false; w.dataset.stand = "klaar"; focus(st, stil);
        if (!rust) { tel.animate([{ transform: "translateY(60%)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 200, easing: "cubic-bezier(.2,.8,.2,1)" }); pil.animate([{ transform: "scale(1)" }, { transform: "scale(1.06)" }, { transform: "scale(1)" }], { duration: 240 }); }
      };
      w.dataset.stand = "vlucht";
      if (rust) { klaar(); return; }
      lst.classList.add("${X}lucht");
      const cx = pr.left + pr.width / 2, cy = pr.top + pr.height / 2;
      const klonen = items.map((li, i) => {
        const r = rs[i], c = document.createElement("span"), br = Math.min(r.width, 260);
        c.className = "${X}vlieg"; c.setAttribute("aria-hidden", "true"); c.textContent = li.textContent;
        c.style.cssText = "left:" + (r.left - kr.left) + "px;top:" + (r.top - kr.top) + "px;width:" + br + "px";
        return { c, dx: cx - (r.left + br / 2), dy: cy - (r.top + 14) };
      });
      klonen.forEach((k) => kader.appendChild(k.c));
      const anims = klonen.map((k, i) => k.c.animate([{ transform: "translate(0,0) scale(1)", opacity: 1 }, { transform: "translate(" + k.dx * .75 + "px," + k.dy * .75 + "px) scale(.5)", opacity: 1, offset: .75 }, { transform: "translate(" + k.dx + "px," + k.dy + "px) scale(.25)", opacity: 0 }], { duration: 480, delay: i * 70, easing: "cubic-bezier(.4,0,.2,1)", fill: "both" }));
      Promise.all(anims.map((x) => x.finished)).then(klaar, klaar);
    } else if (a === "niet") {
      if (w.dataset.stand !== "open") return;
      q(st, "[data-gv-tekst]").textContent = "Niet onthouden. Er is niets bewaard."; m.hidden = true; st.hidden = false; w.dataset.stand = "klaar"; focus(st, stil);
    } else if (a === "opnieuw") {
      w.querySelectorAll("." + "${X}vlieg").forEach((c) => c.remove());
      lst.classList.remove("${X}lucht"); m.hidden = false; st.hidden = true; tel.textContent = String(BASIS); w.dataset.stand = "open"; focus(q(m, "button"), stil);
    }
  };

  document.addEventListener("click", (e) => {
    const k = e.target.closest("[data-gv-a]");
    if (!k) return;
    const w = k.closest("[data-gv]");
    if (!w) return;
    if (k.tagName === "A") e.preventDefault();
    const f = H[w.dataset.gv];
    if (f) f(w, k.dataset.gvA, false, k);
  });
  document.addEventListener("change", (e) => {
    const w = e.target.closest && e.target.closest("[data-gv=x2]");
    if (w && e.target.matches("[data-gv-cb]")) tel2(w);
  });
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll("[data-gv^=x]").forEach((w) => { const f = H[w.dataset.gv]; if (f) f(w, "opnieuw", true); });
  });
})();`;

// ---------- varianten: bouwstenen ----------
const wrapV = (soort, inner, extra = "", cls = "") => `<div class="${N}wrap ${X}vol ${cls}" data-gv="${soort}"${extra}>${inner}</div>`;
const stat = (hidden = true) => `<p class="${X}stat" data-gv-st role="status"${hidden ? " hidden" : ""}>${IC.vink}<span data-gv-tekst></span><button type="button" class="btn btn-text ${N}b" data-gv-a="opnieuw">Opnieuw vragen</button></p>`;
const herk = `<p class="${X}herk">${IC.spark}<span>Voorstel van AI · lokaal model</span></p>`;

const v1 = wrapV("x1", `<div class="${N}melding ${X}in" role="status" data-gv-m>${kop(TITEL, IC.spark)}${herk}${lijst(ITEMS)}<div class="${N}acties">${knoppen}</div></div>${stat()}`, "", `${X}v1`);

const v2id = uid(X + "t");
const v2 = wrapV("x2", `<div class="${N}melding" data-gv-m role="group" aria-labelledby="${v2id}"><div class="${N}kop"><span class="${N}rond" aria-hidden="true">${IC.info}</span><p class="${N}titel" id="${v2id}">${TITEL}</p></div><ul class="${X}kieslijst">${ITEMS.map((t) => `<li><label class="${X}kies"><input type="checkbox" class="${X}cb" data-gv-cb checked><span class="${X}box" aria-hidden="true">${svg('<path pathLength="1" d="M5 12.5l4.5 4.5L19 7.5"/>')}</span><span>${t}</span></label></li>`).join("")}</ul><div class="${N}acties"><button type="button" class="btn btn-secondary ${N}b" data-gv-a="onthouden" data-gv-bewaar>Onthouden (3)</button><button type="button" class="btn btn-text ${N}b" data-gv-a="niet">Niet onthouden</button></div></div>${stat()}`, "", `${X}v2`);

const v3 = wrapV("x3", `<div class="${X}krimp" data-gv-krimp><div class="${X}krimpin"><div class="${N}melding" role="status">${kop()}${lijst(ITEMS)}<div class="${N}acties"><button type="button" class="btn btn-secondary ${N}b ${X}v3knop1" data-gv-a="onthouden">Onthouden</button><button type="button" class="btn btn-text ${N}b ${X}v3knop2" data-gv-a="niet">Niet onthouden</button></div></div></div></div>${stat()}`, ` data-stand="open"`);

const v4 = (() => {
  const redenen = [
    "U paste het voorstel voor een boeking aan en koos zelf de rekening Kantoorkosten.",
    "U wijzigde een controlestap in het voorstel; AI stelt voor dat te onthouden.",
    "U verving de aanhef in een concept door een Nederlandse versie.",
  ];
  return wrapV("x4", `<div class="${N}melding" role="status" data-gv-m>${kop()}<ul class="${X}wlijst">${ITEMS.map((t, i) => { const p = uid(X + "p"); return `<li class="${X}wrij"><span class="${X}wtekst">${t}</span><button type="button" class="btn btn-text ${X}waarom" aria-expanded="false" aria-controls="${p}" data-gv-a="waarom">Waarom?${IC.chev}</button><div class="${X}pan" id="${p}" data-open="false"><p>${redenen[i]} Er wordt niets bewaard zonder uw klik op <em>Onthouden</em>.</p></div></li>`; }).join("")}</ul><div class="${N}acties">${knoppen}</div></div>${stat()}`);
})();

const v5 = wrapV("x5", `<div class="${N}melding" role="status"><div class="${N}kop"><span class="${N}rond" aria-hidden="true"><span class="${X}rond1">${IC.info}</span><span class="${X}rond2">${IC.vink}</span></span><p class="${N}titel" data-gv-titel>${TITEL}</p></div><ul class="${X}rlijst">${ITEMS.map((t, i) => `<li class="${X}rrij"><span class="${X}rtekst">${t}</span><span class="${X}slot" style="--i:${i}"><span class="badge badge-info ${X}sv">Voorstel</span><span class="badge badge-succes ${X}sb">${IC.vink}Bewaard</span><span class="badge badge-neutraal ${X}sn">Niet bewaard</span></span></li>`).join("")}</ul><div class="${N}acties" data-gv-acties>${knoppen}</div>${stat()}</div>`, ` data-stand="open"`);

const v6 = (() => {
  const t = uid(X + "t");
  return wrapV("x6", `<div class="${X}tel"><div class="${X}pag" aria-hidden="true"><span class="${X}balk" style="width:55%"></span><span class="${X}balk" style="width:90%"></span><span class="${X}balk" style="width:75%"></span><span class="${X}balk" style="width:40%"></span></div><div class="${X}pag" style="position:absolute;inset:0;pointer-events:none"><div class="${X}onder" data-gv-onder hidden style="pointer-events:auto"><p role="status" data-gv-tekst></p><button type="button" class="btn btn-secondary ${N}b" data-gv-a="open">Vraag opnieuw tonen</button></div></div><section class="${X}lade" data-gv-lade data-open="true" aria-labelledby="${t}"><div class="${X}greep" aria-hidden="true"></div><p class="${N}titel" id="${t}" style="display:flex;gap:8px;align-items:center">${IC.info}${TITEL}</p>${lijst(ITEMS.slice(0, 2))}<div class="${N}acties">${knoppen}</div></section></div>`, "", `${X}v6`);
})();

const v7 = wrapV("x7", `<div class="card compact ${N}kaart"><div class="card-head"><h4>${IC.bulb} Wilt u …?</h4></div><ul class="${N}glijst">${GEWOONTEN.map((t) => `<li class="${X}rij" data-gv-rij><div class="${X}inh" data-gv-inh><div class="${X}inhin"><div class="${N}grij">${IC.spark}<span class="${N}gtekst">${t}</span><a class="${N}nu" href="#${uid(X + "g")}" data-gv-a="nu">Nu doen</a><button type="button" class="btn btn-text ${N}b" data-gv-a="weg">Niet nu</button></div></div></div><div class="${X}ongedaan" data-gv-ong role="status" hidden><span>Verborgen voor vandaag.</span><button type="button" class="btn btn-text ${N}b" data-gv-a="ongedaan">Ongedaan maken</button></div></li>`).join("")}</ul><p class="${N}log" data-gv-log aria-live="polite"></p></div><button type="button" class="btn btn-text ${N}b" data-gv-a="opnieuw">Suggesties opnieuw tonen (catalogus)</button>`);

const v8 = wrapV("x8", `<div class="${X}kader" data-gv-kader><div class="${N}melding" role="status" data-gv-m>${kop()}<ul class="${N}lijst" data-gv-lijst>${ITEMS.map((t) => `<li data-gv-item>${t}</li>`).join("")}</ul><div class="${N}acties">${knoppen}</div></div><p class="${X}pil" data-gv-pil>${IC.lijst}<span>AI-geheugen</span><span class="${X}getal" data-gv-tel aria-live="polite">12</span><span class="${N}vh">herinneringen</span></p></div>${stat()}`, ` data-stand="open"`);

export const sectie = {
  titel: "AI-geheugenvraag (onthouden?)",
  doel: "Na een overgenomen of aangepast AI-voorstel vraagt de app wat het waard is om te onthouden en toont dat als lijst met de knoppen *Onthouden* en *Niet onthouden*; daarnaast de kaart met herkende gewoonten (*Wilt u …?*) en de opt-in voor een externe aanbieder. Er wordt niets bewaard zonder klik van een mens (I6) en een herinnering is nooit een bedrag of een boekingsregel met bedrag (I5). Bestaand onderdeel in apps/web (apps/web/src/paginas/AiGeheugenPagina.tsx, exports GeheugenVraag, GewoonteKaart en GeheugenExtern), niet in packages/ui. De vraag wordt op één plek gebouwd (apps/web/src/paginas/AiTaakKnop.tsx regel 138, in het paneel van elke AI-taakknop; 27 bestanden in apps/web/src importeren AiTaakKnop of useAiTaakKnop, of ze het paneel tonen is niet per bestand nagegaan); GewoonteKaart staat op het startscherm (apps/web/src/app/App.tsx regel 1845). Geen ander bestand in apps/web/src of packages/ui gebruikt de tekstsleutels van deze vraag (gezocht op `aiGeheugen.voorstelTitel` en `aiGewoonte`). Onderscheid: *melding* is de generieke balk waarop de vraag is gebouwd, *ai-voorstel* vraagt om een beslissing over een veld; deze vraag gaat alleen over wat AI later mag weten.",
  kandidaat: false,
  bronbestand: "apps/web/src/paginas/AiGeheugenPagina.tsx",
  exports: ["GeheugenVraag", "GewoonteKaart", "GeheugenExtern"],
  props: [
    ["functie", "AiFunctieCode", "GeheugenVraag en GeheugenExtern: de AI-functie waaruit het voorstel kwam; wordt als bron bij elke bewaarde herinnering doorgegeven aan `aiBevestigHerinneringen`."],
    ["interactie", "string | null", "GeheugenVraag: de beschrijving van wat de gebruiker met het voorstel deed. Zonder interactie (of zonder `aiGeheugenVoorstel` in de poort) vraagt de app niets. Bij GeheugenExtern verplicht (`string`); er gaan ten hoogste 4000 tekens mee, als klasse K3."],
    ["(geen props)", "GewoonteKaart", "De kaart haalt de gewoonten zelf op via `aiGewoonten` en toont alleen die met `vandaag` en een bekende handeling (een onbekende handeling krijgt geen suggestie)."],
    ["voorstel", "AiHerinneringVoorstel[] (intern)", "Elke herinnering heeft een `soort` (`voorkeur` of `feit`) en een korte `tekst`. De vraag toont alleen de tekst, als lijst met opsommingstekens in een `Melding toon=\"info\"` met de titel *Wilt AI dit onthouden?*."],
    ["Onthouden / Niet onthouden", "knoppen (secundair, tekst)", "*Onthouden* bewaart alle getoonde herinneringen via `aiBevestigHerinneringen` en sluit daarna de vraag; *Niet onthouden* sluit de vraag zonder iets te bewaren. Er is geen keuze per herinnering."],
    ["aiGeheugen", "instelling `extra.aiGeheugen`", "De globale uit-knop (*AI-geheugen* bij de animatie-instellingen). Staat die uit, dan geven GeheugenVraag en GewoonteKaart niets weer."],
    ["geheugenAan en externAan", "AiGeheugenInstelling", "Alleen als het lokale model niets voorstelde en beide aan staan, toont de vraag de externe route (GeheugenExtern) met de knop *Laten voorstellen via een externe aanbieder*."],
  ],
  staten: [
    staat(
      "Voorstel met één herinnering",
      vraag({ items: ITEMS.slice(0, 1) }),
      "`GeheugenVraag` met één voorgestelde herinnering: een informatiemelding met titel *Wilt AI dit onthouden?*, de herinnering als lijst, de knoppen *Onthouden* (secundair) en *Niet onthouden* (tekst). Er wordt niets bewaard zonder klik (I6). Probeer een knop: de vraag verdwijnt, zoals in de app; het kader dat dan verschijnt en de logregel horen alleen bij de catalogus. Een herinnering noemt nooit een bedrag."
    ),
    staat(
      "Meerdere herinneringen",
      vraag(),
      "Meerdere herinneringen onder elkaar in één vraag. *Onthouden* bewaart ze allemaal samen; kiezen per herinnering kan nu niet en staat bij de varianten. Elke herinnering keurt de desktop opnieuw bij het bewaren (geen bedrag, geen persoonsgegeven)."
    ),
    staat(
      "Na Onthouden (de vraag verdwijnt)",
      vraag({ klaar: true, log: TXT.onthouden }),
      "Na een klik op *Onthouden* of *Niet onthouden* geeft de component niets meer weer: `setKlaar(true)` en daarna `null`. Er komt geen bevestiging in beeld; het kader en de statusregel hierboven zijn alleen voor de catalogus (zie de verbeterpunten). *Vraag opnieuw tonen* herstelt het voorbeeld."
    ),
    staat(
      "Externe opt-in (AI-GEHEUGEN-3)",
      extern(),
      "`GeheugenExtern`: alleen als het lokale model niets voorstelde en de gebruiker het meesturen naar een externe aanbieder heeft aangezet. De knop gaat via de gewone router, dus met toestemming per functie, pseudonimisering (K3) en *Wat wordt verstuurd*; de desktop weigert deze functie zonder opt-in. In dit voorbeeld toont de knop alleen de uitleg; de app toont daarna het voorstel dat de gebruiker per herinnering bevestigt."
    ),
    staat(
      "Kaart met herkende gewoonten",
      gKaart(),
      "`GewoonteKaart` op het startscherm: kaart *Wilt u …?* met een lamppictogram, per gewoonte een regel *U doet … meestal …. Wilt u dat nu doen?*, de koppeling *Nu doen* (gaat naar het scherm waar u zelf begint; zonder bekend scherm ontbreekt de koppeling) en de tekstknop *Niet nu*. Er wordt niets uitgevoerd of geboekt."
    ),
    staat(
      "Geheugen uit (niets getoond)",
      `<div class="${N}wrap"><div class="${N}na"><p class="${N}natitel">Hier staat niets, met opzet</p><p>Staat <em>AI-geheugen</em> bij de animatie-instellingen uit (<code>extra.aiGeheugen</code> is <code>false</code>), dan vraagt de app niets en toont ze geen gewoonten: <code>GeheugenVraag</code> en <code>GewoonteKaart</code> geven <code>null</code> terug. Ook zonder lokaal voorstel en zonder externe opt-in blijft de vraag weg.</p></div></div>`,
      "Er is geen aparte lege toestand en geen uitleg in de app: de component is gewoon afwezig. Dit kader legt dat alleen in de catalogus uit. Alles blijft werken zonder AI-geheugen."
    ),
    staat(
      "Smal scherm (320 px)",
      vraag({ cls: N + "smal" }),
      "Op een smalle breedte (vanaf het vlak smaller dan 21 rem, dus een telefoon) staan de knoppen onder elkaar op volle breedte (containerquery op de breedte van het vlak); breder staan ze naast elkaar. Dat is het voorstel: in de code staan de knoppen nu in één `div` met `flex gap-2` zonder `flex-wrap`."
    ),
  ],
  verbeterpunten: [
    "Voorstel: toon na *Onthouden* een korte statusregel (*Onthouden; wijzigen of wissen kan onder AI-geheugen*) in plaats van de vraag zonder woord te laten verdwijnen, en vang een mislukte bevestiging op. De code doet nu `void poort.aiBevestigHerinneringen?.(…).finally(() => setKlaar(true))` zonder `catch`: bij een fout verdwijnt de vraag ook, en de gebruiker weet niet dat er niets is bewaard.",
    "Voorstel: knoppen op een telefoon gestapeld op volle breedte (en `flex-wrap`), en één component voor de vraag, de externe route en de gewoontekaart in packages/ui, met de AI-herkenning (pictogram en herkomstlabel) van `ai-voorstel` zodat de vraag als AI-uitkomst herkenbaar is. Nu bouwen GeheugenVraag en GeheugenExtern allebei zelf de knoppenrij.",
    "Voorstel: laat de gebruiker per herinnering kiezen (nu is het alles of niets) en laat een herinnering uitleggen waaruit ze volgt, zodat *Onthouden* een bewuste keuze is. Dat past bij de regel dat AI alleen voorstelt (I6); de kern blijft elke herinnering opnieuw keuren.",
  ],
};

export const varianten = [
  variant(
    "Rustige vraag met herkomst",
    v1,
    "Dezelfde vraag met het vaste AI-pictogram, een herkomstlabel (*Voorstel van AI · lokaal model*) en een gestippelde rand, zodat de vraag als AI-uitkomst herkenbaar is zonder beweging. De vraag komt één keer rustig binnen (200 ms) en na een keuze maakt een statusregel op dezelfde plek duidelijk wat er gebeurde (*Opnieuw vragen* is alleen voor de catalogus). Voorgestelde standaard."
  ),
  variant(
    "Per herinnering kiezen",
    v2,
    "Elke herinnering krijgt een eigen vakje (alle drie staan aan, zoals de huidige knop alles bewaart); de knop telt mee (*Onthouden (2)*) en staat uit zonder keuze. Het vinkje tekent zich in 180 ms, zonder effect buiten het vakje. Voorstel; in de app bewaart *Onthouden* nu alles."
  ),
  variant(
    "Vinkje op de plek van de knop",
    v3,
    "*Onthouden* verandert op zijn plek in een groen vinkje met tekst; na een korte tel krimpt de vraag weg en blijft één statusregel staan. Wie *Niet onthouden* kiest, ziet de vraag direct krimpen. Een van de twee voorstellen voor een bevestiging die de app nu niet geeft."
  ),
  variant(
    "Waarom deze herinnering?",
    v4,
    "Per herinnering een knop *Waarom?* die de herleiding uitklapt (hoogte en doorzichtigheid in 240 ms, pijl draait). De teksten zijn een ontwerpvoorstel: de app toont nu alleen de herinnering zelf. Er wordt niets bewaard zonder klik op *Onthouden*."
  ),
  variant(
    "Rijen die bewaard worden",
    v5,
    "Na een keuze vloeit elk label op zijn plek over van *Voorstel* naar *Bewaard* (of *Niet bewaard*), een rij na de ander, en de melding kleurt zacht groen met een vinkje in plaats van het info-pictogram. De titel verandert op dezelfde plek."
  ),
  variant(
    "Onderlade op de telefoon",
    v6,
    "Op een telefoon komt de vraag als onderlade omhoog (260 ms, geen sluier: de pagina blijft bruikbaar), met de knoppen onder elkaar op volle breedte. Na een keuze zakt de lade weg en staat er een statusregel met *Vraag opnieuw tonen*; een gesloten lade is niet te bereiken met Tab."
  ),
  variant(
    "Gewoonte wegschuiven met ongedaan maken",
    v7,
    "Bij de gewoontekaart krimpt een regel na *Niet nu* in 220 ms weg en maakt plaats voor *Verborgen voor vandaag. Ongedaan maken*; de overige regels schuiven op. *Nu doen* gaat naar het scherm waar u zelf begint en voert niets uit."
  ),
  variant(
    "Herinneringen vliegen naar het geheugen",
    v8,
    "Decoratief, hoogstens één keer per keuze: na *Onthouden* schuiven de herinneringen in 480 ms als kleine labels naar de knop *AI-geheugen*, waarna het aantal kort inrolt. Alleen `transform` en `opacity`; bij verminderde beweging staat direct de eindtoestand. Alleen voor een plek waar sfeer past, niet voor elke vraag."
  ),
];
