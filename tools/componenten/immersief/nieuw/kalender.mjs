// Kandidaat-component Kalender (maandweergave): zes sobere toestanden plus acht immersieve varianten.
// Ontwerpverkenning (status ONTWERP), geen implementatie in packages/ui (CLAUDE.md §2.1, §4.12). Nieuw patroon uit
// de markt: er is in de code geen maandraster. Eén tekenfunctie (kalRender) draait bij het bouwen van de catalogus
// en in de browser, zodat datums, weekdagen en weeknummers berekend zijn en niet met de hand getypt.
// Alleen transform en opacity bewegen; elke beweging volgt een handeling (kiezen, bladeren, openen).
import { variant, staat } from "../runtime.mjs";

const N = "nw-kalender-";
const X = "im-x-kalender-";

// ---- Tekenfunctie (bouwtijd en browser; mag niets van buiten gebruiken) ----
function kalRender(o) {
  const MAAND = ["januari", "februari", "maart", "april", "mei", "juni", "juli", "augustus", "september", "oktober", "november", "december"];
  const DAG = ["maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag", "zondag"];
  const KORT = ["ma", "di", "wo", "do", "vr", "za", "zo"];
  const P = "nw-kalender-";
  const pad = (n) => String(n).padStart(2, "0");
  const [j, m] = o.maand.split("-").map(Number);
  const iso = (d) => j + "-" + pad(m) + "-" + pad(d);
  const nl = (s) => s.split("-").reverse().join("-");
  const dagen = new Date(Date.UTC(j, m, 0)).getUTCDate();
  const eerste = (new Date(Date.UTC(j, m - 1, 1)).getUTCDay() + 6) % 7;
  const weeknr = (d) => {
    const t = new Date(Date.UTC(j, m - 1, d));
    t.setUTCDate(t.getUTCDate() + 3 - ((t.getUTCDay() + 6) % 7));
    const jan4 = Date.UTC(t.getUTCFullYear(), 0, 4);
    return 1 + Math.round(((t - jan4) / 86400000 - 3 + ((new Date(jan4).getUTCDay() + 6) % 7)) / 7);
  };
  const uit = (s) => (o.min && s < o.min) || (o.max && s > o.max);
  const inMaand = (s) => s && s.slice(0, 7) === o.maand;
  let focus = [o.focus, o.gekozen, o.vandaag].find(inMaand) || iso(1);
  const pijl = (r) => `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="${r < 0 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const vorigeUit = o.min && iso(1) <= o.min;
  const volgendeUit = o.max && iso(dagen) >= o.max;
  const knop = (r) => `<button type="button" class="${P}nav" data-kal-nav="${r}" aria-label="${r < 0 ? "Vorige maand" : "Volgende maand"}"${(r < 0 ? vorigeUit : volgendeUit) ? " disabled" : ""}>${pijl(r)}</button>`;
  let h = `<div class="${P}kop">${knop(-1)}<p class="${P}titel" id="${o.id}-titel">${MAAND[m - 1]} ${j}</p>${knop(1)}</div>`;
  h += `<table class="${P}raster" role="grid" aria-labelledby="${o.id}-titel"${o.richting ? ` data-richting="${o.richting}"` : ""}><thead><tr>`;
  if (o.weeknr) h += `<th scope="col" class="${P}wk" abbr="weeknummer">wk</th>`;
  h += KORT.map((k, i) => `<th scope="col" abbr="${DAG[i]}" data-kol="${i}">${k}</th>`).join("") + `</tr></thead><tbody>`;
  const rijen = Math.ceil((eerste + dagen) / 7);
  for (let w = 0; w < rijen; w++) {
    h += "<tr>";
    if (o.weeknr) {
      const d = Math.min(Math.max(w * 7 - eerste + 1, 1), dagen);
      h += `<th scope="row" class="${P}wk" abbr="week ${weeknr(d)}">${weeknr(d)}</th>`;
    }
    for (let k = 0; k < 7; k++) {
      const d = w * 7 + k - eerste + 1;
      if (d < 1 || d > dagen) {
        h += `<td class="${P}leeg" data-kol="${k}"></td>`;
        continue;
      }
      const s = iso(d);
      const t = (o.termijnen && o.termijnen[s]) || [];
      const vandaag = s === o.vandaag;
      const gekozen = s === o.gekozen;
      const dicht = uit(s);
      const cls = [P + "dag", vandaag && "is-vandaag", gekozen && "is-gekozen", dicht && "is-uit", t.length && "met-termijn", s === o.nieuw && "is-nieuw"].filter(Boolean).join(" ");
      let naam = `${DAG[k]} ${nl(s)}${vandaag ? ", vandaag" : ""}`;
      if (t.length) naam += `, ${t.length} ${t.length === 1 ? "termijn" : "termijnen"}: ${t.join(", ")}`;
      if (dicht) naam += ", niet te kiezen";
      h += `<td class="${cls}" data-kol="${k}" data-kal-dag="${s}" tabindex="${s === focus ? 0 : -1}" aria-selected="${gekozen}"${vandaag ? ' aria-current="date"' : ""}${dicht ? ' aria-disabled="true"' : ""}>`;
      h += `<span class="${P}nr" aria-hidden="true">${d}</span>`;
      if (t.length) h += `<span class="${P}stip" aria-hidden="true"></span>`;
      if (o.cel && t.length) h += `<ul class="${P}items" aria-hidden="true">${t.map((x) => `<li style="--w:${w}">${x}</li>`).join("")}</ul>`;
      h += `<span class="${P}sr">${naam}</span></td>`;
    }
    h += "</tr>";
  }
  return h + "</tbody></table>";
}

// ---- Bouwhulp ----
const nl = (s) => s.split("-").reverse().join("-");
let teller = 0;
const TERMIJNEN = {
  "2026-11-04": ["Afspraak met de accountant"],
  "2026-11-12": ["Vervaldatum factuur F-2026-0142"],
  "2026-11-18": ["Controle bankkoppeling", "Overleg kwartaalcijfers"],
  "2026-11-24": ["Overleg met de klant"],
  "2026-11-30": ["Vervaldatum factuur F-2026-0157"],
  "2026-12-03": ["Afspraak met de accountant"],
  "2026-12-15": ["Vervaldatum factuur F-2026-0163"],
};
const VANDAAG = "2026-11-18";
/** Eén kalender: wortel met de gegevens als attributen, de getekende inhoud en een vaste meldregio. */
function kalender(opt = {}, cls = "", attr = "") {
  const o = { maand: "2026-11", vandaag: VANDAAG, gekozen: "", min: "", max: "", termijnen: {}, cel: false, weeknr: false, ...opt };
  o.id = `${o.voorvoegsel || N}k${++teller}`;
  const a = [
    `data-kal`,
    `data-kal-id="${o.id}"`,
    `data-kal-maand="${o.maand}"`,
    `data-kal-vandaag="${o.vandaag}"`,
    o.gekozen && `data-kal-gekozen="${o.gekozen}"`,
    o.min && `data-kal-min="${o.min}"`,
    o.max && `data-kal-max="${o.max}"`,
    Object.keys(o.termijnen).length && `data-kal-termijnen='${JSON.stringify(o.termijnen)}'`,
    o.cel && "data-kal-cel",
    o.weeknr && "data-kal-weeknr",
  ].filter(Boolean).join(" ");
  return `<div class="${N}wortel ${cls}" ${a} ${attr}><div data-kal-inhoud>${kalRender(o)}</div><p class="${N}sr" aria-live="polite" data-kal-meld></p></div>`;
}
const uitkomst = (iso, extra = "") => `<p class="${N}uit ${extra}" data-kal-uit aria-live="polite">${iso ? `Gekozen: <time datetime="${iso}">${nl(iso)}</time>` : "Nog geen datum gekozen"}</p>`;
const legenda = `<ul class="${N}legenda" aria-label="Legenda"><li><span class="${N}lg-vandaag" aria-hidden="true"></span>Vandaag</li><li><span class="${N}lg-stip" aria-hidden="true"></span>Termijn</li><li><span class="${N}lg-gekozen" aria-hidden="true"></span>Gekozen</li></ul>`;

export const css = `
.${N}sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0; }
.${N}stapel { display: grid; gap: 10px; width: 100%; max-width: 380px; min-width: 0; }
.${N}wortel { container-type: inline-size; width: 100%; min-width: 0; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); padding: 6px 6px 8px; box-sizing: border-box; position: relative; }
.${N}kop { display: flex; align-items: center; justify-content: space-between; gap: 4px; margin-bottom: 2px; }
.${N}titel { margin: 0; flex: 1; min-width: 0; text-align: center; font-weight: 700; font-size: .95rem; color: var(--on-surface); }
.${N}nav { flex: none; width: 44px; height: 44px; display: inline-grid; place-items: center; padding: 0; border: 0; border-radius: 8px; background: transparent; color: var(--primary); cursor: pointer; transition: background-color .12s ease; }
.${N}nav:hover:not(:disabled) { background: var(--surface-low); }
.${N}nav:disabled { color: var(--on-disabled); cursor: not-allowed; }
.${N}nav:focus-visible, .${N}dag:focus-visible { outline: 2px solid var(--secondary); outline-offset: -2px; }
.${N}raster { width: 100%; border-collapse: collapse; table-layout: fixed; font-variant-numeric: tabular-nums; }
.${N}raster th { height: 30px; padding: 0; font-size: .74rem; font-weight: 600; color: var(--on-surface-variant); text-align: center; }
.${N}raster th.${N}wk, .${N}raster td.${N}wk { width: 2.2em; color: var(--on-surface-variant); font-weight: 500; font-size: .7rem; }
.${N}raster tbody th.${N}wk { border-right: 1px solid var(--outline-variant); }
.${N}raster td { height: 44px; padding: 0; text-align: center; vertical-align: middle; position: relative; }
.${N}dag { cursor: pointer; border-radius: 8px; }
.${N}nr { display: inline-grid; place-items: center; width: min(36px, 100%); aspect-ratio: 1; border-radius: 50%; font-size: .9rem; color: var(--on-surface); transition: background-color .12s ease, color .12s ease; }
.${N}dag:hover:not(.is-uit) .${N}nr { background: var(--surface-low); }
.${N}dag.is-vandaag .${N}nr { font-weight: 700; color: var(--primary); box-shadow: inset 0 0 0 1.5px var(--primary); }
.${N}dag.is-gekozen .${N}nr { background: var(--primary); color: var(--on-primary); box-shadow: none; }
.${N}dag.is-gekozen:hover .${N}nr { background: var(--primary-container); }
.${N}dag.is-uit { cursor: not-allowed; }
.${N}dag.is-uit .${N}nr { color: var(--on-surface-variant); opacity: .55; text-decoration: line-through; text-decoration-thickness: 1px; }
.${N}stip { position: absolute; left: 50%; bottom: 9px; width: 5px; height: 5px; margin-left: -2.5px; border-radius: 50%; background: var(--secondary); }
.${N}dag.is-gekozen .${N}stip { background: var(--on-primary); }
.${N}nw { white-space: nowrap; }
.${N}items { display: none; }
.${N}uit { margin: 0; font-size: .86rem; color: var(--on-surface-variant); }
.${N}uit time { color: var(--on-surface); font-weight: 600; white-space: nowrap; }
.${N}hulp { margin: 0; font-size: .82rem; color: var(--on-surface-variant); }
.${N}legenda { display: flex; flex-wrap: wrap; gap: 6px 14px; margin: 0; padding: 0; list-style: none; font-size: .78rem; color: var(--on-surface-variant); }
.${N}legenda li { display: inline-flex; align-items: center; gap: 6px; }
.${N}lg-vandaag, .${N}lg-gekozen { width: 14px; height: 14px; border-radius: 50%; box-shadow: inset 0 0 0 1.5px var(--primary); }
.${N}lg-gekozen { background: var(--primary); }
.${N}lg-stip { width: 6px; height: 6px; border-radius: 50%; background: var(--secondary); }
.${N}telefoon { width: 100%; max-width: 360px; min-width: 0; border: 1px solid var(--outline-variant); border-radius: 22px; padding: 14px 10px 12px; background: var(--surface-low); box-sizing: border-box; position: relative; overflow: hidden; }
.${N}telefoon > .${N}wortel { border: 0; }
.${N}tel-kop { margin: 0 4px 10px; font-weight: 700; font-size: .95rem; }
.${N}agenda { margin: 8px 0 0; padding: 10px 12px; border-top: 1px solid var(--outline-variant); }
.${N}agenda h4 { margin: 0 0 6px; font-size: .82rem; color: var(--on-surface-variant); font-weight: 600; }
.${N}agenda ul { margin: 0; padding: 0; list-style: none; display: grid; gap: 6px; }
.${N}agenda li { display: flex; gap: 8px; align-items: baseline; font-size: .88rem; overflow-wrap: anywhere; }
.${N}agenda li::before { content: ""; flex: none; width: 6px; height: 6px; border-radius: 50%; background: var(--secondary); transform: translateY(-1px); }
.${N}agenda .${N}niets::before { display: none; }
.${N}agenda .${N}niets { color: var(--on-surface-variant); }
/* Zeven cellen van minstens 44 px plus weeknummer, wortel en kader: de figuren van deze sectie zijn minstens 390 px breed. */
.states:has(.${N}wortel), .im-grid:has(.${N}wortel) { grid-template-columns: repeat(auto-fit, minmax(min(390px, 100%), 1fr)) !important; }
.states > .state:has(.${N}breed), .im-grid > .im-state:has(.${N}breed) { grid-column: 1 / -1; }
.${N}breed { max-width: 980px; }
@container (min-width: 560px) {
  [data-kal-cel] .${N}raster td { height: 92px; vertical-align: top; text-align: left; padding: 4px; border: 1px solid var(--outline-variant); border-radius: 0; }
  [data-kal-cel] .${N}raster td.${N}leeg { background: var(--surface-low); }
  [data-kal-cel] .${N}nr { width: 28px; font-size: .82rem; }
  [data-kal-cel] .${N}stip { display: none; }
  [data-kal-cel] .${N}items { display: grid; gap: 3px; margin: 4px 0 0; padding: 0; list-style: none; }
  [data-kal-cel] .${N}items li { font-size: .72rem; line-height: 1.25; padding: 2px 5px; border-radius: 4px; background: var(--surface-low); border-left: 2px solid var(--secondary); color: var(--on-surface); overflow-wrap: anywhere; }
  [data-kal-cel] .${N}dag.is-gekozen { background: color-mix(in srgb, var(--primary) 6%, var(--surface-lowest)); box-shadow: inset 0 0 0 2px var(--primary); }
}
@media (max-width: 400px) {
  .${N}wortel { margin-inline: -12px; width: calc(100% + 24px); border-radius: 0; border-inline: 0; padding-inline: 0; }
  .${N}telefoon { border: 0; border-radius: 0; padding: 0; background: transparent; overflow: visible; }
  .${N}telefoon > .${N}wortel { margin-inline: -12px; }
  .${N}raster th.${N}wk, .${N}raster td.${N}wk { display: none; }
  .${N}nr { width: min(34px, 100%); }
}

/* A. Gekozen dag groeit in (standaard: selecteren) */
.${X}groei .is-gekozen .${N}nr { animation: ${X}groei .16s cubic-bezier(.2,.8,.2,1); }
@keyframes ${X}groei { from { transform: scale(.6); opacity: .5; } }

/* B. Maand schuift in de bladerrichting */
.${X}blader { overflow: hidden; }
.${X}blader [data-richting="1"] tbody { animation: ${X}in-r .24s cubic-bezier(.2,.8,.2,1); }
.${X}blader [data-richting="-1"] tbody { animation: ${X}in-l .24s cubic-bezier(.2,.8,.2,1); }
.${X}blader:has([data-richting]) .${N}titel { animation: ${X}titel .2s ease-out; }
@keyframes ${X}in-r { from { transform: translateX(18px); opacity: 0; } }
@keyframes ${X}in-l { from { transform: translateX(-18px); opacity: 0; } }
@keyframes ${X}titel { from { opacity: 0; } }

/* C. Dag, week en dagkop lichten mee */
.${X}kruis .${N}raster tr:has(> .${N}dag:is(:hover, :focus-visible)) > td { background: color-mix(in srgb, var(--secondary) 6%, transparent); }
.${X}kruis .${N}raster td { transition: background-color .12s ease; }
.${X}kruis .${N}raster thead th { transition: color .12s ease, background-color .12s ease; border-radius: 6px; }
${[0, 1, 2, 3, 4, 5, 6].map((k) => `.${X}kruis:has(.${N}dag[data-kol="${k}"]:is(:hover, :focus-visible)) thead th[data-kol="${k}"]`).join(",\n")} { color: var(--primary); background: color-mix(in srgb, var(--secondary) 10%, transparent); }
.${X}kruis .${N}dag:active:not(.is-uit) .${N}nr { transform: scale(.94); transition: transform .1s ease; }

/* D. Dagagenda onder de maand (telefoon) */
.${X}agenda [data-kal-agenda].${X}wissel ul { animation: ${X}wissel .22s cubic-bezier(.2,.8,.2,1); }
.${X}agenda [data-kal-agenda] h4 { font-variant-numeric: tabular-nums; }
@keyframes ${X}wissel { from { opacity: 0; transform: translateY(6px); } }

/* E. Kalender als onderlade (telefoon) */
.${X}lade-app { min-height: 600px; }
.${X}achter { display: flex; flex-direction: column; gap: 10px; }
.${X}veld label { display: block; font-size: .82rem; font-weight: 600; margin-bottom: 4px; }
.${X}veld .group { max-width: 100%; }
.${X}veld .input { min-width: 0; flex: 1; }
.${X}open-knop { flex: none; width: 44px; min-height: 44px; display: inline-grid; place-items: center; padding: 0; border: 0; border-left: 1px solid var(--outline); background: var(--surface-container); color: var(--primary); cursor: pointer; }
.${X}open-knop:focus-visible { outline: 2px solid var(--secondary); outline-offset: -2px; }
.${X}sluier { position: absolute; inset: 0; background: rgba(15, 42, 92, .28); opacity: 0; visibility: hidden; transition: opacity .26s ease, visibility 0s .26s; z-index: 1; }
.${X}lade { position: absolute; left: 0; right: 0; bottom: 0; z-index: 2; padding: 6px 6px 10px; border-radius: 18px 18px 0 0; border-top: 1px solid var(--outline-variant); background: var(--surface-lowest); box-shadow: 0 -6px 18px rgba(15, 42, 92, .12); transform: translateY(102%); visibility: hidden; transition: transform .26s cubic-bezier(.2,.8,.2,1), visibility 0s .26s; }
.${X}lade::before { content: ""; display: block; width: 36px; height: 4px; margin: 0 auto 4px; border-radius: 2px; background: var(--outline-variant); }
.${X}lade > .${N}wortel { border: 0; padding: 0; margin: 0; width: 100%; }
.${X}lade-app.im-aan .${X}sluier { opacity: 1; visibility: visible; transition: opacity .26s ease; }
.${X}lade-app.im-aan .${X}lade { transform: none; visibility: visible; transition: transform .26s cubic-bezier(.2,.8,.2,1); }
.${X}lade-titel { margin: 0 8px 2px; font-size: .82rem; color: var(--on-surface-variant); }
.${X}lade-voet { display: flex; gap: 8px; justify-content: flex-end; flex-wrap: wrap; padding: 6px 8px 0; }
@media (max-width: 400px) {
  .${X}lade-app { position: relative; overflow: hidden; border-radius: 0; margin-inline: -12px; width: calc(100% + 24px); padding-inline: 12px; }
  .${X}lade { padding-inline: 0; }
  .${X}lade > .${N}wortel { margin-inline: 0; width: 100%; }
}

/* F. Termijnen in de cel (desktop) */
.${X}cel .${N}items li { animation: ${X}cel .28s cubic-bezier(.2,.8,.2,1) backwards; animation-delay: calc(var(--w) * 50ms); }
.${X}cel.${N}geblaaderd .${N}items li { animation: none; }
@keyframes ${X}cel { from { opacity: 0; transform: translateY(4px); } }

/* G. Nieuwe termijn vraagt even aandacht */
.${X}nieuw .is-nieuw .${N}stip { animation: ${X}puls .7s ease-in-out 2; }
@keyframes ${X}puls { 50% { transform: scale(1.9); opacity: .6; } }
.${X}nieuw-voet { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.${X}nieuw-voet .btn { display: inline-block; max-width: 100%; white-space: normal; text-align: left; padding-block: 11px; line-height: 1.3; }

/* H. Maandblad met diepte (decoratief) */
.${X}blad { position: relative; width: 100%; padding-bottom: 8px; }
.${X}blad::before, .${X}blad::after { content: ""; position: absolute; left: 10px; right: 10px; bottom: 4px; height: 20px; border: 1px solid var(--outline-variant); border-top: 0; border-radius: 0 0 10px 10px; background: var(--surface-low); z-index: 0; }
.${X}blad::after { left: 20px; right: 20px; bottom: 0; background: var(--surface-container); }
.${X}blad > .${N}wortel { z-index: 1; box-shadow: 0 1px 2px rgba(15, 42, 92, .08), 0 6px 16px rgba(15, 42, 92, .08); }
.${X}blad .${N}raster[data-richting] tbody { animation: ${X}blad .22s cubic-bezier(.2,.8,.2,1); transform-origin: 50% 0; }
@keyframes ${X}blad { from { opacity: 0; transform: translateY(-6px) rotateX(8deg); } }
@media (max-width: 400px) { .${X}blad::before, .${X}blad::after { left: 0; right: 0; } }
`;

export const js = `(() => {
  const kalRender = ${kalRender.toString()};
  const pad = (n) => String(n).padStart(2, "0");
  const nl = (s) => s.split("-").reverse().join("-");
  const MAAND = ["januari", "februari", "maart", "april", "mei", "juni", "juli", "augustus", "september", "oktober", "november", "december"];
  const DAG = ["zondag", "maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag"];
  const naarIso = (t) => t.getUTCFullYear() + "-" + pad(t.getUTCMonth() + 1) + "-" + pad(t.getUTCDate());
  const datum = (s) => { const [j, m, d] = s.split("-").map(Number); return new Date(Date.UTC(j, m - 1, d)); };
  const plusDagen = (s, n) => { const t = datum(s); t.setUTCDate(t.getUTCDate() + n); return naarIso(t); };
  const plusMaanden = (s, n) => {
    const [j, m, d] = s.split("-").map(Number);
    const laatste = new Date(Date.UTC(j, m - 1 + n + 1, 0)).getUTCDate();
    return naarIso(new Date(Date.UTC(j, m - 1 + n, Math.min(d, laatste))));
  };
  const begin = new WeakMap();
  const lees = (r) => ({
    maand: r.dataset.kalMaand, vandaag: r.dataset.kalVandaag, gekozen: r.dataset.kalGekozen || "",
    min: r.dataset.kalMin || "", max: r.dataset.kalMax || "", termijnen: JSON.parse(r.dataset.kalTermijnen || "{}"),
    cel: r.hasAttribute("data-kal-cel"), weeknr: r.hasAttribute("data-kal-weeknr"), id: r.dataset.kalId, nieuw: r.dataset.kalNieuw || "",
  });
  const bewaar = (r) => { if (!begin.has(r)) begin.set(r, Object.assign({}, r.dataset)); };
  const teken = (r, extra) => { r.querySelector("[data-kal-inhoud]").innerHTML = kalRender(Object.assign(lees(r), extra || {})); };
  const meld = (r, tekst) => { const m = r.querySelector("[data-kal-meld]"); if (m) m.textContent = tekst; };
  const naarMaand = (r, doel, richting) => {
    r.dataset.kalMaand = doel.slice(0, 7);
    r.classList.add("nw-kalender-geblaaderd");
    teken(r, { focus: doel, richting: String(richting) });
    const [j, m] = doel.split("-").map(Number);
    meld(r, MAAND[m - 1] + " " + j);
  };
  const ga = (r, doel) => {
    const nu = r.dataset.kalMaand;
    if (doel.slice(0, 7) !== nu) naarMaand(r, doel, doel.slice(0, 7) > nu ? 1 : -1);
    else r.querySelectorAll("[data-kal-dag]").forEach((c) => (c.tabIndex = c.dataset.kalDag === doel ? 0 : -1));
    const cel = r.querySelector('[data-kal-dag="' + doel + '"]');
    if (cel) cel.focus();
  };
  const agenda = (fig, r, s) => {
    const a = fig.querySelector("[data-kal-agenda]");
    if (!a) return;
    const t = JSON.parse(r.dataset.kalTermijnen || "{}")[s] || [];
    a.querySelector("h4").textContent = DAG[datum(s).getUTCDay()] + " " + nl(s);
    a.querySelector("ul").innerHTML = t.length ? t.map((x) => "<li>" + x + "</li>").join("") : '<li class="nw-kalender-niets">Geen termijnen op deze dag</li>';
    a.classList.remove("im-x-kalender-wissel"); void a.offsetWidth; a.classList.add("im-x-kalender-wissel");
  };
  const kies = (r, cel) => {
    const s = cel.dataset.kalDag;
    if (cel.getAttribute("aria-disabled") === "true") {
      meld(r, "Kies een datum tussen " + nl(r.dataset.kalMin || "1900-01-01") + " en " + nl(r.dataset.kalMax || "2200-12-31") + ".");      return;
    }
    r.dataset.kalGekozen = s;
    r.querySelectorAll("[data-kal-dag]").forEach((c) => {
      const ja = c === cel;
      c.classList.toggle("is-gekozen", ja);
      c.setAttribute("aria-selected", String(ja));
    });
    const fig = r.closest("figure");
    if (!fig) return;
    const uit = fig.querySelector("[data-kal-uit]");
    if (uit && !uit.closest("[data-kal-lade-app]")) uit.innerHTML = 'Gekozen: <time datetime="' + s + '">' + nl(s) + "</time>";
    agenda(fig, r, s);
  };
  document.addEventListener("click", (e) => {
    const nav = e.target.closest("[data-kal-nav]");
    if (nav) {
      const r = nav.closest("[data-kal]");
      bewaar(r);
      const richting = Number(nav.dataset.kalNav);
      const huidig = r.querySelector('[data-kal-dag][tabindex="0"]');
      naarMaand(r, plusMaanden(huidig ? huidig.dataset.kalDag : r.dataset.kalMaand + "-01", richting), richting);
      const zelfde = r.querySelector('[data-kal-nav="' + richting + '"]');
      (zelfde && !zelfde.disabled ? zelfde : r.querySelector("[data-kal-nav]:not(:disabled)") || r.querySelector('[data-kal-dag][tabindex="0"]')).focus();
      return;
    }
    const cel = e.target.closest("[data-kal-dag]");
    if (cel) {
      const r = cel.closest("[data-kal]");
      bewaar(r);
      ga(r, cel.dataset.kalDag);
      kies(r, r.querySelector('[data-kal-dag="' + cel.dataset.kalDag + '"]'));
      return;
    }
    const app = e.target.closest("[data-kal-lade-app]");
    if (app) {
      const open = e.target.closest("[data-kal-open]");
      const knop = app.querySelector("[data-kal-open]");
      const zet = (aan) => {
        app.classList.toggle("im-aan", aan);
        knop.setAttribute("aria-expanded", String(aan));
        app.querySelector(".im-x-kalender-lade").inert = !aan;
        app.querySelector("[data-kal-achter]").inert = aan;
        if (aan) { const c = app.querySelector('[data-kal-dag][tabindex="0"]'); if (c) setTimeout(() => c.focus(), 30); }
        else knop.focus();
      };
      if (open) { zet(knop.getAttribute("aria-expanded") !== "true"); return; }
      if (e.target.closest("[data-kal-sluit]") || e.target.closest(".im-x-kalender-sluier")) { zet(false); return; }
      if (e.target.closest("[data-kal-neem]")) {
        const r = app.querySelector("[data-kal]");
        if (r.dataset.kalGekozen) app.querySelector("[data-kal-veld]").value = nl(r.dataset.kalGekozen);
        zet(false);
        return;
      }
    }
    const voeg = e.target.closest("[data-kal-voegtoe]");
    if (voeg) {
      const fig = voeg.closest("figure");
      const r = fig.querySelector("[data-kal]");
      bewaar(r);
      const s = voeg.dataset.kalVoegtoe;
      const t = JSON.parse(r.dataset.kalTermijnen || "{}");
      t[s] = (t[s] || []).concat(voeg.dataset.kalTitel);
      r.dataset.kalTermijnen = JSON.stringify(t);
      r.dataset.kalNieuw = s;
      if (r.dataset.kalMaand !== s.slice(0, 7)) r.dataset.kalMaand = s.slice(0, 7);
      teken(r);
      voeg.disabled = true;
      const st = fig.querySelector("[data-kal-status]");
      if (st) st.innerHTML = 'Termijn toegevoegd op <span class="nw-kalender-nw">' + nl(s) + "</span>.";
    }
  });
  document.addEventListener("keydown", (e) => {
    const app = e.target.closest && e.target.closest("[data-kal-lade-app].im-aan");
    if (app && e.key === "Escape") { e.preventDefault(); app.querySelector("[data-kal-sluit]").click(); return; }
    if (app && e.key === "Tab") {
      const f = [...app.querySelectorAll(".im-x-kalender-lade button:not(:disabled), .im-x-kalender-lade [tabindex='0']")];
      const i = f.indexOf(e.target);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); return; }
      if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); return; }
    }
    const cel = e.target.closest && e.target.closest("[data-kal-dag]");
    if (!cel) return;
    const r = cel.closest("[data-kal]");
    bewaar(r);
    const s = cel.dataset.kalDag;
    const kol = Number(cel.dataset.kol);
    let doel = null;
    switch (e.key) {
      case "ArrowLeft": doel = plusDagen(s, -1); break;
      case "ArrowRight": doel = plusDagen(s, 1); break;
      case "ArrowUp": doel = plusDagen(s, -7); break;
      case "ArrowDown": doel = plusDagen(s, 7); break;
      case "Home": doel = plusDagen(s, -kol); break;
      case "End": doel = plusDagen(s, 6 - kol); break;
      case "PageUp": doel = plusMaanden(s, e.shiftKey ? -12 : -1); break;
      case "PageDown": doel = plusMaanden(s, e.shiftKey ? 12 : 1); break;
      case "Enter": case " ": e.preventDefault(); kies(r, cel); return;
      default: return;
    }
    e.preventDefault();
    ga(r, doel);
  });
  document.addEventListener("im-herspeel", (e) => {
    const fig = e.target;
    fig.querySelectorAll("[data-kal]").forEach((r) => {
      const b = begin.get(r);
      if (!b) return;
      for (const k of Object.keys(r.dataset)) if (!(k in b)) delete r.dataset[k];
      Object.assign(r.dataset, b);
      r.classList.remove("nw-kalender-geblaaderd");
      teken(r);
      begin.delete(r);
    });
    fig.querySelectorAll("[data-kal-voegtoe]").forEach((b) => (b.disabled = false));
    fig.querySelectorAll("[data-kal-status]").forEach((b) => (b.textContent = ""));
  });
})();`;

// ---- Toestanden ----
const T = TERMIJNEN;
const staten = [
  staat(
    "Maand met vandaag",
    `<div class="${N}stapel">${kalender()}${uitkomst("")}</div>`,
    "Vandaag (18-11-2026 in het voorbeeld) heeft een ring en `aria-current=\"date\"`. Pijltjestoetsen gaan per dag, Home en End naar het begin en eind van de week, Page Up en Page Down per maand (met Shift per jaar).",
  ),
  staat(
    "Dagen met een termijn",
    `<div class="${N}stapel">${kalender({ termijnen: T })}${legenda}</div>`,
    "Een stip onder het getal; de toegankelijke naam noemt het aantal en de omschrijving, bijvoorbeeld *woensdag 18-11-2026, vandaag, 2 termijnen: …*. De stip alleen draagt geen informatie.",
  ),
  staat(
    "Gekozen dag",
    `<div class="${N}stapel">${kalender({ termijnen: T, gekozen: "2026-11-24" })}${uitkomst("2026-11-24")}</div>`,
    "Klik, Enter of spatie kiest de dag: een gevuld rondje en `aria-selected=\"true\"`. Onder de kalender staat de keuze als tekst in dd-mm-jjjj.",
  ),
  staat(
    "Buiten min en max",
    `<div class="${N}stapel">${kalender({ min: "2026-11-10", max: "2026-11-27", gekozen: "2026-11-12" })}<p class="${N}hulp">Kies een datum tussen <span class="${N}nw">10-11-2026</span> en <span class="${N}nw">27-11-2026</span>.</p></div>`,
    "Dagen buiten het bereik zijn doorgestreept en dragen `aria-disabled=\"true\"`; ze blijven bereikbaar met de pijltjes, maar kiezen kan niet en meldt het bereik met dezelfde zin als het Datumveld. De pijlen naar een maand geheel buiten het bereik staan uit.",
  ),
  staat(
    "Maandag eerst, met weeknummers",
    `<div class="${N}stapel">${kalender({ maand: "2026-12", vandaag: "", weeknr: true, termijnen: T })}</div>`,
    "De week begint op maandag; de dagkoppen zijn afgekort (ma, di …) met de volledige naam in `abbr`. De weeknummers volgen ISO 8601 en zijn rijkoppen.",
  ),
  staat(
    "Op een telefoon",
    `<div class="${N}telefoon"><p class="${N}tel-kop">Agenda</p>${kalender({ termijnen: T, gekozen: VANDAAG })}</div>`,
    "Op 320 px vult de kalender de kaart van rand tot rand, zodat elke cel minstens 40 px breed blijft; de aanraakhoogte is 44 px.",
  ),
];

// ---- Varianten ----
const v = [];
v.push(variant(
  "Gekozen dag groeit in",
  `<div class="${N}stapel">${kalender({ termijnen: T, gekozen: VANDAAG }, `${X}groei`)}${uitkomst(VANDAAG)}</div>`,
  "Het gevulde rondje van de gekozen dag groeit in 160 ms uit de cel; verder beweegt niets. De keuze blijft in het element zelf, zoals de familie *Selecteren* vraagt. Kandidaat-standaard.",
));
v.push(variant(
  "Maand schuift in de bladerrichting",
  `<div class="${N}stapel">${kalender({ termijnen: T, gekozen: "2026-11-24" }, `${X}blader`)}</div>`,
  "Bij Volgende of Page Down schuift de nieuwe maand van rechts in, bij Vorige van links (240 ms, 18 px), zodat te zien is welke kant men op bladerde. De titel vloeit mee over; de nieuwe maand wordt voorgelezen.",
));
v.push(variant(
  "Dag, week en dagkop lichten mee",
  `<div class="${N}stapel">${kalender({ termijnen: T }, `${X}kruis`)}</div>`,
  "De dag onder de aanwijzer of met focus kleurt zijn week en zijn dagkop zacht mee, zodat men in een vol raster de weekdag terugvindt; indrukken geeft een korte indruk van 100 ms. Werkt ook met het toetsenbord.",
));
v.push(variant(
  "Dagagenda onder de maand",
  `<div class="${N}telefoon ${X}agenda"><p class="${N}tel-kop">Agenda</p>${kalender({ termijnen: T, gekozen: VANDAAG })}<section class="${N}agenda" data-kal-agenda aria-live="polite" aria-label="Termijnen op de gekozen dag"><h4>woensdag 18-11-2026</h4><ul><li>Controle bankkoppeling</li><li>Overleg kwartaalcijfers</li></ul></section></div>`,
  "Telefoonvorm: de termijnen van de gekozen dag staan onder de maand en vloeien op dezelfde plek over bij een andere dag (220 ms). Zo hoeft de cel op een smal scherm alleen een stip te tonen.",
));
v.push(variant(
  "Kalender als onderlade",
  `<div class="${N}telefoon ${X}lade-app im-aan" data-kal-lade-app><div class="${X}achter" data-kal-achter inert><p class="${N}tel-kop">Nieuwe afspraak</p><div class="${X}veld"><label for="${X}l-veld">Datum</label><div class="group"><input class="input" id="${X}l-veld" data-kal-veld inputmode="numeric" placeholder="dd-mm-jjjj" value="18-11-2026" autocomplete="off"><button type="button" class="${X}open-knop" data-kal-open aria-label="Kalender openen" aria-haspopup="dialog" aria-expanded="true" aria-controls="${X}l-lade"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><rect x="4" y="5" width="16" height="15" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4 10h16M9 3v4M15 3v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button></div></div><div class="${X}veld"><label for="${X}l-oms">Omschrijving</label><input class="input" id="${X}l-oms" value="Overleg met de klant"></div></div><div class="${X}sluier" aria-hidden="true"></div><div class="${X}lade" id="${X}l-lade" role="dialog" aria-modal="true" aria-labelledby="${X}l-titel"><p class="${X}lade-titel" id="${X}l-titel">Kies een datum</p>${kalender({ termijnen: T, gekozen: VANDAAG, voorvoegsel: X })}<div class="${X}lade-voet"><button type="button" class="btn btn-text" data-kal-sluit>Annuleren</button><button type="button" class="btn btn-primary" data-kal-neem>Kiezen</button></div></div></div>`,
  "Telefoonvorm: de knop naast het getypte veld schuift de kalender van onderen in (260 ms) met een sluier binnen het kader. Zolang hij open is, is hij modaal: de velden erachter zijn `inert` en Tab blijft in de lade; Escape, Annuleren of de sluier sluit en zet de focus terug op de knop. Of het Datumveld zo'n kalender krijgt, is nog niet besloten.",
));
v.push(variant(
  "Termijnen in de cel",
  `<div class="${N}stapel ${N}breed">${kalender({ termijnen: T, gekozen: "2026-11-24", cel: true }, `${X}cel`)}</div>`,
  "Desktopvorm over de volle breedte: de termijnen staan als korte regels in de cel en verschijnen bij het eerste tonen eenmaal week voor week (samen onder 600 ms), niet bij bladeren. Onder 560 px kaartbreedte valt de cel terug op de stip.",
));
v.push(variant(
  "Nieuwe termijn vraagt even aandacht",
  `<div class="${N}stapel">${kalender({ termijnen: T }, `${X}nieuw`)}<div class="${X}nieuw-voet"><button type="button" class="btn btn-secondary" data-kal-voegtoe="2026-11-26" data-kal-titel="Afspraak met de accountant">Termijn toevoegen op <span class="${N}nw">26-11-2026</span></button><p class="${N}hulp" data-kal-status aria-live="polite"></p></div></div>`,
  "Een net toegevoegde termijn laat zijn stip twee rustige keren opzwellen en staat daarna stil; de tekst onder de kalender zegt waar hij staat. Gebruik dit alleen voor iets dat net is bijgekomen.",
));
v.push(variant(
  "Maandblad met diepte",
  `<div class="${N}stapel"><div class="${X}blad">${kalender({ termijnen: T, gekozen: "2026-11-04" })}</div></div>`,
  "Decoratief: de maand ligt als bovenste blad op een stapel, en bij bladeren valt het nieuwe blad kort van boven in (220 ms). Vertelt niets extra; alleen voor een rustige plek zoals een overzichtspagina.",
));

export const sectie = {
  titel: "Kalender (maandweergave)",
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/Kalender.tsx",
  exports: ["Kalender"],
  doel: "Een altijd zichtbaar maandraster om een dag te kiezen of termijnen en afspraken per dag te zien, met roosternavigatie volgens het WAI-ARIA-patroon *Date Picker Dialog* (pijltjes per dag, Page Up en Page Down per maand). Bestaat in packages/ui als `Kalender` (packages/ui/src/componenten/Kalender.tsx) en opent sinds besluit KEUZE-1-C8 als datumkiezer-dialoog bij elk `Datumveld`. Vóór de bouw kwam het in onze software niet voor: er is geen maandraster in de code (0 bestanden met `grid-cols-7` of `role=\"grid\"`); apps/web/src/paginas/kantoor/Acc60Termijnkalender.tsx toont de termijnen als tabel met een van- en tot-datum, en het Datumveld had toen geen kalenderpopover. Opgenomen als nieuw patroon uit de markt (onder meer Material Date pickers en Tailwind Plus Calendars). Anders dan het Datumveld (getypte datum), de Periodekiezer (kiest een maand of tijdvak, geen dag) en de Datumweergave (toont een datum).",
  props: [
    ["maand", "string", "Getoonde maand als `jjjj-mm`; standaard de maand van `waarde` of van vandaag."],
    ["waarde", "string | null", "Gekozen dag als ISO-datum (`2026-11-24`); `null` als er niets is gekozen."],
    ["onKies", "(iso: string) => void", "Wordt aangeroepen bij klik, Enter of spatie op een dag binnen het bereik."],
    ["min, max", "string", "ISO-grenzen; dagen erbuiten dragen `aria-disabled` en zijn niet te kiezen."],
    ["termijnen", "Record<string, string[]>", "Omschrijvingen per ISO-datum; tonen een stip of, op brede kaarten, regels in de cel, en staan altijd in de toegankelijke naam."],
    ["weeknummers", "boolean", "Toon ISO-weeknummers als rijkop. Standaard `false`."],
    ["vandaag", "string", "ISO-datum van vandaag (voor tests en tijdzone); standaard de datum in Europe/Amsterdam."],
  ],
  staten,
  verbeterpunten: [
    "Eén roosternavigatie in plaats van een eigen opbouw per scherm: pijltjes, Home, End en Page Up of Down werken overal gelijk, met één tabstop in het raster.",
    "Termijnen zijn tekst en geen kleur: de stip is versiering, de toegankelijke naam en de agenda noemen het aantal en de omschrijving, en datums staan in dd-mm-jjjj.",
    "Eén component voor drie plekken (termijnoverzicht, agenda op de telefoon en, na een besluit, een popover bij het Datumveld), met dezelfde grenzen min en max als het Datumveld.",
  ],
};

export const varianten = v;
