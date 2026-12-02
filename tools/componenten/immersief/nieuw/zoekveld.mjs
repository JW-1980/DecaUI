// Kandidaat-component Zoekveld (input type=search in een role=search-formulier).
// Ontwerp, geen implementatie in packages/ui (CLAUDE.md §2.1). Onderscheid: `zoekkeuze` is een keuzelijst met zoeken
// (combobox waarin je een optie kiest); het Zoekveld filtert of zoekt in een lijst of dataset en kiest zelf niets.
import { glansrand, variant, staat } from "../runtime.mjs";

const N = "nw-zoekveld-";
const X = "im-x-zoekveld-";
let teller = 0;

const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
// Bedragen in gehele centen (CLAUDE.md §0.6 I1); opmaak vanuit centen, het euroteken blijft met een harde spatie bij het bedrag.
const eur = (c) => `€\u00a0${String(Math.trunc(c / 100)).replace(/\B(?=(\d{3})+$)/g, ".")},${String(c % 100).padStart(2, "0")}`;

const rijen = [
  ["Bakkerij De Gouden Korst", "INK-2026-0412", "ink", 121000],
  ["Studio Noorderlicht", "VK-2026-0187", "vk", 84250],
  ["Van Dijk Transport", "INK-2026-0415", "ink", 349995],
  ["Kantoorvakhandel Zuid", "INK-2026-0419", "ink", 12875],
  ["Hoveniersbedrijf Groenhart", "VK-2026-0191", "vk", 61500],
  ["Drukkerij Het Kompas", "INK-2026-0398", "ink", 28930],
];

const lens = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>`;
const kruis = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18"/></svg>`;
const vink = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5" pathLength="20"/></svg>`;
const boog = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 3a9 9 0 0 1 9 9"/></svg>`;

const tekstAantal = (n, q) => (n === 0 ? `Geen resultaten voor “${q}”` : n === 1 ? "1 resultaat" : `${n} resultaten`);

const lijstHtml = (q, scope = "alles", dim = false) => {
  const nq = norm(q.trim());
  const treffers = rijen.filter((r) => (!nq || norm(r.join(" ")).includes(nq)) && (scope === "alles" || r[2] === scope));
  const li = rijen
    .map((r) => {
      const ok = treffers.includes(r);
      return `<li data-soort="${r[2]}"${ok ? "" : " hidden"}><span class="${N}naam">${r[0]}<span class="${N}nr">${r[1]}</span></span><span class="${N}bedrag">${eur(r[3])}</span></li>`;
    })
    .join("");
  return { n: treffers.length, html: `<ul class="${N}lijst${dim ? " " + N + "dim" : ""}" data-zv-lijst>${li}</ul><div class="${N}leeg" data-zv-leeg${treffers.length ? " hidden" : ""}><p><strong>Geen facturen gevonden</strong></p><p class="note">Er is niets voor “<span data-zv-q>${q}</span>”. Controleer de spelling of zoek op een factuurnummer.</p><button type="button" class="btn btn-secondary" data-zv-wis>Zoekopdracht wissen</button></div>` };
};

// Eén zoekveld. De status (aantal resultaten) staat in een live-regio; de zichtbare "Zoeken…" is aria-hidden.
const veld = (o = {}) => {
  const { label = "Zoek in facturen", q = "", ph = "Naam of factuurnummer", staat: st = "leeg", uit = false, lijst = true, sneltoets = false, extra = "", cls = "", scope = false, annuleer = false, recent = false, pil = false, tekstUit = "", icoon3 = false, sscope = "alles" } = o;
  const i = `${N}${++teller}`;
  const l = lijst ? lijstHtml(q, scope ? sscope : "alles", st === "bezig") : { n: 0, html: "" };
  const aantal = uit ? tekstUit : st === "bezig" ? "Resultaten worden bijgewerkt" : lijst ? tekstAantal(l.n, q) : "";
  const scopeHtml = scope
    ? `<fieldset class="${N}scope" data-zv-scope><legend class="${N}sr">Soort factuur</legend>${[["alles", "Alles"], ["ink", "Inkoop"], ["vk", "Verkoop"]].map(([w, t]) => `<label><input type="radio" name="${i}-soort" value="${w}"${w === sscope ? " checked" : ""}><span>${t}</span></label>`).join("")}</fieldset>`
    : "";
  const recentHtml = recent ? `<div class="${N}recent" aria-label="Recente zoekopdrachten" role="group"><span class="note">Recent</span>${["Noorderlicht", "INK-2026-04", "Transport"].map((r) => `<button type="button" class="${N}chip" data-zv-recent>${r}</button>`).join("")}</div>` : "";
  return `<form class="${N}form ${cls}" role="search" action="#" data-zv data-staat="${st}" data-n="${l.n}"${st === "bezig" ? ' aria-busy="true"' : ""}>
<label class="${N}etiket" for="${i}">${label}</label>
<div class="${N}regel"><div class="${N}rij" data-zv-rij>
<span class="${N}icoon" aria-hidden="true"><span class="${N}i-lens">${lens}</span>${icoon3 ? `<span class="${N}i-bezig">${boog}</span><span class="${N}i-klaar">${vink}</span>` : ""}</span>
<input type="search" id="${i}" name="q" value="${q}" placeholder="${ph}" autocomplete="off" enterkeyhint="search" aria-describedby="${i}-a"${sneltoets ? ' aria-keyshortcuts="/"' : ""}${uit ? " disabled" : ""}>
<span class="${N}spin" aria-hidden="true"></span>
${pil ? `<span class="${N}pil" data-zv-pil aria-hidden="true">${l.n}</span>` : ""}
<button type="button" class="${N}wis" data-zv-wis aria-label="Zoekopdracht wissen"${uit ? " disabled" : ""}>${kruis}</button>
${sneltoets ? `<kbd class="${N}kbd" aria-hidden="true">/</kbd>` : ""}
</div>${annuleer ? `<button type="button" class="${N}annuleer" data-zv-annuleer>Annuleer</button>` : ""}</div>
${scopeHtml}${recentHtml}
<div class="${N}status"><p class="note ${N}aantal" id="${i}-a" data-zv-aantal role="status" aria-live="polite">${aantal}</p><span class="note ${N}bezigtekst" aria-hidden="true">Zoeken…</span></div>
${extra}${l.html}
</form>`;
};

const tel = (inhoud, titel = "Facturen") => `<div class="${N}tel"><div class="${N}telkop"><strong>${titel}</strong><span class="note">6 openstaand</span></div><div class="${N}telbody">${inhoud}</div></div>`;

export const css = `
.${N}form { display: block; min-width: 0; max-width: 100%; }
.${N}etiket { display: block; margin-bottom: 4px; font-size: .78rem; font-weight: 600; }
.${N}sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.${N}regel { display: flex; align-items: center; gap: 8px; min-width: 0; }
.${N}rij { position: relative; flex: 1; min-width: 0; display: flex; align-items: center; min-height: 44px; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-low); color: var(--on-surface); transition: border-color .2s, background-color .2s; }
.${N}rij:focus-within { outline: 2px solid var(--secondary); outline-offset: 1px; background: var(--surface-lowest); }
.${N}icoon { position: relative; flex: none; display: grid; place-items: center; width: 40px; height: 42px; color: var(--on-surface-variant); }
.${N}icoon > span { grid-area: 1 / 1; display: grid; place-items: center; transition: opacity .22s, transform .3s cubic-bezier(.2,.8,.2,1); }
.${N}i-bezig, .${N}i-klaar { opacity: 0; transform: scale(.6); }
.${N}rij input { flex: 1; min-width: 0; min-height: 44px; margin: -1px 0; padding: 0 4px; border: 0; border-radius: 0; background: transparent; color: inherit; font: inherit; -webkit-appearance: none; appearance: none; }
.${N}rij input:focus, .${N}rij input:focus-visible { outline: none; }
.${N}rij input { text-overflow: ellipsis; }
.${N}rij input::placeholder { color: var(--on-surface-variant); opacity: 1; text-overflow: ellipsis; }
.${N}rij input::-webkit-search-cancel-button, .${N}rij input::-webkit-search-decoration { -webkit-appearance: none; display: none; }
.${N}wis { flex: none; display: grid; place-items: center; width: 44px; height: 44px; margin: -1px 0; padding: 0; border: 0; border-radius: 6px; background: transparent; color: var(--on-surface-variant); cursor: pointer; }
.${N}wis:hover { color: var(--primary); background: var(--surface-container); }
.${N}rij:has(input:placeholder-shown) .${N}wis { display: none; }
.${N}kbd { flex: none; margin-right: 10px; padding: 1px 7px; border: 1px solid var(--outline-variant); border-bottom-width: 2px; border-radius: 5px; background: var(--surface-lowest); color: var(--on-surface-variant); font-family: var(--mono); font-size: .72rem; }
.${N}rij:focus-within .${N}kbd, .${N}rij:has(input:not(:placeholder-shown)) .${N}kbd { display: none; }
@media (hover: none), (max-width: 599px) { .${N}kbd { display: none; } }
.${N}spin { display: none; flex: none; width: 16px; height: 16px; margin-right: 12px; border: 2px solid var(--outline-variant); border-top-color: var(--primary); border-radius: 50%; animation: ${N}draai .8s linear infinite; }
.${N}form[data-staat="bezig"] .${N}spin { display: inline-block; }
@keyframes ${N}draai { to { transform: rotate(360deg); } }
.${N}form:has(input:disabled) .${N}rij { background: var(--disabled); border-color: var(--outline-variant); color: var(--on-disabled); cursor: not-allowed; }
.${N}form input:disabled { cursor: not-allowed; }
.${N}status { min-height: 1.4em; }
.${N}aantal { margin: 6px 0 0; overflow-wrap: anywhere; }
.${N}bezigtekst { display: none; margin: 6px 0 0; }
.${N}form[data-staat="bezig"] .${N}aantal { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.${N}form[data-staat="bezig"] .${N}bezigtekst { display: block; }
.${N}lijst { list-style: none; margin: 8px 0 0; padding: 0; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); overflow: hidden; transition: opacity .2s; }
.${N}lijst li { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 2px 12px; min-height: 44px; padding: 8px 12px; font-size: .9rem; }
.${N}lijst li[hidden] { display: none; }
.${N}lijst li:not([hidden]) ~ li:not([hidden]) { border-top: 1px solid var(--outline-variant); }
.${N}naam { min-width: 0; display: flex; flex-direction: column; overflow-wrap: anywhere; }
.${N}nr { color: var(--on-surface-variant); font-size: .76rem; font-variant-numeric: tabular-nums; }
.${N}bedrag { white-space: nowrap; font-variant-numeric: tabular-nums; color: var(--on-surface-variant); }
.${N}dim { opacity: .8; }
.${N}leeg { margin-top: 8px; padding: 16px 12px; border: 1px dashed var(--outline-variant); border-radius: 8px; text-align: center; }
.${N}leeg[hidden] { display: none; }
.${N}leeg p { margin: 0 0 6px; overflow-wrap: anywhere; }
.${N}leeg .btn { margin-top: 6px; }
.${N}pad { max-width: 440px; }
.${N}tel { width: 100%; max-width: 340px; margin-inline: auto; border: 1px solid var(--outline-variant); border-radius: 20px; background: var(--surface); overflow: hidden; }
.${N}telkop .note { white-space: nowrap; margin: 0; }
.${N}telkop { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; padding: 14px 16px 10px; border-bottom: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.${N}telbody { padding: 12px 12px 16px; min-width: 0; }
.${N}scope { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); position: relative; margin: 8px 0 0; padding: 3px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); }
.${N}scope label { position: relative; z-index: 1; display: block; }
.${N}scope input { position: absolute; opacity: 0; inset: 0; margin: 0; }
.${N}scope span { display: flex; align-items: center; justify-content: center; min-height: 44px; border-radius: 6px; font-size: .86rem; font-weight: 600; color: var(--on-surface-variant); cursor: pointer; transition: color .2s; }
.${N}scope input:checked + span { color: var(--primary); background: var(--surface-lowest); box-shadow: 0 0 0 1px var(--outline-variant); }
.${N}scope input:focus-visible + span { outline: 2px solid var(--secondary); outline-offset: 1px; }
.${N}annuleer { flex: none; min-height: 44px; padding: 0 6px; border: 0; background: transparent; color: var(--primary); font: inherit; font-weight: 600; cursor: pointer; }
.${N}recent { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 8px; margin-top: 8px; }
.${N}chip { min-height: 44px; padding: 0 12px; border: 1px solid var(--outline-variant); border-radius: 999px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-size: .84rem; cursor: pointer; }
.${N}chip:hover { background: var(--surface-low); }
@media (prefers-reduced-motion: reduce) { .${N}spin { animation: none; } .${N}icoon > span, .${N}rij, .${N}lijst { transition: none; } }

/* ---- Varianten ---- */
.${X}vol { width: 100%; min-width: 0; }
@property --${X}hoek { syntax: "<angle>"; inherits: false; initial-value: 0deg; }
/* 1 gloeiende rand bij focus */
.${X}ring .${N}rij { border-color: transparent; background: linear-gradient(var(--surface-low), var(--surface-low)) padding-box, linear-gradient(120deg, #9db8f2, #c4d3f8) border-box; transition: box-shadow .35s, background-color .2s; }
.${X}ring .${N}rij:focus-within { background: linear-gradient(var(--surface-lowest), var(--surface-lowest)) padding-box, ${glansrand(`--${X}hoek`)} border-box; box-shadow: 0 0 0 4px rgba(49,107,243,.14), 0 8px 20px rgba(0,40,142,.1); animation: ${X}draai 4s cubic-bezier(.4,0,.2,1) 1; }
@keyframes ${X}draai { to { --${X}hoek: 360deg; } }
/* 2 lichtstreep onder het veld tijdens zoeken */
.${X}streep .${N}rij { overflow: hidden; }
.${X}streep .${N}rij::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 3px; background: linear-gradient(90deg, transparent, #316bf3, #7fa3f5, transparent); transform: translateX(-100%); opacity: 0; pointer-events: none; }
.${X}streep .${N}form[data-staat="bezig"] .${N}rij::after { opacity: 1; animation: ${X}loop 1.1s cubic-bezier(.4,0,.2,1) infinite; }
.${X}streep .${N}form[data-staat="klaar"] .${N}rij::after { opacity: 0; transition: opacity .5s; }
.${X}streep .${N}spin { display: none !important; }
@keyframes ${X}loop { to { transform: translateX(100%); } }
/* 3 suggestiepaneel in telefoonkader */
.${X}paneel .${N}lijst, .${X}paneel .${N}leeg { opacity: 0; transform: translateY(-6px); visibility: hidden; transition: opacity .3s, transform .35s cubic-bezier(.2,.8,.2,1), visibility 0s .3s; }
.${X}paneel .${N}form:has(input:not(:placeholder-shown)) .${N}lijst, .${X}paneel .${N}form:has(input:not(:placeholder-shown)) .${N}leeg:not([hidden]) { opacity: 1; transform: none; visibility: visible; transition-delay: 0s; }
.${X}paneel .${N}form:not(:has(input:not(:placeholder-shown))) .${N}lijst { margin-top: 0; border-width: 0; height: 0; }
.${X}paneel .${N}lijst { box-shadow: 0 10px 26px rgba(0,40,142,.1); }
.${X}paneel .${N}lijst li:not([hidden]) { animation: ${X}in .4s cubic-bezier(.2,.8,.2,1) both; }
.${X}paneel .${N}lijst li:nth-child(2) { animation-delay: .04s; } .${X}paneel .${N}lijst li:nth-child(3) { animation-delay: .08s; } .${X}paneel .${N}lijst li:nth-child(4) { animation-delay: .12s; }
@keyframes ${X}in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
/* 4 icoon wordt spinner en vinkje */
.${X}morph .${N}spin { display: none !important; }
.${X}morph .${N}form[data-staat="bezig"] .${N}i-lens { opacity: 0; transform: scale(.6) rotate(-40deg); }
.${X}morph .${N}form[data-staat="bezig"] .${N}i-bezig { opacity: 1; transform: none; animation: ${N}draai .8s linear infinite; }
.${X}morph .${N}form[data-staat="klaar"]:not([data-n="0"]) .${N}i-lens { opacity: 0; transform: scale(.6); }
.${X}morph .${N}form[data-staat="klaar"]:not([data-n="0"]) .${N}i-klaar { opacity: 1; transform: none; color: var(--succes-tekst); }
.${X}morph .${N}i-klaar path { stroke-dasharray: 20; stroke-dashoffset: 20; }
.${X}morph .${N}form[data-staat="klaar"]:not([data-n="0"]) .${N}i-klaar path { stroke-dashoffset: 0; transition: stroke-dashoffset .45s cubic-bezier(.2,.8,.2,1) .1s; }
/* 5 zacht licht volgt de aanwijzer */
.${X}spot .${N}rij { overflow: hidden; border-color: #9db8f2; }
.${X}spot .${N}rij:hover { background: radial-gradient(circle 140px at var(--mx, 50%) var(--my, 50%), rgba(49,107,243,.14), transparent 72%), var(--surface-low); }
.${X}spot .${N}rij:focus-within { background: radial-gradient(circle 160px at var(--mx, 50%) var(--my, 50%), rgba(49,107,243,.18), transparent 72%), var(--surface-lowest); }
.${X}spot .${N}icoon { color: var(--secondary); }
/* 6 aantal als pil */
.${X}pil .${N}pil { flex: none; min-width: 26px; margin-right: 8px; padding: 2px 8px; border: 1px solid var(--info-rand); border-radius: 999px; background: var(--info-vlak); color: var(--info-tekst); font-size: .76rem; font-weight: 700; text-align: center; font-variant-numeric: tabular-nums; }
.${X}pil .${N}pil.${X}pop { animation: ${X}pop .5s cubic-bezier(.3,1.5,.5,1); }
.${X}pil .${N}rij:has(input:placeholder-shown) .${N}pil { border-color: var(--outline-variant); background: var(--surface-container); color: var(--on-surface-variant); }
@keyframes ${X}pop { 0% { transform: scale(.8); } 55% { transform: scale(1.18); } 100% { transform: scale(1); } }
/* 7 telefoon: Annuleer schuift in, recente zoekopdrachten */
.${X}tel .${N}regel { display: grid; grid-template-columns: minmax(0, 1fr) 0fr; gap: 0; transition: grid-template-columns .35s cubic-bezier(.2,.8,.2,1), gap .35s; }
.${X}tel .${N}annuleer { min-width: 0; overflow: hidden; opacity: 0; transform: translateX(12px); white-space: nowrap; visibility: hidden; transition: opacity .25s, transform .35s cubic-bezier(.2,.8,.2,1), visibility 0s .35s; pointer-events: none; padding: 0; }
.${X}tel .${N}form:focus-within .${N}regel, .${X}tel .${N}form:has(input:not(:placeholder-shown)) .${N}regel { grid-template-columns: minmax(0, 1fr) 4.8rem; gap: 4px; }
.${X}tel .${N}form:focus-within .${N}annuleer, .${X}tel .${N}form:has(input:not(:placeholder-shown)) .${N}annuleer { opacity: 1; transform: none; visibility: visible; transition-delay: 0s; pointer-events: auto; padding: 0 6px; }
.${X}tel .${N}recent { display: none; }
.${X}tel .${N}form:focus-within:has(input:placeholder-shown) .${N}recent { display: flex; }
.${X}tel .${N}rij { border-radius: 12px; }
.${X}tel .${N}form:focus-within:has(input:placeholder-shown) .${N}lijst, .${X}tel .${N}form:focus-within:has(input:placeholder-shown) .${N}leeg { display: none; }
/* 8 soort kiezen met glijdende markering */
.${X}seg .${N}scope::before { content: ""; position: absolute; z-index: 0; top: 3px; bottom: 3px; left: 3px; width: calc((100% - 6px) / 3); border-radius: 6px; background: var(--surface-lowest); box-shadow: 0 0 0 1px #9db8f2, 0 2px 8px rgba(0,40,142,.1); transform: translateX(0); transition: transform .4s cubic-bezier(.2,.8,.2,1); }
.${X}seg .${N}scope:has(label:nth-of-type(2) input:checked)::before { transform: translateX(100%); }
.${X}seg .${N}scope:has(label:nth-of-type(3) input:checked)::before { transform: translateX(200%); }
.${X}seg .${N}scope input:checked + span { background: transparent; box-shadow: none; }
@media (prefers-reduced-motion: reduce) { .${X}ring .${N}rij:focus-within, .${X}streep .${N}form[data-staat="bezig"] .${N}rij::after, .${X}morph .${N}form[data-staat="bezig"] .${N}i-bezig, .${X}pil .${N}pil.${X}pop, .${X}paneel .${N}lijst li:not([hidden]) { animation: none; } .${X}streep .${N}form[data-staat="bezig"] .${N}rij::after { transform: none; } .${X}morph .${N}i-klaar path, .${X}paneel .${N}lijst, .${X}paneel .${N}leeg, .${X}tel .${N}annuleer { transition: none; } .${X}tel .${N}regel, .${X}seg .${N}scope::before { transition: none; } }
`;

export const js = `(() => {
  const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\\u0300-\\u036f]/g, "");
  const tekst = (n, q) => (n === 0 ? "Geen resultaten voor \\u201c" + q + "\\u201d" : n === 1 ? "1 resultaat" : n + " resultaten");
  const timers = new WeakMap();
  const typers = new WeakMap();
  const veld = (f) => f.querySelector("input[type=search]");
  const pas = (f) => {
    const inp = veld(f); const q = inp.value.trim(); const nq = norm(q);
    const sc = f.querySelector("[data-zv-scope] input:checked");
    const soort = sc ? sc.value : "alles";
    const items = [...f.querySelectorAll("[data-zv-lijst] > li")];
    let n = 0;
    for (const li of items) {
      const ok = (!nq || norm(li.textContent).includes(nq)) && (soort === "alles" || li.dataset.soort === soort);
      li.hidden = !ok; if (ok) n++;
    }
    const leeg = f.querySelector("[data-zv-leeg]");
    if (leeg) { leeg.hidden = n !== 0; const s = leeg.querySelector("[data-zv-q]"); if (s) s.textContent = q; }
    const lijst = f.querySelector("[data-zv-lijst]"); if (lijst) lijst.classList.remove("nw-zoekveld-dim");
    const a = f.querySelector("[data-zv-aantal]");
    if (a) a.textContent = items.length ? tekst(n, q) : "";
    f.dataset.n = String(n); f.dataset.staat = "klaar"; f.removeAttribute("aria-busy");
    const pil = f.querySelector("[data-zv-pil]");
    if (pil) { pil.textContent = String(n); pil.classList.remove("im-x-zoekveld-pop"); void pil.offsetWidth; pil.classList.add("im-x-zoekveld-pop"); }
  };
  const invoer = (f, direct) => {
    clearTimeout(timers.get(f));
    if (direct) { pas(f); return; }
    f.dataset.staat = "bezig"; f.setAttribute("aria-busy", "true");
    const lijst = f.querySelector("[data-zv-lijst]"); if (lijst) lijst.classList.add("nw-zoekveld-dim");
    timers.set(f, setTimeout(() => pas(f), 320));
  };
  const form = (el) => (el.closest ? el.closest("[data-zv]") : null);
  const leegmaken = (f) => { const i = veld(f); i.value = ""; invoer(f, true); return i; };
  document.addEventListener("input", (e) => { const f = form(e.target); if (f && e.target.matches("input[type=search]")) invoer(f, false); });
  document.addEventListener("change", (e) => { const f = form(e.target); if (f && e.target.matches("[data-zv-scope] input")) invoer(f, true); });
  document.addEventListener("submit", (e) => { const f = form(e.target); if (f) { e.preventDefault(); invoer(f, true); } });
  document.addEventListener("click", (e) => {
    const t = e.target.closest ? e.target.closest("[data-zv-wis],[data-zv-annuleer],[data-zv-recent]") : null;
    if (!t) return;
    const f = form(t); if (!f) return;
    if (t.hasAttribute("data-zv-recent")) { const i = veld(f); i.value = t.textContent.trim(); invoer(f, false); i.focus({ preventScroll: true }); return; }
    const i = leegmaken(f);
    if (t.hasAttribute("data-zv-annuleer")) { i.blur(); t.blur(); } else i.focus({ preventScroll: true });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && e.target.matches && e.target.matches("[data-zv] input[type=search]")) {
      const f = form(e.target);
      if (e.target.value) { e.preventDefault(); leegmaken(f); }
      return;
    }
    if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const a = document.activeElement;
      if (a && (a.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) return;
      const vp = innerHeight;
      const f = [...document.querySelectorAll("[data-zv] input[aria-keyshortcuts]")].find((i) => { const r = i.getBoundingClientRect(); return !i.disabled && r.bottom > 0 && r.top < vp; });
      if (f) { e.preventDefault(); f.focus({ preventScroll: true }); }
    }
  });
  // Opnieuw afspelen: typ een zoekopdracht letter voor letter.
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll("[data-zv]").forEach((f) => {
      const i = veld(f); if (i.disabled) return;
      clearInterval(typers.get(f)); i.value = ""; invoer(f, true);
      const w = "transport"; let k = 0;
      typers.set(f, setInterval(() => {
        k++; i.value = w.slice(0, k); invoer(f, false);
        if (k >= w.length) clearInterval(typers.get(f));
      }, 110));
    });
  });
})();`;

export const sectie = {
  titel: "Zoekveld",
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/Zoekveld.tsx",
  exports: ["Zoekveld"],
  doel: "Een invoerveld om een lijst of dataset te doorzoeken of te filteren: een echte `<input type=\"search\">` in een formulier met `role=\"search\"`, met zichtbaar label, wisknop, optionele sneltoetsaanduiding, bezig-toestand en het aantal resultaten in een live-regio. Het kiest zelf niets: voor een keuze uit een vaste lijst bestaat `zoekkeuze` (combobox), voor het globale commandopalet is er een eigen kandidaat. Bestaat in packages/ui als `Zoekveld` (packages/ui/src/componenten/Zoekveld.tsx); vóór de bouw bouwden 18 bestanden elk hun eigen zoekveld (`type=\"search\"` of `role=\"search\"`), onder meer `apps/web/src/paginas/RekeningschemaPagina.tsx`, `apps/web/src/paginas/LedenContributiePagina.tsx` en `apps/mobiel/src/Gemeenschap.tsx`.",
  props: [
    ["label", "string", "Zichtbaar label; verplicht. Bij een compacte werkbalk mag het visueel verborgen zijn, maar het blijft aanwezig."],
    ["waarde / onWijzig", "string / (waarde: string) => void", "Gecontroleerde invoer; `onWijzig` krijgt de tekst zonder vertraging."],
    ["onZoek", "(waarde: string) => void", "Wordt aangeroepen na de wachttijd of bij Enter; hier hoort het eigenlijke zoeken."],
    ["vertraging", "number (ms, standaard 300)", "Wachttijd na de laatste toets voordat `onZoek` volgt."],
    ["bezig", "boolean", "Toont de spinner, zet `aria-busy` en houdt het vorige resultaat gedempt zichtbaar."],
    ["aantalResultaten", "number | null", "Wordt als tekst in een `role=\"status\"`-regio gemeld, ook bij nul (\"Geen resultaten voor …\")."],
    ["wisKnop", "boolean (standaard true)", "Knop \"Zoekopdracht wissen\" die alleen verschijnt bij ingevulde tekst; Esc doet hetzelfde."],
    ["sneltoets", "string", "Toont een `<kbd>`-aanduiding (bijvoorbeeld /) en zet `aria-keyshortcuts`; op een aanraakscherm verborgen."],
    ["uitgeschakeld / reden", "boolean / string", "Native `disabled`; de reden staat zichtbaar in de statusregel."],
    ["placeholder", "string", "Voorbeeld van de invoer (\"Naam of factuurnummer\"); komt nooit in de plaats van het label."],
  ],
  staten: [
    staat("Leeg met sneltoets", `<div class="${N}pad">${veld({ label: "Zoek in facturen", sneltoets: true, extra: "" })}</div>`, "Typ om te filteren; Esc wist, de toets / zet de focus in het veld (niet op een aanraakscherm). De regio meldt het aantal resultaten."),
    staat("Ingevuld met wisknop", `<div class="${N}pad">${veld({ q: "noord" })}</div>`, "Zodra er tekst staat verschijnt de wisknop (44 px). Na het wissen gaat de focus terug naar het veld."),
    staat("Bezig", `<div class="${N}pad">${veld({ q: "transport", staat: "bezig" })}</div>`, "De spinner is decoratief; aria-busy staat aan en de live-regio wacht met melden tot het resultaat er is."),
    staat("Geen resultaten", `<div class="${N}pad">${veld({ q: "garage", staat: "klaar" })}</div>`, "De lege toestand zegt wat er is gezocht en biedt een uitweg: de zoekopdracht wissen."),
    staat("Uitgeschakeld", `<div class="${N}pad">${veld({ uit: true, lijst: false, ph: "Zoeken is niet beschikbaar", tekstUit: "Zoeken is pas beschikbaar als er een administratie is gekozen." })}</div>`, "De reden staat zichtbaar in de statusregel, niet alleen in een tooltip."),
    staat("Telefoonvorm", tel(veld({ q: "", ph: "Naam of nr.", sneltoets: true, cls: N + "tel-veld" })), "Op een telefoon: volle breedte, zoektoets op het toetsenbord, geen sneltoetsaanduiding en aanraakdoelen van 44 px."),
  ],
  verbeterpunten: [
    "Eén zoekveld in plaats van 18 eigen: label, wisknop, Esc, bezig-toestand en de melding van het aantal resultaten staan nu per scherm anders (of ontbreken).",
    "De live-regio met het aantal resultaten, `aria-busy` en het vervangen van de native wisknop van de browser (die per browser anders is) worden één keer goed gebouwd en getest.",
    "Zijmenu, commandopalet en `Sorteerbaar` hebben elk een eigen zoekveld; ze kunnen op dit component steunen, terwijl `zoekkeuze` voor het kiezen van een optie blijft bestaan.",
  ],
};

export const varianten = [
  variant("Gloeiende rand bij focus", `<div class="${X}vol ${X}ring"><div class="${N}pad">${veld({ label: "Zoek in facturen", ph: "Typ een naam of nummer" })}</div></div>`, "Bij focus draait een zachte blauwe rand langzaam rond en komt er een lichte gloed. Zonder focus is het gewoon het standaardveld."),
  variant("Lichtstreep tijdens het zoeken", `<div class="${X}vol ${X}streep"><div class="${N}pad">${veld({ label: "Zoek in facturen", q: "transport", staat: "bezig" })}</div></div>`, "Onder het veld glijdt een dunne lichtstreep zolang er gezocht wordt; daarna vervaagt die. De spinner van het standaardontwerp vervalt."),
  variant("Suggesties in een telefoonkader", `<div class="${X}vol ${X}paneel">${tel(veld({ label: "Zoek in facturen", q: "ko", pil: false }))}</div>`, "Het resultaatpaneel schuift zacht open zodra er tekst staat en klapt dicht bij een leeg veld; de items komen kort na elkaar binnen. Telefoonvorm."),
  variant("Zoekicoon wordt spinner en vinkje", `<div class="${X}vol ${X}morph"><div class="${N}pad">${veld({ label: "Zoek in facturen", icoon3: true, q: "noord", staat: "klaar" })}</div></div>`, "De loep gaat tijdens het zoeken over in een draaiende boog en na een treffer in een tekenend vinkje; bij nul resultaten blijft de loep staan."),
  variant("Zacht licht volgt de aanwijzer", `<div class="${X}vol ${X}spot"><div class="${N}pad">${veld({ label: "Zoek in facturen" }).replace(`data-zv-rij`, `data-zv-rij data-im-spot`)}</div></div>`, "Bij aanwijzen en bij focus verschijnt een lichte gloed die de muis binnen het veld volgt; bij focus zonder muis staat die gecentreerd en in rust is er geen vlek. Geen informatie hangt eraan."),
  variant("Aantal als pil in het veld", `<div class="${X}vol ${X}pil"><div class="${N}pad">${veld({ label: "Zoek in facturen", pil: true })}</div></div>`, "Rechts in het veld staat het aantal treffers als pil; bij elke wijziging veert de pil kort. De tekst in de live-regio blijft de bron voor schermlezers."),
  variant("Telefoon: Annuleer en recente zoekopdrachten", `<div class="${X}vol ${X}tel">${tel(veld({ label: "Zoek in facturen", ph: "Naam of nr.", annuleer: true, recent: true }))}</div>`, "Bij focus schuift Annuleer in naast het veld en verschijnen recente zoekopdrachten als chips van 44 px; Annuleer wist en sluit het toetsenbord. Telefoonvorm."),
  variant("Soort kiezen met glijdende markering", `<div class="${X}vol ${X}seg"><div class="${N}pad">${veld({ label: "Zoek in facturen", scope: true })}</div></div>`, "Onder het veld beperkt een groep keuzerondjes (Alles, Inkoop, Verkoop) het zoeken; de markering glijdt naar de keuze en de pijltjestoetsen werken gewoon."),
];
