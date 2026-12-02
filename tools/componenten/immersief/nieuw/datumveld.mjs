// Datumveld (bestaand component: packages/ui/src/componenten/Invoer.tsx, export `Datumveld`).
// De toestanden en het script geven het ECHTE gedrag weer: type=text, inputMode=numeric, maskeren tijdens het typen
// (dd-mm-jjjj), lezen en controleren bij verlaten, eigen fout bij een onmogelijke datum en buiten min/max, kalenderpictogram
// als nasuffix, standaard hulptekst. Sinds KEUZE-1-C8 opent de kalenderknop een datumkiezer-dialoog (Kalender).
// De datumlogica staat hier één keer als functies en wordt met `toString()` in het script gezet, zodat de statische
// toestanden en het script dezelfde uitkomst geven.
import { variant, staat } from "../runtime.mjs";

const N = "nw-datumveld-";
const X = "im-x-datumveld-";
let teller = 0;

const HULP = "Gebruik dd-mm-jjjj, bijvoorbeeld 23-11-2026.";
const SJABLOON = "dd-mm-jjjj";
const MAANDEN = ["januari", "februari", "maart", "april", "mei", "juni", "juli", "augustus", "september", "oktober", "november", "december"];
const DAGEN = ["zondag", "maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag"];

const icoonKalender = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="4.5" width="18" height="16.5" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/></svg>`;
const icoonFout = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5h.01"/></svg>`;
const icoonUitleg = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 0 1 4.8.9c0 1.6-2.4 2-2.4 3.5M12 17h.01"/></svg>`;
const icoonVink = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5" pathLength="20"/></svg>`;

// ---- Datumlogica (zelfde regels als packages/ui/src/datum-invoer.ts) ----
function dagenIn(jaar, maand) {
  if (maand < 1 || maand > 12) return 0;
  if (maand === 2) return jaar % 4 === 0 && (jaar % 100 !== 0 || jaar % 400 === 0) ? 29 : 28;
  return [31, 0, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][maand - 1];
}
function leesDatum(invoer) {
  const s = String(invoer).replace(/ /g, " ").trim();
  if (s === "") return { ok: false, reden: "leeg" };
  const nl = /^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})$/.exec(s);
  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  let jaar, maand, dag;
  if (nl) { dag = Number(nl[1]); maand = Number(nl[2]); jaar = Number(nl[3]); }
  else if (iso) { jaar = Number(iso[1]); maand = Number(iso[2]); dag = Number(iso[3]); }
  else return { ok: false, reden: "vorm" };
  if (!(jaar >= 1900 && jaar <= 2200 && maand >= 1 && maand <= 12 && dag >= 1 && dag <= dagenIn(jaar, maand))) return { ok: false, reden: "bestaat_niet", dag, maand, jaar };
  return { ok: true, iso: String(jaar).padStart(4, "0") + "-" + String(maand).padStart(2, "0") + "-" + String(dag).padStart(2, "0"), dag, maand, jaar };
}
function alsInvoer(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso).trim());
  return m ? m[3] + "-" + m[2] + "-" + m[1] : iso;
}
function maskeer(invoer) {
  const c = String(invoer).replace(/\D/g, "").slice(0, 8);
  if (c.length <= 2) return c;
  if (c.length <= 4) return c.slice(0, 2) + "-" + c.slice(2);
  return c.slice(0, 2) + "-" + c.slice(2, 4) + "-" + c.slice(4);
}
function foutTekst(reden) {
  if (reden === "leeg") return "Vul een datum in.";
  if (reden === "bestaat_niet") return "Deze datum bestaat niet. Controleer de dag en de maand.";
  return "Gebruik dd-mm-jjjj, bijvoorbeeld 23-11-2026.";
}
function beoordeel(waarde, min, max, aangeraakt, verplicht) {
  const g = String(waarde).trim() === "" ? { ok: false, reden: "leeg" } : leesDatum(waarde);
  let fout = null;
  if (aangeraakt) {
    if (!g.ok) fout = g.reden === "leeg" && !verplicht ? null : foutTekst(g.reden);
    else if ((min || max) && ((min && g.iso < min) || (max && g.iso > max))) fout = "Kies een datum tussen " + alsInvoer(min || "1900-01-01") + " en " + alsInvoer(max || "2200-12-31") + ".";
  }
  return { g, fout };
}
function nb(t) {
  return String(t).replace(/\d{2}-\d{2}-\d{4}|\d{4}-\d{2}-\d{2}|dd-mm-jjjj/g, (m) => '<span class="nw-datumveld-nb">' + m + "</span>");
}
function foutHtml(id, tekst) {
  tekst = nb(tekst);
  return `<div class="nw-datumveld-fout"><p id="${id}-fout" class="nw-datumveld-fouttekst" role="alert"><span class="nw-datumveld-fouticoon">__ICOON_FOUT__</span><span>${tekst}</span></p><button type="button" class="nw-datumveld-uitlegknop" aria-label="Uitleg bij deze fout" aria-describedby="${id}-fout" aria-expanded="false" aria-controls="${id}-uitleg" data-dv-uitleg>__ICOON_UITLEG__</button><div id="${id}-uitleg" role="group" aria-label="Uitleg bij deze fout" class="nw-datumveld-uitleg" hidden><p><strong>Controleer dit veld</strong></p><p>${tekst}</p><p class="nw-datumveld-uitlegnoot">Pas de invoer aan en probeer het opnieuw. De melding blijft ook onder het veld staan.</p></div></div>`;
}
const foutHtmlTekst = (id, tekst) => foutHtml(id, tekst).replace("__ICOON_FOUT__", icoonFout).replace("__ICOON_UITLEG__", icoonUitleg);

// ---- Opbouw van één veld ----
// o: label, waarde, hulp, aangeraakt, min, max, verplicht, uit, ph, meta, binnen (in de groep), na (onder de hulptekst),
//    addon (eigen html voor het nasuffix), demo (cijfers die "Opnieuw afspelen" typt), demoBlur, uitlezing, cls
const veld = (o = {}) => {
  const { label = "Factuurdatum", waarde = "", hulp = HULP, aangeraakt = false, min = "", max = "", verplicht = false, uit = false, ph = SJABLOON, meta = "", binnen = "", na = "", addon = null, demo = "", demoBlur = true, uitlezing = false, cls = "", voor = "" } = o;
  const i = `${N}${++teller}`;
  const { g, fout } = beoordeel(waarde, min, max, aangeraakt, verplicht);
  const beschr = [`${i}-hulp`, fout ? `${i}-fout` : ""].filter(Boolean).join(" ");
  const uitTekst = !waarde ? "onGelezen: nog niets gelezen" : "onGelezen: " + (g.ok ? `{ ok: true, iso: "${g.iso}" }` : `{ ok: false, reden: "${g.reden}" }`);
  return `<div class="${N}veld ${cls}" data-dv="${i}"${min ? ` data-min="${min}"` : ""}${max ? ` data-max="${max}"` : ""}${verplicht ? " data-verplicht" : ""}${aangeraakt ? ' data-aangeraakt="1"' : ""}${fout ? ' data-fout="1"' : ""}${demo ? ` data-dv-demo="${demo}"` : ""}${demoBlur ? "" : ' data-dv-demo-open="1"'}>
<div class="${N}labelrij"><label class="${N}label" for="${i}">${label}</label><span class="${N}labelrechts">${meta ? `<span class="${N}meta">${meta}</span>` : ""}<span class="${N}badge" data-dv-badge${fout ? "" : " hidden"}>Ongeldige invoer</span></span></div>
${voor}<div class="${N}groep" data-dv-groep><input type="text" inputmode="numeric" autocomplete="off" id="${i}" value="${waarde}" placeholder="${ph}" aria-describedby="${beschr}"${fout ? ' aria-invalid="true"' : ""}${verplicht ? " required" : ""}${uit ? " disabled" : ""}>${binnen}<span class="${N}addon" aria-hidden="true" data-dv-addon>${addon ?? icoonKalender}</span></div>
<p id="${i}-hulp" class="${N}hulp">${nb(hulp)}</p>
<div class="${N}foutvak" data-dv-fout>${fout ? foutHtmlTekst(i, fout) : ""}</div>
${na}${uitlezing ? `<p class="note ${N}uit" data-dv-uit aria-live="polite"><code>${nb(uitTekst)}</code></p>` : ""}
</div>`;
};

const pad = (inhoud) => `<div class="${N}pad">${inhoud}</div>`;
const tel = (inhoud, titel = "Nieuwe factuur") => `<div class="${N}tel"><div class="${N}telkop"><strong>${titel}</strong><span class="note">Concept</span></div><div class="${N}telbody">${inhoud}</div></div>`;

// vaste voorbeelddatum voor de snelkeuzes: 25-11-2026 (woensdag)
const basis = Date.UTC(2026, 10, 25);
const isoVan = (ms) => new Date(ms).toISOString().slice(0, 10);
const snel = [
  ["Vandaag", isoVan(basis)],
  ["Morgen", isoVan(basis + 86400000)],
  ["Eind van de maand", "2026-11-30"],
  ["Over 30 dagen", isoVan(basis + 30 * 86400000)],
];
const cijfersVan = (iso) => alsInvoer(iso).replace(/\D/g, "");

export const css = `
.${N}veld { display: block; min-width: 0; max-width: 100%; }
.${N}veld [hidden], .${X}vol [hidden] { display: none !important; }
.${N}pad { width: 100%; max-width: 360px; min-width: 0; }
.${N}labelrij { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 4px 8px; margin-bottom: 4px; }
.${N}label { font-size: .78rem; font-weight: 600; color: var(--on-surface); overflow-wrap: anywhere; }
.${N}labelrechts { display: inline-flex; align-items: center; gap: 8px; }
.${N}meta { font-size: .74rem; color: var(--on-surface-variant); }
.${N}badge { flex: none; padding: 2px 8px; border-radius: 999px; background: var(--kritiek-vlak); color: var(--kritiek-tekst); font-size: .72rem; font-weight: 600; white-space: nowrap; }
.${N}groep { position: relative; display: flex; width: 100%; min-width: 0; overflow: hidden; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-low); transition: background-color .15s, border-color .15s, box-shadow .3s; }
.${N}groep:focus-within { background: var(--surface-lowest); outline: 2px solid var(--secondary); outline-offset: 0; }
.${N}groep input { flex: 1; min-width: 0; min-height: 44px; padding: 0 12px; border: 0; border-radius: 0; background: transparent; color: var(--on-surface); font: inherit; font-variant-numeric: tabular-nums; }
.${N}groep input:focus, .${N}groep input:focus-visible { outline: none; }
.${N}groep input::placeholder { color: var(--on-surface-variant); opacity: 1; }
.${N}groep input:disabled { cursor: not-allowed; color: var(--on-disabled); }
.${N}addon { flex: none; display: inline-flex; align-items: center; justify-content: center; min-width: 44px; padding: 0 12px; background: var(--surface-container); color: var(--on-surface-variant); border-left: 1px solid var(--outline); }
.${N}veld[data-fout] .${N}groep { border: 2px solid var(--error); background: var(--kritiek-vlak); }
.${N}hulp { margin: 4px 0 0; color: var(--on-surface-variant); font-size: .78rem; overflow-wrap: anywhere; }
.${N}foutvak:empty { display: none; }
.${N}fout { position: relative; display: flex; flex-wrap: wrap; align-items: flex-start; gap: 4px; margin-top: 4px; }
.${N}fouttekst { flex: 1; min-width: 0; display: flex; align-items: flex-start; gap: 4px; margin: 0; color: var(--kritiek-tekst); font-size: .78rem; overflow-wrap: anywhere; }
.${N}fouticoon { flex: none; display: inline-flex; margin-top: 1px; }
.${N}uitlegknop { flex: none; display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; margin: -12px -8px -12px 0; padding: 0; border: 0; border-radius: 50%; background: transparent; color: var(--kritiek-tekst); cursor: pointer; }
.${N}uitlegknop:hover { background: var(--kritiek-vlak); }
.${N}uitleg { flex-basis: 100%; margin-top: 8px; padding: 10px 12px; border: 1px solid var(--outline); border-radius: 8px; background: var(--surface-low); color: var(--on-surface); font-size: .84rem; }
.${N}uitleg p { margin: 0 0 4px; overflow-wrap: anywhere; }
.${N}uitleg .${N}uitlegnoot { margin: 6px 0 0; color: var(--on-surface-variant); font-size: .78rem; }
.${N}nb { white-space: nowrap; }
.${N}uit { margin: 8px 0 0; overflow-wrap: anywhere; }
.${N}uit code { overflow-wrap: anywhere; white-space: normal; }
.${N}tel { width: 100%; max-width: 320px; margin-inline: auto; border: 1px solid var(--outline-variant); border-radius: 20px; background: var(--surface); overflow: hidden; }
.${N}telkop { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; padding: 14px 16px 10px; border-bottom: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.${N}telkop .note { margin: 0; white-space: nowrap; }
.${N}telbody { padding: 14px 12px 16px; min-width: 0; }
@media (prefers-reduced-motion: reduce) { .${N}groep { transition: none; } }

/* ---- Varianten ---- */
.${X}vol { width: 100%; min-width: 0; }
@keyframes ${X}in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
@keyframes ${X}pop { 0% { transform: scale(.8); } 55% { transform: scale(1.14); } 100% { transform: scale(1); } }
@keyframes ${X}pop2 { 0% { transform: scale(.8); } 55% { transform: scale(1.14); } 100% { transform: scale(1); } }
@keyframes ${X}schud { 0%, 100% { transform: translateX(0); } 20% { transform: translateX(-5px); } 40% { transform: translateX(4px); } 60% { transform: translateX(-3px); } 80% { transform: translateX(2px); } }

/* 1 spookmasker: het nog te typen deel staat zacht achter de invoer */
.${X}spook .${N}groep:focus-within { box-shadow: 0 0 0 4px rgba(49,107,243,.14); }
.${X}spooklaag { position: absolute; left: 0; top: 0; bottom: 0; right: 44px; display: flex; align-items: center; padding-left: 12px; overflow: hidden; pointer-events: none; font: inherit; font-variant-numeric: tabular-nums; white-space: pre; }
.${X}getypt { visibility: hidden; }
.${X}rest { color: var(--on-surface-variant); }
.${X}spook .${N}groep input:disabled ~ .${X}spooklaag { display: none; }

/* 2 drie delen: dag, maand en jaar vullen zich */
.${X}delen { list-style: none; display: grid; grid-template-columns: 1fr 1fr 1.4fr; gap: 8px; margin: 10px 0 0; padding: 0; }
.${X}deel { position: relative; min-width: 0; min-height: 44px; padding: 6px 10px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); overflow: hidden; display: flex; align-items: center; justify-content: space-between; gap: 6px; transition: border-color .3s, background-color .3s; }
.${X}deel-t { min-width: 0; display: flex; flex-direction: column; line-height: 1.2; }
.${X}deel-n { font-size: .68rem; color: var(--on-surface-variant); text-transform: uppercase; letter-spacing: .04em; }
.${X}deel-w { font-size: .92rem; font-weight: 600; font-variant-numeric: tabular-nums; color: var(--on-surface-variant); }
.${X}deel-v { flex: none; display: none; color: var(--succes-tekst); }
.${X}deel::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 3px; background: linear-gradient(90deg, #316bf3, #7fa3f5); transform: scaleX(var(--f, 0)); transform-origin: left; transition: transform .4s cubic-bezier(.2,.8,.2,1); }
.${X}deel[data-staat="bezig"] { border-color: #9db8f2; background: var(--info-vlak); }
.${X}deel[data-staat="bezig"] .${X}deel-w { color: var(--on-surface); }
.${X}deel[data-staat="klaar"] { border-color: var(--succes-rand); background: var(--succes-vlak); }
.${X}deel[data-staat="klaar"] .${X}deel-w { color: var(--on-surface); }
.${X}deel[data-staat="klaar"] .${X}deel-v { display: inline-flex; animation: ${X}pop .45s cubic-bezier(.3,1.5,.5,1); }
.${X}deel[data-staat="klaar"]::after { background: var(--succes-tekst); }
.${X}delen[data-fout] .${X}deel { border-color: var(--kritiek-rand); background: var(--kritiek-vlak); }
.${X}delen[data-fout] .${X}deel::after { background: var(--kritiek-tekst); }
.${X}deel-v svg path { stroke-dasharray: 20; stroke-dashoffset: 0; }

/* 3 lezing in gewone taal */
.${X}lezing { display: flex; align-items: center; gap: 12px; margin-top: 10px; padding: 10px 12px; border: 1px solid var(--info-rand); border-radius: 10px; background: var(--info-vlak); min-width: 0; }
.${X}lezing[data-staat="leeg"] { border-style: dashed; border-color: var(--outline-variant); background: var(--surface-low); }
.${X}lezing-i { flex: none; display: grid; place-items: center; width: 40px; height: 40px; border-radius: 10px; background: var(--surface-lowest); border: 1px solid var(--info-rand); color: var(--info-tekst); }
.${X}lezing[data-staat="leeg"] .${X}lezing-i { color: var(--on-surface-variant); border-color: var(--outline-variant); }
.${X}lezing-t { min-width: 0; display: flex; flex-direction: column; gap: 1px; }
.${X}lezing-k { font-size: .7rem; text-transform: uppercase; letter-spacing: .05em; color: var(--on-surface-variant); }
.${X}lezing-d { font-weight: 600; color: var(--on-surface); overflow-wrap: anywhere; }
.${X}lezing-iso { white-space: nowrap; font-family: var(--mono); font-size: .74rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.${X}lezing[data-staat="leeg"] .${X}lezing-d { font-weight: 400; color: var(--on-surface-variant); }
.${X}lezing.${X}nieuw .${X}lezing-t { animation: ${X}in .45s cubic-bezier(.2,.8,.2,1); }

/* 4 het pictogram toont de dag */
.${X}pict .${N}addon { padding: 0 8px; }
.${X}pict-svg { width: 30px; height: 30px; overflow: visible; }
.${X}pict-svg .${X}p-vlak { fill: var(--surface-lowest); stroke: currentColor; stroke-width: 1.8; }
.${X}pict-svg .${X}p-kop { fill: currentColor; opacity: .85; }
.${X}pict-svg .${X}p-dag { font: 700 11px var(--font); fill: var(--on-surface); text-anchor: middle; font-variant-numeric: tabular-nums; }
.${X}pict-svg .${X}p-merk { opacity: 0; transform-box: fill-box; transform-origin: center; }
.${X}pict [data-staat="leeg"] .${X}p-dag, .${X}pict [data-staat="fout"] .${X}p-dag { opacity: 0; }
.${X}pict [data-staat="klaar"] { color: var(--succes-tekst); }
.${X}pict [data-staat="fout"] { color: var(--kritiek-tekst); }
.${X}pict [data-staat="dag"] { color: var(--secondary); }
.${X}pict [data-staat="klaar"] .${X}p-klaar, .${X}pict [data-staat="fout"] .${X}p-fout { opacity: 1; }
.${X}pict [data-staat="klaar"] .${X}p-klaar { animation: ${X}pop .5s cubic-bezier(.3,1.5,.5,1); }
.${X}pict [data-staat="fout"] .${X}p-fout { animation: ${X}pop2 .5s cubic-bezier(.3,1.5,.5,1); }
.${X}pict [data-staat="dag"] .${X}p-dag, .${X}pict [data-staat="klaar"] .${X}p-dag { animation: ${X}in .35s cubic-bezier(.2,.8,.2,1); }
.${X}pict-uit { margin: 6px 0 0; font-size: .78rem; color: var(--on-surface-variant); }

/* 5 fout met een voorstel dat je zelf kiest */
.${X}schud-actief .${N}groep { animation: ${X}schud .45s cubic-bezier(.36,.07,.19,.97); }
.${X}voorstel { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; margin-top: 10px; padding: 10px 12px; border: 1px solid var(--info-rand); border-radius: 10px; background: var(--info-vlak); }
.${X}voorstel.${X}opnieuw { animation: ${X}in .4s cubic-bezier(.2,.8,.2,1); }
.${X}voorstel p { flex: 1 1 160px; min-width: 0; margin: 0; font-size: .84rem; color: var(--info-tekst); overflow-wrap: anywhere; }
.${X}voorstel .btn { flex: none; min-height: 44px; }
.${X}voorstel-ok { margin-top: 10px; color: var(--succes-tekst); font-size: .84rem; }

/* 6 bereik: waar valt de datum in het toegestane bereik */
.${X}bereik { margin-top: 12px; min-width: 0; }
.${X}spoor { position: relative; height: 12px; border-radius: 999px; background: var(--surface-high); overflow: hidden; }
.${X}spoor::before { content: ""; position: absolute; inset: 0; z-index: 1; background: repeating-linear-gradient(90deg, transparent 0 calc(100% / 12 - 1px), rgba(255,255,255,.85) calc(100% / 12 - 1px) calc(100% / 12)); }
.${X}vulling { position: absolute; inset: 0; transform: scaleX(var(--p, 0)); transform-origin: left; background: linear-gradient(90deg, #316bf3, #0051d5); box-shadow: inset -3px 0 0 var(--primary); transition: transform .6s cubic-bezier(.2,.8,.2,1), opacity .3s; }
.${X}bereik[data-staat="voor"] .${X}vulling, .${X}bereik[data-staat="na"] .${X}vulling { background: var(--aandacht-rand); box-shadow: inset -3px 0 0 var(--aandacht-tekst); }
.${X}bereik[data-staat="leeg"] .${X}vulling, .${X}bereik[data-staat="ongeldig"] .${X}vulling { opacity: 0; }
.${X}uiteinden { display: flex; justify-content: space-between; gap: 8px; margin-top: 6px; font-size: .74rem; color: var(--on-surface-variant); font-variant-numeric: tabular-nums; }
.${X}bereiktekst { margin: 6px 0 0; font-size: .84rem; color: var(--on-surface); overflow-wrap: anywhere; }
.${X}bereik[data-staat="in"] .${X}bereiktekst { color: var(--succes-tekst); }
.${X}bereik[data-staat="voor"] .${X}bereiktekst, .${X}bereik[data-staat="na"] .${X}bereiktekst { color: var(--aandacht-tekst); }

/* 7 telefoon: cijfertoetsen onder het veld */
.${X}toetsen { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; margin-top: 12px; padding: 8px; border-radius: 14px; background: var(--surface-container); }
.${X}toets { min-height: 48px; border: 0; border-radius: 10px; background: var(--surface-lowest); color: var(--on-surface); font: inherit; font-size: 1.15rem; font-weight: 600; font-variant-numeric: tabular-nums; cursor: pointer; box-shadow: 0 1px 0 var(--outline-variant); transition: transform .12s, background-color .2s; }
.${X}toets:active { transform: scale(.96); background: var(--surface-high); }
.${X}toets-klein { font-size: .86rem; font-weight: 600; background: transparent; box-shadow: none; color: var(--primary); }
.${X}toetsnoot { margin: 8px 0 0; font-size: .74rem; color: var(--on-surface-variant); }

/* 8 snelle keuzes: het veld typt zichzelf in */
.${X}snel { display: flex; flex-wrap: wrap; gap: 8px; margin: 10px 0 0; padding: 0; border: 0; min-width: 0; }
.${X}snel legend { padding: 0; margin: 10px 0 0; font-size: .74rem; color: var(--on-surface-variant); }
.${X}chip { display: inline-flex; flex-direction: column; align-items: flex-start; justify-content: center; min-height: 44px; padding: 4px 12px; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-size: .84rem; font-weight: 600; line-height: 1.2; cursor: pointer; transition: background-color .25s, border-color .25s, transform .25s cubic-bezier(.2,.8,.2,1); }
.${X}chip:hover { background: var(--surface-low); }
.${X}chip small { font-size: .72rem; font-weight: 400; color: var(--on-surface-variant); font-variant-numeric: tabular-nums; }
.${X}chip[aria-pressed="true"] { border-color: var(--primary); background: var(--info-vlak); box-shadow: inset 0 0 0 1px var(--primary); }
.${X}chip[aria-pressed="true"] small::before { content: "\\2713  "; color: var(--succes-tekst); }
.${X}chip:active { transform: scale(.97); }
@media (prefers-reduced-motion: reduce) { .${X}schud-actief .${N}groep, .${X}voorstel.${X}opnieuw, .${X}lezing.${X}nieuw .${X}lezing-t, .${X}deel, .${X}vulling, .${X}toets, .${X}chip { animation: none; transition: none; } }
@media (max-width: 380px) { .${X}delen { grid-template-columns: 1fr 1fr; } .${X}delen > :last-child { grid-column: 1 / -1; } }
`;

// ---- Script: één keer de datumlogica, dan gedelegeerde luisteraars ----
const gedeeld = [dagenIn, leesDatum, alsInvoer, maskeer, foutTekst, beoordeel, nb, foutHtml].map((f) => f.toString()).join("\n");

export const js = `(() => {
  const N = ${JSON.stringify(N)}, X = ${JSON.stringify(X)};
  const ICOON_FOUT = ${JSON.stringify(icoonFout)}, ICOON_UITLEG = ${JSON.stringify(icoonUitleg)};
  const MAANDEN = ${JSON.stringify(MAANDEN)}, DAGEN = ${JSON.stringify(DAGEN)}, SJABLOON = ${JSON.stringify(SJABLOON)};
  ${gedeeld}
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const typers = new WeakMap();
  const veldVan = (el) => (el.closest ? el.closest("[data-dv]") : null);
  const inv = (f) => f.querySelector("input");
  const foutMetIcoon = (id, t) => foutHtml(id, t).replace("__ICOON_FOUT__", ICOON_FOUT).replace("__ICOON_UITLEG__", ICOON_UITLEG);
  const dagnr = (j, m, d) => Date.UTC(j, m - 1, d);
  const zet = (el, t) => { if (el && el.textContent !== t) { el.textContent = t; return true; } return false; };
  const herstartAnimatie = (el, klasse) => { el.classList.remove(klasse); void el.offsetWidth; el.classList.add(klasse); };

  function ververs(f) {
    const i = inv(f), id = f.dataset.dv, v = i.value;
    const aangeraakt = f.dataset.aangeraakt === "1";
    const { g, fout } = beoordeel(v, f.dataset.min || "", f.dataset.max || "", aangeraakt, f.hasAttribute("data-verplicht"));
    const vorige = f.dataset.fout ? f.querySelector("[data-dv-fout] p[role=alert] span:last-child")?.textContent : "";
    const vak = f.querySelector("[data-dv-fout]");
    if ((fout || "") !== (vorige || "")) {
      if (vak) vak.innerHTML = fout ? foutMetIcoon(id, fout) : "";
      if (fout) { f.dataset.fout = "1"; i.setAttribute("aria-invalid", "true"); } else { delete f.dataset.fout; i.removeAttribute("aria-invalid"); }
      i.setAttribute("aria-describedby", id + "-hulp" + (fout ? " " + id + "-fout" : ""));
      const b = f.querySelector("[data-dv-badge]"); if (b) b.hidden = !fout;
      const kader = f.closest("." + X + "schud");
      if (fout && kader && !rustig) herstartAnimatie(kader, X + "schud-actief");
    }
    const uit = f.querySelector("[data-dv-uit] code");
    if (uit) { const h = nb(v.trim() === "" ? "onGelezen: nog niets gelezen" : "onGelezen: " + (g.ok ? '{ ok: true, iso: "' + g.iso + '" }' : '{ ok: false, reden: "' + g.reden + '" }')); if (uit.innerHTML !== h) uit.innerHTML = h; }
    const ok = g.ok && !fout;
    extras(f, v, g, fout, ok, aangeraakt);
  }

  function extras(f, v, g, fout, ok, aangeraakt) {
    const cijfers = v.replace(/\\D/g, "");
    const spook = f.querySelector("[data-dv-spook]");
    if (spook) { zet(spook.firstElementChild, v); zet(spook.lastElementChild, v.length < SJABLOON.length ? SJABLOON.slice(v.length) : ""); }
    f.querySelectorAll("[data-dv-deel]").forEach((li) => {
      const [van, tot, nodig, leeg] = li.dataset.dvDeel.split(",");
      const w = cijfers.slice(Number(van), Number(tot));
      zet(li.querySelector("[data-dv-deel-w]"), w || leeg);
      li.dataset.staat = w.length === 0 ? "leeg" : w.length < Number(nodig) ? "bezig" : "klaar";
      li.style.setProperty("--f", String(Math.min(1, w.length / Number(nodig))));
    });
    const delen = f.querySelector("[data-dv-delen]");
    if (delen) { if (aangeraakt && fout) delen.dataset.fout = "1"; else delete delen.dataset.fout; }
    const lezing = f.querySelector("[data-dv-lezing]");
    if (lezing) {
      const d = lezing.querySelector("[data-dv-lezing-d]"), s = lezing.querySelector("[data-dv-lezing-iso]");
      const nu = ok && g.ok ? DAGEN[new Date(dagnr(g.jaar, g.maand, g.dag)).getUTCDay()] + " " + g.dag + " " + MAANDEN[g.maand - 1] + " " + g.jaar : "Nog geen geldige datum";
      const gewijzigd = zet(d, nu);
      zet(s, ok && g.ok ? "iso: " + g.iso : "iso: \\u2013");
      lezing.dataset.staat = ok && g.ok ? "klaar" : "leeg";
      if (gewijzigd && !rustig) herstartAnimatie(lezing, X + "nieuw");
    }
    const pict = f.querySelector("[data-dv-pict]");
    if (pict) {
      pict.dataset.staat = cijfers.length === 0 ? "leeg" : aangeraakt && fout ? "fout" : ok ? "klaar" : cijfers.length >= 2 ? "dag" : "leeg";
      zet(pict.querySelector("[data-dv-pict-dag]"), cijfers.length >= 2 ? cijfers.slice(0, 2) : "");
    }
    const vs = f.querySelector("[data-dv-voorstel]");
    if (vs) {
      const kan = aangeraakt && g && !g.ok && g.reden === "bestaat_niet" && g.maand >= 1 && g.maand <= 12 && g.jaar >= 1900 && g.jaar <= 2200 && g.dag > 0;
      const laatste = kan ? dagenIn(g.jaar, g.maand) : 0;
      const nieuw = kan ? String(laatste).padStart(2, "0") + "-" + String(g.maand).padStart(2, "0") + "-" + g.jaar : "";
      const was = !vs.hidden;
      vs.hidden = !kan;
      if (kan) {
        zet(vs.querySelector("[data-dv-voorstel-t]"), MAANDEN[g.maand - 1].charAt(0).toUpperCase() + MAANDEN[g.maand - 1].slice(1) + " " + g.jaar + " heeft " + laatste + " dagen. Bedoel je de laatste dag?");
        const knop = vs.querySelector("button"); zet(knop, "Gebruik " + nieuw); knop.dataset.waarde = nieuw;
        if (!was && !rustig) herstartAnimatie(vs, X + "opnieuw");
      }
      const klaar = f.querySelector("[data-dv-voorstel-ok]");
      if (klaar && kan) klaar.hidden = true;
    }
    const br = f.querySelector("[data-dv-bereik]");
    if (br) {
      const min = f.dataset.min, max = f.dataset.max;
      const t = (iso) => dagnr(Number(iso.slice(0, 4)), Number(iso.slice(5, 7)), Number(iso.slice(8, 10)));
      let staat = "leeg", p = 0, tekst = "Vul een datum in om te zien waar die valt.";
      if (g.ok) {
        p = Math.max(0, Math.min(1, (t(g.iso) - t(min)) / (t(max) - t(min))));
        staat = g.iso < min ? "voor" : g.iso > max ? "na" : "in";
        tekst = staat === "in" ? alsInvoer(g.iso) + " valt binnen het bereik." : staat === "voor" ? alsInvoer(g.iso) + " ligt voor het begin van het bereik (" + alsInvoer(min) + ")." : alsInvoer(g.iso) + " ligt na het einde van het bereik (" + alsInvoer(max) + ").";
        if (staat !== "in") p = staat === "voor" ? 0 : 1;
      } else if (cijfers.length > 0) { staat = "ongeldig"; tekst = "Nog geen volledige datum."; }
      br.dataset.staat = staat; br.style.setProperty("--p", String(p));
      { const bt = br.querySelector("[data-dv-bereiktekst]"), h = nb(tekst); if (bt && bt.innerHTML !== h) bt.innerHTML = h; }
    }
    f.querySelectorAll("[data-dv-snel]").forEach((b) => b.setAttribute("aria-pressed", String(alsInvoer(b.dataset.dvSnel) === v)));
  }

  function afronden(f) {
    f.dataset.aangeraakt = "1";
    const i = inv(f), g = leesDatum(i.value);
    if (g.ok) { const net = alsInvoer(g.iso); if (net !== i.value) i.value = net; }
    ververs(f);
  }

  function typ(f, cijfers, metAfronden, tempo) {
    const i = inv(f);
    if (i.disabled) return;
    clearInterval(typers.get(f));
    if (rustig) { i.value = maskeer(cijfers); if (metAfronden) afronden(f); else ververs(f); return; }
    delete f.dataset.aangeraakt; i.value = ""; ververs(f);
    let k = 0;
    typers.set(f, setInterval(() => {
      k++; i.value = maskeer(cijfers.slice(0, k)); ververs(f);
      if (k >= cijfers.length) { clearInterval(typers.get(f)); if (metAfronden) afronden(f); }
    }, tempo || 110));
  }

  document.addEventListener("input", (e) => {
    const f = e.target.matches && e.target.matches("[data-dv] input") ? veldVan(e.target) : null;
    if (!f) return;
    clearInterval(typers.get(f));
    e.target.value = maskeer(e.target.value);
    ververs(f);
  });
  document.addEventListener("paste", (e) => {
    const f = e.target.matches && e.target.matches("[data-dv] input") ? veldVan(e.target) : null;
    if (!f) return;
    e.preventDefault();
    e.target.value = (e.clipboardData ? e.clipboardData.getData("text") : "");
    ververs(f);
  });
  document.addEventListener("focusout", (e) => {
    const f = e.target.matches && e.target.matches("[data-dv] input") ? veldVan(e.target) : null;
    if (!f) return;
    clearInterval(typers.get(f));
    afronden(f);
  });
  document.addEventListener("click", (e) => {
    const t = e.target.closest ? e.target.closest("[data-dv-uitleg],[data-dv-toets],[data-dv-snel],[data-dv-gebruik]") : null;
    if (!t) return;
    const f = veldVan(t) || (t.closest("[data-dv-bereik-vak]") && t.closest("[data-dv-bereik-vak]").querySelector("[data-dv]"));
    if (t.hasAttribute("data-dv-uitleg")) {
      const u = t.parentElement.querySelector("[data-dv-uitleg] ~ .nw-datumveld-uitleg") || t.parentElement.querySelector(".nw-datumveld-uitleg");
      const open = t.getAttribute("aria-expanded") !== "true";
      t.setAttribute("aria-expanded", String(open)); if (u) u.hidden = !open;
      return;
    }
    const kader = t.closest("[data-dv-kader]") || document;
    const veld = f || (kader.querySelector ? kader.querySelector("[data-dv]") : null);
    if (!veld) return;
    const i = inv(veld);
    if (t.hasAttribute("data-dv-gebruik")) {
      clearInterval(typers.get(veld));
      i.value = t.dataset.waarde || ""; afronden(veld); i.focus();
      return;
    }
    if (t.hasAttribute("data-dv-snel")) { typ(veld, cijfersVan(t.dataset.dvSnel), true, 55); return; }
    const toets = t.dataset.dvToets;
    clearInterval(typers.get(veld));
    let c = i.value.replace(/\\D/g, "");
    if (toets === "wis") { c = ""; delete veld.dataset.aangeraakt; }
    else if (toets === "terug") { c = c.slice(0, -1); delete veld.dataset.aangeraakt; }
    else if (c.length < 8) c += toets;
    i.value = maskeer(c);
    if (c.length === 8) afronden(veld); else ververs(veld);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const k = e.target.closest ? e.target.closest(".nw-datumveld-fout") : null;
    if (!k) return;
    const u = k.querySelector(".nw-datumveld-uitleg"), b = k.querySelector("[data-dv-uitleg]");
    if (u && !u.hidden) { e.stopPropagation(); u.hidden = true; b.setAttribute("aria-expanded", "false"); b.focus(); }
  });
  function cijfersVan(iso) { return alsInvoer(iso).replace(/\\D/g, ""); }
  // Opnieuw afspelen: typ het voorbeeld cijfer voor cijfer; daarna verlaat het veld zichzelf (lezen en controleren).
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll("[data-dv][data-dv-demo]").forEach((f) => typ(f, f.dataset.dvDemo, !f.hasAttribute("data-dv-demo-open"), 110));
  });
})();`;

// ---- Toestanden (het sobere origineel) ----
export const sectie = {
  titel: "Datumveld",
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/Invoer.tsx",
  exports: ["Datumveld"],
  doel: "Een invoerveld voor één datum in één vaste notatie, `dd-mm-jjjj`: een tekstveld (`type=\"text\"`, `inputMode=\"numeric\"`) dat cijfers tijdens het typen maskeert, de datum bij verlaten leest en controleert en de ISO-datum teruggeeft via `onGelezen`. Een onmogelijke datum (31-02) en een datum buiten `min`/`max` krijgen een eigen Nederlandse fout; niets wordt stil verbeterd. Als nasuffix staat een kalenderknop die een datumkiezer-dialoog met de component `Kalender` opent (besluit KEUZE-1-C8, prop `kalender`, standaard aan). Het component bestaat al in `packages/ui` maar heeft 0 gebruikers buiten de eigen test; 146 bestanden in `apps` en `packages` bouwen nog een native `type=\"date\"` (148 met `datetime-local` en `month`), onder meer `apps/web/src/paginas/VastleggenPagina.tsx`, `apps/web/src/paginas/Mijlpalen.tsx` en `apps/mobiel/src/MeerSchermen.tsx`. Onderscheid: `invoerveld` is gewone tekst, het datumbereik controleert twee datums samen en de periodekiezer kiest een boekjaar of tijdvak.",
  props: [
    ["label", "string", "Zichtbaar label; verplicht."],
    ["waarde", "string", "Weergavetekst in de vaste notatie (`23-11-2026`); het veld is gecontroleerd."],
    ["onWijzig", "(tekst: string) => void", "Krijgt tijdens het typen de gemaskeerde tekst, bij plakken de ruwe tekst en bij verlaten de genormaliseerde vorm."],
    ["onGelezen", "(uitkomst: GelezenDatum) => void", "Na verlaten: `{ ok: true, iso }` of `{ ok: false, reden }` met reden `leeg`, `vorm`, `bestaat_niet` of `bereik`."],
    ["min / max", "string (ISO, bijvoorbeeld 2026-01-01)", "Grenzen; een datum erbuiten geeft \"Kies een datum tussen … en …\"."],
    ["labelMeta", "ReactNode", "Korte meta rechts naast het label, zoals \"Optioneel\"."],
    ["labelZichtbaar", "boolean (standaard true)", "Verbergt het label visueel (tabelrij of filterbalk); het blijft voor schermlezers bestaan."],
    ["hulptekst", "ReactNode", "Standaard \"Gebruik dd-mm-jjjj, bijvoorbeeld 23-11-2026.\"."],
    ["fout", "string | null", "Eigen foutmelding van het scherm; gaat vóór de eigen controle van het veld."],
    ["grootte", "\"normaal\" | \"compact\"", "Compact verkleint tekst en padding, maar houdt de 44 px-aanraakmaat."],
    ["required, disabled, name, placeholder, …", "overige input-props", "Gaan door naar het invoerelement; `placeholder` is standaard `dd-mm-jjjj`; bij `required` is een leeg veld een fout."],
  ],
  staten: [
    staat("Leeg met standaard hulptekst", pad(veld({ label: "Factuurdatum", uitlezing: true })), "Het kalenderpictogram is decoratief (`aria-hidden`). Op een telefoon geeft `inputMode=\"numeric\"` het cijfertoetsenbord. Leeg en niet verplicht is geen fout."),
    staat("Geldige datum ingevuld", pad(veld({ label: "Factuurdatum", waarde: "23-11-2026", aangeraakt: true, uitlezing: true })), "Bij verlaten wordt de tekst gelezen en netjes genormaliseerd; `onGelezen` geeft `2026-11-23` terug. Typ cijfers en het masker zet de streepjes."),
    staat("Onmogelijke datum", pad(veld({ label: "Factuurdatum", waarde: "31-02-2026", aangeraakt: true, uitlezing: true })), "Een eigen fout, geen stille correctie: 31-02 wordt niet 03-03. Badge, rand, `aria-invalid` en `role=\"alert\"` horen bij de fout; de knop met het vraagteken opent de uitleg."),
    staat("Buiten het toegestane bereik", pad(veld({ label: "Betaaldatum", waarde: "15-03-2027", min: "2026-01-01", max: "2026-12-31", aangeraakt: true, uitlezing: true })), "Een geldige datum die buiten `min`/`max` valt. De melding noemt beide grenzen in dezelfde notatie."),
    staat("Uitgeschakeld", pad(veld({ label: "Factuurdatum", waarde: "23-11-2026", uit: true, hulp: "Deze factuur is definitief; de datum is niet meer te wijzigen." })), "Native `disabled`: geen focus, geen invoer. De reden staat in de hulptekst, niet alleen in een tooltip."),
    staat("Telefoonvorm", tel(veld({ label: "Factuurdatum", waarde: "", cls: "" })), "320 px: volle breedte, label boven het veld, hulptekst en fout eronder, veld en nasuffix minimaal 44 px hoog. Het veld heeft altijd de breedte van zijn ouder."),
  ],
  verbeterpunten: [
    "Voorstel: de 146 native datumvelden (`type=\"date\"`, browserafhankelijke notatie en taal) verplaatsen naar `Datumveld`, zodat overal dezelfde notatie, dezelfde fouten en dezelfde `onGelezen` gelden. Dat is een productkeuze en hoort eerst in een besluit.",
    "Voorstel: dezelfde foutregels hergebruiken in een `datumbereik` (van en tot) en een periodekiezer, zodat de controle van twee datums niet nog een keer wordt gebouwd.",
    "Voorstel: een kalenderpopover is een open punt (die bestaat nog niet en is niet getoond); tot een besluit blijft typen met het masker de enige invoerroute, met een kleine uitbreiding zoals snelle keuzes als mogelijkheid.",
  ],
};

// ---- Acht immersieve varianten ----
const spookLaag = (w) => `<span class="${X}spooklaag" aria-hidden="true" data-dv-spook><span class="${X}getypt">${w}</span><span class="${X}rest">${w.length < SJABLOON.length ? SJABLOON.slice(w.length) : ""}</span></span>`;

const deelRij = (w) => {
  const c = w.replace(/\D/g, "");
  const delen = [["Dag", 0, 2, 2, "dd"], ["Maand", 2, 4, 2, "mm"], ["Jaar", 4, 8, 4, "jjjj"]];
  return `<ol class="${X}delen" data-dv-delen aria-hidden="true">${delen
    .map(([naam, van, tot, nodig, leeg]) => {
      const t = c.slice(van, tot);
      const st = t.length === 0 ? "leeg" : t.length < nodig ? "bezig" : "klaar";
      return `<li class="${X}deel" data-dv-deel="${van},${tot},${nodig},${leeg}" data-staat="${st}" style="--f:${Math.min(1, t.length / nodig)}"><span class="${X}deel-t"><span class="${X}deel-n">${naam}</span><span class="${X}deel-w" data-dv-deel-w>${t || leeg}</span></span><span class="${X}deel-v">${icoonVink}</span></li>`;
    })
    .join("")}</ol>`;
};

const lezing = (waarde) => {
  const g = leesDatum(waarde);
  const tekst = g.ok ? `${DAGEN[new Date(Date.UTC(g.jaar, g.maand - 1, g.dag)).getUTCDay()]} ${g.dag} ${MAANDEN[g.maand - 1]} ${g.jaar}` : "Nog geen geldige datum";
  return `<div class="${X}lezing" data-dv-lezing data-staat="${g.ok ? "klaar" : "leeg"}" aria-live="polite"><span class="${X}lezing-i" aria-hidden="true">${icoonKalender}</span><span class="${X}lezing-t"><span class="${X}lezing-k">Gelezen als</span><span class="${X}lezing-d" data-dv-lezing-d>${tekst}</span><span class="${X}lezing-iso" data-dv-lezing-iso>iso: ${g.ok ? g.iso : "–"}</span></span></div>`;
};

const pictogram = (waarde, aangeraakt = true) => {
  const { g, fout } = beoordeel(waarde, "", "", aangeraakt, false);
  const c = waarde.replace(/\D/g, "");
  const st = c.length === 0 ? "leeg" : aangeraakt && fout ? "fout" : g.ok && !fout ? "klaar" : c.length >= 2 ? "dag" : "leeg";
  return `<svg class="${X}pict-svg" viewBox="0 0 30 30" data-dv-pict data-staat="${st}" aria-hidden="true" focusable="false"><rect class="${X}p-vlak" x="3" y="5" width="24" height="22" rx="3.5"/><path class="${X}p-kop" d="M3 11.5V8.5A3.5 3.5 0 0 1 6.5 5h17A3.5 3.5 0 0 1 27 8.5v3z"/><path d="M9 2.8v4.4M21 2.8v4.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><text class="${X}p-dag" x="15" y="23" data-dv-pict-dag>${c.length >= 2 ? c.slice(0, 2) : ""}</text><g class="${X}p-merk ${X}p-klaar"><circle cx="25" cy="6" r="5.5" fill="var(--succes-tekst)"/><path d="M22.4 6.2l1.8 1.8 3.4-3.6" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g><g class="${X}p-merk ${X}p-fout"><circle cx="25" cy="6" r="5.5" fill="var(--kritiek-tekst)"/><path d="M25 3.4v3M25 8.4h.01" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></g></svg>`;
};

const bereik = (min, max, waarde = "") => {
  const g = leesDatum(waarde);
  const t = (iso) => Date.UTC(Number(iso.slice(0, 4)), Number(iso.slice(5, 7)) - 1, Number(iso.slice(8, 10)));
  const st = !g.ok ? "leeg" : g.iso < min ? "voor" : g.iso > max ? "na" : "in";
  const p = !g.ok ? 0 : st === "voor" ? 0 : st === "na" ? 1 : (t(g.iso) - t(min)) / (t(max) - t(min));
  const tekst = !g.ok ? "Vul een datum in om te zien waar die valt." : st === "in" ? `${alsInvoer(g.iso)} valt binnen het bereik.` : st === "voor" ? `${alsInvoer(g.iso)} ligt voor het begin van het bereik (${alsInvoer(min)}).` : `${alsInvoer(g.iso)} ligt na het einde van het bereik (${alsInvoer(max)}).`;
  return `<div class="${X}bereik" data-dv-bereik data-staat="${st}" style="--p:${p.toFixed(4)}"><div class="${X}spoor" aria-hidden="true"><span class="${X}vulling"></span></div><div class="${X}uiteinden" aria-hidden="true"><span>${alsInvoer(min)}</span><span>${alsInvoer(max)}</span></div><p class="${X}bereiktekst" data-dv-bereiktekst aria-live="polite">${nb(tekst)}</p></div>`;
};

const toetsen = () => `<div class="${X}toetsen" role="group" aria-label="Cijfertoetsen, een impressie van het toetsenbord">${["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((d) => `<button type="button" class="${X}toets" data-dv-toets="${d}">${d}</button>`).join("")}<button type="button" class="${X}toets ${X}toets-klein" data-dv-toets="wis">Wis</button><button type="button" class="${X}toets" data-dv-toets="0">0</button><button type="button" class="${X}toets ${X}toets-klein" data-dv-toets="terug" aria-label="Eén cijfer terug">&#9003;</button></div>`;

const snelKeuzes = (waarde) => `<fieldset class="${X}snel"><legend>Snelle keuzes (voorbeeld: vandaag is 25-11-2026)</legend>${snel.map(([naam, iso]) => `<button type="button" class="${X}chip" data-dv-snel="${iso}" aria-pressed="${alsInvoer(iso) === waarde}">${naam}<small>${alsInvoer(iso)}</small></button>`).join("")}</fieldset>`;

// Voor de lezing in variant 3: de weekdag volgt uit de datum; dat is een weergave, de rekenkern boekt niets.
export const varianten = [
  variant(
    "Spookmasker toont wat nog komt",
    `<div class="${X}vol ${X}spook">${pad(veld({ label: "Factuurdatum", waarde: "23-1", ph: "", binnen: spookLaag("23-1"), demo: "23112026", demoBlur: true }))}</div>`,
    "Achter de invoer staat het nog te typen deel zacht grijs (`dd-mm-jjjj`); met elk cijfer schuift het op en verdwijnt het. De invoer zelf is het gewone veld. Bij focus komt een lichte blauwe gloed. *Opnieuw afspelen* typt een datum."
  ),
  variant(
    "Dag, maand en jaar vullen zich",
    `<div class="${X}vol">${pad(veld({ label: "Factuurdatum", waarde: "23-11-20", demo: "23112026", na: deelRij("23-11-20") }))}</div>`,
    "Onder het veld vullen drie vakken zich, elk met een dunne voortgangsbalk. Een vak met alle cijfers krijgt een vinkje; bij een fout kleuren alle drie rood. Dit is een visuele aanvulling (`aria-hidden`); de melding van het veld blijft de bron."
  ),
  variant(
    "Lezing in gewone taal",
    `<div class="${X}vol">${pad(veld({ label: "Factuurdatum", waarde: "23-11-2026", aangeraakt: true, demo: "05122026", na: lezing("23-11-2026") }))}</div>`,
    "Zodra de invoer een geldige datum is, staat eronder de datum uitgeschreven met de weekdag en de ISO-vorm die `onGelezen` teruggeeft. Een foute of onvolledige datum toont een rustige lege staat. Het is een voorvertoning; het component leest officieel bij verlaten."
  ),
  variant(
    "Het pictogram toont de dag",
    `<div class="${X}vol ${X}pict">${pad(veld({ label: "Factuurdatum", waarde: "23-11-2026", aangeraakt: true, demo: "23112026", addon: pictogram("23-11-2026") }))}</div>`,
    "Het kalenderpictogram schrijft de getypte dag op zijn blad, krijgt een groen vinkje bij een geldige datum en een rood uitroepteken bij een fout. De betekenis staat ook in de tekst eronder; het pictogram is `aria-hidden`."
  ),
  variant(
    "Fout met een voorstel dat je zelf kiest",
    `<div class="${X}vol ${X}schud">${pad(
      veld({
        label: "Factuurdatum",
        waarde: "31-02-2026",
        aangeraakt: true,
        demo: "31022026",
        na: `<div class="${X}voorstel" data-dv-voorstel><p data-dv-voorstel-t>Februari 2026 heeft 28 dagen. Bedoel je de laatste dag?</p><button type="button" class="btn btn-secondary" data-dv-gebruik data-waarde="28-02-2026">Gebruik 28-02-2026</button></div>`,
      })
    )}</div>`,
    "Bij een onmogelijke datum schudt het veld één keer en staat eronder een voorstel met de laatste dag van die maand. De datum verandert pas als jij op de knop drukt; er wordt nooit stil verbeterd. *Opnieuw afspelen* typt 31-02-2026."
  ),
  variant(
    "Bereik als spoor",
    `<div class="${X}vol" data-dv-bereik-vak>${pad(veld({ label: "Betaaldatum", waarde: "15-03-2026", aangeraakt: true, min: "2026-01-01", max: "2026-12-31", hulp: "Kies een datum in 2026.", demo: "15032027", na: bereik("2026-01-01", "2026-12-31", "15-03-2026") }))}</div>`,
    "Een dun spoor toont het toegestane bereik met een tik per maand; de vulling groeit tot de ingevulde datum. Buiten het bereik wordt de vulling zacht oranje en de tekst zegt waar de datum ligt. *Opnieuw afspelen* typt een datum na het bereik."
  ),
  variant(
    "Telefoon: cijfertoetsen onder het veld",
    `<div class="${X}vol" data-dv-kader>${tel(veld({ label: "Factuurdatum", waarde: "23-11", ph: SJABLOON }) + toetsen() + `<p class="${X}toetsnoot">Impressie van het cijfertoetsenbord dat <code>inputMode="numeric"</code> oproept. De toetsen vullen het veld; het masker zet de streepjes.</p>`)}</div>`,
    "Telefoonvorm: de toetsen zijn 48 px hoog en vullen het veld cijfer voor cijfer. Met acht cijfers wordt de datum gelezen en gecontroleerd. *Wis* maakt leeg, de pijl haalt één cijfer weg."
  ),
  variant(
    "Snelle keuzes typen het veld in",
    `<div class="${X}vol">${pad(veld({ label: "Factuurdatum", waarde: "30-11-2026", aangeraakt: true, na: snelKeuzes("30-11-2026") }))}</div>`,
    "Onder het veld staan chips van 44 px: Vandaag, Morgen, Eind van de maand en Over 30 dagen (bij een voorbeelddatum van 25-11-2026). Een chip typt de datum cijfer voor cijfer in het veld; de gekozen chip toont een vinkje en `aria-pressed`."
  ),
];
