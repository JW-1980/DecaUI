// Kandidaat-component Tagveld (meerdere waarden typen als chips). Ontwerp, geen implementatie in packages/ui (CLAUDE.md §2.1).
// Gelezen uit apps/web/src/paginas/dossier/OntvangerChips.tsx (+ voorcontrole.ts): Enter, komma of puntkomma maakt een chip,
// plakken splitst, een dubbele waarde wordt samengevoegd, een ongeldige waarde blijft in het veld staan met een melding.
import { variant, staat } from "../runtime.mjs";

const N = "nw-tagveld-";
const X = "im-x-tagveld-";

const kruis = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18"/></svg>`;
const spark = `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 2l1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9z"/></svg>`;

const HULP_MAIL = (max) => `Druk op Enter, een komma of een puntkomma om een adres toe te voegen. U kunt ook een lijst plakken. Hoogstens ${max} adressen.`;

// Eén chip, zoals het script hem ook bouwt.
const chip = (w, o = {}) => {
  const { uit = false, mono = false, i = null, verborgen = false } = o;
  const at = w.indexOf("@");
  const tekst = mono && at > 0 ? `<b>${w.slice(0, at)}</b><wbr><span class="${X}dom">${w.slice(at)}</span>` : at > 0 ? `${w.slice(0, at)}<wbr>${w.slice(at)}` : w;
  const m = mono ? `<span class="${X}mono" data-k="${w.charCodeAt(0) % 4}" aria-hidden="true">${w.charAt(0).toUpperCase()}</span>` : "";
  return `<li class="${N}chip" data-nw-tv-chip data-waarde="${w}"${verborgen ? " hidden" : ""}${i !== null ? ` style="--i:${i}"` : ""}>${m}<span class="${N}t">${tekst}</span>${uit ? "" : `<button type="button" class="${N}x" data-nw-tv-x aria-label="${w} verwijderen">${kruis}</button>`}</li>`;
};

// Het hele veld. k = unieke sleutel, p = voorvoegsel van de id's.
const veld = (o) => {
  const { k, p = N, label, chips = [], max = 5, soort = "email", hulp, fout = "", invoer = "", uit = false, attrs = "", naBox = "", naHulp = "", inBox = "", mono = false, verborgenVanaf = 99, stijl = false, eenheid = soort === "tekst" ? "kenmerken" : "adressen", lijstLabel } = o;
  const id = p + k;
  const ph = soort === "tekst" ? "bijvoorbeeld: groothandel" : "naam@bedrijf.example";
  const ph2 = "";
  const h = hulp ?? (soort === "tekst" ? `Typ een kenmerk en druk op Enter of een komma. Hoogstens ${max} kenmerken.` : HULP_MAIL(max));
  const lijst = lijstLabel ?? (soort === "tekst" ? "Toegevoegde kenmerken" : "Toegevoegde e-mailadressen");
  return `<div class="${N}veld${stijl ? " " + stijl : ""}${fout ? " is-fout" : ""}" data-nw-tv data-max="${max}" data-soort="${soort}" data-eenheid="${eenheid}"${attrs ? " " + attrs : ""}>` +
    `<label class="${N}lbl" for="${id}-inp">${label}</label>` +
    `<div class="${N}box" data-nw-tv-box><ul class="${N}lijst" id="${id}-lijst" role="list" aria-label="${lijst}" data-nw-tv-lijst${chips.length ? "" : " hidden"}>${chips.map((w, i) => chip(w, { uit, mono, i, verborgen: i >= verborgenVanaf })).join("")}</ul>${inBox}` +
    `<input id="${id}-inp" class="${N}inp" type="${soort === "tekst" ? "text" : "email"}"${soort === "tekst" ? "" : ` inputmode="email"`} autocomplete="off" spellcheck="false" data-ph="${ph}" data-ph2="${ph2}" placeholder="${chips.length ? ph2 : ph}" value="${invoer}"${uit ? " disabled" : ""}${fout ? ` aria-invalid="true"` : ""} aria-describedby="${id}-hulp ${id}-fout" data-nw-tv-inp></div>` +
    `${naBox}<p class="${N}hulp" id="${id}-hulp">${h}</p>${naHulp}` +
    `<p class="${N}fout" id="${id}-fout" role="alert" data-nw-tv-fout${fout ? "" : " hidden"}><span>${fout}</span></p>` +
    `<p class="${N}sr" role="status" aria-live="polite" data-nw-tv-live></p></div>`;
};

const ADR3 = ["inkoop@bakkerjansen.example", "administratie@bakkerjansen.example", "marloes@dijkadvies.example"];

export const css = String.raw`
.${N}veld { container: nwtv / inline-size; position: relative; width: 100%; min-width: 0; max-width: 100%; text-align: left; }
.${N}lbl { display: block; margin: 0 0 4px; font-size: .85rem; font-weight: 600; color: var(--on-surface); }
.${N}box { display: flex; flex-wrap: wrap; align-items: center; gap: 0 8px; min-width: 0; max-width: 100%; min-height: 44px; padding: 0 8px; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-low); cursor: text; transition: border-color .18s; }
.${N}box:focus-within { outline: 2px solid var(--secondary); outline-offset: 1px; }
.${N}veld.is-fout .${N}box { border-color: var(--error); }
.${N}lijst { display: contents; margin: 0; padding: 0; list-style: none; }
.${N}lijst[hidden], .${N}chip[hidden], .${N}fout[hidden], [data-nw-tv] [hidden] { display: none; }
.${N}chip { position: relative; display: inline-flex; align-items: center; gap: 4px; min-width: 0; max-width: 100%; min-height: 36px; margin: 4px 0; padding: 0 4px 0 12px; border: 1px solid var(--outline-variant); border-radius: 999px; background: var(--surface-lowest); color: var(--on-surface); font-size: .9rem; line-height: 1.25; cursor: default; }
.${N}t { min-width: 0; overflow-wrap: anywhere; }
.${N}x { position: relative; flex: none; display: inline-grid; place-items: center; width: 28px; height: 28px; padding: 0; border: 0; border-radius: 50%; background: transparent; color: var(--on-surface-variant); cursor: pointer; transition: background-color .18s, color .18s; }
.${N}x::after { content: ""; position: absolute; inset: -8px; }
.${N}x:hover { background: var(--surface-high); color: var(--primary); }
.${N}x:focus-visible { outline: 3px solid var(--secondary); outline-offset: 1px; }
.${N}chip.is-gemarkeerd { border-color: var(--secondary); background: var(--surface-container); box-shadow: 0 0 0 2px var(--secondary); }
.${N}inp { flex: 1 1 11rem; min-width: min(11rem, 100%); min-height: 44px; padding: 0; border: 0; background: transparent; color: var(--on-surface); font: inherit; font-size: 1rem; outline: none; }
.${N}inp::placeholder { color: var(--on-surface-variant); opacity: 1; }
.${N}inp:disabled { cursor: not-allowed; }
@container nwtv (max-width: 22rem) { .${N}inp { flex-basis: 100%; } }
.${N}hulp { margin: 4px 0 0; font-size: .8rem; color: var(--on-surface-variant); }
.${N}fout { display: flex; align-items: flex-start; gap: 6px; margin: 4px 0 0; font-size: .82rem; font-weight: 600; color: var(--kritiek-tekst); }
.${N}fout::before { content: "!"; content: "!" / ""; flex: none; display: inline-grid; place-items: center; width: 16px; height: 16px; margin-top: 1px; border-radius: 50%; background: var(--kritiek-tekst); color: #fff; font-size: .7rem; font-weight: 700; }
.${N}fout span { min-width: 0; overflow-wrap: anywhere; }
.${N}sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0; }
.${N}veld:has(.${N}inp:disabled) .${N}box { background: var(--disabled); border-color: var(--outline-variant); cursor: not-allowed; }
.${N}veld:has(.${N}inp:disabled) .${N}chip { padding-right: 12px; background: var(--surface-low); color: var(--on-disabled); }
.${N}veld:has(.${N}inp:disabled) .${N}lbl, .${N}veld:has(.${N}inp:disabled) .${N}hulp { color: var(--on-disabled); }
.${N}tel { max-width: 288px; padding: 8px; border: 1px dashed var(--outline-variant); border-radius: 8px; }
.${N}dem { margin: 8px 0 0; }
.${N}dem button { min-height: 44px; padding: 0 14px; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-size: .88rem; font-weight: 600; cursor: pointer; }
.${N}dem button:hover { background: var(--surface-low); }
.${N}dem button:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${N}states-breed { grid-column: auto; }
@media (prefers-reduced-motion: reduce) { .${N}box, .${N}x { transition: none; } }

/* ---- Varianten ---- */
.${X}vol { width: 100%; min-width: 0; }
.${X}vol > .${N}veld { width: 100%; }
/* gedeelde knoppen */
.${X}kn { position: relative; min-height: 36px; padding: 0 12px; border: 1px solid var(--outline); border-radius: 999px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-size: .84rem; font-weight: 600; cursor: pointer; transition: background-color .18s; }
.${X}kn::after { content: ""; position: absolute; inset: -4px -2px; }
.${X}kn:hover { background: var(--surface-low); }
.${X}kn:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
/* 1 chips glijden binnen en krimpen weg */
.im-actief .${X}glij .${N}chip { animation: ${X}in .42s cubic-bezier(.2,.8,.2,1) backwards; animation-delay: calc(var(--i, 0) * 70ms); }
.${X}glij .${N}chip.is-weg, .im-actief .${X}glij .${N}chip.is-weg { animation: ${X}uit .22s cubic-bezier(.4,0,1,1) forwards; animation-delay: 0s; pointer-events: none; }
.${X}glij .${N}chip { border-color: #b4c8f6; background: linear-gradient(135deg, #fbfcff, #f1f5ff); }
@keyframes ${X}in { from { opacity: 0; transform: translateY(8px) scale(.82); } }
@keyframes ${X}uit { to { opacity: 0; transform: scale(.7); } }
/* 2 voorstel van de assistent */
.${X}vs { margin: 8px 0 0; padding: 10px; border: 1px dashed #8aa8ee; border-radius: 10px; background: #f4f7ff; position: relative; overflow: hidden; isolation: isolate; }
.${X}vs::before { content: ""; position: absolute; inset: 0; z-index: -1; background: linear-gradient(100deg, transparent 35%, rgba(124,58,237,.1) 50%, transparent 65%); transform: translateX(-100%); animation: ${X}zweef 3.6s ease-in-out 2; }
@keyframes ${X}zweef { 60%, 100% { transform: translateX(100%); } }
.${X}vk { display: flex; align-items: center; gap: 6px; margin: 0 0 8px; font-size: .8rem; font-weight: 600; color: #4b2fb8; }
.${X}vk svg { flex: none; }
.${X}vl { display: flex; flex-direction: column; gap: 8px; margin: 0; padding: 0; list-style: none; }
.${X}vr { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 8px; }
.${X}vt { flex: 1 1 11rem; min-width: 0; font-size: .88rem; font-weight: 500; overflow-wrap: anywhere; }
.${X}vst { margin: 8px 0 0; font-size: .8rem; color: var(--on-surface-variant); min-height: 1.2em; }
/* 3 capaciteit met segmenten */
.${X}cap { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 12px; margin: 8px 0 0; }
.${X}segs { display: flex; flex: 1 1 120px; gap: 4px; min-width: 0; }
.${X}seg { position: relative; flex: 1 1 0; height: 6px; min-width: 0; overflow: hidden; border-radius: 3px; background: var(--surface-high); }
.${X}seg::after { content: ""; position: absolute; inset: 0; border-radius: 3px; background: var(--secondary); transform: scaleX(0); transform-origin: left; transition: transform .35s cubic-bezier(.2,.8,.2,1); }
.${X}seg.is-aan::after { transform: none; }
.${X}aant { flex: none; margin: 0; font-size: .82rem; color: var(--on-surface-variant); font-variant-numeric: tabular-nums; }
.${X}aant strong { color: var(--primary); }
.${X}maxt { color: var(--aandacht-tekst); font-weight: 600; }
.${X}cap:not(.is-max) .${X}maxt { display: none; }
/* 4 lichtrand die de aanwijzer volgt */
.${X}glans .${N}box { position: relative; isolation: isolate; border-color: #b4c8f6; background: linear-gradient(135deg, #fbfcff, #f1f5ff); }
.${X}glans .${N}box::before { content: ""; position: absolute; inset: -1px; z-index: -1; padding: 1px; border-radius: 7px; background: radial-gradient(circle 120px at var(--mx, 50%) var(--my, 50%), #316bf3, rgba(124,58,237,.55) 45%, transparent 78%); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0); opacity: 0; transition: opacity .3s; pointer-events: none; }
.${X}glans .${N}box:hover::before, .${X}glans .${N}box:focus-within::before { opacity: 1; }
.${X}glans .${N}box:focus-within { outline: 2px solid #316bf3; outline-offset: 1px; }
/* 5 ingeklapt na het verlaten */
.${X}meer { position: relative; flex: none; min-height: 36px; padding: 0 12px; border: 1px solid #b4c8f6; border-radius: 999px; background: #f4f7ff; color: var(--primary); font: inherit; font-size: .88rem; font-weight: 600; cursor: pointer; }
.${X}meer::after { content: ""; position: absolute; inset: -4px -2px; }
.${X}meer:hover { background: var(--surface-container); }
.${X}meer:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
/* 6 plakken met uitkomst */
.${X}plak { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; margin: 8px 0 0; padding: 6px 10px; border: 1px solid var(--succes-rand); border-radius: 8px; background: var(--succes-vlak); color: var(--succes-tekst); font-size: .84rem; font-weight: 600; }
.${X}plak > span { flex: 1 1 11rem; min-width: 0; overflow-wrap: anywhere; }
.${X}plak .${X}kn { color: var(--succes-tekst); border-color: var(--succes-rand); }
.im-actief .${X}plak:not([hidden]) { animation: ${X}pop .4s cubic-bezier(.2,.8,.2,1); }
@keyframes ${X}pop { from { opacity: 0; transform: translateY(-4px); } }
/* 7 monogram en domein */
.${X}mono { flex: none; display: inline-grid; place-items: center; width: 24px; height: 24px; margin-left: -6px; border-radius: 50%; font-size: .72rem; font-weight: 700; color: var(--primary); background: #dce9ff; }
.${X}mono[data-k="1"] { background: #e5eeff; }
.${X}mono[data-k="2"] { background: #e8e6fb; }
.${X}mono[data-k="3"] { background: #dbeafe; }
.${X}mono ~ .${N}t b { font-weight: 600; }
.${X}dom { color: var(--on-surface-variant); }
.${X}monoveld .${N}chip { padding-left: 12px; transition: border-color .18s, background-color .18s; }
.${X}monoveld .${N}chip:hover { border-color: #6f93ec; background: var(--surface-low); }
.${X}monoveld .${N}chip:focus-within { border-color: #6f93ec; }
/* 8 eerst markeren, dan verwijderen, met ongedaan maken */
.${X}herstel { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; margin: 8px 0 0; padding: 6px 10px; border: 1px solid var(--aandacht-rand); border-radius: 8px; background: var(--aandacht-vlak); color: var(--on-surface); font-size: .84rem; }
.${X}herstel > span { flex: 1 1 11rem; min-width: 0; overflow-wrap: anywhere; }
.${X}veilig .${N}chip { transition: box-shadow .2s, background-color .2s, border-color .2s; }
@media (prefers-reduced-motion: reduce) { .${X}vs::before, .${X}plak, .${X}seg::after { animation: none !important; transition: none !important; } .${X}glans .${N}box::before { transition: none; } }
`;

export const js = String.raw`(() => {
  const N = "${N}", X = "${X}";
  const EMAIL = /^[^\s@,;<>()[\]"]+@[^\s@,;<>()[\]"]+\.[^\s@,;<>()[\]"]{2,}$/;
  const KRUIS = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  const q = (r, s) => r.querySelector(s);
  const wortel = (el) => (el && el.closest ? el.closest("[data-nw-tv]") : null);
  const rustig = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const tekstSoort = (r) => r.dataset.soort === "tekst";
  const maxVan = (r) => Number(r.dataset.max || 99);
  const chips = (r) => Array.from(r.querySelectorAll("[data-nw-tv-chip]")).filter((li) => !li.classList.contains("is-weg"));
  const waarden = (r) => chips(r).map((li) => li.dataset.waarde);
  const splits = (r, s) => (tekstSoort(r) ? s.split(/[,;\n]+/) : s.split(/[,;\s]+/)).map((d) => d.trim()).filter(Boolean);
  const geldig = (r, w) => (tekstSoort(r) ? w.length <= 24 : w.length <= 254 && EMAIL.test(w));
  const live = (r, t) => { const l = q(r, "[data-nw-tv-live]"); if (l) l.textContent = t; };
  const regel = (r, n) => n + " van " + maxVan(r) + " " + (r.dataset.eenheid || "adressen") + ".";

  function zetFout(r, t) {
    const f = q(r, "[data-nw-tv-fout]"), inp = q(r, "[data-nw-tv-inp]");
    if (f) { f.hidden = !t; const s = f.querySelector("span"); if (s) s.textContent = t || ""; }
    syncFout(r);
  }
  function syncFout(r) {
    const f = q(r, "[data-nw-tv-fout]"), inp = q(r, "[data-nw-tv-inp]"), heeft = !!f && !f.hidden;
    r.classList.toggle("is-fout", heeft);
    if (inp) { if (heeft) inp.setAttribute("aria-invalid", "true"); else inp.removeAttribute("aria-invalid"); }
  }

  function maakChip(r, w) {
    const li = document.createElement("li");
    li.className = N + "chip"; li.setAttribute("data-nw-tv-chip", ""); li.dataset.waarde = w;
    const mono = r.hasAttribute("data-nw-tv-mono"), at = w.indexOf("@");
    if (mono) {
      const m = document.createElement("span");
      m.className = X + "mono"; m.setAttribute("aria-hidden", "true"); m.dataset.k = String(w.charCodeAt(0) % 4); m.textContent = w.charAt(0).toUpperCase();
      li.appendChild(m);
    }
    const t = document.createElement("span"); t.className = N + "t";
    if (mono && at > 0) {
      const b = document.createElement("b"); b.textContent = w.slice(0, at);
      const d = document.createElement("span"); d.className = X + "dom"; d.textContent = w.slice(at);
      t.appendChild(b); t.appendChild(document.createElement("wbr")); t.appendChild(d);
    } else if (at > 0) {
      t.appendChild(document.createTextNode(w.slice(0, at))); t.appendChild(document.createElement("wbr")); t.appendChild(document.createTextNode(w.slice(at)));
    } else t.textContent = w;
    li.appendChild(t);
    const inp = q(r, "[data-nw-tv-inp]");
    if (!(inp && inp.disabled)) {
      const x = document.createElement("button");
      x.type = "button"; x.className = N + "x"; x.setAttribute("data-nw-tv-x", ""); x.setAttribute("aria-label", w + " verwijderen"); x.innerHTML = KRUIS;
      li.appendChild(x);
    }
    return li;
  }

  function klap(r) {
    if (!r.hasAttribute("data-nw-tv-klap")) return;
    const alle = chips(r), open = !!r._open, extra = alle.length - 2;
    alle.forEach((li, i) => { li.hidden = !open && i >= 2; });
    const b = q(r, "[data-nw-tv-meer]");
    if (b) {
      b.hidden = extra <= 0; b.setAttribute("aria-expanded", String(open));
      b.textContent = open ? "Minder tonen" : "en " + extra + (extra === 1 ? " ander" : " anderen");
    }
  }

  function ververs(r) {
    const n = waarden(r).length, max = maxVan(r), inp = q(r, "[data-nw-tv-inp]"), lijst = q(r, "[data-nw-tv-lijst]");
    if (lijst) lijst.hidden = n === 0;
    if (inp && inp.dataset.ph !== undefined) inp.placeholder = n === 0 ? inp.dataset.ph : inp.dataset.ph2 || "";
    const a = q(r, "[data-nw-tv-aantal]");
    if (a) a.innerHTML = "<strong>" + n + "</strong> van " + max;
    r.querySelectorAll("[data-nw-tv-seg]").forEach((s, i) => s.classList.toggle("is-aan", i < n));
    const cap = q(r, "[data-nw-tv-cap]"); if (cap) cap.classList.toggle("is-max", n >= max);
    syncFout(r);
    klap(r);
  }

  function verwerk(r, invoer) {
    const inp = q(r, "[data-nw-tv-inp]"), lijst = q(r, "[data-nw-tv-lijst]");
    const res = { nieuw: 0, dubbel: 0, ongeldig: [], teVeel: 0, toegevoegd: [], voor: waarden(r) };
    if (!invoer.trim()) { inp.value = ""; return res; }
    const max = maxVan(r), huidig = waarden(r);
    for (const deel of splits(r, invoer)) {
      if (!geldig(r, deel)) { res.ongeldig.push(deel); continue; }
      const w = tekstSoort(r) ? deel : deel.toLowerCase();
      if (huidig.some((x) => x.toLowerCase() === w.toLowerCase())) { res.dubbel += 1; continue; }
      if (huidig.length >= max) { res.teVeel += 1; continue; }
      huidig.push(w); lijst.appendChild(maakChip(r, w)); res.nieuw += 1; res.toegevoegd.push(w);
    }
    inp.value = res.ongeldig.join(", ");
    let f = "";
    if (res.ongeldig.length) f = res.ongeldig[0] + (tekstSoort(r) ? " is te lang: hoogstens 24 tekens." : " is geen geldig e-mailadres.");
    else if (res.teVeel) f = tekstSoort(r) ? "U kunt hoogstens " + max + " kenmerken toevoegen." : "Een dossier heeft hoogstens " + max + " ontvangers.";
    zetFout(r, f);
    ververs(r);
    if (!f && res.nieuw) live(r, (res.nieuw === 1 ? res.toegevoegd[0] + " toegevoegd. " : res.nieuw + " toegevoegd. ") + regel(r, huidig.length));
    return res;
  }

  function plakStrook(r, res) {
    const s = q(r, "[data-nw-tv-plakstrook]"); if (!s) return;
    const delen = [res.nieuw + " toegevoegd"];
    if (res.dubbel) delen.push(res.dubbel + " dubbel samengevoegd");
    if (res.ongeldig.length) delen.push(res.ongeldig.length + " ongeldig");
    if (res.teVeel) delen.push(res.teVeel + " niet toegevoegd: maximum bereikt");
    r._vorige = res.voor;
    s.hidden = false;
    q(s, "[data-nw-tv-plaktekst]").textContent = "Geplakt: " + delen.join(", ") + ".";
    const t = q(s, "[data-nw-tv-plakterug]"); if (t) t.hidden = false;
    live(r, "Geplakt: " + delen.join(", ") + ".");
  }
  function verwerkPlak(r, invoer) {
    const res = verwerk(r, invoer);
    if (r.hasAttribute("data-nw-tv-plak") && res.nieuw + res.dubbel + res.ongeldig.length + res.teVeel >= 2) plakStrook(r, res);
    return res;
  }

  const demark = (r) => { if (r._mark) { r._mark.classList.remove("is-gemarkeerd"); r._mark = null; } };
  function markeer(r, li) {
    demark(r); li.classList.add("is-gemarkeerd"); r._mark = li;
    live(r, li.dataset.waarde + " gemarkeerd. Druk nogmaals op Backspace om te verwijderen.");
  }

  function verwijder(r, li, via) {
    const w = li.dataset.waarde, inp = q(r, "[data-nw-tv-inp]");
    const zichtbaar = chips(r).filter((l) => !l.hidden), idx = chips(r).indexOf(li), vz = zichtbaar.indexOf(li);
    const buur = zichtbaar[vz + 1] || zichtbaar[vz - 1] || null;
    demark(r);
    if (via === "klik") { const b = buur && q(buur, "[data-nw-tv-x]"); (b || inp).focus({ preventScroll: true }); }
    const klaar = () => { li.remove(); ververs(r); };
    if (r.hasAttribute("data-nw-tv-zacht") && !rustig()) { li.classList.add("is-weg"); setTimeout(klaar, 230); } else klaar();
    if (!inp.value) zetFout(r, "");
    ververs(r);
    live(r, w + " verwijderd. " + regel(r, waarden(r).length));
    if (r.hasAttribute("data-nw-tv-veilig")) {
      r._laatst = { w, idx };
      const s = q(r, "[data-nw-tv-herstelstrook]");
      if (s) { s.hidden = false; q(s, "[data-nw-tv-herstel-tekst]").textContent = w + " verwijderd."; }
    }
  }

  document.addEventListener("keydown", (e) => {
    const inp = e.target.closest && e.target.closest("[data-nw-tv-inp]"); if (!inp || inp.disabled || e.isComposing) return;
    const r = wortel(inp); if (!r) return;
    if (e.key === "Enter" || e.key === "," || e.key === ";") { e.preventDefault(); demark(r); verwerkPlak(r, inp.value); return; }
    if (e.key === "Backspace" && inp.value === "") {
      const alle = chips(r).filter((l) => !l.hidden); if (!alle.length) return;
      const laatste = alle[alle.length - 1];
      e.preventDefault();
      if (r.hasAttribute("data-nw-tv-veilig") && r._mark !== laatste) markeer(r, laatste);
      else verwijder(r, laatste, "toets");
      return;
    }
    if (r._mark && e.key !== "Shift" && e.key !== "Backspace") demark(r);
  });
  document.addEventListener("input", (e) => {
    const inp = e.target.closest && e.target.closest("[data-nw-tv-inp]"); if (!inp) return;
    const r = wortel(inp); if (!r) return;
    demark(r);
    if (r.classList.contains("is-fout")) zetFout(r, "");
  });
  document.addEventListener("paste", (e) => {
    const inp = e.target.closest && e.target.closest("[data-nw-tv-inp]"); if (!inp || inp.disabled) return;
    const r = wortel(inp); if (!r) return;
    const g = (e.clipboardData && e.clipboardData.getData("text")) || "";
    if ((tekstSoort(r) ? /[,;\n]/ : /[,;\s]/).test(g.trim())) { e.preventDefault(); verwerkPlak(r, inp.value + (tekstSoort(r) ? "," : " ") + g); }
  });
  document.addEventListener("focusin", (e) => {
    const r = wortel(e.target); if (!r || !r.hasAttribute("data-nw-tv-klap")) return;
    if (e.target.matches("[data-nw-tv-inp]") && !r._open) { r._open = true; klap(r); }
  });
  document.addEventListener("focusout", (e) => {
    const r = wortel(e.target); if (!r) return;
    if (e.target.matches("[data-nw-tv-inp]") && !e.target.disabled) { demark(r); verwerkPlak(r, e.target.value); }
    if (r.hasAttribute("data-nw-tv-klap") && !r.contains(e.relatedTarget)) { r._open = false; klap(r); }
  });

  document.addEventListener("click", (e) => {
    const t = e.target; if (!t.closest) return;
    const x = t.closest("[data-nw-tv-x]");
    if (x) { const r = wortel(x); if (r) verwijder(r, x.closest("[data-nw-tv-chip]"), "klik"); return; }
    const r = wortel(t); if (!r) return;
    const inp = q(r, "[data-nw-tv-inp]");
    if (t.closest("[data-nw-tv-meer]")) { r._open = !r._open; klap(r); return; }
    if (t.closest("[data-nw-tv-voorbeeld]")) { verwerkPlak(r, t.closest("[data-nw-tv-voorbeeld]").dataset.lijst || ""); return; }
    if (t.closest("[data-nw-tv-plakterug]")) {
      const vorige = r._vorige || (r.dataset.vorige ? r.dataset.vorige.split("|") : []);
      const lijst = q(r, "[data-nw-tv-lijst]");
      chips(r).forEach((li) => li.remove());
      vorige.forEach((w) => lijst.appendChild(maakChip(r, w)));
      inp.value = ""; zetFout(r, ""); ververs(r);
      q(r, "[data-nw-tv-plaktekst]").textContent = "Teruggezet naar de lijst van vóór het plakken.";
      t.closest("[data-nw-tv-plakterug]").hidden = true;
      live(r, "Teruggezet naar de lijst van vóór het plakken. " + regel(r, vorige.length));
      inp.focus({ preventScroll: true });
      return;
    }
    if (t.closest("[data-nw-tv-herstelknop]")) {
      const l = r._laatst; if (!l) return;
      const lijst = q(r, "[data-nw-tv-lijst]"), li = maakChip(r, l.w), alle = chips(r);
      lijst.insertBefore(li, alle[l.idx] || null);
      r._laatst = null; q(r, "[data-nw-tv-herstelstrook]").hidden = true; ververs(r);
      live(r, l.w + " teruggezet. " + regel(r, waarden(r).length));
      inp.focus({ preventScroll: true });
      return;
    }
    const ja = t.closest("[data-nw-tv-ja]"), nee = t.closest("[data-nw-tv-nee]");
    if (ja || nee) {
      const li = (ja || nee).closest("[data-waarde]"), st = q(r, "[data-nw-tv-st]"), w = li.dataset.waarde;
      if (ja) {
        const res = verwerk(r, w);
        if (res.teVeel) { if (st) st.textContent = w + " is niet toegevoegd: het maximum is bereikt. Het voorstel blijft staan."; inp.focus({ preventScroll: true }); return; }
        if (st) st.textContent = w + " staat nu in de ontvangers. Er is niets verzonden; u verzendt het dossier zelf.";
      } else if (st) st.textContent = "Voorstel " + w + " genegeerd.";
      li.remove(); inp.focus({ preventScroll: true });
      return;
    }
    if (t.closest("[data-nw-tv-box]") && !t.closest("button, input, [data-nw-tv-chip]") && !inp.disabled) inp.focus({ preventScroll: true });
  });

  document.addEventListener("im-herspeel", (e) => {
    if (!e.target.querySelectorAll) return;
    e.target.querySelectorAll("[data-nw-tv]").forEach((r) => {
      if (r._bron == null) return;
      r.innerHTML = r._bron; r._open = false; r._mark = null; r._laatst = null; r._vorige = null; ververs(r);
    });
  });
  document.querySelectorAll("[data-nw-tv]").forEach((r) => { r._bron = r.innerHTML; ververs(r); });
})();`;

const kn = (cls, tekst, attrs = "", al = "") => `<button type="button" class="${X}kn ${cls}" ${attrs}${al ? ` aria-label="${al}"` : ""}>${tekst}</button>`;
const demo = (lijst, tekst = "Voorbeeldlijst plakken") => `<p class="${N}dem"><button type="button" data-nw-tv-voorbeeld data-lijst="${lijst}">${tekst}</button></p>`;

export const sectie = {
  titel: "Tagveld (meerdere waarden als chips)",
  doel: "Een invoerveld waarin je meerdere vrije waarden achter elkaar typt, bijvoorbeeld e-mailadressen of kenmerken; elke waarde wordt een chip met een eigen verwijderknop. Nog geen component in packages/ui; nu eenmalig gebouwd als `OntvangerChips` in apps/web/src/paginas/dossier/OntvangerChips.tsx en gebruikt in 2 bestanden (DossierSamensteller.tsx en DossierDetail.tsx). De toestanden volgen dat bouwsel; het is iets anders dan een keuzelijst met chips of een zoekkeuze (daar kies je uit een lijst) en dan het label *Chip* (alleen weergave of filter).",
  props: [
    ["label", "string", "Zichtbaar label boven het veld, gekoppeld met `for`/`id`. Bestaat al in `OntvangerChips`."],
    ["waarden", "readonly string[]", "De huidige chips, in volgorde van toevoegen. Bestaat al."],
    ["onChange", "(waarden: string[]) => void", "Aangeroepen bij toevoegen, plakken en verwijderen. Bestaat al."],
    ["max", "number", "Hoogstens zoveel chips; een extra waarde wordt niet toegevoegd en meldt het maximum. Bestaat al (nu verplicht)."],
    ["hulptekst", "string?", "Uitleg onder het veld, gekoppeld met `aria-describedby`. Bestaat al."],
    ["fout", "string | null", "Foutmelding van buiten, bijvoorbeeld van de server; de eigen melding over ongeldige invoer gaat voor. Bestaat al."],
    ["disabled", "boolean", "Veld uitgeschakeld: de verwijderknoppen verdwijnen en de chips zijn alleen te lezen. Bestaat al."],
    ["controleer", "(waarde: string) => string | null", "Voorstel: controle per waarde die een melding teruggeeft; nu staat de e-mailcontrole vast in `voorcontrole.ts`."],
    ["normaliseer", "(waarde: string) => string", "Voorstel: maakt waarden gelijk voor het samenvoegen van dubbelen; nu naar kleine letters voor adressen."],
    ["scheiders", "RegExp", "Voorstel: tekens die een waarde afsluiten; nu komma, puntkomma en witruimte (Enter altijd)."],
    ["placeholder", "string", "Voorstel: voorbeeldtekst als er nog geen chips zijn (nu vast `naam@bedrijf.example`), met een korte tekst als *Nog een adres* zodra er chips staan."],
    ["Toetsenbord", "Enter, komma, puntkomma, Backspace, Tab", "Enter, komma of puntkomma maakt een chip; Backspace in een leeg veld verwijdert de laatste chip; elke verwijderknop is een eigen tabstop."],
  ],
  staten: [
    staat("Leeg", veld({ k: "leeg", label: "E-mailadressen van de klant", chips: [], max: 5 }), "Het veld toont de voorbeeldtekst. Typ een adres en druk op Enter, komma of puntkomma; of kies een andere plek: wat in het veld staat als het de focus verliest, telt ook mee."),
    staat("Drie chips", veld({ k: "drie", label: "E-mailadressen van de klant", chips: ADR3, max: 5, naHulp: demo("klant@bakkerjansen.example; INKOOP@bakkerjansen.example, fout@bakker") }), "Een chip per adres, kleine letters, met een eigen verwijderknop (*… verwijderen*). Probeer het: de voorbeeldknop plakt een lijst; een dubbel adres wordt samengevoegd en een ongeldig adres blijft in het veld staan."),
    staat("Ongeldige invoer blijft staan", veld({ k: "fout", label: "E-mailadressen van de klant", chips: ADR3.slice(0, 2), max: 5, invoer: "marloes@kantoor", fout: "marloes@kantoor is geen geldig e-mailadres." }), "Wat niet geldig is, wordt geen chip: het blijft in het veld staan met een rode rand, een melding met een uitroepteken (dus niet alleen kleur) en `aria-invalid`; de melding wordt voorgelezen."),
    staat("Maximum bereikt", veld({ k: "max", label: "E-mailadressen van de klant", chips: ["inkoop@bakkerjansen.example", "administratie@bakkerjansen.example", "marloes@dijkadvies.example", "info@bakkerjansen.example"], max: 4, fout: "Een dossier heeft hoogstens 4 ontvangers." }), "Bij het maximum wordt een extra adres niet toegevoegd en zegt de melding hoeveel er mogen. Verwijder een chip en de melding verdwijnt."),
    staat("Uitgeschakeld", veld({ k: "uit", label: "E-mailadressen van de klant", chips: ADR3.slice(0, 2), max: 5, uit: true, hulp: "Het dossier wordt opgeslagen; wijzigen kan straks weer." }), "Gedempt veld: geen verwijderknoppen en geen invoer; de chips blijven leesbaar (contrast AA) en het veld wordt overgeslagen met Tab."),
    staat("Vrije kenmerken", veld({ k: "tekst", label: "Kenmerken van de relatie", chips: ["groothandel", "vaste klant"], max: 6, soort: "tekst" }), "Voorstel voor andere vrije waarden (er bestaat nog geen kenmerkveld in het product): geen e-mailcontrole, als voorbeeldgrens hoogstens 24 tekens per kenmerk, dubbelen worden samengevoegd zonder hoofdlettergevoeligheid."),
    staat("Telefoon (320px)", `<div class="${N}tel">${veld({ k: "tel", label: "E-mailadressen van de klant", chips: ["inkoop@bakkerjansen.example", "marloes@dijkadvies.example", "info@bakkerjansen.example"], max: 5 })}</div>`, "Op een smalle plek lopen de chips door op meerdere regels en staat de invoer op een eigen regel eronder (container query op de breedte van het veld). De verwijderknop heeft een raakvlak van 44px."),
  ],
  verbeterpunten: [
    "Eén component vervangt het eenmalige `OntvangerChips` en voorkomt dat het volgende scherm met e-mailadressen, kenmerken of kenmerkcodes de toetsen, het plakken en de foutmelding opnieuw bouwt; de controle en het maximum worden props in plaats van vaste regels.",
    "De afspraken zitten vast in het component: Enter, komma of puntkomma, plakken van een lijst, dubbelen samenvoegen, ongeldige invoer laten staan met een melding die wordt voorgelezen, en een verwijderknop met raakvlak van 44px en een eigen naam per chip.",
    "Voorstel: de varianten hieronder (eerst markeren en ongedaan maken, plakken met uitkomst, ingeklapt bij veel waarden) kunnen als gedrag via props worden aangezet; verzenden naar de ontvangers blijft een aparte, bevestigde handeling (I7).",
  ],
};

export const varianten = [
  variant("Chips glijden in en krimpen weg",
    `<div class="${X}vol ${X}glij">${veld({ p: X, k: "glij", label: "E-mailadressen van de klant", chips: ADR3, max: 5, attrs: "data-nw-tv-zacht" })}</div>`,
    "Een nieuwe chip glijdt zacht naar zijn plek, een verwijderde krimpt en vervaagt voor hij verdwijnt; de statusregel meldt elke stap. Bij weinig beweging verschijnt alles direct."),
  variant("Voorstel van de assistent",
    `<div class="${X}vol">${veld({
      p: X, k: "ai", label: "E-mailadressen van de klant", chips: ADR3.slice(0, 1), max: 5,
      naBox: `<div class="${X}vs" role="group" aria-label="Voorstellen van de assistent"><p class="${X}vk">${spark}Voorstel op basis van eerder verzonden dossiers</p><ul class="${X}vl" role="list">` +
        ["administratie@bakkerjansen.example", "marloes@dijkadvies.example"].map((w) => `<li class="${X}vr" data-waarde="${w}"><span class="${X}vt">${w.replace("@", "<wbr>@")}</span>${kn("", "Toevoegen", "data-nw-tv-ja", `${w} toevoegen aan de ontvangers`)}${kn("", "Negeren", "data-nw-tv-nee", `Voorstel ${w} negeren`)}</li>`).join("") +
        `</ul><p class="${X}vst" role="status" aria-live="polite" data-nw-tv-st>Alleen een voorstel; u beslist en verzendt het dossier zelf.</p></div>`,
    })}</div>`,
    "De assistent stelt adressen voor in een gestippeld kader met een zachte lichtstreep; pas na *Toevoegen* wordt het een chip. Er wordt niets verzonden of geboekt."),
  variant("Capaciteit met segmenten",
    `<div class="${X}vol">${veld({
      p: X, k: "cap", label: "E-mailadressen van de klant", chips: ADR3, max: 5,
      naBox: `<div class="${X}cap" data-nw-tv-cap><span class="${X}segs" aria-hidden="true">${[0, 1, 2, 3, 4].map((i) => `<span class="${X}seg${i < 3 ? " is-aan" : ""}" data-nw-tv-seg></span>`).join("")}</span><p class="${X}aant" data-nw-tv-aantal><strong>3</strong> van 5</p><span class="${X}maxt">Maximum bereikt</span></div>`,
    })}</div>`,
    "Vijf segmenten onder het veld vullen zich per chip en een telling zegt *3 van 5*; bij het maximum verschijnt ook de tekst *Maximum bereikt*, zodat de stand niet alleen uit kleur blijkt."),
  variant("Lichtrand volgt de aanwijzer",
    `<div class="${X}vol ${X}glans">${veld({ p: X, k: "glans", label: "E-mailadressen van de klant", chips: ADR3, max: 5, attrs: "data-im-spot" })}</div>`,
    "Een dunne lichtrand loopt over de rand van het veld terwijl je de aanwijzer erover beweegt. Met het toetsenbord toont het veld altijd een volle blauwe focusrand van 2px, ook zonder muis."),
  variant("Ingeklapt na verlaten",
    `<div class="${X}vol">${veld({
      p: X, k: "klap", label: "E-mailadressen van de klant", chips: ["inkoop@bakkerjansen.example", "administratie@bakkerjansen.example", "marloes@dijkadvies.example", "info@bakkerjansen.example", "kas@dijkadvies.example"], max: 8, verborgenVanaf: 2, attrs: "data-nw-tv-klap",
      lijstLabel: "Toegevoegde e-mailadressen",
      inBox: `<button type="button" class="${X}meer" data-nw-tv-meer aria-expanded="false" aria-controls="${X}klap-lijst">en 3 anderen</button>`,
    })}</div>`,
    "Zodra het veld de focus verliest, blijven de eerste twee chips staan en vat een knop de rest samen (*en 3 anderen*); een klik of focus in het veld klapt alles weer uit. De knop heeft `aria-expanded` en `aria-controls`."),
  variant("Plakken met uitkomst",
    `<div class="${X}vol">${veld({
      p: X, k: "plak", label: "E-mailadressen van de klant", chips: ADR3, max: 8, attrs: `data-nw-tv-plak data-vorige="inkoop@bakkerjansen.example"`,
      naBox: `<p class="${X}plak" data-nw-tv-plakstrook><span data-nw-tv-plaktekst>Geplakt: 2 toegevoegd, 1 dubbel samengevoegd.</span>${kn("", "Ongedaan maken", "data-nw-tv-plakterug")}</p>`,
      naHulp: demo("administratie@bakkerjansen.example; verkoop@bakkerjansen.example, accountant@dijkadvies.example\nfout@bakker"),
    })}</div>`,
    "Na het plakken van een lijst vat een groene strook samen wat er gebeurde (toegevoegd, dubbel samengevoegd, ongeldig) met *Ongedaan maken*; de voorbeeldknop doet hetzelfde zonder klembord, ook op een telefoon."),
  variant("Monogram en domein",
    `<div class="${X}vol ${X}monoveld">${veld({ p: X, k: "mono", label: "E-mailadressen van de klant", chips: ADR3, max: 5, mono: true, attrs: "data-nw-tv-mono" })}</div>`,
    "Elke chip krijgt een rond monogram in een zachte blauwtint en een gedempt domein achter de naam, zodat je adressen van dezelfde organisatie in één blik herkent; het monogram is versiering en wordt niet voorgelezen."),
  variant("Eerst markeren, dan verwijderen",
    `<div class="${X}vol ${X}veilig">${veld({
      p: X, k: "veilig", label: "E-mailadressen van de klant", chips: ADR3, max: 5, attrs: "data-nw-tv-veilig",
      hulp: "Backspace in een leeg veld markeert eerst de laatste chip; een tweede Backspace verwijdert hem.",
      naHulp: `<p class="${X}herstel" data-nw-tv-herstelstrook hidden><span data-nw-tv-herstel-tekst></span>${kn("", "Ongedaan maken", "data-nw-tv-herstelknop")}</p>`,
    })}</div>`,
    "Backspace verwijdert niet meteen: de laatste chip wordt eerst gemarkeerd met een duidelijke rand en een melding; pas de tweede keer gaat hij weg, met een strook *Ongedaan maken* die hem op zijn plek terugzet."),
];
