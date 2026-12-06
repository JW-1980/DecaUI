// Kandidaat-component Schuifregelaar: vijf toestanden en acht immersieve varianten. Ontwerp, geen implementatie
// in packages/ui (CLAUDE.md §2.1). Echte `<input type="range">` met label, `aria-valuetext` en een eigen vulling;
// het bereik met twee grepen gebruikt twee echte range-inputs, zodat pijltoetsen, Home en End native werken.
// Alleen voor niet-financiele instellingen (zoom, lettergrootte, dichtheid, paginabereik), nooit voor een bedrag
// of een fiscale waarde (I1).
import { variant, staat } from "../runtime.mjs";

const N = "nw-schuifregelaar-";
const X = "im-x-schuifregelaar-";
let teller = 0;

const nf = (v) => String(v).replace(".", ",");
const fmt = (v, e, teksten, min) => (teksten ? teksten[v - min] : nf(v) + (e === "%" ? "%" : e ? " " + e : ""));
const frac = (v, min, max) => +((v - min) / (max - min)).toFixed(4);

// Eén schuif met zijn spoor. Zonder `kern` komt er een `.nw-schuif`-omhulsel met kop omheen.
const sr = (o) => {
  const {
    label = "", min, max, step = 1, waarde, eenheid = "", teksten = null, stappen = null, uit = "", uiteinden = true,
    cls = "", p = N, bel = false, halo = false, spoorIn = "", voor = "", na = "", kop = true, kern = false,
    labelledby = "", hint = "", uitleg = "",
  } = o;
  const id = `${p}r${++teller}`;
  const t = fmt(waarde, eenheid, teksten, min);
  const pp = frac(waarde, min, max);
  const dots = stappen
    ? stappen.map(([w]) => `<span class="${N}dot${w <= waarde ? " " + N + "aan" : ""}" style="--t:${frac(w, min, max)}" data-w="${w}" aria-hidden="true"></span>`).join("")
    : "";
  const labs = stappen
    ? `<div class="${N}labs" aria-hidden="true">${stappen.map(([w, l]) => `<span class="${N}tl${w <= waarde ? " " + N + "aan" : ""}${w === waarde ? " " + N + "nu" : ""}" style="--t:${frac(w, min, max)}" data-w="${w}">${l}</span>`).join("")}</div>`
    : "";
  const reden = uit ? `<p class="${N}reden" id="${id}-r"><strong>Niet te wijzigen:</strong> ${uit}</p>` : "";
  const desc = [uit ? `${id}-r` : "", hint ? `${id}-h` : ""].filter(Boolean).join(" ");
  const input = `<input type="range" class="${N}r" id="${id}" min="${min}" max="${max}" step="${step}" value="${waarde}"${uit ? " disabled" : ""} data-eenheid="${eenheid}"${teksten ? ` data-teksten="${teksten.join("|")}"` : ""} aria-valuetext="${t}"${labelledby ? ` aria-labelledby="${labelledby}"` : ""}${desc ? ` aria-describedby="${desc}"` : ""}>`;
  const ue = uiteinden
    ? [`<span class="${N}ue ${N}ue-min">${fmt(min, eenheid, teksten, min)}</span>`, `<span class="${N}ue ${N}ue-max">${fmt(max, eenheid, teksten, min)}</span>`]
    : ["", ""];
  const rij = `<div class="${N}rij${uiteinden ? "" : " " + N + "zonderue"}"><div class="${N}spoor${stappen ? " " + N + "metlab" : ""}" style="--p:${pp}"><span class="${N}baan"></span><span class="${N}vul"></span>${dots}${halo ? `<span class="${X}halo" aria-hidden="true"></span>` : ""}${spoorIn}${input}${bel ? `<span class="${X}bel" data-uit aria-hidden="true">${t}</span>` : ""}${labs}</div>${ue[0]}${ue[1]}</div>`;
  if (kern) return { id, rij, t };
  const kopHtml = kop
    ? `<div class="${N}kop"><label class="${N}lab" for="${id}">${label}</label><output class="${N}uit" data-uit for="${id}" aria-live="off">${t}</output></div>`
    : "";
  return `<div class="${N}wrap ${N.slice(0, -1)} ${uit ? N + "uitg " : ""}${cls}">${kopHtml}${voor}${rij}${na}${reden}${hint ? `<p class="hint ${N}hint" id="${id}-h">${hint}</p>` : ""}${uitleg}</div>`;
};

// Bereik met twee grepen (twee echte range-inputs boven elkaar).
const br = (o) => {
  const { label, min, max, laag, hoog, sjabloon = "Pagina {a} t/m {b}", namen = ["Eerste pagina", "Laatste pagina"], cls = "", p = N, na = "", spoorIn = "" } = o;
  const id = `${p}b${++teller}`;
  const tk = sjabloon.replace("{a}", laag).replace("{b}", hoog);
  const mk = (rol, w, naam) => `<input type="range" class="${N}r" id="${id}-${rol}" data-rol="${rol}" min="${min}" max="${max}" step="1" value="${w}" aria-label="${naam}">`;
  return `<div class="${N}wrap ${N.slice(0, -1)} ${N}bereik ${cls}" role="group" aria-labelledby="${id}-l"><div class="${N}kop"><span class="${N}lab" id="${id}-l">${label}</span><output class="${N}uit" data-sjabloon="${sjabloon}" for="${id}-laag ${id}-hoog" aria-live="off">${tk}</output></div><div class="${N}rij"><div class="${N}spoor" style="--pa:${frac(laag, min, max)};--pb:${frac(hoog, min, max)}"><span class="${N}baan"></span><span class="${N}vul2"></span>${spoorIn}${mk("laag", laag, namen[0])}${mk("hoog", hoog, namen[1])}</div><span class="${N}ue ${N}ue-min">${min}</span><span class="${N}ue ${N}ue-max">${max}</span></div>${na}</div>`;
};

// Stijl van de greep voor beide engines (aparte regels: een onbekend pseudo-element laat anders de hele regel vallen).
const D = (sel, decl) => `${sel}::-webkit-slider-thumb { ${decl} }\n${sel}::-moz-range-thumb { ${decl} }`;

export const css = `
.${N}wrap { container-type: inline-size; width: 100%; min-width: 0; margin: 0; }
.${N}kop { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 2px 12px; min-width: 0; }
.${N}lab { font-size: .9rem; font-weight: 600; color: var(--on-surface); overflow-wrap: anywhere; }
.${N}uit { font-size: .95rem; font-weight: 700; color: var(--primary); font-variant-numeric: tabular-nums; white-space: nowrap; }
.${N}rij { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); grid-template-areas: "spoor spoor" "min max"; column-gap: 12px; align-items: start; min-width: 0; }
.${N}rij > .${N}spoor { grid-area: spoor; }
.${N}ue { margin-top: -6px; font-size: .78rem; color: var(--on-surface-variant); font-variant-numeric: tabular-nums; white-space: nowrap; }
.${N}ue-min { grid-area: min; }
.${N}ue-max { grid-area: max; text-align: right; }
.${N}zonderue { grid-template-columns: minmax(0, 1fr); grid-template-areas: "spoor"; }
@container (min-width: 420px) {
  .${N}rij { grid-template-columns: auto minmax(0, 1fr) auto; grid-template-areas: "min spoor max"; align-items: center; }
  .${N}ue { margin-top: 0; }
  .${N}rij.${N}zonderue { grid-template-columns: minmax(0, 1fr); grid-template-areas: "spoor"; }
}
.${N}spoor { position: relative; height: 44px; min-width: 0; }
.${N}metlab { margin-bottom: 24px; }
.${N}baan, .${N}vul, .${N}vul2 { position: absolute; top: 50%; height: 6px; margin-top: -3px; border-radius: 3px; pointer-events: none; }
.${N}baan { left: 0; right: 0; background: var(--outline-variant); }
.${N}vul { left: 0; width: calc(22px + (100% - 44px) * var(--p, 0)); background: var(--primary); }
.${N}vul2 { left: calc(22px + (100% - 44px) * var(--pa, 0)); right: calc(22px + (100% - 44px) * (1 - var(--pb, 1))); background: var(--primary); border-radius: 0; }
.${N}r { position: relative; z-index: 2; display: block; width: 100%; height: 44px; margin: 0; padding: 0; background: transparent; -webkit-appearance: none; appearance: none; cursor: pointer; touch-action: pan-y; }
.${N}r:focus { outline: none; }
.${N}r::-webkit-slider-runnable-track { height: 44px; background: transparent; border: 0; }
.${N}r::-moz-range-track { height: 44px; background: transparent; border: 0; }
${D(`.${N}r`, "-webkit-appearance: none; appearance: none; box-sizing: border-box; width: 44px; height: 44px; border: 10px solid transparent; border-radius: 50%; background-color: var(--surface-lowest); background-clip: padding-box; box-shadow: inset 0 0 0 3px var(--primary); cursor: pointer;")}
${D(`.${N}r:hover:not(:disabled)`, "box-shadow: inset 0 0 0 3px var(--primary-container);")}
${D(`.${N}r:focus-visible`, "outline: 3px solid var(--secondary); outline-offset: -8px;")}
${D(`.${N}r:disabled`, "background-color: var(--disabled); box-shadow: inset 0 0 0 3px var(--outline); cursor: not-allowed;")}
.${N}r:disabled { cursor: not-allowed; }
.${N}uitg .${N}vul { background: var(--outline); }
.${N}uitg .${N}lab, .${N}uitg .${N}uit { color: var(--on-disabled); }
.${N}reden { margin: 6px 0 0; font-size: .8rem; line-height: 1.35; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.${N}hint { margin-top: 6px; overflow-wrap: anywhere; }
/* Bereik met twee grepen: de inputs liggen op elkaar, alleen de grepen vangen de aanwijzer. */
.${N}bereik .${N}r { position: absolute; left: 0; top: 0; pointer-events: none; }
.${N}bereik .${N}r[data-rol="laag"] { z-index: 2; }
.${N}bereik .${N}r[data-rol="hoog"] { z-index: 3; }
.${N}bereik .${N}spoor.${N}laagboven .${N}r[data-rol="laag"] { z-index: 4; }
${D(`.${N}bereik .${N}r`, "pointer-events: auto;")}
/* Markeringen en labels bij stappen. */
.${N}dot { position: absolute; z-index: 1; top: 50%; left: calc(22px + (100% - 44px) * var(--t)); box-sizing: border-box; width: 10px; height: 10px; margin: -5px 0 0 -5px; border: 2px solid var(--outline); border-radius: 50%; background: var(--surface-lowest); pointer-events: none; }
.${N}dot.${N}aan { border-color: var(--on-primary); background: var(--primary); }
.${N}labs { position: absolute; left: 0; right: 0; top: 42px; height: 20px; pointer-events: none; }
.${N}tl { position: absolute; left: calc(22px + (100% - 44px) * var(--t)); transform: translateX(-50%); font-size: .75rem; color: var(--on-surface-variant); white-space: nowrap; font-variant-numeric: tabular-nums; }
.${N}tl.${N}nu { color: var(--primary); font-weight: 700; }
/* Gekoppeld getalveld. */
.${N}gekrij { display: flex; flex-wrap: wrap; align-items: center; gap: 0 16px; min-width: 0; }
.${N}gekrij > .${N}rij { flex: 1 1 200px; min-width: 0; }
.${N}getalveld { flex: 0 0 124px; min-width: 0; }
.${N}getalveld .input { text-align: right; font-variant-numeric: tabular-nums; }
.${N}getalveld .input[aria-invalid="true"] { border-color: var(--error); background: var(--kritiek-vlak); }
.${N}fout { margin: 6px 0 0; font-size: .78rem; color: var(--kritiek-tekst); }
.${N}fout::before { content: "Let op: "; font-weight: 700; }
.${N}fout[hidden] { display: none; }
.${N}afger { margin: 6px 0 0; min-height: 1.2em; font-size: .78rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
@media (prefers-reduced-motion: reduce) {
${D(`.${N}r`, "transition: none;")}
${D(`.${X}v1 .${N}r`, "transition: none;")}
}

/* ---- Varianten ---- */
/* 1 Vulling volgt de greep (standaard): alleen een korte indruk van de greep. */
${D(`.${X}v1 .${N}r`, "transition: transform .12s cubic-bezier(.2,.8,.2,1);")}
${D(`.${X}v1 .${N}r:active:not(:disabled)`, "transform: scale(1.08);")}
/* 2 Waardebel boven de greep */
.${X}v2 .${N}spoor { margin-top: 34px; }
.${X}bel { position: absolute; z-index: 3; bottom: calc(100% - 6px); left: calc(22px + (100% - 44px) * var(--p, 0)); transform: translateX(-50%); padding: 3px 8px; border: 1px solid #b4c8f6; border-radius: 8px; background: #eef3ff; color: var(--primary); font-size: .8rem; font-weight: 700; font-variant-numeric: tabular-nums; white-space: nowrap; pointer-events: none; transition: background-color .15s, color .15s; }
.${X}bel::after { content: ""; position: absolute; left: 50%; bottom: -5px; width: 8px; height: 8px; margin-left: -4px; border: solid #b4c8f6; border-width: 0 1px 1px 0; background: #eef3ff; transform: rotate(45deg); transition: background-color .15s; }
.${X}v2 .${N}spoor:focus-within .${X}bel { background: var(--primary); border-color: var(--primary); color: var(--on-primary); }
.${X}v2 .${N}spoor:focus-within .${X}bel::after { background: var(--primary); border-color: var(--primary); }
/* 3 Stappen met een glijdende markering */
.${X}pil { position: absolute; z-index: 0; left: 22px; top: -2px; width: 60px; height: 24px; margin-left: -30px; border-radius: 12px; background: #dfe8ff; transform: translateX(calc(var(--p, 0) * (100cqw - 44px))); transition: transform .2s cubic-bezier(.2,.8,.2,1); pointer-events: none; }
.${X}v3 .${N}spoor { container-type: inline-size; }
.${X}v3 .${N}tl { z-index: 1; transition: color .15s; }
/* 4 Live voorbeeld */
.${X}voorb { display: grid; align-content: center; min-height: 84px; margin-top: 8px; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-low); color: var(--on-surface); line-height: 1.3; overflow-wrap: normal; }
.${X}voorb p { margin: 0; }
.${X}voorb span { white-space: nowrap; font-weight: 700; font-variant-numeric: tabular-nums; }
/* 5 Greep met zachte ring */
.${X}halo { position: absolute; z-index: 1; top: 50%; left: calc(22px + (100% - 44px) * var(--p, 0)); width: 44px; height: 44px; margin: -22px 0 0 -22px; border-radius: 50%; background: rgba(49,107,243,.16); opacity: .55; transform: scale(.7); transition: transform .15s cubic-bezier(.2,.8,.2,1), opacity .15s; pointer-events: none; }
.${X}v5 .${N}spoor:focus-within .${X}halo, .${X}v5 .${N}spoor:active .${X}halo { opacity: 1; transform: scale(1); }
${D(`.${X}v5 .${N}r:not(:disabled)`, "filter: drop-shadow(0 1px 1px rgba(15,42,92,.28)) drop-shadow(0 3px 6px rgba(15,42,92,.2));")}
/* 6 Bereik met pagina's */
.${X}pgs { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 3px; margin-top: 8px; }
.${X}pg { display: grid; place-items: center; aspect-ratio: 3 / 4; border: 1px solid var(--outline-variant); border-radius: 3px; background: var(--surface-lowest); color: var(--on-surface-variant); font-size: .66rem; font-variant-numeric: tabular-nums; transition: background-color .15s, border-color .15s, color .15s; }
.${X}pg.${N}aan { border-color: #6f93ec; background: #dfe8ff; color: var(--primary); font-weight: 700; }
/* 7 Zoomschuif met knoppen */
.${X}zrij { display: flex; align-items: center; gap: 2px; min-width: 0; }
.${X}zrij .${N}rij { flex: 1 1 0; min-width: 0; }
.${X}kn { flex: none; display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 1px solid var(--outline); border-radius: 50%; background: var(--surface-lowest); color: var(--primary); font: inherit; font-size: 1.25rem; font-weight: 600; line-height: 1; cursor: pointer; transition: background-color .15s; }
.${X}kn:hover { background: var(--surface-low); }
.${X}kn:active { background: var(--surface-container); }
.${X}kn:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${X}kn[aria-disabled="true"] { border-color: var(--outline-variant); background: var(--disabled); color: var(--on-disabled); cursor: not-allowed; }
/* 8 Lichtband bij loslaten (decoratief, eenmalig) */
.${X}v8 .${N}vul { background: linear-gradient(90deg, #316bf3, #0051d5 60%, #00288e); }
.${X}glans { position: absolute; left: 0; top: 50%; width: calc(22px + (100% - 44px) * var(--p, 0)); height: 6px; margin-top: -3px; border-radius: 3px; overflow: hidden; pointer-events: none; }
.${X}glans::after { content: ""; position: absolute; top: 0; bottom: 0; left: 0; width: 38%; background: linear-gradient(90deg, transparent, rgba(255,255,255,.85), transparent); transform: translateX(-110%); opacity: 0; }
.${X}v8.${X}speel .${X}glans::after { animation: ${X}band .7s cubic-bezier(.3,.7,.3,1) both; }
@keyframes ${X}band { 0% { opacity: 0; transform: translateX(-110%); } 15% { opacity: 1; } 100% { opacity: 0; transform: translateX(290%); } }
@media (prefers-reduced-motion: reduce) { .${X}bel, .${X}pil, .${X}halo, .${X}pg, .${X}kn { transition: none; } .${X}glans::after { animation: none !important; } }
`;

export const js = `(() => {
  const AAN = "${N}aan", NU = "${N}nu";
  const tekst = (r, v) => {
    const t = r.dataset.teksten;
    if (t) return t.split("|")[v - Number(r.min)] || String(v);
    const e = r.dataset.eenheid || "";
    return String(v).replace(".", ",") + (e === "%" ? "%" : e ? "\\u00a0" + e : "");
  };
  const wrap = (el) => el.closest(".${N.slice(0, -1)}");
  const bijwerk = (w) => {
    const rs = [...w.querySelectorAll("input[type=range]")];
    if (!rs.length) return;
    const sp = rs[0].closest(".${N}spoor");
    if (rs.length === 1) {
      const r = rs[0], min = +r.min, max = +r.max, v = +r.value, t = tekst(r, v);
      sp.style.setProperty("--p", String((v - min) / (max - min)));
      r.setAttribute("aria-valuetext", t);
      w.querySelectorAll("[data-uit]").forEach((o) => { o.textContent = t; });
      w.querySelectorAll("[data-w]").forEach((el) => {
        const x = +el.dataset.w;
        el.classList.toggle(AAN, x <= v);
        el.classList.toggle(NU, x === v);
      });
      w.querySelectorAll("[data-fs]").forEach((el) => { el.style.fontSize = v + "px"; });
      w.querySelectorAll("[data-stap]").forEach((b) => {
        const d = +b.dataset.stap;
        b.setAttribute("aria-disabled", String((d < 0 && v <= min) || (d > 0 && v >= max)));
      });
    } else {
      const lo = rs.find((r) => r.dataset.rol === "laag"), hi = rs.find((r) => r.dataset.rol === "hoog");
      const a = +lo.value, b = +hi.value, min = +lo.min, max = +lo.max;
      sp.style.setProperty("--pa", String((a - min) / (max - min)));
      sp.style.setProperty("--pb", String((b - min) / (max - min)));
      sp.classList.toggle("${N}laagboven", a === b && a > (min + max) / 2);
      const o = w.querySelector("output[data-sjabloon]");
      if (o) o.textContent = o.dataset.sjabloon.replace("{a}", a).replace("{b}", b);
      w.querySelectorAll("[data-w]").forEach((el) => {
        const x = +el.dataset.w;
        el.classList.toggle(AAN, x >= a && x <= b);
      });
    }
  };
  const afger = (w) => {
    const g = w.querySelector(".${N}getal"), r = w.querySelector("input[type=range]"), n = w.querySelector(".${N}afger");
    if (!g || !r || !n) return;
    n.textContent = g.value && !g.hasAttribute("aria-invalid") && g.value !== r.value
      ? "De schuif staat op " + r.value + " (stappen van " + r.step + "); het veld houdt " + g.value + "."
      : "";
  };
  const speel = (w) => {
    if (!w.classList.contains("${X}v8")) return;
    w.classList.remove("${X}speel");
    void w.offsetWidth;
    w.classList.add("${X}speel");
  };
  document.addEventListener("input", (e) => {
    const el = e.target;
    if (!(el instanceof HTMLInputElement)) return;
    const w = wrap(el);
    if (!w) return;
    if (el.type === "range") {
      if (el.dataset.rol) {
        const lo = w.querySelector('[data-rol="laag"]'), hi = w.querySelector('[data-rol="hoog"]');
        if (+lo.value > +hi.value) { if (el.dataset.rol === "laag") lo.value = hi.value; else hi.value = lo.value; }
      }
      const g = w.querySelector(".${N}getal");
      if (g) {
        g.value = el.value;
        g.removeAttribute("aria-invalid");
        const f = w.querySelector(".${N}fout");
        if (f) f.hidden = true;
      }
      bijwerk(w);
      afger(w);
    } else if (el.classList.contains("${N}getal")) {
      const r = w.querySelector("input[type=range]"), s = el.value.trim();
      if (/^\\d+$/.test(s) && +s >= +r.min && +s <= +r.max) {
        r.value = s;
        el.removeAttribute("aria-invalid");
        const f = w.querySelector(".${N}fout");
        if (f) f.hidden = true;
        bijwerk(w);
        afger(w);
      }
    }
  });
  document.addEventListener("change", (e) => {
    const el = e.target;
    if (!(el instanceof HTMLInputElement)) return;
    const w = wrap(el);
    if (!w) return;
    if (el.type === "range") { speel(w); return; }
    if (!el.classList.contains("${N}getal")) return;
    const r = w.querySelector("input[type=range]"), s = el.value.trim(), f = w.querySelector(".${N}fout");
    const geldig = /^\\d+$/.test(s) && +s >= +r.min && +s <= +r.max;
    if (geldig) { el.removeAttribute("aria-invalid"); if (f) f.hidden = true; }
    else {
      el.setAttribute("aria-invalid", "true");
      if (f) { f.textContent = "Voer een heel getal van " + r.min + " tot " + r.max + " in; de schuif behoudt de laatste geldige waarde."; f.hidden = false; }
    }
    afger(w);
  });
  document.addEventListener("click", (e) => {
    const b = e.target instanceof Element ? e.target.closest("[data-stap]") : null;
    if (!b) return;
    const w = wrap(b), r = w && w.querySelector("input[type=range]");
    if (!r || b.getAttribute("aria-disabled") === "true") return;
    if (+b.dataset.stap > 0) r.stepUp(); else r.stepDown();
    r.dispatchEvent(new Event("input", { bubbles: true }));
    r.dispatchEvent(new Event("change", { bubbles: true }));
  });
  document.addEventListener("im-herspeel", (e) => {
    const w = e.target instanceof Element ? e.target.querySelector(".${X}v8") : null;
    if (w) speel(w);
  });
})();`;

const zoom = (o = {}) => ({ label: "Zoom van het document", min: 50, max: 200, step: 5, waarde: 100, eenheid: "%", ...o });

// Toestand 5: schuif en getalveld die samen één waarde delen; het veld houdt de exacte waarde.
const gekoppeld = () => {
  const lid = `${N}gl${++teller}`;
  const gid = `${N}gv${teller}`;
  const k = sr({ ...zoom({ waarde: 135 }), kern: true, kop: false, labelledby: lid, uiteinden: false });
  return `<div class="${N}wrap ${N.slice(0, -1)}"><label class="${N}lab" id="${lid}" for="${gid}">Zoom van het document</label><div class="${N}gekrij">${k.rij}<div class="${N}getalveld"><div class="group"><input class="input ${N}getal" id="${gid}" type="text" inputmode="numeric" autocomplete="off" value="137" aria-describedby="${gid}-h ${gid}-a ${gid}-f"><span class="addon right" aria-hidden="true">%</span></div></div></div><p class="hint ${N}hint" id="${gid}-h">Typ een heel getal van 50 tot 200 of sleep de schuif.</p><p class="${N}afger" id="${gid}-a" aria-live="polite">De schuif staat op 135 (stappen van 5); het veld houdt 137.</p><p class="${N}fout" id="${gid}-f" role="alert" hidden></p></div>`;
};

const pagina = (n, a, b) => Array.from({ length: n }, (_, i) => `<span class="${X}pg${i + 1 >= a && i + 1 <= b ? " " + N + "aan" : ""}" data-w="${i + 1}" aria-hidden="true">${i + 1}</span>`).join("");

export const sectie = {
  titel: "Schuifregelaar",
  doel: "Een schuif om een waarde binnen een bereik te kiezen, met de waarde als tekst ernaast en op verzoek een getalveld dat de exacte waarde houdt (Bootstrap Forms *Range*, Material *Sliders*). Komt in onze software nog niet voor: `type=\"range\"` staat in 0 bestanden van apps en packages (eigen telling 25-11-2026); opgenomen omdat ontwerpsystemen het standaardiseren. Alleen voor niet-financiële instellingen zoals zoom of lettergrootte; nooit voor een bedrag, een btw-percentage of een andere fiscale waarde (I1): die typt men exact in een getalveld.",
  props: [
    ["label", "ReactNode", "Verplichte naam van de schuif; wordt een `<label for>` en bepaalt de naam voor schermlezers."],
    ["min / max / step", "number", "Bereik en stapgrootte van de schuif; de stap is ook de stap van de pijltoetsen."],
    ["waarde / onChange", "number / (waarde: number) => void", "Beheerde waarde. Voor een bereik: `[number, number]`, waarbij de onderste grens nooit boven de bovenste uitkomt."],
    ["formatteer", "(waarde: number) => string", "Tekst naast de schuif en `aria-valuetext`, bijvoorbeeld `100%` of `Compact`; zonder functie staat het kale getal er."],
    ["stappen", "{ waarde: number; label: string }[]", "Markeringen op het spoor met korte labels; bereikte markeringen lichten op."],
    ["uiteinden", "boolean", "Toont de laagste en hoogste waarde aan de uiteinden; standaard aan, op een smal scherm onder het spoor."],
    ["uitgeschakeld / reden", "boolean / ReactNode", "Een uitgeschakelde schuif legt altijd uit waarom, gekoppeld met `aria-describedby`."],
    ["gekoppeldVeld", "{ eenheid: string }", "Voegt een getalveld toe dat de exacte waarde houdt; de schuif rondt af op de stap, het veld niet, en een ongeldige invoer geeft een foutmelding zonder de schuif te verplaatsen."],
  ],
  staten: [
    staat("Standaard met waarde als tekst", sr({ label: "Lettergrootte", min: 12, max: 24, waarde: 16, eenheid: "px" }), "De naam staat links, de waarde rechts als tekst en de uiteinden eronder (vanaf een bredere kaart ernaast). De greep is 44 px groot; de zichtbare knop is 24 px. Toetsenbord (native): pijltoetsen verplaatsen één stap, Home en End gaan naar de uiteinden; PageUp en PageDown nemen een grotere stap, afhankelijk van de browser."),
    staat("Met stappen en markeringen", sr({ ...zoom({ min: 50, max: 150, step: 25 }), stappen: [[50, "50%"], [75, "75%"], [100, "100%"], [125, "125%"], [150, "150%"]], uiteinden: false }), "Vaste stappen met een stip en een label per stap; bereikte stippen lichten op en de huidige waarde staat vet. De schuif springt van stap naar stap."),
    staat("Bereik met twee grepen", br({ label: "Pagina's om af te drukken", min: 1, max: 12, laag: 3, hoog: 8 }), "Twee echte schuiven op één spoor met elk een eigen naam (*Eerste pagina*, *Laatste pagina*); de grepen kunnen elkaar raken maar niet passeren. Het gevulde deel ligt tussen de grepen."),
    staat("Uitgeschakeld met reden", sr({ ...zoom(), uit: "Zoomen kan pas zodra het document is geladen." }), "Gedempte greep en vulling; de reden staat zichtbaar onder de schuif en is met `aria-describedby` gekoppeld, zodat ook een schermlezer hem voorleest."),
    staat("Gekoppeld aan een getalveld", gekoppeld(), "Het getalveld houdt de exacte waarde (137), de schuif rondt af op stappen van 5 en meldt dat onder het veld. Typ een getal buiten het bereik en verlaat het veld: de foutmelding verschijnt zonder dat de schuif verspringt."),
  ],
  verbeterpunten: [
    "Eén component geeft elke schuif dezelfde 44 px grote greep, zichtbare focus, `aria-valuetext` en pijltoetsgedrag, in plaats van per scherm een eigen opmaak van een kaal `input type=\"range\"`.",
    "De regel uit I1 wordt een onderdeel van het component: geen valuta-eenheid en geen prop voor bedragen; voor een exacte waarde is er het gekoppelde getalveld, zodat een schuif nooit de enige invoer van een boekhoudkundig getal is.",
    "De uitgeschakelde stand vraagt altijd een reden en het bereik met twee grepen is één component met een eigen toetsenbordgedrag, zodat een paginabereik of een zoombereik overal hetzelfde werkt en schermlezers elke greep een eigen naam geven.",
  ],
};

const glijdLabels = [[1, "Ruim"], [2, "Normaal"], [3, "Compact"]];

export const varianten = [
  variant(
    "Vulling volgt de greep",
    sr({ ...zoom(), cls: `${X}v1` }),
    "De standaard: het blauwe deel groeit mee met de greep en de waarde staat als tekst naast de naam. De greep geeft bij het vastpakken een korte indruk (120 ms); verder beweegt er niets.",
  ),
  variant(
    "Waardebel boven de greep",
    sr({ ...zoom(), cls: `${X}v2`, bel: true }),
    "Een kleine bel boven de greep toont de waarde, ook als een vinger de greep bedekt. In rust staat hij zacht blauw; zodra de schuif focus heeft of wordt gesleept, vult hij zich met de primaire kleur.",
  ),
  variant(
    "Stappen met glijdende markering",
    sr({ label: "Rijhoogte in tabellen", min: 1, max: 3, waarde: 2, teksten: ["Ruim", "Normaal", "Compact"], stappen: glijdLabels, uiteinden: false, cls: `${X}v3`, spoorIn: "" }).replace(`<div class="${N}labs" aria-hidden="true">`, `<div class="${N}labs" aria-hidden="true"><span class="${X}pil"></span>`),
    "Een lichtblauwe pil achter de labels glijdt in 200 ms naar de gekozen stap. Daardoor zie je waar de keuze naartoe ging; met *Alle animaties uit* staat hij direct op de nieuwe stap.",
  ),
  variant(
    "Live voorbeeld onder de schuif",
    sr({ label: "Lettergrootte", min: 12, max: 24, waarde: 16, eenheid: "px", cls: `${X}v4`, na: `<div class="${X}voorb" data-fs style="font-size:16px" aria-live="off"><p>Factuur <span>2026-0142</span>, totaal <span>€&nbsp;1.234,56</span></p></div>` }),
    "Een voorbeeldregel verandert direct mee met de gekozen lettergrootte, zodat je het effect ziet voordat je opslaat. Het bedrag in het voorbeeld is verzonnen en niet instelbaar; de schuif stelt alleen de weergave in.",
  ),
  variant(
    "Greep met zachte ring",
    sr({ label: "Kolombreedte", min: 80, max: 240, step: 10, waarde: 140, eenheid: "px", cls: `${X}v5`, halo: true }),
    "De greep ligt licht op het spoor met een tweelaagse schaduw en een zachte ring eromheen. Bij focus of vasthouden vult de ring zich naar volle grootte (150 ms); alleen `transform` en `opacity` bewegen.",
  ),
  variant(
    "Bereik met pagina-overzicht",
    br({ label: "Pagina's om af te drukken", min: 1, max: 12, laag: 4, hoog: 9, cls: `${X}v6`, na: `<div class="${X}pgs" aria-hidden="true">${pagina(12, 4, 9)}</div>` }),
    "Onder het bereik staat een rij kleine pagina's; de gekozen pagina's kleuren mee in 150 ms terwijl een greep wordt verplaatst. De tekst *Pagina 4 t/m 9* blijft de bron voor schermlezers.",
  ),
  (() => {
    const k = sr({ ...zoom(), kern: true, kop: false, uiteinden: false });
    const kop = `<div class="${N}kop"><label class="${N}lab" for="${k.id}">Zoom van het document</label><output class="${N}uit" data-uit for="${k.id}" aria-live="off">${k.t}</output></div>`;
    return variant(
      "Zoomschuif met knoppen",
      `<div class="${N}wrap ${N.slice(0, -1)} ${X}v7">${kop}<div class="${X}zrij"><button type="button" class="${X}kn" data-stap="-1" aria-label="Uitzoomen" aria-controls="${k.id}" aria-disabled="false">−</button>${k.rij}<button type="button" class="${X}kn" data-stap="1" aria-label="Inzoomen" aria-controls="${k.id}" aria-disabled="false">+</button></div></div>`,
      "Alleen het patroon van de knoppen komt overeen met de documentviewer (een knop voor een stap uit, een voor een stap in); het bereik verschilt: hier 50 tot 200% in stappen van 5, daar 50 tot 300% in vaste stappen. De schuif ertussen is voor een groot gebaar. De knoppen zijn 44 px; aan het uiteinde worden ze gedempt (`aria-disabled`) en blijft de focus behouden.",
    );
  })(),
  variant(
    "Lichtband bij loslaten",
    sr({ label: "Helderheid van de achtergrond", min: 0, max: 100, step: 5, waarde: 60, eenheid: "%", cls: `${X}v8 ${X}speel`, spoorIn: `<span class="${X}glans" aria-hidden="true"></span>` }),
    "Decoratief: de vulling is een zacht blauw verloop en bij het loslaten van de greep loopt eenmalig een lichtband (700 ms) over het gevulde deel. De waarde en de bediening blijven gelijk; *Opnieuw afspelen* toont het effect ook zonder te slepen.",
  ),
];
