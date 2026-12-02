// Bestaand component Themakiezer (ThemaKaart in apps/web). Ontwerpverkenning, geen wijziging in packages/ui (CLAUDE.md §2.1).
// Echte <fieldset>, <legend> en <input type="radio"> met label: pijltoetsen, Tab en schermlezer werken native.
import { variant, staat } from "../runtime.mjs";

const N = "nw-themakiezer-";
const X = "im-x-themakiezer-";
let teller = 0;

// Teksten letterlijk uit apps/web/src/i18n/nl-over.ts; kleuren uit de tokenblokken van packages/ui/src/tokens.css
// (pagina, kaart, hoofdkleur, tweede kleur, tekst). Het verloop staat in apps/web/src/paginas/themaVoorbeeld.ts.
const verloop = (hoek, stops) => `linear-gradient(${hoek}deg, ${stops})`;
const TH = [
  ["systeem", "Volg het systeem", "Licht of donker, net als de instelling van Windows.", "#f8f9ff", "#ffffff", "#00288e", "#0051d5", "#0b1c30", null],
  ["licht", "Licht", "Lichte vlakken en donkere tekst.", "#f8f9ff", "#ffffff", "#00288e", "#0051d5", "#0b1c30", null],
  ["donker", "Donker", "Donkere vlakken en lichte tekst.", "#101418", "#0b0e11", "#aac7ff", "#8fb3ff", "#e6eaf0", null],
  ["hoog-contrast", "Hoog contrast", "Zwarte vlakken, witte tekst en felle randen.", "#000000", "#000000", "#ffff00", "#00ffff", "#ffffff", null],
  ["kleurenblind", "Kleurenblindvriendelijk", "Statuskleuren blauw, oranjebruin, magenta en bijna zwart, ook bij kleurenblindheid te onderscheiden.", "#f7f8fa", "#ffffff", "#1f3a8a", "#1d4ed8", "#111827", null],
  ["marine", "Marine en amber", "Donkere marineblauwe vlakken met amberkleurige accenten.", "#0a1428", "#111d38", "#f2b544", "#e6c27a", "#eef2fa", null],
  ["levendig", "Levendig", "Violet en zeegroen, met kleurverlopen en korte animaties bij knoppen en kaarten.", "#f7f6fe", "#ffffff", "#4b2bb3", "#0f6e78", "#1b1435", verloop(90, "#4b2bb3 0%, #0f6e78 50%, #4b2bb3 100%")],
  ["verloop-licht", "Verloop Licht", "Koele lichte vlakken met zachte kleurverlopen in koningsblauw en zeegroen.", "#f6f7ff", "#ffffff", "#00288e", "#0051d5", "#0b1230", verloop(100, "#00288e 0%, #0051d5 52%, #0b6b6e 100%")],
  ["nocturne-ledger", "Nocturne Ledger", "Diep marineblauwe lagen met een zachte gloed, kleurverlopen en lichtblauwe en lavendelkleurige accenten.", "#0b1020", "#121a30", "#aac7ff", "#8fd6e8", "#e6ebff", verloop(100, "#aac7ff 0%, #8fd6e8 52%, #d6c2ff 100%")],
  ["warm-oranje", "Warm Oranje", "Warme crèmewitte vlakken, witte kaarten en oranje accenten.", "#f8f6f3", "#ffffff", "#c2410c", "#b45309", "#1f1a16", null],
  ["zacht-glas", "Zacht glas", "Zandkleurige achtergrond met matglazen vlakken en een zachte gloed in het huisblauw.", "#e8e0d2", "#fbf9f4", "#1e40af", "#0051d5", "#1c1b19", null],
  ["loop", "Loop", "Neutraal grijs, wit en indigo: rustige grijze achtergrond, witte kaarten met ruime afrondingen en indigo accenten.", "#dcdad6", "#ffffff", "#5338f0", "#7a5cff", "#0b0b0d", null],
  ["eigen", "Eigen thema", "Uw eigen kleuren, in te stellen onder Eigen thema hieronder.", "#f3f6ee", "#ffffff", "#0f766e", "#b45309", "#1c1917", null],
].map(([w, l, u, v1, v2, p, s, tekst, vl]) => ({ w, l, u, v1, v2, p, s, tekst, vl }));

const ZES = ["systeem", "licht", "donker", "hoog-contrast", "marine", "eigen"];

// Zwart of wit als tekst op een vlak (alleen voor de miniatuur in het voorbeeld).
const opKleur = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2] > 0.4 ? "#0b1c30" : "#ffffff";
};
const vars = (t) =>
  `--v1:${t.v1};--v2:${t.v2};--v3:${t.p};--v4:${t.s};--v5:${t.tekst};--v6:${opKleur(t.p)};--v7:${t.vl || t.p}`;

// Eén keuze. Het kleurvoorbeeld is aria-hidden: de naam en de uitleg dragen de keuze.
const opt = (t, groep, i, o = {}) => {
  const { gekozen = null, focus = false, geenSw = false, pal = false } = o;
  const id = `${groep}-${i}`;
  const palet = pal
    ? `<span class="${X}pal" aria-hidden="true"><span class="${X}palin">${[t.v1, t.v2, t.p, t.s, t.tekst].map((k) => `<i style="background:${k}"></i>`).join("")}</span></span>`
    : "";
  const sw = geenSw ? "" : `<span class="${N}sw" aria-hidden="true"><i></i><i></i><i class="${N}acc"></i></span>`;
  return `<label class="${N}o${focus ? ` ${N}focus` : ""}" for="${id}" style="${vars(t)}"><input type="radio" id="${id}" name="${groep}" value="${t.w}"${gekozen === t.w ? " checked" : ""} aria-labelledby="${id}-l" aria-describedby="${id}-u"><span class="${N}stip" aria-hidden="true"><span class="${N}punt"></span></span><span class="${N}t"><span class="${N}l" id="${id}-l">${t.l}</span><span class="${N}u" id="${id}-u">${t.u}</span>${palet}</span>${sw}</label>`;
};

const HERSTEL_UITLEG = "Zet het thema, de eigen kleuren, de tabelkleuren en de lettertypen terug naar de standaard van deze computer.";
const onder = (stand) => {
  if (!stand) return "";
  const knop = `<button type="button" class="btn btn-secondary"${stand === "uit" ? " disabled" : ""}>Herstel standaardweergave</button>`;
  if (stand === "vraag") {
    return `<div class="${N}onder"><p class="${N}hu">${HERSTEL_UITLEG}</p><div class="${N}vraag" role="alert"><p>Uw eigen thema en eigen kleuren worden verwijderd en het thema volgt weer het systeem. Weet u het zeker?</p><div class="${N}acties"><button type="button" class="btn btn-secondary">Ja, herstellen</button><button type="button" class="btn ${N}tekstknop">Annuleren</button></div></div></div>`;
  }
  return `<div class="${N}onder"><p class="${N}hu">${HERSTEL_UITLEG}</p>${knop}</div>`;
};

// De hele kaart of één variant. ids: lijst van waarden (standaard alle elf).
const kz = (o = {}) => {
  const { gekozen = "systeem", ids = TH.map((t) => t.w), cls = "", focus = null, stand = "", intro = false, geenSw = null, pal = false, voor = "", na = "", smal = false, kop = false } = o;
  const groep = `${N}g${++teller}`;
  const lijst = ids
    .map((w, i) => opt(TH.find((t) => t.w === w), groep, i + 1, { gekozen, focus: focus === w, geenSw: geenSw === w, pal }))
    .join("");
  const titel = kop ? `<h3 class="${N}kop">Weergavethema</h3>` : "";
  const tekst = intro
    ? `<p class="${N}intro">Kies hoe het programma op dit scherm wordt getoond. De keuze geldt voor deze computer en wordt bewaard.</p>`
    : "";
  const eigenWeg = gekozen === "eigen" && geenSw === "eigen"
    ? `<p class="${N}melding" role="status">Er is geen bruikbaar eigen thema opgeslagen; tot dan geldt het lichte thema. Stel het in onder Eigen thema hieronder.</p>`
    : "";
  return `<div class="${N}w ${smal ? N + "smal " : ""}${cls}">${titel}${tekst}${voor}<fieldset class="${N}groep"><legend>Thema</legend><div class="${N}lijst">${lijst}</div></fieldset>${eigenWeg}${na}${onder(stand)}</div>`;
};

const miniVan = (w) => TH.find((t) => t.w === w);
const mini = (w) => {
  const t = miniVan(w);
  return `<div class="${X}mini" aria-hidden="true" style="${vars(t)}"><div class="${X}mbalk"><b>Boekhouding</b><span class="${X}mstip"></span></div><div class="${X}mkaart"><small>Openstaand</small><strong>€ 1.234,56</strong><span class="${X}mknop">Factuur openen</span></div></div>`;
};

export const css = `
/* ---- Toestanden (het originele ontwerp) ---- */
.${N}w { width: 100%; min-width: 0; container-type: inline-size; }
.${N}smal { max-width: 320px; margin: 0 auto; }
.${N}kop { margin: 0 0 8px; font-size: 1.05rem; font-weight: 600; color: var(--on-surface); }
.${N}intro { margin: 0 0 12px; color: var(--on-surface-variant); font-size: .92rem; }
.${N}groep { min-width: 0; margin: 0; padding: 0; border: 0; }
.${N}groep legend { padding: 0; margin-bottom: 8px; font-size: 1rem; font-weight: 600; color: var(--on-surface); }
.${N}lijst { position: relative; display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px; }
@container (min-width: 520px) { .${N}lijst { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.${N}o { position: relative; display: flex; flex-wrap: wrap; align-items: flex-start; gap: 8px 12px; min-width: 0; min-height: 44px; padding: 12px; border: 1px solid var(--outline); border-radius: 8px; background: var(--surface-lowest); color: var(--on-surface); cursor: pointer; }
.${N}o input { position: absolute; left: 12px; top: 12px; width: 20px; height: 20px; margin: 0; opacity: 0; cursor: inherit; }
.${N}stip { flex: none; display: grid; place-items: center; width: 20px; height: 20px; margin-top: 2px; border: 2px solid var(--outline); border-radius: 50%; background: var(--surface-lowest); }
.${N}punt { width: 10px; height: 10px; border-radius: 50%; background: var(--primary); transform: scale(0); }
.${N}t { flex: 1 1 11rem; min-width: 0; }
.${N}l { display: block; font-size: 1rem; line-height: 1.35; color: var(--on-surface); overflow-wrap: normal; }
.${N}u { display: block; margin-top: 2px; font-size: .82rem; line-height: 1.4; color: var(--on-surface-variant); }
.${N}sw { flex: none; display: flex; margin-left: auto; height: 24px; border: 1px solid var(--outline); border-radius: 4px; overflow: hidden; }
.${N}sw i { display: block; width: 12px; height: 24px; }
.${N}sw i:nth-child(1) { background: var(--v1); }
.${N}sw i:nth-child(2) { background: var(--v2); }
.${N}acc { width: 24px !important; background: var(--v7); }
.${N}o:hover { background: var(--surface-low); }
.${N}o:has(input:checked) { border-color: var(--primary); background: var(--surface-low); box-shadow: 0 0 0 2px var(--primary); }
.${N}o:has(input:checked) .${N}stip { border-color: var(--primary); }
.${N}o:has(input:checked) .${N}punt { transform: scale(1); }
.${N}o:has(input:focus-visible), .${N}focus { outline: 3px solid var(--secondary); outline-offset: 3px; }
.${N}melding { margin: 12px 0 0; font-size: .85rem; color: var(--on-surface-variant); }
.${N}onder { margin-top: 16px; padding-top: 16px; border-top: 1px solid var(--outline-variant); }
.${N}hu { margin: 0 0 12px; font-size: .85rem; color: var(--on-surface-variant); }
.${N}vraag { padding: 12px; border: 1px solid var(--outline); border-radius: 8px; background: var(--surface-low); }
.${N}vraag p { margin: 0; font-size: .92rem; }
.${N}acties { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 12px; }
.${N}tekstknop { background: transparent; color: var(--primary); }
.states > .state:has(.${N}w:not(.${N}smal)), .im-grid > .im-state:has(.${X}breed) { grid-column: 1 / -1; }

/* ---- Varianten ---- */
.${X}stip .${N}o { transition: background-color .18s, border-color .18s, box-shadow .18s; }
.${X}stip .${N}stip { transition: border-color .15s; }
.${X}stip .${N}punt { transition: transform .16s cubic-bezier(.2,.8,.2,1); }

/* 2 optillen */
.${X}til .${N}o { transition: transform .2s cubic-bezier(.2,.8,.2,1), border-color .2s, background-color .2s; }
.${X}til .${N}o::after { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: 0 1px 2px rgba(15,42,92,.10), 0 8px 18px rgba(15,42,92,.14); opacity: 0; transition: opacity .2s; pointer-events: none; }
.${X}til .${N}o:hover::after { opacity: .5; }
.${X}til .${N}o:has(input:checked) { box-shadow: none; transform: translateY(-2px); }
.${X}til .${N}o:has(input:checked)::after { opacity: 1; }
.${X}til .${N}o:active { transform: translateY(0); transition-duration: .1s; }

/* 3 live miniatuur */
.${X}livew { container-type: inline-size; width: 100%; min-width: 0; }
.${X}live { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; align-items: start; }
@container (min-width: 520px) { .${X}live { grid-template-columns: minmax(0, 11rem) minmax(0, 1fr); } }
.${X}live .${N}w { container-type: normal; }
.${X}live .${N}lijst { grid-template-columns: minmax(0, 1fr); }
@media (min-width: 900px) { .${X}live .${N}lijst { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.${X}mini { display: grid; gap: 8px; padding: 10px; border: 1px solid var(--outline); border-radius: 10px; background: var(--v1); color: var(--v5); transition: background-color .25s, color .25s, border-color .25s; }
.${X}mbalk { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 6px 8px; border-radius: 6px; background: var(--v2); font-size: .8rem; }
.${X}mstip { width: 18px; height: 18px; border-radius: 50%; background: var(--v7); transition: background .25s; }
.${X}mkaart { display: grid; gap: 4px; padding: 10px; border-radius: 8px; background: var(--v2); transition: background-color .25s; }
.${X}mkaart small { font-size: .74rem; opacity: .8; }
.${X}mkaart strong { font-size: 1.05rem; font-variant-numeric: tabular-nums; white-space: nowrap; }
.${X}mknop { justify-self: start; margin-top: 4px; padding: 6px 10px; border-radius: 6px; background: var(--v7); color: var(--v6); font-size: .78rem; font-weight: 600; transition: background .25s, color .25s; }

/* 4 glijdende markering */
.${X}glij .${N}lijst { isolation: isolate; }
.${X}glij .${N}o { position: relative; z-index: 1; }
.${X}mark { position: absolute; z-index: 0; left: 0; top: 0; width: 0; height: 0; border-radius: 8px; background: var(--surface-low); border: 2px solid var(--primary); box-sizing: border-box; pointer-events: none; opacity: 0; }
.${X}js .${X}mark { opacity: 1; }
.${X}js.${X}beweeg .${X}mark { transition: transform .3s cubic-bezier(.2,.8,.2,1); }
.${X}js .${N}o { background: transparent; box-shadow: none !important; }
.${X}js .${N}o:has(input:checked) { border-color: transparent; background: transparent; }
.${X}js .${N}o:hover:not(:has(input:checked)) { background: var(--surface-low); }

/* 5 palet klapt open */
.${X}pal { display: none; }
.${X}palin { display: flex; gap: 4px; }
.${X}palin i { flex: 1 1 0; min-width: 0; max-width: 44px; height: 22px; margin-top: 8px; border: 1px solid var(--outline); border-radius: 4px; }
.${X}uit .${N}o:has(input:checked) .${X}pal { display: block; animation: ${X}pal .22s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}pal { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
.${X}uit .${N}sw { display: none; }

/* 6 kaart in eigen kleuren */
.${X}eigen .${N}o { border-color: color-mix(in srgb, var(--v5) 28%, var(--v1)); background: var(--v1); color: var(--v5); transition: transform .12s ease-out, border-color .12s; }
.${X}eigen .${N}l { color: var(--v5); }
.${X}eigen .${N}u { color: color-mix(in srgb, var(--v5) 78%, var(--v1)); }
.${X}eigen .${N}stip { border-color: var(--v5); background: var(--v2); }
.${X}eigen .${N}punt { background: var(--v3); }
.${X}eigen .${N}sw { border-color: color-mix(in srgb, var(--v5) 40%, var(--v1)); }
.${X}eigen .${N}o:hover { background: var(--v1); border-color: var(--v3); transform: translateY(-1px); }
.${X}eigen .${N}o:active { transform: translateY(0); transition-duration: .08s; }
.${X}eigen .${N}o:has(input:checked) { background: var(--v1); border-color: var(--v3); box-shadow: 0 0 0 2px var(--v3); }
.${X}eigen .${N}o:has(input:checked) .${N}stip { border-color: var(--v3); }

/* 7 bevestiging met vinkje */
.${X}bev-s { display: flex; align-items: center; gap: 8px; min-height: 44px; margin-top: 12px; font-size: .88rem; color: var(--on-surface-variant); transition: color .2s; }
.${X}bev-s svg { flex: none; width: 20px; height: 20px; display: none; }
.${X}bev-s path { fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 22; stroke-dashoffset: 0; }
.${X}bev-s .${X}melding { display: none; }
.${X}bev-s.${X}klaar { color: var(--succes-tekst); }
.${X}bev-s.${X}klaar .${X}rust { display: none; }
.${X}bev-s.${X}klaar .${X}melding { display: inline; }
.${X}bev-s.${X}klaar svg { display: block; }
.${X}bev-s.${X}klaar path { animation: ${X}teken .35s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}teken { from { stroke-dashoffset: 22; } to { stroke-dashoffset: 0; } }

/* 8 lichtveeg bij keuze */
.${X}veeg .${N}o { overflow: hidden; isolation: isolate; }
.${X}veeg .${N}o::before { content: ""; position: absolute; inset: 0; z-index: -1; background: linear-gradient(105deg, transparent 30%, color-mix(in srgb, var(--primary) 16%, transparent) 50%, transparent 70%); transform: translateX(-110%); opacity: 0; pointer-events: none; }
.${X}veeg .${N}o:has(input:checked)::before { animation: ${X}veeg .9s cubic-bezier(.3,.6,.3,1) 1 both; }
@keyframes ${X}veeg { 0% { transform: translateX(-110%); opacity: 1; } 100% { transform: translateX(110%); opacity: 0; } }

@media (prefers-reduced-motion: reduce) {
  .${X}stip .${N}o, .${X}stip .${N}stip, .${X}stip .${N}punt, .${X}til .${N}o, .${X}til .${N}o::after, .${X}mini, .${X}mstip, .${X}mknop, .${X}mkaart, .${X}js .${X}mark, .${X}eigen .${N}o { transition: none !important; }
  .${X}veeg .${N}o:has(input:checked)::before, .${X}bev-s path, .${X}uit .${N}o:has(input:checked) .${X}pal { animation: none !important; }
}
`;

export const js = `(() => {
  const X = "${X}", N = "${N}";
  const VARS = ["--v1", "--v2", "--v3", "--v4", "--v5", "--v6", "--v7"];
  const bekend = new WeakSet();

  function miniVul(wortel) {
    const inp = wortel.querySelector("input:checked");
    const m = wortel.querySelector("." + X + "mini");
    if (!inp || !m) return;
    const cs = getComputedStyle(inp.closest("label"));
    VARS.forEach((v) => m.style.setProperty(v, cs.getPropertyValue(v)));
  }

  function plaats(wortel, beweeg) {
    const inp = wortel.querySelector("input:checked");
    const lijst = wortel.querySelector("." + N + "lijst");
    const mark = wortel.querySelector("." + X + "mark");
    if (!inp || !lijst || !mark) return;
    const l = inp.closest("label");
    if (!l.offsetWidth) return;
    wortel.classList.toggle(X + "beweeg", !!beweeg);
    mark.style.width = l.offsetWidth + "px";
    mark.style.height = l.offsetHeight + "px";
    mark.style.transform = "translate(" + l.offsetLeft + "px," + l.offsetTop + "px)";
    wortel.classList.add(X + "js");
  }

  function start() {
    document.querySelectorAll("." + X + "glij").forEach((w) => {
      if (bekend.has(w)) return;
      bekend.add(w);
      plaats(w, false);
      if (window.ResizeObserver) new ResizeObserver(() => plaats(w, false)).observe(w);
    });
  }

  let timers = new WeakMap();
  function bevestig(wortel, inp) {
    const s = wortel.querySelector("." + X + "bev-s");
    if (!s) return;
    const naam = inp.closest("label").querySelector("." + N + "l").textContent;
    s.classList.remove(X + "klaar");
    void s.offsetWidth;
    s.querySelector("." + X + "melding").textContent = naam + " is gekozen en bewaard.";
    s.classList.add(X + "klaar");
    clearTimeout(timers.get(s));
    timers.set(s, setTimeout(() => {
      s.classList.remove(X + "klaar");
    }, 4000));
  }

  document.addEventListener("change", (e) => {
    const inp = e.target;
    if (!inp.matches || !inp.matches("." + N + "w input[type=radio]")) return;
    const w = inp.closest("." + N + "w");
    const fig = inp.closest("figure");
    if (fig && fig.querySelector("." + X + "mini")) miniVul(fig);
    if (w.classList.contains(X + "glij")) plaats(w, true);
    if (w.classList.contains(X + "bev")) bevestig(w, inp);
  });

  document.addEventListener("im-herspeel", (e) => {
    const fig = e.target;
    if (!fig || !fig.querySelectorAll) return;
    fig.querySelectorAll("." + X + "glij").forEach((w) => plaats(w, false));
    const s = fig.querySelector("." + X + "bev-s");
    if (s) {
      s.classList.remove(X + "klaar");
    }
  });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
  window.addEventListener("load", start);
})();`;

const markeer = `<span class="${X}mark" aria-hidden="true"></span>`;

export const sectie = {
  titel: "Themakiezer (licht, donker en meer)",
  doel: "De keuze van het weergavethema: een radiogroep met elf keuzes (volg het systeem, licht, donker, hoog contrast, kleurenblindvriendelijk, vijf eigen ontwerpen en een eigen thema), elk met uitleg en een kleurvoorbeeld, plus de knop *Herstel standaardweergave* met een bevestiging in de kaart. Het component bestaat al, maar alleen in apps/web: nog geen component in packages/ui. Het staat in 1 bestand en wordt op 1 plek getoond (apps/web/src/paginas/ThemaKaart.tsx, gebruikt in apps/web/src/paginas/OverPagina.tsx; de keuze zelf wordt gezet door apps/web/src/app/Thema.tsx). Het kleurvoorbeeld (twee vlakjes en een accentvlak) is `aria-hidden`: naam en uitleg dragen de keuze. Toetsenbord: native radiogroep in een `<fieldset>` met `<legend>`; Tab gaat de groep in en uit, de pijltoetsen verplaatsen keuze en focus. De kaartkop *Weergavethema* staat in de toestanden, de lijst met keuzes komt uit een vaste lijst `OPTIES` in de code. Vergelijkbare patronen in de markt: Bootstrap *Color modes* en Tailwind *Dark mode*.",
  kandidaat: false,
  bronbestand: "apps/web/src/paginas/ThemaKaart.tsx",
  exports: ["ThemaKaart"],
  props: [
    ["(geen props)", "-", "`ThemaKaart` krijgt geen props: de keuze, het eigen thema, de tabelvoorkeur en de herstelfunctie komen uit de hook `useThema()` (apps/web/src/app/Thema.tsx)."],
    ["keuze", "'systeem' | 'licht' | 'donker' | 'hoog-contrast' | 'kleurenblind' | 'marine' | 'levendig' | 'verloop-licht' | 'nocturne-ledger' | 'warm-oranje' | 'eigen'", "Uit `useThema()`: de bewaarde keuze; zonder bewaarde keuze `systeem`."],
    ["kies", "(keuze: ThemaKeuze) => void", "Uit `useThema()`: past het thema toe en bewaart het op deze computer."],
    ["bewaarFout", "boolean", "Uit `useThema()`: bij een mislukte opslag staat onder de kaart een melding (`role=\"alert\"`) dat het thema wel is toegepast maar niet bewaard."],
    ["eigen", "EigenThema | null", "Uit `useThema()`: het opgeslagen eigen thema; zonder bruikbaar eigen thema krijgt de keuze *Eigen thema* geen kleurvoorbeeld en staat er een melding."],
    ["herstelWeergave", "() => boolean", "Uit `useThema()`: zet het thema terug op *Volg het systeem*, verwijdert het eigen thema en zet de tabelvoorkeur terug; geeft `false` als bewaren niet lukte. De knop *Herstel standaardweergave* met de bevestiging in de kaart (geen venster, dus geen focusval) roept dit aan en staat uit als alles al op de standaard staat."],
  ],
  staten: [
    staat("Volg het systeem gekozen", kz({ kop: true, gekozen: "systeem", intro: true, stand: "uit" }), "Standaard. *Volg het systeem* toont het blok dat nu geldt, hier het lichte thema. De herstelknop staat uit omdat alles al op de standaard staat. Op een telefoon staat de lijst in één kolom, vanaf de breedte van een tablet in twee kolommen (het product gebruikt `sm:grid-cols-2`, hoogstens twee)."),
    staat("Donker gekozen", kz({ kop: true, gekozen: "donker", stand: "knop" }), "De gekozen kaart heeft een primaire rand van 2px en een gevulde stip; de stand is dus ook aan de vorm te zien, niet alleen aan de kleur. De herstelknop is nu beschikbaar."),
    staat("Hoog contrast, met bevestiging", kz({ kop: true, gekozen: "hoog-contrast", stand: "vraag" }), "Na een klik op *Herstel standaardweergave* verschijnt de vraag in de kaart zelf (`role=\"alert\"`); *Ja, herstellen* zet de standaard terug, *Annuleren* sluit de vraag."),
    staat("Eigen thema", kz({ kop: true, gekozen: "eigen", stand: "knop" }), "Het kleurvoorbeeld van *Eigen thema* toont de kleuren die de gebruiker zelf heeft ingesteld (hier verzonnen voorbeeldkleuren)."),
    staat("Eigen thema ontbreekt", kz({ kop: true, gekozen: "eigen", geenSw: "eigen", stand: "knop" }), "Is *Eigen thema* gekozen maar is er geen bruikbaar eigen thema opgeslagen, dan krijgt die keuze geen kleurvoorbeeld en staat er een melding (`role=\"status\"`); tot dan geldt het lichte thema."),
    staat("Focus met het toetsenbord (320 px)", kz({ kop: true, gekozen: "licht", ids: ["systeem", "licht", "donker", "hoog-contrast"], focus: "donker", smal: true }), "Telefoonvorm op 320 px: één kolom, elke keuze minstens 44px hoog, en het kleurvoorbeeld zakt onder de tekst als er naast de tekst geen ruimte is, zodat geen woord afbreekt. Voorstel: het product heeft nu geen `flex-wrap` op de keuze (het voorbeeld blijft rechts, `ml-auto shrink-0`); het onderzakken is een ontwerpvoorstel. De focus heeft een ring van 3px op de hele keuze; de focus zit op de echte radio. Hier zijn vier van de elf keuzes getoond."),
  ],
  verbeterpunten: [
    "Voorstel: één gedeeld component in packages/ui dat de lijst met keuzes, het kleurvoorbeeld en de herstelbevestiging bundelt, zodat een nieuw thema alleen een regel in `OPTIES` en in het tokenbestand vraagt.",
    "Voorstel: op een telefoon het kleurvoorbeeld onder de tekst laten zakken (`flex-wrap`) in plaats van rechts te laten staan, zodat bij 320 px geen woord afbreekt.",
    "Voorstel: het kleurvoorbeeld uit `themaVoorbeeld.ts` vervangen door een kleine miniatuur van het scherm (balk, kaart en knop) in het gekozen thema, zodat de gebruiker het effect ziet voordat hij kiest; de naam en de uitleg blijven de toegankelijke drager.",
    "Voorstel: de gekozen stand ook zonder kleur herkenbaar houden (gevulde stip en dikke rand, zoals nu) en dit vastleggen in de tests van het component, zodat het ook in de thema's Hoog contrast en Kleurenblindvriendelijk klopt.",
  ],
};

export const varianten = [
  variant(
    "Stip groeit",
    kz({ ids: ZES, gekozen: "donker", cls: `${X}stip` }),
    "Alleen de gekozen kaart reageert: de stip groeit in 160 ms, de rand en de achtergrond vloeien in 180 ms over. Geen effect buiten de kaart; dit is de rustige standaard voor elke radiogroep. Toont zes van de elf keuzes."
  ),
  variant(
    "Gekozen kaart tilt op",
    kz({ ids: ZES, gekozen: "licht", cls: `${X}til` }),
    "De gekozen kaart tilt één stap op (2px en een zachte tweelaagse schaduw); aanwijzen geeft een halve stap, indrukken zet hem even terug in 100 ms. Alleen opacity en transform bewegen. Toont zes van de elf keuzes."
  ),
  variant(
    "Live miniatuur",
    `<div class="${X}livew ${X}breed"><div class="${X}live">${mini("donker")}${kz({ ids: ZES, gekozen: "donker" })}</div></div>`,
    "Een miniatuur van het scherm (balk, kaart en knop) neemt bij elke keuze in 250 ms de kleuren van dat thema over, zodat men het effect ziet vóór het toepassen. De miniatuur is `aria-hidden`; naam en uitleg dragen de keuze. Het vlak vloeit over op dezelfde plek, het verdwijnt niet."
  ),
  variant(
    "Markering glijdt mee",
    kz({ ids: ZES, gekozen: "licht", cls: `${X}glij`, voor: "", na: "" }).replace(`<div class="${N}lijst">`, `<div class="${N}lijst">${markeer}`),
    "De primaire rand en de lichte vulling glijden in 300 ms (alleen `transform` beweegt; de maat springt direct) van de vorige naar de nieuwe keuze, zodat zichtbaar is waar men naartoe ging. Zonder script krijgt de gekozen kaart gewoon zijn eigen rand. Pijltoetsen werken native; de markering volgt ook bij een wijziging van de breedte."
  ),
  variant(
    "Palet klapt open",
    kz({ ids: ZES, gekozen: "marine", cls: `${X}uit`, pal: true }),
    "In de gekozen kaart klapt onder de uitleg een rij van vijf kleuren open (pagina, kaart, hoofdkleur, tweede kleur en tekst); het palet verschijnt in 220 ms met vervagen en een kleine verschuiving (alleen `opacity` en `transform`); de lijst verspringt daarbij één keer. Het kleine kleurvoorbeeld rechts vervalt omdat het palet het vervangt. Het palet is `aria-hidden`."
  ),
  variant(
    "Kaart in eigen kleuren",
    kz({ ids: ZES, gekozen: "donker", cls: `${X}eigen` }),
    "Elke kaart toont zichzelf in de kleuren van zijn thema, zodat de keuze al het eindresultaat laat zien. Aanwijzen tilt 1px en kleurt de rand, indrukken zet terug in 80 ms; niets volgt de aanwijzer. De gekozen kaart heeft een dikke rand in de hoofdkleur van het thema."
  ),
  variant(
    "Bevestiging met vinkje",
    kz({ ids: ZES, gekozen: "systeem", cls: `${X}bev`, na: `<p class="${X}bev-s"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9"/></svg><span class="${X}rust">Geldt voor deze computer en wordt bewaard.</span><span class="${X}melding" role="status"></span></p>` }),
    "Na een keuze tekent onder de lijst een vinkje met de tekst *… is gekozen en bewaard* (`role=\"status\"`, alleen die tekst wordt voorgelezen); na vier seconden verdwijnt het vinkje en keert de rusttekst terug zonder tweede melding. De regel heeft een vaste hoogte, zodat de pagina niet verspringt. In het product hangt de tekst af van het resultaat van `kies` en `bewaarFout`: mislukt bewaren, dan komt de bestaande melding *Het thema is nu toegepast, maar de keuze kon niet worden bewaard…* in plaats van dit vinkje."
  ),
  variant(
    "Lichtveeg bij keuze",
    kz({ ids: ZES, gekozen: "licht", cls: `${X}veeg` }),
    "Decoratief accent: bij het kiezen strijkt één zachte lichtband in 900 ms eenmaal over de gekozen kaart en blijft daarna weg. Geen eindeloze beweging; gebruik hoogstens op een bijzonder moment, zoals de eerste keuze na installatie."
  ),
];

