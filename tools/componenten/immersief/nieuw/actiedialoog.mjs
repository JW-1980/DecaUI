// Kandidaat-component Actiedialoog: een dialoog met Annuleren en een primaire of gevaar-knop, een bezig-toestand die
// sluiten blokkeert en een foutregel na een mislukte handeling. Ontwerpverkenning (status ONTWERP), geen
// implementatie in packages/ui (CLAUDE.md §2.1). De demo's in de varianten voeren niets uit en verzenden niets (I7):
// na een korte wachttijd tonen zij alleen een uitkomst.
import { variant, staat } from "../runtime.mjs";

const P = "nw-actiedialoog-";
const X = "im-x-actiedialoog-";

const SPIN = `<span class="${P}spin" aria-hidden="true"></span>`;

/** Statische dialoog voor de toestanden (zelfde opbouw als de sectie Dialoog, plus voet met bezig en fout). */
const dlg = ({ id, titel, tekst = "", body = "", knoppen, sluitUit = false, bezig = false, cls = "" }) =>
  `<div class="dialog ${P}dlg ${cls}" role="dialog" aria-labelledby="${id}-t"${tekst ? ` aria-describedby="${id}-o"` : ""}${bezig ? ' aria-busy="true"' : ""}>
  <div class="dialog-head"><div class="${P}kop"><h4 id="${id}-t">${titel}</h4>${tekst ? `<p class="muted" id="${id}-o">${tekst}</p>` : ""}</div><button type="button" class="icon-btn" aria-label="Sluiten"${sluitUit ? " disabled" : ""}>×</button></div>
  ${body ? `<div class="dialog-body">${body}</div>` : ""}<div class="dialog-foot ${P}voet">${knoppen}</div></div>`;

const fout = (titel, tekst) => `<div class="alert alert-kritiek ${P}fout" role="alert"><strong>${titel}</strong><p>${tekst}</p></div>`;

/* -------------------------------------------------- interactieve demo voor de varianten */
// Een demo is een element met data-ad; het script zet data-stand (klaar, bezig, fout, gelukt, dicht).
const demo = ({ cls = "", data = {}, inhoud, heropen = "Venster opnieuw openen" }) =>
  `<div class="${X}demo ${cls}" data-ad data-stand="klaar" ${Object.entries(data)
    .map(([k, v]) => `data-${k}="${v}"`)
    .join(" ")}>${inhoud}<button type="button" class="btn btn-secondary ${X}heropen" data-ad-open hidden>${heropen}</button></div>`;

/** Interactieve dialoog. `extra` komt in de body; `knop` is de bevestigknop. */
const ddlg = ({ id, titel, tekst = "", extra = "", knop, annuleer = "Annuleren", cls = "", klaar = "Klaar." }) =>
  `<div class="dialog ${P}dlg ${X}dlg ${cls}" role="dialog" tabindex="-1" aria-labelledby="${id}-t"${tekst ? ` aria-describedby="${id}-o"` : ""} aria-busy="false" data-ad-dlg>
  <span class="${X}lijn" aria-hidden="true"><span></span></span>
  <div class="dialog-head"><div class="${P}kop"><h4 id="${id}-t">${titel}</h4>${tekst ? `<p class="muted" id="${id}-o">${tekst}</p>` : ""}</div><button type="button" class="icon-btn" aria-label="Sluiten" data-ad-sluit>×</button></div>
  <div class="dialog-body ${X}body${extra ? "" : ` ${X}leeg`}">${extra}
    <div class="alert alert-kritiek ${P}fout ${X}fout" role="alert" data-ad-fout hidden><strong>De actie is niet gelukt.</strong><p data-ad-fouttekst></p></div>
    <p class="${X}klaar" data-ad-klaar><span class="${X}vink" aria-hidden="true"></span><span>${klaar}</span></p>
    <p class="${X}status" role="status" data-ad-status></p>
  </div>
  <div class="dialog-foot ${P}voet"><button type="button" class="btn btn-secondary" data-ad-annuleer><span class="${X}a-std">${annuleer}</span><span class="${X}a-klaar">Sluiten</span></button>${knop}</div></div>`;

const bevestig = ({ label, gevaar = false, extra = "", uit = false, attrs = "" }) =>
  `<button type="button" class="btn ${gevaar ? "btn-danger" : "btn-primary"} ${X}bev" data-ad-bevestig${uit ? " disabled" : ""} ${attrs}>${extra}<span class="${X}spin" aria-hidden="true"></span><span data-ad-label>${label}</span></button>`;

const schetsVan = (v) => `<div class="${v}schets" aria-hidden="true"><span style="width:52%"></span><span class="${v}sblok"></span><span></span><span style="width:70%"></span><span class="${v}sblok"></span></div>`;
const schets = schetsVan(X);

/* ---------------------------------------------------------------- CSS */
export const css = `
.${P}dlg { container-type: inline-size; width: 100%; min-width: 0; max-width: 34rem; text-align: left; }
.${P}kop { min-width: 0; }
.${P}kop h4 { overflow-wrap: break-word; }
.${P}kop p { margin: 4px 0 0; font-size: .86rem; }
.${P}dlg .icon-btn { flex: none; margin: -8px -8px 0 0; }
.${P}dlg .icon-btn:disabled { color: var(--on-disabled); cursor: not-allowed; background: transparent; }
.${P}voet { flex-wrap: wrap; }
.${P}voet .btn { min-width: 0; }
@container (max-width: 26rem) {
  .${P}voet { flex-direction: column; align-items: stretch; }
  .${P}voet .btn { width: 100%; }
}
.${P}spin { flex: none; width: 16px; height: 16px; border: 2px solid var(--outline-variant); border-top-color: var(--primary); border-radius: 50%; animation: spin .8s linear infinite; }
.${P}fout { font-size: .86rem; }
.${P}fout p { overflow-wrap: break-word; }
.${P}velden { display: grid; gap: 12px; }
@container (min-width: 28rem) { .${P}velden { grid-template-columns: 1fr 1fr; } .${P}velden .${P}heel { grid-column: 1 / -1; } }
.${P}rust { color: var(--on-surface-variant); font-size: .8rem; margin: 10px 0 0; }
.states > .state:has(.${P}breed), .im-grid > .im-state:has(.${X}breed) { grid-column: 1 / -1; }
.${P}breed, .${X}breed .${X}dlg { margin-inline: auto; }
.${P}tel { position: relative; width: min(100%, 300px); height: 400px; margin: 0 auto; border: 1px solid var(--outline-variant); border-radius: 22px; background: var(--surface); overflow: hidden; }
.${P}tel::after { content: ""; position: absolute; inset: 0; background: rgba(11,28,48,.38); }
.${P}schets { display: grid; gap: 8px; padding: 16px 14px; }
.${P}schets > span { display: block; height: 10px; border-radius: 5px; background: var(--surface-high); }
.${P}schets > .${P}sblok { height: 54px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); }
.${P}tel .${P}dlg { z-index: 1; position: absolute; left: 0; right: 0; bottom: 0; border-radius: 16px 16px 0 0; border-width: 1px 0 0; box-shadow: 0 -10px 30px -18px rgba(11,28,48,.6); }
.${P}greep { display: block; width: 40px; height: 4px; margin: 8px auto 0; border-radius: 2px; background: var(--outline-variant); }
`
  /* ------------------------------------------------------------ varianten */ +
  `
.${X}demo { position: relative; width: 100%; min-width: 0; display: flex; flex-direction: column; align-items: center; gap: 10px; }
.${X}demo [hidden] { display: none !important; }
.${X}dlg { position: relative; outline: none; transition: transform .45s cubic-bezier(.2,.8,.2,1), opacity .35s ease; }
.${X}dlg:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${X}body { display: grid; gap: 10px; }
.${X}body.${X}leeg { padding: 0 16px; gap: 0; }
.${X}body.${X}leeg > * { margin: 12px 0; }
.${X}bev > * { pointer-events: none; }
[data-ad-vasthouden] { touch-action: none; -webkit-user-select: none; user-select: none; }
.${X}status { margin: 0; min-height: 0; color: var(--on-surface-variant); font-size: .82rem; }
.${X}status:empty { display: none; }
.${X}klaar { display: none; align-items: center; gap: 8px; margin: 0; color: var(--succes-tekst); font-weight: 600; font-size: .9rem; }
.${X}vink { position: relative; flex: none; width: 24px; height: 24px; border: 1px solid var(--succes-rand); border-radius: 50%; background: var(--succes-vlak); }
.${X}vink::after { content: ""; position: absolute; left: 8px; top: 4px; width: 5px; height: 10px; border: solid var(--succes-tekst); border-width: 0 2px 2px 0; transform: rotate(45deg); }
[data-stand="gelukt"] .${X}klaar { display: flex; animation: ${X}op .45s cubic-bezier(.2,.8,.2,1) both; }
[data-stand="gelukt"] .${X}vink::after { animation: ${X}vinkin .4s .12s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}op { from { opacity: 0; transform: translateY(6px); } }
@keyframes ${X}vinkin { from { opacity: 0; transform: rotate(45deg) scale(.4); } }
[data-stand="gelukt"] [data-ad-bevestig] { display: none; }
.${X}a-klaar, [data-stand="gelukt"] .${X}a-std { display: none; }
[data-stand="gelukt"] .${X}a-klaar { display: inline; }
.${X}bev { position: relative; overflow: hidden; isolation: isolate; }
.${X}spin { display: none; flex: none; width: 16px; height: 16px; border: 2px solid currentColor; border-right-color: transparent; border-radius: 50%; opacity: .8; }
[data-stand="bezig"] .${X}spin { display: inline-block; animation: ${X}draai .8s linear infinite; }
@keyframes ${X}draai { to { transform: rotate(360deg); } }
[data-stand="fout"] .${X}fout { animation: ${X}op .4s cubic-bezier(.2,.8,.2,1) both; }
.${X}heropen { animation: ${X}op .35s cubic-bezier(.2,.8,.2,1) both; }
.${X}lijn { display: none; }

/* 1 Voortgang in de accentlijn */
.${X}accent .${X}lijn { display: block; position: absolute; left: 0; right: 0; top: 0; height: 3px; overflow: hidden; z-index: 1; }
.${X}accent .${X}lijn > span { display: block; width: 40%; height: 100%; border-radius: 2px; background: linear-gradient(90deg, transparent, var(--secondary), #316bf3, transparent); opacity: 0; transform: translateX(-100%); }
[data-stand="bezig"] .${X}accent .${X}lijn > span { opacity: 1; animation: ${X}loop 1.1s cubic-bezier(.45,.05,.55,.95) infinite; }
@keyframes ${X}loop { from { transform: translateX(-100%); } to { transform: translateX(250%); } }
[data-stand="gelukt"] .${X}accent .${X}lijn > span { width: 100%; opacity: 1; background: var(--succes-tekst); transform: none; transition: opacity .3s; }
.${X}accent .dialog-head::after { transition: opacity .3s; }
[data-stand="bezig"] .${X}accent .dialog-head::after { opacity: .25; }

/* 2 Fout met herstel */
.${X}schok { animation: ${X}schok .42s cubic-bezier(.36,.07,.19,.97) 1; }
@keyframes ${X}schok { 20%, 60% { transform: translateX(-4px); } 40%, 80% { transform: translateX(4px); } }
.${X}herstel [data-ad-fout] { border-left-width: 4px; }

/* 3 Vasthouden */
.${X}vul { position: absolute; inset: 0; z-index: -1; background: var(--kritiek-vlak); transform: scaleX(0); transform-origin: left; transition: transform .25s ease-out; }
.${X}houdt .${X}vul { transform: scaleX(1); transition: transform var(--houd, 1200ms) linear; }
.${X}houdt { box-shadow: 0 0 0 3px var(--kritiek-vlak); }
.${X}vast .${X}body { position: relative; }
.${X}vast .${X}status { position: absolute; left: 16px; right: 16px; top: 16px; }
.${X}houdtip:has(~ .${X}status:not(:empty)) { visibility: hidden; }
.${X}houdtip { margin: 0; color: var(--on-surface-variant); font-size: .8rem; }

/* 4 Typ om te bevestigen */
.${X}typ .field { gap: 6px; }
.${X}typ code { padding: 1px 5px; border: 1px solid var(--outline-variant); border-radius: 4px; background: var(--surface-low); font-family: var(--mono); font-size: .82rem; white-space: nowrap; }
.${X}meter { position: relative; height: 3px; margin-top: -4px; border-radius: 2px; background: var(--surface-high); overflow: hidden; }
.${X}meter > span { position: absolute; inset: 0; background: linear-gradient(90deg, var(--primary), var(--secondary)); transform: scaleX(var(--deel, 0)); transform-origin: left; transition: transform .3s cubic-bezier(.2,.8,.2,1), background-color .3s; }
.${X}typ.${X}gelijk .${X}meter > span { background: var(--kritiek-tekst); }
.${X}match { margin: 0; font-size: .8rem; color: var(--on-surface-variant); }

/* 5 Wat er gaat en waarheen */
.${X}route { display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); align-items: center; gap: 8px; padding: 10px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); font-size: .82rem; }
.${X}route strong { display: block; font-size: .86rem; }
.${X}route > div { min-width: 0; }
.${X}route > div:last-child { text-align: right; }
.${X}pijl { position: relative; width: 44px; height: 2px; background: var(--outline-variant); }
.${X}pijl::before { content: ""; position: absolute; inset: 0; background: var(--secondary); transform: scaleX(0); transform-origin: left top; transition: transform .5s cubic-bezier(.2,.8,.2,1); }
.${X}pijl::after { content: ""; position: absolute; right: -1px; top: -4px; width: 8px; height: 8px; border: solid var(--outline-variant); border-width: 2px 2px 0 0; transform: rotate(45deg); transition: border-color .3s .3s; }
.${X}verzend:has(input:checked) .${X}pijl::before { transform: scale(1); }
.${X}verzend:has(input:checked) .${X}pijl::after { border-color: var(--secondary); }
.${X}sha { margin: 0; font-family: var(--mono); font-size: .76rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.${X}vinkregel { display: flex; align-items: flex-start; gap: 10px; min-height: 44px; font-size: .86rem; cursor: pointer; }
.${X}vinkregel input { flex: none; width: 20px; height: 20px; margin: 2px 0 0; accent-color: var(--primary); }
@container (max-width: 22rem) { .${X}route { grid-template-columns: 1fr; } .${X}route > div:last-child { text-align: left; } .${X}pijl { width: 2px; height: 22px; margin-left: 14px; } .${X}pijl::before { transform: scaleY(0); } .${X}pijl::after { right: auto; top: auto; left: -4px; bottom: 0; transform: rotate(135deg); } }

/* 6 Focusspoor */
.${X}ring { position: absolute; left: 0; top: 0; z-index: 3; border: 2px solid var(--secondary); border-radius: 8px; box-shadow: 0 0 0 4px rgba(0,81,213,.14); pointer-events: none; opacity: 0; transition: transform .35s cubic-bezier(.2,.8,.2,1), opacity .25s; }
.${X}spoor:focus-within .${X}ring { opacity: 1; }
.${X}spoor .${X}dlg :focus-visible { outline-color: transparent; }
.${X}nr { position: absolute; top: -7px; right: -7px; z-index: 2; display: grid; place-items: center; width: 18px; height: 18px; border-radius: 50%; background: var(--surface-container); color: var(--primary); font-size: .64rem; font-weight: 700; border: 1px solid var(--outline-variant); pointer-events: none; }
.${X}nr::before { content: attr(data-nr); }
.${X}spoor .icon-btn, .${X}spoor .btn { position: relative; overflow: visible; }

/* 7 en 8 Telefoon */
.${X}tel { position: relative; width: min(100%, 300px); height: 430px; border: 1px solid var(--outline-variant); border-radius: 22px; background: var(--surface); overflow: hidden; }
.${X}schets { align-self: stretch; display: grid; gap: 8px; padding: 16px 14px; }
.${X}schets > span { display: block; height: 10px; border-radius: 5px; background: var(--surface-high); }
.${X}schets > .${X}sblok { height: 54px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); }
.${X}tel .${X}heropen { position: absolute; left: 14px; right: 14px; bottom: 16px; }
.${X}deklaag { position: absolute; inset: 0; background: rgba(11,28,48,.38); transition: opacity .35s; }
.${X}blad .${X}dlg { position: absolute; left: 0; right: 0; bottom: 0; max-width: none; border-radius: 16px 16px 0 0; border-width: 1px 0 0; box-shadow: 0 -10px 30px -18px rgba(11,28,48,.6); animation: ${X}blad .5s cubic-bezier(.2,.8,.2,1) both; }
.${X}blad .${X}deklaag { animation: ${X}vaag .4s ease both; }
@keyframes ${X}blad { from { transform: translateY(100%); } }
@keyframes ${X}vaag { from { opacity: 0; } }
[data-stand="dicht"] .${X}deklaag { opacity: 0; }
[data-stand="bezig"] .${X}greep { opacity: .35; }
.${X}greep { display: block; width: 40px; height: 4px; margin: 8px auto 0; border-radius: 2px; background: var(--outline-variant); transition: opacity .3s; }
.${X}vol .${X}dlg { position: absolute; inset: 0; max-width: none; display: flex; flex-direction: column; border: 0; border-radius: 0; box-shadow: none; animation: ${X}vol .45s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}vol { from { opacity: 0; transform: translateY(24px); } }
.${X}vol .dialog-head { flex-direction: row-reverse; justify-content: flex-end; align-items: center; padding: 6px 12px; }
.${X}vol .dialog-head .icon-btn { margin: 0; }
.${X}vol .${X}body { flex: 1; overflow: auto; align-content: start; }
.${X}vol .dialog-foot { background: var(--surface-lowest); }
.${X}vol [data-ad-bevestig]:not(:disabled) { animation: ${X}aan .45s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}aan { from { transform: scale(.97); opacity: .7; } }
.${X}vol .hint { margin-top: 2px; }
`;

/* ---------------------------------------------------------------- JS */
export const js = `(() => {
  const X = "${X}";
  const timers = new WeakMap();
  const kan = (root) => {
    const moet = root.querySelector("[data-ad-moet]");
    if (moet && moet.value.trim().toUpperCase() !== moet.dataset.adMoet.toUpperCase()) return false;
    const vink = root.querySelector("[data-ad-vink]");
    if (vink && !vink.checked) return false;
    for (const v of root.querySelectorAll("[data-ad-verplicht]")) if (!v.value.trim()) return false;
    return true;
  };
  const dlgVan = (root) => root.querySelector("[data-ad-dlg]");
  function zet(root, stand) {
    root.dataset.stand = stand;
    const dlg = dlgVan(root);
    const bezig = stand === "bezig";
    dlg.hidden = stand === "dicht";
    dlg.setAttribute("aria-busy", bezig ? "true" : "false");
    root.querySelector("[data-ad-open]").hidden = stand !== "dicht";
    for (const b of root.querySelectorAll("[data-ad-annuleer], [data-ad-sluit]")) b.disabled = bezig;
    for (const v of root.querySelectorAll("[data-ad-veld]")) v.disabled = bezig || stand === "gelukt";
    const bev = root.querySelector("[data-ad-bevestig]");
    bev.disabled = bezig || !kan(root);
    const lab = root.querySelector("[data-ad-label]");
    lab.textContent = bezig ? root.dataset.bezigknop : stand === "fout" && root.dataset.opnieuw ? root.dataset.opnieuw : root.dataset.knop;
    const f = root.querySelector("[data-ad-fout]");
    if (f) {
      f.hidden = stand !== "fout";
      f.querySelector("[data-ad-fouttekst]").textContent = stand === "fout" ? root.dataset.fout : "";
    }
    const s = root.querySelector("[data-ad-status]");
    s.textContent = bezig ? root.dataset.bezig : "";
  }
  function reset(root) {
    clearTimeout(timers.get(root));
    delete root.dataset.gefaald;
    for (const v of root.querySelectorAll("input")) {
      if (v.type === "checkbox") v.checked = false; else v.value = v.defaultValue;
    }
    meter(root);
    zet(root, "klaar");
  }
  function meter(root) {
    const moet = root.querySelector("[data-ad-moet]");
    if (!moet) return;
    const doel = moet.dataset.adMoet.toUpperCase(), w = moet.value.trim().toUpperCase();
    let n = 0;
    while (n < w.length && n < doel.length && w[n] === doel[n]) n++;
    const gelijk = w === doel;
    if (w.length > n) n = Math.max(0, n - (w.length - n));
    root.querySelector("." + X + "meter").style.setProperty("--deel", String(n / doel.length));
    root.querySelector("." + X + "typ").classList.toggle(X + "gelijk", gelijk);
    const m = root.querySelector("[data-ad-match]");
    m.textContent = gelijk ? "Komt overeen. De knop is nu beschikbaar." : w ? "Komt nog niet overeen." : "";
  }
  function start(root) {
    if (root.dataset.stand === "bezig" || !kan(root)) return;
    zet(root, "bezig");
    dlgVan(root).focus({ preventScroll: true });
    clearTimeout(timers.get(root));
    timers.set(root, setTimeout(() => {
      if (root.dataset.uitkomst === "fout-eerst" && !root.dataset.gefaald) {
        root.dataset.gefaald = "1";
        zet(root, "fout");
        const d = dlgVan(root);
        d.classList.remove(X + "schok");
        void d.offsetWidth;
        d.classList.add(X + "schok");
        root.querySelector("[data-ad-bevestig]").focus({ preventScroll: true });
      } else {
        zet(root, "gelukt");
        root.querySelector("[data-ad-annuleer]").focus({ preventScroll: true });
      }
    }, Number(root.dataset.duur || 1600)));
  }
  function sluit(root) {
    if (root.dataset.stand === "bezig") {
      root.querySelector("[data-ad-status]").textContent = root.dataset.wacht || "Even geduld: sluiten kan pas als de handeling klaar is.";
      return;
    }
    zet(root, "dicht");
    root.querySelector("[data-ad-open]").focus({ preventScroll: true });
  }
  document.addEventListener("click", (e) => {
    const root = e.target.closest("[data-ad]");
    if (!root) return;
    if (e.target.closest("[data-ad-open]")) {
      reset(root);
      const begin = root.querySelector("[data-ad-begin]") || root.querySelector("[data-ad-dlg] input, [data-ad-dlg] [data-ad-annuleer]");
      if (begin) begin.focus({ preventScroll: true });
      return;
    }
    if (e.target.closest("[data-ad-annuleer], [data-ad-sluit]")) { sluit(root); return; }
    const b = e.target.closest("[data-ad-bevestig]");
    if (b && !b.hasAttribute("data-ad-vasthouden")) start(root);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const root = e.target.closest && e.target.closest("[data-ad]");
    if (root && root.dataset.stand !== "dicht") { e.preventDefault(); sluit(root); }
  });
  document.addEventListener("input", (e) => {
    const root = e.target.closest("[data-ad]");
    if (!root) return;
    meter(root);
    const bev = root.querySelector("[data-ad-bevestig]");
    if (root.dataset.stand !== "bezig") bev.disabled = !kan(root);
  });
  document.addEventListener("change", (e) => {
    const root = e.target.closest("[data-ad]");
    if (root && root.dataset.stand !== "bezig") root.querySelector("[data-ad-bevestig]").disabled = !kan(root);
  });
  // Vasthouden: aanwijzer of spatie en Enter.
  const houd = new WeakMap();
  const begin = (b) => {
    const root = b.closest("[data-ad]");
    if (b.disabled || houd.has(b) || root.dataset.stand === "bezig") return;
    b.classList.add(X + "houdt");
    root.querySelector("[data-ad-status]").textContent = "Blijf vasthouden\\u2026";
    houd.set(b, setTimeout(() => { houd.delete(b); b.classList.remove(X + "houdt"); start(root); }, Number(b.dataset.adVasthouden)));
  };
  const los = (b) => {
    if (!houd.has(b)) return;
    clearTimeout(houd.get(b));
    houd.delete(b);
    b.classList.remove(X + "houdt");
    const root = b.closest("[data-ad]");
    root.querySelector("[data-ad-status]").textContent = "Te vroeg losgelaten; er is niets gedaan.";
  };
  document.addEventListener("pointerdown", (e) => { const b = e.target.closest("[data-ad-vasthouden]"); if (b && e.button === 0) { e.preventDefault(); b.focus({ preventScroll: true }); begin(b); } });
  for (const t of ["pointerup", "pointercancel", "pointerout"]) document.addEventListener(t, (e) => { const b = e.target.closest && e.target.closest("[data-ad-vasthouden]"); if (b) los(b); });
  document.addEventListener("keydown", (e) => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { const b = e.target.closest && e.target.closest("[data-ad-vasthouden]"); if (b) { e.preventDefault(); begin(b); } } });
  document.addEventListener("keyup", (e) => { if (e.key === " " || e.key === "Enter") { const b = e.target.closest && e.target.closest("[data-ad-vasthouden]"); if (b) los(b); } });
  document.addEventListener("contextmenu", (e) => { if (e.target.closest && e.target.closest("[data-ad-vasthouden]")) e.preventDefault(); });
  // Focusspoor: een ring glijdt naar het element met focus (eerst meten, dan schrijven).
  document.addEventListener("focusin", (e) => {
    const box = e.target.closest("." + X + "spoor [data-ad-dlg]");
    if (!box || e.target === box) return;
    const ring = box.querySelector("." + X + "ring");
    const r = e.target.getBoundingClientRect(), b = box.getBoundingClientRect();
    const x = r.left - b.left - box.clientLeft - 3, y = r.top - b.top - box.clientTop - 3;
    ring.style.width = r.width + 6 + "px";
    ring.style.height = r.height + 6 + "px";
    ring.style.transform = "translate(" + x + "px, " + y + "px)";
  });
  document.addEventListener("im-herspeel", (e) => {
    for (const root of e.target.querySelectorAll("[data-ad]")) reset(root);
  });
  for (const root of document.querySelectorAll("[data-ad]")) zet(root, "klaar");
})();`;

/* ---------------------------------------------------------------- sectie */
export const sectie = {
  titel: "Actiedialoog",
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/Actiedialoog.tsx",
  exports: ["Actiedialoog"],
  doel: "Dialoog voor één handeling op basis van `Dialoog`: een korte vraag of een klein formulier, met Annuleren en een primaire of gevaar-knop. Tijdens *bezig* staan beide knoppen uit en sluit het venster niet (Esc, sluitknop, achtergrond); een fout komt als `Melding` (kritiek, of aandacht voor een weigering) boven de inhoud en de invoer blijft staan. Geeft `onBevestig` een promise terug, dan beheert de dialoog bezig en fout zelf en roept zij daarna `onKlaar` aan; anders geeft de aanroeper `bezig` en `fout`. Gebouwd in packages/ui (COMPONENT-STANDAARD-1, 30-11-2026) uit de drie `BevestigDialoog`-en (`apps/web/src/paginas/dossier/BevestigDialoog.tsx`, `apps/web/src/gemeenschap/componenten.tsx`, `apps/web/src/paginas/controle/Acc60Gedeeld.tsx`) en de `BewaarDialoog` van `PrijslijstenPagina` en `VerplichtingenPagina`; die zijn nu dunne lagen met de vertaalde teksten. De eigen dialoog in `IndienenPagina.tsx` volgt.",
  props: [
    ["open, titel","boolean, string","Zoals `Dialoog`."],
    ["tekst","ReactNode","Korte uitleg onder de titel."],
    ["bevestigLabel / annuleerLabel","string","De knoppen; Annuleren is standaard ‘Annuleren’."],
    ["bevestigIcoon","ReactNode","Pictogram in de hoofdknop."],
    ["gevaar","boolean","Onomkeerbare handeling: de hoofdknop krijgt de variant `gevaar`."],
    ["kanBevestigen","boolean","Of de hoofdknop bruikbaar is (bijvoorbeeld een compleet formulier); standaard ja."],
    ["onBevestig","() => unknown","De handeling; een promise laat de dialoog zelf bezig en fout beheren."],
    ["onSluit / onKlaar","() => void","Sluiten zonder handeling / na een geslaagde promise."],
    ["bezig","boolean","Gecontroleerd: de handeling loopt."],
    ["fout","string | { titel, tekst?, toon? } | null","Gecontroleerd: de fout van de laatste poging; een tekst krijgt `foutTitel` als titel."],
    ["foutTitel / foutTekst","string / (fout: unknown) => string","Titel van de foutmelding en de omzetting van een onbekende fout (standaard `alsAppFout(f).melding`)."],
    ["children","ReactNode","Formulier of extra inhoud onder de foutmelding."],
  ],
  staten: [
    staat(
      "Klaar om te bevestigen",
      dlg({
        id: "nw-actiedialoog-s1",
        cls: `${P}breed`,
        titel: "Dossier van Bakkerij De Molen aanzetten?",
        tekst: "De klant kan het dossier daarna weer openen.",
        knoppen: `<button type="button" class="btn btn-secondary">Annuleren</button><button type="button" class="btn btn-primary">Aanzetten</button>`,
      }),
      "Korte vraag, gevolg in de omschrijving, werkwoord op de knop. Voorbeeldtekst; de vorm volgt `BevestigDialoog`.",
    ),
    staat(
      "Bezig",
      dlg({
        id: "nw-actiedialoog-s2",
        titel: "Dossier van Bakkerij De Molen aanzetten?",
        tekst: "De klant kan het dossier daarna weer openen.",
        bezig: true,
        sluitUit: true,
        knoppen: `<button type="button" class="btn btn-secondary" disabled>Annuleren</button><button type="button" class="btn btn-primary" disabled aria-busy="true">${SPIN}Bezig met aanzetten…</button>`,
      }),
      "Knoppen en sluitknop uit; Esc en een klik op de achtergrond doen niets. Nieuw ten opzichte van nu: `aria-busy` op het venster.",
    ),
    staat(
      "Fout na mislukte handeling",
      dlg({
        id: "nw-actiedialoog-s3",
        titel: "Dossier van Bakkerij De Molen aanzetten?",
        tekst: "De klant kan het dossier daarna weer openen.",
        body: fout("De actie is niet gelukt.", "De cloud is niet bereikbaar. Er is niets gewijzigd; probeer het zo opnieuw."),
        knoppen: `<button type="button" class="btn btn-secondary">Annuleren</button><button type="button" class="btn btn-primary">Opnieuw proberen</button>`,
      }),
      "De foutregel staat boven de voet met `role=alert`; het venster blijft open en de knoppen werken weer.",
    ),
    staat(
      "Gevaarlijke handeling",
      dlg({
        id: "nw-actiedialoog-s4",
        titel: "Lease vervallen verklaren?",
        tekst: "Het contract wordt alleen-lezen. De voorwaarden en het schema blijven bewaard; dit kan niet worden teruggedraaid.",
        knoppen: `<button type="button" class="btn btn-secondary">Annuleren</button><button type="button" class="btn btn-danger">Vervallen verklaren</button>`,
      }),
      "Tekst uit `LeasesPagina`. De gevaar-knop is Knop `gevaar` (rode rand); de beginfocus staat op Annuleren.",
    ),
    staat(
      "Met formulier, bevestigen nog uit",
      dlg({
        id: "nw-actiedialoog-s5",
        titel: "Nieuwe prijslijst",
        body: `<div class="${P}velden"><div class="field ${P}heel"><label class="label" for="nw-actiedialoog-s5-naam">Naam</label><input class="input" id="nw-actiedialoog-s5-naam" maxlength="100" aria-describedby="nw-actiedialoog-s5-h"><p class="hint" id="nw-actiedialoog-s5-h">Vul een naam in om te bewaren.</p></div><div class="field"><label class="label" for="nw-actiedialoog-s5-soort">Soort lijst</label><select class="input" id="nw-actiedialoog-s5-soort"><option>Standaard</option><option>Klantgroep</option><option>Relatie</option></select></div><div class="field"><label class="label" for="nw-actiedialoog-s5-van">Geldig vanaf</label><input class="input" id="nw-actiedialoog-s5-van" type="date" value="2027-01-01"></div></div>`,
        knoppen: `<button type="button" class="btn btn-secondary">Annuleren</button><button type="button" class="btn btn-primary" disabled>Bewaren</button>`,
      }),
      "Zoals `BewaarDialoog` in `PrijslijstenPagina`: *Bewaren* blijft uit tot het formulier compleet is (`kanBevestigen`).",
    ),
    staat(
      "Telefoon: blad onderaan",
      `<div class="${P}tel">${schetsVan(P)}${dlg({
        id: "nw-actiedialoog-s6",
        titel: "Lease vervallen verklaren?",
        tekst: "Het contract wordt alleen-lezen. Dit kan niet worden teruggedraaid.",
        cls: "",
        knoppen: `<button type="button" class="btn btn-secondary">Annuleren</button><button type="button" class="btn btn-danger">Vervallen verklaren</button>`,
      }).replace('<div class="dialog-head">', `<span class="${P}greep" aria-hidden="true"></span><div class="dialog-head">`)}</div>`,
      "Smaller dan 26 rem: de knoppen onder elkaar over de volle breedte, in dezelfde volgorde als in de code (Tab loopt mee).",
    ),
  ],
  verbeterpunten: [
    "Bezig en fout zitten nu in drie losse bouwsels (dossier, Indienen, BewaarDialoog) en ontbreken in de Hub-variant en in `useBevestigDialoog`; één component maakt *sluiten geblokkeerd zolang bezig* overal gelijk.",
    "Nu staat de fout als losse `p role=alert` of als Melding; één plek boven de voet met dezelfde opmaak en `aria-busy` tijdens de handeling helpt schermlezers.",
    "De gevaar-knop is nu op twee manieren gestyled (Knop `gevaar` met rode rand, en in de Hub een gevulde rode knop met eigen klassen); het component kiest één vorm en zet bij gevaar de beginfocus op Annuleren.",
  ],
};

/* ---------------------------------------------------------------- varianten */
const dataStd = (o) => ({ duur: 1600, wacht: "Even geduld: sluiten kan pas als de handeling klaar is.", ...o });

export const varianten = [
  variant(
    "Voortgang in de accentlijn",
    demo({
      cls: `${X}breed`,
      data: dataStd({ knop: "Aanzetten", bezigknop: "Bezig met aanzetten…", bezig: "Het dossier wordt aangezet.", opnieuw: "" }),
      inhoud: ddlg({
        id: "im-x-actiedialoog-v1",
        titel: "Dossier van Bakkerij De Molen aanzetten?",
        tekst: "De klant kan het dossier daarna weer openen.",
        cls: `${X}accent`,
        klaar: "Dossier aangezet (demo; er is niets gewijzigd).",
        knop: bevestig({ label: "Aanzetten" }),
      }),
    }),
    "Tijdens het wachten loopt een rustige lichtstreep over de accentlijn; die wordt groen als de handeling klaar is. De knop krijgt een draaiend teken, *Annuleren* wordt *Sluiten* en krijgt de focus. Probeer Esc tijdens het wachten.",
  ),
  variant(
    "Fout met herstel",
    demo({
      data: dataStd({
        uitkomst: "fout-eerst",
        knop: "Bewaren",
        bezigknop: "Bezig met bewaren…",
        bezig: "De prijslijst wordt bewaard.",
        opnieuw: "Opnieuw proberen",
        fout: "De verbinding met de administratie is verbroken. Uw invoer staat er nog; probeer het opnieuw.",
      }),
      inhoud: ddlg({
        id: "im-x-actiedialoog-v2",
        titel: "Prijslijst bewaren",
        cls: `${X}herstel`,
        klaar: "Prijslijst Horeca 2027 bewaard (demo).",
        extra: `<div class="field"><label class="label" for="im-x-actiedialoog-v2-naam">Naam</label><input class="input" id="im-x-actiedialoog-v2-naam" value="Horeca 2027" data-ad-veld data-ad-verplicht></div>`,
        knop: bevestig({ label: "Bewaren" }),
      }),
    }),
    "De eerste poging mislukt in deze demo: het venster schudt één keer licht, de foutregel schuift erin en de knop heet *Opnieuw proberen*. De invoer blijft staan; de tweede poging lukt.",
  ),
  variant(
    "Vasthouden om te bevestigen",
    demo({
      data: dataStd({ knop: "Uitzetten", bezigknop: "Bezig met uitzetten…", bezig: "Het dossier wordt uitgezet.", opnieuw: "" }),
      inhoud: ddlg({
        id: "im-x-actiedialoog-v3",
        titel: "Dossier van Bakkerij De Molen uitzetten?",
        tekst: "De klant kan het dossier niet meer openen tot u het weer aanzet.",
        cls: `${X}vast`,
        klaar: "Dossier uitgezet (demo; er is niets gewijzigd).",
        extra: `<p class="${X}houdtip" id="im-x-actiedialoog-v3-tip">Houd <strong>Uitzetten</strong> ongeveer een seconde ingedrukt, met de muis, een vinger of de spatiebalk.</p>`,
        knop: bevestig({
          label: "Uitzetten",
          gevaar: true,
          extra: `<span class="${X}vul" aria-hidden="true"></span>`,
          attrs: 'data-ad-vasthouden="1200" aria-describedby="im-x-actiedialoog-v3-tip" style="--houd:1200ms"',
        }),
      }),
    }),
    "Voor een handeling die u liever niet per ongeluk doet: de knop vult zich zacht terwijl u vasthoudt; loslaten vóór het einde doet niets en zegt dat ook. Het product zou dit alleen naast een gewone route aanbieden.",
  ),
  variant(
    "Typ de naam om te bevestigen",
    demo({
      data: dataStd({ knop: "Vervallen verklaren", bezigknop: "Bezig…", bezig: "De lease wordt vervallen verklaard.", opnieuw: "" }),
      inhoud: ddlg({
        id: "im-x-actiedialoog-v4",
        titel: "Lease vervallen verklaren?",
        tekst: "Het contract wordt alleen-lezen. Dit kan niet worden teruggedraaid.",
        cls: `${X}typ`,
        klaar: "Lease LS-2026-004 vervallen verklaard (demo).",
        extra: `<div class="field"><label class="label" for="im-x-actiedialoog-v4-in">Typ <code>LS-2026-004</code> om te bevestigen</label><input class="input" id="im-x-actiedialoog-v4-in" autocomplete="off" spellcheck="false" data-ad-veld data-ad-moet="LS-2026-004" aria-describedby="im-x-actiedialoog-v4-m"></div><div class="${X}meter" aria-hidden="true"><span></span></div><p class="${X}match" id="im-x-actiedialoog-v4-m" aria-live="polite" data-ad-match></p>`,
        knop: bevestig({ label: "Vervallen verklaren", gevaar: true, uit: true }),
      }),
    }),
    "Een dunne lijn onder het veld groeit mee met wat al klopt en krimpt bij een tikfout; pas bij een exacte overeenkomst (hoofdletters maken niet uit) gaat de gevaar-knop aan.",
  ),
  variant(
    "Precies wat er gaat en waarheen",
    demo({
      cls: `${X}breed`,
      data: dataStd({ knop: "Indienen bij Digipoort", bezigknop: "Bezig…", bezig: "Demo: er wordt niets verzonden.", opnieuw: "" }),
      inhoud: ddlg({
        id: "im-x-actiedialoog-v5",
        titel: "Controleer en bevestig",
        cls: `${X}verzend`,
        klaar: "Demo: er is niets verzonden. In de app gaat dit bericht pas na uw bevestiging naar Digipoort.",
        extra: `<div class="${X}route"><div><strong>Btw-aangifte</strong>Oktober 2026 · 14,2 kB</div><span class="${X}pijl" aria-hidden="true"></span><div><strong>Digipoort</strong>Belastingdienst</div></div><p class="${X}sha">SHA-256: 3f9a…c21e · 14.540 bytes</p><label class="${X}vinkregel"><input type="checkbox" data-ad-veld data-ad-vink><span>Ik heb het bericht gecontroleerd en wil het indienen.</span></label>`,
        knop: bevestig({ label: "Indienen bij Digipoort", uit: true }),
      }),
    }),
    "Voor een dialoog die verzendt (I7): wat er gaat, hoe groot en waarheen staat bovenaan; de pijl trekt zich pas als u het vinkje zet. Tekst van het vinkje uit `IndienenPagina`; de demo verzendt niets.",
  ),
  variant(
    "Focusspoor",
    demo({
      cls: `${X}spoor`,
      data: dataStd({ knop: "Vervallen verklaren", bezigknop: "Bezig…", bezig: "De lease wordt vervallen verklaard.", opnieuw: "" }),
      inhoud: ddlg({
        id: "im-x-actiedialoog-v6",
        titel: "Lease vervallen verklaren?",
        tekst: "Het contract wordt alleen-lezen. Dit kan niet worden teruggedraaid.",
        klaar: "Lease vervallen verklaard (demo).",
        knop: bevestig({ label: "Vervallen verklaren", gevaar: true, extra: `<span class="${X}nr" aria-hidden="true" data-nr="3"></span>` }),
      })
        .replace('data-ad-sluit>×</button>', `data-ad-sluit>×<span class="${X}nr" aria-hidden="true" data-nr="1"></span></button>`)
        .replace(`<span class="${X}a-std">Annuleren</span>`, `<span class="${X}nr" aria-hidden="true" data-nr="2"></span><span class="${X}a-std">Annuleren</span>`)
        .replace(`<span class="${X}lijn" aria-hidden="true"><span></span></span>`, `<span class="${X}ring" aria-hidden="true"></span>`),
    }),
    "De cijfers tonen de Tab-volgorde. Met Tab glijdt één ring van knop naar knop. In het product houdt het venster de focus binnen zich; in de catalogus niet, zodat u gewoon verder kunt.",
  ),
  variant(
    "Telefoon: blad onderaan",
    demo({
      cls: `${X}tel ${X}blad`,
      data: dataStd({ knop: "Vervallen verklaren", bezigknop: "Bezig…", bezig: "De lease wordt vervallen verklaard.", opnieuw: "" }),
      inhoud:
        schets +
        `<span class="${X}deklaag" aria-hidden="true"></span>` +
        ddlg({
          id: "im-x-actiedialoog-v7",
          titel: "Lease vervallen verklaren?",
          tekst: "Het contract wordt alleen-lezen. Dit kan niet worden teruggedraaid.",
          klaar: "Lease vervallen verklaard (demo).",
          knop: bevestig({ label: "Vervallen verklaren", gevaar: true }),
        }).replace('<div class="dialog-head">', `<span class="${X}greep" aria-hidden="true"></span><div class="dialog-head">`),
    }),
    "Op een telefoon schuift het blad van onderen op; de knoppen staan onder elkaar over de volle breedte. Tijdens het wachten wordt de greep vaag: vegen en sluiten doen dan niets.",
  ),
  variant(
    "Telefoon: volledig scherm met formulier",
    demo({
      cls: `${X}tel ${X}vol`,
      data: dataStd({ knop: "Bewaren", bezigknop: "Bezig met bewaren…", bezig: "De prijslijst wordt bewaard.", opnieuw: "" }),
      inhoud:
        schets +
        ddlg({
          id: "im-x-actiedialoog-v8",
          titel: "Nieuwe prijslijst",
          klaar: "Prijslijst bewaard (demo).",
          extra: `<div class="field"><label class="label" for="im-x-actiedialoog-v8-naam">Naam</label><input class="input" id="im-x-actiedialoog-v8-naam" maxlength="100" data-ad-veld data-ad-verplicht data-ad-begin aria-describedby="im-x-actiedialoog-v8-h"><p class="hint" id="im-x-actiedialoog-v8-h">Vul een naam in om te bewaren.</p></div><div class="field"><label class="label" for="im-x-actiedialoog-v8-soort">Soort lijst</label><select class="input" id="im-x-actiedialoog-v8-soort" data-ad-veld><option>Standaard</option><option>Klantgroep</option><option>Relatie</option></select></div>`,
          knop: bevestig({ label: "Bewaren", uit: true }),
        }),
    }),
    "Een formulierdialoog vult op een telefoon het scherm; de voet blijft onderaan staan. *Bewaren* komt zacht naar voren zodra de naam is ingevuld.",
  ),
];
