// Kandidaat-component Periodekiezer (boekjaar, maand, btw-tijdvak). Ontwerp, geen implementatie in packages/ui
// (CLAUDE.md §2.1). Kiest uit vaste perioden van de administratie; vrije datums van en tot zijn het datumbereik.
// De jaren, de afgesloten perioden en het tijdvak zijn verzonnen voorbeeldgegevens: welk tijdvak een administratie
// heeft en welke perioden dicht zijn, bepaalt de administratie (FD §5.6), niet dit component.
import { variant, staat } from "../runtime.mjs";

const N = "nw-periodekiezer-";
const X = "im-x-periodekiezer-";
let teller = 0;
const uid = (p = N) => `${p}${++teller}`;

const MAANDEN = ["januari", "februari", "maart", "april", "mei", "juni", "juli", "augustus", "september", "oktober", "november", "december"];
const KORT = ["jan", "feb", "mrt", "apr", "mei", "jun", "jul", "aug", "sep", "okt", "nov", "dec"];
// Demo: 2026 is het lopende boekjaar, 2023 en 2024 zijn afgesloten; in 2026 zijn januari t/m september afgesloten.
const JAREN = [[2026, "lopend"], [2025, ""], [2024, "afgesloten"], [2023, "afgesloten"]];
const DICHT = (jaar) => jaar <= 2024;
// Een maand is dicht als het hele jaar dicht is, of in het lopende jaar 2026 voor januari t/m september (demo).
const MAAND_DICHT = (m, jaar = 2026) => DICHT(jaar) || (jaar === 2026 && m <= 9);
const RASTER_STATUS = (jaar) => (DICHT(jaar) ? `Boekjaar ${jaar} is afgesloten: alle maanden zijn alleen te lezen.` : jaar === 2026 ? "januari t/m september zijn afgesloten (voorbeeld)" : `In ${jaar} is nog geen maand afgesloten (voorbeeld).`);

const pad = {
  slot: '<rect x="5" y="11" width="14" height="10" rx="2"/><path class="__beugel" d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  links: '<path d="m15 18-6-6 6-6"/>',
  rechts: '<path d="m9 18 6-6-6-6"/>',
  kal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  neer: '<path d="m6 9 6 6 6-6"/>',
  kruis: '<path d="M6 6l12 12M18 6 6 18"/>',
};
const ic = (n, cls = "") => `<svg class="${N}ic ${cls}" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${pad[n].replace("__beugel", X + "beugel")}</svg>`;

const opt = (w, l, gekozen) => `<option value="${w}"${String(gekozen) === String(w) ? " selected" : ""}>${l}</option>`;
const jaarOpties = (gekozen) => JAREN.map(([j, s]) => opt(j, s ? `${j} (${s})` : String(j), gekozen)).join("");
const maandOpties = (gekozen) => MAANDEN.map((m, i) => opt(i + 1, m, gekozen)).join("");
const sel = (id, label, opties, o = {}) => `<div class="${N}veld ${o.cls || ""}"${o.verborgen ? " hidden" : ""}><label class="label" for="${id}"${o.labelId ? ` id="${o.labelId}"` : ""}>${label}</label><select class="input" id="${id}"${o.attr || ""}>${opties}</select></div>`;

const badge = (jaar) => (DICHT(jaar)
  ? `<span class="badge badge-neutraal">${ic("slot")}Afgesloten</span>`
  : jaar === 2026 ? `<span class="badge badge-info">Lopend boekjaar</span>` : `<span class="badge badge-neutraal">Open</span>`);

// Standaard: soort 'jaar' (één veld), 'maand' (jaar + maand) of 'tijdvak' (soort + jaar + nummer).
const pk = (soort, o = {}) => {
  const { jaar = 2026, maand = 11, tijdvak = "kwartaal", nummer = 4, legenda = "Periode", label = "Boekjaar", status = true, cls = "" } = o;
  const g = uid();
  const st = status ? `<p class="${N}status" aria-live="polite" data-nw-pk-status>${badge(jaar)}<span>${o.uitleg || (DICHT(jaar) ? "Boekingen zijn onwijzigbaar; correcties lopen via een wijzigingsboeking." : "U ziet de cijfers van dit boekjaar.")}</span></p>` : "";
  if (soort === "jaar") {
    return `<div class="${N}pk ${cls}">${sel(`${g}-j`, label, jaarOpties(jaar))}${st}</div>`;
  }
  if (soort === "maand") {
    return `<div class="${N}pk ${cls}"><fieldset class="${N}velden"><legend>${legenda}</legend>${sel(`${g}-j`, "Jaar", jaarOpties(jaar))}${sel(`${g}-m`, "Maand", maandOpties(maand), { cls: N + "breed" })}</fieldset>${st}</div>`;
  }
  const nums = tijdvak === "kwartaal" ? [1, 2, 3, 4] : MAANDEN.map((_, i) => i + 1);
  return `<div class="${N}pk ${cls}" data-nw-pk-tijdvak><fieldset class="${N}velden"><legend>${legenda}</legend>${sel(`${g}-s`, "Soort aangifte", [["kwartaal", "Per kwartaal"], ["maand", "Per maand"], ["jaar", "Per jaar"]].map(([w, l]) => opt(w, l, tijdvak)).join(""), { attr: " data-nw-pk-soort", cls: N + "breed" })}${sel(`${g}-j`, "Jaar", ["2025", "2026", "2027"].map((j) => opt(j, j, jaar)).join(""))}${sel(`${g}-n`, tijdvak === "kwartaal" ? "Kwartaal" : "Maand", nums.map((n) => opt(n, n, nummer)).join(""), { attr: " data-nw-pk-nummer", verborgen: tijdvak === "jaar" })}</fieldset>${st}</div>`;
};

export const css = `
.${N}pk { container-type: inline-size; min-width: 0; max-width: 100%; }
.${N}velden { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 10px 12px; min-width: 0; margin: 0; padding: 0; border: 0; }
.${N}velden legend { float: left; width: 100%; margin: 0 0 2px; padding: 0; font-size: .78rem; font-weight: 700; color: var(--on-surface-variant); text-transform: uppercase; letter-spacing: .04em; }
.${N}veld { display: flex; flex-direction: column; gap: 4px; flex: 1 1 100%; min-width: 0; }
.${N}veld[hidden] { display: none; }
.${N}pk > .${N}veld { max-width: 100%; }
@container (min-width: 380px) {
  .${N}veld { flex: 0 0 10.5rem; }
  .${N}veld.${N}breed { flex-basis: 10.5rem; }
  .${N}pk > .${N}veld { width: 10.5rem; }
}
.${N}pk select.input { cursor: pointer; }
.${N}status { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 8px; margin: 8px 0 0; font-size: .8rem; color: var(--on-surface-variant); }
.${N}status .badge { gap: 4px; }
.${N}ic { flex: none; }
.${N}status .${N}ic { width: 12px; height: 12px; }
.${N}kop { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: 12px 20px; padding: 14px 16px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
.${N}kop h3 { margin: 0; font-size: 1.15rem; }
.${N}kop p { margin: 2px 0 0; color: var(--on-surface-variant); font-size: .85rem; }
.${N}kop > div:first-child { min-width: 0; flex: 1 1 12rem; }
.${N}kop .${N}pk { flex: 0 1 10.5rem; width: 10.5rem; max-width: 100%; }
.${N}kop .${N}pk > .${N}veld { width: 10.5rem; max-width: 100%; }
.states > .state:has(.${N}vol) { grid-column: 1 / -1; }
.${N}noot { margin-top: 8px; }
.${N}smal { max-width: 300px; padding: 10px; border: 1px dashed var(--outline-variant); border-radius: 10px; }

/* ---- Varianten ---- */
.${X}vol { width: 100%; min-width: 0; }
.${X}btn { position: relative; display: inline-grid; place-items: center; flex: none; width: 44px; height: 44px; padding: 0; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); color: var(--primary); font: inherit; cursor: pointer; transition: background-color .2s, border-color .2s, transform .2s cubic-bezier(.2,.8,.2,1); }
.${X}btn:hover:not(:disabled) { background: var(--surface-low); border-color: #9fb6ee; }
.${X}btn:active:not(:disabled) { transform: scale(.94); }
.${X}btn:disabled { color: var(--outline); cursor: not-allowed; background: var(--surface-low); }
.${X}btn:focus-visible, .${X}knop:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${X}sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

/* 1 stapper */
.${X}stap-rij { display: flex; align-items: center; gap: 6px; min-width: 0; max-width: 15rem; }
.${X}stap-rij select { flex: 1 1 auto; min-width: 0; text-align: center; text-align-last: center; font-weight: 700; font-variant-numeric: tabular-nums; }
.${X}glij-l { animation: ${X}glijl .4s cubic-bezier(.2,.8,.2,1); }
.${X}glij-r { animation: ${X}glijr .4s cubic-bezier(.2,.8,.2,1); }
@keyframes ${X}glijl { from { transform: translateX(-14px); opacity: .25; } to { transform: none; opacity: 1; } }
@keyframes ${X}glijr { from { transform: translateX(14px); opacity: .25; } to { transform: none; opacity: 1; } }

/* 2 jaarstrook */
.${X}strook { margin: 0; padding: 0; border: 0; min-width: 0; }
.${X}strook legend, .${X}raster legend, .${X}spoor legend { padding: 0; margin-bottom: 6px; font-size: .78rem; font-weight: 600; color: var(--on-surface); }
.${X}seg { position: relative; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); padding: 4px; border-radius: 12px; background: var(--surface-container); }
.${X}seg label { position: relative; z-index: 1; display: flex; align-items: center; justify-content: center; gap: 4px; min-height: 44px; padding: 0 2px; border-radius: 9px; font-weight: 600; font-variant-numeric: tabular-nums; color: var(--on-surface-variant); cursor: pointer; transition: color .25s; }
.${X}seg input, .${X}raster input, .${X}kw input, .${X}chips input, .${X}lade-lijst input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: inherit; }
.${X}seg label:has(input:checked) { color: var(--primary); }
.${X}seg label:has(input:focus-visible) { outline: 3px solid var(--secondary); outline-offset: 0; }
.${X}seg .${N}ic { width: 12px; height: 12px; opacity: .7; }
.${X}dim { position: absolute; z-index: 0; top: 4px; bottom: 4px; left: 4px; width: calc((100% - 8px) / 4); border-radius: 9px; background: var(--surface-lowest); box-shadow: 0 1px 3px rgba(0,40,142,.16); transition: transform .4s cubic-bezier(.2,.8,.2,1); }
.${X}seg:has(label:nth-of-type(2) input:checked) .${X}dim { transform: translateX(100%); }
.${X}seg:has(label:nth-of-type(3) input:checked) .${X}dim { transform: translateX(200%); }
.${X}seg:has(label:nth-of-type(4) input:checked) .${X}dim { transform: translateX(300%); }
.${X}uitleg { margin: 8px 0 0; min-height: 22px; font-size: .8rem; color: var(--on-surface-variant); }
.${X}uitleg > span { display: none; align-items: center; gap: 6px; flex-wrap: wrap; }
.${X}strook:has(input[data-x-dicht]:checked) .${X}u-dicht, .${X}strook:has(input[data-x-lopend]:checked) .${X}u-lopend, .${X}strook:has(input:not([data-x-dicht]):not([data-x-lopend]):checked) .${X}u-open { display: inline-flex; animation: ${X}op .35s cubic-bezier(.2,.8,.2,1); }
@keyframes ${X}op { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }

/* 3 maandraster */
.${X}raster { margin: 10px 0 0; padding: 0; border: 0; min-width: 0; }
.${X}raster-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(64px, 1fr)); gap: 6px; }
.${X}raster label { position: relative; isolation: isolate; display: flex; align-items: center; justify-content: center; gap: 3px; min-height: 44px; border: 1px solid var(--outline-variant); border-radius: 9px; background: var(--surface-lowest); font-size: .85rem; font-weight: 600; color: var(--on-surface); cursor: pointer; transition: border-color .25s, color .25s; }
.${X}raster label::before { content: ""; position: absolute; inset: -1px; z-index: -1; border-radius: 9px; background: linear-gradient(135deg, #dfe8ff, #f1f5ff); opacity: 0; transform: scale(.7); transition: opacity .3s, transform .4s cubic-bezier(.2,.8,.2,1); }
.${X}raster label:has(input:checked) { border-color: #6f93ec; color: var(--primary); }
.${X}raster label:has(input:checked)::before { opacity: 1; transform: none; }
.${X}raster label:has(input:focus-visible) { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${X}raster label.${X}dicht { color: var(--on-surface-variant); background: var(--surface-low); }
.${X}raster label:not(.${X}dicht) .${N}ic, .${X}chips label:not(.${X}dicht) .${N}ic { display: none; }
.${X}raster .${N}ic { width: 11px; height: 11px; opacity: .65; }

/* 4 kwartaalspoor */
.${X}spoor { margin: 10px 0 0; padding: 0; border: 0; min-width: 0; }
.${X}kw { position: relative; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px; padding-top: 12px; }
.${X}kw::before, .${X}vul { content: ""; position: absolute; top: 0; left: 0; right: 0; height: 4px; border-radius: 4px; }
.${X}kw::before { background: var(--surface-container); }
.${X}vul { background: linear-gradient(90deg, #0051d5, #316bf3); transform: scaleX(.25); transform-origin: left; transition: transform .5s cubic-bezier(.2,.8,.2,1); }
.${X}kw:has(label:nth-of-type(2) input:checked) .${X}vul { transform: scaleX(.5); }
.${X}kw:has(label:nth-of-type(3) input:checked) .${X}vul { transform: scaleX(.75); }
.${X}kw:has(label:nth-of-type(4) input:checked) .${X}vul { transform: scaleX(1); }
.${X}kw label { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 52px; padding: 4px 2px; border-radius: 9px; text-align: center; color: var(--on-surface-variant); cursor: pointer; transition: background-color .25s, color .25s; }
.${X}kw b { font-size: .95rem; color: var(--on-surface); }
.${X}kw small { font-size: .72rem; }
.${X}kw label:has(input:checked) { background: var(--surface-low); color: var(--primary); }
.${X}kw label:has(input:checked) b { color: var(--primary); }
.${X}kw label:has(input:focus-visible) { outline: 3px solid var(--secondary); outline-offset: 1px; }

/* 5 uitklappaneel */
.${X}knop { display: inline-flex; align-items: center; gap: 8px; width: 100%; max-width: 17rem; min-height: 44px; padding: 0 12px; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-low); color: var(--on-surface); font: inherit; font-weight: 600; text-align: left; cursor: pointer; }
.${X}knop > span { flex: 1; min-width: 0; }
.${X}knop .${X}pijl { transition: transform .3s cubic-bezier(.2,.8,.2,1); color: var(--primary); }
.${X}knop[aria-expanded="true"] .${X}pijl { transform: rotate(180deg); }
.${X}paneel { margin-top: 8px; max-width: 22rem; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface-lowest); box-shadow: 0 8px 24px -12px rgba(0,40,142,.28); transform-origin: top left; }
.${X}paneel:not([hidden]) { animation: ${X}rijs .32s cubic-bezier(.2,.8,.2,1); }
.${X}paneel[hidden] { display: none; }
@keyframes ${X}rijs { from { opacity: 0; transform: translateY(-6px) scale(.98); } to { opacity: 1; transform: none; } }
.${X}pan-kop { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 8px; }
.${X}pan-kop strong { font-variant-numeric: tabular-nums; }
.${X}mgrid { display: grid; grid-template-columns: repeat(auto-fill, minmax(64px, 1fr)); gap: 6px; }
.${X}mgrid button { min-height: 44px; border: 1px solid transparent; border-radius: 9px; background: transparent; color: var(--on-surface); font: inherit; font-size: .85rem; font-weight: 600; cursor: pointer; transition: background-color .2s, border-color .2s; }
.${X}mgrid button:hover { background: var(--surface-low); }
.${X}mgrid button[aria-pressed="true"] { background: var(--primary); color: #fff; }
.${X}mgrid button:focus-visible { outline: 3px solid var(--secondary); outline-offset: 1px; }

/* 6 en 7 telefoon */
.${X}tel { position: relative; width: 100%; max-width: 300px; height: 380px; margin: 0 auto; overflow: hidden; border: 1px solid var(--outline-variant); border-radius: 24px; background: var(--surface); }
.${X}tel-kop { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 14px 14px 10px; background: var(--surface-lowest); border-bottom: 1px solid var(--outline-variant); }
.${X}tel-kop h4 { margin: 0; font-size: 1rem; }
.${X}chipknop { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0 12px; border: 1px solid #b4c8f6; border-radius: 999px; background: #eef3ff; color: var(--primary); font: inherit; font-size: .85rem; font-weight: 700; cursor: pointer; }
.${X}chipknop:focus-visible, .${X}lade button:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${X}tel-inh { padding: 12px; display: grid; gap: 8px; }
.${X}rij { display: flex; justify-content: space-between; gap: 8px; padding: 10px 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); font-size: .85rem; }
.${X}rij span:last-child { white-space: nowrap; font-variant-numeric: tabular-nums; font-weight: 600; }
.${X}scherm { position: absolute; inset: 0; background: rgba(11,28,48,.32); }
.${X}scherm[hidden], .${X}lade[hidden] { display: none; }
.${X}scherm:not([hidden]) { animation: ${X}vaag .3s ease-out; }
@keyframes ${X}vaag { from { opacity: 0; } to { opacity: 1; } }
.${X}lade { position: absolute; left: 0; right: 0; bottom: 0; padding: 8px 14px 14px; border-radius: 18px 18px 0 0; background: var(--surface-lowest); box-shadow: 0 -8px 24px -12px rgba(0,40,142,.3); }
.${X}lade:not([hidden]) { animation: ${X}schuif .38s cubic-bezier(.2,.8,.2,1); }
@keyframes ${X}schuif { from { transform: translateY(100%); } to { transform: none; } }
.${X}greep { display: block; width: 36px; height: 4px; margin: 0 auto 8px; border-radius: 4px; background: var(--outline-variant); }
.${X}lade-kop { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.${X}lade-kop h5 { margin: 0; font-size: .95rem; }
.${X}lade-kop button { display: grid; place-items: center; width: 44px; height: 44px; border: 0; border-radius: 50%; background: transparent; color: var(--on-surface-variant); cursor: pointer; }
.${X}lade-lijst { margin: 0; padding: 0; border: 0; min-width: 0; }
.${X}lade-lijst label { position: relative; display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 46px; padding: 0 10px; border-radius: 10px; font-weight: 600; cursor: pointer; }
.${X}lade-lijst label:has(input:checked) { background: var(--surface-low); color: var(--primary); }
.${X}lade-lijst label:has(input:focus-visible) { outline: 3px solid var(--secondary); outline-offset: -2px; }
.${X}lade-lijst label::after { content: ""; width: 18px; height: 18px; border: 2px solid var(--outline); border-radius: 50%; box-sizing: border-box; transition: border-width .2s; }
.${X}lade-lijst label:has(input:checked)::after { border: 6px solid var(--primary); }
.${X}lade-lijst small { font-weight: 500; color: var(--on-surface-variant); }
.${X}lade .btn { width: 100%; margin-top: 8px; }
.${X}jaarrij { padding: 10px 12px 0; }
.${X}jaarrij .input { min-height: 44px; }
.${X}chips { margin: 0; padding: 0; border: 0; min-width: 0; }
.${X}veeg { position: relative; display: flex; gap: 6px; padding: 10px 12px; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; -webkit-mask-image: linear-gradient(90deg, transparent, #000 14px, #000 calc(100% - 14px), transparent); mask-image: linear-gradient(90deg, transparent, #000 14px, #000 calc(100% - 14px), transparent); }
.${X}veeg::-webkit-scrollbar { display: none; }
.${X}chips label { position: relative; flex: none; display: inline-flex; align-items: center; gap: 4px; min-height: 44px; padding: 0 14px; scroll-snap-align: center; border: 1px solid var(--outline-variant); border-radius: 999px; background: var(--surface-lowest); font-size: .85rem; font-weight: 600; cursor: pointer; transition: background-color .25s, border-color .25s, color .25s; }
.${X}chips label:has(input:checked) { border-color: var(--primary); background: var(--primary); color: #fff; }
.${X}chips label:has(input:focus-visible) { outline: 3px solid var(--secondary); outline-offset: -3px; }
.${X}chips .${N}ic { width: 11px; height: 11px; opacity: .7; }
.${X}vers { animation: ${X}op .35s cubic-bezier(.2,.8,.2,1); }

/* 8 slot */
.${X}slotrij { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 10px 14px; }
.${X}slotrij .${N}veld { flex: 1 1 9rem; max-width: 12rem; }
.${X}slot { display: grid; place-items: center; flex: none; width: 44px; height: 44px; border-radius: 12px; border: 1px solid var(--outline-variant); background: var(--surface-lowest); color: var(--on-surface-variant); transition: background-color .3s, color .3s, border-color .3s; }
.${X}slot svg { width: 22px; height: 22px; overflow: visible; }
.${X}beugel { transform: translateY(-3px); transition: transform .45s cubic-bezier(.3,1.5,.5,1); }
[data-x-slot="dicht"] .${X}slot { background: #eef3ff; border-color: #b4c8f6; color: var(--primary); }
[data-x-slot="dicht"] .${X}beugel { transform: none; }
.${X}slotnoot { margin: 10px 0 0; padding: 10px 12px; border: 1px solid var(--info-rand); border-radius: 10px; background: var(--info-vlak); color: var(--info-tekst); font-size: .82rem; }
.${X}slotnoot[hidden] { display: none; }
.${X}slotnoot:not([hidden]) { animation: ${X}op .4s cubic-bezier(.2,.8,.2,1); }
.${X}opennoot { margin: 10px 0 0; font-size: .82rem; color: var(--on-surface-variant); }
.${X}opennoot[hidden] { display: none; }
@media (prefers-reduced-motion: reduce) {
  .${X}dim, .${X}vul, .${X}raster label::before, .${X}beugel, .${X}knop .${X}pijl { transition: none; }
  .${X}glij-l, .${X}glij-r, .${X}paneel, .${X}lade, .${X}scherm, .${X}slotnoot, .${X}vers, .${X}uitleg > span { animation: none !important; }
}
`;

export const js = `(() => {
  const M = ${JSON.stringify(MAANDEN)};
  const P = "${X}";
  const dichtJaar = (j) => Number(j) <= 2024;
  const statusTekst = (j) => dichtJaar(j) ? "Afgesloten" : Number(j) === 2026 ? "Lopend boekjaar" : "Open";
  const SLOT = ${JSON.stringify(ic("slot"))};
  // Zelfde regel als bij het opbouwen: een afgesloten jaar is helemaal dicht, in 2026 januari t/m september (demo).
  const maandDicht = (j, m) => dichtJaar(j) || (Number(j) === 2026 && m <= 9);
  const rasterStatus = (j) => dichtJaar(j) ? "Boekjaar " + j + " is afgesloten: alle maanden zijn alleen te lezen." : Number(j) === 2026 ? "januari t/m september zijn afgesloten (voorbeeld)" : "In " + j + " is nog geen maand afgesloten (voorbeeld).";
  const zetBadge = (b, j) => { b.className = "badge " + (Number(j) === 2026 ? "badge-info" : "badge-neutraal"); b.innerHTML = (dichtJaar(j) ? SLOT : "") + statusTekst(j); };
  const maandTekst = (box) => { const r = box.querySelector("[data-x-maanden] input:checked"); const j = box.querySelector("select").value; return r ? M[Number(r.value) - 1] + " " + j + (maandDicht(j, Number(r.value)) ? " (afgesloten)" : "") : ""; };
  function jaarBij(box, j) {
    const strook = box.querySelector("[data-x-maanden]");
    const dref = box.dataset.xDref;
    box.querySelectorAll(".${X}raster input, [data-x-maanden] input").forEach((inp) => {
      const m = Number(inp.value), dicht = maandDicht(j, m);
      inp.parentElement.classList.toggle(P + "dicht", dicht);
      if (strook) { if (dicht) inp.setAttribute("aria-describedby", dref); else inp.removeAttribute("aria-describedby"); }
      else inp.setAttribute("aria-label", M[m - 1] + " " + j + (dicht ? ", afgesloten" : ""));
    });
    const st = box.querySelector("[data-x-mstatus]");
    if (st) st.textContent = rasterStatus(j);
    const b = box.querySelector(".badge");
    if (b) zetBadge(b, j);
    if (strook) box.querySelector("[data-x-mtekst]").textContent = maandTekst(box);
  }
  const opties = (sel, lijst, waarde) => { sel.textContent = ""; for (const [w, l] of lijst) { const o = document.createElement("option"); o.value = String(w); o.textContent = l; if (String(w) === String(waarde)) o.selected = true; sel.append(o); } };
  // Standaard tijdvak: een kwartaal kent vier nummers, een maand twaalf; bij een jaar is er geen nummer.
  document.addEventListener("change", (e) => {
    const t = e.target;
    if (!(t instanceof HTMLElement)) return;
    if (t.matches("[data-nw-pk-soort]")) {
      const pk = t.closest("[data-nw-pk-tijdvak]");
      const num = pk && pk.querySelector("[data-nw-pk-nummer]");
      if (!num) return;
      const veld = num.closest(".nw-periodekiezer-veld");
      const lab = veld.querySelector("label");
      if (t.value === "jaar") { veld.hidden = true; return; }
      veld.hidden = false;
      const kw = t.value === "kwartaal";
      lab.textContent = kw ? "Kwartaal" : "Maand";
      opties(num, (kw ? [1, 2, 3, 4] : M.map((_, i) => i + 1)).map((n) => [n, String(n)]), kw ? 4 : 11);
      return;
    }
    const stap = t.closest("[data-x-pk-stap]");
    if (stap && t.tagName === "SELECT") { stapBij(stap, 0); return; }
    const slot = t.closest("[data-x-slot]");
    if (slot && t.tagName === "SELECT") {
      const dicht = dichtJaar(t.value);
      slot.dataset.xSlot = dicht ? "dicht" : "open";
      slot.querySelector("[data-x-slotnoot]").hidden = !dicht;
      const open = slot.querySelector("[data-x-opennoot]");
      open.hidden = dicht;
      slot.querySelector("[data-x-jaar]").textContent = t.value;
      open.querySelector("b").textContent = t.value;
      return;
    }
    const strook = t.closest("[data-x-maanden]");
    if (strook && t.type === "radio") {
      const tel = strook.closest("[data-x-tel]");
      const doel = tel.querySelector("[data-x-mtekst]");
      doel.textContent = maandTekst(tel);
      centreer(strook);
      doel.parentElement.classList.remove(P + "vers"); void doel.parentElement.offsetWidth; doel.parentElement.classList.add(P + "vers");
      return;
    }
    const mj = t.closest("[data-x-mjaar]");
    if (mj && t.tagName === "SELECT") jaarBij(mj, t.value);
  });
  function stapBij(stap, d) {
    const s = stap.querySelector("select");
    const i = s.selectedIndex - d; // de lijst loopt van nieuw naar oud: vorig jaar = index omhoog
    if (i < 0 || i >= s.options.length) return;
    const oud = s.selectedIndex;
    s.selectedIndex = i;
    s.classList.remove(P + "glij-l", P + "glij-r"); void s.offsetWidth;
    if (i !== oud || d === 0) s.classList.add(i > oud ? P + "glij-l" : P + "glij-r");
    const [vorig, volgend] = stap.querySelectorAll("[data-x-stap]");
    // Een knop die uitgeschakeld wordt terwijl hij de focus heeft, zou de focus naar body laten vallen.
    const aan = document.activeElement;
    const uit = s.selectedIndex === s.options.length - 1 ? vorig : s.selectedIndex === 0 ? volgend : null;
    if (uit && aan === uit) (uit === vorig ? volgend : vorig).focus({ preventScroll: true });
    vorig.disabled = s.selectedIndex === s.options.length - 1;
    volgend.disabled = s.selectedIndex === 0;
    const st = stap.querySelector("[data-x-stapstatus]");
    st.textContent = "Boekjaar " + s.value + ": " + statusTekst(s.value).toLowerCase();
  }
  const sluitPaneel = (knop, focus) => { const p = document.getElementById(knop.getAttribute("aria-controls")); if (p) p.hidden = true; knop.setAttribute("aria-expanded", "false"); if (focus) knop.focus({ preventScroll: true }); };
  const sluitLade = (tel, focus) => { const k = tel.querySelector("[data-x-lade-open]"); tel.querySelector("[data-x-lade]").hidden = true; tel.querySelector("[data-x-scherm]").hidden = true; k.setAttribute("aria-expanded", "false"); if (focus) k.focus({ preventScroll: true }); };
  document.addEventListener("click", (e) => {
    const t = e.target instanceof Element ? e.target : null;
    if (!t) return;
    const sk = t.closest("[data-x-stap]");
    if (sk) { stapBij(sk.closest("[data-x-pk-stap]"), Number(sk.dataset.xStap)); return; }
    const pk = t.closest("[data-x-paneelknop]");
    if (pk) {
      const p = document.getElementById(pk.getAttribute("aria-controls"));
      const open = pk.getAttribute("aria-expanded") !== "true";
      pk.setAttribute("aria-expanded", String(open)); p.hidden = !open;
      if (open) { const k = p.querySelector('[aria-pressed="true"]') || p.querySelector("button"); k.focus({ preventScroll: true }); }
      return;
    }
    const pj = t.closest("[data-x-pjaar]");
    if (pj) {
      const p = pj.closest("[data-x-paneel]");
      const lab = p.querySelector("[data-x-pjaartekst]");
      const j = Number(lab.textContent) + Number(pj.dataset.xPjaar);
      if (j < 2023 || j > 2026) return;
      lab.textContent = String(j);
      p.querySelectorAll("[data-x-pjaar]").forEach((b) => { b.disabled = (Number(b.dataset.xPjaar) < 0 && j <= 2023) || (Number(b.dataset.xPjaar) > 0 && j >= 2026); });
      return;
    }
    const pm = t.closest("[data-x-pmaand]");
    if (pm) {
      const p = pm.closest("[data-x-paneel]");
      p.querySelectorAll("[data-x-pmaand]").forEach((b) => b.setAttribute("aria-pressed", String(b === pm)));
      const knop = p.parentElement.querySelector("[data-x-paneelknop]");
      knop.querySelector("[data-x-ktekst]").textContent = M[Number(pm.dataset.xPmaand) - 1] + " " + p.querySelector("[data-x-pjaartekst]").textContent;
      const pj = Number(p.querySelector("[data-x-pjaartekst]").textContent);
      const bd = p.parentElement.parentElement.querySelector("[data-x-pbadge]");
      bd.textContent = statusTekst(pj);
      bd.className = "badge " + (pj === 2026 ? "badge-info" : "badge-neutraal");
      sluitPaneel(knop, true);
      return;
    }
    const lo = t.closest("[data-x-lade-open]");
    if (lo) {
      const tel = lo.closest("[data-x-tel]");
      tel.querySelector("[data-x-scherm]").hidden = false;
      const l = tel.querySelector("[data-x-lade]"); l.hidden = false; lo.setAttribute("aria-expanded", "true");
      (l.querySelector("input:checked") || l.querySelector("input")).focus({ preventScroll: true });
      return;
    }
    const ls = t.closest("[data-x-lade-sluit]");
    if (ls) {
      const tel = ls.closest("[data-x-tel]");
      if (ls.dataset.xLadeSluit === "toepassen") {
        const r = tel.querySelector("[data-x-lade] input:checked");
        if (r) { tel.querySelector("[data-x-ladejaar]").textContent = r.value; tel.querySelectorAll("[data-x-jaartekst]").forEach((n) => { n.textContent = r.value; }); }
      }
      sluitLade(tel, true);
    }
  });
  document.addEventListener("keydown", (e) => {
    if (!(e.target instanceof Element)) return;
    if (e.key === "Tab") {
      // Focusval: de lade is modaal binnen het telefoonkader; Tab en Shift+Tab blijven in de lade.
      const l = e.target.closest("[data-x-lade]");
      if (!l) return;
      const f = [...l.querySelectorAll("button:not([disabled]), input:checked")];
      if (!f.length) return;
      const eerste = f[0], laatste = f[f.length - 1];
      const hier = e.target.closest("button, input");
      if (e.shiftKey && hier === eerste) { e.preventDefault(); laatste.focus({ preventScroll: true }); }
      else if (!e.shiftKey && hier === laatste) { e.preventDefault(); eerste.focus({ preventScroll: true }); }
      return;
    }
    if (e.key !== "Escape") return;
    const p = e.target.closest("[data-x-paneel]");
    if (p) { sluitPaneel(p.parentElement.querySelector("[data-x-paneelknop]"), true); return; }
    const l = e.target.closest("[data-x-lade]");
    if (l) sluitLade(l.closest("[data-x-tel]"), true);
  });
  // De maandstrook opent met de gekozen maand in beeld; alleen binnen de strook scrollen, nooit de pagina.
  function centreer(s) {
    const c = s.querySelector("input:checked");
    if (!c) return;
    const a = s.getBoundingClientRect(), b = c.parentElement.getBoundingClientRect();
    const doel = s.scrollLeft + (b.left - a.left) - (a.width - b.width) / 2;
    s.scrollTo({ left: doel, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }
  // Eerst alle maten lezen, daarna alle scrollposities schrijven (geen afwisselende layout per strook).
  const strookInBeeld = () => {
    const maten = [...document.querySelectorAll("[data-x-maanden]")].map((s) => { const c = s.querySelector("input:checked"); if (!c) return null; const a = s.getBoundingClientRect(), b = c.parentElement.getBoundingClientRect(); return [s, (b.left - a.left) - (a.width - b.width) / 2]; }).filter(Boolean);
    for (const [s, d] of maten) s.scrollLeft += d;
  };
  if (document.readyState === "complete") strookInBeeld(); else window.addEventListener("load", strookInBeeld);
})();`;

// ---- Toestanden ----
const kop = (titel, tekst, inh) => `<div class="${N}kop ${N}vol"><div><h3>${titel}</h3><p>${tekst}</p></div>${inh}</div>`;

export const sectie = {
  titel: "Periodekiezer",
  doel: "Kiest een periode van de administratie: het boekjaar, een maand binnen het jaar of het btw-tijdvak (maand, kwartaal of jaar), uit de jaren die de administratie kent. Voor vrije datums van en tot is er het *datumbereik*; de periodeschakelaar in de statusbalk is een verkenning, geen vervanging. Nog geen component in packages/ui; nu per scherm los gebouwd: 29 bestanden (bovengrens, telling met het patroon van de inventaris) met een keuzelijst voor jaar, maand of tijdvak, elk met een eigen jarenlijst; 16 daarvan zetten de waarde om met `Number(e.target.value)`, andere bewaren het jaar als tekst. Voorbeelden: `JaarKiezer` in apps/mobiel/src/MeerSchermen.tsx, `JaarKeuze` in apps/web/src/paginas/VrijwilligersPagina.tsx, `Jaarkeuze` in apps/web/src/paginas/GiftenPagina.tsx en de tijdvakkeuze in apps/web/src/paginas/cloud/CloudBtwAangifte.tsx (jaar als tekst).",
  props: [
    ["soort", "'jaar' | 'maand' | 'tijdvak'", "Wat er gekozen wordt: alleen het boekjaar, jaar met maand, of het btw-tijdvak met soort, jaar en nummer."],
    ["waarde", "{ jaar: number; maand?: number; tijdvak?: { soort: 'maand' | 'kwartaal' | 'jaar'; nummer?: number } }", "De gekozen periode (beheerd). Bij een tijdvak *per jaar* is er geen nummer."],
    ["jaren", "{ jaar: number; status: 'lopend' | 'open' | 'afgesloten' }[]", "Standaard de boekjaren uit de administratie; een scherm geeft hem alleen mee als het andere jaren nodig heeft (bijvoorbeeld een jaar zonder bekende bedragen)."],
    ["label", "string", "Zichtbaar label, standaard *Boekjaar*; bij meerdere velden de legenda van de groep (*Periode*, *Tijdvak*)."],
    ["onWijzig", "(waarde) => void", "Krijgt een getypte waarde; geen `Number(e.target.value)` meer per scherm."],
    ["toonStatus", "boolean", "Standaard aan: toont onder de keuze of het jaar lopend, open of afgesloten is, met tekst en slotpictogram (niet alleen kleur)."],
    ["onthoud", "boolean", "Voorstel: de laatste keuze per administratie onthouden, zodat elk scherm met dezelfde periode opent."],
    ["Toetsenbord", "Tab, pijltoetsen", "Native `<select>`: pijltoetsen kiezen, op een telefoon opent de keuzelijst van het systeem."],
  ],
  staten: [
    staat("Lopend boekjaar gekozen", pk("jaar", { jaar: 2026 }), "Het lopende boekjaar is de standaard. Het label staat boven de keuzelijst; de status eronder zegt in tekst welk jaar dit is."),
    staat("Ander jaar gekozen", pk("jaar", { jaar: 2025 }), "Een ouder, nog open jaar. De jaren lopen van nieuw naar oud, zoals in `JaarKeuze` en `JaarKiezer`."),
    staat("Jaar en maand", pk("maand", { jaar: 2026, maand: 11, uitleg: "Journaal van november 2026.", cls: N + "vol" }), "Twee velden in één groep met de legenda *Periode*. Deze toestand krijgt de volle rasterbreedte: vanaf ongeveer 380 px beschikbare breedte staan jaar en maand naast elkaar met een vaste breedte, op een smalle kaart (zie *Telefoon*) staat de maand onder het jaar."),
    staat("Btw-tijdvak per kwartaal", pk("tijdvak", { jaar: 2026, tijdvak: "kwartaal", nummer: 4, legenda: "Tijdvak", status: false }) + `<p class="hint ${N}noot">Welk tijdvak geldt, bepaalt de administratie. Kies <em>Per maand</em> of <em>Per jaar</em>: het derde veld past zich aan.</p>`, "Volgt de tijdvakkeuze van de cloud-btw-aangifte: soort, jaar en nummer; bij *per jaar* verdwijnt het nummer."),
    staat("Afgesloten boekjaar", pk("jaar", { jaar: 2024 }), "Het jaar is gekozen maar dicht: slot en tekst, en in de keuzelijst zelf *(afgesloten)*. Boekingen zijn onwijzigbaar (I4)."),
    staat("In een paginakop (rechts)", kop("Giften", "Register en jaaroverzicht per gever.", pk("jaar", { jaar: 2026, status: false })), "In een paginakop staat de kiezer rechts naast de titel, met vaste breedte; op een telefoon schuift hij onder de titel."),
    staat("Telefoon (320 px)", `<div class="${N}smal">${pk("maand", { jaar: 2026, maand: 11, uitleg: "Journaal van november 2026." })}</div>`, "Label boven, keuzelijst over de volle breedte, maand onder jaar; elke keuzelijst is minstens 44 px hoog."),
  ],
  verbeterpunten: [
    "Eén bron voor de jaren: nu bouwt elk scherm een eigen lijst (acht jaar terug, het jaar ervoor en erna, of alleen de bekende jaren), zodat dezelfde administratie per scherm andere jaren toont.",
    "Een getypte waarde en een onthouden keuze per administratie: geen `Number(e.target.value)` per scherm en niet bij elk scherm opnieuw het jaar kiezen.",
    "De status van het jaar (lopend, open, afgesloten) hoort bij de keuze zelf, in tekst en niet alleen in kleur, zodat niemand ongemerkt in een afgesloten periode werkt.",
  ],
};

// ---- Varianten ----
const v = (h) => `<div class="${X}vol">${h}</div>`;

const stapper = () => {
  const g = uid(X);
  return `<div class="${N}pk" data-x-pk-stap><div class="${N}veld"><label class="label" for="${g}">Boekjaar</label><div class="${X}stap-rij" role="group" aria-label="Boekjaar kiezen"><button type="button" class="${X}btn" data-x-stap="-1" aria-label="Vorig boekjaar">${ic("links")}</button><select class="input" id="${g}">${JAREN.map(([j]) => opt(j, String(j), 2026)).join("")}</select><button type="button" class="${X}btn" data-x-stap="1" aria-label="Volgend boekjaar" disabled>${ic("rechts")}</button></div></div><p class="${N}status" role="status" data-x-stapstatus>Boekjaar 2026: lopend boekjaar</p></div>`;
};

const strook = () => {
  const g = uid(X);
  const labels = JAREN.map(([j], i) => `<label><input type="radio" name="${g}" value="${j}"${j === 2026 ? " checked" : ""}${DICHT(j) ? ` data-x-dicht aria-describedby="${g}-d"` : j === 2026 ? ` data-x-lopend aria-describedby="${g}-l"` : ` aria-describedby="${g}-o"`}>${DICHT(j) ? ic("slot") : ""}${j}</label>`).reverse().join("");
  return `<fieldset class="${N}pk ${X}strook"><legend>Boekjaar</legend><div class="${X}seg"><span class="${X}dim" aria-hidden="true"></span>${labels}</div><p class="${X}uitleg"><span class="${X}u-lopend" id="${g}-l"><span class="badge badge-info">Lopend boekjaar</span>U kunt in dit jaar boeken.</span><span class="${X}u-open" id="${g}-o"><span class="badge badge-neutraal">Open</span>Nog niet afgesloten; u kunt in dit jaar boeken.</span><span class="${X}u-dicht" id="${g}-d"><span class="badge badge-neutraal">${ic("slot")}Afgesloten</span>Alleen lezen; correcties via een wijzigingsboeking.</span></p></fieldset>`;
};

const raster = () => {
  const g = uid(X);
  const items = MAANDEN.map((m, i) => `<label class="${MAAND_DICHT(i + 1) ? X + "dicht" : ""}"><input type="radio" name="${g}" value="${i + 1}"${i === 10 ? " checked" : ""} aria-label="${m} 2026${MAAND_DICHT(i + 1) ? ", afgesloten" : ""}">${ic("slot")}<span aria-hidden="true">${KORT[i]}</span></label>`).join("");
  return `<div class="${N}pk" data-x-mjaar>${sel(`${g}-j`, "Jaar", jaarOpties(2026))}<fieldset class="${X}raster"><legend>Maand</legend><div class="${X}raster-grid">${items}</div></fieldset><p class="${N}status" aria-live="polite">${badge(2026)}<span data-x-mstatus>${RASTER_STATUS(2026)}</span></p></div>`;
};

const spoor = () => {
  const g = uid(X);
  const kw = [["jan", "mrt"], ["apr", "jun"], ["jul", "sep"], ["okt", "dec"]].map(([a, b], i) => `<label><input type="radio" name="${g}" value="${i + 1}"${i === 3 ? " checked" : ""} aria-label="Kwartaal ${i + 1}, ${a} t/m ${b}"><b aria-hidden="true">K${i + 1}</b><small aria-hidden="true">${a}–${b}</small></label>`).join("");
  return `<div class="${N}pk"><div class="${N}velden">${sel(`${g}-s`, "Soort aangifte", opt("kwartaal", "Per kwartaal", "kwartaal"), { cls: N + "breed" })}${sel(`${g}-j`, "Jaar", ["2025", "2026", "2027"].map((j) => opt(j, j, "2026")).join(""))}</div><fieldset class="${X}spoor"><legend>Kwartaal</legend><div class="${X}kw"><span class="${X}vul" aria-hidden="true"></span>${kw}</div></fieldset></div>`;
};

const paneel = () => {
  const g = uid(X);
  const m = MAANDEN.map((n, i) => `<button type="button" data-x-pmaand="${i + 1}" aria-pressed="${i === 10}" aria-label="${n}">${KORT[i]}</button>`).join("");
  return `<div class="${N}pk"><span class="label" id="${g}-l">Periode</span><div><button type="button" class="${X}knop" data-x-paneelknop aria-expanded="false" aria-controls="${g}-p" aria-describedby="${g}-l">${ic("kal")}<span data-x-ktekst>november 2026</span>${ic("neer", X + "pijl")}</button><div class="${X}paneel" id="${g}-p" role="group" aria-label="Maand en jaar kiezen" data-x-paneel hidden><div class="${X}pan-kop"><button type="button" class="${X}btn" data-x-pjaar="-1" aria-label="Vorig jaar">${ic("links")}</button><strong aria-live="polite" data-x-pjaartekst>2026</strong><button type="button" class="${X}btn" data-x-pjaar="1" aria-label="Volgend jaar" disabled>${ic("rechts")}</button></div><div class="${X}mgrid">${m}</div></div></div><p class="${N}status"><span class="badge badge-info" data-x-pbadge>Lopend boekjaar</span><span>Kies de maand in het paneel; Escape sluit.</span></p></div>`;
};

const telLade = () => {
  const g = uid(X);
  const rij = JAREN.map(([j, s]) => `<label><input type="radio" name="${g}" value="${j}"${j === 2026 ? " checked" : ""}><span>${j}${s ? ` <small>${s}</small>` : ""}</span></label>`).join("");
  return `<div class="${X}tel" data-x-tel><div class="${X}tel-kop"><h4>Journaal</h4><button type="button" class="${X}chipknop" data-x-lade-open aria-haspopup="dialog" aria-expanded="false" aria-controls="${g}-l">${ic("kal")}<span><span class="${X}sr">Boekjaar </span><span data-x-ladejaar>2026</span></span>${ic("neer")}</button></div><div class="${X}tel-inh"><div class="${X}rij"><span>Debet <span data-x-jaartekst>2026</span></span><span>€&nbsp;48.210,00</span></div><div class="${X}rij"><span>Credit <span data-x-jaartekst>2026</span></span><span>€&nbsp;48.210,00</span></div><div class="${X}rij"><span>Posten</span><span>312</span></div></div><div class="${X}scherm" data-x-scherm data-x-lade-sluit="scherm" hidden></div><div class="${X}lade" id="${g}-l" role="dialog" aria-modal="true" aria-labelledby="${g}-k" data-x-lade hidden><span class="${X}greep" aria-hidden="true"></span><div class="${X}lade-kop"><h5 id="${g}-k">Boekjaar kiezen</h5><button type="button" data-x-lade-sluit="kruis" aria-label="Sluiten">${ic("kruis")}</button></div><fieldset class="${X}lade-lijst"><legend class="${X}sr">Boekjaar</legend>${rij}</fieldset><button type="button" class="btn btn-primary" data-x-lade-sluit="toepassen">Toepassen</button></div></div>`;
};

const telStrook = () => {
  const g = uid(X);
  const chips = MAANDEN.map((m, i) => `<label${MAAND_DICHT(i + 1) ? ` class="${X}dicht"` : ""}><input type="radio" name="${g}" value="${i + 1}"${i === 10 ? " checked" : ""}${MAAND_DICHT(i + 1) ? ` aria-describedby="${g}-d"` : ""}>${ic("slot")}${m}</label>`).join("");
  return `<div class="${X}tel" data-x-tel data-x-mjaar data-x-dref="${g}-d"><div class="${X}tel-kop"><h4>Journaal</h4><span data-x-kbadge>${badge(2026)}</span></div><div class="${X}jaarrij">${sel(`${g}-j`, "Boekjaar", jaarOpties(2026))}</div><fieldset class="${X}chips"><legend class="${X}sr">Maand</legend><div class="${X}veeg" data-x-maanden>${chips}</div></fieldset><span class="${X}sr" id="${g}-d">afgesloten</span><div class="${X}tel-inh"><div class="${X}rij"><span aria-live="polite" data-x-mtekst>november 2026</span><span>42 posten</span></div><div class="${X}rij"><span>Debet</span><span>€&nbsp;6.318,40</span></div></div></div>`;
};

const slot = () => {
  const g = uid(X);
  return `<div class="${N}pk" data-x-slot="dicht"><div class="${X}slotrij">${sel(`${g}-j`, "Boekjaar", jaarOpties(2024))}<span class="${X}slot" aria-hidden="true">${ic("slot")}</span></div><p class="${X}slotnoot" role="status" data-x-slotnoot><strong>Boekjaar <span data-x-jaar>2024</span> is afgesloten.</strong> U kunt lezen en exporteren; een correctie loopt via een wijzigingsboeking in een open periode.</p><p class="${X}opennoot" role="status" data-x-opennoot hidden>Boekjaar <b>2024</b> is open voor boekingen.</p></div>`;
};

export const varianten = [
  variant("Stapper met glijdend jaartal", v(stapper()), "Pijlknoppen naast de keuzelijst stappen een jaar terug of vooruit; het jaartal glijdt in de richting van de stap. De keuzelijst blijft bruikbaar en de grenzen schakelen de knop uit."),
  variant("Jaarstrook", v(strook()), "Vier jaren als gesegmenteerde strook (echte radiogroep): een witte pil schuift onder het gekozen jaar. Afgesloten jaren dragen een slot, en de regel eronder zegt in tekst wat dat betekent."),
  variant("Maandraster", v(raster()), "Jaar in een keuzelijst, maanden als raster van radio's dat van zes naar drie kolommen omloopt. De gekozen maand krijgt een zachte vulling die van binnenuit opbloeit; afgesloten maanden tonen een slot."),
  variant("Kwartaalspoor", v(spoor()), "Btw-tijdvak per kwartaal: een spoor boven de vier kwartalen vult tot het gekozen kwartaal, zodat zichtbaar is hoe ver in het jaar het tijdvak ligt. Welk tijdvak geldt, bepaalt de administratie."),
  variant("Uitklappaneel", v(paneel()), "Eén knop met de periode in tekst; het paneel rijst zacht op met jaarstapper en maandraster. Kiezen sluit het paneel en zet de focus terug op de knop; Escape sluit ook."),
  variant("Telefoon: onderlade", v(telLade()), "Op de telefoon staat het jaar als chip in de kop. Tikken schuift een lade omhoog met de jaren en hun status; *Toepassen* zet het jaar in de kop en de regels. Sluiten met het kruis, het scherm erachter of Escape."),
  variant("Telefoon: maandstrook", v(telStrook()), "Een veegstrook met de maanden in volle tekst (scroll-snap, zacht vervagende randen) die alleen binnen de strook scrolt; de gekozen maand staat bij openen in beeld en de regel eronder wisselt mee."),
  variant("Slot bij afgesloten jaar", v(slot()), "Kies een afgesloten jaar en de beugel van het slot klikt dicht, met een rustige melding dat boekingen onwijzigbaar zijn (I4). Bij een open jaar springt de beugel open en verdwijnt de melding."),
];
