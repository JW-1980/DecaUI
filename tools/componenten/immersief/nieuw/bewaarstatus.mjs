// Sectie Bewaarstatus: het item "automatisch bewaren" in de statusbalk met de lade Bewaargeschiedenis.
// Bestaat in apps/web/src/app/frame/AutosaveStatus.tsx (niet in packages/ui). Ontwerpverkenning (§2.1).
import { variant, staat } from "../runtime.mjs";

const P = {
  save: '<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/><path d="M7 3v4a1 1 0 0 0 1 1h7"/>',
  bezig: '<path d="M21 12a9 9 0 1 1-6.22-8.56"/>',
  vink: '<path d="M20 6 9 17l-5-5"/>',
  let: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
  chev: '<path d="m6 9 6 6 6-6"/>',
  kruis: '<path d="M18 6 6 18M6 6l12 12"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  wifi: '<path d="M5 12.5a10 10 0 0 1 14 0"/><path d="M2 9a15 15 0 0 1 20 0"/><path d="M8.5 16a5 5 0 0 1 7 0"/><path d="M12 20h.01"/>',
};
const ic = (n, cls = "") =>
  `<svg class="nw-bewaarstatus-ic ${cls}" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[n]}</svg>`;

const N = "nw-bewaarstatus-";
const X = "im-x-bewaarstatus-";
const TITEL_AAN = "Elke wijziging wordt in de versleutelde database bewaard. Niets gaat naar de cloud.";
const TITEL_FOUT = "De invoer is niet bewaard. Uw invoer blijft op dit scherm staan; probeer het opnieuw.";
const OPEN = "Automatisch bewaren: bekijk wat is bewaard en wanneer";

/** De momenten van deze sessie, nieuwste eerst (tijd met seconden, naam van het scherm of record). */
const M = [
  ["14:32:07", "Verkoopfactuur 2026-0142"],
  ["14:29:51", "Relatie Molenaar Meel"],
  ["14:21:18", "Inkoopfactuur Bakkerij De Korf"],
  ["14:12:40", "Verkoopfactuur 2026-0141"],
];
const nu = `<span class="${N}nu">Nu</span>`;
const rij = ([tijd, naam], i) =>
  `<li data-naam="${naam}"${i === 0 ? ` class="${N}eerste"` : ""}><time datetime="2026-11-25T${tijd}" aria-label="Opgeslagen om ${tijd}">${tijd}</time><span class="${N}naam"><span>${naam}</span>${i === 0 ? nu : ""}</span><span class="${N}bewaard">${ic("vink")}Bewaard</span></li>`;

/** De lade: een modaal blad met kop, de lijst (focusbare regio) en de voettekst, of de lege tekst. */
const lade = (id, momenten, { open = false, anim = false, cls = "", demo = "" } = {}) =>
  `<div class="${N}laag${open ? ` ${N}open` : ""}"${open ? "" : " hidden"}${anim ? " data-im-anim" : ""}><div class="${N}sluier" data-nw-bs-sluit aria-hidden="true"></div><div class="${N}lade ${cls}" id="${id}" role="dialog" aria-labelledby="${id}-kop" aria-describedby="${id}-ond">${cls.includes("blad") ? `<span class="${X}greep" aria-hidden="true"></span>` : ""}<div class="${N}ladekop"><div><h4 id="${id}-kop">Bewaargeschiedenis</h4><p id="${id}-ond">Wat in deze sessie automatisch is bewaard en wanneer.</p></div><button type="button" class="${N}sluit" data-nw-bs-sluit aria-label="Sluiten">${ic("kruis")}</button></div>${
    momenten.length
      ? `${demo}<div class="${N}regio" role="region" aria-label="Bewaargeschiedenis" tabindex="0"><ul class="${N}lijst"${demo ? " data-im-x-bs-flip" : ""}>${momenten.map(rij).join("")}</ul></div><p class="${N}voet">Deze lijst toont alleen het moment van bewaren; de invoer zelf staat in het record. Waar het scherm een geschiedenis heeft, staan de versies bij Geschiedenis in het formulier.</p>`
      : `<div class="${N}leeg"><p>Nog niets bewaard in deze sessie.</p><p>Zodra u iets wijzigt, verschijnt de opslag hier.</p></div>`
  }</div></div>`;

const foutInhoud = `${ic("let")}<span>Niet opgeslagen — <button type="button" class="${N}link" data-nw-bs-opnieuw>Opnieuw proberen</button> · <button type="button" class="${N}link" data-nw-bs-negeer>Negeren</button></span>`;

/** Het item zelf: de knop met de stand, het foutitem (live) en bij een fout de knop Bewaargeschiedenis. */
const plek = (stand, id, { tijd = "14:32", open = false, cls = "", attr = "", kort = false, rol = false, glans = false, naam = "Verkoopfactuur 2026-0142" } = {}) => {
  const tijdTekst = rol
    ? `<span class="${X}rol" aria-hidden="true"><span data-im-x-bs-oud>${tijd}</span><span data-im-x-bs-nieuw>${tijd}</span></span><span class="${N}sr" data-nw-bs-tijd>${tijd}</span>`
    : `<span data-nw-bs-tijd>${tijd}</span>`;
  const standen = kort
    ? `<span data-s="aan">Aan<span class="${N}sr"> automatisch bewaren</span></span><span data-s="bezig">Opslaan…</span><span data-s="bewaard"><span class="${N}sr">Opgeslagen om </span>${tijdTekst}</span>`
    : `<span data-s="aan">Automatisch bewaren aan</span><span data-s="bezig">Opslaan…</span><span data-s="bewaard">Opgeslagen om ${tijdTekst}</span>`;
  return `<span class="${N}plek ${cls}" data-nw-bs-plek data-stand="${stand}" data-tijd="${stand === "aan" ? "" : tijd}" data-naam="${naam}"${attr}><button type="button" class="${N}knop ${N}hoofd" data-nw-bs-open aria-haspopup="dialog" aria-expanded="${open}" aria-controls="${id}" title="${TITEL_AAN}">${glans ? `<span class="${X}glansvlak" aria-hidden="true"></span>` : ""}<span class="${N}icoon" aria-hidden="true">${ic("save", `${N}i-save`)}${ic("bezig", `${N}i-bezig`)}${ic("vink", `${N}i-vink`)}</span><span class="${N}tekst">${standen}</span><span class="${N}sr"> — ${OPEN}</span>${ic("chev", `${N}chev`)}</button><span class="${N}fout" role="status" aria-live="polite" title="${TITEL_FOUT}">${stand === "fout" ? foutInhoud : ""}</span><button type="button" class="${N}knop ${N}hist" data-nw-bs-open aria-haspopup="dialog" aria-expanded="false" aria-controls="${id}" title="${OPEN}">${ic("save")}<span>Bewaargeschiedenis</span>${ic("chev", `${N}chev`)}</button></span>`;
};

const item = (icoon, tekst) => `<span class="${N}item ${N}succes">${ic(icoon)}<span class="${N}bij">${tekst}</span></span>`;
const balk = (midden, cls = "") =>
  `<footer class="${N}balk ${cls}" aria-label="Status">${item("lock", "Versleuteld")}<span class="${N}ruimte" aria-hidden="true"></span>${midden}${item("wifi", "Online")}</footer>`;
const inhoud = (titel, extra = "") =>
  `<div class="${N}inhoud"><b>${titel}</b><span class="${N}veld"></span><span class="${N}veld" style="width:70%"></span>${extra}</div>`;
const app = (binnen, cls = "") => `<div class="${N}app ${cls}">${binnen}</div>`;
const demo = (tekst, attr = "data-nw-bs-wijzig") => `<button type="button" class="btn btn-secondary ${N}demo" ${attr}>${tekst}</button>`;
const demoRij = (...knoppen) => `<div class="${N}demorij">${knoppen.join("")}</div>`;

export const css = `
.states > .state:has(.${N}breed), .im-grid > .im-state:has(.${N}breed) { grid-column: 1 / -1; }
.${N}app { container-type: inline-size; position: relative; isolation: isolate; display: flex; flex-direction: column; width: 100%; min-width: 0; min-height: 190px; border: 1px solid var(--outline-variant); border-radius: 10px; overflow: hidden; background: var(--surface); text-align: left; }
.${N}hoog { min-height: 430px; }
.${N}hoger { min-height: 560px; }
@media (max-width: 600px) { .${N}hoog { min-height: 520px; } }
.${N}smal { max-width: 340px; margin: 0 auto; border-color: var(--outline); border-radius: 22px; }
.${N}inhoud { flex: 1; display: grid; gap: 8px; align-content: start; padding: 12px 14px; min-width: 0; }
.${N}inhoud b { font-size: .9rem; overflow-wrap: anywhere; }
.${N}veld { display: block; height: 30px; border: 1px solid var(--outline-variant); border-radius: 6px; background: var(--surface-lowest); }
.${N}demorij { display: flex; flex-wrap: wrap; gap: 8px; }
.${N}demo { min-height: 44px; max-width: 100%; white-space: normal; text-align: left; }
.${N}balk { position: relative; display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; min-height: 34px; padding: 4px 12px; border-top: 1px solid var(--outline-variant); background: var(--surface-lowest); color: var(--on-surface-variant); font-size: .78rem; line-height: 1.3; }
.${N}ruimte { flex: 1 1 0; min-width: 0; }
.${N}item { display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; }
.${N}succes { color: var(--succes-tekst); }
.${N}ic { flex: none; width: 14px; height: 14px; }
.${N}sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.${N}plek { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; min-width: 0; max-width: 100%; }
.${N}knop { position: relative; display: inline-flex; align-items: center; gap: 6px; max-width: 100%; min-height: 28px; padding: 2px 8px; border: 1px solid var(--outline-variant); border-radius: 6px; background: transparent; color: var(--primary); font: inherit; white-space: nowrap; cursor: pointer; }
.${N}knop::after { content: ""; position: absolute; inset: -8px -4px; }
.${N}knop:hover, .${N}knop[aria-expanded="true"] { background: var(--surface-container); }
.${N}knop:focus-visible, .${N}link:focus-visible, .${N}sluit:focus-visible, .${N}regio:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${N}chev { width: 12px; height: 12px; }
.${N}icoon { display: inline-grid; flex: none; }
.${N}icoon > svg { grid-area: 1 / 1; }
.${N}tekst > [data-s], .${N}i-bezig, .${N}i-vink { display: none; }
.${N}plek[data-stand="aan"] [data-s="aan"], .${N}plek[data-stand="bezig"] [data-s="bezig"], .${N}plek[data-stand="bewaard"] [data-s="bewaard"] { display: inline; }
.${N}plek[data-stand="bezig"] .${N}i-save { display: none; }
.${N}plek[data-stand="bezig"] .${N}i-bezig { display: block; animation: ${N}draai 1s linear infinite; }
@keyframes ${N}draai { to { transform: rotate(360deg); } }
.${N}plek[data-stand="fout"] > .${N}hoofd, .${N}plek:not([data-stand="fout"]) > .${N}hist, .${N}fout:empty { display: none; }
.${N}fout { display: inline-flex; align-items: flex-start; gap: 6px; min-width: 0; color: var(--aandacht-tekst); white-space: normal; }
.${N}fout > svg { margin-top: 2px; }
.${N}link { position: relative; min-height: 24px; padding: 0 3px; border: 0; border-radius: 3px; background: none; color: inherit; font: inherit; text-decoration: underline; text-underline-offset: 2px; cursor: pointer; }
.${N}link::after { content: ""; position: absolute; inset: -10px -2px; }
.${N}link:hover { text-decoration: none; }
.${N}laag { position: absolute; inset: 0; z-index: 5; }
.${N}laag[hidden] { display: none; }
.${N}sluier { position: absolute; inset: 0; background: rgba(11,28,48,.28); }
.${N}lade { position: absolute; left: 0; right: 0; bottom: 44px; width: min(35rem, calc(100% - 2rem)); max-height: calc(100% - 60px); margin: 0 auto; display: flex; flex-direction: column; border: 1px solid var(--outline-variant); border-radius: 16px; background: var(--surface-lowest); box-shadow: 0 12px 32px rgba(11,28,48,.18); overflow: hidden; color: var(--on-surface); }
.${N}ladekop { display: flex; align-items: flex-start; gap: 12px; padding: 14px 16px 10px; border-bottom: 1px solid var(--surface-container); }
.${N}ladekop > div { min-width: 0; }
.${N}ladekop h4 { margin: 0; font-size: 1rem; }
.${N}ladekop p, .${N}leeg p, .${N}voet { margin: 2px 0 0; color: var(--on-surface-variant); font-size: .82rem; overflow-wrap: anywhere; }
.${N}sluit { flex: none; display: grid; place-items: center; width: 44px; height: 44px; margin: -10px -10px 0 auto; border: 0; border-radius: 8px; background: transparent; color: var(--on-surface-variant); cursor: pointer; }
.${N}sluit:hover { background: var(--surface-container); }
.${N}sluit .${N}ic { width: 18px; height: 18px; }
.${N}regio { flex: 1 1 auto; min-height: 0; overflow: auto; padding: 0 16px; border-radius: 4px; }
.${N}lijst { list-style: none; margin: 0; padding: 0; }
.${N}lijst li { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; padding: 10px 0; border-top: 1px solid var(--surface-container); }
.${N}lijst li:first-child { border-top: 0; }
.${N}lijst li.${N}eerste { margin: 0 -16px; padding: 10px 16px; background: var(--surface); }
.${N}lijst time { font-family: ui-monospace, "Cascadia Mono", Consolas, monospace; font-size: .78rem; font-variant-numeric: tabular-nums; color: var(--on-surface-variant); }
.${N}naam { display: flex; align-items: center; gap: 8px; flex: 1 1 9em; min-width: 0; font-size: .875rem; }
.${N}naam > span:first-child { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.${N}nu, .${N}bewaard { flex: none; display: inline-flex; align-items: center; gap: 4px; padding: 1px 8px; border-radius: 6px; font-size: .72rem; font-weight: 600; }
.${N}nu { background: var(--surface-container); color: var(--primary); }
.${N}bewaard { border: 1px solid var(--succes-rand); background: var(--succes-vlak); color: var(--succes-tekst); }
.${N}bewaard .${N}ic { width: 12px; height: 12px; }
.${N}voet { padding: 10px 16px 14px; border-top: 1px solid var(--surface-container); }
.${N}leeg { padding: 12px 16px 18px; font-size: .9rem; }
.${N}leeg p:first-child { color: var(--on-surface); }
@container (max-width: 459px) {
  .${N}balk { gap: 2px 8px; min-height: 44px; padding: 4px 8px; }
  .${N}balk > .${N}item { order: -1; }
  .${N}ruimte { display: none; }
  .${N}plek { flex: 1 1 0; min-width: min(12em, 100%); justify-content: flex-end; }
  .${N}plek[data-stand="fout"] { justify-content: flex-start; }
  .${N}bij { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  .${N}knop { min-height: 36px; }
  .${N}knop::after { inset: -4px -2px; }
  .${N}lade { bottom: 52px; width: calc(100% - 16px); max-height: calc(100% - 68px); }
}
@media print { .${N}balk { display: none; } }

/* Varianten */
.${X}vloei .${N}tekst, .${X}vloei .${N}icoon { display: inline-grid; }
.${X}vloei .${N}tekst > [data-s], .${X}vloei .${N}icoon > svg.${N}ic { display: block; grid-area: 1 / 1; opacity: 0; transform: translateY(4px); visibility: hidden; transition: opacity .18s ease-out, transform .18s cubic-bezier(.2,.8,.2,1), visibility 0s linear .18s; }
.${X}vloei[data-stand="aan"] [data-s="aan"], .${X}vloei[data-stand="bezig"] [data-s="bezig"], .${X}vloei[data-stand="bewaard"] [data-s="bewaard"], .${X}vloei:not([data-stand="bezig"]) svg.${N}i-save, .${X}vloei[data-stand="bezig"] svg.${N}i-bezig { opacity: 1; transform: none; visibility: visible; transition-delay: 0s; }
.${X}vloei .${N}tekst > [data-s] { white-space: nowrap; text-align: left; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.${N}plek.${X}vloei { flex: none; max-width: 100%; }
.${X}vloei > .${N}hoofd { min-width: 0; }
.${X}vloei .${N}tekst { min-width: 0; overflow: hidden; grid-template-columns: minmax(0, auto); }
.${N}laag[data-im-anim] .${N}sluier { opacity: 0; transition: opacity .24s ease-out; }
.${N}laag[data-im-anim] .${N}lade { opacity: 0; transform: translateY(10px) scale(.98); transform-origin: 80% 100%; transition: opacity .24s ease-out, transform .26s cubic-bezier(.2,.8,.2,1); }
.${N}laag[data-im-anim].${N}open .${N}sluier, .${N}laag[data-im-anim].${N}open .${N}lade { opacity: 1; transform: none; }
.${X}vinkt .${N}i-save { display: none; }
.${X}vinkt .${N}i-vink { display: block; stroke-dasharray: 24; animation: ${X}teken .2s cubic-bezier(.2,.8,.2,1) both; }
.${X}vinkt .${N}icoon, .${X}vinkt [data-s="bewaard"] { color: var(--succes-tekst); }
.${X}vinkplek .${N}i-save { animation: ${X}in .15s ease-out; }
@keyframes ${X}teken { from { stroke-dashoffset: 24; } to { stroke-dashoffset: 0; } }
@keyframes ${X}in { from { opacity: 0; transform: translateY(3px); } }
.${X}fouten .${N}fout:not(:empty), .${X}fouten .${N}hoofd, .${X}fouten .${N}hist { animation: ${X}in .2s cubic-bezier(.2,.8,.2,1); }
.${X}fouten[data-stand="fout"] .${N}fout { padding: 2px 8px; border: 1px solid var(--aandacht-rand); border-radius: 6px; background: var(--aandacht-vlak); }
.${X}rol { display: inline-grid; overflow: hidden; height: 1.3em; vertical-align: bottom; }
.${X}rol > span { grid-area: 1 / 1; font-variant-numeric: tabular-nums; }
.${X}rol > [data-im-x-bs-nieuw] { transform: translateY(100%); }
.${X}rollen .${X}rol > span { transition: transform .18s cubic-bezier(.2,.8,.2,1); }
.${X}rollen .${X}rol > [data-im-x-bs-oud] { transform: translateY(-100%); }
.${X}rollen .${X}rol > [data-im-x-bs-nieuw] { transform: none; }
.${X}greep { display: block; width: 40px; height: 4px; margin: 8px auto 0; border-radius: 2px; background: var(--outline-variant); }
.${N}lade.${X}blad { bottom: 0; width: 100%; max-height: calc(100% - 48px); border-width: 1px 0 0; border-radius: 18px 18px 0 0; }
.${N}laag[data-im-anim] .${X}blad { transform: translateY(100%); transition: opacity .2s ease-out, transform .28s cubic-bezier(.2,.8,.2,1); }
.${N}lade.${X}blad .${N}lijst li { min-height: 44px; }
.${X}telkop { display: flex; align-items: center; min-height: 44px; padding: 0 14px; border-bottom: 1px solid var(--outline-variant); background: var(--surface-lowest); font-weight: 600; font-size: .9rem; }
.${X}kort .${N}hoofd { gap: 5px; }
.${X}nieuw { animation: ${X}in .24s cubic-bezier(.2,.8,.2,1); }
.${X}herdemo { flex: none; margin: 10px 16px 4px; }
.${X}glansvlak { position: absolute; inset: 0; border-radius: inherit; overflow: hidden; pointer-events: none; }
.${X}glansvlak::before { content: ""; position: absolute; top: 0; bottom: 0; left: 0; width: 60%; background: linear-gradient(100deg, transparent, rgba(49,107,243,.16) 45%, rgba(124,58,237,.10) 55%, transparent); transform: translateX(-120%); opacity: 0; }
.${X}glanst .${X}glansvlak::before { animation: ${X}glans .5s cubic-bezier(.4,0,.2,1) both; }
@keyframes ${X}glans { 0% { transform: translateX(-120%); opacity: 1; } 100% { transform: translateX(200%); opacity: 1; } }
@media (prefers-reduced-motion: reduce) {
  .${N}plek[data-stand="bezig"] .${N}i-bezig { animation: none; }
  .${X}glansvlak::before, .${X}vinkt .${N}i-vink, .${X}vinkplek .${N}i-save, .${X}fouten .${N}fout:not(:empty), .${X}fouten .${N}hoofd, .${X}fouten .${N}hist, .${X}nieuw { animation: none; }
  .${X}vloei .${N}tekst > [data-s], .${X}vloei .${N}icoon > svg.${N}ic, .${N}laag[data-im-anim] .${N}sluier, .${N}laag[data-im-anim] .${N}lade, .${X}rollen .${X}rol > span { transition: none; }
}
`;

export const js = `(() => {
  const rustig = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const plus = (t) => { const [u, m] = t.split(":").map(Number); const tot = (u * 60 + m + 1) % 1440; return String(Math.floor(tot / 60)).padStart(2, "0") + ":" + String(tot % 60).padStart(2, "0"); };
  const fig = (el) => el.closest("figure");
  const FOUT = ${JSON.stringify(foutInhoud)};
  const vink = ${JSON.stringify(ic("vink"))};
  const knoppenVoor = (lade) => fig(lade).querySelectorAll('[aria-controls="' + lade.id + '"]');
  const focusbaar = (lade) => [...lade.querySelectorAll("button, [tabindex='0']")].filter((el) => el.offsetParent !== null);
  const openen = (knop) => {
    const lade = document.getElementById(knop.getAttribute("aria-controls"));
    if (!lade || fig(lade) !== fig(knop)) return;
    const laag = lade.parentElement;
    laag._terug = knop;
    laag.hidden = false; void laag.offsetWidth; laag.classList.add("nw-bewaarstatus-open");
    lade.setAttribute("aria-modal", "true");
    knoppenVoor(lade).forEach((k) => k.setAttribute("aria-expanded", "true"));
    const sluit = lade.querySelector(".nw-bewaarstatus-sluit"); if (sluit) sluit.focus({ preventScroll: true });
  };
  const sluiten = (laag) => {
    const lade = laag.querySelector(".nw-bewaarstatus-lade");
    laag.classList.remove("nw-bewaarstatus-open");
    lade.removeAttribute("aria-modal");
    knoppenVoor(lade).forEach((k) => k.setAttribute("aria-expanded", "false"));
    const duur = laag.hasAttribute("data-im-anim") && !rustig() ? 280 : 0;
    setTimeout(() => { if (!laag.classList.contains("nw-bewaarstatus-open")) laag.hidden = true; }, duur);
    const terug = laag._terug || [...knoppenVoor(lade)].find((k) => k.offsetParent !== null);
    if (terug && terug.offsetParent !== null) terug.focus({ preventScroll: true });
  };
  const voegToe = (f, naam, tijd) => {
    const ul = f.querySelector(".nw-bewaarstatus-lijst"); if (!ul) return;
    const flip = ul.hasAttribute("data-im-x-bs-flip") && !rustig();
    const voor = new Map([...ul.children].map((li) => [li, li.getBoundingClientRect().top]));
    let li = [...ul.children].find((x) => x.dataset.naam === naam);
    const nieuw = !li;
    if (nieuw) { li = document.createElement("li"); li.dataset.naam = naam; li.innerHTML = '<time></time><span class="nw-bewaarstatus-naam"><span></span></span><span class="nw-bewaarstatus-bewaard">' + vink + 'Bewaard</span>'; li.querySelector(".nw-bewaarstatus-naam span").textContent = naam; }
    const tijdEl = li.querySelector("time"); tijdEl.textContent = tijd; tijdEl.dateTime = "2026-11-25T" + tijd; tijdEl.setAttribute("aria-label", "Opgeslagen om " + tijd);
    ul.prepend(li);
    ul.querySelectorAll(".nw-bewaarstatus-nu").forEach((b) => b.remove());
    [...ul.children].forEach((x, i) => x.classList.toggle("nw-bewaarstatus-eerste", i === 0));
    const badge = document.createElement("span"); badge.className = "nw-bewaarstatus-nu"; badge.textContent = "Nu";
    li.querySelector(".nw-bewaarstatus-naam").append(badge);
    if (!flip) return;
    if (nieuw) li.classList.add("im-x-bewaarstatus-nieuw");
    for (const [x, top] of voor) {
      const dy = top - x.getBoundingClientRect().top; if (!dy) continue;
      x.style.transition = "none"; x.style.transform = "translateY(" + dy + "px)"; void x.offsetWidth;
      x.style.transition = "transform .24s cubic-bezier(.2,.8,.2,1)"; x.style.transform = "";
      setTimeout(() => { x.style.transition = ""; }, 300);
    }
  };
  const zet = (plek, stand) => {
    plek.dataset.stand = stand;
    const fout = plek.querySelector(".nw-bewaarstatus-fout");
    if (stand === "fout") fout.innerHTML = FOUT; else if (fout.firstChild) fout.textContent = "";
  };
  const naBewaren = (plek, t) => {
    const oud = plek.querySelector("[data-im-x-bs-oud]"), nieuw = plek.querySelector("[data-im-x-bs-nieuw]");
    if (oud && nieuw && !rustig()) {
      nieuw.textContent = t; plek.classList.remove("im-x-bewaarstatus-rollen"); void plek.offsetWidth;
      requestAnimationFrame(() => plek.classList.add("im-x-bewaarstatus-rollen"));
      setTimeout(() => { oud.textContent = t; plek.classList.remove("im-x-bewaarstatus-rollen"); }, 220);
    } else if (oud && nieuw) { oud.textContent = t; nieuw.textContent = t; }
    if (plek.hasAttribute("data-im-x-bs-vink")) {
      clearTimeout(plek._vink); plek.classList.add("im-x-bewaarstatus-vinkt");
      plek._vink = setTimeout(() => plek.classList.remove("im-x-bewaarstatus-vinkt"), 3000);
    }
    if (plek.hasAttribute("data-im-x-bs-glans")) { plek.classList.remove("im-x-bewaarstatus-glanst"); void plek.offsetWidth; plek.classList.add("im-x-bewaarstatus-glanst"); }
  };
  const bewaar = (plek) => {
    if (plek.dataset.stand === "bezig") return;
    zet(plek, "bezig");
    setTimeout(() => {
      const t = plek.dataset.tijd ? plus(plek.dataset.tijd) : "14:33";
      plek.dataset.tijd = t;
      plek.querySelectorAll("[data-nw-bs-tijd]").forEach((e) => { e.textContent = t; });
      zet(plek, "bewaard");
      naBewaren(plek, t);
      voegToe(fig(plek), plek.dataset.naam, t + ":05");
    }, 900);
  };
  const mislukt = (plek) => { if (plek.dataset.stand === "bezig") return; zet(plek, "bezig"); setTimeout(() => zet(plek, "fout"), 700); };
  const plekIn = (el) => el.closest("[data-nw-bs-plek]") || (fig(el) && fig(el).querySelector("[data-nw-bs-plek]"));
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-nw-bs-open], [data-nw-bs-sluit], [data-nw-bs-wijzig], [data-nw-bs-mislukt], [data-nw-bs-opnieuw], [data-nw-bs-negeer], [data-im-x-bs-herbewaar]");
    if (!el || !fig(el)) return;
    if (el.matches("[data-nw-bs-open]")) {
      const lade = document.getElementById(el.getAttribute("aria-controls"));
      if (lade && lade.parentElement.classList.contains("nw-bewaarstatus-open")) sluiten(lade.parentElement); else openen(el);
    } else if (el.matches("[data-nw-bs-sluit]")) sluiten(el.closest(".nw-bewaarstatus-laag"));
    else if (el.matches("[data-nw-bs-opnieuw]")) { const p = plekIn(el); if (p) { bewaar(p); p.querySelector(".nw-bewaarstatus-hoofd").focus({ preventScroll: true }); } }
    else if (el.matches("[data-nw-bs-wijzig]")) { const p = plekIn(el); if (p) bewaar(p); }
    else if (el.matches("[data-nw-bs-mislukt]")) { const p = plekIn(el); if (p) mislukt(p); }
    else if (el.matches("[data-nw-bs-negeer]")) { const p = plekIn(el); if (p) { zet(p, p.dataset.tijd ? "bewaard" : "aan"); p.querySelector(".nw-bewaarstatus-hoofd").focus({ preventScroll: true }); } }
    else if (el.matches("[data-im-x-bs-herbewaar]")) {
      const f = fig(el); const n = (el._n = ((el._n || 0) + 1) % 3);
      const namen = ["Relatie Molenaar Meel", "Inkoopfactuur Bakkerij De Korf", "Verkoopfactuur 2026-0142"];
      const sec = String(10 + (el._t = ((el._t || 0) + 7) % 50)).padStart(2, "0");
      voegToe(f, namen[(n + 2) % 3], "14:33:" + sec);
    }
  });
  document.addEventListener("keydown", (e) => {
    const lade = e.target.closest && e.target.closest(".nw-bewaarstatus-lade");
    if (!lade || !fig(lade)) return;
    if (e.key === "Escape") { e.preventDefault(); sluiten(lade.parentElement); return; }
    if (e.key !== "Tab") return;
    const els = focusbaar(lade); if (!els.length) return;
    const eerste = els[0], laatste = els[els.length - 1];
    if (e.shiftKey && document.activeElement === eerste) { e.preventDefault(); laatste.focus(); }
    else if (!e.shiftKey && document.activeElement === laatste) { e.preventDefault(); eerste.focus(); }
  });
  document.addEventListener("im-herspeel", (e) => {
    const p = e.target.querySelector && e.target.querySelector("[data-im-x-bs-glans], [data-im-x-bs-vink]");
    if (p && p.dataset.stand === "bewaard") naBewaren(p, p.dataset.tijd);
  });
})();`;

const sid = (n) => `${N}s${n}-lade`;
const vid = (n) => `${X}v${n}-lade`;

export const sectie = {
  titel: "Bewaarstatus",
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/Bewaarstatus.tsx",
  exports: ["Bewaarstatus"],
  doel: "Het item in de statusbalk dat zegt of automatisch bewaren aan staat, bezig is, wanneer het laatst lukte of dat het mislukte, met de lade *Bewaargeschiedenis*. Bewaren is een concept bewaren in de versleutelde lokale database: geen boeking en niets naar de cloud. Het bestaat eenmalig in apps/web/src/app/frame/AutosaveStatus.tsx (`AutosaveStatus` met de interne `BewaargeschiedenisLade`, gebouwd op `Statusitem` en `Dialoog variant=\"lade\"`), gebruikt in 2 bestanden (apps/web/src/app/App.tsx en apps/web/src/app/StartZonderAdministratie.tsx); niet in packages/ui. Nergens los nagebouwd, maar drie catalogusvarianten (statusbalk *Bewaarring*, bovenbalk *Bewaarstatus met ring*, tekstvak *Concept bewaren*) tonen een eigen bewaaranimatie. Alleen in de desktop-app: in de browser is er geen lokale database. Anders dan Statusregel (uitkomst bij een knop), Revisiehistorie (versies van een document) en Toast (vluchtige melding).",
  props: [
    ["(geen props)", "—", "`AutosaveStatus` heeft geen props: het leest de samengevatte stand met `useAutosaveStatus()` uit apps/web/src/app/autosave.ts en geeft `null` buiten de desktop (`isDesktop()`)."],
    ["stand", '"laden" | "schonen" | "wacht" | "bezig" | "bewaard" | "fout"', "De ernstigste stand over alle open formulieren (fout gaat voor bezig, bezig voor wacht …). `bezig` toont *Opslaan…*, `fout` *Niet opgeslagen*; anders *Opgeslagen om hh:mm* als er een tijd is, of *Automatisch bewaren aan*."],
    ["laatsteBewaard", "string | null", "Tijdstip (ISO-8601) van de laatste geslaagde opslag; blijft staan nadat het formulier is verlaten."],
    ["opnieuw", "(() => void) | null", "Herhaalt elke mislukte opslag; alleen dan staan *Opnieuw proberen* en *Negeren* (`negeerKladFouten`) in het item. Er is geen automatische herhaling."],
    ["momenten", "readonly Bewaarmoment[]", "`{ tijd, naam, route }`, nieuwste eerst, hoogstens 50 en één regel per record (een nieuwe opslag van hetzelfde record schuift naar boven); een nieuwe sessie wist de lijst."],
    ["BewaargeschiedenisLade: open, onOpenChange, momenten", "boolean, (open) => void, Bewaarmoment[]", "Intern: de modale lade (focusval, Escape, focus terug) met titel, ondertitel, *Sluiten* en de voettekst; leeg met de hulptekst."],
  ],
  staten: [
    staat("Aan, nog niets bewaard", app(inhoud("Nieuwe administratie") + balk(plek("aan", sid(1))) + lade(sid(1), [])), "Vóór de eerste opslag: *Automatisch bewaren aan*. Ook dan is het item een knop; de lade is leeg. De titel (`title`) zegt dat niets naar de cloud gaat."),
    staat("Bezig", app(inhoud("Verkoopfactuur 2026-0142") + balk(plek("bezig", sid(2))) + lade(sid(2), M)), "*Opslaan…* met een draaiend pictogram, alleen zolang het bewaren loopt. Stil voor de schermlezer: de stand wisselt meerdere keren per seconde."),
    staat("Opgeslagen om 14:32", app(inhoud("Verkoopfactuur 2026-0142") + balk(plek("bewaard", sid(3))) + lade(sid(3), M)), "Het tijdstip van de laatste geslaagde opslag, ook nadat het formulier is verlaten. Klik opent de bewaargeschiedenis."),
    staat("Niet opgeslagen", app(inhoud("Verkoopfactuur 2026-0142") + balk(plek("fout", sid(4))) + lade(sid(4), M)), "Een mislukte opslag blijft staan (live-regio, aandachtskleur) tot zij lukt of wordt genegeerd; *Opnieuw proberen* en *Negeren* werken in deze demo. Daarnaast blijft *Bewaargeschiedenis* bereikbaar. In de code zijn deze knoppen 24 px hoog; hier is het raakvlak met een pseudo-element vergroot."),
    staat("Bewaargeschiedenis open", app(inhoud("Verkoopfactuur 2026-0142") + balk(plek("bewaard", sid(5), { open: true })) + lade(sid(5), M, { open: true }), `${N}hoog ${N}breed`), "Een modaal blad boven de statusbalk, hoogstens 35rem breed: tijd tot op de seconde, naam, *Nu* bij de nieuwste en *Bewaard*. De statusbalk blijft gedimd zichtbaar. Escape of *Sluiten* zet de focus terug op het item."),
    staat("Lege bewaargeschiedenis", app(inhoud("Nieuwe administratie") + balk(plek("aan", sid(6), { open: true })) + lade(sid(6), [], { open: true }), `${N}hoog`), "Zonder momenten geen lijst en geen voettekst, alleen wat er ontbreekt en wanneer het verschijnt."),
    staat("Smal venster (telefoonbreedte)", app(inhoud("Relatie Molenaar Meel") + balk(plek("bewaard", sid(7), { open: true, naam: "Relatie Molenaar Meel" })) + lade(sid(7), M.slice(0, 3), { open: true }), `${N}hoger ${N}smal`), "Onder 460 px containerbreedte verliezen *Versleuteld* en *Online* hun zichtbare tekst (blijft toegankelijke naam); het bewaaritem houdt zijn tekst. De lade loopt bijna over de volle breedte, zoals `w-[min(35rem,calc(100vw-2rem))]` in de code."),
  ],
  verbeterpunten: [
    "Voorstel: `Bewaarstatus` naar packages/ui verhuizen met de stand als props (`stand`, `laatsteBewaard`, `opnieuw`, `negeer`, `momenten`), zodat de drie catalogusvarianten met een eigen bewaaranimatie (statusbalk, bovenbalk, tekstvak) één bron krijgen en testbaar zijn zonder de autosave-module.",
    "Voorstel: *Opnieuw proberen* en *Negeren* een raakvlak van 44 px geven; nu zijn het onderstreepte knoppen van 24 px (`min-h-6`) midden in een smalle balk.",
    "Voorstel: op smalle vensters de tekst inkorten tot het pictogram met het tijdstip (de volle tekst als toegankelijke naam) en de stand bij een wissel op dezelfde plek laten overvloeien in plaats van de breedte te laten springen (variant *Stand vloeit over*).",
  ],
};

export const varianten = [
  variant(
    "Stand vloeit over",
    app(inhoud("Verkoopfactuur 2026-0142", demoRij(demo("Wijziging maken (voorbeeld)"))) + balk(plek("bewaard", vid(1), { cls: `${X}vloei` })) + lade(vid(1), M)),
    "Pictogram en tekst wisselen op dezelfde plek met een korte overvloeier van 180 ms (*Opgeslagen* → *Opslaan…* → *Opgeslagen om 14:33*). Het item houdt de breedte van de langste tekst, zodat de balk niet verspringt. Het draaiende pictogram loopt alleen zolang er wordt bewaard."
  ),
  variant(
    "Lade komt uit het item",
    app(inhoud("Inkoopfactuur Bakkerij De Korf") + balk(plek("bewaard", vid(2), { naam: "Inkoopfactuur Bakkerij De Korf" })) + lade(vid(2), M, { anim: true }), `${N}hoog`),
    "Klik op het item: de sluier vervaagt in en de lade komt in 260 ms uit de richting van het item (kleine verschuiving en schaal vanaf rechtsonder). Sluiten speelt het omgekeerd en zet de focus terug."
  ),
  variant(
    "Vinkje na opslaan",
    app(inhoud("Verkoopfactuur 2026-0142", demoRij(demo("Wijziging maken (voorbeeld)"))) + balk(plek("bewaard", vid(3), { cls: `${X}vinkplek`, attr: " data-im-x-bs-vink" })) + lade(vid(3), M)),
    "Na een geslaagde opslag tekent het pictogram zich in 200 ms tot een groen vinkje met het nieuwe tijdstip, en keert na 3 seconden terug naar het gewone pictogram. Een bevestiging op de plek van de handeling, zonder toast."
  ),
  variant(
    "Fout blijft staan tot herstel",
    app(inhoud("Verkoopfactuur 2026-0142", demoRij(demo("Opslag laten mislukken (voorbeeld)", "data-nw-bs-mislukt"), demo("Wijziging maken (voorbeeld)"))) + balk(plek("bewaard", vid(4), { cls: `${X}fouten`, attr: " data-im-x-bs-vink" })) + lade(vid(4), M)),
    "Een mislukte opslag valt zacht in als omkaderd aandachtsitem met *Opnieuw proberen* en *Negeren*, en blijft staan: er is geen automatische herhaling. Opnieuw proberen bevestigt met een klein vinkje; negeren keert terug naar het laatste tijdstip."
  ),
  variant(
    "Tijd rolt mee",
    app(inhoud("Relatie Molenaar Meel", demoRij(demo("Wijziging maken (voorbeeld)"))) + balk(plek("bewaard", vid(5), { rol: true, naam: "Relatie Molenaar Meel" })) + lade(vid(5), M)),
    "Bij een nieuwe opslag rolt het tijdstip in 180 ms een regel omhoog naar de nieuwe minuut, zodat zichtbaar is dat de tijd veranderde. De schermlezer leest alleen de eindwaarde."
  ),
  variant(
    "Telefoon: onderblad op volle breedte",
    app(`<div class="${X}telkop">Verkoopfactuur 2026-0142</div>` + inhoud("Regels", demoRij(demo("Wijziging maken (voorbeeld)"))) + balk(plek("bewaard", vid(6), { kort: true, cls: `${X}kort ${X}vloei` })) + lade(vid(6), M.slice(0, 3), { anim: true, cls: `${X}blad` }), `${N}hoger ${N}smal`),
    "Voorstel voor smal: in de balk alleen het pictogram met *14:32* (de volle tekst als toegankelijke naam); de lade schuift in 280 ms als onderblad met greep over de volle breedte omhoog. Tik op de sluier, *Sluiten* of Escape sluit."
  ),
  variant(
    "Telefoon: record schuift naar boven",
    app(`<div class="${X}telkop">Overzicht</div>` + inhoud("Bewaren") + balk(plek("bewaard", vid(7), { open: true, kort: true })) + lade(vid(7), M, { open: true, cls: `${X}blad`, demo: `<button type="button" class="btn btn-secondary ${N}demo ${X}herdemo" data-im-x-bs-herbewaar>Ander record opnieuw bewaren (voorbeeld)</button>` }), `${N}hoger ${N}smal`),
    "Voorstel voor smal (balk en onderblad als variant 6); de volgorde van de lijst volgt de code: één regel per record. Wordt een record opnieuw bewaard, dan glijdt zijn regel in 240 ms naar boven met het nieuwe tijdstip en schuift *Nu* mee; de andere regels schuiven een plek op."
  ),
  variant(
    "Eén glans na opslaan",
    app(inhoud("Verkoopfactuur 2026-0142", demoRij(demo("Wijziging maken (voorbeeld)"))) + balk(plek("bewaard", vid(8), { glans: true, attr: " data-im-x-bs-glans" })) + lade(vid(8), M)),
    "Decoratief: na een geslaagde opslag strijkt één zachte blauwe glans in 500 ms over het item en verdwijnt. Alleen als accent op een scherm met het niveau *Rijk* (onboarding of afronden, docs/IMMERSIEF-BEELDTAAL.md §5); niet op invoer- en boekschermen."
  ),
];
