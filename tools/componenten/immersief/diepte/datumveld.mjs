// Twee varianten met diepte voor het component Datumveld. Ontwerpverkenning (status ONTWERP), geen implementatie in
// packages/ui. LET OP: het echte Datumveld heeft geen kalenderpopover (open punt in nieuw/datumveld.mjs); variant A
// is een VOORSTEL om te beoordelen. De datumregels zijn dezelfde als in nieuw/datumveld.mjs (dd-mm-jjjj, een datum
// die niet bestaat is een fout). Hoogteniveaus: knop 1, gekozen dag en opgetilde dag 2, popover en blad bij focus 3.
import { diepte } from "../runtime.mjs";

const P = "im-d-datumveld";
const N = "nw-datumveld-";

// ---- Gedeelde datumfuncties: draaien hier voor de beginstand en worden met toString() in het script gezet ----
// LET OP: dit zijn eigen kopieen voor de catalogus. Ze wijken af van packages/ui/src/datum-invoer.ts (geen reden
// "leeg", geen ISO-, schuine-streep- of puntvorm) en zijn alleen gelijk zolang het invoermasker (maskeer) actief is:
// het masker laat die andere vormen niet toe. Delen met nieuw/datumveld.mjs kan zodra dat bestand ze exporteert.
function dagenIn(jaar, maand) {
  if (maand === 2) return jaar % 4 === 0 && (jaar % 100 !== 0 || jaar % 400 === 0) ? 29 : 28;
  return [31, 0, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][maand - 1];
}
function leesDatum(s) {
  const m = /^(\d{2})-(\d{2})-(\d{4})$/.exec(String(s).trim());
  if (!m) return { ok: false, reden: "vorm" };
  const dag = Number(m[1]), maand = Number(m[2]), jaar = Number(m[3]);
  if (!(jaar >= 1900 && jaar <= 2200 && maand >= 1 && maand <= 12 && dag >= 1 && dag <= dagenIn(jaar, maand))) return { ok: false, reden: "bestaat_niet" };
  return { ok: true, dag, maand, jaar, iso: String(jaar) + "-" + String(maand).padStart(2, "0") + "-" + String(dag).padStart(2, "0") };
}
function datumFout(s, g) {
  if (String(s).trim() === "") return "Vul een datum in.";
  if (String(s).length === 10 && g.reden === "bestaat_niet") return "Deze datum bestaat niet. Controleer de dag en de maand.";
  return "Gebruik dd-mm-jjjj, bijvoorbeeld 23-11-2026.";
}
function maskeer(invoer) {
  const c = String(invoer).replace(/\D/g, "").slice(0, 8);
  if (c.length <= 2) return c;
  if (c.length <= 4) return c.slice(0, 2) + "-" + c.slice(2);
  return c.slice(0, 2) + "-" + c.slice(2, 4) + "-" + c.slice(4);
}
function langeDatum(dag, maand, jaar) {
  const M = ["januari", "februari", "maart", "april", "mei", "juni", "juli", "augustus", "september", "oktober", "november", "december"];
  const D = ["zondag", "maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag"];
  return D[new Date(Date.UTC(jaar, maand - 1, dag)).getUTCDay()] + " " + dag + " " + M[maand - 1] + " " + jaar;
}
function invoerVan(iso) {
  return iso.slice(8, 10) + "-" + iso.slice(5, 7) + "-" + iso.slice(0, 4);
}
/** Het rooster van één maand (maandag eerst). gekozen en focus zijn iso-datums; vandaag ook. */
function maandRooster(jaar, maand, gekozen, vandaag, focus, klas) {
  const M = ["januari", "februari", "maart", "april", "mei", "juni", "juli", "augustus", "september", "oktober", "november", "december"];
  const D = ["zondag", "maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag"];
  const kort = ["ma", "di", "wo", "do", "vr", "za", "zo"];
  const lang = ["maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag", "zondag"];
  const start = (new Date(Date.UTC(jaar, maand - 1, 1)).getUTCDay() + 6) % 7;
  const aantal = new Date(Date.UTC(jaar, maand, 0)).getUTCDate();
  const p2 = (n) => String(n).padStart(2, "0");
  let kop = "<tr>";
  for (let i = 0; i < 7; i++) kop += `<th scope="col" abbr="${lang[i]}">${kort[i]}</th>`;
  kop += "</tr>";
  // de dag die de tabstop krijgt: de focus, anders de gekozen dag, anders de eerste van de maand
  const stop = [focus, gekozen].find((f) => f && f.slice(0, 7) === jaar + "-" + p2(maand)) || jaar + "-" + p2(maand) + "-01";
  let rijen = "";
  let dag = 1;
  for (let r = 0; dag <= aantal; r++) {
    rijen += "<tr>";
    for (let k = 0; k < 7; k++) {
      if ((r === 0 && k < start) || dag > aantal) { rijen += "<td></td>"; continue; }
      const iso = jaar + "-" + p2(maand) + "-" + p2(dag);
      const naam = D[new Date(Date.UTC(jaar, maand - 1, dag)).getUTCDay()] + " " + dag + " " + M[maand - 1] + " " + jaar + (iso === vandaag ? ", vandaag" : "") + (iso === gekozen ? ", gekozen" : "");
      rijen += `<td role="gridcell" aria-selected="${iso === gekozen}"><button type="button" class="${klas}-dag${iso === gekozen ? " " + klas + "-gekozen" : ""}${iso === vandaag ? " " + klas + "-vandaag" : ""}" data-dk-dag="${iso}" tabindex="${iso === stop ? 0 : -1}" aria-label="${naam}"><span>${dag}</span></button></td>`;
      dag++;
    }
    rijen += "</tr>";
  }
  return `<table role="grid" class="${klas}-rooster" aria-labelledby="${klas}-maandnaam"><thead>${kop}</thead><tbody>${rijen}</tbody></table>`;
}

const VANDAAG = "2026-11-25";
const BEGIN_GEKOZEN = "2026-11-23";
const MAANDEN = ["januari", "februari", "maart", "april", "mei", "juni", "juli", "augustus", "september", "oktober", "november", "december"];

const icoonKalender = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="4.5" width="18" height="16.5" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/></svg>`;
const pijl = (d) => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${d}"/></svg>`;
const icoonFout = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5h.01"/></svg>`;
const icoonVink = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;

// ---------- Variant A: kalenderpopover op niveau 3 onder het veld ----------
const A = (() => {
  const id = `${P}-a`;
  const jaar = 2026, maand = 11;
  return `<div class="${P}-app ${P}-a ${P}-open" data-im-dk><div class="${P}-vel"><div class="${N}labelrij"><label class="${N}label" for="${id}-veld">Factuurdatum</label><span class="${P}-rechts"><span class="${P}-voorstel">Voorstel: kalender</span><span class="${P}-badge" data-dk-badge hidden>Ongeldige invoer</span></span></div><div class="${P}-anker"><div class="${N}groep ${P}-groep"><input type="text" inputmode="numeric" autocomplete="off" id="${id}-veld" value="${invoerVan(BEGIN_GEKOZEN)}" placeholder="dd-mm-jjjj" aria-describedby="${id}-hulp"><button type="button" class="${P}-knop" id="${id}-knop" data-dk-knop data-start aria-haspopup="dialog" aria-expanded="true" aria-controls="${id}-pop" aria-label="Kalender openen">${icoonKalender}</button></div><div class="${P}-pop" id="${id}-pop" role="dialog" aria-label="Kies een datum" data-dk-pop data-jaar="${jaar}" data-maand="${maand}" data-vandaag="${VANDAAG}"><div class="${P}-kop"><button type="button" class="${P}-nav" data-dk-nav="-1" aria-label="Vorige maand">${pijl("M15 6l-6 6l6 6")}</button><h4 class="${P}-maandnaam" id="${P}-maandnaam" aria-live="polite" data-dk-naam>${MAANDEN[maand - 1]} ${jaar}</h4><button type="button" class="${P}-nav" data-dk-nav="1" aria-label="Volgende maand">${pijl("M9 6l6 6l-6 6")}</button></div><div data-dk-rooster>${maandRooster(jaar, maand, BEGIN_GEKOZEN, VANDAAG, BEGIN_GEKOZEN, P)}</div><div class="${P}-voet"><button type="button" class="btn btn-text ${P}-vandaag-knop" data-dk-vandaag>Vandaag</button><button type="button" class="btn btn-text" data-dk-sluit>Sluiten</button></div></div></div><p id="${id}-hulp" class="${N}hulp" data-dk-hulp>Gebruik dd-mm-jjjj, bijvoorbeeld <span class="${P}-nb">23-11-2026</span>.</p><p class="${P}-afout" id="${id}-fout" role="alert" data-dk-fout hidden><span class="${P}-vink">${icoonFout}</span><span data-dk-fouttekst></span></p><p class="${P}-status" role="status" data-dk-status>Gekozen: ${langeDatum(23, 11, 2026)}.</p></div></div>`;
})();

// ---------- Variant B: verzonken veld op een blad dat bij focus oprijst, met zwevende lezing ----------
const B = (() => {
  const id = `${P}-b`;
  const lees = leesDatum("25-11-2026");
  return `<div class="${P}-app ${P}-b" data-im-dk-b><div class="${P}-blad"><div class="${N}labelrij"><label class="${N}label" for="${id}-veld">Betaaldatum</label><span class="${P}-badge" data-dkb-badge hidden>Ongeldige invoer</span></div><div class="${P}-kuil"><input type="text" inputmode="numeric" autocomplete="off" id="${id}-veld" value="25-11-2026" placeholder="dd-mm-jjjj" aria-describedby="${id}-hulp ${id}-lezing" data-dkb-veld data-hulp="${id}-hulp" data-lezing="${id}-lezing" data-fout="${id}-fout"><span class="${P}-kuiladdon" aria-hidden="true">${icoonKalender}</span></div><p id="${id}-hulp" class="${N}hulp">Gebruik dd-mm-jjjj, bijvoorbeeld <span class="${P}-nb">23-11-2026</span>.</p><div class="${P}-lezingvak"><p class="${P}-lezing ${P}-toon" id="${id}-lezing" role="status" data-dkb-lezing><span class="${P}-vink">${icoonVink}</span><span><small>Gelezen als</small><strong data-dkb-tekst>${langeDatum(lees.dag, lees.maand, lees.jaar)}</strong></span></p><p class="${P}-fout" id="${id}-fout" role="alert" data-dkb-fout hidden><span class="${P}-vink">${icoonFout}</span><span data-dkb-fouttekst></span></p></div></div></div>`;
})();

export const css = `
.im-podium > .${P}-app { flex: 1 1 100%; }
.${P}-app { --n1: 0 1px 2px rgba(15,42,92,.08), 0 1px 3px rgba(15,42,92,.10); --n2: 0 2px 4px rgba(15,42,92,.08), 0 4px 12px rgba(15,42,92,.12); --n3: 0 4px 8px rgba(15,42,92,.09), 0 12px 28px rgba(15,42,92,.14);
  container: imdk / inline-size; position: relative; width: 100%; max-width: 360px; min-width: 0; margin-inline: auto; text-align: left; }
.${P}-app [hidden] { display: none !important; }
.${P}-a { min-height: 150px; padding-bottom: 8px; }
.${P}-a.${P}-open { min-height: 496px; padding-bottom: 24px; }
.${P}-vel { min-width: 0; }
.${P}-voorstel { font-size: .7rem; font-weight: 600; color: var(--on-surface-variant); border: 1px dashed var(--outline); border-radius: 999px; padding: 1px 8px; white-space: nowrap; }
.${P}-anker { position: relative; }
.${P}-groep { overflow: visible; }
.${P}-groep input { border-radius: 5px 0 0 5px; }
/* niveau 1: de kalenderknop ligt op het veld; indrukken zet hem terug */
.${P}-knop { position: relative; flex: none; display: inline-grid; place-items: center; width: 48px; min-height: 44px; border: 0; border-left: 1px solid var(--outline); border-radius: 0 5px 5px 0; background: var(--surface-container); color: var(--primary); cursor: pointer; transition: transform .2s cubic-bezier(.2,.8,.2,1); }
.${P}-knop::after { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: var(--n1); pointer-events: none; opacity: 0; transition: opacity .2s; }
.${P}-knop:hover::after, .${P}-knop[aria-expanded="true"]::after { opacity: 1; }
.${P}-knop[aria-expanded="true"] { background: var(--surface-low); }
.${P}-knop:active { transform: translateY(1px); }
.${P}-knop:focus-visible, .${P}-nav:focus-visible, .${P}-dag:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
/* niveau 3: de popover zweeft onder het veld en schaalt uit het kalenderpictogram */
.${P}-pop { position: absolute; z-index: 5; top: calc(100% + 8px); right: 0; width: min(324px, 100cqw); padding: 4px; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface-lowest); box-shadow: var(--n3); transform-origin: top right; }
.${P}-pop[hidden] { display: none; }
.${P}-pop:not([hidden]) { animation: ${P}-op .26s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${P}-op { from { opacity: 0; transform: scale(.94) translateY(-4px); } }
.${P}-pop::before { content: ""; position: absolute; top: -6px; right: 17px; width: 10px; height: 10px; background: var(--surface-lowest); border-top: 1px solid var(--outline-variant); border-left: 1px solid var(--outline-variant); transform: rotate(45deg); }
.${P}-kop { display: flex; align-items: center; justify-content: space-between; gap: 4px; }
.${P}-maandnaam { margin: 0; flex: 1; text-align: center; font-size: .95rem; font-weight: 700; color: var(--on-surface); text-transform: capitalize; }
.${P}-nav { flex: none; display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 1px solid transparent; border-radius: 10px; background: transparent; color: var(--primary); cursor: pointer; transition: transform .2s cubic-bezier(.2,.8,.2,1); }
.${P}-nav:hover { background: var(--surface-low); border-color: var(--outline-variant); transform: translateY(-1px); }
.${P}-nav:active { transform: translateY(0); }
.${P}-rooster { width: 100%; table-layout: fixed; border-collapse: collapse; }
.${P}-rooster th { height: 28px; padding: 0; font-size: .72rem; font-weight: 600; text-transform: uppercase; letter-spacing: .04em; color: var(--on-surface-variant); text-align: center; }
.${P}-rooster td { padding: 0; text-align: center; }
.${P}-dag { position: relative; display: grid; place-items: center; width: 100%; height: 44px; padding: 0; border: 0; background: transparent; color: var(--on-surface); font: inherit; font-size: .9rem; font-variant-numeric: tabular-nums; cursor: pointer; }
.${P}-dag span { position: relative; display: grid; place-items: center; width: 36px; height: 36px; max-width: 100%; border-radius: 10px; transition: transform .2s cubic-bezier(.2,.8,.2,1), background-color .2s; }
/* niveau 2 bij aanwijzen en focus: de hogere schaduw ligt vooraf op een pseudo-element, alleen opacity en transform bewegen */
.${P}-dag span::before { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: var(--n2); opacity: 0; transition: opacity .2s; pointer-events: none; }
.${P}-dag:hover span, .${P}-dag:focus-visible span { transform: translateY(-1px); background: var(--surface-lowest); }
.${P}-dag:hover span::before, .${P}-dag:focus-visible span::before { opacity: 1; }
.${P}-dag:active span { transform: translateY(0); }
.${P}-dag:active span::before { opacity: 0; }
.${P}-gekozen span { background: var(--primary); color: var(--on-primary); font-weight: 700; box-shadow: var(--n2); }
.${P}-gekozen:hover span, .${P}-gekozen:focus-visible span { background: var(--primary); }
/* vandaag: een streepje onder het cijfer, dus niet alleen kleur of hoogte */
.${P}-vandaag span::after { content: ""; position: absolute; left: 50%; bottom: 4px; width: 12px; height: 2px; margin-left: -6px; border-radius: 2px; background: currentColor; }
.${P}-voet { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 4px; padding-top: 6px; border-top: 1px solid var(--outline-variant); }
.${P}-rechts { display: flex; flex-wrap: wrap; justify-content: flex-end; align-items: center; gap: 4px 6px; min-width: 0; }
.${P}-a[data-fout] .${P}-groep input { border-color: var(--error); box-shadow: inset 0 0 0 1px var(--error); }
.${P}-afout { display: flex; align-items: flex-start; gap: 8px; margin: 6px 0 0; padding: 8px 10px; border: 1px solid var(--kritiek-rand); border-radius: 10px; background: var(--kritiek-vlak); color: var(--kritiek-tekst); font-size: .84rem; overflow-wrap: break-word; min-width: 0; }
.${P}-afout .${P}-vink { background: transparent; color: var(--kritiek-tekst); width: 20px; height: 20px; }
.${P}-status { margin: 6px 0 0; color: var(--on-surface-variant); font-size: .78rem; overflow-wrap: break-word; }

/* ---- Variant B ---- */
.${P}-b { padding: 6px 4px 14px; }
.${P}-blad { position: relative; z-index: 0; padding: 14px 14px 10px; border: 1px solid var(--outline-variant); border-radius: 14px; background: var(--surface-lowest); box-shadow: var(--n2); transition: transform .3s cubic-bezier(.2,.8,.2,1); }
.${P}-blad::after { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit; box-shadow: 0 8px 14px rgba(15,42,92,.10), 0 20px 44px rgba(15,42,92,.15); opacity: 0; transition: opacity .3s; pointer-events: none; }
.${P}-blad:focus-within { transform: translateY(-3px); }
.${P}-blad:focus-within::after { opacity: 1; }
/* verzonken invoer: een fijne binnenschaduw bovenaan en een lichte lijn onderaan */
.${P}-kuil { display: flex; min-width: 0; overflow: hidden; border: 1px solid var(--outline); border-radius: 8px; background: var(--surface-low); box-shadow: inset 0 2px 3px rgba(15,42,92,.12), inset 0 1px 1px rgba(15,42,92,.08); transition: background-color .2s; }
.${P}-kuil:focus-within { background: var(--surface-lowest); outline: 2px solid var(--secondary); outline-offset: 0; }
.${P}-kuil input { flex: 1; min-width: 0; min-height: 44px; padding: 0 12px; border: 0; border-radius: 0; background: transparent; color: var(--on-surface); font: inherit; font-variant-numeric: tabular-nums; }
.${P}-kuil input:focus, .${P}-kuil input:focus-visible { outline: none; }
.${P}-kuil input::placeholder { color: var(--on-surface-variant); opacity: 1; }
.${P}-kuiladdon { flex: none; display: inline-grid; place-items: center; min-width: 44px; background: var(--surface-container); color: var(--on-surface-variant); border-left: 1px solid var(--outline); box-shadow: inset 0 2px 3px rgba(15,42,92,.08); }
.${P}-b[data-fout] .${P}-kuil { border: 2px solid var(--error); background: var(--kritiek-vlak); }
.${P}-nb { white-space: nowrap; }
.${P}-badge { flex: none; padding: 2px 8px; border-radius: 999px; background: var(--kritiek-vlak); color: var(--kritiek-tekst); font-size: .72rem; font-weight: 600; white-space: nowrap; }
.${P}-lezingvak { position: relative; min-height: 84px; margin-top: 6px; }
.${P}-lezing, .${P}-fout { position: absolute; top: 0; left: 0; right: 0; }
/* niveau 2: de lezing is een kaartje dat uit het veld omhoog komt (opacity en transform) */
.${P}-lezing, .${P}-fout { display: flex; align-items: center; gap: 10px; margin: 0; padding: 10px 12px; border-radius: 10px; min-width: 0; }
.${P}-lezing { border: 1px solid var(--info-rand); background: var(--surface-lowest); box-shadow: var(--n2); opacity: 0; transform: translateY(8px) scale(.98); visibility: hidden; transition: opacity .3s, transform .3s cubic-bezier(.2,.8,.2,1), visibility 0s .3s; }
.${P}-lezing.${P}-toon { opacity: 1; transform: none; visibility: visible; transition-delay: 0s; }
.${P}-lezing small { display: block; font-size: .7rem; text-transform: uppercase; letter-spacing: .05em; color: var(--on-surface-variant); }
.${P}-lezing strong { display: block; overflow-wrap: break-word; color: var(--on-surface); }
.${P}-vink { flex: none; display: inline-grid; place-items: center; width: 28px; height: 28px; border-radius: 8px; background: var(--succes-vlak); color: var(--succes-tekst); }
/* de fout ligt juist in een kuil: dieper dan het blad, met binnenschaduw */
.${P}-fout { border: 1px solid var(--kritiek-rand); background: var(--kritiek-vlak); color: var(--kritiek-tekst); box-shadow: inset 0 2px 3px rgba(15,42,92,.14); font-size: .84rem; overflow-wrap: break-word; }
.${P}-fout .${P}-vink { background: transparent; color: var(--kritiek-tekst); }
/* donker: een hoger vlak is lichter en heeft een lichtere rand; de schaduwen worden donkerder en dekkender */
:root[data-theme="dark"] .${P}-app { --n1: 0 1px 2px rgba(0,0,0,.5), 0 1px 3px rgba(0,0,0,.4); --n2: 0 2px 4px rgba(0,0,0,.5), 0 4px 12px rgba(0,0,0,.45); --n3: 0 4px 8px rgba(0,0,0,.5), 0 12px 28px rgba(0,0,0,.5); }
:root[data-theme="dark"] .${P}-pop, :root[data-theme="dark"] .${P}-blad, :root[data-theme="dark"] .${P}-lezing { background: var(--surface-high); border-color: var(--outline); }
:root[data-theme="dark"] .${P}-pop::before { background: var(--surface-high); border-color: var(--outline); }
:root[data-theme="dark"] .${P}-dag:hover span, :root[data-theme="dark"] .${P}-dag:focus-visible span { background: var(--surface-container); }
:root[data-theme="dark"] .${P}-gekozen:hover span, :root[data-theme="dark"] .${P}-gekozen:focus-visible span { background: var(--primary); }
:root[data-theme="dark"] .${P}-blad::after { box-shadow: 0 8px 14px rgba(0,0,0,.5), 0 20px 44px rgba(0,0,0,.5); }
:root[data-theme="dark"] .${P}-kuil { background: var(--surface-lowest); box-shadow: inset 0 2px 3px rgba(0,0,0,.65), inset 0 1px 1px rgba(0,0,0,.5); }
:root[data-theme="dark"] .${P}-kuil:focus-within { background: var(--surface-low); }
:root[data-theme="dark"] .${P}-kuiladdon { box-shadow: inset 0 2px 3px rgba(0,0,0,.5); }
:root[data-theme="dark"] .${P}-fout, :root[data-theme="dark"] .${P}-afout { box-shadow: inset 0 2px 3px rgba(0,0,0,.55); }
@media (prefers-reduced-motion: reduce) {
  .${P}-pop:not([hidden]) { animation: none; }
  .${P}-app *, .${P}-app *::before, .${P}-app *::after { transition: none !important; }
}
`;

function motor(P, N, F) {
  const A = "[data-im-dk]", B = "[data-im-dk-b]";
  const MAANDEN = ["januari", "februari", "maart", "april", "mei", "juni", "juli", "augustus", "september", "oktober", "november", "december"];
  const p2 = (n) => String(n).padStart(2, "0");

  // ===== Variant A: kalenderpopover =====
  const pop = (root) => root.querySelector("[data-dk-pop]");
  const knop = (root) => root.querySelector("[data-dk-knop]");
  const veld = (root) => root.querySelector("input");
  const isOpen = (root) => !pop(root).hidden;
  let laatst = null; // de laatst geopende root: alleen die hoeft bij een klik elders dicht
  const meld = (root, t) => { root.querySelector("[data-dk-status]").textContent = t; };
  const gekozenIso = (root) => { const g = F.leesDatum(veld(root).value); return g.ok ? g.iso : ""; };

  function teken(root, jaar, maand, focus) {
    const p = pop(root);
    p.dataset.jaar = jaar; p.dataset.maand = maand;
    p.querySelector("[data-dk-naam]").textContent = MAANDEN[maand - 1] + " " + jaar;
    p.querySelector("[data-dk-rooster]").innerHTML = F.maandRooster(jaar, maand, gekozenIso(root), p.dataset.vandaag, focus || "", P);
    if (focus) { const b = p.querySelector('[data-dk-dag="' + focus + '"]'); if (b) b.focus({ preventScroll: true }); }
  }
  function open(root, focusDag) {
    const p = pop(root);
    const g = gekozenIso(root) || p.dataset.vandaag;
    if (laatst && laatst !== root && isOpen(laatst)) sluit(laatst, false);
    laatst = root;
    p.hidden = false;
    root.classList.add(P + "-open");
    knop(root).setAttribute("aria-expanded", "true");
    knop(root).setAttribute("aria-label", "Kalender sluiten");
    teken(root, Number(g.slice(0, 4)), Number(g.slice(5, 7)), focusDag ? g : "");
  }
  function sluit(root, focus) {
    const p = pop(root);
    if (p.hidden) return;
    p.hidden = true;
    root.classList.remove(P + "-open");
    knop(root).setAttribute("aria-expanded", "false");
    knop(root).setAttribute("aria-label", "Kalender openen");
    if (focus) knop(root).focus({ preventScroll: true });
  }
  function beoordeelA(root, mogelijkFout) {
    const v = veld(root), g = F.leesDatum(v.value);
    const fout = root.querySelector("[data-dk-fout]"), badge = root.querySelector("[data-dk-badge]");
    const hulp = root.querySelector("[data-dk-hulp]").id;
    if (g.ok) {
      fout.hidden = true; badge.hidden = true; root.removeAttribute("data-fout");
      v.removeAttribute("aria-invalid"); v.setAttribute("aria-describedby", hulp);
      meld(root, "Gelezen als " + F.langeDatum(g.dag, g.maand, g.jaar) + ".");
      return true;
    }
    meld(root, ""); // de status noemt nooit een datum die niet meer in het veld staat
    if (v.value.length === 10 || mogelijkFout) {
      root.querySelector("[data-dk-fouttekst]").textContent = F.datumFout(v.value, g);
      fout.hidden = false; badge.hidden = false; root.setAttribute("data-fout", "1");
      v.setAttribute("aria-invalid", "true"); v.setAttribute("aria-describedby", hulp + " " + fout.id);
      sluit(root, false); // de popover zou de foutregel afdekken
    } else {
      fout.hidden = true; badge.hidden = true; root.removeAttribute("data-fout");
      v.removeAttribute("aria-invalid"); v.setAttribute("aria-describedby", hulp);
    }
    return false;
  }
  function kies(root, iso) {
    veld(root).value = iso.slice(8, 10) + "-" + iso.slice(5, 7) + "-" + iso.slice(0, 4);
    beoordeelA(root, false);
    meld(root, "Gekozen: " + F.langeDatum(Number(iso.slice(8, 10)), Number(iso.slice(5, 7)), Number(iso.slice(0, 4))) + ".");
    sluit(root, true);
  }
  function naarMaand(root, delta) {
    const p = pop(root);
    let j = Number(p.dataset.jaar), m = Number(p.dataset.maand) + delta;
    if (m < 1) { m = 12; j--; } else if (m > 12) { m = 1; j++; }
    teken(root, j, m, "");
  }
  function verschuif(iso, dagen) {
    const d = new Date(Date.UTC(Number(iso.slice(0, 4)), Number(iso.slice(5, 7)) - 1, Number(iso.slice(8, 10)) + dagen));
    return d.getUTCFullYear() + "-" + p2(d.getUTCMonth() + 1) + "-" + p2(d.getUTCDate());
  }
  function verschuifMaand(iso, delta) {
    let j = Number(iso.slice(0, 4)), m = Number(iso.slice(5, 7)) + delta;
    while (m < 1) { m += 12; j--; }
    while (m > 12) { m -= 12; j++; }
    const dag = Math.min(Number(iso.slice(8, 10)), new Date(Date.UTC(j, m, 0)).getUTCDate());
    return j + "-" + p2(m) + "-" + p2(dag);
  }
  function naarDag(root, iso) {
    const p = pop(root);
    if (iso.slice(0, 7) !== p.dataset.jaar + "-" + p2(Number(p.dataset.maand))) teken(root, Number(iso.slice(0, 4)), Number(iso.slice(5, 7)), iso);
    else {
      p.querySelectorAll("[data-dk-dag]").forEach((b) => { b.tabIndex = b.dataset.dkDag === iso ? 0 : -1; });
      p.querySelector('[data-dk-dag="' + iso + '"]').focus({ preventScroll: true });
    }
  }

  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!t.closest || t.closest(".im-herspeel")) return;
    const root = t.closest(A);
    if (laatst && laatst !== root && isOpen(laatst)) sluit(laatst, false);
    if (!root) return;
    if (t.closest("[data-dk-knop]")) { if (isOpen(root)) sluit(root, false); else open(root, e.detail === 0); return; }
    const nav = t.closest("[data-dk-nav]");
    if (nav) { naarMaand(root, Number(nav.dataset.dkNav)); return; }
    const dag = t.closest("[data-dk-dag]");
    if (dag) { kies(root, dag.dataset.dkDag); return; }
    if (t.closest("[data-dk-vandaag]")) { kies(root, pop(root).dataset.vandaag); return; }
    if (t.closest("[data-dk-sluit]")) { sluit(root, true); return; }
    if (isOpen(root) && !t.closest("[data-dk-pop]") && !t.closest("." + P + "-groep")) sluit(root, false);
  });
  document.addEventListener("keydown", (e) => {
    const t = e.target;
    if (!t.closest) return;
    const root = t.closest(A);
    if (!root) return;
    if (e.key === "Escape" && isOpen(root)) { e.preventDefault(); sluit(root, true); return; }
    if (t.matches("input") && e.key === "ArrowDown") { e.preventDefault(); if (!isOpen(root)) open(root, true); else naarDag(root, gekozenIso(root) || pop(root).dataset.vandaag); return; }
    const dag = t.closest("[data-dk-dag]");
    if (!dag) return;
    const iso = dag.dataset.dkDag;
    const stap = { ArrowLeft: () => verschuif(iso, -1), ArrowRight: () => verschuif(iso, 1), ArrowUp: () => verschuif(iso, -7), ArrowDown: () => verschuif(iso, 7), PageUp: () => verschuifMaand(iso, -1), PageDown: () => verschuifMaand(iso, 1) }[e.key];
    if (stap) { e.preventDefault(); naarDag(root, stap()); }
  });
  document.addEventListener("focusout", (e) => {
    const root = e.target.closest && e.target.closest(A);
    if (!root || !isOpen(root)) return;
    const naar = e.relatedTarget;
    if (naar && root.contains(naar)) return;
    if (naar) sluit(root, false);
  });
  document.addEventListener("input", (e) => {
    const t = e.target;
    const root = t.closest && t.closest(A);
    if (!root || !t.matches("input")) return;
    t.value = F.maskeer(t.value);
    const g = F.leesDatum(t.value);
    if (beoordeelA(root, false) && isOpen(root)) teken(root, g.jaar, g.maand, "");
  });
  document.addEventListener("focusout", (e) => {
    const t = e.target;
    const root = t.closest && t.closest(A);
    if (!root || !t.matches("input")) return;
    const naar = e.relatedTarget;
    beoordeelA(root, !(naar && root.contains(naar)));
  });

  // ===== Variant B: verzonken veld met zwevende lezing =====
  const lezingVan = (root) => root.querySelector("[data-dkb-lezing]");
  function beoordeel(root, mogelijkFout) {
    const v = root.querySelector("[data-dkb-veld]");
    const g = F.leesDatum(v.value);
    const lezing = lezingVan(root), fout = root.querySelector("[data-dkb-fout]"), badge = root.querySelector("[data-dkb-badge]");
    if (g.ok) {
      root.querySelector("[data-dkb-tekst]").textContent = F.langeDatum(g.dag, g.maand, g.jaar);
      lezing.hidden = false;
      lezing.removeAttribute("aria-hidden");
      v.setAttribute("aria-describedby", v.dataset.hulp + " " + v.dataset.lezing);
      lezing.classList.add(P + "-toon");
      fout.hidden = true; badge.hidden = true;
      root.removeAttribute("data-fout");
      v.removeAttribute("aria-invalid");
      return;
    }
    // de oude lezing gaat uit de toegankelijkheidsboom (aria-hidden, visibility na de fade) en uit aria-describedby
    lezing.classList.remove(P + "-toon");
    lezing.setAttribute("aria-hidden", "true");
    const volledig = v.value.length === 10;
    if (volledig || mogelijkFout) {
      root.querySelector("[data-dkb-fouttekst]").textContent = F.datumFout(v.value, g);
      fout.hidden = false; badge.hidden = false;
      root.setAttribute("data-fout", "1");
      v.setAttribute("aria-invalid", "true");
      v.setAttribute("aria-describedby", v.dataset.hulp + " " + v.dataset.fout);
    } else { fout.hidden = true; badge.hidden = true; root.removeAttribute("data-fout"); v.removeAttribute("aria-invalid"); v.setAttribute("aria-describedby", v.dataset.hulp); }
  }
  document.addEventListener("input", (e) => {
    const v = e.target;
    if (!v.matches || !v.matches("[data-dkb-veld]")) return;
    v.value = F.maskeer(v.value);
    beoordeel(v.closest(B), false);
  });
  document.addEventListener("focusout", (e) => {
    const v = e.target;
    if (!v.matches || !v.matches("[data-dkb-veld]")) return;
    beoordeel(v.closest(B), true);
  });

  // ===== Opnieuw afspelen =====
  const timers = new WeakMap();
  const rust = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll(A).forEach((root) => {
      sluit(root, false);
      meld(root, "Gekozen: " + F.langeDatum(23, 11, 2026) + ".");
      veld(root).value = "23-11-2026";
      beoordeelA(root, false);
      meld(root, "Gekozen: " + F.langeDatum(23, 11, 2026) + ".");
      void root.offsetWidth;
      open(root, false);
    });
    e.target.querySelectorAll(B).forEach((root) => {
      const v = root.querySelector("[data-dkb-veld]");
      clearTimeout(timers.get(root));
      const tekst = "25-11-2026";
      v.value = ""; beoordeel(root, false);
      if (rust) { v.value = tekst; beoordeel(root, false); return; }
      let i = 0;
      const stap = () => {
        i++;
        v.value = tekst.slice(0, i);
        beoordeel(root, false);
        if (i < tekst.length) timers.set(root, setTimeout(stap, 140));
      };
      timers.set(root, setTimeout(stap, 250));
    });
  });
}

const functies = `{ leesDatum: ${leesDatum.toString()}, maskeer: ${maskeer.toString()}, langeDatum: ${langeDatum.toString()}, maandRooster: ${maandRooster.toString()}, datumFout: ${datumFout.toString()}, dagenIn: ${dagenIn.toString()} }`;
export const js = `(${motor.toString()})(${JSON.stringify(P)}, ${JSON.stringify(N)}, (() => { const f = ${functies}; const dagenIn = f.dagenIn; return f; })());`;

export const varianten = [
  diepte(
    "Kalenderpopover onder het veld",
    A,
    "Voorstel: het echte Datumveld heeft nog geen kalender (open punt). De popover zweeft op niveau 3 onder het veld en schaalt uit de kalenderknop; de gekozen dag ligt een stap hoger (niveau 2, gevuld) en elke dag tilt bij aanwijzen of focus. Vandaag heeft een streepje. Typen blijft de hoofdroute; een onmogelijke datum geeft een foutregel en sluit de popover. Pijltoetsen, PageUp en PageDown lopen door het rooster, Esc sluit. Aanraakdoelen: de dagknoppen halen 44 px breed vanaf een kaartbreedte van ongeveer 385 px; daaronder blijven ze 44 px hoog en 32 tot 41 px breed (WCAG 2.5.8 AA vraagt 24 px). Op 320 px past 7 keer 44 px niet in de kaart: een bewuste uitzondering, ter beoordeling van de operator.",
  ),
  diepte(
    "Verzonken veld op een blad dat oprijst",
    B,
    "Het blad ligt op niveau 2; bij focus tilt het naar niveau 3. Het veld is verzonken (binnenschaduw bovenaan). Een geldige datum komt als kaartje omhoog met de uitgeschreven datum; een fout ligt als diepere kuil met tekst en badge. Typ een datum, of een onmogelijke zoals <span style=\"white-space:nowrap\">31-02-2026</span>, en verlaat het veld.",
  ),
];
