// Sectie AI-stand in de statusbalk (bestaand onderdeel zonder eigen sectie): de samenvatting van de AI als link naar
// Instellingen -> AI (aiSamenvatting in apps/web/src/app/labels.ts) en de LokaleAiChip met voortgangsvulling
// (apps/web/src/app/LokaleAi.tsx). De toestanden tonen wat de app nu doet; de varianten zijn een laag erop.
// Alle voorbeeldtekst is verzonnen. AI stelt alleen voor en noemt hier geen bedrag; zonder AI werkt alles (CLAUDE.md §0.8).
import { variant, staat } from "../runtime.mjs";

const N = "nw-ai-statusitem-";
const X = "im-x-ai-statusitem-";

const IC = {
  spark: `<svg class='${N}ic' viewBox='0 0 24 24' focusable='false' aria-hidden='true'><path d='M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z'/><path d='M19 16v4M17 18h4'/></svg>`,
  op: `<svg class='${N}ic' viewBox='0 0 24 24' focusable='false' aria-hidden='true'><path d='m18 15-6-6-6 6'/></svg>`,
  kruis: `<svg class='${N}ic' viewBox='0 0 24 24' focusable='false' aria-hidden='true'><path d='M18 6 6 18M6 6l12 12'/></svg>`,
  wifi: `<svg class='${N}ic' viewBox='0 0 24 24' focusable='false' aria-hidden='true'><path d='M12 20h.01'/><path d='M2 8.82a15 15 0 0 1 20 0'/><path d='M5 12.859a10 10 0 0 1 14 0'/><path d='M8.5 16.429a5 5 0 0 1 7 0'/></svg>`,
  info: `<svg class='${N}ic' viewBox='0 0 24 24' focusable='false' aria-hidden='true'><circle cx='12' cy='12' r='10'/><path d='M12 16v-4M12 8h.01'/></svg>`,
  vink: `<svg class='${N}ic' viewBox='0 0 24 24' focusable='false' aria-hidden='true'><path class='${X}vinkpad' pathLength='1' d='M20 6 9 17l-5-5'/></svg>`,
};

const MODEL = "gemma3:4b";

/** De samenvatting als link naar Instellingen → AI (zoals de Statusitem in een a-element). */
const link = (toon, tekst, o = {}) =>
  `<a class="${N}link ${o.klasse || ""}" data-toon="${toon}" href="#nw-ai-statusitem-instellingen" data-nw-aisi-open title="${tekst} — Instellingen → AI openen"${o.attr || ""}>${o.icoon || IC.spark}<span class="${N}t">${tekst}</span></a>`;

const tijd = (p) => {
  const s = (100 - p) * 2.4;
  return s < 60 ? `${Math.max(1, Math.round(s))} s` : `${Math.ceil(s / 60)} min`;
};
const woorden = (p) => {
  const s = (100 - p) * 2.4;
  if (s < 60) return `nog ${Math.max(1, Math.round(s))} seconden`;
  const m = Math.ceil(s / 60);
  return m === 1 ? "nog 1 minuut" : `nog ${m} minuten`;
};

/** De chip met voortgangsvulling; zonder p (null) is de balk onbepaald en blijft de vulling leeg. */
const chip = (p, o = {}) => {
  const bepaald = p !== null;
  const tekst = bepaald ? `AI installeren · ${p}% · nog ${tijd(p)}` : "AI installeren";
  const label = bepaald ? `AI installeren, ${p} procent, ${woorden(p)}. Openen` : "AI installeren. Openen";
  return `<span class="${N}chip ${o.klasse || ""}" data-soort="bezig"${bepaald ? ` data-aisi-p style="--p:${p / 100}"` : ""}><span class="${N}vulhok"><span class="${N}vul" role="progressbar" aria-label="AI installeren" aria-valuemin="0" aria-valuemax="100"${bepaald ? ` aria-valuenow="${p}"` : ""} aria-valuetext="${tekst}"></span></span><button type="button" class="${N}chipknop" data-nw-aisi-open aria-label="${label}" title="${tekst}"><span>AI installeren</span>${bepaald ? `<span> · </span><span class="${N}cp">${p}%</span><span class="${N}cr"> · nog ${tijd(p)}</span>` : ""}${IC.op}</button></span>`;
};

const gestopt = (o = {}) =>
  `<span class="${N}chip ${o.klasse || ""}" data-soort="gestopt"><button type="button" class="${N}chipknop" data-nw-aisi-open aria-label="AI-installatie gestopt. Openen" title="AI-installatie gestopt · Openen"><span>AI-installatie gestopt · Openen</span>${IC.op}</button><button type="button" class="${N}verberg" data-nw-aisi-verberg aria-label="Melding over de gestopte AI-installatie verbergen" title="Melding over de gestopte AI-installatie verbergen">${IC.kruis}</button></span>`;

// De vaste items van de echte Statusbalk: links de opslagstand, rechts (na de eigen items) Online en de versie.
const vast = (icoon, t) => `<span class="${N}ander">${icoon}${t}</span>`;
const ruimte = `<span class="${N}ruimte" aria-hidden="true"></span>`;
const bar = (rechts, o = {}) =>
  `<footer class="${N}bar ${o.klasse || ""}" aria-label="Status">${vast("", "Versleuteld")}${ruimte}<span class="${N}groep">${rechts}<span class="${N}ander ${N}online">${IC.wifi}Online</span>${vast(IC.info, "Versie 3.4.1")}</span></footer>`;
const uit = `<p class="${N}uit" role="status"></p>`;
const app = (rechts, o = {}) =>
  `<div class="${N}app ${o.klasse || ""}"${o.attr || ""}><div class="${N}inh"><b>Overzicht</b><span class="${N}sk" style="width:70%"></span><span class="${N}sk" style="width:46%"></span>${o.extra || ""}</div>${bar(rechts)}</div>`;
const knop = (tekst, attr, klasse = "btn btn-secondary") => `<button type="button" class="${klasse}" ${attr}>${tekst}</button>`;

export const css = `
.states > .state:has(.${N}breed), .im-grid > .im-state:has(.${X}breed) { grid-column: 1 / -1; }
.${X}breed { width: 100%; min-width: 0; }
.${N}app { container-type: inline-size; position: relative; display: flex; flex-direction: column; width: 100%; min-width: 0; border: 1px solid var(--outline-variant); border-radius: 10px; overflow: hidden; background: var(--surface); text-align: left; }
.${N}inh { display: grid; gap: 8px; align-content: start; flex: 1; padding: 12px 14px; min-width: 0; font-size: .85rem; }
.${N}sk { display: block; height: 8px; border-radius: 4px; background: var(--surface-container); }
.${N}bar { position: relative; display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; min-height: 36px; padding: 3px 10px; border-top: 1px solid var(--outline-variant); background: var(--surface-lowest); color: var(--on-surface-variant); font-size: .75rem; }
.${N}ruimte { flex: 1 1 0; min-width: 0; }
.${N}groep { display: inline-flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 4px 8px; min-width: 0; }
.${N}ic { flex: none; width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.${N}link { position: relative; display: inline-flex; align-items: center; gap: 6px; min-height: 28px; padding: 0 8px; border: 0; border-radius: 6px; background: transparent; color: var(--on-surface-variant); font: inherit; white-space: nowrap; text-decoration: none; cursor: pointer; transition: background-color .15s; }
.${N}link::after, .${N}chipknop::after, .${N}verberg::after { content: ""; position: absolute; inset: -8px -2px; }
.${N}link:hover { background: var(--surface-low); }
.${N}link:is(:focus-visible), .${N}chipknop:focus-visible, .${N}verberg:focus-visible { outline: 2px solid var(--primary); outline-offset: 1px; }
.${N}link[data-toon="succes"] { color: var(--succes-tekst); }
.${N}link[data-toon="aandacht"] { color: var(--aandacht-tekst); }
.${N}link[data-toon="info"] { color: var(--info-tekst); }
.${N}chip { position: relative; display: inline-flex; align-items: center; border: 1px solid var(--primary); border-radius: 6px; background: var(--info-vlak); color: var(--primary); font-variant-numeric: tabular-nums; }
.${N}chip[hidden] { display: none; }
.${N}chip[data-soort="gestopt"] { border-color: var(--aandacht-rand); background: var(--aandacht-vlak); color: var(--aandacht-tekst); }
.${N}vulhok { position: absolute; inset: 0; overflow: hidden; border-radius: 5px; pointer-events: none; }
.${N}vul { position: absolute; inset: 0; background: var(--primary); opacity: .22; transform: scaleX(var(--p, 0)); transform-origin: left; transition: transform .3s ease-out; }
.${N}chipknop { position: relative; display: inline-flex; align-items: center; gap: 4px; min-height: 26px; padding: 0 8px; border: 0; border-radius: 5px; background: transparent; color: inherit; font: inherit; white-space: nowrap; cursor: pointer; }
.${N}verberg { position: relative; display: inline-flex; align-items: center; justify-content: center; min-width: 26px; min-height: 26px; padding: 0 4px; border: 0; border-radius: 5px; background: transparent; color: inherit; cursor: pointer; }
.${N}ander { display: inline-flex; align-items: center; gap: 6px; min-height: 28px; white-space: nowrap; }
.${N}online { color: var(--succes-tekst); }
.${N}na { display: none; }
.${N}app[data-klaar] .${N}chip { display: none; }
.${N}app[data-klaar] .${N}voor { display: none; }
.${N}app[data-klaar] .${N}na { display: inline-flex; }
.${N}uit { flex-basis: 100%; min-height: 1.4em; margin: 8px 0 0; font-size: .8125rem; color: var(--on-surface-variant); }
.${N}rij { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-top: 10px; min-width: 0; }
.${N}stapel { display: grid; gap: 10px; min-width: 0; }
.${N}kader { flex: 1 1 250px; max-width: 300px; min-width: 0; }
.${N}kader > p { margin: 0 0 6px; font-size: .78rem; font-weight: 600; color: var(--on-surface-variant); }
.${N}tel { width: 100%; border-radius: 20px; }
.${N}tel .${N}inh { min-height: 90px; }
.${N}telkop { display: flex; align-items: center; min-height: 40px; padding: 0 14px; border-bottom: 1px solid var(--outline-variant); background: var(--surface-lowest); font-weight: 600; font-size: .9rem; }

/* Smal: de regel breekt af zoals de echte Statusbalk (flex-wrap); alleen de aanraakdoelen worden groter. Niets verdwijnt. */
@container (max-width: 459px) {
  .${N}bar { gap: 4px 12px; padding: 4px 8px; }
  .${N}groep { flex: 1 1 auto; justify-content: flex-start; gap: 4px 12px; }
  .${N}link, .${N}chipknop { min-height: 32px; }
  .${N}link { max-width: 100%; white-space: normal; }
  .${N}verberg { min-width: 32px; min-height: 32px; }
}
@media (prefers-reduced-motion: reduce) { .${N}vul, .${N}link { transition: none; } }

/* ===== Variant 1: Vullende chip (standaard) ===== */
.${X}vul .${N}vul { animation: ${X}groei .4s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}groei { from { transform: scaleX(0); } }

/* ===== Variant 2: Stand wisselt zacht ===== */
.${X}wissel .${N}link { transition: color .25s, background-color .15s; }
.${X}nieuw { animation: ${X}in .22s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}in { from { opacity: 0; transform: translateY(3px); } to { opacity: 1; transform: none; } }
.${X}keuze { margin: 12px 0 0; padding: 0; border: 0; min-width: 0; }
.${X}keuze legend { padding: 0; margin-bottom: 6px; font-size: .74rem; color: var(--on-surface-variant); }
.${X}pillen { display: flex; flex-wrap: wrap; gap: 6px; }
.${X}pil { position: relative; display: inline-flex; min-width: 0; }
.${X}pil input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.${X}pil span { display: inline-flex; align-items: center; min-height: 44px; padding: 0 12px; border: 1px solid var(--outline-variant); border-radius: 999px; background: var(--surface-lowest); font-size: .8125rem; color: var(--on-surface); transition: background-color .2s, border-color .2s, color .2s; }
.${X}pil input:checked + span { border-color: var(--primary); background: var(--surface-low); color: var(--primary); font-weight: 600; }
.${X}pil input:focus-visible + span { outline: 2px solid var(--primary); outline-offset: 2px; }

/* ===== Variant 3: Voortgangsring ===== */
.${X}ringlink { gap: 8px; }
.${X}ring { position: relative; flex: none; display: inline-grid; place-items: center; width: 24px; height: 24px; color: var(--info-tekst); }
.${X}ring svg { position: absolute; inset: 0; width: 24px; height: 24px; fill: none; stroke-width: 2.4; transform: rotate(-90deg); }
.${X}ring .${X}spoor { stroke: var(--outline-variant); }
.${X}ring .${X}waarde { stroke: currentColor; stroke-linecap: round; stroke-dasharray: 100; stroke-dashoffset: calc(100 - var(--p, 0) * 100); transition: stroke-dashoffset .3s ease-out; }
.${X}ring .${N}ic { position: relative; width: 12px; height: 12px; }
.${X}ring [role="progressbar"] { position: absolute; inset: 0; }
.${X}ringlink .${X}pct { font-variant-numeric: tabular-nums; }
@media (prefers-reduced-motion: reduce) { .${X}ring .${X}waarde { transition: none; } }

/* ===== Variant 4: Lade met details ===== */
.${X}lade .${N}inh { min-height: 250px; }
@container (max-width: 459px) { .${X}lade .${N}inh { min-height: 310px; } }
.${X}trek { cursor: pointer; }
.${X}trek[aria-expanded="true"] { background: var(--surface-low); }
.${X}pop { position: absolute; right: 8px; bottom: calc(100% + 6px); z-index: 3; width: min(310px, calc(100% - 16px)); max-height: 276px; overflow-y: auto; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); color: var(--on-surface); font-size: .8125rem; white-space: normal; overflow-wrap: break-word; box-shadow: 0 6px 18px rgba(11,28,48,.12); transform-origin: bottom right; opacity: 0; visibility: hidden; transform: translateY(6px) scale(.97); transition: opacity .22s ease-out, transform .22s cubic-bezier(.2,.8,.2,1), visibility 0s .22s; }
.${X}pop[data-open] { opacity: 1; visibility: visible; transform: none; transition: opacity .22s ease-out, transform .22s cubic-bezier(.2,.8,.2,1), visibility 0s; }
.${X}pop h4 { margin: 0 0 6px; font-size: .875rem; }
.${X}pop dl { display: grid; grid-template-columns: auto 1fr; gap: 4px 12px; margin: 0 0 8px; }
.${X}pop dt { color: var(--on-surface-variant); }
@container (max-width: 459px) { .${X}pop dl { grid-template-columns: 1fr; gap: 0; } .${X}pop dd { margin-bottom: 4px; } }
.${X}pop dd { margin: 0; min-width: 0; }
.${X}pop p { margin: 0 0 8px; color: var(--on-surface-variant); }
.${X}pop .${N}link { min-height: 36px; padding: 0 10px; border: 1px solid var(--outline-variant); color: var(--primary); }

/* ===== Variant 5: Telefoon, pictogramstip met lade ===== */
.${X}tel { position: relative; width: 100%; max-width: 300px; min-height: 360px; margin-inline: auto; border-color: var(--outline); border-radius: 22px; }
.${X}stip[data-toon="info"] { color: var(--info-tekst); }
.${X}stip[data-toon="aandacht"] { color: var(--aandacht-tekst); }
.${X}stip[data-toon="neutraal"] { color: var(--on-surface-variant); }
.${X}tel .${N}telkop { justify-content: space-between; gap: 8px; }
.${X}stip { position: relative; display: inline-flex; align-items: center; gap: 6px; min-width: 44px; min-height: 44px; padding: 0 8px; border: 0; border-radius: 22px; background: transparent; font: inherit; font-size: .8125rem; cursor: pointer; }
.${X}stip:focus-visible { outline: 2px solid var(--primary); outline-offset: 1px; }
.${X}scrim { position: absolute; inset: 0; z-index: 2; background: var(--on-surface); opacity: 0; visibility: hidden; transition: opacity .25s, visibility 0s .25s; }
.${X}scrim[data-open] { opacity: .18; visibility: visible; transition: opacity .25s, visibility 0s; }
.${X}blad { position: absolute; left: 0; right: 0; bottom: 0; z-index: 3; display: grid; gap: 10px; padding: 10px 16px 18px; border-top: 1px solid var(--outline-variant); border-radius: 18px 18px 0 0; background: var(--surface-lowest); font-size: .875rem; transform: translateY(105%); visibility: hidden; transition: transform .26s cubic-bezier(.2,.8,.2,1), visibility 0s .26s; }
.${X}blad[data-open] { transform: none; visibility: visible; transition: transform .26s cubic-bezier(.2,.8,.2,1), visibility 0s; }
.${X}greep { justify-self: center; width: 44px; height: 4px; border-radius: 4px; background: var(--outline-variant); }
.${X}blad h4 { margin: 0; font-size: .95rem; }
.${X}blad p { margin: 0; color: var(--on-surface-variant); }
.${X}blad .btn { min-height: 48px; width: 100%; }

/* ===== Variant 6: Aandacht bij gestopt ===== */
.${X}puls::after { content: ""; position: absolute; top: -4px; right: -4px; width: 9px; height: 9px; border: 2px solid var(--surface-lowest); border-radius: 50%; background: var(--aandacht-tekst); pointer-events: none; }
.${X}puls::before { content: ""; position: absolute; inset: -1px; border: 2px solid var(--aandacht-rand); border-radius: 7px; opacity: 0; pointer-events: none; animation: ${X}ring 1.1s ease-out 2 both; }
@keyframes ${X}ring { 0% { opacity: .8; transform: scale(1); } 100% { opacity: 0; transform: scale(1.14, 1.5); } }

/* ===== Variant 7: Klaar-moment ===== */
.${X}pil2 { display: none; align-items: center; gap: 6px; min-height: 28px; padding: 0 10px; border: 1px solid var(--succes-rand); border-radius: 6px; background: var(--succes-vlak); color: var(--succes-tekst); white-space: nowrap; animation: ${X}in .22s cubic-bezier(.2,.8,.2,1) both; }
.${N}app[data-klaar="1"] .${X}pil2 { display: inline-flex; }
.${X}klaar .${N}app[data-klaar="1"] .${N}na { display: none; }
.${X}vinkpad { stroke-dasharray: 1; animation: ${X}teken .45s .1s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}teken { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }

/* ===== Variant 8: Glazen dok met glans ===== */
.${X}dokapp { min-height: 170px; }
.${X}tint { display: block; height: 30px; border-radius: 6px; background: color-mix(in srgb, var(--primary) 16%, var(--surface)); }
.${X}tint:nth-of-type(2) { width: 62%; background: color-mix(in srgb, var(--aandacht-tekst) 14%, var(--surface)); }
.${X}dokapp .${N}bar { position: absolute; left: 8px; right: 8px; bottom: 8px; border: 1px solid var(--outline-variant); border-radius: 12px; background: color-mix(in srgb, var(--surface-lowest) 72%, transparent); backdrop-filter: blur(8px); }
.${X}dokapp .${N}vulhok::after { content: ""; position: absolute; top: 0; bottom: 0; left: 0; width: 45%; background: linear-gradient(100deg, transparent, color-mix(in srgb, var(--im-wit, #fff) 60%, transparent), transparent); transform: translateX(-120%); animation: ${X}glans 1.1s .3s ease-out 1 both; }
@keyframes ${X}glans { to { transform: translateX(260%); } }
`;

export const js = `(() => {
  const N = "nw-ai-statusitem-", X = "im-x-ai-statusitem-";
  const tijd = (s) => (s < 60 ? Math.max(1, Math.round(s)) + " s" : Math.ceil(s / 60) + " min");
  const woorden = (s) => (s < 60 ? "nog " + Math.max(1, Math.round(s)) + " seconden" : Math.ceil(s / 60) === 1 ? "nog 1 minuut" : "nog " + Math.ceil(s / 60) + " minuten");
  const figuur = (el) => (el && el.closest ? el.closest("figure") : null);
  const melding = (fig, tekst) => {
    const r = fig && fig.querySelector("." + N + "uit");
    if (!r) return;
    r.textContent = tekst;
    clearTimeout(r._t);
    r._t = setTimeout(() => { r.textContent = ""; }, 5000);
  };
  // De waarde die nu getoond wordt: klaar is 100, anders de laatst gezette waarde of die van de eerste voortgangsbalk in de figuur.
  const huidig = (fig) => {
    if (fig.querySelector("." + N + "app[data-klaar]")) return 100;
    if (fig.dataset.aisiP !== undefined) return Number(fig.dataset.aisiP);
    const pb = fig.querySelector("[data-aisi-p] [role=progressbar]");
    const v = pb ? Number(pb.getAttribute("aria-valuenow")) : NaN;
    return Number.isFinite(v) ? v : 0;
  };
  function zet(fig, p) {
    p = Math.max(0, Math.min(100, Math.round(p)));
    const s = (100 - p) * 2.4;
    fig.dataset.aisiP = String(p);
    fig.querySelectorAll("[data-aisi-p]").forEach((c) => {
      c.style.setProperty("--p", String(p / 100));
      const tekst = "AI installeren \\u00b7 " + p + "% \\u00b7 nog " + tijd(s);
      c.querySelectorAll("." + N + "cp, ." + X + "pct").forEach((e) => { e.textContent = p + "%"; });
      c.querySelectorAll("." + N + "cr").forEach((e) => { e.textContent = " \\u00b7 nog " + tijd(s); });
      c.querySelectorAll("[role=progressbar]").forEach((e) => { e.setAttribute("aria-valuenow", String(p)); e.setAttribute("aria-valuetext", tekst); });
      c.querySelectorAll("." + N + "chipknop").forEach((e) => { e.setAttribute("aria-label", "AI installeren, " + p + " procent, " + woorden(s) + ". Openen"); e.title = tekst; });
    });
    // Alleen de tekst: de link kan ook een ring met een progressbar bevatten.
    fig.querySelectorAll("[data-aisi-dl]").forEach((e) => { (e.querySelector("." + N + "t") || e).textContent = "AI: model downloaden " + p + "%"; });
    fig.querySelectorAll("." + N + "app").forEach((a) => {
      if (!a.querySelector("[data-aisi-p]") && !a.querySelector("." + N + "na")) return;
      const was = a.hasAttribute("data-klaar");
      if (p >= 100) {
        a.dataset.klaar = a.querySelector("." + X + "pil2") ? "1" : "rust";
        if (!was) {
          melding(fig, "AI staat aan: lokaal model ${MODEL}. Er wordt niets zonder uw klik geboekt.");
          if (a.dataset.klaar === "1") { clearTimeout(a._k); a._k = setTimeout(() => { a.dataset.klaar = "rust"; }, 4000); }
        }
      } else { a.removeAttribute("data-klaar"); clearTimeout(a._k); }
    });
  }
  function speel(fig, van, tot, ms) {
    clearInterval(fig._t);
    zet(fig, van);
    const n = Math.max(1, Math.round(ms / 120)), d = (tot - van) / n;
    let i = 0;
    fig._t = setInterval(() => {
      const r = fig.getBoundingClientRect();
      // Buiten beeld stopt de timer en staat direct de eindwaarde.
      if (r.bottom < 0 || r.top > window.innerHeight) { clearInterval(fig._t); zet(fig, tot); return; }
      i += 1; zet(fig, van + d * i);
      if (i >= n) clearInterval(fig._t);
    }, 120);
  }
  const trekkers = (pop) => { const f = figuur(pop); return f ? f.querySelectorAll("[data-aisi-lade][aria-controls='" + pop.id + "']") : []; };
  const sluit = (pop) => {
    pop.removeAttribute("data-open");
    trekkers(pop).forEach((t) => t.setAttribute("aria-expanded", "false"));
    const sc = pop.parentElement && pop.parentElement.querySelector("." + X + "scrim");
    if (sc && pop.classList.contains(X + "blad")) sc.removeAttribute("data-open");
  };
  const open = (pop) => {
    pop.setAttribute("data-open", "");
    trekkers(pop).forEach((t) => t.setAttribute("aria-expanded", "true"));
    const sc = pop.parentElement && pop.parentElement.querySelector("." + X + "scrim");
    if (sc && pop.classList.contains(X + "blad")) sc.setAttribute("data-open", "");
  };
  const popVan = (fig, id) => fig.querySelector("[data-aisi-pop][id='" + id + "']");
  const STAND = {
    uit: ["neutraal", "AI: uit"],
    lokaal: ["succes", "AI: lokaal (${MODEL})"],
    dl: ["info", "AI: model downloaden 42%"],
    stop: ["aandacht", "AI: model ${MODEL} niet ge\\u00efnstalleerd"],
    eu: ["info", "AI: Europa"],
    vs: ["info", "AI: VS"],
    china: ["aandacht", "AI: China"],
    land: ["aandacht", "AI: land onbekend"],
  };
  document.addEventListener("click", (e) => {
    const doel = e.target;
    const fig = figuur(doel);
    if (!fig || !fig.querySelector("." + N + "uit")) return;
    const trek = doel.closest("[data-aisi-lade]");
    if (trek) {
      const pop = popVan(fig, trek.getAttribute("aria-controls"));
      if (pop) { if (pop.hasAttribute("data-open")) sluit(pop); else { open(pop); const c = pop.querySelector("[data-aisi-sluit]"); if (c && pop.classList.contains(X + "blad")) c.focus(); } }
      return;
    }
    const dicht = doel.closest("[data-aisi-sluit]");
    if (dicht) {
      const pop = dicht.closest("[data-aisi-pop]") || popVan(fig, dicht.getAttribute("aria-controls") || "");
      if (pop) { sluit(pop); const t = trekkers(pop)[0]; if (t) t.focus(); }
      return;
    }
    const o = doel.closest("[data-nw-aisi-open]");
    if (o) { e.preventDefault(); melding(fig, "Hier opent Instellingen \\u2192 AI (voorbeeld; er verandert niets)."); }
    const v = doel.closest("[data-nw-aisi-verberg]");
    if (v) {
      const c = v.closest("." + N + "chip");
      if (c) { c.hidden = true; melding(fig, "Melding verborgen."); const t = fig.querySelector("[data-nw-aisi-terug]"); if (t) t.focus(); }
    }
    const t = doel.closest("[data-nw-aisi-terug]");
    if (t) { fig.querySelectorAll("." + N + "chip[hidden]").forEach((c) => { c.hidden = false; }); melding(fig, "Melding weer getoond."); }
    const st = doel.closest("[data-aisi-stap]");
    if (st) { const nu = huidig(fig); zet(fig, nu >= 100 ? Number(st.dataset.aisiBegin || 0) : nu + Number(st.dataset.aisiStap)); }
    const sp = doel.closest("[data-aisi-speel]");
    if (sp) { const [a, b, ms] = sp.dataset.aisiSpeel.split(",").map(Number); speel(fig, a, b, ms); }
    // Klikken buiten een lade sluit die (alleen de losse lade, niet het blad van de telefoon).
    fig.querySelectorAll("." + X + "pop[data-open]").forEach((pp) => { if (!pp.contains(doel)) sluit(pp); });
  });
  document.addEventListener("change", (e) => {
    const r = e.target;
    if (!r.matches || !r.matches("[data-aisi-stand]")) return;
    const fig = figuur(r), s = STAND[r.value];
    const l = fig && fig.querySelector("." + N + "link");
    if (!s || !l) return;
    l.dataset.toon = s[0];
    const t = l.querySelector("." + N + "t");
    t.textContent = s[1];
    l.title = s[1] + " \\u2014 Instellingen \\u2192 AI openen";
    t.classList.remove(X + "nieuw"); void t.offsetWidth; t.classList.add(X + "nieuw");
  });
  document.addEventListener("keydown", (e) => {
    const fig = figuur(e.target);
    if (!fig || !fig.querySelector("." + N + "uit")) return;
    if (e.key === "Escape") {
      fig.querySelectorAll("[data-aisi-pop][data-open]").forEach((p) => {
        const trek = trekkers(p)[0];
        const focusHier = p.contains(e.target) || (trek && trek.contains(e.target));
        sluit(p);
        if (focusHier && trek) trek.focus();
      });
    } else if (e.key === "Tab") {
      // Het blad van de telefoon zet de rest achter een sluier: de focus blijft er binnen zolang het open staat.
      const blad = e.target.closest("." + X + "blad[data-open]");
      if (!blad) return;
      const lijst = blad.querySelectorAll("a[href], button:not([disabled])");
      if (!lijst.length) return;
      const eerste = lijst[0], laatste = lijst[lijst.length - 1];
      if (e.shiftKey && e.target === eerste) { e.preventDefault(); laatste.focus(); }
      else if (!e.shiftKey && e.target === laatste) { e.preventDefault(); eerste.focus(); }
    }
  });
  document.addEventListener("im-herspeel", (e) => {
    const fig = figuur(e.target);
    if (!fig) return;
    const a = fig.querySelector("[data-aisi-auto]");
    if (a) { const [v, t, ms] = a.dataset.aisiAuto.split(",").map(Number); speel(fig, v, t, ms); }
    fig.querySelectorAll("." + N + "chip[hidden]").forEach((c) => { c.hidden = false; });
    fig.querySelectorAll("[data-aisi-herspeel]").forEach((p) => { sluit(p); setTimeout(() => open(p), 500); });
  });
})();`;

const toestandRij = (titel, inhoud) => `<div class="${N}kader"><p>${titel}</p>${inhoud}</div>`;
const telefoon = (rechts) =>
  `<div class="${N}app ${N}tel"><div class="${N}telkop">Overzicht</div><div class="${N}inh"><span class="${N}sk" style="width:70%"></span><span class="${N}sk" style="width:46%"></span></div>${bar(rechts)}</div>`;

export const sectie = {
  titel: "AI-stand in de statusbalk",
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/AiStatusitem.tsx",
  exports: ["AiStatusitem"],
  doel: "Het statusitem rechts in de statusbalk dat de stand van de AI toont: de samenvatting uit `aiSamenvatting` (uit, niet ingesteld, gekoppeld programma, model ontbreekt, Ollama weg, download met percentage, AI via internet met de bestemming Europa, VS, China of land onbekend, onbekend) als link naar Instellingen → AI, en de `LokaleAiChip` met voortgangsvulling tijdens het installeren. De bestemming laat zien waar de dienst draait (AI-VRIJ-1). De chip is een knop die het installatievenster heropent; de vulling is de `progressbar` en het percentage en de resterende tijd staan ook als tekst. Gebruik het voor de AI-stand op één plek; een knop die een AI-taak start (`ai-knoppen`), het herkomstlabel van één waarde (`ai-label`) en het verkenningsitem *AI-voorstellen* van de statusbalk zijn andere onderdelen. Het is een eigen statusitem in plaats van de losse `Statusitem` omdat het twee delen heeft (samenvatting en chip) die samen één stand vertellen. Nu bouwt één bestand het: de chip staat in apps/web/src/app/LokaleAi.tsx (`LokaleAiChip`, één gebruiker: apps/web/src/app/App.tsx) en de samenvatting is een `Statusitem` met een Sparkles-pictogram in een `<a>` in dezelfde App.tsx rond regel 3083, gevuld door `aiSamenvatting` in apps/web/src/app/labels.ts (eigen telling met grep: 1 bestand gebruikt de chip en 1 bestand de samenvatting; de tests staan in apps/web/src/paginas/ai-status.test.tsx). In de webclient bestaat geen lokale engine (WEB-AI-1): daar komt nooit een download of installatie voor en blijft alleen de samenvatting over. Zonder AI werkt alles (CLAUDE.md §0.8), dus *uit* is neutraal en geen fout.",
  props: [
    ["magWijzigen", "boolean (standaard true)", "Prop van `LokaleAiChip`: of het heropende installatievenster wijzigingen toestaat; anders opent het alleen-lezen. Komt in App.tsx uit `rechten.aiModelbeheerSchrijven`."],
    ["status (context)", "LokaleFlowstatus | null", "Geen prop maar de stand uit `LokaleAiContext`. `lokaleAiChip()` maakt er de chip van: alleen bij `soort: 'installeren'` en nog niet klaar; anders geen chip."],
    ["soort (afgeleid)", "'bezig' | 'gestopt'", "Uit `lokaleAiChip()`: bij een fout is het 'gestopt' (aandacht, met een knop om te verbergen), anders 'bezig'."],
    ["procent (afgeleid)", "number | null", "Afgerond percentage. Zonder percentage van de desktop is de balk onbepaald en blijft de vulling leeg."],
    ["tekst en label (afgeleid)", "string", "Zichtbare tekst ('AI installeren · 42% · nog 3 min') en toegankelijke naam, die met de zichtbare tekst begint (WCAG 2.5.3). De resterende tijd staat er alleen als de desktop haar levert."],
    ["status (aiSamenvatting)", "AiStatus | null", "Eerste argument van `aiSamenvatting(status, mislukt)`: de AI-stand van de app. `null` geeft 'AI: status wordt gecontroleerd…'."],
    ["mislukt (aiSamenvatting)", "boolean (standaard false)", "Tweede argument: de stand kon niet worden opgehaald; geeft 'AI: status onbekend' in aandachtskleur."],
    ["bestemming (afgeleid)", "'europa' | 'vs' | 'china' | 'onbekend'", "Bij AI via internet (Europees, gratis, DeepSeek via de proxy, eigen sleutel) zegt de samenvatting waar de dienst draait: 'AI: Europa' en 'AI: VS' (info), 'AI: China' en 'AI: land onbekend' (aandacht)."],
    ["toon (resultaat)", "'succes' | 'aandacht' | 'info' | 'neutraal'", "Wat `aiSamenvatting` teruggeeft naast `tekst`; bepaalt de kleur van het `Statusitem`."],
  ],
  staten: [
    staat(
      "AI uit en niet ingesteld (neutraal)",
      `<div class="${N}stapel ${N}breed">${app(link("neutraal", "AI: uit"))}${app(link("neutraal", "AI: niet ingesteld"))}${uit}</div>`,
      "Zonder AI werkt alles, dus *uit* en *niet ingesteld* zijn neutraal grijs en geen fout (§0.8). De hele regel is een link naar Instellingen → AI; klik erop: het voorbeeld meldt alleen waar de link heen zou gaan.",
    ),
    staat(
      "Lokaal model actief (succes)",
      `<div class="${N}stapel ${N}breed">${app(link("succes", `AI: lokaal (${MODEL})`))}${app(link("succes", "AI: lokaal (Ollama)"))}${uit}</div>`,
      "Groen als de AI draait: een model dat in de app zelf draait of een gecontroleerd gekoppeld programma. Het pictogram en de tekst dragen de stand; de kleur is een extra. De samenvatting noemt nooit een bedrag.",
    ),
    staat(
      "AI via internet (waar de dienst draait)",
      `<div class="${N}stapel ${N}breed">${app(link("info", "AI: Europa"))}${app(link("info", "AI: VS"))}${app(link("aandacht", "AI: China"))}${app(link("aandacht", "AI: land onbekend"))}${uit}</div>`,
      "Zo staat de stand ook in de webclient, waar alleen internet-AI bestaat (WEB-AI-1). De samenvatting zegt waar de dienst draait: Europa en VS als informatie, China en een onbekend land in aandachtskleur, zodat de gebruiker bewust beslist. De toestemming per functie staat in Instellingen → AI.",
    ),
    staat(
      "Download of installatie bezig",
      `<div class="${N}stapel ${N}breed">${app(`${chip(42)}${link("info", "AI: model downloaden 42%", { klasse: N + "voor", attr: " data-aisi-dl" })}${link("succes", `AI: lokaal (${MODEL})`, { klasse: N + "na" })}`)}${app(`${chip(null)}${link("info", "AI: model downloaden …")}`)}<div class="${N}rij">${knop("Voortgang afspelen", `data-aisi-speel="0,100,7000"`)}${knop("Terug naar 42%", `data-aisi-speel="42,42,120"`, "btn btn-secondary")}</div>${uit}</div>`,
      "Boven: de chip met vulling, percentage en resterende tijd. De vulling groeit tot de waarde en beweegt daarna alleen als de waarde verandert; als de installatie klaar is, verdwijnt de chip en toont de link *AI: lokaal*. Onder: zonder percentage van de desktop is de balk onbepaald en blijft de vulling leeg. Dit bestaat alleen in de desktop-app. *Voortgang afspelen* laat de stand lopen.",
    ),
    staat(
      "Gestopt of model ontbreekt (aandacht)",
      `<div class="${N}stapel ${N}breed">${app(`${gestopt()}${link("aandacht", `AI: model ${MODEL} niet geïnstalleerd`)}`)}${app(link("aandacht", "AI: Ollama niet bereikbaar"))}<div class="${N}rij">${knop("Melding weer tonen", "data-nw-aisi-terug")}</div>${uit}</div>`,
      "Bij een fout van de installatie toont de chip *Gestopt* in aandachtskleur, met een knop om hem te verbergen; verbergen laat de installatie niet verdwijnen, alleen de melding. De samenvatting zegt wat ontbreekt. Er wordt niets vanzelf hersteld of omgezet naar internet-AI.",
    ),
    staat(
      "Onbekend (stand niet op te halen)",
      `<div class="${N}stapel ${N}breed">${app(link("aandacht", "AI: status onbekend"))}${app(link("neutraal", "AI: status wordt gecontroleerd…"))}${uit}</div>`,
      "Boven: de stand kon niet worden opgehaald (aandacht, geen fout: de rest van de app werkt). Onder: de korte tussenstand terwijl de controle loopt. Kon de stand niet worden bepaald, dan staat er niet *uit* of *aan* maar *onbekend*.",
    ),
    staat(
      "Op smalle breedte (de regel breekt af)",
      `<div class="${N}rij ${N}breed">${toestandRij("Telefoon (webclient)", telefoon(link("info", "AI: Europa")))}${toestandRij("Smal desktopvenster: installatie", `<div class="${N}app" style="width:100%">${`<div class="${N}inh"><b>Overzicht</b><span class="${N}sk" style="width:70%"></span></div>`}${bar(`${chip(42)}${link("info", "AI: model downloaden 42%", { klasse: N + "voor" })}`)}</div>`)}${toestandRij("Smal desktopvenster: gestopt", `<div class="${N}app" style="width:100%">${`<div class="${N}inh"><b>Overzicht</b><span class="${N}sk" style="width:70%"></span></div>`}${bar(`${gestopt()}${link("aandacht", `AI: model ${MODEL} niet geïnstalleerd`)}`)}</div>`)}</div>${uit}`,
      "De statusbalk wikkelt in plaats van items af te kappen (`flex-wrap`): op een smalle breedte breekt de regel af en blijft de volle tekst staan, ook de AI-stand en Online. Links het telefoonvenster van de webclient: daar bestaat alleen de samenvatting, nooit een download. Rechts een smal desktopvenster, waar de chip met percentage en de gestopte melding wel voorkomen. Een korte vorm met pictogram staat alleen als *Voorstel* in de variant *Telefoon: pictogramstip met lade*.",
    ),
  ],
  verbeterpunten: [
    "Voorstel: één component `AiStatusitem` in packages/ui die samenvatting en chip samen levert, zodat App.tsx niet meer zelf een `<a>` met een Statusitem en de chip naast elkaar zet en de volgorde, de marges en het gedrag op smalle breedte op één plek staan.",
    "Voorstel: op een smal scherm de samenvatting kort houden (pictogram met een kort woord als 'Europa' of 'Uit') en de volle tekst in de toegankelijke naam en de titel zetten. Nu is de chip een `whitespace-nowrap` knop met de volle tekst; de statusbalk breekt af (`flex-wrap`), dus het past, maar het kost een extra regel. De variant *Telefoon: pictogramstip met lade* toont dit voorstel.",
    "Voorstel: de samenvatting en de chip delen één stand en één toon, en alleen de chip beweegt (de vulling groeit eenmaal tot de waarde). Leg vast dat een stand die van toon wisselt op dezelfde plek van kleur en tekst verandert, en dat de uitkomst klaar of gestopt voor een schermlezer wordt aangekondigd, zoals de bestaande aankondigingen al doen.",
  ],
};

export const varianten = [
  variant(
    "Vullende chip",
    `<div class="${X}vul ${X}breed">${app(`${chip(42)}${link("info", "AI: model downloaden 42%", { klasse: N + "voor", attr: " data-aisi-dl" })}${link("succes", `AI: lokaal (${MODEL})`, { klasse: N + "na" })}`, { attr: " data-aisi-auto=\"0,42,1200\"" })}<div class="${N}rij">${knop("Volgende stap (+14%)", `data-aisi-stap="14"`)}</div>${uit}</div>`,
    "De chip uit de app: de vulling groeit eenmaal van links tot de waarde en beweegt daarna alleen als de waarde verandert (geen golf, geen glans). Percentage en tijd staan ook als tekst. *Volgende stap* tilt de waarde met 14% op, tot de installatie klaar is; dan wisselt de chip naar *AI: lokaal*. Alleen in de desktop-app.",
  ),
  variant(
    "Stand wisselt zacht",
    `<div class="${X}wissel ${X}breed">${app(link("succes", `AI: lokaal (${MODEL})`))}<fieldset class="${X}keuze"><legend>Stand kiezen (voorbeeld)</legend><div class="${X}pillen">${[["uit", "Uit"], ["lokaal", "Lokaal"], ["dl", "Downloaden"], ["stop", "Model ontbreekt"], ["eu", "Europa"], ["vs", "VS"], ["china", "China"], ["land", "Land onbekend"]].map(([w, t]) => `<label class="${X}pil"><input type="radio" name="${X}stand" id="${X}stand-${w}" value="${w}" data-aisi-stand${w === "lokaal" ? " checked" : ""}><span>${t}</span></label>`).join("")}</div></fieldset>${uit}</div>`,
    "Het item blijft op dezelfde plek staan: kleur en tekst vloeien over in de nieuwe stand in plaats van te verdwijnen en terug te komen. Kies een stand, ook een internetbestemming als Europa, VS of China: de kleur wisselt in 250 ms en de tekst komt zacht binnen. Woorden dragen de stand, niet alleen de kleur.",
  ),
  variant(
    "Voortgangsring",
    `<div class="${X}breed">${app(`${link("info", "AI: model downloaden 42%", { klasse: `${X}ringlink ${N}voor`, icoon: `<span class="${X}ring" data-aisi-p style="--p:.42"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle class="${X}spoor" cx="12" cy="12" r="10.5"/><circle class="${X}waarde" cx="12" cy="12" r="10.5" pathLength="100"/></svg><span role="progressbar" aria-label="AI installeren" aria-valuemin="0" aria-valuemax="100" aria-valuenow="42" aria-valuetext="AI installeren · 42% · nog ${tijd(42)}"></span>${IC.spark}</span>`, attr: " data-aisi-dl" })}${link("succes", `AI: lokaal (${MODEL})`, { klasse: N + "na" })}`, { attr: " data-aisi-auto=\"0,42,1200\"" })}<div class="${N}rij">${knop("Volgende stap (+14%)", `data-aisi-stap="14"`)}</div>${uit}</div>`,
    "De voortgang loopt als ring om het AI-pictogram, zodat op een smalle balk zonder chip te zien is hoe ver de installatie is. De ring groeit eenmaal tot de waarde; het percentage staat als tekst in de link. De ring is de voortgangsbalk voor schermlezers. Alleen in de desktop-app.",
  ),
  variant(
    "Lade met details",
    `<div class="${X}breed">${app(`<button type="button" class="${N}link ${X}trek" data-toon="succes" aria-expanded="true" aria-controls="${X}pop-1" data-aisi-lade title="AI: lokaal (${MODEL}) — details tonen of verbergen">${IC.spark}<span class="${N}t">AI: lokaal (${MODEL})</span>${IC.op}</button><div class="${X}pop" id="${X}pop-1" role="region" aria-label="Details van de AI-stand" data-aisi-pop data-aisi-herspeel data-open><h4>AI draait op deze computer</h4><dl><dt>Model</dt><dd>${MODEL}</dd><dt>Plek</dt><dd>Lokaal, buiten internet</dd><dt>Gecontroleerd</dt><dd>vandaag om 09:14</dd></dl><p>De AI stelt alleen voor. Er wordt niets geboekt zonder uw klik.</p><a class="${N}link" data-toon="succes" href="#nw-ai-statusitem-instellingen" data-nw-aisi-open>Instellingen → AI openen</a></div>`, { klasse: X + "lade" })}${uit}</div>`,
    "Een klik op het item opent een kleine lade boven de balk, uit de hoek waar het item staat, met model, plek en de afspraak dat de AI alleen voorstelt. Escape of een klik ernaast sluit hem; *aria-expanded* volgt. Past de lade niet, dan scrolt hij binnen zichzelf. De lade is een aanvulling: de link zelf blijft de weg naar Instellingen → AI.",
  ),
  variant(
    "Telefoon: pictogramstip met lade",
    `<div class="${N}app ${X}tel"><div class="${N}telkop"><span>Overzicht</span><button type="button" class="${X}stip" data-toon="info" aria-expanded="false" aria-controls="${X}blad-1" data-aisi-lade aria-label="AI: Europa. Details tonen" title="AI: Europa — details tonen">${IC.spark}<span>Europa</span></button></div><div class="${N}inh"><span class="${N}sk" style="width:70%"></span><span class="${N}sk" style="width:46%"></span><span class="${N}sk" style="width:58%"></span></div><div class="${X}scrim" data-aisi-sluit aria-controls="${X}blad-1"></div><div class="${X}blad" id="${X}blad-1" role="dialog" aria-modal="true" aria-label="AI-stand" data-aisi-pop data-aisi-herspeel><span class="${X}greep" aria-hidden="true"></span><h4>AI via internet: Europa</h4><p>Met uw toestemming per functie gaat een vraag naar een aanbieder in Europa. De AI stelt alleen voor en boekt nooit zelf.</p><a class="btn btn-primary" href="#nw-ai-statusitem-instellingen" data-nw-aisi-open>Instellingen → AI openen</a><button type="button" class="btn btn-secondary" data-aisi-sluit>Sluiten</button></div></div>${uit}`,
    "*Voorstel* voor een telefoon: de statusbalk is er te smal voor de volle tekst, dus de stand is een pictogram met een kort woord (*Europa*, *Uit*, *China*), 44 px hoog. De webclient en de metgezel hebben geen lokale engine, dus er staat nooit een installatie. Tikken schuift van onderen een blad open met de volle uitleg; Escape, *Sluiten* of tikken naast het blad sluit het, en de focus blijft in het blad zolang het open staat.",
  ),
  variant(
    "Aandacht bij gestopt",
    `<div class="${X}breed">${app(`${gestopt({ klasse: X + "puls" })}${link("aandacht", `AI: model ${MODEL} niet geïnstalleerd`)}`)}<div class="${N}rij">${knop("Melding weer tonen", "data-nw-aisi-terug")}</div>${uit}</div>`,
    "Als de installatie stopt, trekt de chip twee keer een zachte ring om zich heen en houdt daarna een vaste stip als blijvend teken: aandacht voor iets nieuws, geen eindeloze puls. Verbergen haalt alleen de melding weg; *Melding weer tonen* of opnieuw afspelen laat haar terugkomen. Kleur en woorden zeggen wat er is.",
  ),
  variant(
    "Klaar-moment",
    `<div class="${X}klaar ${X}breed">${app(`${chip(60)}${link("info", "AI: model downloaden 60%", { klasse: N + "voor", attr: " data-aisi-dl" })}<span class="${X}pil2" role="img" aria-label="AI staat aan">${IC.vink}<span>AI staat aan</span></span>${link("succes", `AI: lokaal (${MODEL})`, { klasse: N + "na" })}`, { attr: " data-klaar=\"1\" data-aisi-auto=\"60,100,2400\"" })}<div class="${N}rij">${knop("Terug naar 60%", `data-aisi-speel="60,60,120"`)}${knop("Volgende stap (+20%)", `data-aisi-stap="20" data-aisi-begin="60"`)}</div>${uit}</div>`,
    "Alleen bij het echt afronden: de chip maakt plaats voor *AI staat aan* met een vinkje dat zich tekent, en keert na enkele seconden terug naar de gewone link. Hier staat het moment in rust al klaar; *Terug naar 60%* zet de installatie terug en *Volgende stap* brengt haar in twee klikken tot klaar. Het moment speelt één keer en wordt ook voor schermlezers aangekondigd. Alleen in de desktop-app.",
  ),
  variant(
    "Glazen dok met glans",
    `<div class="${X}breed">${app(`${chip(42)}${link("info", "AI: model downloaden 42%", { klasse: N + "voor", attr: " data-aisi-dl" })}${link("succes", `AI: lokaal (${MODEL})`, { klasse: N + "na" })}`, { klasse: X + "dokapp", extra: `<span class="${X}tint"></span><span class="${X}tint"></span>` })}${uit}</div>`,
    "De balk zweeft als een glazen dok boven de inhoud (kleine vervaging, de inhoud schemert erdoor) en over de vulling van de chip glijdt bij het tonen één keer een lichte glans. Puur decoratief en eenmalig: de stand staat gewoon in tekst en percentage. Alleen voor een plek die rijk mag zijn; de standaard blijft de vullende chip.",
  ),
];
