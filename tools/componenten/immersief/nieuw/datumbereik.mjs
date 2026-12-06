// Kandidaat-component Datumbereik (van en tot, met voorinstellingen). Ontwerp, geen implementatie in packages/ui
// (CLAUDE.md §2.1). Twee vrije datums met één gedeelde controle dat *tot en met* niet vóór *vanaf* ligt. Kiezen uit
// vaste perioden van de administratie (boekjaar, maand, btw-tijdvak) is de periodekiezer, één datum is het datumveld.
// Datums zijn verzonnen voorbeeldgegevens: de demo neemt 25-11-2026 als vandaag en een boekjaar gelijk aan het
// kalenderjaar 2026; in het product komen de boekjaargrenzen uit de administratie.
import { variant, staat } from "../runtime.mjs";

const N = "nw-datumbereik-";
const X = "im-x-datumbereik-";
let teller = 0;
const uid = (p = N) => `${p}${++teller}`;

// ---- Gedeelde rekenregels (ook letterlijk in het script hieronder) ----
const MND = ["januari", "februari", "maart", "april", "mei", "juni", "juli", "augustus", "september", "oktober", "november", "december"];
const KRT = ["jan", "feb", "mrt", "apr", "mei", "jun", "jul", "aug", "sep", "okt", "nov", "dec"];
const VOOR = [["dk", "Dit kwartaal"], ["vk", "Vorig kwartaal"], ["db", "Dit boekjaar"], ["vb", "Vorig boekjaar"]];

function dbDag(j, m, d) { return Date.UTC(j, m, d) / 864e5; }
function dbDelen(d) { const x = new Date(d * 864e5); return [x.getUTCFullYear(), x.getUTCMonth(), x.getUTCDate()]; }
function dbFmt(d) { const [j, m, t] = dbDelen(d); const p = (n) => String(n).padStart(2, "0"); return p(t) + "-" + p(m + 1) + "-" + j; }
function dbLees(s) {
  // Zelfde vormen als leesDatum in packages/ui/src/datum-invoer.ts: 23-11-2026, 23/11/2026, 23.11.2026 en 2026-11-23.
  const t = String(s || "").replace(/\u00a0/g, " ").trim();
  if (t === "") return { ok: false, reden: "leeg" };
  const nl = /^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})$/.exec(t);
  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
  if (!nl && !iso) return { ok: false, reden: "vorm" };
  const j = Number(nl ? nl[3] : iso[1]), m = Number(nl ? nl[2] : iso[2]) - 1, d = Number(nl ? nl[1] : iso[3]);
  const w = dbDag(j, m, d), [jj, mm, dd] = dbDelen(w);
  if (jj !== j || mm !== m || dd !== d) return { ok: false, reden: "bestaat_niet" };
  return { ok: true, d: w };
}
function dbFout(reden) {
  return reden === "bestaat_niet" ? "Deze datum bestaat niet. Controleer de dag en de maand." : "Gebruik dd-mm-jjjj, bijvoorbeeld 23-11-2026.";
}
function dbToets(vt, tt, va, ta) {
  const a = dbLees(vt), b = dbLees(tt);
  const vf = va && !a.ok && a.reden !== "leeg" ? dbFout(a.reden) : null;
  let tf = ta && !b.ok && b.reden !== "leeg" ? dbFout(b.reden) : null;
  const omgekeerd = a.ok && b.ok && b.d < a.d;
  if (omgekeerd) tf = "De einddatum ligt vóór de begindatum.";
  return { a, b, vf, tf, omgekeerd, geldig: a.ok && b.ok && !omgekeerd };
}
function dbWoorden(v, t) {
  const [j1, m1, d1] = dbDelen(v), [j2, m2, d2] = dbDelen(t);
  return d1 + " " + MND[m1] + (j1 !== j2 ? " " + j1 : "") + " t/m " + d2 + " " + MND[m2] + " " + j2;
}
function dbKort(v, t) {
  const [j1, m1, d1] = dbDelen(v), [j2, m2, d2] = dbDelen(t);
  return d1 + " " + KRT[m1] + (j1 !== j2 ? " " + j1 : "") + " – " + d2 + " " + KRT[m2] + " " + j2;
}
function dbJaarTerug(d) {
  const [j, m, t] = dbDelen(d);
  return dbDag(j - 1, m, Math.min(t, dbDelen(dbDag(j - 1, m + 1, 0))[2]));
}
// Vandaag en het boekjaar zijn demowaarden; het component krijgt ze van de administratie.
function dbVoor(code) {
  const nu = dbDelen(dbDag(2026, 10, 25)), bj = [dbDag(2026, 0, 1), dbDag(2026, 11, 31)];
  const k = Math.floor(nu[1] / 3) * 3;
  if (code === "dk") return [dbDag(nu[0], k, 1), dbDag(nu[0], k + 3, 0)];
  if (code === "vk") return [dbDag(nu[0], k - 3, 1), dbDag(nu[0], k, 0)];
  if (code === "db") return bj;
  return [dbJaarTerug(bj[0]), dbJaarTerug(bj[1] + 1) - 1];
}
function dbSam(r) {
  if (r.geldig) return "<b>" + (r.b.d - r.a.d + 1) + " dagen</b> · " + dbWoorden(r.a.d, r.b.d);
  if (r.omgekeerd || r.vf || r.tf) return "Nog geen geldige periode.";
  if (r.a.ok) return "Vul ook de einddatum in.";
  if (r.b.ok) return "Vul ook de begindatum in.";
  return "Nog geen periode gekozen.";
}

// ---- Opmaak ----
const pad = {
  kal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  pijl: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  wissel: '<path d="M7 4v16M4 7l3-3 3 3M17 20V4M14 17l3 3 3-3"/>',
  vink: '<path d="M5 12.5l4.5 4.5L19 7.5" pathLength="1"/>',
};
const ic = (n, cls = "") => `<svg class="${N}ic ${cls}" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${pad[n]}</svg>`;

const veld = (g, rol, label, waarde, fout, o) => {
  const id = `${g}-${rol}`;
  const boven = o.tegel ? `<span class="${X}groot" aria-hidden="true" data-db-groot>${o.tegel}</span>` : "";
  return `<div class="${N}veld">${boven}<label class="label" for="${id}">${label}</label><div class="${N}invoer"><input class="input" id="${id}" type="text" inputmode="numeric" autocomplete="off" maxlength="10" placeholder="dd-mm-jjjj" value="${waarde}" data-db-${rol}${o.aangeraakt ? ' data-aangeraakt="1"' : ""}${fout ? ' aria-invalid="true"' : ""} aria-describedby="${id}-f">${o.tegel ? "" : ic("kal")}</div><p class="error" id="${id}-f" data-db-fout${fout ? "" : " hidden"}>${fout || ""}</p></div>`;
};

// Het standaardcomponent: fieldset met legenda, voorinstellingen als chips erboven, twee datumvelden, samenvatting.
const db = (o = {}) => {
  const { voor = "", legenda = "Periode", vanLabel = "Vanaf", totLabel = "Tot en met", chips = true, uit = false, cls = "", extra = "", tussen = "", attr = "", sam = true, tegels = false } = o;
  let { van = "", tot = "" } = o;
  if (voor) [van, tot] = dbVoor(voor).map(dbFmt);
  const g = uid(o.p || N);
  const r = dbToets(van, tot, !!o.aangeraakt, !!o.aangeraakt);
  const knoppen = VOOR.map(([c, l]) => `<button type="button" class="${N}chip" data-db-voor="${c}" aria-pressed="${c === voor}">${l}</button>`).join("");
  const chipsHtml = chips ? `<div class="${N}chips" role="group" aria-label="Voorinstellingen">${o.pil ? `<span class="${X}pil" aria-hidden="true" data-db-pil></span>` : ""}${knoppen}</div>` : "";
  const tg = (d) => (tegels ? (d.ok ? dbKort(d.d, d.d).split(" – ")[0] : "—") : "");
  return `<div class="${N}db${r.geldig ? " " + N + "ok" : ""}${r.omgekeerd ? " " + N + "omgekeerd" : ""} ${cls}" data-nw-db ${attr}><fieldset${uit ? " disabled" : ""}><legend>${legenda}</legend>${chipsHtml}<div class="${N}velden">${veld(g, "van", vanLabel, van, r.vf, { aangeraakt: o.aangeraakt, tegel: tg(r.a) })}${tussen}${veld(g, "tot", totLabel, tot, r.tf, { aangeraakt: o.aangeraakt, tegel: tg(r.b) })}</div>${sam ? `<p class="${N}sam" aria-live="polite" data-db-sam>${dbSam(r)}</p>` : ""}${extra}</fieldset></div>`;
};

export const css = `
.${N}db { container-type: inline-size; width: 100%; min-width: 0; max-width: 100%; }
.${N}db fieldset { min-width: 0; margin: 0; padding: 0; border: 0; }
.${N}db legend { padding: 0; margin: 0 0 8px; font-size: .85rem; font-weight: 700; color: var(--on-surface); }
.${N}chips { position: relative; display: flex; flex-wrap: wrap; gap: 6px; margin: 0 0 10px; }
.${N}chip { min-height: 44px; padding: 0 12px; border: 1px solid var(--outline-variant); border-radius: 999px; background: var(--surface-lowest); color: var(--on-surface); font: inherit; font-size: .82rem; font-weight: 600; cursor: pointer; white-space: nowrap; transition: background-color .25s cubic-bezier(.2,.8,.2,1), border-color .25s, color .25s; }
.${N}chip:hover:not(:disabled) { background: var(--surface-low); }
.${N}chip[aria-pressed="true"] { background: var(--info-vlak); border-color: var(--info-rand); color: var(--primary); }
.${N}chip:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${N}chip:disabled { cursor: not-allowed; color: var(--on-disabled); background: var(--disabled); border-color: transparent; }
.${N}velden { display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px 12px; align-items: start; }
@container (min-width: 380px) { .${N}velden { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } }
.${N}veld { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.${N}invoer { position: relative; min-width: 0; }
.${N}invoer .input { padding-right: 38px; font-variant-numeric: tabular-nums; }
.${N}invoer .${N}ic { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); color: var(--on-surface-variant); pointer-events: none; }
.${N}db .input[aria-invalid="true"] { border-color: var(--error); }
.${N}db .input:disabled { cursor: not-allowed; }
.${N}db .error[hidden] { display: none; }
.${N}sam { margin: 8px 0 0; font-size: .8rem; color: var(--on-surface-variant); }
.${N}sam b { color: var(--on-surface); white-space: nowrap; }
.${N}db fieldset:disabled legend, .${N}db fieldset:disabled .label { color: var(--on-disabled); }
.states > .state:has(.${N}breed) { grid-column: 1 / -1; }
.${N}breed { max-width: 640px; }

/* ---- Varianten (gedeeld) ---- */
.${X}vol { width: 100%; min-width: 0; text-align: left; }
.${X}vol .hint { margin-top: 6px; }

/* 1. Bereikspoor */
.${X}spoor { margin-top: 10px; }
.${X}baan { position: relative; height: 10px; border-radius: 999px; background: var(--surface-container); overflow: hidden; }
.${X}vul { position: absolute; inset: 0; border-radius: 999px; background: linear-gradient(90deg, #316bf3, #0051d5); transform-origin: 0 50%; transform: translateX(calc(var(--a, 0) * 100%)) scaleX(var(--w, 0)); transition: transform .5s cubic-bezier(.2,.8,.2,1), opacity .3s; }
.${X}spoor.${X}leeg .${X}vul { opacity: 0; }
.${X}baan i { position: absolute; top: 0; bottom: 0; left: calc(var(--k) * 100%); width: 1px; background: rgba(255,255,255,.75); }
.${X}schaal { display: flex; justify-content: space-between; margin-top: 4px; font-size: .7rem; color: var(--on-surface-variant); }

/* 2. Glijdende markering */
.${X}pil { position: absolute; left: 0; top: 0; width: 100px; height: 3px; border-radius: 3px; background: var(--secondary); transform-origin: 0 50%; transform: translate(var(--px, 0), var(--py, 0)) scaleX(var(--ps, 0)); opacity: 0; transition: transform .45s cubic-bezier(.2,.8,.2,1), opacity .3s; pointer-events: none; }
.${X}pil.${X}aan { opacity: 1; }
.${X}glij .${N}chip[aria-pressed="true"] { background: var(--surface-low); }

/* 3. Verbonden velden met omwisselen */
.${X}pijl { display: flex; justify-content: center; align-items: center; height: 24px; color: var(--secondary); transition: color .3s; }
.${X}pijl .${N}ic { transform: rotate(90deg); transition: transform .4s cubic-bezier(.2,.8,.2,1); }
@container (min-width: 380px) {
  .${X}verbonden .${N}velden { grid-template-columns: minmax(0, 1fr) 28px minmax(0, 1fr); }
  .${X}pijl { height: 44px; margin-top: 22px; }
  .${X}pijl .${N}ic { transform: none; }
}
.${N}omgekeerd .${X}pijl { color: var(--error); }
.${N}omgekeerd .${X}pijl .${N}ic { animation: im-x-datumbereik-schud .45s cubic-bezier(.2,.8,.2,1) 1; }
@keyframes im-x-datumbereik-schud { 0%, 100% { translate: 0; } 30% { translate: -3px; } 65% { translate: 3px; } }
.${X}wissel { margin-top: 10px; }
.${X}wissel[hidden] { display: none; }
.${X}gewisseld .${N}invoer { animation: im-x-datumbereik-wis .45s cubic-bezier(.2,.8,.2,1) 1; }
@keyframes im-x-datumbereik-wis { from { opacity: .3; transform: translateY(6px); } to { opacity: 1; transform: none; } }

/* 4. Dagenteller */
.${X}teller { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 10px; margin-top: 12px; padding: 10px 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: linear-gradient(135deg, #f5f8ff, #eef3ff); }
.${X}getal { display: inline-block; font-size: 1.6rem; font-weight: 700; color: var(--primary); font-variant-numeric: tabular-nums; line-height: 1.1; }
.${X}teller.${X}rol .${X}getal { animation: im-x-datumbereik-rol .45s cubic-bezier(.2,.8,.2,1) 1; }
@keyframes im-x-datumbereik-rol { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
.${X}eenheid { font-weight: 600; color: var(--on-surface); }
.${X}woorden { flex: 1 1 100%; margin: 0; font-size: .82rem; color: var(--on-surface-variant); }

/* 5 en 6. Telefoonkader */
.${X}tel { position: relative; width: 100%; max-width: 340px; min-height: 460px; margin: 0 auto; border: 1px solid var(--outline-variant); border-radius: 24px; background: var(--surface); overflow: hidden; text-align: left; }
.${X}tel-kop { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; padding: 14px 14px 10px; border-bottom: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.${X}tel-kop h4 { margin: 0; font-size: 1rem; }
.${X}chipknop { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; max-width: 100%; padding: 0 12px; border: 1px solid var(--info-rand); border-radius: 999px; background: var(--info-vlak); color: var(--primary); font: inherit; font-size: .8rem; font-weight: 600; cursor: pointer; }
.${X}chipknop:focus-visible, .${X}tel .btn:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${X}rijen { margin: 0; padding: 6px 14px; list-style: none; }
.${X}rijen li { display: flex; justify-content: space-between; gap: 10px; padding: 10px 0; border-bottom: 1px solid var(--outline-variant); font-size: .82rem; }
.${X}rijen span:last-child { white-space: nowrap; font-variant-numeric: tabular-nums; }
.${X}tel-lade { display: flex; flex-direction: column; min-height: 600px; }
.${X}romp { position: relative; flex: 1 1 auto; min-height: 0; overflow: hidden; }
.${X}lade { position: absolute; left: 0; right: 0; bottom: 0; max-height: 100%; overflow-y: auto; padding: 8px 14px 0; border-radius: 18px 18px 0 0; background: var(--surface-lowest); border-top: 1px solid var(--outline-variant); transform: translateY(100%); transition: transform .4s cubic-bezier(.2,.8,.2,1); }
.${X}lade[hidden] { display: none; }
.${X}open .${X}lade { transform: none; }
.${X}greep { width: 36px; height: 4px; margin: 0 auto 8px; border-radius: 2px; background: var(--outline-variant); }
.${X}lade h5 { margin: 0 0 8px; font-size: .95rem; }
.${X}acties { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; margin-top: 12px; }
.${X}lade .${X}acties { position: sticky; bottom: 0; margin: 12px -14px 0; padding: 10px 14px 14px; border-top: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.${X}acties .btn { flex: 1 1 8rem; }
.${X}tegels { padding: 14px; }
.${X}tegels .${N}velden { grid-template-columns: minmax(0, 1fr); }
@container (min-width: 300px) { .${X}tegels .${N}velden { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } }
.${X}tegels .${N}veld { padding: 10px; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface-lowest); transition: border-color .3s; }
.${X}tegels .${N}veld:focus-within { border-color: var(--secondary); }
.${X}tegels .${N}invoer .input { padding-right: 8px; font-size: .9rem; }
.${X}groot { font-size: 1.25rem; font-weight: 700; color: var(--primary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.${X}groot.${X}nieuw { animation: im-x-datumbereik-rol .4s cubic-bezier(.2,.8,.2,1) 1; }

/* 7. Vergelijkingsperiode */
.${X}vgl { display: flex; align-items: center; gap: 10px; min-height: 44px; margin-top: 8px; font-size: .85rem; cursor: pointer; }
.${X}vgl input { width: 20px; height: 20px; margin: 0; accent-color: var(--secondary); flex: none; }
.${X}vgl input:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${X}vglblok.${X}in { animation: im-x-datumbereik-rol .4s cubic-bezier(.2,.8,.2,1) 1; }
.${X}vglblok[hidden] { display: none; }
.${X}vglregel { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 8px; margin: 4px 0 0; padding: 8px 10px; border-left: 3px solid #7c3aed33; border-radius: 0 8px 8px 0; background: var(--surface-low); font-size: .8rem; color: var(--on-surface-variant); }

/* 8. Geldig-vinkje met lichtrand */
.${X}licht { position: relative; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface-lowest); transition: border-color .4s; }
.${X}licht::before { content: ""; position: absolute; inset: 0; border-radius: inherit; background: radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), rgba(49, 107, 243, .10), transparent 70%); opacity: 0; transition: opacity .3s; pointer-events: none; }
.${X}licht:hover::before, .${X}licht:focus-within::before { opacity: 1; }
.${X}licht.${N}ok { border-color: var(--succes-rand); }
.${X}vink { width: 18px; height: 18px; margin-right: 4px; vertical-align: -4px; color: var(--succes-tekst); }
.${X}vink path { stroke-dasharray: 1; stroke-dashoffset: 0; animation: im-x-datumbereik-teken .5s cubic-bezier(.2,.8,.2,1) .1s 1 both; }
@keyframes im-x-datumbereik-teken { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@media (prefers-reduced-motion: reduce) {
  .${X}vul, .${X}pil, .${X}lade { transition: none; }
  .${X}vink path { animation: none; }
}
`;

export const js = `(() => {
  const MND = ${JSON.stringify(MND)};
  const KRT = ${JSON.stringify(KRT)};
  ${dbDag}
  ${dbDelen}
  ${dbFmt}
  ${dbLees}
  ${dbFout}
  ${dbToets}
  ${dbWoorden}
  ${dbKort}
  ${dbJaarTerug}
  ${dbVoor}
  ${dbSam}
  const P = "${X}";
  const BJ = [dbDag(2026, 0, 1), dbDag(2026, 11, 31)];
  const vink = ${JSON.stringify(ic("vink", X + "vink"))};
  const zet = (inp, msg) => {
    const f = document.getElementById(inp.id + "-f");
    if (f) { f.hidden = !msg; f.textContent = msg || ""; }
    if (msg) inp.setAttribute("aria-invalid", "true"); else inp.removeAttribute("aria-invalid");
  };
  const pil = (root) => {
    const p = root.querySelector("[data-db-pil]");
    if (!p) return;
    const k = root.querySelector('[data-db-voor][aria-pressed="true"]');
    if (!k) { p.classList.remove(P + "aan"); return; }
    const x = k.offsetLeft + 12, y = k.offsetTop + k.offsetHeight - 7, w = Math.max(0, k.offsetWidth - 24);
    p.style.setProperty("--px", x + "px"); p.style.setProperty("--py", y + "px"); p.style.setProperty("--ps", String(w / 100));
    p.classList.add(P + "aan");
  };
  const herstart = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };
  const bij = (root) => {
    const v = root.querySelector("[data-db-van]"), t = root.querySelector("[data-db-tot]");
    if (!v || !t) return null;
    const r = dbToets(v.value, t.value, !!v.dataset.aangeraakt, !!t.dataset.aangeraakt);
    zet(v, r.vf); zet(t, r.tf);
    root.classList.toggle("nw-datumbereik-ok", r.geldig);
    root.classList.toggle("nw-datumbereik-omgekeerd", r.omgekeerd);
    const sam = root.querySelector("[data-db-sam]");
    if (sam) {
      const html = (r.geldig && root.hasAttribute("data-db-vink") ? vink : "") + dbSam(r);
      if (sam.innerHTML !== html) sam.innerHTML = html;
    }
    const sp = root.querySelector("[data-db-spoor]");
    if (sp) {
      const tx = root.querySelector("[data-db-spoortekst]");
      if (r.geldig) {
        const n = BJ[1] - BJ[0] + 1, a = Math.max(r.a.d, BJ[0]), b = Math.min(r.b.d, BJ[1]);
        const binnen = b >= a ? b - a + 1 : 0;
        sp.style.setProperty("--a", String((a - BJ[0]) / n)); sp.style.setProperty("--w", String(binnen / n));
        sp.classList.toggle(P + "leeg", binnen === 0);
        tx.textContent = binnen === 0 ? "Deze periode valt buiten boekjaar 2026." : binnen + " van de " + n + " dagen van boekjaar 2026" + (binnen < r.b.d - r.a.d + 1 ? "; een deel valt buiten het boekjaar." : ".");
      } else { sp.classList.add(P + "leeg"); tx.textContent = "Nog geen geldige periode in boekjaar 2026."; }
    }
    const w = root.querySelector("[data-db-wissel]");
    if (w) w.hidden = !r.omgekeerd;
    const tel = root.querySelector("[data-db-teller]");
    if (tel) {
      const g = tel.querySelector("[data-db-dagen]"), wo = tel.querySelector("[data-db-woorden]");
      const nieuw = r.geldig ? String(r.b.d - r.a.d + 1) : "\\u2014";
      if (g.textContent !== nieuw) { g.textContent = nieuw; herstart(tel, P + "rol"); }
      wo.textContent = r.geldig ? dbWoorden(r.a.d, r.b.d) : r.omgekeerd ? "De einddatum ligt vóór de begindatum." : "Kies een voorinstelling of vul twee datums in.";
    }
    root.querySelectorAll("[data-db-groot]").forEach((el, i) => {
      const d = i === 0 ? r.a : r.b;
      const nieuw = d.ok ? dbKort(d.d, d.d).split(" \\u2013 ")[0] : "\\u2014";
      if (el.textContent !== nieuw) { el.textContent = nieuw; herstart(el, P + "nieuw"); }
    });
    const vgl = root.querySelector("[data-db-vgl]");
    if (vgl) {
      const blok = root.querySelector("[data-db-vglblok]"), tx = root.querySelector("[data-db-vgltekst]");
      if (blok.hidden === vgl.checked) { blok.hidden = !vgl.checked; if (vgl.checked) herstart(blok, P + "in"); }
      tx.textContent = r.geldig ? dbWoorden(dbJaarTerug(r.a.d), dbJaarTerug(r.b.d)) + " (" + (dbJaarTerug(r.b.d) - dbJaarTerug(r.a.d) + 1) + " dagen)" : "volgt zodra de periode geldig is";
    }
    const toep = root.closest("[data-db-tel]");
    if (toep) { const k = toep.querySelector("[data-db-toepassen]"); if (k) k.disabled = !r.geldig; }
    pil(root);
    return r;
  };
  // Letterlijk maskeerDatumInvoer uit packages/ui/src/datum-invoer.ts: alle niet-cijfers weg, hoogstens 8 cijfers.
  const masker = (invoer) => {
    const cijfers = invoer.replace(/\\D/g, "").slice(0, 8);
    if (cijfers.length <= 2) return cijfers;
    if (cijfers.length <= 4) return cijfers.slice(0, 2) + "-" + cijfers.slice(2);
    return cijfers.slice(0, 2) + "-" + cijfers.slice(2, 4) + "-" + cijfers.slice(4);
  };
  const isVeld = (el) => el instanceof HTMLInputElement && (el.hasAttribute("data-db-van") || el.hasAttribute("data-db-tot"));
  document.addEventListener("input", (e) => {
    const el = e.target;
    if (!isVeld(el)) return;
    const m = masker(el.value);
    if (m !== el.value) el.value = m;
    const root = el.closest("[data-nw-db]");
    root.querySelectorAll("[data-db-voor]").forEach((k) => k.setAttribute("aria-pressed", "false"));
    bij(root);
  });
  document.addEventListener("change", (e) => {
    const el = e.target;
    if (el instanceof HTMLInputElement && el.hasAttribute("data-db-vgl")) { bij(el.closest("[data-nw-db]")); return; }
    if (!isVeld(el)) return;
    el.dataset.aangeraakt = "1";
    const l = dbLees(el.value);
    if (l.ok) el.value = dbFmt(l.d);
    bij(el.closest("[data-nw-db]"));
  });
  const lade = (tel, open) => {
    const l = tel.querySelector("[data-db-lade]"), knop = tel.querySelector("[data-db-ladeknop]");
    knop.setAttribute("aria-expanded", String(open));
    if (open) {
      l.hidden = false; void l.offsetWidth; tel.classList.add(P + "open");
      const k = l.querySelector('[data-db-voor][aria-pressed="true"]') || l.querySelector("input");
      if (k) k.focus({ preventScroll: true });
    } else {
      tel.classList.remove(P + "open");
      setTimeout(() => { if (!tel.classList.contains(P + "open")) { l.hidden = true; } }, 420);
      knop.focus({ preventScroll: true });
    }
  };
  document.addEventListener("click", (e) => {
    const el = e.target instanceof Element ? e.target : null;
    if (!el) return;
    const k = el.closest("[data-db-voor]");
    if (k) {
      const root = k.closest("[data-nw-db]");
      const [a, b] = dbVoor(k.getAttribute("data-db-voor"));
      const v = root.querySelector("[data-db-van]"), t = root.querySelector("[data-db-tot]");
      v.value = dbFmt(a); t.value = dbFmt(b);
      root.querySelectorAll("[data-db-voor]").forEach((x) => x.setAttribute("aria-pressed", String(x === k)));
      bij(root);
      return;
    }
    const w = el.closest("[data-db-wissel]");
    if (w) {
      const root = w.closest("[data-nw-db]");
      const v = root.querySelector("[data-db-van]"), t = root.querySelector("[data-db-tot]");
      [v.value, t.value] = [t.value, v.value];
      herstart(root, P + "gewisseld");
      bij(root);
      v.focus({ preventScroll: true });
      return;
    }
    const tel = el.closest("[data-db-tel]");
    if (!tel) return;
    if (el.closest("[data-db-ladeknop]")) { lade(tel, tel.querySelector("[data-db-lade]").hidden); return; }
    if (el.closest("[data-db-annuleer]")) { lade(tel, false); return; }
    if (el.closest("[data-db-toepassen]")) {
      const r = bij(tel.querySelector("[data-nw-db]"));
      if (r && r.geldig) { tel.querySelector("[data-db-ladetekst]").textContent = dbKort(r.a.d, r.b.d); lade(tel, false); }
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !(e.target instanceof Element)) return;
    const tel = e.target.closest("[data-db-tel]");
    if (tel && tel.classList.contains(P + "open")) { e.preventDefault(); lade(tel, false); }
  });
  document.addEventListener("im-herspeel", (e) => {
    const fig = e.target instanceof Element ? e.target : null;
    if (!fig) return;
    fig.querySelectorAll("[data-nw-db]").forEach((root) => {
      root.classList.remove("nw-datumbereik-ok");
      const sp = root.querySelector("[data-db-spoor]");
      if (sp) sp.style.setProperty("--w", "0");
      requestAnimationFrame(() => requestAnimationFrame(() => bij(root)));
    });
  }, true);
  let wacht = 0;
  window.addEventListener("resize", () => {
    if (wacht) return;
    wacht = requestAnimationFrame(() => { wacht = 0; document.querySelectorAll("[data-db-pil]").forEach((p) => pil(p.closest("[data-nw-db]"))); });
  });
  const start = () => document.querySelectorAll("[data-nw-db]").forEach(bij);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();`;

// ---- Toestanden ----
export const sectie = {
  titel: "Datumbereik",
  doel: "Twee vrije datums voor een periode, *vanaf* en *tot en met*, met één gedeelde controle dat de einddatum niet vóór de begindatum ligt, en optioneel voorinstellingen zoals *Dit kwartaal* en *Vorig boekjaar*. Gebruik het voor filters en rapporten over een willekeurige periode; voor een vaste periode van de administratie (boekjaar, maand, btw-tijdvak) is er de *periodekiezer*, voor één datum het *datumveld*. Nog geen component in packages/ui; nu per scherm los gebouwd: twee datumvelden van en tot in 39 bestanden volgens de inventaris (heuristiek; een ruimere telling in deze sessie, twee datumvelden en de woorden van en tot in één bestand, geeft 57 als bovengrens), bijvoorbeeld apps/web/src/paginas/kantoor/Acc60Termijnkalender.tsx (twee `Invoerveld type=\"date\"`, de knop staat uit als een van beide leeg is, geen vergelijking gezien), apps/web/src/paginas/BankMutatiesPagina.tsx (vergelijkt wel: *De einddatum ligt vóór de begindatum.* bij het tweede veld) en apps/web/src/paginas/AuditlogPagina.tsx. Voorinstellingen bestaan los in apps/web/src/rapportbouwer/rapport.ts (`periodeGrenzen`, rekent met het kalenderjaar) en als keuzes in de resultatenrekening. Of de backend een omgekeerd bereik weigert: onbekend. Er is nog geen Stitch-ontwerp.",
  props: [
    ["van", "string (ISO, of '')", "Begindatum; het veld toont haar als dd-mm-jjjj, zoals `Datumveld`."],
    ["tot", "string (ISO, of '')", "Einddatum, *tot en met*: de dag zelf telt mee."],
    ["onWijzig", "({ van, tot }) => void", "Krijgt beide datums samen, zodat een scherm nooit een half bijgewerkt bereik ziet."],
    ["label", "string", "Legenda van de fieldset, standaard *Periode*."],
    ["vanLabel / totLabel", "string?", "Standaard *Vanaf* en *Tot en met*; bijvoorbeeld *Boekdatum vanaf* bij bankmutaties."],
    ["min / max", "string? (ISO)", "Grenzen voor beide velden, doorgegeven aan `Datumveld`."],
    ["voorinstellingen", "('dit-kwartaal' | 'vorig-kwartaal' | 'dit-boekjaar' | 'vorig-boekjaar' | …)[]?", "Chips boven de velden. Ze rekenen met de boekjaargrenzen en de datum van vandaag die de administratie levert, niet met een vast kalenderjaar."],
    ["fout", "string?", "Fout van buiten (bijvoorbeeld van de server); de eigen controle zet *De einddatum ligt vóór de begindatum.* bij het tweede veld."],
    ["uitgeschakeld", "boolean?", "Zet de hele fieldset uit: velden en chips."],
    ["Toetsenbord", "Tab, Enter, spatie", "Tab loopt langs de chips en de twee velden; een chip is een knop met `aria-pressed`."],
  ],
  staten: [
    staat("Leeg", db(), "Nog niets gekozen: chips boven, twee lege velden met dd-mm-jjjj. Op een smalle kaart staan de velden onder elkaar, vanaf 380 px containerbreedte naast elkaar."),
    staat("Geldig bereik", db({ van: "01-01-2026", tot: "30-06-2026", cls: N + "breed" }), "Twee zelf getypte datums. De samenvatting telt de dagen *tot en met* de einddatum en zegt de periode in woorden. Geen chip is gekozen, want het bereik komt niet uit een voorinstelling."),
    staat("Omgekeerd bereik met fout", db({ van: "31-03-2026", tot: "01-01-2026", aangeraakt: true }), "De einddatum ligt vóór de begindatum: de fout staat bij het tweede veld (zoals in `BankMutatiesPagina`), met `aria-invalid` en `aria-describedby`. Een scherm laadt dan niets."),
    staat("Voorinstelling Dit kwartaal", db({ voor: "dk", cls: N + "breed" }), "De chip *Dit kwartaal* is gekozen (`aria-pressed`) en vult beide velden. Wie daarna een datum wijzigt, ziet de chip loslaten. De demo neemt 25-11-2026 als vandaag; het product rekent met de boekjaargrenzen van de administratie."),
    staat("Uitgeschakeld", db({ van: "01-01-2026", tot: "31-12-2026", uit: true, extra: `<p class="hint">De periode ligt vast zolang de export loopt.</p>` }), "De hele fieldset staat uit, chips en velden samen. De samenvatting blijft leesbaar; de reden staat in tekst eronder."),
    staat("Ongeldige datum", db({ van: "31-02-2026", tot: "31-03-2026", aangeraakt: true, chips: false }), "Zonder voorinstellingen. 31-02 bestaat niet: dezelfde melding als `Datumveld`, geen stille correctie naar 3 maart."),
  ],
  verbeterpunten: [
    "Eén controle voor het hele bereik: nu vergelijkt het ene scherm van en tot (bankmutaties) en het andere niet (termijnkalender), zodat een omgekeerd bereik op het ene scherm een fout en op het andere een lege lijst geeft.",
    "Voorinstellingen die met het boekjaar van de administratie rekenen: `periodeGrenzen` in de rapportbouwer neemt het kalenderjaar, wat bij een gebroken boekjaar een verkeerde periode geeft.",
    "De vaste notatie dd-mm-jjjj van `Datumveld` voor beide velden in plaats van native `type=\"date\"`, zodat elke browser dezelfde invoer, dezelfde foutteksten en dezelfde toegankelijke namen geeft.",
  ],
};

// ---- Varianten ----
const v = (h) => `<div class="${X}vol">${h}</div>`;
const tick = [0.25, 0.5, 0.75].map((k) => `<i style="--k:${k}"></i>`).join("");

const spoor = () => db({ voor: "dk", p: X, extra: `<div class="${X}spoor" data-db-spoor aria-hidden="true"><div class="${X}baan"><span class="${X}vul"></span>${tick}</div><div class="${X}schaal"><span>jan</span><span>apr</span><span>jul</span><span>okt</span><span>dec</span></div></div><p class="hint" data-db-spoortekst>92 van de 365 dagen van boekjaar 2026.</p>` });
const glij = () => db({ voor: "vk", p: X, pil: true, cls: X + "glij" });
const verbonden = () => db({ van: "31-12-2026", tot: "01-10-2026", aangeraakt: true, p: X, cls: X + "verbonden", tussen: `<span class="${X}pijl" aria-hidden="true">${ic("pijl")}</span>`, extra: `<button type="button" class="btn btn-secondary ${X}wissel" data-db-wissel>${ic("wissel")}Datums omwisselen</button>` });
const tellerV = () => db({ voor: "db", p: X, sam: false, extra: `<div class="${X}teller" data-db-teller aria-live="polite"><span class="${X}getal" data-db-dagen>365</span><span class="${X}eenheid">dagen</span><p class="${X}woorden" data-db-woorden>1 januari t/m 31 december 2026</p></div>` });

const lade = () => {
  const g = uid(X);
  const [a, b] = dbVoor("dk");
  return `<div class="${X}tel ${X}open ${X}tel-lade" data-db-tel><div class="${X}tel-kop"><h4>Bankmutaties</h4><button type="button" class="${X}chipknop" data-db-ladeknop aria-expanded="true" aria-controls="${g}-l" aria-haspopup="dialog">${ic("kal")}<span class="sr-only">Periode: </span><span data-db-ladetekst>${dbKort(a, b)}</span></button></div><div class="${X}romp"><ul class="${X}rijen" aria-label="Voorbeeldmutaties"><li><span>Huur kantoor</span><span>&minus;&nbsp;€&nbsp;1.250,00</span></li><li><span>Factuur 2026-118</span><span>€&nbsp;2.420,00</span></li><li><span>Telefoonabonnement</span><span>&minus;&nbsp;€&nbsp;45,99</span></li><li><span>Factuur 2026-121</span><span>€&nbsp;968,00</span></li></ul><div class="${X}lade" id="${g}-l" role="dialog" aria-labelledby="${g}-t" data-db-lade><div class="${X}greep" aria-hidden="true"></div><h5 id="${g}-t">Periode kiezen</h5>${db({ voor: "dk", p: X, legenda: "Boekdatum", vanLabel: "Vanaf", totLabel: "Tot en met" })}<div class="${X}acties"><button type="button" class="btn btn-secondary" data-db-annuleer>Annuleren</button><button type="button" class="btn btn-primary" data-db-toepassen>Toepassen</button></div></div></div></div>`;
};

const tegels = () => `<div class="${X}tel" data-db-tel><div class="${X}tel-kop"><h4>Auditlog</h4><span class="badge badge-info">Filter</span></div><div class="${X}tegels">${db({ voor: "vk", p: X, tegels: true, legenda: "Periode van de wijzigingen" })}</div></div>`;

const vergelijk = () => db({ voor: "dk", p: X, extra: `<label class="${X}vgl"><input type="checkbox" checked data-db-vgl>Vergelijken met dezelfde periode een jaar eerder</label><div class="${X}vglblok" data-db-vglblok><div><p class="${X}vglregel"><span class="badge badge-neutraal">Vergelijking</span><span data-db-vgltekst>1 oktober t/m 31 december 2025 (92 dagen)</span></p></div></div>` });

const licht = () => db({ voor: "db", p: X, cls: X + "licht", attr: "data-im-spot data-db-vink" });

export const varianten = [
  variant("Bereikspoor in het boekjaar", v(spoor()), "Onder de velden een dun spoor van het boekjaar met kwartaalstreepjes; de blauwe vulling schuift en rekt naar de gekozen periode (`transform`, 500 ms). De zin eronder zegt hetzelfde in tekst, inclusief een deel dat buiten het boekjaar valt. Probeer een chip of typ een datum."),
  variant("Glijdende markering onder de voorinstelling", v(glij()), "Een smalle lijn glijdt onder de gekozen chip naar de volgende keuze, ook als de chips over twee regels lopen. Wie zelf een datum typt, ziet de lijn vervagen: het bereik komt dan niet meer uit een voorinstelling."),
  variant("Verbonden velden met omwisselen", v(verbonden()), "Een pijl verbindt *vanaf* en *tot en met*; op een smalle kaart wijst hij omlaag. Bij een omgekeerd bereik kleurt de pijl rood, schudt één keer en verschijnt *Datums omwisselen*: één tik en het bereik klopt. De fout staat ook in tekst bij het tweede veld."),
  variant("Dagenteller met periode in woorden", v(tellerV()), "In plaats van de samenvatting een rustig vlak met het aantal dagen groot en de periode in woorden. Bij elke wijziging rolt het getal zacht omhoog; bij een fout staat er een streep en de reden in tekst."),
  variant("Telefoon: onderlade met voorinstellingen", v(lade()), "Op de telefoon staat de periode als chip in de kop. De lade schuift van onder op met chips en de twee velden onder elkaar; *Toepassen* staat uit zolang het bereik niet klopt, zet de periode in de kop en geeft de focus terug. Escape of *Annuleren* sluit zonder wijziging. De lade ligt onder de kop, zodat titel en chip zichtbaar blijven; de actiebalk blijft onderin staan. Geen dimscherm: de lade is niet modaal, dus Tab mag eruit lopen. In rust staat de lade open."),
  variant("Telefoon: datumtegels", v(tegels()), "Twee tegels met de datum groot (1 jul, 30 sep) en het veld eronder; de tegel met focus krijgt een blauwe rand en de grote datum rolt bij een wijziging. Op een smal toestel staan de tegels onder elkaar, vanaf 300 px containerbreedte (een breder toestel of tablet) naast elkaar."),
  variant("Vergelijkingsperiode een jaar eerder", v(vergelijk()), "Voorstel: met één vinkje rekent het component de vergelijkingsperiode een jaar eerder uit, met dezelfde dagen (29 februari wordt 28 februari). Het blok verschijnt zacht bij aanvinken en verdwijnt bij uitvinken. De rapportbouwer kent al een vergelijking met *vorig jaar*."),
  variant("Geldig-vinkje met lichtrand", v(licht()), "Zodra het bereik klopt, tekent een vinkje zich in de samenvatting en krijgt de rand een zachte groene tint. Een lichtvlek volgt de aanwijzer alleen bij aanwijzen of focus; in rust is het vlak effen. Maak de einddatum vroeger en het vinkje verdwijnt. Typen werkt als in `Datumveld` (`maskeerDatumInvoer`): alle niet-cijfers vallen weg en hoogstens acht cijfers worden dd-mm-jjjj. Het lezen volgt `leesDatum` (ook 23/11/2026 en 2026-11-23), maar net als in `Datumveld` maakt het masker van getypte of geplakte tekst eerst cijfers; die andere vormen komen dus alleen binnen als beginwaarde."),
];
