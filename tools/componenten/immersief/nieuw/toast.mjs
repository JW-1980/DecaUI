// Kandidaat-component Toast: korte, niet-blokkerende melding in een vaste stapel (houder plus toon()).
// Ontwerpverkenning (status ONTWERP), geen implementatie in packages/ui (CLAUDE.md §2.1).
// In de catalogus blijven de toasts binnen een afgebakend kader in de figuur; in de varianten verschijnen
// ze pas na een klik op een demoknop (of op Opnieuw afspelen).
import { variant, staat } from "../runtime.mjs";

const P = "nw-toast-";
const X = "im-x-toast-";

const ICOON = { succes: "✓", info: "i", aandacht: "!", kritiek: "✕" };

/** Eén toast (statisch, voor de toestanden). */
const toast = ({ toon = "succes", titel, tekst = "", acties = [], rest = null, sluit = true, cls = "" }) =>
  `<div class="${P}toast ${P}${toon} ${cls}"${toon === "kritiek" ? ' role="alert"' : ""}><span class="${P}ico" aria-hidden="true">${ICOON[toon]}</span><div class="${P}tekst"><strong>${titel}</strong>${
    tekst ? `<p>${tekst}</p>` : ""
  }${acties.length ? `<div class="${P}acties">${acties.map((a) => `<button type="button" class="btn btn-text ${P}actie">${a}</button>`).join("")}</div>` : ""}</div>${
    sluit ? `<button type="button" class="${P}sluit" aria-label="Melding sluiten: ${titel.replace(/<[^>]+>/g, "")}">×</button>` : "<span></span>"
  }${rest === null ? "" : `<span class="${P}voortgang" aria-hidden="true"><span style="transform:scaleX(${rest})"></span></span>`}</div>`;

const schets = (hint = "") =>
  `<div class="${P}schets" aria-hidden="true"><span class="${P}lijn" style="width:46%"></span><span class="${P}blok"></span><span class="${P}lijn"></span><span class="${P}lijn" style="width:72%"></span></div>${
    hint ? `<p class="${P}hint">${hint}</p>` : ""
  }`;

/** Afgebakend kader met een schets van een scherm en de toasthouder rechtsonder. */
const kader = (toasts, { cls = "", hint = "" } = {}) =>
  `<div class="${P}kader ${cls}">${schets(hint)}<div class="${P}regio" role="region" aria-label="Meldingen" aria-live="polite">${toasts}</div></div>`;

const SVG = (d) => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}</svg>`;
// Dezelfde vijf tabs als TABS in apps/mobiel/src/App.tsx (Overzicht, Scannen, Code, Hub, Meer).
const onderbalk = `<nav class="${P}onderbalk" aria-label="Hoofdmenu (voorbeeld)"><a href="#toast" aria-current="page">${SVG('<rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/>')}Overzicht</a><a href="#toast">${SVG('<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 12h10"/>')}Scannen</a><a href="#toast" class="${P}primair">${SVG('<path d="M2 18v3c0 .6.4 1 1 1h4v-3h3v-3h2l1.4-1.4a6.5 6.5 0 1 0-4-4Z"/><circle cx="16.5" cy="7.5" r=".5"/>')}Code</a><a href="#toast">${SVG('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>')}Hub</a><a href="#toast">${SVG('<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>')}Meer</a></nav>`;

/* ---------------------------------------------------------------- CSS */
export const css = `
.${P}kader { position: relative; width: 100%; min-width: 0; min-height: 250px; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface); overflow: hidden; text-align: left; }
.${P}schets { display: grid; gap: 8px; padding: 14px; }
.${P}lijn { display: block; height: 10px; border-radius: 5px; background: var(--surface-high); }
.${P}blok { display: block; height: 54px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); }
.${P}hint { margin: 0; padding: 0 14px; color: var(--on-surface-variant); font-size: .78rem; }
.${P}regio { position: absolute; left: 10px; right: 10px; bottom: 10px; display: flex; flex-direction: column-reverse; align-items: flex-end; gap: 8px; pointer-events: none; }
.${P}toast { pointer-events: auto; position: relative; display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 0 8px; align-items: start; width: min(100%, 340px); padding: 10px 2px 10px 10px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); box-shadow: 0 10px 24px -18px rgba(11,28,48,.55); overflow: hidden; }
.${P}ico { display: grid; place-items: center; width: 24px; height: 24px; margin-top: 1px; border: 1px solid; border-radius: 50%; font-size: .72rem; font-weight: 700; }
.${P}succes .${P}ico { color: var(--succes-tekst); background: var(--succes-vlak); border-color: var(--succes-rand); }
.${P}info .${P}ico { color: var(--info-tekst); background: var(--info-vlak); border-color: var(--info-rand); }
.${P}aandacht { border-color: var(--aandacht-rand); }
.${P}aandacht .${P}ico { color: var(--aandacht-tekst); background: var(--aandacht-vlak); border-color: var(--aandacht-rand); }
.${P}kritiek { border-color: var(--kritiek-rand); }
.${P}kritiek .${P}ico { color: var(--kritiek-tekst); background: var(--kritiek-vlak); border-color: var(--kritiek-rand); }
.${P}tekst { min-width: 0; padding-top: 2px; }
.${P}tekst strong { display: block; font-size: .86rem; overflow-wrap: anywhere; }
.${P}tekst p { margin: 2px 0 0; color: var(--on-surface-variant); font-size: .79rem; overflow-wrap: anywhere; }
.${P}acties { display: flex; flex-wrap: wrap; gap: 0 4px; margin: 2px 0 -8px -8px; }
.${P}actie { min-height: 44px; padding: 0 8px; font-size: .84rem; }
.${P}sluit { display: grid; place-items: center; width: 44px; height: 44px; margin: -8px 0 -8px; padding: 0; border: 0; border-radius: 8px; background: transparent; color: var(--on-surface-variant); font: inherit; font-size: 1.25rem; line-height: 1; cursor: pointer; }
.${P}sluit:hover { background: var(--surface-low); color: var(--on-surface); }
.${P}voortgang { position: absolute; left: 0; right: 0; bottom: 0; height: 3px; }
.${P}voortgang > span { display: block; height: 100%; background: currentColor; opacity: .45; transform-origin: left; }
.${P}succes .${P}voortgang { color: var(--succes-tekst); }
.${P}info .${P}voortgang { color: var(--info-tekst); }
.${P}hoog { min-height: 330px; }
.${P}tel { position: relative; width: min(100%, 320px); min-width: 0; height: 360px; margin: 0 auto; border: 1px solid var(--outline-variant); border-radius: 22px; background: var(--surface); overflow: hidden; text-align: left; }
.${P}tel .${P}regio { left: 8px; right: 8px; bottom: 66px; align-items: stretch; }
.${P}tel .${P}toast { width: 100%; }
.${P}onderbalk { position: absolute; left: 0; right: 0; bottom: 0; display: grid; grid-template-columns: repeat(5, minmax(44px, 1fr)); border-top: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.${P}onderbalk a { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; min-height: 56px; min-width: 0; padding: 0 1px; overflow: hidden; color: var(--on-surface-variant); font-size: .6rem; text-decoration: none; white-space: nowrap; }
.${P}onderbalk a[aria-current="page"] { color: var(--primary); font-weight: 600; }
.${P}onderbalk svg { flex: none; }
.${P}onderbalk .${P}primair svg { box-sizing: content-box; padding: 2px 10px; border-radius: 10px; background: var(--primary); color: #fff; }
.${P}demo { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; width: 100%; }
`
  /* ------------------------------------------------------------ varianten */ +
  `
.${X}kader .${P}toast { animation: ${X}in .45s cubic-bezier(.2,.8,.2,1) both; transition: opacity .3s ease, transform .4s cubic-bezier(.2,.8,.2,1); }
@keyframes ${X}in { from { opacity: 0; transform: translateY(14px) scale(.98); } }
.${X}kader .${P}toast.im-weg { opacity: 0; transform: translateX(28px); pointer-events: none; }
.${X}kader .${P}voortgang > span { animation: ${X}tijd var(--duur, 5000ms) linear forwards; }
@keyframes ${X}tijd { from { transform: scaleX(1); } to { transform: scaleX(0); } }
.${X}kader .im-pauze .${P}voortgang > span { animation-play-state: paused; }
.${X}spinner { width: 14px; height: 14px; border: 2px solid var(--info-rand); border-top-color: var(--info-tekst); border-radius: 50%; animation: ${X}draai .8s linear infinite; }
@keyframes ${X}draai { to { transform: rotate(360deg); } }
.${X}stapel .${P}regio { display: grid; align-items: end; justify-items: end; }
.${X}stapel .${P}toast { grid-area: 1 / 1; z-index: calc(10 - var(--i, 0)); transform: translateY(calc(var(--i, 0) * -12px)) scale(calc(1 - var(--i, 0) * .05)); transform-origin: 50% 100%; }
.${X}stapel .${P}toast[data-ver] { opacity: 0; pointer-events: none; }
.${X}stapel .${P}toast:not(:first-child) .${P}tekst, .${X}stapel .${P}toast:not(:first-child) .${P}sluit { transition: opacity .3s ease; opacity: 0; }
.${X}stapel .im-open .${P}toast { transform: translateY(var(--y, 0px)); }
.${X}stapel .im-open .${P}toast .${P}tekst, .${X}stapel .im-open .${P}toast .${P}sluit { opacity: 1; }
.${X}rijen { list-style: none; margin: 0; padding: 12px; display: grid; gap: 6px; }
.${X}rijen li { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 8px; padding: 4px 4px 4px 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); font-size: .82rem; transition: opacity .3s ease, transform .4s cubic-bezier(.2,.8,.2,1); }
.${X}rijen li > span { min-width: 0; overflow-wrap: anywhere; }
.${X}rijen li.im-weg { opacity: 0; transform: translateX(-20px); }
.${X}rijen li.im-terug { animation: ${X}in .45s cubic-bezier(.2,.8,.2,1) both; }
@property --${X}r { syntax: "<number>"; inherits: false; initial-value: 100; }
.${X}ring { display: grid; place-items: center; width: 24px; height: 24px; border-radius: 50%; background: conic-gradient(var(--primary) calc(var(--${X}r) * 1%), var(--surface-high) 0); animation: ${X}ring var(--duur, 8000ms) linear forwards; }
.${X}ring::before { content: ""; width: 16px; height: 16px; border-radius: 50%; background: var(--surface-lowest); }
@keyframes ${X}ring { to { --${X}r: 0; } }
.im-pauze .${X}ring { animation-play-state: paused; }
.${X}laden { position: absolute; left: 0; bottom: 0; width: 100%; height: 3px; background: linear-gradient(90deg, #00288e, #316bf3); transform-origin: left; animation: ${X}laad 2.4s cubic-bezier(.4,0,.2,1) forwards; }
@keyframes ${X}laad { from { transform: scaleX(.02); } to { transform: scaleX(1); } }
.${X}klaar .${P}ico { animation: ${X}pop .5s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}pop { from { transform: scale(.3); opacity: 0; } }
.${X}scherm { padding: 14px; display: grid; gap: 10px; }
.${X}scherm h4 { margin: 0; font-size: .95rem; }
.${X}tel .${P}toast { touch-action: none; }
.${X}tel .${P}toast.im-sleep { transition: none; }
.${X}kritiek .${P}kritiek::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 3px; background: linear-gradient(#b91c1c, #ef8a8a); transform-origin: top; animation: ${X}streep .6s cubic-bezier(.2,.8,.2,1) .15s both; }
@keyframes ${X}streep { from { transform: scaleY(0); } }
.${X}kritiek .${P}kritiek .${P}ico { position: relative; }
.${X}kritiek .${P}kritiek .${P}ico::after { content: ""; position: absolute; inset: -4px; border: 2px solid #ef8a8a; border-radius: 50%; opacity: 0; animation: ${X}golf 1.4s cubic-bezier(.2,.8,.2,1) .3s 2; }
@keyframes ${X}golf { 20% { opacity: .8; } to { transform: scale(1.6); opacity: 0; } }
.${X}licht .${P}toast::after { content: ""; position: absolute; inset: 0; background: linear-gradient(100deg, transparent 35%, rgba(49,107,243,.14) 50%, transparent 65%); transform: translateX(-100%); animation: ${X}veeg 1.1s ease .2s both; pointer-events: none; }
@keyframes ${X}veeg { to { transform: translateX(100%); } }
.${X}licht .${P}ico { animation: ${X}pop .5s cubic-bezier(.2,.8,.2,1) .15s both; }
.${X}licht .${P}voortgang { height: 2px; }
.${X}licht .${P}voortgang > span { background: linear-gradient(90deg, #00288e, #316bf3, #7c3aed); opacity: .8; }
.${X}pauze { display: inline-block; margin-left: 6px; padding: 0 6px; border-radius: 6px; background: var(--surface-container); color: var(--primary); font-size: .68rem; font-weight: 600; vertical-align: 1px; opacity: 0; transition: opacity .25s ease; }
.im-pauze .${X}pauze { opacity: 1; }
.${X}keer { display: inline-block; margin-left: 6px; padding: 0 6px; border-radius: 999px; background: var(--succes-vlak); border: 1px solid var(--succes-rand); color: var(--succes-tekst); font-size: .7rem; font-variant-numeric: tabular-nums; }
.${X}keer:empty { display: none; }
.${X}bons { animation: ${X}bons .45s cubic-bezier(.2,.8,.2,1); }
@keyframes ${X}bons { 40% { transform: scale(1.35); } }
.${X}eiland .${P}regio { top: 10px; bottom: auto; flex-direction: column; align-items: center; }
.${X}eiland .${P}toast { width: min(100%, 360px); border-color: #d9d2fb; background: linear-gradient(135deg, #fbfaff, #f3f6ff); transform-origin: 50% 0; animation: ${X}eiland .6s cubic-bezier(.2,.8,.2,1) both; }
.${X}eiland .${P}toast > * { animation: ${X}inhoud .35s ease .3s both; }
.${X}eiland .${P}ico { color: #4c1d95; background: #ede9fe; border-color: #d9d2fb; }
@keyframes ${X}eiland { from { transform: scale(.32, .4); opacity: .4; } }
@keyframes ${X}inhoud { from { opacity: 0; } }
.${P}kader.${X}kader { min-height: 290px; }
.${P}kader.${X}ongedaan { min-height: 420px; }
.${P}kader.${X}stapel { min-height: 430px; }
.${X}rijen li[hidden] { display: none; }
.${P}tel.${X}tel { height: 440px; }
.${P}tel.${X}teleiland { height: 440px; }
.${X}teleiland .${X}scherm { padding-top: 200px; }
@media (prefers-reduced-motion: reduce) { .${X}kader .${P}toast, .${X}rijen li { transition: none !important; } }
`;

/* ---------------------------------------------------------------- JS */
export const js = `(() => {
  const P = "${P}", X = "${X}";
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ICOON = { succes: "\\u2713", info: "i", aandacht: "!", kritiek: "\\u2715" };
  const DEMO = {
    opgeslagen: { toon: "succes", titel: "Factuur 2026-0151 opgeslagen", tekst: "Concept · Bakkerij De Molen · \\u20ac\\u00a01.234,56", acties: ["Bekijken"], duur: 5000 },
    back: { toon: "info", titel: "Back-up gestart", tekst: "Dit duurt ongeveer een minuut; u kunt doorwerken.", duur: 6000 },
    btw: { toon: "aandacht", titel: "Btw-aangifte oktober: nog 5 dagen", tekst: "Uiterlijk 30-11-2026 \\u00b7 te betalen \\u20ac\\u00a04.812,40", acties: ["Aangifte openen"] },
    sync: { toon: "kritiek", titel: "Synchroni\\u00adseren mislukt", tekst: "De cloud is niet bereikbaar. Uw wijzigingen staan veilig op deze computer.", acties: ["Opnieuw proberen"] },
    bewaard: { toon: "succes", titel: "Wijziging bewaard", tekst: "Relatie Bakkerij De Molen \\u00b7 14:32", duur: 6000, pauze: true },
    concept: { toon: "succes", titel: "Concept opgeslagen", tekst: "Inkoopfactuur 2026-0388 \\u00b7 \\u20ac\\u00a0612,30", duur: 4000, samen: true },
    btwcode: { toon: "info", titel: "Btw-code gewijzigd naar 9%", tekst: "Regel 2 van inkoopfactuur 2026-0388", duur: 5000, samen: true },
    voorstel: { toon: "info", titel: "\\u2726 Voorstel van de assistent", tekst: "3 bankmutaties lijken bij factuur 2026-0139 te horen (\\u20ac\\u00a02.450,00 samen). U beslist; er wordt niets geboekt.", acties: ["Bekijken", "Niet nu"], ico: "\\u2726" },
    eerder: { toon: "succes", titel: "Vorig afschrift ingelezen", tekst: "98 mutaties \\u00b7 Zakelijke rekening \\u00b7\\u00b74821" },
    lijst: { toon: "info", titel: "Facturen geladen", tekst: "3 facturen. Archiveren kunt u ongedaan maken." },
    bewaardTel: { toon: "succes", titel: "Factuur 2026-0151 opgeslagen", tekst: "Veeg omlaag of tik op \\u00d7 om te sluiten.", acties: ["Bekijken"], duur: 5000 },
  };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  function bouw(d, sleutel) {
    const t = document.createElement("div");
    t.className = P + "toast " + P + d.toon;
    t.dataset.sleutel = sleutel;
    if (d.toon === "kritiek") t.setAttribute("role", "alert");
    t.innerHTML = '<span class="' + P + 'ico" aria-hidden="true">' + (d.ico || ICOON[d.toon]) + "</span>" +
      '<div class="' + P + 'tekst"><strong>' + esc(d.titel) + (d.samen ? '<span class="' + X + 'keer" aria-hidden="true"></span>' : "") + (d.pauze ? '<span class="' + X + 'pauze" aria-hidden="true">gepauzeerd</span>' : "") + "</strong>" +
      (d.tekst ? "<p>" + esc(d.tekst) + "</p>" : "") +
      (d.acties ? '<div class="' + P + 'acties">' + d.acties.map((a) => '<button type="button" class="btn btn-text ' + P + 'actie" data-im-x-toast-actie="' + esc(a) + '">' + esc(a) + "</button>").join("") + "</div>" : "") + "</div>" +
      '<button type="button" class="' + P + 'sluit" data-im-x-toast-sluit aria-label="Melding sluiten: ' + esc(d.titel) + '">\\u00d7</button>' +
      (d.duur ? '<span class="' + P + 'voortgang" aria-hidden="true"><span></span></span>' : "");
    if (d.duur) t.style.setProperty("--duur", d.duur + "ms");
    return t;
  }

  // Timers: alleen succes en info verdwijnen vanzelf; aanwijzen of focus pauzeert (WCAG 2.2.1).
  function plan(t, duur) {
    clearTimeout(t._t);
    t._rest = duur; t._start = performance.now();
    if (!t.classList.contains("im-pauze")) t._t = setTimeout(() => sluit(t), duur);
  }
  function pauze(t, aan) {
    if (!t._rest || t.classList.contains("im-weg")) return;
    if (aan && !t.classList.contains("im-pauze")) { clearTimeout(t._t); t._rest -= performance.now() - t._start; t.classList.add("im-pauze"); }
    else if (!aan && t.classList.contains("im-pauze")) { t.classList.remove("im-pauze"); t._start = performance.now(); t._t = setTimeout(() => sluit(t), Math.max(400, t._rest)); }
  }
  function sluit(t) {
    if (!t || !t.isConnected || t.classList.contains("im-weg")) return;
    clearTimeout(t._t);
    const fig = t.closest("figure"), had = t.contains(document.activeElement), regio = t.parentElement;
    t.classList.add("im-weg");
    setTimeout(() => { t.remove(); schik(regio); }, rustig ? 0 : 320);
    if (had) { const k = fig.querySelector("[data-im-x-toast]"); if (k) k.focus({ preventScroll: true }); }
    if (typeof t._na === "function") t._na();
  }
  // Stapel: hoogstens drie zichtbaar; in de stapelvariant liggen ze over elkaar tot u de stapel opent.
  function schik(regio) {
    if (!regio) return;
    const lijst = [...regio.children].filter((t) => !t.classList.contains("im-weg"));
    const stapel = regio.closest("." + X + "stapel"), open = regio.classList.contains("im-open");
    const hoogtes = lijst.map((t) => t.offsetHeight);
    let y = 0;
    lijst.forEach((t, i) => {
      t.style.setProperty("--i", i);
      t.style.setProperty("--y", -y + "px");
      y += hoogtes[i] + 8;
      const ver = i >= 3;
      t.toggleAttribute("data-ver", ver);
      t.inert = ver || (stapel && !open && i > 0);
    });
    if (!stapel) lijst.slice(3).forEach(sluit);
    const k = regio.closest("figure").querySelector("[data-im-x-toast-alle]");
    if (k) { k.textContent = (open ? "Stapel sluiten" : "Alle meldingen tonen") + " (" + Math.min(3, lijst.length) + ")"; k.disabled = lijst.length < 2; }
  }
  function toon(fig, sleutel, extra) {
    const d = Object.assign({}, DEMO[sleutel], extra || {}), regio = fig.querySelector("." + P + "regio");
    if (d.samen) {
      const oud = [...regio.children].find((t) => t.dataset.sleutel === sleutel && !t.classList.contains("im-weg"));
      if (oud) {
        const n = Number(oud.dataset.keer || 1) + 1, k = oud.querySelector("." + X + "keer");
        oud.dataset.keer = n; k.textContent = "\\u00d7 " + n;
        k.classList.remove(X + "bons"); void k.offsetWidth; k.classList.add(X + "bons");
        const bar = oud.querySelector("." + P + "voortgang > span"); if (bar) { bar.style.animation = "none"; void bar.offsetWidth; bar.style.animation = ""; }
        const live = fig.querySelector("." + X + "live"); if (live) live.textContent = d.titel + ", " + n + " keer.";
        plan(oud, d.duur); return oud;
      }
    }
    const t = bouw(d, sleutel);
    regio.prepend(t);
    if (d.duur) plan(t, d.duur);
    schik(regio);
    return t;
  }

  // 2. Ongedaan maken: archiveren met een aftelring.
  function archiveer(knop) {
    const li = knop.closest("li"), fig = li.closest("figure"), naam = li.dataset.naam;
    const volgende = li.nextElementSibling || li.previousElementSibling;
    li.classList.remove("im-terug"); li.classList.add("im-weg");
    setTimeout(() => { if (li.classList.contains("im-weg")) li.hidden = true; }, rustig ? 0 : 320);
    const t = toon(fig, "archief", { toon: "succes", titel: naam + " gearchiveerd", tekst: "U kunt dit nog 8 seconden ongedaan maken.", acties: ["Ongedaan maken"], duur: 8000 });
    t.querySelector("." + P + "ico").outerHTML = '<span class="' + X + 'ring" aria-hidden="true"></span>';
    t._li = li;
    const b = (volgende && !volgende.hidden && volgende.querySelector("button")) || fig.querySelector("[data-im-x-toast]");
    if (b) b.focus({ preventScroll: true });
  }
  function herstel(t) {
    const li = t._li, fig = t.closest("figure"); t._li = null; sluit(t);
    li.hidden = false; li.classList.remove("im-weg"); li.classList.add("im-terug");
    toon(fig, "terug", { toon: "succes", titel: "Archiveren ongedaan gemaakt", tekst: li.dataset.naam + " staat weer in de lijst.", duur: 3500 });
    li.querySelector("button").focus({ preventScroll: true });
  }

  // 3. Van bezig naar klaar in dezelfde toast.
  function importeer(fig) {
    const t = toon(fig, "import", { toon: "info", titel: "Bankafschrift importeren\\u2026", tekst: "Zakelijke rekening \\u00b7\\u00b74821 \\u00b7 CAMT.053" });
    t.querySelector("." + P + "ico").innerHTML = '<span class="' + X + 'spinner"></span>';
    t.insertAdjacentHTML("beforeend", '<span class="' + X + 'laden" aria-hidden="true"></span>');
    t.setAttribute("aria-busy", "true");
    setTimeout(() => {
      if (!t.isConnected || t.classList.contains("im-weg")) return;
      t.className = P + "toast " + P + "succes " + X + "klaar"; t.removeAttribute("aria-busy");
      t.querySelector("." + X + "laden").remove();
      t.querySelector("." + P + "ico").textContent = "\\u2713";
      t.querySelector("strong").textContent = "142 mutaties ingelezen";
      t.querySelector("p").textContent = "38 automatisch herkend; 104 wachten op uw beoordeling.";
      t.querySelector("." + P + "tekst").insertAdjacentHTML("beforeend", '<div class="' + P + 'acties"><button type="button" class="btn btn-text ' + P + 'actie" data-im-x-toast-actie="Bekijken">Bekijken</button></div>');
      t.insertAdjacentHTML("beforeend", '<span class="' + P + 'voortgang" aria-hidden="true"><span></span></span>');
      t.style.setProperty("--duur", "6000ms"); plan(t, 6000);
      const live = fig.querySelector("." + X + "live"); if (live) live.textContent = "142 mutaties ingelezen.";
    }, rustig ? 600 : 2500);
  }

  // 5. Kritiek: blijft staan; opnieuw proberen toont bezig en daarna het resultaat.
  function opnieuw(t) {
    const fig = t.closest("figure"); sluit(t);
    const b = toon(fig, "bezig", { toon: "info", titel: "Opnieuw synchroniseren\\u2026", tekst: "Verbinding maken met de cloud." });
    b.querySelector("." + P + "ico").innerHTML = '<span class="' + X + 'spinner"></span>';
    setTimeout(() => { sluit(b); toon(fig, "gelukt", { toon: "succes", titel: "Gesynchroniseerd", tekst: "12 wijzigingen verstuurd, versleuteld.", duur: 4500 }); }, rustig ? 300 : 1600);
  }

  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest("button");
    if (!k || !k.closest(".im-state")) return;
    const fig = k.closest("figure");
    if (k.hasAttribute("data-im-x-toast")) {
      const s = k.getAttribute("data-im-x-toast");
      if (s === "import") return importeer(fig);
      return toon(fig, s);
    }
    if (k.hasAttribute("data-im-x-toast-archiveer")) return archiveer(k);
    if (k.hasAttribute("data-im-x-toast-alle")) { const r = fig.querySelector("." + P + "regio"); r.classList.toggle("im-open"); r._vast = r.classList.contains("im-open"); r.querySelectorAll("." + P + "toast").forEach((t) => pauze(t, r._vast)); return schik(r); }
    const t = k.closest("." + P + "toast");
    if (!t) return;
    if (k.hasAttribute("data-im-x-toast-sluit")) return sluit(t);
    const a = k.getAttribute("data-im-x-toast-actie");
    if (a === "Ongedaan maken" && t._li) return herstel(t);
    if (a === "Opnieuw proberen") return opnieuw(t);
    if (a === "Niet nu") return sluit(t);
    if (a) { sluit(t); toon(fig, "demo", { toon: "info", titel: "Demo", tekst: "In de app opent \\u201c" + a + "\\u201d het juiste scherm.", duur: 3500 }); }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const t = e.target.closest && e.target.closest("." + X + "kader ." + P + "toast");
    if (t) sluit(t);
  });
  // Pauzeren bij aanwijzen of focus; in de stapelvariant opent dat ook de stapel.
  const wissel = (e, aan) => {
    const t = e.target.closest && e.target.closest("." + X + "kader ." + P + "toast");
    if (!t) return;
    const r = t.parentElement;
    if (r.closest("." + X + "stapel")) {
      if (!aan && r.contains(e.relatedTarget)) return;
      if (!r._vast) { r.classList.toggle("im-open", aan); r.querySelectorAll("." + P + "toast").forEach((x) => pauze(x, aan)); schik(r); }
      return;
    }
    if (!aan && t.contains(e.relatedTarget)) return;
    pauze(t, aan);
  };
  document.addEventListener("pointerover", (e) => wissel(e, true));
  document.addEventListener("pointerout", (e) => wissel(e, false));
  document.addEventListener("focusin", (e) => wissel(e, true));
  document.addEventListener("focusout", (e) => wissel(e, false));

  // 4. Telefoon: veeg een toast omlaag om hem te sluiten.
  let sl = null;
  document.addEventListener("pointerdown", (e) => {
    const t = e.target.closest && e.target.closest("." + X + "tel ." + P + "toast");
    if (!t || e.target.closest("button")) return;
    sl = { t, y0: e.clientY, dy: 0, id: e.pointerId }; t.classList.add("im-sleep"); pauze(t, true);
    try { t.setPointerCapture(e.pointerId); } catch (_) {}
  });
  document.addEventListener("pointermove", (e) => {
    if (!sl || e.pointerId !== sl.id) return;
    sl.dy = Math.max(0, e.clientY - sl.y0);
    sl.t.style.transform = "translateY(" + sl.dy + "px)"; sl.t.style.opacity = String(Math.max(.3, 1 - sl.dy / 120));
  }, { passive: true });
  const los = () => {
    if (!sl) return;
    const { t, dy } = sl; sl = null;
    t.classList.remove("im-sleep"); t.style.transform = ""; t.style.opacity = "";
    if (dy > 48) sluit(t); else pauze(t, false);
  };
  document.addEventListener("pointerup", los);
  document.addEventListener("pointercancel", los);

  // In rust al een voorbeeldtoast: elke variant zaait bij het laden \u00e9\u00e9n of meer toasts die blijven staan (zonder timer),
  // zodat de figuur ook zonder klik het ontwerp toont. De live-regio staat daarbij even uit: een voorbeeld is geen melding.
  document.querySelectorAll("[data-im-x-toast-rust]").forEach((kader) => {
    const fig = kader.closest("figure"), regio = kader.querySelector("." + P + "regio");
    if (!fig || !regio) return;
    regio.setAttribute("aria-live", "off");
    kader.dataset.imXToastRust.split(",").forEach((sleutel) => {
      const pauzeer = sleutel === "bewaard";
      const t = toon(fig, sleutel, pauzeer ? {} : { duur: 0 });
      if (t.getAttribute("role") === "alert") t.removeAttribute("role");
      if (pauzeer) { clearTimeout(t._t); t._rest = 6000; t.classList.add("im-pauze"); }
    });
    setTimeout(() => regio.setAttribute("aria-live", "polite"), 0);
  });

  // Opnieuw afspelen: toon de eerste demo van de figuur.
  document.addEventListener("im-herspeel", (e) => {
    const k = e.target.querySelector && e.target.querySelector("[data-im-x-toast], [data-im-x-toast-archiveer]");
    if (k && e.target.querySelector("." + X + "kader")) k.click();
  });
})();`;

/* ---------------------------------------------------------------- sectie */
export const sectie = {
  titel: "Toast",
  doel:
    "Korte, niet-blokkerende terugkoppeling na een actie (opgeslagen, ingelezen, mislukt) in één vaste stapel: desktop rechtsonder, telefoon onderaan boven de onderbalk. Alleen succes en info verdwijnen vanzelf en pauzeren bij aanwijzen of focus; aandacht en kritiek blijven staan tot u ze sluit (WCAG 2.2.1). Gebouwd in packages/ui als `ToastHouder`/`useToast`; sinds 02-12-2026 (REVISIE-UNDO) met de immersieve standaard *Stapel met diepte* (oudere toasts liggen inert achter de nieuwste en waaieren uit bij aanwijzen, focus of *Alle meldingen tonen*, met pauze van alle timers) en de optie `ongedaan` (knop *Ongedaan maken* met een aftelring).",
  props: [
    ["ToastHouder.positie", "'rechtsonder' | 'onder' | 'boven'", "Standaard rechtsonder op desktop; onder een `sm`-breedte altijd onderaan over de volle breedte, boven de onderbalk en de statusbalk."],
    ["ToastHouder.max", "number", "Hoogstens zichtbaar tegelijk; standaard 3. Oudere toasts schuiven achter de stapel of vervallen (succes en info eerst)."],
    ["toon({ toon, titel, tekst?, actie?, duur?, sleutel? })", "functie → id", "Toon: succes, info, aandacht, kritiek. `duur` alleen voor succes en info (standaard 5000 ms); aandacht en kritiek blijven staan."],
    ["actie", "{ label; onKlik }", "Hoogstens één of twee tekstknoppen, bijvoorbeeld Ongedaan maken; een actie sluit de toast."],
    ["sleutel", "string", "Dezelfde sleutel binnen de duur voegt samen (× 3) in plaats van een nieuwe toast te stapelen."],
    ["bijwerken(id, …) / sluit(id)", "functies", "Zet een bezig-toast om naar het resultaat in dezelfde toast, of sluit hem."],
    ["Toegankelijkheid", "aria-live, role=alert, Escape", "De houder is een live-regio (polite); kritiek krijgt `role=alert`. De toast neemt nooit de focus over; Escape sluit de toast met de focus."],
  ],
  staten: [
    staat("Succes (verdwijnt vanzelf)", kader(toast({ toon: "succes", titel: "Factuur 2026-0151 opgeslagen", tekst: "Concept · Bakkerij De Molen · €&nbsp;1.234,56", acties: ["Bekijken"], rest: 0.6 })), "Rechtsonder; het dunne balkje toont de resterende tijd (5 s) en stopt bij aanwijzen of focus."),
    staat("Info", kader(toast({ toon: "info", titel: "Back-up gestart", tekst: "Dit duurt ongeveer een minuut; u kunt doorwerken.", rest: 0.85 })), "Neutrale uitkomst; verdwijnt na 6 s."),
    staat("Aandacht (blijft staan)", kader(toast({ toon: "aandacht", titel: "Btw-aangifte oktober: nog 5 dagen", tekst: "Uiterlijk 30-11-2026 · te betalen €&nbsp;4.812,40", acties: ["Aangifte openen"] })), "Geen tijdbalk: blijft staan tot u hem sluit of de actie kiest."),
    staat("Kritiek (blijft staan)", kader(toast({ toon: "kritiek", titel: "Synchroni&shy;seren mislukt", tekst: "De cloud is niet bereikbaar. Uw wijzigingen staan veilig op deze computer.", acties: ["Opnieuw proberen"] })), "<code>role=alert</code>, rode rand en icoon én tekst; nooit automatisch weg."),
    staat("Met Ongedaan maken", kader(toast({ toon: "succes", titel: "Factuur 2026-0142 gearchiveerd", tekst: "U kunt dit nog 8 seconden ongedaan maken.", acties: ["Ongedaan maken"], rest: 0.4 })), "De actie draait de handeling terug; daarna een korte bevestiging."),
    staat(
      "Gestapeld (hoogstens drie)",
      kader(
        toast({ toon: "succes", titel: "Concept opgeslagen", rest: 0.9 }) + toast({ toon: "info", titel: "Btw-code gewijzigd naar 9%", rest: 0.5 }) + toast({ toon: "kritiek", titel: "Synchroni&shy;seren mislukt" }),
        { cls: `${P}hoog` },
      ),
      "Nieuwste onderaan bij de rand van het scherm; meer dan drie: de oudste succes- of infotoast vervalt eerst.",
    ),
    staat(
      "Telefoon: boven de onderbalk",
      `<div class="${P}tel">${schets()}<div class="${P}regio" role="region" aria-label="Meldingen" aria-live="polite">${toast({ toon: "succes", titel: "Factuur 2026-0151 opgeslagen", acties: ["Bekijken"], rest: 0.7 })}</div>${onderbalk}</div>`,
      "Volle breedte onderaan, boven de onderbalk, zodat de duim de actie bereikt en de navigatie vrij blijft.",
    ),
  ],
  verbeterpunten: [
    "Eén houder vervangt de losse live-regio's per scherm, zodat terugkoppeling na een actie overal op dezelfde plek, met dezelfde duur en dezelfde toon verschijnt.",
    "De regel van WCAG 2.2.1 zit in het component: alleen succes en info verdwijnen vanzelf, pauzeren bij aanwijzen of focus, kritiek blijft staan; de toast neemt nooit de focus over.",
    "Ongedaan maken, samenvoegen van herhalingen en bezig → klaar in dezelfde toast maken bevestigingsdialogen voor omkeerbare handelingen overbodig.",
  ],
};

/* ---------------------------------------------------------------- varianten */
const demoKnop = (sleutel, tekst, soort = "secondary") => `<button type="button" class="btn btn-${soort}" data-im-x-toast="${sleutel}">${tekst}</button>`;
const leegKader = (cls, hint, inhoud = "", rust = "") =>
  `<div class="${P}kader ${X}kader ${cls}"${rust ? ` data-im-x-toast-rust="${rust}"` : ""}>${inhoud || schets(hint)}<div class="${P}regio" role="region" aria-label="Meldingen" aria-live="polite"></div></div>`;
const live = `<p class="sr-only ${X}live" aria-live="polite"></p>`;

export const varianten = [
  variant(
    "Stapel met diepte",
    `${leegKader(`${X}stapel`, "Klik een paar keer op Toon melding.", "", "btw,back,opgeslagen")}<div class="${P}demo">${demoKnop("opgeslagen", "Toon melding: succes")}${demoKnop("back", "Toon melding: info")}<button type="button" class="btn btn-text" data-im-x-toast-alle disabled>Alle meldingen tonen (0)</button></div>`,
    "Nieuwe toasts schuiven vóór de oude; de stapel ligt met diepte over elkaar en waaiert uit bij aanwijzen, focus of de knop Alle meldingen tonen. Uitgewaaierd pauzeren alle timers.",
  ),
  variant(
    "Ongedaan maken met aftelring",
    `${leegKader(
      `${X}ongedaan`,
      "",
      `<ul class="${X}rijen" aria-label="Verkoopfacturen">${[
        ["Factuur 2026-0142", "Bakkerij De Molen", "€&nbsp;1.234,56"],
        ["Factuur 2026-0143", "Studio Noord", "€&nbsp;780,00"],
        ["Factuur 2026-0144", "Fietsenmaker Jansen", "€&nbsp;96,80"],
      ]
        .map(([n, k, b]) => `<li data-naam="${n}"><span><strong>${n}</strong> · ${k} · ${b}</span><button type="button" class="btn btn-text ${P}actie" data-im-x-toast-archiveer aria-label="${n} archiveren">Archiveren</button></li>`)
        .join("")}</ul>`,
      "lijst",
    )}`,
    "Archiveer een factuur: de rij schuift weg en de toast biedt Ongedaan maken met een ring die de resterende 8 seconden aftelt (een @property-waarde). Ongedaan maken zet de rij terug en geeft de focus aan de rij.",
  ),
  variant(
    "Van bezig naar klaar",
    `${leegKader(`${X}import`, "De import loopt in dezelfde toast door tot het resultaat.", "", "eerder")}${live}<div class="${P}demo">${demoKnop("import", "Bankafschrift importeren", "primary")}</div>`,
    "Eén toast voor de hele handeling: eerst bezig met een spinner en een voortgangslijn, daarna zet dezelfde toast zich om naar het resultaat met de actie Bekijken en verdwijnt pas dan vanzelf.",
  ),
  variant(
    "Telefoon: boven de onderbalk",
    `<div class="${P}tel ${X}kader ${X}tel" data-im-x-toast-rust="bewaardTel"><div class="${X}scherm"><h4>Nieuwe factuur</h4><span class="${P}lijn" style="width:60%" aria-hidden="true"></span><span class="${P}blok" aria-hidden="true"></span>${demoKnop("bewaardTel", "Opslaan", "primary")}</div><div class="${P}regio" role="region" aria-label="Meldingen" aria-live="polite"></div>${onderbalk}</div>`,
    "Op de telefoon verschijnt de toast over de volle breedte vlak boven de onderbalk, binnen bereik van de duim. Veeg hem omlaag om te sluiten; vasthouden pauzeert de tijd. De knop × doet hetzelfde.",
  ),
  variant(
    "Kritiek blijft staan",
    `${leegKader(`${X}kritiek`, "Een fout verdwijnt nooit vanzelf.", "", "sync")}<div class="${P}demo">${demoKnop("sync", "Fout simuleren")}${demoKnop("btw", "Herinnering tonen")}</div>`,
    "Een fout tekent een rode lijn langs de rand en het icoon geeft twee rustige golven; daarna is het stil. Hij blijft staan tot u sluit of Opnieuw proberen kiest, dat in dezelfde stapel bezig en daarna het resultaat toont.",
  ),
  variant(
    "Lichtspoor met pauze",
    `${leegKader(`${X}licht`, "Wijs de toast aan of geef hem focus: de tijd staat stil.", "", "bewaard")}<div class="${P}demo">${demoKnop("bewaard", "Wijziging bewaren", "primary")}</div>`,
    "Een zacht lichtspoor glijdt eenmaal over de toast en het vinkje veert in. Aanwijzen of focus zet de tijdlijn stil en toont gepauzeerd; zo leest iedereen de melding in eigen tempo.",
  ),
  variant(
    "Herhalingen samenvoegen",
    `${leegKader(`${X}samen`, "Klik meerdere keren op Opslaan.", "", "concept")}${live}<div class="${P}demo">${demoKnop("concept", "Opslaan")}${demoKnop("btwcode", "Btw-code wijzigen")}</div>`,
    "Dezelfde melding binnen de duur stapelt niet opnieuw: de bestaande toast telt op (× 3) met een kleine sprong en de tijd begint opnieuw. Een andere melding komt er gewoon bij.",
  ),
  variant(
    "Telefoon: eiland met voorstel",
    `<div class="${P}tel ${X}kader ${X}eiland ${X}teleiland" data-im-x-toast-rust="voorstel"><div class="${X}scherm"><h4>Bankmutaties</h4><span class="${P}lijn" style="width:60%" aria-hidden="true"></span><span class="${P}blok" aria-hidden="true"></span>${demoKnop("voorstel", "Voorstel ontvangen")}</div><div class="${P}regio" role="region" aria-label="Meldingen" aria-live="polite"></div>${onderbalk}</div>`,
    "Op de telefoon groeit een voorstel van de assistent bovenin uit een smal eiland tot een kaart; de onderbalk blijft vrij. Het blijft staan tot u kiest (Bekijken of Niet nu); de assistent stelt alleen voor en boekt nooit zelf.",
  ),
];
