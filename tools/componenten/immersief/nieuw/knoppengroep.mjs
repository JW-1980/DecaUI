// Component Knoppengroep in packages/ui (packages/ui/src/componenten/Knoppengroep.tsx, gebouwd 30-11-2026); de toestanden en varianten hieronder zijn het ontwerp.
// Eén keuze = echte radiogroep (fieldset, legend, input type=radio): pijltoetsen en schermlezer werken native.
// Meerdere keuzes = knoppen met aria-pressed in een role=group. Gesplitste knop = hoofdactie + menuknop.
import { variant, staat } from "../runtime.mjs";

const N = "nw-knoppengroep-";
const X = "im-x-knoppengroep-";
let teller = 0;

const ico = (p) => `<svg class="${N}ico" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${p}</svg>`;
const I = {
  lijst: ico('<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'),
  raster: ico('<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>'),
  kaart: ico('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/>'),
  huis: ico('<path d="M3 11l9-8 9 8M5 10v10h14V10"/>'),
  doc: ico('<path d="M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6"/>'),
  bank: ico('<path d="M3 10l9-6 9 6M5 10v8M10 10v8M14 10v8M19 10v8M3 20h18"/>'),
  meer: ico('<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3"/>'),
  pijl: ico('<path d="M6 9l6 6 6-6"/>'),
  scan: ico('<path d="M3 7V4h3M18 4h3v3M21 17v3h-3M6 20H3v-3M4 12h16"/>'),
  sleutel: ico('<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/>'),
  hub: ico('<path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'),
};

// Radiogroep. opts: [waarde, label, uitgeschakeld?, icoon?]
const kg = (leg, opts, o = {}) => {
  const { gekozen = null, cls = "", pre = N, vol = false, vh = false, voor = "", na = "", focus = "" } = o;
  const g = `${pre}g${++teller}`;
  const items = opts.map(([w, l, uit, ic, tt], i) => {
    const id = `${g}-${i + 1}`;
    return `<label${tt ? ` title="${tt}"` : ""} class="${N}o${uit ? " " + N + "uit" : ""}${focus === w ? " " + N + "focus" : ""}" for="${id}"><input type="radio" id="${id}" name="${g}" value="${w}"${gekozen === w ? " checked" : ""}${uit ? " disabled" : ""}>${ic || ""}<span class="${N}t">${l}</span></label>`;
  }).join("");
  return `<fieldset class="${N}groep ${cls}"><legend class="${vh ? N + "vh" : ""}">${leg}</legend><div class="${N}rij${vol ? " " + N + "vol" : ""}">${voor}${items}</div>${na}</fieldset>`;
};

// Meerkeuze met aria-pressed. items: [label, ingedrukt?, uitgeschakeld?, icoon?]
const mk = (leg, items, o = {}) => {
  const { cls = "", pre = N, vol = false, wissel = true, na = "" } = o;
  const g = `${pre}m${++teller}`;
  const knoppen = items.map(([l, aan, uit, ic]) => `<button type="button" class="${N}o ${N}k" aria-pressed="${aan ? "true" : "false"}"${uit ? " disabled" : ""}${wissel && !uit ? " data-im-wissel" : ""}>${ic || ""}<span class="${N}t">${l}</span></button>`).join("");
  return `<div class="${N}groep ${cls}" role="group" aria-labelledby="${g}"><span class="${N}leg" id="${g}">${leg}</span><div class="${N}rij${vol ? " " + N + "vol" : ""}">${knoppen}</div>${na}</div>`;
};

// Gesplitste knop: hoofdactie + menuknop. Het menu staat in de stroom (geen overlay), zodat het nooit wordt afgekapt.
const split = (o = {}) => {
  const { open = false, hoofd = "Factuur opslaan", cls = "", items = ["Opslaan en nieuwe maken", "Opslaan als concept", "Opslaan en versturen ter controle"] } = o;
  const id = `${N}s${++teller}`;
  return `<div class="${N}split ${cls}${open ? " " + N + "open" : ""}" data-nw-kg-split><div class="${N}split-rij"><button type="button" class="btn btn-primary ${N}hoofd">${hoofd}</button><button type="button" class="btn btn-primary ${N}pijl" aria-haspopup="menu" aria-expanded="${open}" aria-controls="${id}" aria-label="Meer opslagacties">${I.pijl}</button></div><div class="${N}menu" id="${id}"><div role="menu" aria-label="Opslagacties">${items.map((t) => `<button type="button" role="menuitemradio" aria-checked="false" class="${N}mi" tabindex="-1">${t}</button>`).join("")}</div></div></div>`;
};

export const css = `
.${N}groep { min-width: 0; max-width: 100%; margin: 0; padding: 0; border: 0; }
.${N}groep legend, .${N}leg { display: block; padding: 0; margin-bottom: 6px; font-size: .78rem; font-weight: 700; color: var(--on-surface-variant); text-transform: uppercase; letter-spacing: .04em; }
.${N}vh { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0; }
.${N}rij { position: relative; display: inline-flex; flex-wrap: wrap; max-width: 100%; padding: 3px; gap: 2px; border: 1px solid var(--outline); border-radius: 8px; background: var(--surface-lowest); }
.${N}vol { display: flex; width: 100%; }
[role="group"] > .${N}rij { flex-wrap: wrap; }
.${N}o { position: relative; flex: 1 1 auto; display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-width: auto; min-height: 44px; padding: 0 12px; border: 0; border-radius: 6px; background: transparent; font: inherit; font-weight: 600; color: var(--on-surface-variant); cursor: pointer; text-align: center; overflow-wrap: break-word; transition: background-color .18s, color .18s; }
.${N}vol .${N}o { flex: 1 1 0; }
.${N}o input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: inherit; }
.${N}t { min-width: 0; }
.${N}ico { flex: none; }
.${N}o:hover:not(.${N}uit):not(:disabled) { background: var(--surface-low); color: var(--primary); }
.${N}o:has(input:checked) { background: var(--primary); color: #fff; }
.${N}o:has(input:checked):hover { background: var(--primary-container); color: #fff; }
.${N}o:has(input:focus-visible), .${N}o:focus-visible, .${N}focus { outline: 3px solid var(--secondary); outline-offset: 2px; z-index: 1; }
.${N}k[aria-pressed="true"] { background: var(--surface-container); color: var(--primary); box-shadow: inset 0 0 0 1px #b4c8f6; }
.${N}k[aria-pressed="true"]::before { content: "\\2713"; font-weight: 700; }
.${N}k[aria-pressed="true"]:hover { background: var(--surface-high); }
.${N}uit, .${N}o:disabled { color: var(--on-disabled); background: var(--disabled); cursor: not-allowed; opacity: .75; }
.${N}uit:has(input:checked) { background: var(--outline-variant); color: var(--on-surface-variant); }
.${N}tel { max-width: 320px; padding: 8px; border: 1px dashed var(--outline-variant); border-radius: 8px; }
.${N}res { margin: 8px 0 0; font-size: .8rem; color: var(--on-surface-variant); }
/* gesplitste knop */
.${N}split { display: block; max-width: 100%; }
.${N}split-rij { display: inline-flex; max-width: 100%; }
.${N}hoofd { border-top-right-radius: 0; border-bottom-right-radius: 0; min-width: 0; overflow-wrap: anywhere; }
.${N}pijl { width: 44px; padding: 0; border-top-left-radius: 0; border-bottom-left-radius: 0; border-left: 1px solid rgba(255,255,255,.4); flex: none; }
.${N}pijl .${N}ico { transition: transform .25s cubic-bezier(.2,.8,.2,1); }
.${N}open .${N}pijl .${N}ico { transform: rotate(180deg); }
.${N}hoofd:focus-visible, .${N}pijl:focus-visible, .${N}mi:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${N}menu { display: grid; grid-template-rows: 0fr; visibility: hidden; transition: grid-template-rows .3s cubic-bezier(.2,.8,.2,1), visibility 0s .3s; }
.${N}menu > div { min-height: 0; overflow: hidden; display: flex; flex-direction: column; }
.${N}open .${N}menu { grid-template-rows: 1fr; visibility: visible; transition: grid-template-rows .3s cubic-bezier(.2,.8,.2,1), visibility 0s; }
.${N}open .${N}menu > div { margin-top: 6px; padding: 4px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); }
.${N}mi { min-height: 44px; padding: 0 12px; border: 0; border-radius: 6px; background: transparent; font: inherit; text-align: left; color: var(--on-surface); cursor: pointer; overflow-wrap: anywhere; }
.${N}mi:hover { background: var(--surface-low); }
.${N}vol-t .${N}split-rij, .${N}vol-t .${N}hoofd { width: 100%; }
.${N}vol-t .${N}hoofd { flex: 1 1 auto; }
@media (max-width: 520px) { .${N}resp .${N}rij { display: flex; width: 100%; } .${N}resp .${N}o { flex: 1 1 0; padding: 0 8px; } .${N}resp .${N}split-rij, .${N}resp .${N}hoofd { width: 100%; } .${N}resp .${N}hoofd { flex: 1 1 auto; } }
@media (prefers-reduced-motion: reduce) { .${N}o, .${N}menu, .${N}pijl .${N}ico { transition: none; } }

/* ---- Varianten ---- */
.${X}vol { width: 100%; min-width: 0; }
.${X}vol .${N}groep { width: 100%; }
.${X}vol .${N}rij { display: flex; width: 100%; }
/* 1 glijdende pil */
.${X}glij .${N}rij { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0; border-color: var(--outline-variant); background: var(--surface-container); border-radius: 12px; }
.${X}glij .${N}o { z-index: 1; background: transparent !important; color: var(--on-surface-variant); }
.${X}glij .${N}o:has(input:checked) { color: var(--primary); }
.${X}pil { position: absolute; z-index: 0; top: 3px; bottom: 3px; left: 3px; width: calc((100% - 6px) / 3); border-radius: 9px; background: var(--surface-lowest); box-shadow: 0 1px 3px rgba(0,40,142,.2), inset 0 0 0 1px #b4c8f6; transition: transform .38s cubic-bezier(.2,.8,.2,1); }
.${X}glij:has(.${N}o:nth-of-type(2) input:checked) .${X}pil { transform: translateX(100%); }
.${X}glij:has(.${N}o:nth-of-type(3) input:checked) .${X}pil { transform: translateX(200%); }
/* 2 geordende schaal */
.${X}schaal .${N}rij { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0; padding: 0; border: 0; background: transparent; }
.${X}schaal .${N}o { flex-direction: column; justify-content: flex-start; gap: 6px; min-height: 64px; padding: 8px 2px 6px; background: transparent !important; color: var(--on-surface-variant); }
.${X}schaal .${N}o::before { content: ""; width: 14px; height: 14px; border-radius: 50%; border: 2px solid var(--outline); background: var(--surface-lowest); position: relative; z-index: 1; transition: background-color .3s, border-color .3s; }
.${X}schaal .${N}o:has(input:checked) { color: var(--primary); }
.${X}schaal .${N}o:has(input:checked)::before { background: var(--primary); border-color: var(--primary); }
.${X}spoor, .${X}vul { position: absolute; z-index: 0; top: 14px; left: 16.667%; width: 66.667%; height: 2px; border-radius: 2px; }
.${X}spoor { background: var(--outline-variant); }
.${X}vul { background: var(--primary); transform: scaleX(0); transform-origin: left; transition: transform .45s cubic-bezier(.2,.8,.2,1); }
.${X}schaal:has(.${N}o:nth-of-type(2) input:checked) .${X}vul { transform: scaleX(.5); }
.${X}schaal:has(.${N}o:nth-of-type(3) input:checked) .${X}vul { transform: scaleX(1); }
.${X}schaal .${N}o:has(input:checked) ~ .${N}o::before { border-color: var(--outline); }
.${X}schaal:has(.${N}o:nth-of-type(3) input:checked) .${N}o:nth-of-type(1)::before, .${X}schaal:has(.${N}o:nth-of-type(3) input:checked) .${N}o:nth-of-type(2)::before, .${X}schaal:has(.${N}o:nth-of-type(2) input:checked) .${N}o:nth-of-type(1)::before { background: #7fa3f5; border-color: #7fa3f5; }
/* 3 glans en veeg */
.${X}glans .${N}rij { overflow: hidden; isolation: isolate; border-color: #b4c8f6; background: linear-gradient(135deg, #f7f9ff, #eef3ff); }
.${X}glans .${N}rij::before { content: ""; position: absolute; inset: 0; z-index: -1; background: radial-gradient(circle 70px at var(--mx) var(--my), rgba(49,107,243,.16), transparent); opacity: 0; transition: opacity .25s; }
.${X}glans .${N}rij:hover::before { opacity: 1; }
.${X}glans .${N}o { overflow: hidden; }
.${X}glans .${N}o:has(input:checked) { background: linear-gradient(135deg, #dfe8ff, #eef3ff); color: var(--primary); box-shadow: inset 0 0 0 1px #9db8f2; }
.${X}glans .${N}o:has(input:checked)::after { content: ""; position: absolute; inset: 0; background: linear-gradient(100deg, transparent 30%, rgba(255,255,255,.75) 50%, transparent 70%); transform: translateX(-120%); animation: ${X}veeg .9s cubic-bezier(.2,.8,.2,1) .05s both; pointer-events: none; }
@keyframes ${X}veeg { to { transform: translateX(120%); } }
/* 4 icoon met uitklappend label */
.${X}ico .${N}rij { gap: 4px; }
.${X}ico .${N}o { flex: none; padding: 0 12px; gap: 0; }
.${X}ico .${N}t { max-width: 0; overflow: hidden; white-space: nowrap; opacity: 0; transition: max-width .35s cubic-bezier(.2,.8,.2,1), opacity .25s, margin .35s; }
.${X}ico .${N}o:has(input:checked) { background: var(--surface-container); color: var(--primary); box-shadow: inset 0 0 0 1px #b4c8f6; }
.${X}ico .${N}o:has(input:checked) .${N}t { max-width: 6.5em; opacity: 1; margin-left: 8px; }
/* 5 meerkeuze met teller */
.${X}meer .${N}k { flex: 1 1 calc(50% - 4px); }
.${X}meer .${N}k::before, .${X}meer .${N}k[aria-pressed="true"]::before { content: "\\2713"; width: 1em; text-align: center; opacity: 0; transform: scale(.4); transition: transform .25s cubic-bezier(.2,.8,.2,1), opacity .2s; }
.${X}meer .${N}k[aria-pressed="true"]::before { opacity: 1; transform: none; }
.${X}meer .${N}rij { flex-wrap: wrap; }
.${X}tl { margin: 8px 0 0; font-size: .82rem; color: var(--on-surface-variant); font-variant-numeric: tabular-nums; }
.${X}tl strong { color: var(--primary); display: inline-block; animation: ${X}tik .35s cubic-bezier(.3,1.6,.5,1); }
@keyframes ${X}tik { from { transform: scale(1.5); opacity: .4; } to { transform: none; opacity: 1; } }
/* 6 gesplitste knop met zacht menu */
.${X}sp .${N}hoofd { transition: background-color .2s; }
.${X}sp .${N}open .${N}menu > div { box-shadow: 0 6px 18px rgba(0,40,142,.1); }
.${X}sp .${N}mi { position: relative; transform: translateY(-4px); opacity: 0; transition: transform .3s cubic-bezier(.2,.8,.2,1), opacity .25s; }
.${X}sp .${N}open .${N}mi { transform: none; opacity: 1; }
.${X}sp .${N}open .${N}mi:nth-child(2) { transition-delay: .05s; }
.${X}sp .${N}open .${N}mi:nth-child(3) { transition-delay: .1s; }
.${X}sp .${N}mi[aria-checked="true"]::after { content: "Standaard"; float: right; font-size: .72rem; color: var(--primary); }
.${X}sp .${N}hoofd, .${X}sp .${N}split-rij { max-width: 100%; }
/* 7 telefoon: onderbalk met indicatorlijn */
.${X}tel { width: 100%; max-width: 340px; margin: 0 auto; border: 1px solid var(--outline); border-radius: 22px; overflow: hidden; background: var(--surface-lowest); }
.${X}scherm { min-height: 108px; padding: 14px 16px; background: linear-gradient(180deg, #f7f9ff, #eef3ff); }
.${X}scherm p { margin: 0; }
.${X}nb { white-space: nowrap; }
.${X}scherm b { display: block; margin-bottom: 4px; color: var(--primary); }
.${X}pn { display: none; }
.${X}tel:has(.${N}o:nth-of-type(1) input:checked) .${X}pn-1, .${X}tel:has(.${N}o:nth-of-type(2) input:checked) .${X}pn-2, .${X}tel:has(.${N}o:nth-of-type(3) input:checked) .${X}pn-3, .${X}tel:has(.${N}o:nth-of-type(4) input:checked) .${X}pn-4, .${X}tel:has(.${N}o:nth-of-type(5) input:checked) .${X}pn-5 { display: block; animation: ${X}in .35s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
.${X}bal .${N}rij { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 0; width: 100%; padding: 0; border: 0; border-top: 1px solid var(--outline-variant); border-radius: 0; background: var(--surface-lowest); }
.${X}bal .${N}o { flex-direction: column; gap: 2px; min-height: 56px; padding: 6px 0; border-radius: 0; background: transparent !important; font-size: .68rem; letter-spacing: -.01em; color: var(--on-surface-variant); }
.${X}bal .${N}o:has(input:checked) { color: var(--primary); }
@media (max-width: 380px) { .${X}bal .${N}o { font-size: .6rem; letter-spacing: -.03em; } }
.${X}bal .${N}o:has(input:focus-visible) { outline-offset: -3px; }
.${X}bal .${N}groep { width: 100%; }
.${X}lijn { position: absolute; z-index: 1; top: 0; left: 0; width: 20%; height: 3px; border-radius: 0 0 3px 3px; background: var(--primary); transition: transform .35s cubic-bezier(.2,.8,.2,1); }
.${X}bal:has(.${N}o:nth-of-type(2) input:checked) .${X}lijn { transform: translateX(100%); }
.${X}bal:has(.${N}o:nth-of-type(3) input:checked) .${X}lijn { transform: translateX(200%); }
.${X}bal:has(.${N}o:nth-of-type(4) input:checked) .${X}lijn { transform: translateX(300%); }
.${X}bal:has(.${N}o:nth-of-type(5) input:checked) .${X}lijn { transform: translateX(400%); }
/* 8 live resultaat */
.${X}live .${N}rij { width: 100%; display: flex; }
.${X}res { display: none; margin-top: 10px; padding: 12px; border: 1px solid var(--info-rand); border-radius: 10px; background: var(--info-vlak); color: var(--info-tekst); font-size: .86rem; }
.${X}res strong { display: block; white-space: nowrap; margin-top: 2px; font-size: 1.15rem; font-variant-numeric: tabular-nums; color: var(--primary); }
.${X}live:has(.${N}o:nth-of-type(1) input:checked) .${X}r1, .${X}live:has(.${N}o:nth-of-type(2) input:checked) .${X}r2, .${X}live:has(.${N}o:nth-of-type(3) input:checked) .${X}r3 { display: block; animation: ${X}in .4s cubic-bezier(.2,.8,.2,1) both; }
@media (prefers-reduced-motion: reduce) { .${X}glans .${N}o:has(input:checked)::after { animation: none; }
  .${X}pil, .${X}vul, .${X}lijn, .${X}ico .${N}t, .${X}sp .${N}mi, .${X}meer .${N}k::before { transition: none; } .${X}res, .${X}scherm *, .${X}tl strong { animation: none !important; } }
`;

export const js = `(() => {
  const N = "${N}";
  // Bijhouden welke gesplitste knoppen open zijn: geen document-brede zoektocht bij elke klik.
  const geopend = new Set();
  const sluit = (s) => { geopend.delete(s); s.classList.remove(N + "open"); const p = s.querySelector("." + N + "pijl"); if (p) p.setAttribute("aria-expanded", "false"); };
  const open = (s) => { geopend.add(s); s.classList.add(N + "open"); const p = s.querySelector("." + N + "pijl"); if (p) p.setAttribute("aria-expanded", "true"); };
  document.querySelectorAll("[data-nw-kg-split]." + N + "open").forEach((s) => geopend.add(s));
  document.addEventListener("click", (e) => {
    const doel = e.target.closest ? e.target : e.target.parentElement;
    const pijl = doel && doel.closest("." + N + "pijl");
    const mi = doel && doel.closest("." + N + "mi");
    if (pijl) {
      const s = pijl.closest("[data-nw-kg-split]");
      const was = geopend.has(s);
      [...geopend].forEach(sluit);
      if (!was) { open(s); const eerste = s.querySelector("." + N + "mi"); if (eerste) eerste.focus({ preventScroll: true }); }
      return;
    }
    if (mi) {
      const s = mi.closest("[data-nw-kg-split]");
      s.querySelector("." + N + "hoofd").textContent = mi.textContent;
      s.querySelectorAll("." + N + "mi").forEach((m) => m.setAttribute("aria-checked", "false"));
      mi.setAttribute("aria-checked", "true");
      sluit(s); s.querySelector("." + N + "pijl").focus({ preventScroll: true });
      return;
    }
    if (!geopend.size) return;
    [...geopend].forEach((s) => { if (!s.contains(e.target)) sluit(s); });
  });
  document.addEventListener("keydown", (e) => {
    const s = e.target.closest && e.target.closest("[data-nw-kg-split]");
    if (!s) return;
    if (e.key === "Escape" && s.classList.contains(N + "open")) { sluit(s); s.querySelector("." + N + "pijl").focus({ preventScroll: true }); return; }
    const mis = [...s.querySelectorAll("." + N + "mi")];
    const i = mis.indexOf(document.activeElement);
    if (s.classList.contains(N + "open") && (e.key === "ArrowDown" || e.key === "ArrowUp") && i >= 0) {
      e.preventDefault(); mis[(i + (e.key === "ArrowDown" ? 1 : mis.length - 1)) % mis.length].focus({ preventScroll: true });
    }
    if (e.key === "ArrowDown" && e.target.closest("." + N + "pijl") && !s.classList.contains(N + "open")) { e.preventDefault(); open(s); mis[0].focus({ preventScroll: true }); }
  });
  // Meerkeuze met teller (variant): eigen wissel, geen data-im-wissel.
  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest("[data-nw-kg-meer] ." + N + "k");
    if (!k || k.disabled) return;
    k.setAttribute("aria-pressed", String(k.getAttribute("aria-pressed") !== "true"));
    const w = k.closest("[data-nw-kg-meer]");
    const n = w.querySelectorAll("." + N + "k[aria-pressed='true']").length, t = w.querySelectorAll("." + N + "k").length;
    const el = w.querySelector("[data-nw-kg-tl]");
    if (el) el.innerHTML = "<strong>" + n + "</strong> van " + t + " weergaven actief";
  });
})();`;

const per = [["m", "Maand"], ["k", "Kwartaal"], ["j", "Jaar"]];
const volgorde = (w) => `<div class="${X}vol">${w}</div>`;

export const sectie = {
  titel: "Knoppengroep en segmentknop",
  doel: "Eén keuze uit enkele opties die naast elkaar staan (Maand / Kwartaal / Jaar), meerdere weergaven aan of uit, of een gesplitste knop met een hoofdactie en extra acties. In de schermen nog los gebouwd in 49 bestanden met `aria-pressed` en 43 met `role=\"group\"` (o.a. apps/web/src/paginas/DrukwerkEditor.tsx, apps/web/src/paginas/ControleAnalysesPagina.tsx, apps/mobiel/src/AdministratieKiezer.tsx).",
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/Knoppengroep.tsx",
  exports: ["Knoppengroep", "Knoppenrij"],
  props: [
    ["label / labelZichtbaar", "ReactNode / boolean", "Verplichte groepsnaam via `aria-labelledby`; zichtbaar of alleen voor schermlezers."],
    ["opties", "{ waarde; label; icoon?; verborgenLabel?; uitgeschakeld? }[]", "De opties; `verborgenLabel` voor alleen een pictogram (tekst wordt `aria-label` en `title`)."],
    ["waarde / onWijzig", "string | null / (w) => void", "Eén keuze: `role=\"radiogroup\"` met `role=\"radio\"`, één tabstop, pijltoetsen, Home en End; uitgeschakelde opties worden overgeslagen."],
    ["meervoudig", "true + string[]", "Meerdere aan/uit: `role=\"group\"` met `aria-pressed` en een vinkje bij de gekozen opties."],
    ["grootte / volleBreedte", "'normaal' | 'compact' / boolean | 'telefoon'", "Aanraakdoel altijd 44 px; volle breedte altijd of alleen onder 520 px."],
    ["hulptekst / disabled", "ReactNode / boolean", "Uitleg onder de groep; alles uit."],
    ["Knoppenrij: label, uitlijning, children", "string / 'begin' | 'einde' | 'tussen'", "Een gewone groep losse knoppen met `role=\"group\"` en naam."],
  ],
  staten: [
    staat("Eén gekozen", kg("Weergave", per, { gekozen: "k" }), "Echte radiogroep: gekozen optie is gevuld (vorm en kleur), de rest blijft duidelijk klikbaar."),
    staat("Meerdere gekozen", mk("Toon in het overzicht", [["Facturen", true], ["Betalingen", true], ["Memoriaal", false]]), "Knoppen met `aria-pressed`; de gekozen knoppen dragen een vinkje, dus de stand blijkt niet alleen uit kleur."),
    staat("Alleen iconen", kg("Weergave", [["l", `<span class="${N}vh">Lijst</span>`, false, I.lijst, "Lijst"], ["r", `<span class="${N}vh">Raster</span>`, false, I.raster, "Raster"], ["k", `<span class="${N}vh">Kaarten</span>`, false, I.kaart, "Kaarten"]], { gekozen: "l" }), "Zonder zichtbare tekst: de naam staat als verborgen tekst en als `title` bij elke optie."),
    staat("Een optie uitgeschakeld", kg("Boekjaar", [["25", "2025"], ["26", "2026"], ["27", "2027 (nog niet geopend)", true]], { gekozen: "26" }), "Een uitgeschakelde optie wordt overgeslagen met de pijltoetsen; leg in het label uit waarom."),
    staat("Focus (toetsenbord)", kg("Weergave", per, { gekozen: "m", focus: "k" }), "Zichtbare ring van 3px om de optie waar de focus zit; pijltoetsen bewegen binnen de groep."),
    staat("Volle breedte, telefoon (320px)", `<div class="${N}tel ${N}resp">${kg("Weergave", per, { gekozen: "j", vol: true })}<div style="height:10px"></div>${split({ cls: N + "vol-t" })}</div>`, "Onder 520px vullen de opties de breedte met gelijke delen; ook de hoofdknop van de gesplitste knop vult de rij."),
    staat("Gesplitste knop, menu open", split({ open: true }), "De hoofdactie blijft één tik; de pijl opent extra acties in de stroom eronder (Escape sluit, pijl omlaag opent). Het menu kiest nooit zelf iets te boeken: elke actie is een opslagactie."),
  ],
  verbeterpunten: [
    "Eén component vervangt tientallen losse groepen met eigen `aria-pressed`-logica; radiogroep en meerkeuze volgen dan overal dezelfde toetsenbordregels.",
    "Aanraakdoel van 44px, zichtbare focus en het gedrag op 320px zitten standaard in het component, niet per scherm.",
    "De gesplitste knop krijgt één afgesproken menupatroon (aria-haspopup, aria-expanded, Escape), in plaats van varianten per pagina.",
  ],
};

export const varianten = [
  variant("Glijdende pil", volgorde(kg("Weergave", per, { gekozen: "k", pre: X, cls: X + "glij", voor: `<span class="${X}pil" aria-hidden="true"></span>` })), "Een witte pil schuift onder de gekozen optie; de radio's blijven de bron van waarheid en de pijltoetsen werken zoals bij een gewone radiogroep."),
  variant("Geordende schaal", volgorde(kg("Vooruitblik", [["1", "1 maand"], ["3", "3 maanden"], ["12", "12 maanden"]], { gekozen: "3", pre: X, cls: X + "schaal", voor: `<span class="${X}spoor" aria-hidden="true"></span><span class="${X}vul" aria-hidden="true"></span>` })), "Voor opties met een volgorde: de lijn vult tot de gekozen horizon en de stappen ervoor kleuren zacht mee."),
  variant("Glans en veeg", volgorde(kg("Periode", per, { gekozen: "m", pre: X, cls: X + "glans" }).replace(`<div class="${N}rij ${N}vol">`, `<div class="${N}rij ${N}vol" data-im-spot>`).replace(`<div class="${N}rij">`, `<div class="${N}rij" data-im-spot>`)), "Een lichtvlek volgt de aanwijzer en bij elke keuze veegt één zachte lichtstreep over de optie; zonder muis blijft alleen de zachte vulling."),
  variant("Icoon met uitklappend label", kg("Weergave", [["l", "Lijst", false, I.lijst], ["r", "Raster", false, I.raster], ["k", "Kaarten", false, I.kaart]], { gekozen: "l", pre: X, cls: X + "ico" }), "Alleen de gekozen optie toont zijn tekst; de andere zijn compact met een icoon. De naam blijft voor schermlezers altijd voorgelezen."),
  variant("Meerkeuze met teller", `<div class="${X}vol" data-nw-kg-meer>${mk("Toon in het overzicht", [["Facturen", true], ["Betalingen", true], ["Memoriaal", false], ["Bank", false]], { pre: X, cls: X + "meer", wissel: false, vol: true, na: `<p class="${X}tl" data-nw-kg-tl aria-live="polite"><strong>2</strong> van 4 weergaven actief</p>` })}</div>`, "Een vinkje schuift in bij elke gekozen knop en de teller eronder werkt bij; de teller wordt voorgelezen via `aria-live`."),
  variant("Gesplitste knop met zacht menu", `<div class="${X}sp ${X}vol">${split()}</div>`, "Het menu klapt in de stroom open en de acties glijden na elkaar in beeld; de gekozen actie wordt de nieuwe hoofdactie. Niets wordt verzonden of geboekt zonder bevestiging."),
  variant("Onderbalk op de telefoon", `<div class="${X}tel"><div class="${X}scherm" aria-live="polite"><p class="${X}pn ${X}pn-1"><b>Overzicht</b>Resultaat dit kwartaal: <span class="${X}nb">€&nbsp;12.450,00</span>.</p><p class="${X}pn ${X}pn-2"><b>Scannen</b>Maak een foto van een bon; de bureaubladapp ontvangt hem in de scaninbox.</p><p class="${X}pn ${X}pn-3"><b>Code</b>Uw code voor de tweede stap bij het inloggen.</p><p class="${X}pn ${X}pn-4"><b>Hub</b>Berichten van uw werkomgeving en uw accountant.</p><p class="${X}pn ${X}pn-5"><b>Meer</b>Instellingen en hulp.</p></div>${kg("Hoofdnavigatie", [["o", "Overzicht", false, I.raster], ["s", "Scannen", false, I.scan], ["c", "Code", false, I.sleutel], ["h", "Hub", false, I.hub], ["m", "Meer", false, I.meer]], { gekozen: "o", pre: X, cls: X + "bal", vh: true, vol: true, voor: `<span class="${X}lijn" aria-hidden="true"></span>` })}</div>`, "Dezelfde vijf plekken als de onderbalk van de metgezel-app (Overzicht, Scannen, Code, Hub, Meer): gelijke raakvlakken van minstens 56px en een lijn die naar de gekozen plek glijdt. De app boekt hier niets."),
  variant("Live resultaat", volgorde(kg("Btw-bedrag over", per, { gekozen: "k", pre: X, cls: X + "live", vol: true, na: `<div class="${X}res ${X}r1" aria-live="polite">Maand<strong>€ 1.840,25</strong></div><div class="${X}res ${X}r2" aria-live="polite">Kwartaal<strong>€ 5.520,75</strong></div><div class="${X}res ${X}r3" aria-live="polite">Jaar<strong>€ 21.100,00</strong></div>` })), "De keuze toont direct het bijbehorende voorbeeldbedrag; de cijfers komen uit de rekenkern, de groep kiest alleen de weergave."),
];
