// Kandidaat-component AI-herkomstlabel. Ontwerp, geen implementatie in packages/ui (CLAUDE.md §2.1).
// Het label zegt bij een veld, regel of cel dat de waarde door AI of een AI-client is voorgesteld, met herkomst.
// Het maakt niets definitief, boekt niet en verzendt niet (I5 t/m I7); het toont nooit een bedrag dat de kern niet berekende.
import { variant, staat } from "../runtime.mjs";

const N = "nw-ai-label-";
const X = "im-x-ai-label-";
let teller = 0;
const id = () => `${N}${++teller}`;

const svg = (p, extra = "") => `<svg class="${N}ico" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"${extra}>${p}</svg>`;
const I = {
  spark: `<svg class="${N}ico" viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 2l1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9z"/></svg>`,
  stekker: svg('<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>'),
  pen: svg('<path d="M4 20l1-4L16 5l3 3L8 19z"/>'),
  check: svg('<path class="' + X + 'vink" d="M5 12.5l4.5 4.5L19 7.5"/>'),
  info: svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.1"/>'),
};

// Het label zelf. soort: ai | mcp | bew (aangepast) | ok (door u goedgekeurd).
const KOP = { ai: "AI", mcp: "AI-client", bew: "Aangepast", ok: "Goedgekeurd" };
const lab = (soort = "ai", o = {}) => {
  const { h = soort === "ai" ? "Lokaal model" : soort === "mcp" ? "via MCP" : soort === "bew" ? "was AI-voorstel" : "door u", kort = false, attr = "", vh = "" } = o;
  const ic = soort === "mcp" ? I.stekker : soort === "bew" ? I.pen : soort === "ok" ? I.check : I.spark;
  return `<span class="${N}l ${N}l-${soort}"${attr ? " " + attr : ""}>${ic}<span class="${N}t"><b>${KOP[soort]}</b>${kort ? "" : `<span class="${N}h"> · ${h}</span>`}${vh ? `<span class="${N}vh">${vh}</span>` : ""}</span></span>`;
};

const UITLEG_AI = "Voorgesteld door het lokale model op deze computer. Het is alleen een voorstel: u controleert het en bevestigt zelf. Er is niets geboekt.";
const UITLEG_MCP = "Aangeleverd door een externe AI-client via MCP. De rekenkern heeft het gecontroleerd tegen de bron; zonder uw akkoord wordt niets geboekt.";

// Veld met label eronder of ernaast (containerquery). o.w: aangepast-gedrag aan.
const veld = (naam, waarde, label, o = {}) => {
  const f = id(), l = id();
  const { wrap = false, labelAlt = "", live = false, acties = "", ed = false, orig = waarde } = o;
  const inner = `<div class="${N}cq"><div class="${N}veld"><label class="${N}lbl" for="${f}">${naam}</label><input class="input ${N}inv" id="${f}" type="text" value="${waarde}" aria-describedby="${l}"${wrap ? ` data-nw-ai-orig="${orig}"` : ""}><span class="${N}lab" id="${l}">${wrap ? `<span data-nw-ai-ai${ed ? " hidden" : ""}>${label}</span><span data-nw-ai-ed${ed ? "" : " hidden"}>${labelAlt}</span>` : label}</span></div></div>`;
  return wrap ? `<div data-nw-ai-wrap${ed ? ` class="${N}bew"` : ""}>${inner}${acties ? `<div class="${N}acties">${acties}</div>` : ""}${live ? `<p class="${N}live" role="status" aria-live="polite" data-nw-ai-live></p>` : ""}</div>` : inner;
};

const tel = (inner) => `<div class="${N}tel">${inner}</div>`;

// Toggletip: knop met aria-expanded; het paneel staat in de stroom (geen zwevend vlak buiten de kaart).
const tip = (label, tekst, titel, open = false) => {
  const p = id();
  return `<div class="${N}tip" data-nw-ai-tip><button type="button" class="${N}knop" aria-expanded="${open}" aria-controls="${p}" data-nw-ai-knop>${label}${I.info}<span class="${N}vh"> uitleg over de herkomst</span></button><div class="${N}paneel" id="${p}" role="group" aria-label="${titel}"${open ? "" : " hidden"}><b>${titel}</b><span>${tekst}</span></div></div>`;
};
// De knop bevat zelf het label (zonder eigen rand), dus een kale labelinhoud.
const kaal = (soort, o = {}) => lab(soort, o).replace(`class="${N}l ${N}l-${soort}"`, `class="${N}l-in"`);

const regel = (om, rek, label, bd) => `<li class="${N}regel"><span class="${N}om">${om}</span><span class="${N}bd">${bd}</span><span class="${N}rk">${rek}</span>${label}</li>`;

const tabel = `<div class="${N}scroll" role="region" aria-label="Conceptregels, scrol opzij voor meer" tabindex="0"><table class="table ${N}tab"><caption class="${N}cap">Concept inkoopfactuur (niet geboekt)</caption><thead><tr><th scope="col">Omschrijving</th><th scope="col">Rekening</th><th scope="col" class="amount">Bedrag</th></tr></thead><tbody>
<tr><th scope="row">Printerpapier A4</th><td>6200<br>${lab("ai", { kort: true, vh: " (voorstel van Lokaal model)" })}</td><td class="amount">€ 24,95</td></tr>
<tr><th scope="row">Koffiebonen</th><td>5100<br>${lab("bew", { kort: true, vh: " (was een AI-voorstel)" })}</td><td class="amount">€ 18,40</td></tr>
<tr><th scope="row">Portokosten</th><td>6220<br><span class="${N}hand">Zelf gekozen</span></td><td class="amount">€ 6,50</td></tr>
</tbody></table></div>`;

export const css = `
.${N}l, .${N}l-in { display: inline-flex; align-items: center; gap: 5px; min-width: 0; max-width: 100%; font-size: .74rem; font-weight: 600; line-height: 1.25; }
.${N}l { padding: 3px 8px; border: 1px solid; border-radius: 6px; vertical-align: middle; }
.${N}ico { flex: none; }
.${N}t { min-width: 0; overflow-wrap: break-word; }
.${N}t b { font-weight: 700; }
.${N}h { font-weight: 500; }
.${N}vh { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
.${N}l-ai { color: #00288e; background: #f4f7ff; border-color: #b4c8f6; }
.${N}l-mcp { color: #4c2fb8; background: #f6f3ff; border-color: #d4c6f7; }
.${N}l-bew { color: var(--on-surface-variant); background: var(--surface-lowest); border-color: var(--outline); border-style: dashed; }
.${N}l-ok { color: var(--succes-tekst); background: var(--succes-vlak); border-color: var(--succes-rand); }
.${N}l[hidden], .${N}regel[hidden], .${N}paneel[hidden], .${N}cq [hidden], [data-nw-ai-wrap] [hidden] { display: none; }
.${N}cq { container-type: inline-size; min-width: 0; }
.${N}veld { display: grid; grid-template-columns: minmax(0, 1fr) auto; grid-template-areas: "lbl lab" "inp inp"; gap: 6px 10px; align-items: end; }
.${N}lbl { grid-area: lbl; font-size: .86rem; font-weight: 600; color: var(--on-surface); }
.${N}inv { grid-area: inp; min-width: 0; }
.${N}lab { grid-area: lab; min-width: 0; justify-self: end; max-width: 100%; }
@container (max-width: 380px) { .${N}veld { grid-template-columns: minmax(0, 1fr); grid-template-areas: "lbl" "inp" "lab"; } .${N}lab { justify-self: start; } }
.${N}stack { display: grid; gap: 14px; min-width: 0; }
.states > .state:has(.${N}breed), .im-grid > .im-state:has(.${N}breed) { grid-column: 1 / -1; }
.${N}tel { width: min(100%, 290px); margin: 0 auto; padding: 14px 12px; border: 1px solid var(--outline); border-radius: 22px; background: var(--surface); }
.${N}tel > .${N}kop { margin: 0 0 8px; font-size: .72rem; color: var(--on-surface-variant); text-align: center; }
.${N}live { min-height: 1.2em; margin: 6px 0 0; font-size: .8rem; color: var(--on-surface-variant); }
.${N}acties { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 8px; }
.${N}regels { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; }
.${N}regel { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 4px 12px; align-items: center; padding: 10px 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); }
.${N}regel > .${N}l, .${N}regel > .${N}lab { justify-self: start; }
.${N}om { min-width: 0; font-weight: 600; overflow-wrap: break-word; }
.${N}bd { font-variant-numeric: tabular-nums; font-weight: 600; white-space: nowrap; }
.${N}rk { grid-column: 1 / -1; font-size: .84rem; color: var(--on-surface-variant); }
.${N}regel > .${N}l { grid-column: 1 / -1; }
.${N}nota { margin: 4px 0 0; font-size: .78rem; color: var(--on-surface-variant); }
.${N}tip { min-width: 0; max-width: 100%; }
.${N}knop { position: relative; display: inline-flex; align-items: center; gap: 6px; max-width: 100%; min-height: 28px; padding: 3px 8px; border: 1px solid #b4c8f6; border-radius: 6px; background: #f4f7ff; color: #00288e; font: inherit; font-size: .74rem; font-weight: 600; line-height: 1.25; text-align: left; cursor: pointer; }
.${N}knop::after { content: ""; position: absolute; inset: -9px -4px; }
.${N}knop:hover { background: var(--surface-container); }
.${N}knop:focus-visible, .${N}akk:focus-visible, .${N}fil:focus-visible, .${N}sluit:focus-visible, .${N}scroll:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${N}knop[aria-expanded="true"] { background: var(--surface-container); border-color: #6f93ec; }
.${N}paneel { display: grid; gap: 4px; margin-top: 8px; padding: 10px 12px; border: 1px solid var(--info-rand); border-radius: 8px; background: var(--info-vlak); color: var(--on-surface); font-size: .82rem; line-height: 1.45; overflow-wrap: break-word; }
.${N}paneel b { color: var(--primary); }
.${N}scroll { max-width: 100%; overflow-x: auto; border: 1px solid var(--outline-variant); border-radius: 8px; }
.${N}tab { min-width: 0; border: 0; font-size: .76rem; }
.${N}tab th, .${N}tab td { padding: 8px 5px; hyphens: manual; }
.${N}tab thead th { font-size: .74rem; letter-spacing: 0; text-transform: none; }
.${N}tab td, .${N}tab th { overflow-wrap: break-word; }
.${N}tab tbody th { font-weight: 500; text-align: left; color: var(--on-surface); text-transform: none; letter-spacing: 0; font-size: inherit; }
.${N}tab td .${N}l { margin-top: 4px; }
.${N}cap { padding: 8px 10px; text-align: left; font-size: .78rem; font-weight: 600; color: var(--on-surface-variant); }
.${N}hand { display: inline-block; margin-top: 4px; font-size: .74rem; color: var(--on-surface-variant); }
.${N}tab .amount { white-space: nowrap; }

/* ---- Varianten ---- */
.${X}vol { width: 100%; min-width: 0; display: grid; gap: 12px; }
/* 1 herkomst die uitklapt */
.${X}uit .${N}knop { transition: background-color .2s, border-color .2s; }
.${X}uit .${X}rij { display: grid; grid-template-rows: 0fr; visibility: hidden; transition: grid-template-rows .32s cubic-bezier(.2,.8,.2,1), visibility 0s .32s; }
.${X}uit:has(.${N}knop[aria-expanded="true"]) .${X}rij { grid-template-rows: 1fr; visibility: visible; transition-delay: 0s; }
.${X}uit .${X}in { min-height: 0; overflow: hidden; }
.${X}uit dl { margin: 8px 0 0; padding: 10px 12px; display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 4px 12px; border: 1px solid var(--info-rand); border-radius: 8px; background: var(--info-vlak); font-size: .82rem; }
.${X}uit dt { color: var(--on-surface-variant); }
.${X}uit dd { margin: 0; font-weight: 600; overflow-wrap: break-word; }
.${X}uit .${N}knop .${N}ico:last-child { transition: transform .3s cubic-bezier(.2,.8,.2,1); }
.${X}uit .${N}knop[aria-expanded="true"] .${N}ico:last-child { transform: rotate(180deg); }
/* 2 zachte glans bij een nieuw voorstel */
.${X}glans .${N}inv { position: relative; border-color: #8fb0f2; animation: ${X}rand 1.8s cubic-bezier(.2,.8,.2,1) 1 both; }
.${X}glanshuls { position: relative; overflow: hidden; border-radius: 8px; isolation: isolate; }
.${X}glanshuls::after { content: ""; position: absolute; inset: 0; z-index: 2; pointer-events: none; background: linear-gradient(100deg, transparent 38%, rgba(49,107,243,.14) 50%, transparent 62%); transform: translateX(-110%); animation: ${X}glij 1.6s cubic-bezier(.2,.8,.2,1) .2s 1 both; }
.${X}glans .${N}l { animation: ${X}pop .5s cubic-bezier(.3,1.5,.5,1) .15s 1 both; }
@keyframes ${X}glij { to { transform: translateX(110%); } }
@keyframes ${X}rand { 0% { box-shadow: 0 0 0 0 rgba(49,107,243,.35); } 100% { box-shadow: 0 0 0 6px rgba(49,107,243,0); } }
@keyframes ${X}pop { from { opacity: 0; transform: scale(.7); } to { opacity: 1; transform: none; } }
/* 3 randstreep die meegaat */
.${X}streep .${N}inv { border-left: 4px solid #316bf3; transition: border-left-color .35s, background-color .35s; }
.${X}streep .${N}bew .${N}inv { border-left-color: var(--outline); background: var(--surface-lowest); }
.${X}streep [data-nw-ai-wrap] .${N}l:not([hidden]) { animation: ${X}pop .4s cubic-bezier(.3,1.5,.5,1) 1 both; }
/* 4 akkoord door u */
.${X}akk { display: grid; gap: 8px; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
.${X}akk .${N}kop2 { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 6px 12px; align-items: center; }
.${X}akk .${N}om { font-weight: 600; }
.${N}akk { min-height: 44px; padding: 0 16px; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-weight: 600; cursor: pointer; transition: background-color .2s; }
.${N}akk:hover { background: var(--surface-low); }
.${X}akk[data-klaar] { border-color: var(--succes-rand); background: var(--succes-vlak); transition: background-color .4s, border-color .4s; }
.${X}vink { stroke-dasharray: 24; stroke-dashoffset: 0; }
.${X}akk[data-klaar] .${X}vink { animation: ${X}teken .45s ease-out 1 both; }
@keyframes ${X}teken { from { stroke-dashoffset: 24; } to { stroke-dashoffset: 0; } }
/* 5 markeer de AI-velden */
.${X}mark .${X}velden { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(190px, 100%), 1fr)); gap: 12px; }
.${X}mark .${N}inv { transition: box-shadow .35s cubic-bezier(.2,.8,.2,1), background-color .35s; }
.${X}mark:has(.${X}sw[aria-pressed="true"]) .${X}ai .${N}inv { box-shadow: 0 0 0 3px #b4c8f6; background: #f4f7ff; }
.${X}sw[aria-pressed="true"] { background: var(--surface-container); border-color: #6f93ec; }
.${X}mark .${X}kop { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 12px; }
.${X}mark .${X}kop p { margin: 0; font-size: .86rem; font-variant-numeric: tabular-nums; }
.${X}mark .${N}cq .${N}veld { grid-template-columns: minmax(0, 1fr); grid-template-areas: "lbl" "inp" "lab"; }
.${X}mark .${N}lab { justify-self: start; min-height: 24px; }
/* 6 soort en controle */
.${X}stappen { display: grid; gap: 0; margin: 8px 0 0; padding: 0; list-style: none; counter-reset: s; }
.${X}stap { position: relative; display: grid; grid-template-columns: 24px minmax(0, 1fr); gap: 10px; padding-bottom: 12px; font-size: .84rem; animation: ${X}stap .5s cubic-bezier(.2,.8,.2,1) both; }
.${X}stap:nth-child(2) { animation-delay: .25s; }
.${X}stap:nth-child(3) { animation-delay: .5s; padding-bottom: 0; }
.${X}stap::before { content: counter(s); counter-increment: s; width: 24px; height: 24px; display: grid; place-items: center; border-radius: 50%; border: 1px solid #b4c8f6; background: #f4f7ff; color: #00288e; font-size: .72rem; font-weight: 700; }
.${X}stap::after { content: ""; position: absolute; left: 11.5px; top: 26px; bottom: 2px; width: 1px; background: var(--outline-variant); }
.${X}stap:last-child::after { display: none; }
.${X}stap span { padding-top: 3px; overflow-wrap: break-word; }
.${X}stap.${X}wacht::before { border-style: dashed; background: var(--surface-lowest); color: var(--on-surface-variant); }
@keyframes ${X}stap { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
.${X}bron { display: grid; gap: 8px; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
.${X}bron .${N}l { justify-self: start; }
/* 7 filter op herkomst */
.${X}fw .${X}segm { display: flex; flex-wrap: wrap; gap: 6px; }
.${N}fil { min-width: 44px; min-height: 44px; padding: 0 12px; border: 1px solid var(--outline); border-radius: 999px; background: var(--surface-lowest); color: var(--on-surface); font: inherit; font-size: .84rem; font-weight: 600; cursor: pointer; transition: background-color .2s, border-color .2s; }
.${N}fil:hover { background: var(--surface-low); }
.${N}fil[aria-pressed="true"] { background: var(--surface-container); border-color: #6f93ec; color: var(--primary); }
.${X}fw .${N}regel { animation: ${X}in .3s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
/* 8 telefoon met lade */
.${X}tel { position: relative; width: min(100%, 290px); min-height: 260px; overflow: hidden; border: 1px solid var(--outline); border-radius: 22px; background: var(--surface); padding: 14px 12px; isolation: isolate; }
.${X}lade { position: absolute; inset: auto 0 0 0; z-index: 3; padding: 14px 14px 16px; border-top: 1px solid var(--outline-variant); border-radius: 18px 18px 0 0; background: var(--surface-lowest); box-shadow: 0 -6px 18px rgba(11,28,48,.1); }
.${X}lade:not([hidden]) { animation: ${X}op .32s cubic-bezier(.2,.8,.2,1) 1 both; }
.${X}lade p { margin: 6px 0 12px; font-size: .84rem; line-height: 1.45; }
.${X}lade b { color: var(--primary); }
.${X}scrim { position: absolute; inset: 0; z-index: 2; background: rgba(11,28,48,.28); }
.${X}scrim:not([hidden]) { animation: ${X}fade .25s ease-out 1 both; }
.${N}sluit { width: 100%; min-height: 44px; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-weight: 600; cursor: pointer; }
.${X}open { position: relative; display: inline-flex; align-items: center; min-height: 44px; margin-top: 4px; padding: 0 4px; border: 0; background: transparent; font: inherit; cursor: pointer; }
.${X}open:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; border-radius: 6px; }
.${X}tel .${N}kop { margin: 0 0 10px; font-size: .72rem; color: var(--on-surface-variant); text-align: center; }
@keyframes ${X}op { from { transform: translateY(100%); } to { transform: none; } }
@keyframes ${X}fade { from { opacity: 0; } to { opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .${X}uit .${X}rij, .${X}uit .${N}knop .${N}ico:last-child, .${X}streep .${N}inv, .${X}mark .${N}inv, .${N}fil { transition: none; } }
`;

export const js = `(() => {
  const N = "${N}";
  const naarId = (id) => document.getElementById(id);
  const hoort = (e, s) => e.target.closest && e.target.closest(s);
  const zet = (w, bew) => {
    const was = w.classList.contains(N + "bew");
    w.classList.toggle(N + "bew", bew);
    w.querySelectorAll("[data-nw-ai-ai]").forEach((x) => { x.hidden = bew; });
    w.querySelectorAll("[data-nw-ai-ed]").forEach((x) => { x.hidden = !bew; });
    const l = w.querySelector("[data-nw-ai-live]");
    if (l && was !== bew) l.textContent = bew ? "Aangepast door u: het AI-label is vervangen door Aangepast." : "Weer gelijk aan het voorstel: het AI-label staat terug.";
  };
  document.addEventListener("click", (e) => {
    const k = hoort(e, "[data-nw-ai-knop]");
    if (k) {
      const open = k.getAttribute("aria-expanded") !== "true";
      k.setAttribute("aria-expanded", String(open));
      const p = naarId(k.getAttribute("aria-controls"));
      if (p && p.classList.contains(N + "paneel")) p.hidden = !open;
      return;
    }
    const t = hoort(e, "[data-nw-ai-terug]");
    if (t) {
      const w = t.closest("[data-nw-ai-wrap]"), i = w.querySelector("input");
      i.value = i.dataset.nwAiOrig; zet(w, false); i.focus({ preventScroll: true });
      return;
    }
    const a = hoort(e, "[data-nw-ai-akkoord]");
    if (a) {
      const w = a.closest("[data-nw-ai-akk]"), klaar = !w.hasAttribute("data-klaar");
      w.toggleAttribute("data-klaar", klaar);
      w.querySelectorAll("[data-nw-ai-ai]").forEach((x) => { x.hidden = klaar; });
      w.querySelectorAll("[data-nw-ai-ok]").forEach((x) => { x.hidden = !klaar; });
      a.textContent = klaar ? "Akkoord intrekken" : "Akkoord geven";
      const s = w.querySelector("[data-nw-ai-st]");
      if (s) s.textContent = klaar ? "U hebt het voorstel goedgekeurd. Er is nog niets geboekt; boeken doet u zelf in de volgende stap." : "Voorstel van het lokale model. Het is pas definitief als u het goedkeurt en zelf boekt.";
      return;
    }
    const f = hoort(e, "[data-nw-ai-filter]");
    if (f) {
      const w = f.closest("[data-nw-ai-fw]"), soort = f.dataset.nwAiFilter;
      w.querySelectorAll("[data-nw-ai-filter]").forEach((b) => b.setAttribute("aria-pressed", String(b === f)));
      let n = 0;
      w.querySelectorAll("[data-soort]").forEach((r) => { const toon = soort === "alles" || r.dataset.soort === soort; r.hidden = !toon; if (toon) n++; });
      const l = w.querySelector("[data-nw-ai-fl]"); if (l) l.textContent = n + (n === 1 ? " regel" : " regels") + " getoond";
      return;
    }
    const o = hoort(e, "[data-nw-ai-open]");
    if (o) {
      const w = o.closest("[data-nw-ai-tw]"), lade = w.querySelector("[data-nw-ai-lade]"), sc = w.querySelector("[data-nw-ai-scrim]");
      lade.hidden = false; sc.hidden = false; o.setAttribute("aria-expanded", "true");
      lade.querySelector("[data-nw-ai-sluit]").focus({ preventScroll: true });
      return;
    }
    const s = hoort(e, "[data-nw-ai-sluit], [data-nw-ai-scrim]");
    if (s) sluitLade(s.closest("[data-nw-ai-tw]"));
  });
  const sluitLade = (w) => {
    if (!w) return;
    const lade = w.querySelector("[data-nw-ai-lade]"); if (!lade || lade.hidden) return;
    lade.hidden = true; w.querySelector("[data-nw-ai-scrim]").hidden = true;
    const o = w.querySelector("[data-nw-ai-open]"); o.setAttribute("aria-expanded", "false"); o.focus({ preventScroll: true });
  };
  document.addEventListener("input", (e) => {
    const i = e.target, w = i.closest && i.closest("[data-nw-ai-wrap]");
    if (w && i.matches("input")) zet(w, i.value !== i.dataset.nwAiOrig);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
      const tw = e.target.closest && e.target.closest("[data-nw-ai-tw]"), ld = tw && tw.querySelector("[data-nw-ai-lade]");
      if (ld && !ld.hidden) {
        const sl = ld.querySelector("[data-nw-ai-sluit]");
        e.preventDefault(); sl.focus({ preventScroll: true });
      }
      return;
    }
    if (e.key !== "Escape") return;
    const w = e.target.closest && e.target.closest("[data-nw-ai-tw]");
    if (w) { sluitLade(w); return; }
    const t = e.target.closest && e.target.closest("[data-nw-ai-tip]");
    const b = t && t.querySelector("[data-nw-ai-knop][aria-expanded='true']");
    if (b) { b.setAttribute("aria-expanded", "false"); const p = naarId(b.getAttribute("aria-controls")); if (p && p.classList.contains(N + "paneel")) p.hidden = true; b.focus({ preventScroll: true }); }
  });
})();`;

const stdLab = lab("ai");
const mcpLab = lab("mcp");

export const sectie = {
  titel: "AI-herkomstlabel",
  doel: "Een klein tekstlabel bij een veld, een conceptregel of een tabelcel dat zegt dat de waarde door AI of een AI-client is voorgesteld, en door wie. Het maakt niets definitief, boekt niet en verzendt niet. Nog geen component in packages/ui; nu toont alleen het beoordelingsvlak `AiVoorstel` (packages/ui) de herkomst, en gebruikt apps/web/src/paginas/AiTaakKnop.tsx de tekst *Voorstel van AI* (ook in vijf i18n-bestanden), en na overnemen is er geen gedeelde markering gevonden. Een los bouwsel bestaat wel: de koppeltabel in apps/web/src/paginas/OverstappenPagina.tsx heeft een kolom *Herkomst* met onder meer *Voorstel van AI*, *Zelf gekozen* en *Eerder gekoppeld* (i18n in apps/web/src/i18n/nl-migratie.ts). Een gedeeld herkomstlabel als eigen patroon bestaat niet; het is opgenomen omdat I6 en de MCP-uitzondering op I5 eisen dat een concept toont dat een waarde van AI komt.",
  props: [
    ["herkomst", "string", "Naam van de bron, bijvoorbeeld *Lokaal model* of *via MCP*; staat altijd als tekst in het label."],
    ["soort", "'ai' | 'mcp'", "Standaard `ai`. `mcp` toont *AI-client via MCP* met een eigen pictogram en de uitleg dat de rekenkern het concept controleerde."],
    ["uitleg", "ReactNode", "Optionele langere uitleg. Dan wordt het label een knop met `aria-expanded` (toggletip), met een raakvlak van 44px."],
    ["aangepast", "boolean", "Na een menselijke wijziging: het label wordt *Aangepast · was AI-voorstel* (of verdwijnt, naar keuze van het scherm)."],
    ["kort", "boolean", "Alleen *AI* in een smalle cel; de herkomst blijft voor een schermlezer beschikbaar."],
  ],
  staten: [
    staat("Bij een veld", `<div class="${N}stack ${N}breed">${veld("Omschrijving", "Kantoorbenodigdheden oktober", lab("ai"))}${veld("Rekening", "6200 Kantoorbehoeften", lab("mcp"))}${tel(`<p class="${N}kop">Telefoon (breedte 290px)</p>` + veld("Omschrijving", "Kantoorbenodigdheden oktober", lab("ai")))}</div>`, "Naast het veldlabel zolang het veld breder is dan 380px (de twee brede velden); op een smalle breedte (de telefoonvorm onderaan) staat het label onder het veld. Het label staat nooit alleen als pictogram: er staat altijd de tekst *AI*. Het veld zelf blijft een gewoon invoerveld dat u kunt wijzigen."),
    staat("Bij een conceptregel", `<ul class="${N}regels" aria-label="Conceptregels van een inkoopfactuur">${regel("Printerpapier A4", "Rekening 6200 Kantoorbehoeften", lab("ai"), "€ 24,95")}${regel("Abonnement kantoorsoftware", "Rekening 6300 Software en abonnementen", lab("mcp"), "€ 89,00")}</ul><p class="${N}nota">Het label zegt alleen iets over de rekening. De bedragen staan in het bronbericht en komen uit de rekenkern; geen enkel bedrag komt van AI. Het blijft een concept tot u het goedkeurt (I5 en I6).</p>`, "Het label markeert de rekening, de waarde die de AI of de AI-client voorstelde; niet het bedrag en niet de hele regel."),
    staat("Met herkomst in een uitleg", `<div class="${N}stack">${tip(kaal("ai"), UITLEG_AI, "Herkomst van dit voorstel")}${tip(kaal("mcp"), UITLEG_MCP, "Herkomst van dit concept", true)}</div>`, "Wie meer wil weten tikt op het label: de uitleg opent eronder en sluit met Escape of een tweede tik. Geen zwevende tooltip, dus ook bruikbaar op een aanraakscherm."),
    staat("Na een menselijke wijziging", veld("Omschrijving", "Kantoorbenodigdheden november", lab("ai"), { wrap: true, labelAlt: lab("bew"), live: true, ed: true, orig: "Kantoorbenodigdheden oktober", acties: `<button type="button" class="btn btn-secondary" data-nw-ai-terug>Terug naar voorstel</button>` }), "Het veld is door u gewijzigd (het voorstel was *Kantoorbenodigdheden oktober*): het AI-label is weg en *Aangepast · was AI-voorstel* staat er. Typ verder, of kies *Terug naar voorstel*: dan keert het AI-label terug."),
    staat("In een tabelcel", tabel, "In een smalle cel staat alleen *AI*; de herkomst is voor een schermlezer aanwezig. Een door u gewijzigde of zelf gekozen waarde draagt het AI-label niet meer. De woorden *Voorstel van AI* en *Zelf gekozen* zijn die van de bestaande koppeltabel; *AI*, *AI-client* en *Aangepast* zijn een voorstel van dit label. De tabel scrolt binnen zijn eigen gebied op 320px."),
  ],
  verbeterpunten: [
    "Voorstel: één component zodat elk scherm dezelfde woorden (*AI*, *AI-client via MCP*, *Aangepast*) en dezelfde herkomstregels gebruikt, in plaats van een eigen zin per scherm.",
    "Voorstel: het label blijft zichtbaar na overnemen en verdwijnt of wordt *Aangepast* na een menselijke wijziging, zodat een concept altijd laat zien wat van AI komt (I6).",
    "Voorstel: het label krijgt nooit een bedrag mee en maakt niets definitief; bij een MCP-bedrag toont de uitleg dat de rekenkern het controleerde (I5-uitzondering).",
  ],
};

const uit1 = (() => {
  const p = id(), f = id(), l = id();
  return `<div class="${X}vol ${X}uit"><div class="${N}cq"><div class="${N}veld"><label class="${N}lbl" for="${f}">Rekening</label><input class="input ${N}inv" id="${f}" type="text" value="6200 Kantoorbehoeften"><span class="${N}lab" id="${l}"><button type="button" class="${N}knop" aria-expanded="false" aria-controls="${p}" data-nw-ai-knop>${kaal("ai")}${svg('<path d="M6 9l6 6 6-6"/>')}</button></span></div></div><div class="${X}rij" id="${p}" role="group" aria-label="Herkomst van het voorstel"><div class="${X}in"><dl><dt>Voorgesteld door</dt><dd>Lokaal model</dd><dt>Gebaseerd op</dt><dd>Eerdere boekingen van deze leverancier</dd><dt>Status</dt><dd>Concept, nog niet geboekt</dd></dl></div></div></div>`;
})();

export const varianten = [
  variant("Herkomst die uitklapt", uit1, "Het label is een knop met een pijltje; de herkomst schuift soepel open met wie het voorstelde, waarop het is gebaseerd en dat het nog een concept is."),
  variant("Zachte glans bij een nieuw voorstel", `<div class="${X}vol ${X}glans"><div class="${X}glanshuls">${veld("Omschrijving", "Kantoorbenodigdheden oktober", lab("ai"))}</div></div>`, "Wanneer het voorstel in beeld komt trekt één zachte lichtstreep over het veld, het label springt kort op zijn plek en de rand veert na; daarna staat alles stil. *Opnieuw afspelen* herhaalt het."),
  variant("Randstreep die meegaat", `<div class="${X}vol ${X}streep">${veld("Omschrijving", "Kantoorbenodigdheden", lab("ai"), { wrap: true, labelAlt: lab("bew"), live: true })}</div>`, "Een blauwe streep links markeert wat nog van de AI is. Past u de tekst aan, dan wordt de streep neutraal en wisselt het label naar *Aangepast*; de streep en het label vertellen hetzelfde."),
  variant("Akkoord door u", `<div class="${X}vol"><div class="${X}akk" data-nw-ai-akk><div class="${N}kop2"><span class="${N}om">Rekening 6200 Kantoorbehoeften</span><span data-nw-ai-ai>${lab("ai")}</span><span data-nw-ai-ok hidden>${lab("ok")}</span></div><p class="${N}nota" role="status" aria-live="polite" data-nw-ai-st>Voorstel van het lokale model. Het is pas definitief als u het goedkeurt en zelf boekt.</p><div><button type="button" class="${N}akk" data-nw-ai-akkoord>Akkoord geven</button></div></div></div>`, "Na uw akkoord wordt het label groen en tekent het vinkje zich; de knop wordt *Akkoord intrekken*. Er wordt niets geboekt of verzonden, dat blijft een aparte stap van u."),
  variant("AI-velden markeren", `<div class="${X}vol ${X}mark"><div class="${X}kop"><p><strong>2</strong> van 4 velden zijn voorgesteld door AI</p><button type="button" class="btn btn-secondary ${X}sw" aria-pressed="false" data-im-wissel>AI-velden markeren</button></div><div class="${X}velden"><div>${veld("Leverancier", "Kantoorgroothandel De Linde", "<span class=\"" + N + "hand\">Handmatig</span>")}</div><div class="${X}ai">${veld("Omschrijving", "Printerpapier A4", lab("ai", { kort: true }))}</div><div class="${X}ai">${veld("Rekening", "6200 Kantoorbehoeften", lab("ai", { kort: true }))}</div><div>${veld("Factuurnummer", "2026-0412", "<span class=\"" + N + "hand\">Handmatig</span>")}</div></div></div>`, "Een schakelaar zet een zachte blauwe rand om elk veld met een AI-voorstel zodat u ze in één oogopslag naloopt; zonder de schakelaar blijft het tekstlabel gewoon staan."),
  variant("Soort en controle", `<div class="${X}vol"><div class="${X}bron"><b>Rekening 6200 Kantoorbehoeften</b>${lab("ai")}<p class="${N}nota">Voorstel van het lokale model.</p></div><div class="${X}bron"><b>Bedrag € 89,00</b>${lab("mcp")}<ol class="${X}stappen" aria-label="Wat er met dit concept gebeurde"><li class="${X}stap"><span>Ontvangen van de AI-client via MCP</span></li><li class="${X}stap"><span>Gecontroleerd door de rekenkern tegen de bron</span></li><li class="${X}stap ${X}wacht"><span>Wacht op uw akkoord; er is niets geboekt</span></li></ol></div></div>`, "Twee soorten krijgen een eigen kleur, pictogram en tekst. Bij een MCP-bedrag laat een korte stappenreeks zien dat de rekenkern het controleerde en dat uw akkoord nog volgt."),
  variant("Filter op herkomst", `<div class="${X}vol ${X}fw" data-nw-ai-fw><div class="${X}segm" role="group" aria-label="Toon regels op herkomst"><button type="button" class="${N}fil" aria-pressed="true" data-nw-ai-filter="alles">Alles</button><button type="button" class="${N}fil" aria-pressed="false" data-nw-ai-filter="ai">AI</button><button type="button" class="${N}fil" aria-pressed="false" data-nw-ai-filter="mcp">AI-client</button><button type="button" class="${N}fil" aria-pressed="false" data-nw-ai-filter="bew">Aangepast</button></div><ul class="${N}regels" aria-label="Conceptregels">${[["ai", "Printerpapier A4", "6200 Kantoorbehoeften", lab("ai"), "€ 24,95"], ["mcp", "Abonnement kantoorsoftware", "6300 Software en abonnementen", lab("mcp"), "€ 89,00"], ["bew", "Koffiebonen", "5100 Eten/drinken personeel", lab("bew"), "€ 18,40"], ["ai", "Toner zwart", "6200 Kantoorbehoeften", lab("ai"), "€ 62,10"]].map(([s, a, b, c, d]) => regel(a, b, c, d).replace("<li ", `<li data-soort="${s}" `)).join("")}</ul><p class="${N}live" role="status" aria-live="polite" data-nw-ai-fl>4 regels getoond</p></div>`, "Met het filter ziet een controleur in één klik alleen de regels die van AI komen, alleen die van een AI-client of alleen wat u zelf aanpaste; de statusregel meldt het aantal."),
  variant("Telefoon: uitleg in een lade", `<div class="${X}tel" data-nw-ai-tw><p class="${N}kop">Telefoon: concept inkoopfactuur</p>${veld("Rekening", "6200 Kantoorbehoeften", `<button type="button" class="${N}knop" aria-expanded="false" aria-haspopup="dialog" data-nw-ai-open>${kaal("ai", { kort: true })}${I.info}<span class="${N}vh"> uitleg over de herkomst openen</span></button>`)}<div class="${X}scrim" data-nw-ai-scrim hidden></div><div class="${X}lade" role="dialog" aria-modal="true" aria-label="Herkomst van het voorstel" data-nw-ai-lade hidden><b>Herkomst van dit voorstel</b><p>${UITLEG_AI}</p><button type="button" class="${N}sluit" data-nw-ai-sluit>Sluiten</button></div></div>`, "Op een telefoon opent de uitleg als lade onderin het scherm met een scrim; de knop *Sluiten* heeft 44px en Escape of een tik naast de lade sluit hem, waarna de focus terugkeert op het label."),
];
