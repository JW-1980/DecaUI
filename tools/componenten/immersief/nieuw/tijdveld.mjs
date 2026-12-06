// Component Tijdveld in packages/ui (packages/ui/src/componenten/Tijdveld.tsx, gebouwd 30-11-2026); de toestanden en varianten hieronder zijn het ontwerp.
// Ontwerp, geen implementatie in packages/ui (CLAUDE.md §2.1). Bewust een tekstveld met inputmode numeric en
// eigen controle in plaats van type="time": de native weergave hangt van de browser af (AM/PM mogelijk, I10).
import { variant, staat } from "../runtime.mjs";

const N = "nw-tijdveld-";
const X = "im-x-tijdveld-";
let teller = 0;

const ONGELDIG = "Dit is geen geldige tijd. Gebruik uu:mm in 24-uursnotatie, bijvoorbeeld 09:30.";
const BUITEN = (a, b) => `Kies een tijdstip tussen ${a} en ${b}.`;

// Eén tijdveld met label, optionele hulptekst en een (soms verborgen) foutregel.
const tv = (label, o = {}) => {
  const { w = "", min = "", max = "", stap = 15, besch = "", fout = "", uit = false, verplicht = false, pre = N, voor = "", na = "", cls = "", inCls = "", lab = "", onder = "", rol = "" } = o;
  const id = `${pre}${++teller}`;
  const d = [besch ? `${id}-h` : "", `${id}-f`].filter(Boolean).join(" ");
  return `<div class="field ${N}veld ${cls}" data-tv-veld${rol ? ` data-tv-rol="${rol}"` : ""} data-stap="${stap}"${min ? ` data-min="${min}"` : ""}${max ? ` data-max="${max}"` : ""}${verplicht ? " data-tv-verplicht" : ""}><label class="label ${lab}" for="${id}">${label}</label><div class="${N}rij">${voor}<input class="input ${N}input ${inCls}" id="${id}" name="${id}" type="text" inputmode="numeric" autocomplete="off" maxlength="5" placeholder="uu:mm" spellcheck="false" lang="nl" value="${w}" data-tv${uit ? " disabled" : ""}${fout ? ` aria-invalid="true"` : ""} aria-describedby="${d}">${na}</div>${besch ? `<p class="note ${N}besch" id="${id}-h">${besch}</p>` : ""}<p class="error ${N}fout" id="${id}-f" data-tv-fout${fout ? "" : " hidden"}>${fout}</p>${onder}</div>`;
};

// Twee segmenten (uren en minuten) in één kader.
const seg = (label, o = {}) => {
  const { u = "", m = "", min = "", max = "", stap = 15, besch = "", pre = X, cls = "" } = o;
  const id = `${pre}${++teller}`;
  return `<div class="field ${N}veld ${cls}" role="group" aria-labelledby="${id}-l" aria-describedby="${besch ? `${id}-h ` : ""}${id}-f" data-tv-veld data-tv-seg data-stap="${stap}"${min ? ` data-min="${min}"` : ""}${max ? ` data-max="${max}"` : ""}><span class="label" id="${id}-l">${label}</span><div class="${X}seg"><input class="${X}segin" id="${id}-u" type="text" inputmode="numeric" autocomplete="off" maxlength="2" placeholder="uu" aria-label="Uren" spellcheck="false" value="${u}" data-tv-u><span class="${X}dubbel" aria-hidden="true">:</span><input class="${X}segin" id="${id}-m" type="text" inputmode="numeric" autocomplete="off" maxlength="2" placeholder="mm" aria-label="Minuten" spellcheck="false" value="${m}" data-tv-m></div>${besch ? `<p class="note ${N}besch" id="${id}-h">${besch}</p>` : ""}<p class="error ${N}fout" id="${id}-f" data-tv-fout hidden></p></div>`;
};

const klokje = `<svg class="${X}klok" data-tv-klok viewBox="0 0 32 32" aria-hidden="true" focusable="false"><circle cx="16" cy="16" r="14.5" class="${X}wijzerplaat"/><path class="${X}streepjes" d="M16 3.5v2M28.5 16h-2M16 28.5v-2M3.5 16h2"/><line class="${X}uurwijzer" x1="16" y1="16" x2="16" y2="9.5"/><line class="${X}minuutwijzer" x1="16" y1="16" x2="16" y2="6"/><circle cx="16" cy="16" r="1.6" class="${X}as"/></svg>`;
const zon = `<svg class="${X}zon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M18.7 5.3L17 7M7 17l-1.7 1.7"/></svg>`;
const maan = `<svg class="${X}maan" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>`;

export const css = `
.${N}veld { min-width: 0; width: 100%; }
.${N}rij { display: flex; align-items: center; gap: 8px; min-width: 0; }
.${N}input { flex: 1 1 auto; min-width: 0; font-variant-numeric: tabular-nums; letter-spacing: .06em; }
@media (min-width: 521px) { .${N}input { max-width: 11rem; } }
.${N}input::placeholder { letter-spacing: 0; color: var(--on-surface-variant); opacity: .8; }
.${N}input[aria-invalid="true"], .${X}seg:has([aria-invalid="true"]) { border-color: var(--error); background: var(--kritiek-vlak); }
.${N}fout { overflow-wrap: break-word; }
.${N}fout[hidden], .${N}besch[hidden] { display: none; }
.${N}fout::before { content: "Let op: "; font-weight: 700; }
.${N}besch { margin: 0; }
.${N}paar { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(11rem, 100%), 1fr)); gap: 12px; min-width: 0; }
.${N}smal { max-width: 288px; padding: 10px; border: 1px dashed var(--outline-variant); border-radius: 8px; }
.${N}smal .${N}input { max-width: none; }
.${N}toets { margin: 8px 0 0; font-size: .8rem; color: var(--on-surface-variant); }
.${N}toets kbd { display: inline-block; min-width: 1.6em; padding: 0 5px; border: 1px solid var(--outline-variant); border-bottom-width: 2px; border-radius: 4px; background: var(--surface-low); font: inherit; font-size: .75rem; text-align: center; }
.${N}sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* ---- Varianten ---- */
.${X}vol { width: 100%; min-width: 0; }
.${X}vol .${N}input { max-width: 11rem; }
.${X}vol .${N}veld { max-width: none; }
.${X}kaart { padding: 12px; border: 1px solid var(--outline-variant); border-radius: 12px; background: linear-gradient(180deg, #fff, #f3f6ff); }
/* 1 klokwijzers */
.${X}klok { flex: none; width: 44px; height: 44px; }
.${X}wijzerplaat { fill: #f3f6ff; stroke: #9db8f2; stroke-width: 1.2; }
.${X}streepjes { stroke: #9db8f2; stroke-width: 1.4; stroke-linecap: round; fill: none; }
.${X}uurwijzer, .${X}minuutwijzer { stroke-linecap: round; transform-box: view-box; transform-origin: 16px 16px; transition: transform .55s cubic-bezier(.2,.8,.2,1); }
.${X}uurwijzer { stroke: #00288e; stroke-width: 2.4; transform: rotate(var(--tv-ha, 0deg)); }
.${X}minuutwijzer { stroke: #316bf3; stroke-width: 1.6; transform: rotate(var(--tv-ma, 0deg)); }
.${X}as { fill: #00288e; }
.nw-tijdveld-direct .${X}uurwijzer, .nw-tijdveld-direct .${X}minuutwijzer { transition: none; }
/* 2 snelkeuze */
.${X}kies { display: flex; flex-wrap: wrap; gap: 8px; margin: 8px 0 0; padding: 0; border: 0; }
.${X}kies button { position: relative; min-width: 56px; min-height: 44px; padding: 0 12px; border: 1px solid var(--outline-variant); border-radius: 999px; background: var(--surface-lowest); color: var(--on-surface); font: inherit; font-size: .88rem; font-variant-numeric: tabular-nums; cursor: pointer; overflow: hidden; transition: background-color .25s, border-color .25s, color .25s; }
.${X}kies button:hover { border-color: var(--primary); }
.${X}kies button:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${X}kies button[aria-pressed="true"] { background: #e1eaff; border-color: #6d92ec; color: #00288e; font-weight: 700; }
/* 3 stapknoppen */
.${X}stap { position: relative; flex: none; width: 44px; height: 44px; padding: 0; border: 1px solid var(--outline); border-radius: 10px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-size: 1.3rem; line-height: 1; cursor: pointer; overflow: hidden; transition: transform .2s cubic-bezier(.2,.8,.2,1), background-color .2s; }
.${X}stap:hover { background: var(--surface-low); }
.${X}stap:active { transform: scale(.94); }
.${X}stap:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${N}input.${X}stappen { text-align: center; flex: 1 1 5rem; max-width: 8rem; font-size: 1.05rem; }
/* 4 segmenten */
.${X}seg { display: inline-flex; align-items: center; gap: 0; min-height: 46px; padding: 0 6px; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-low); transition: border-color .2s, box-shadow .2s; width: fit-content; max-width: 100%; }
.${X}seg:focus-within { border-color: var(--secondary); box-shadow: 0 0 0 2px #cfdcfb; }
.${X}segin { width: 44px; min-width: 0; min-height: 44px; padding: 0; border: 0; border-radius: 4px; background: transparent; color: var(--on-surface); font: inherit; font-size: 1.15rem; font-variant-numeric: tabular-nums; text-align: center; caret-color: var(--primary); }
.${X}segin:focus { outline: none; background: #e1eaff; }
.${X}segin::placeholder { color: var(--on-surface-variant); opacity: .7; font-size: .9rem; }
.${X}dubbel { color: var(--on-surface-variant); font-size: 1.15rem; padding: 0 1px; }
/* 5 dagbalk */
.${X}balk { position: relative; height: 10px; margin: 14px 0 4px; border-radius: 999px; background: var(--surface-container); overflow: hidden; }
.nw-tijdveld-direct .${X}balk span { transition: none; }
.${X}balk span { position: absolute; inset: 0; border-radius: inherit; background: linear-gradient(90deg, #6d92ec, #316bf3); transform-origin: left; transform: translateX(calc(var(--s, 0) * 100%)) scaleX(var(--l, 0)); transition: transform .5s cubic-bezier(.2,.8,.2,1); }
.${X}uren { display: flex; justify-content: space-between; margin: 0; padding: 0; list-style: none; font-size: .7rem; color: var(--on-surface-variant); font-variant-numeric: tabular-nums; }
.${X}balktekst { margin: 8px 0 0; font-size: .85rem; }
.${X}balktekst strong { font-variant-numeric: tabular-nums; }
/* 6 uitgesproken tijd */
.${X}zin { margin: 8px 0 0; min-height: 1.4em; font-size: .95rem; color: var(--primary); font-weight: 600; transition: opacity .25s; }
.${X}zin:empty::before { content: "Vul een tijd in; hier staat hoe u hem uitspreekt."; font-weight: 400; color: var(--on-surface-variant); }
/* 7 volgende uitvoering */
.${X}volg { margin: 10px 0 0; padding: 10px 12px; border: 1px solid var(--info-rand); border-radius: 10px; background: var(--info-vlak); color: var(--info-tekst); font-size: .88rem; }
.${X}volg p { margin: 0; }
.${X}volg p + p { margin-top: 2px; font-size: .78rem; opacity: .85; }
.${X}volg strong { font-variant-numeric: tabular-nums; }
/* 8 dagdeel */
.${X}dd { position: relative; flex: none; display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 12px 0 8px; border: 1px solid #c3d3f8; border-radius: 999px; background: #f3f6ff; color: #00288e; font-size: .82rem; font-weight: 700; }
.${X}ikoon { position: relative; width: 26px; height: 26px; flex: none; }
.${X}zon, .${X}maan { position: absolute; inset: 0; width: 26px; height: 26px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; transition: transform .5s cubic-bezier(.2,.8,.2,1), opacity .4s; }
.${X}zon { opacity: 0; transform: rotate(-60deg) scale(.5); }
.${X}maan { opacity: 0; transform: rotate(40deg) scale(.5); }
[data-dd="ochtend"] .${X}zon, [data-dd="middag"] .${X}zon, [data-dd="nacht"] .${X}maan, [data-dd="avond"] .${X}maan { opacity: 1; transform: none; }
@media (max-width: 520px) { .${X}vol .${N}input { max-width: none; } .${X}vol .${N}rij { flex-wrap: wrap; } }
@media (prefers-reduced-motion: reduce) { .${X}uurwijzer, .${X}minuutwijzer, .${X}balk span, .${X}zon, .${X}maan, .${X}kies button, .${X}stap, .${X}seg { transition: none; } }
`;

export const js = `(() => {
  const NU = 8 * 60 + 18; // voorbeeldmoment van de demo: 08:18
  const ONGELDIG = ${JSON.stringify(ONGELDIG)};
  const p2 = (n) => String(n).padStart(2, "0");
  const naarMin = (s) => { const m = /^(\\d{1,2}):(\\d{2})$/.exec(String(s).trim()); if (!m) return null; const h = +m[1], mi = +m[2]; return h < 24 && mi < 60 ? h * 60 + mi : null; };
  const naarTekst = (n) => p2(Math.floor(n / 60)) + ":" + p2(n % 60);
  const delen = (v) => ({ u: v.querySelector("[data-tv-u]"), m: v.querySelector("[data-tv-m]"), t: v.querySelector("[data-tv]") });
  const lees = (v) => {
    const d = delen(v);
    if (d.t) return d.t.value.trim();
    const u = d.u.value.trim(), m = d.m.value.trim();
    if (!u && !m) return "";
    return u && m ? u.padStart(2, "0") + ":" + m.padStart(2, "0") : "!";
  };
  const schrijf = (v, s) => {
    const d = delen(v), n = naarMin(s);
    if (d.t) { d.t.value = s; return; }
    d.u.value = n === null ? "" : p2(Math.floor(n / 60)); d.m.value = n === null ? "" : p2(n % 60);
  };
  const grens = (v, naam) => { const n = naarMin(v.dataset[naam] || ""); return n; };
  const zetFout = (v, tekst) => {
    const d = delen(v), f = v.querySelector("[data-tv-fout]");
    [d.t, d.u, d.m].forEach((i) => { if (i) { if (tekst) i.setAttribute("aria-invalid", "true"); else i.removeAttribute("aria-invalid"); } });
    if (f) { f.textContent = tekst; f.hidden = !tekst; }
  };
  const toets = (v, afronden) => {
    const s = lees(v);
    let fout = "";
    if (s === "") { if (afronden && v.hasAttribute("data-tv-verplicht")) fout = "Vul een tijdstip in als uu:mm, bijvoorbeeld 09:30."; }
    else {
      const n = naarMin(s);
      if (n === null) fout = afronden || s.length >= 5 ? ONGELDIG : "";
      else {
        const lo = grens(v, "min"), hi = grens(v, "max");
        if ((lo !== null && n < lo) || (hi !== null && n > hi)) fout = "Kies een tijdstip tussen " + naarTekst(lo ?? 0) + " en " + naarTekst(hi ?? 1439) + ".";
      }
    }
    zetFout(v, fout);
    return fout === "";
  };
  const dagdeel = (n) => (n < 360 ? "nacht" : n < 720 ? "ochtend" : n < 1080 ? "middag" : "avond");
  const namen = ["twaalf", "één", "twee", "drie", "vier", "vijf", "zes", "zeven", "acht", "negen", "tien", "elf"];
  const getal = ["", "een", "twee", "drie", "vier", "vijf", "zes", "zeven", "acht", "negen", "tien", "elf", "twaalf", "dertien", "veertien"];
  const uitspraak = (n) => {
    const h = Math.floor(n / 60), m = n % 60, naam = (x) => namen[x % 12];
    let t;
    if (m === 0) t = naam(h) + " uur";
    else if (m === 15) t = "kwart over " + naam(h);
    else if (m === 30) t = "half " + naam(h + 1);
    else if (m === 45) t = "kwart voor " + naam(h + 1);
    else if (m < 15) t = getal[m] + " over " + naam(h);
    else if (m < 30) t = getal[30 - m] + " voor half " + naam(h + 1);
    else if (m < 45) t = getal[m - 30] + " over half " + naam(h + 1);
    else t = getal[60 - m] + " voor " + naam(h + 1);
    return t + " 's " + { nacht: "nachts", ochtend: "ochtends", middag: "middags", avond: "avonds" }[dagdeel(n)];
  };
  const duur = (min) => { const h = Math.floor(min / 60), m = min % 60; const a = h ? h + " uur" : ""; const b = m ? m + (m === 1 ? " minuut" : " minuten") : ""; return a && b ? a + " en " + b : a || b || "0 minuten"; };
  const dichtbij = (vorig, doel) => vorig + (((doel - vorig + 540) % 360) - 180);
  const bijwerken = (v) => {
    const n = naarMin(lees(v));
    if (!v._klaar) { v.classList.add("nw-tijdveld-direct"); }
    if (v.querySelector("[data-tv-klok]") && n !== null) {
      const ha = dichtbij(v._ha ?? 0, ((n / 60) % 12) * 30), ma = dichtbij(v._ma ?? 0, (n % 60) * 6);
      v._ha = ha; v._ma = ma;
      v.style.setProperty("--tv-ha", ha.toFixed(1) + "deg"); v.style.setProperty("--tv-ma", ma.toFixed(1) + "deg");
    }
    const z = v.querySelector("[data-tv-uitleg]");
    if (z) z.textContent = n === null ? "" : uitspraak(n);
    const dd = v.querySelector("[data-tv-dagdeel]");
    if (dd) { const naam = n === null ? "" : dagdeel(n); if (naam) dd.dataset.dd = naam; else delete dd.dataset.dd; const t = dd.querySelector("[data-tv-ddtekst]"); if (t) t.textContent = naam ? naam[0].toUpperCase() + naam.slice(1) : "Dagdeel"; }
    const vg = v.querySelector("[data-tv-volgende]");
    if (vg) {
      const a = vg.querySelector("[data-tv-v1]"), b = vg.querySelector("[data-tv-v2]");
      if (n === null) { a.textContent = "Vul een tijdstip in om de eerstvolgende uitvoering te zien."; b.textContent = ""; }
      else { const wacht = (n - NU + 1440) % 1440 || 1440; a.innerHTML = "Eerstvolgende uitvoering: " + (n > NU ? "vandaag" : "morgen") + " om <strong>" + naarTekst(n) + "</strong>"; b.textContent = "Over " + duur(wacht) + " (voorbeeldmoment: nu is het " + naarTekst(NU) + ")."; }
    }
    v.querySelectorAll("[data-tv-kies]").forEach((k) => { k.setAttribute("aria-pressed", String(naarMin(k.dataset.tvKies) === n && n !== null)); });
    const g = v.closest("[data-tv-groep]");
    if (g) balk(g);
    if (!v._klaar) { void v.offsetWidth; v.classList.remove("nw-tijdveld-direct"); v._klaar = true; }
  };
  const balk = (g) => {
    const van = g.querySelector('[data-tv-rol="van"]'), tot = g.querySelector('[data-tv-rol="tot"]'), bar = g.querySelector("[data-tv-balk]");
    if (!van || !tot || !bar) return;
    if (!g._k) g.classList.add("nw-tijdveld-direct");
    const a = naarMin(lees(van)), b = naarMin(lees(tot)), s = bar.querySelectorAll("span"), t = g.querySelector("[data-tv-balktekst]");
    let l1 = 0, s1 = 0, l2 = 0;
    if (a !== null && b !== null) {
      if (a < b) { s1 = a / 1440; l1 = (b - a) / 1440; } else if (a > b) { s1 = a / 1440; l1 = (1440 - a) / 1440; l2 = b / 1440; }
    }
    s[0].style.setProperty("--s", s1); s[0].style.setProperty("--l", l1); s[1].style.setProperty("--s", 0); s[1].style.setProperty("--l", l2);
    if (t) t.innerHTML = a === null || b === null ? "Vul beide tijden in om de stille uren te zien." : a === b ? "Begin en einde zijn gelijk: er zijn geen stille uren." : "Stil van <strong>" + naarTekst(a) + "</strong> tot <strong>" + naarTekst(b) + "</strong> (" + duur((b - a + 1440) % 1440) + ").";
    if (!g._k) { void g.offsetWidth; g.classList.remove("nw-tijdveld-direct"); g._k = true; }
  };
  const stapGrootte = (v) => Math.max(1, +v.dataset.stap || 15);
  const stappen = (v, doel, richting, groot) => {
    const d = delen(v);
    if (d.t) {
      const lo = grens(v, "min"), hi = grens(v, "max"), n = naarMin(lees(v));
      let nieuw;
      if (n === null) nieuw = richting > 0 ? (lo ?? 0) : (hi ?? 1440 - stapGrootte(v));
      else { nieuw = n + richting * (groot || stapGrootte(v)); if (lo !== null || hi !== null) nieuw = Math.min(hi ?? 1439, Math.max(lo ?? 0, nieuw)); else nieuw = (nieuw + 1440) % 1440; }
      schrijf(v, naarTekst(nieuw));
    } else {
      const eenheid = doel === d.u ? 24 : 60, stap = doel === d.u ? 1 : stapGrootte(v);
      const nu = parseInt(doel.value, 10);
      doel.value = p2((((isNaN(nu) ? (richting > 0 ? -stap : 0) : nu) + richting * stap) % eenheid + eenheid) % eenheid);
    }
    toets(v, true); bijwerken(v);
  };
  const veldVan = (el) => (el.closest ? el.closest("[data-tv-veld]") : null);

  document.querySelectorAll("[data-tv-veld]").forEach(bijwerken);
  document.querySelectorAll("[data-tv-groep]").forEach(balk);

  document.addEventListener("input", (e) => {
    const el = e.target, v = veldVan(el);
    if (!v || !(el instanceof HTMLInputElement)) return;
    const wis = String(e.inputType || "").startsWith("delete");
    if (el.hasAttribute("data-tv")) {
      const pl = /^\\s*(\\d{1,2}):(\\d{0,2})\\s*$/.exec(el.value);
      let d = (pl ? pl[1].padStart(2, "0") + pl[2] : el.value).replace(/\\D/g, "").slice(0, 4);
      if (!wis && d.length === 1 && +d > 2) d = "0" + d;
      el.value = d.length > 2 || (d.length === 2 && !wis) ? d.slice(0, 2) + ":" + d.slice(2) : d;
    } else if (el.hasAttribute("data-tv-u") || el.hasAttribute("data-tv-m")) {
      el.value = el.value.replace(/\\D/g, "").slice(0, 2);
      if (!wis && el.hasAttribute("data-tv-u") && el.value.length === 2) { const m = delen(v).m; m.focus({ preventScroll: true }); m.select(); }
    } else return;
    if (v.querySelector("[aria-invalid]")) toets(v, false);
    bijwerken(v);
  });
  document.addEventListener("focusout", (e) => {
    const v = veldVan(e.target);
    if (!v || !(e.target instanceof HTMLInputElement)) return;
    if (v.hasAttribute("data-tv-seg") && e.relatedTarget && v.contains(e.relatedTarget)) return;
    toets(v, true); bijwerken(v);
  });
  document.addEventListener("keydown", (e) => {
    const el = e.target, v = veldVan(el);
    if (!v || !(el instanceof HTMLInputElement) || el.disabled) return;
    if (e.key === "ArrowUp" || e.key === "ArrowDown") { e.preventDefault(); stappen(v, el, e.key === "ArrowUp" ? 1 : -1); }
    else if ((e.key === "PageUp" || e.key === "PageDown") && el.hasAttribute("data-tv")) { e.preventDefault(); stappen(v, el, e.key === "PageUp" ? 1 : -1, 60); }
    else if (e.key === "Enter") { toets(v, true); bijwerken(v); }
    else if (e.key === "Backspace" && el.hasAttribute("data-tv-m") && el.value === "") { const u = delen(v).u; u.focus({ preventScroll: true }); }
    else if (e.key === ":" && el.hasAttribute("data-tv-u")) { e.preventDefault(); const m = delen(v).m; m.focus({ preventScroll: true }); m.select(); }
  });
  document.addEventListener("click", (e) => {
    const k = e.target.closest ? e.target.closest("[data-tv-kies],[data-tv-stapknop]") : null;
    if (!k) return;
    const v = veldVan(k);
    if (!v) return;
    if (k.hasAttribute("data-tv-kies")) { schrijf(v, k.dataset.tvKies); toets(v, true); bijwerken(v); }
    else stappen(v, delen(v).t, +k.dataset.tvStapknop);
  });
})();`;

export const sectie = {
  titel: "Tijdveld",
  doel: "Invoer van een tijdstip (uu:mm) in vaste 24-uursnotatie, met eigen controle op een geldige tijd en op een toegestaan bereik. In de schermen nog een native `type=\"time\"` in 5 bestanden: web 3 bestanden (4 velden) via het bestaande `Invoerveld` met `type=\"time\"`, mobiel 2 bestanden met een los input-element (apps/web/src/paginas/BoekhoudbotPagina.tsx, apps/web/src/paginas/GeplandeAiTakenPagina.tsx, apps/web/src/paginas/MeldingsinstellingenPagina.tsx, apps/mobiel/src/Instellingen.tsx, apps/mobiel/src/Scannen.tsx), waarvan de weergave van de browser en het besturingssysteem afhangt (niet waargenomen).",
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/Tijdveld.tsx",
  exports: ["Tijdveld"],
  props: [
    ["label", "string", "Zichtbaar label (zoals Invoerveld)."],
    ["waarde / onWijzig", "string / (tekst) => void", "Tekst in het veld; tijdens het typen gemaskeerd tot `uu:mm`, bij verlaten genormaliseerd (`930` → `09:30`)."],
    ["onGelezen", "(GelezenTijd) => void", "Na verlaten: `{ ok, tijd, minuten }` of de reden (`leeg`, `vorm`, `bestaat_niet`)."],
    ["min / max", "string ('uu:mm')", "Bereik (grenzen inbegrepen); daarbuiten de melding *Kies een tijd tussen … en …*."],
    ["stap", "number (minuten)", "Pijl omhoog/omlaag (standaard 15, eerst naar het rasterpunt); PageUp/PageDown een uur; begrensd door min/max."],
    ["hulptekst / fout / …Invoerveld-props", "…", "Zoals Invoerveld; `fout` van buiten wint van de eigen melding. Bewust geen `type=\"time\"` (AM/PM per besturingssysteem)."],
  ],
  staten: [
    staat("Leeg", tv("Tijdstip", { besch: "Altijd 24-uursnotatie, bijvoorbeeld 09:30." }), "Placeholder *uu:mm*; het toetsenbord op een telefoon is numeriek (`inputmode=numeric`). Geen AM/PM, onafhankelijk van de browser."),
    staat("Ingevuld", tv("Tijdstip", { w: "09:30", besch: "Altijd 24-uursnotatie, bijvoorbeeld 09:30." }), "Probeer het: typ `1745` en het veld maakt er `17:45` van; pijl omhoog of omlaag stapt per kwartier."),
    staat("Ongeldige tijd", tv("Tijdstip", { w: "25:70", fout: ONGELDIG }), "Rode rand plus tekst met een voorbeeld, nooit alleen kleur; `aria-invalid=true` en `aria-describedby` naar de melding. Verlaat het veld om de controle te zien."),
    staat("Buiten bereik", tv("Tijdstip", { w: "21:15", min: "07:00", max: "18:00", fout: BUITEN("07:00", "18:00"), besch: "Kantooruren: 07:00 tot 18:00." }), "De tijd is geldig maar valt buiten `min` en `max`; de melding noemt de grenzen. Pas de tijd aan en de fout verdwijnt direct."),
    staat("Uitgeschakeld", tv("Tijdstip", { w: "09:30", uit: true, besch: "Alleen beschikbaar als de dagelijkse controle aan staat." }), "Gedempt en niet focusbaar; de waarde blijft leesbaar en de reden staat erbij."),
    staat("Bediening met het toetsenbord", tv("Eerste uitvoering", { w: "08:45", stap: 15 }) + `<p class="${N}toets"><kbd>↑</kbd> <kbd>↓</kbd> een kwartier, <kbd>PgUp</kbd> <kbd>PgDn</kbd> een uur, <kbd>Enter</kbd> controleert.</p>`, "Zonder muis te bedienen; de stap is instelbaar (`stap`). Met `min` en `max` stopt het stappen bij de grens."),
    staat("Stille uren (twee velden)", `<div class="${N}paar" data-tv-groep>${tv("Van", { w: "22:00", rol: "van" })}${tv("Tot", { w: "07:00", rol: "tot" })}</div>`, "Zoals in de meldingsinstellingen: een begin en een einde bij elkaar; een einde vóór het begin betekent dat het over middernacht loopt."),
    staat("Smal scherm (320 px)", `<div class="${N}smal"><div class="${N}paar" data-tv-groep>${tv("Van", { w: "22:00", rol: "van" })}${tv("Tot", { w: "07:00", rol: "tot" })}</div></div>`, "Volle breedte van de kolom met een raakdoel van 44 px; vanaf ongeveer 520 px breed wordt het veld smal (circa 8 tekens)."),
  ],
  verbeterpunten: [
    "Voorstel: een eigen component of een tijdmodus in `Invoerveld` (de afweging staat open; het web gebruikt `Invoerveld` al 3 keer). Eén component vervangt 5 losse `type=\"time\"`-velden waarvan de weergave per browser en apparaat verschilt (AM/PM, kiezer, volgorde); het product toont overal dezelfde 24-uursnotatie (I10).",
    "Controle op een geldige tijd en op `min`/`max` met een melding die de grenzen noemt, wordt eenmalig goed gebouwd in plaats van per scherm te ontbreken.",
    "Label, hulptekst en fout zijn altijd gekoppeld (`for`, `aria-describedby`, `aria-invalid`), met toetsenbordbediening (pijlen, PageUp/PageDown) en een numeriek toetsenbord op de telefoon.",
  ],
};

const vol = (h, extra = "") => `<div class="${X}vol ${extra}">${h}</div>`;
const knoppen = (tijden) => `<div class="${X}kies" role="group" aria-label="Snelkeuze tijdstip">${tijden.map((t) => `<button type="button" data-tv-kies="${t}" aria-pressed="false">${t}</button>`).join("")}</div>`;

export const varianten = [
  variant("Klokwijzers", vol(tv("Tijdstip", { w: "09:30", pre: X, besch: "De wijzers volgen wat u typt.", na: klokje })), "Een klein klokje naast het veld: uur- en minuutwijzer draaien vloeiend naar de ingevoerde tijd, de kortste weg. Alleen een hulp; de waarde staat altijd als tekst."),
  variant("Snelkeuze", vol(tv("Tijdstip", { w: "09:00", pre: X, onder: knoppen(["07:00", "09:00", "12:00", "17:00", "22:00"]) })), "Vaste tijden als knoppen onder het veld; de gekozen tijd staat ingedrukt (`aria-pressed`). Handig voor een dagelijkse taak: een tik in plaats van typen."),
  variant("Stapknoppen", vol(tv("Eerste uitvoering", { w: "08:45", pre: X, stap: 15, inCls: `${X}stappen`, voor: `<button type="button" class="${X}stap" data-im-rimpel data-tv-stapknop="-1" aria-label="15 minuten eerder">&minus;</button>`, na: `<button type="button" class="${X}stap" data-im-rimpel data-tv-stapknop="1" aria-label="15 minuten later">+</button>` }), `${X}kaart`), "Min en plus van 44 px aan weerszijden stappen per kwartier, handig met een duim op een telefoon. De rimpel toont de tik; pijlen op het toetsenbord doen hetzelfde."),
  variant("Uren en minuten apart", vol(seg("Tijdstip", { u: "09", m: "30", stap: 5, besch: "Na twee cijfers springt de cursor naar de minuten." })), "Twee vakken in één kader met een vaste dubbele punt: de uren en minuten kunnen niet door elkaar raken. Pijl omhoog en omlaag stappen in uren of per vijf minuten."),
  variant("Dagbalk stille uren", vol(`<div class="${N}paar" data-tv-groep>${tv("Van", { w: "22:00", pre: X, rol: "van" })}${tv("Tot", { w: "07:00", pre: X, rol: "tot" })}<div style="grid-column:1/-1"><div class="${X}balk" data-tv-balk aria-hidden="true"><span></span><span></span></div><ol class="${X}uren" aria-hidden="true"><li>00</li><li>06</li><li>12</li><li>18</li><li>24</li></ol><p class="${X}balktekst" data-tv-balktekst aria-live="polite"></p></div></div>`, `${X}kaart`), "Een etmaalbalk laat zien wanneer de stille uren lopen, ook over middernacht. De balk beweegt mee met de velden; de zin eronder zegt hetzelfde in woorden."),
  variant("Uitgesproken tijd", vol(tv("Tijdstip", { w: "09:30", pre: X, onder: `<p class="${X}zin" data-tv-uitleg aria-live="polite"></p>` })), "Onder het veld staat de tijd zoals een mens hem zegt (*half tien 's ochtends*). Dat vangt een verwisseling van 09:30 en 21:30 op nog voordat u opslaat."),
  variant("Volgende uitvoering", vol(tv("Tijdstip van de dagelijkse controle", { w: "09:30", pre: X, onder: `<div class="${X}volg" data-tv-volgende aria-live="polite"><p data-tv-v1></p><p data-tv-v2></p></div>` }), `${X}kaart`), "Het veld rekent door wanneer de taak voor het eerst loopt (vandaag of morgen, en over hoeveel uur). Het voorbeeldmoment staat vast op 08:18, zodat u het effect kunt nalopen. De taak stelt alleen voor; een mens bevestigt."),
  variant("Dagdeel", vol(tv("Tijdstip", { w: "09:30", pre: X, na: `<div class="${X}dd" data-tv-dagdeel data-dd="ochtend"><span class="${X}ikoon">${zon}${maan}</span><span data-tv-ddtekst>Ochtend</span></div>` })), "Een zon of maan en het dagdeel (ochtend, middag, avond, nacht) naast het veld; de ene kruist zacht over in de andere. Het icoon is een hulp en staat nooit alleen: de tekst noemt het dagdeel."),
];
