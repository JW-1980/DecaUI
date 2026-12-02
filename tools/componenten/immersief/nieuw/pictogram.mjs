// Kandidaat-component Pictogram (maat en toegankelijkheid): zes sobere toestanden en acht immersieve varianten.
// Ontwerpverkenning (status ONTWERP), geen implementatie in packages/ui (CLAUDE.md §2.1, §4.12).
// Alle pictogrammen zijn eigen lijntekeningen in de vormtaal van de bestaande set (24x24, streek 2, ronde uiteinden);
// er zijn geen merk- of productlogo's. Vaste maten in px: 16, 18, 20 en 24.
import { variant, staat } from "../runtime.mjs";

const N = "nw-pictogram-";
const X = "im-x-pictogram-";

const P = {
  plus: '<path d="M12 5v14M5 12h14"/>',
  euro: '<path d="M18 7a7 7 0 100 10M4 10h10M4 14h10"/>',
  doc: '<path d="M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6"/>',
  klok: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  bel: '<path d="M18 8a6 6 0 00-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  vinkcirkel: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>',
  waarschuwing: '<path d="M12 3l10 18H2zM12 10v5M12 18h.01"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  fout: '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
  zoek: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  bank: '<path d="M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18"/>',
  kopieer: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 012-2h10"/>',
  scan: '<path d="M4 8V5a1 1 0 011-1h3M16 4h3a1 1 0 011 1v3M20 16v3a1 1 0 01-1 1h-3M8 20H5a1 1 0 01-1-1v-3M4 12h16"/>',
  voorstel: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/>',
  slot: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
  pijl: '<path d="M9 6l6 6-6 6"/>',
  btw: '<path d="M6 18L18 6"/><circle cx="7.5" cy="7.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/>',
};

// Decoratief: aria-hidden. Betekenisdragend: role="img" met aria-label (geen aria-hidden).
const ic = (n, m = 20, cls = "", extra = "") =>
  `<svg class="${N}i${cls ? " " + cls : ""}" viewBox="0 0 24 24" width="${m}" height="${m}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"${extra ? " " + extra : ""}>${P[n]}</svg>`;
const icl = (n, m, label, cls = "") =>
  `<svg class="${N}i${cls ? " " + cls : ""}" viewBox="0 0 24 24" width="${m}" height="${m}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${label}" focusable="false">${P[n]}</svg>`;

export const css = `
/* ---------- toestanden ---------- */
.${N}i { flex: none; display: inline-block; vertical-align: middle; }
.${N}demo { display: flex; flex-direction: column; gap: 12px; min-width: 0; }
.${N}rij { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; min-width: 0; }
.${N}tekst { min-width: 0; overflow-wrap: break-word; }
.${N}nw { white-space: nowrap; }
.${N}sr { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
.${N}tel { width: 100%; max-width: 320px; margin: 0; padding: 0; list-style: none; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface-lowest); overflow: hidden; }
.${N}tel li + li { border-top: 1px solid var(--outline-variant); }
.${N}telrij { display: flex; align-items: center; gap: 12px; min-height: 44px; padding: 6px 12px; font-size: .9rem; min-width: 0; }
.${N}telrij .${N}i { color: var(--primary); }
.${N}telrij .${N}pijl { margin-left: auto; color: var(--on-surface-variant); }
.${N}label { margin: 0 0 6px; font-size: .78rem; font-weight: 600; color: var(--on-surface-variant); }
.${N}kaartje { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); max-width: 100%; }
.${N}tabel { width: 100%; border-collapse: collapse; font-size: .85rem; }
.${N}tabel th, .${N}tabel td { padding: 8px 8px; border-bottom: 1px solid var(--outline-variant); text-align: left; vertical-align: middle; }
.${N}tabel th { background: var(--surface-low); font-size: .75rem; color: var(--on-surface-variant); }
.${N}tabel td .${N}i { margin-right: 6px; }
.${N}tabel .${N}bedrag, .${N}tabel th.${N}bedragkop { white-space: nowrap; font-variant-numeric: tabular-nums; text-align: right; }
.${N}maten { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 12px 18px; }
.${N}maat { display: flex; flex-direction: column; align-items: center; gap: 6px; min-width: 44px; font-size: .74rem; color: var(--on-surface-variant); }
.${N}maat span:first-child { display: grid; place-items: center; min-width: 32px; min-height: 32px; padding: 4px; border: 1px dashed var(--outline-variant); border-radius: 6px; color: var(--primary); }
.${N}status { display: flex; align-items: flex-start; gap: 10px; padding: 8px 12px; border: 1px solid; border-radius: 8px; font-size: .88rem; min-width: 0; }
.${N}status .${N}i { margin-top: 1px; }
.${N}status-succes { color: var(--succes-tekst); background: var(--succes-vlak); border-color: var(--succes-rand); }
.${N}status-aandacht { color: var(--aandacht-tekst); background: var(--aandacht-vlak); border-color: var(--aandacht-rand); }
.${N}status-kritiek { color: var(--kritiek-tekst); background: var(--kritiek-vlak); border-color: var(--kritiek-rand); }
.${N}status-info { color: var(--info-tekst); background: var(--info-vlak); border-color: var(--info-rand); }
.${N}demo .input-groep, .${N}groep { display: flex; align-items: stretch; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-low); overflow: hidden; min-width: 0; }
.${N}groep .${N}voor { display: inline-flex; align-items: center; padding: 0 12px; border-right: 1px solid var(--outline); background: var(--surface-container); color: var(--on-surface-variant); }
.${N}groep input { flex: 1; min-width: 0; min-height: 44px; padding: 0 12px; border: 0; background: transparent; color: var(--on-surface); font: inherit; }
.${N}groep:focus-within { outline: 2px solid var(--secondary); outline-offset: 1px; }
.${N}groep input:focus-visible { outline: none; }
.component:has(.${N}demo) .states { grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)) !important; }

/* ---------- varianten: gedeeld ---------- */
.${X}rij { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; min-width: 0; max-width: 100%; }
.${X}vak { width: 100%; min-width: 0; display: flex; flex-direction: column; gap: 12px; }
.${X}sr { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
.${X}btn { position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-width: 44px; min-height: 44px; padding: 0 14px; border: 1px solid var(--outline); border-radius: 8px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-weight: 600; cursor: pointer; transition: background-color .2s, border-color .2s, color .2s; }
.${X}btn:hover { background: var(--surface-low); }
.${X}btn:focus-visible, .${X}sw:focus-visible, .${X}range:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${X}btn[aria-pressed="true"] { background: var(--surface-container); border-color: #6f93ec; }
.${X}nw { white-space: nowrap; }

/* 1. maatkiezer */
.${X}maatbalk { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; border: 0; min-width: 0; }
.${X}maatbalk legend { padding: 0; margin-bottom: 6px; font-size: .78rem; font-weight: 600; color: var(--on-surface-variant); }
.${X}maatbalk .${X}btn { min-width: 52px; font-variant-numeric: tabular-nums; }
.${X}voorbeeld { display: flex; align-items: center; flex-wrap: wrap; gap: 8px 10px; min-height: 64px; padding: 10px 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: linear-gradient(180deg, #f8fbff, #fff); font-size: .95rem; }
.${X}omlijn { display: inline-grid; place-items: center; padding: 2px; border: 1px dashed #6f93ec; border-radius: 4px; background: rgba(0, 81, 213, .05); color: var(--primary); transition: background-color .25s; }
.${X}uitlees { margin: 0; font-size: .8rem; color: var(--on-surface-variant); font-variant-numeric: tabular-nums; }

/* 2. tekenende vinkjes */
.${X}teken { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(130px, 100%), 1fr)); gap: 10px; width: 100%; margin: 0; padding: 0; list-style: none; }
.${X}tekenrij { display: flex; align-items: center; gap: 10px; min-width: 0; padding: 10px; border: 1px solid; border-radius: 10px; font-size: .86rem; }
.${X}teken-succes { color: var(--succes-tekst); background: var(--succes-vlak); border-color: var(--succes-rand); }
.${X}teken-aandacht { color: var(--aandacht-tekst); background: var(--aandacht-vlak); border-color: var(--aandacht-rand); }
.${X}teken-kritiek { color: var(--kritiek-tekst); background: var(--kritiek-vlak); border-color: var(--kritiek-rand); }
.${X}teken-info { color: var(--info-tekst); background: var(--info-vlak); border-color: var(--info-rand); }
.${X}tekenrij svg { flex: none; }
.${X}tekenrij path, .${X}tekenrij circle { stroke-dasharray: 1; stroke-dashoffset: 0; }
.im-actief .${X}tekenrij path, .im-actief .${X}tekenrij circle { animation: ${X}teken 1s cubic-bezier(.2,.8,.2,1) both; }
.${X}tekenrij:nth-child(2) path, .${X}tekenrij:nth-child(2) circle { animation-delay: .15s !important; }
.${X}tekenrij:nth-child(3) path, .${X}tekenrij:nth-child(3) circle { animation-delay: .3s !important; }
.${X}tekenrij:nth-child(4) path, .${X}tekenrij:nth-child(4) circle { animation-delay: .45s !important; }
@keyframes ${X}teken { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }

/* 3. omlijnd of gevuld */
.${X}gevuld { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(120px, 100%), 1fr)); gap: 8px; width: 100%; }
.${X}gevuld .${X}btn { flex-direction: column; gap: 4px; padding: 8px 6px; min-height: 64px; font-size: .8rem; font-weight: 500; color: var(--on-surface-variant); }
.${X}gevuld .${X}btn svg { overflow: visible; }
.${X}gevuld .${X}btn svg path, .${X}gevuld .${X}btn svg circle, .${X}gevuld .${X}btn svg rect { fill: currentColor; fill-opacity: 0; transition: fill-opacity .3s cubic-bezier(.2,.8,.2,1); }
.${X}gevuld .${X}btn[aria-checked="true"] { color: var(--primary); background: var(--surface-container); border-color: #6f93ec; }
.${X}gevuld .${X}btn[aria-checked="true"] svg path, .${X}gevuld .${X}btn[aria-checked="true"] svg circle, .${X}gevuld .${X}btn[aria-checked="true"] svg rect { fill-opacity: .16; }

/* 4. streekdikte */
.${X}dikte { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.${X}dikte label { font-size: .82rem; font-weight: 600; }
.${X}range { width: 100%; min-height: 44px; margin: 0; accent-color: var(--secondary); }
.${X}dikterij { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 14px 20px; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 10px; color: var(--primary); background: var(--surface-lowest); }
.${X}dikterij svg { stroke-width: var(--dikte, 2); transition: stroke-width .15s; }
.${X}dikterij span { display: flex; flex-direction: column; align-items: center; gap: 4px; font-size: .72rem; color: var(--on-surface-variant); }
.${X}norm { margin: 0; font-size: .78rem; color: var(--on-surface-variant); }

/* 5. pictogramwissel in een tekstregel */
.${X}regel { display: flex; align-items: center; gap: 10px; margin: 0; min-width: 0; font-size: .95rem; }
.${X}regel .${X}t5 { min-width: 0; overflow-wrap: anywhere; }
.${X}glyph { position: relative; width: 20px; height: 20px; flex: none; color: var(--on-surface-variant); }
.${X}glyph svg { position: absolute; inset: 0; transition: transform .35s cubic-bezier(.2,.8,.2,1), opacity .25s; }
.${X}g-ok { opacity: 0; transform: scale(.4) rotate(-40deg); color: var(--succes-tekst); }
.${X}regel.${X}klaar .${X}g-kop { opacity: 0; transform: scale(.4) rotate(40deg); }
.${X}regel.${X}klaar .${X}g-ok { opacity: 1; transform: none; }
.${X}live { margin: 0; min-height: 1.3em; font-size: .8rem; color: var(--on-surface-variant); }

/* 6. inspecteur */
.${X}insp { display: flex; align-items: center; gap: 10px; font-size: .85rem; }
.${X}sw { position: relative; flex: none; width: 52px; height: 30px; padding: 0; border: 1px solid var(--outline); border-radius: 999px; background: var(--surface-high); cursor: pointer; transition: background-color .25s; }
.${X}sw::before { content: ""; position: absolute; top: 3px; left: 3px; width: 22px; height: 22px; border-radius: 50%; background: #fff; box-shadow: 0 1px 2px rgba(11, 28, 48, .3); transition: transform .25s cubic-bezier(.2,.8,.2,1); }
.${X}sw::after { content: ""; position: absolute; inset: -8px -2px; }
.${X}sw[aria-checked="true"] { background: var(--secondary); border-color: var(--secondary); }
.${X}sw[aria-checked="true"]::before { transform: translateX(22px); }
.${X}inspkaart { display: flex; flex-direction: column; gap: 10px; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); width: 100%; max-width: 100%; }
.${X}inspregel { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; min-width: 0; font-size: .9rem; }
.${X}tag { display: none; padding: 1px 8px; border-radius: 999px; border: 1px solid; font-size: .7rem; font-weight: 700; white-space: nowrap; }
.${X}tag-deco { color: var(--on-surface-variant); background: var(--surface-low); border-color: var(--outline-variant); }
.${X}tag-label { color: var(--succes-tekst); background: var(--succes-vlak); border-color: var(--succes-rand); }
.${X}insp-aan .${X}tag { display: inline-block; animation: ${X}in .35s cubic-bezier(.2,.8,.2,1) both; }
.${X}insp-aan .${X}i { filter: drop-shadow(0 0 0 transparent); outline: 1px dashed #6f93ec; outline-offset: 3px; border-radius: 4px; }
@keyframes ${X}in { from { opacity: 0; transform: translateY(3px); } to { opacity: 1; transform: none; } }

/* 7. gestaffelde statusreeks */
.${X}reeks { position: relative; display: flex; flex-direction: column; gap: 14px; width: 100%; margin: 0; padding: 0; list-style: none; }
.${X}reeks::before { content: ""; position: absolute; left: 17px; top: 18px; bottom: 18px; width: 2px; background: var(--outline-variant); }
.${X}reeks::after { content: ""; position: absolute; left: 17px; top: 18px; bottom: 18px; width: 2px; background: linear-gradient(180deg, #316bf3, #0051d5); transform-origin: top; transform: scaleY(.62); }
.im-actief .${X}reeks::after { animation: ${X}groei 1.2s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}groei { from { transform: scaleY(0); } to { transform: scaleY(.62); } }
.${X}stap { position: relative; display: flex; align-items: center; gap: 12px; min-width: 0; min-height: 36px; }
.${X}punt { position: relative; z-index: 1; flex: none; display: grid; place-items: center; width: 36px; height: 36px; border: 2px solid var(--outline-variant); border-radius: 50%; background: var(--surface-lowest); color: var(--on-surface-variant); }
.${X}stap-klaar .${X}punt { border-color: #316bf3; color: var(--primary); background: var(--surface-low); }
.${X}stap-nu .${X}punt { border-color: var(--secondary); color: #fff; background: var(--secondary); }
.im-actief .${X}stap .${X}punt { animation: ${X}pop .5s cubic-bezier(.2,.8,.2,1) both; }
.im-actief .${X}stap:nth-child(2) .${X}punt { animation-delay: .2s; }
.im-actief .${X}stap:nth-child(3) .${X}punt { animation-delay: .4s; }
.im-actief .${X}stap:nth-child(4) .${X}punt { animation-delay: .6s; }
@keyframes ${X}pop { from { opacity: 0; transform: scale(.6); } to { opacity: 1; transform: none; } }
.${X}stap b { display: block; font-size: .9rem; }
.${X}stap small { display: block; color: var(--on-surface-variant); font-size: .78rem; overflow-wrap: anywhere; }

/* 8. statusstip op een los pictogram */
.${X}regels { display: flex; flex-direction: column; gap: 14px; width: 100%; margin: 0; padding: 0; list-style: none; }
.${X}item { display: flex; align-items: center; gap: 12px; min-width: 0; font-size: .92rem; }
.${X}drager { position: relative; flex: none; display: grid; place-items: center; width: 32px; height: 32px; color: var(--primary); }
.${X}stip { position: absolute; right: -4px; top: -4px; display: grid; place-items: center; width: 16px; height: 16px; border: 2px solid var(--surface-lowest); border-radius: 50%; color: #fff; }
.${X}stip svg { stroke-width: 3; }
.${X}stip-ok { background: #047857; }
.${X}stip-let { background: #b45309; }
.${X}stip-info { background: #0051d5; }
.im-actief .${X}stip { animation: ${X}pop .45s cubic-bezier(.2,.8,.2,1) both; }
.im-actief .${X}regels li:nth-child(2) .${X}stip { animation-delay: .15s; }
.im-actief .${X}regels li:nth-child(3) .${X}stip { animation-delay: .3s; }
.${X}item .${X}t { flex: 1 1 0; min-width: 0; overflow-wrap: anywhere; }

@media (prefers-reduced-motion: reduce) {
  .${X}glyph svg, .${X}gevuld .${X}btn svg path, .${X}sw, .${X}sw::before { transition: none; }
}
`;

export const js = `(() => {
  // 1. maatkiezer
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-nw-pg-maat]");
    if (!b) return;
    const fig = b.closest("figure"); if (!fig) return;
    const m = b.dataset.nwPgMaat;
    fig.querySelectorAll("[data-nw-pg-maat]").forEach((k) => k.setAttribute("aria-pressed", String(k === b)));
    fig.querySelectorAll("[data-nw-pg-doel]").forEach((s) => { s.setAttribute("width", m); s.setAttribute("height", m); });
    const u = fig.querySelector("[data-nw-pg-uitlees]"); if (u) u.textContent = "Maat: " + m + " px";
  });
  // 4. streekdikte
  document.addEventListener("input", (e) => {
    const r = e.target.closest && e.target.closest("[data-nw-pg-dikte]");
    if (!r) return;
    const fig = r.closest("figure"); if (!fig) return;
    const v = Number(r.value);
    fig.querySelectorAll("[data-nw-pg-rij]").forEach((rij) => rij.style.setProperty("--dikte", String(v)));
    const u = fig.querySelector("[data-nw-pg-dikte-uit]");
    if (u) u.textContent = v.toFixed(1).replace(".", ",") + (v === 2 ? " (standaard)" : "");
  });
  // 3. enkelvoudige keuze (radiogroup met pijltjestoetsen)
  const kies = (b) => {
    const g = b.closest("[data-nw-pg-groep]");
    g.querySelectorAll("[role=radio]").forEach((k) => { k.setAttribute("aria-checked", String(k === b)); k.tabIndex = k === b ? 0 : -1; });
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-nw-pg-groep] [role=radio]");
    if (b) kies(b);
  });
  document.addEventListener("keydown", (e) => {
    const b = e.target.closest && e.target.closest("[data-nw-pg-groep] [role=radio]");
    if (!b) return;
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    const alle = [...b.closest("[data-nw-pg-groep]").querySelectorAll("[role=radio]")];
    const n = alle[(alle.indexOf(b) + d + alle.length) % alle.length];
    kies(n); n.focus();
  });
  // 5. pictogramwissel in een tekstregel
  const wissel = (b, klaar) => {
    const fig = b.closest("figure"); if (!fig) return;
    b.setAttribute("aria-pressed", String(klaar));
    const regel = fig.querySelector("[data-nw-pg-regel]");
    regel.classList.toggle("im-x-pictogram-klaar", klaar);
    regel.querySelector("[data-nw-pg-regeltekst]").textContent = klaar ? "Factuur 2026-0142 is betaald." : "Factuur 2026-0142 wacht op betaling.";
    b.querySelector("[data-nw-pg-knoptekst]").textContent = klaar ? "Weer op open zetten" : "Markeer als betaald";
    const l = fig.querySelector("[data-nw-pg-live]"); if (l) l.textContent = klaar ? "Weergave: betaald (voorbeeld, er wordt niets geboekt)." : "Weergave: open.";
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-nw-pg-wissel]");
    if (b) { wissel(b, b.getAttribute("aria-pressed") !== "true"); return; }
    // 6. inspecteur
    const sw = e.target.closest && e.target.closest("[data-nw-pg-insp]");
    if (sw) {
      const aan = sw.getAttribute("aria-checked") !== "true";
      sw.setAttribute("aria-checked", String(aan));
      sw.closest("figure").querySelector("[data-nw-pg-inspdoel]").classList.toggle("im-x-pictogram-insp-aan", aan);
    }
  });
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll("[data-nw-pg-wissel]").forEach((b) => wissel(b, false));
  });
})();`;

const btnTekst = (n, t, cls = "btn btn-secondary") => `<button type="button" class="${cls}">${ic(n, 20)}<span>${t}</span></button>`;

export const sectie = {
  titel: "Pictogram (maat en toegankelijkheid)",
  doel: "Een lijnpictogram met een vaste maat (16, 18, 20 of 24 px) en één vaste regel: decoratief is `aria-hidden`, betekenisdragend heeft een toegankelijke naam. Nog geen component in packages/ui; nu importeren 488 bestanden lucide-react direct (482 daarvan met een eigen `size`, waarden van 12 tot 48; telling: bestanden met een import uit lucide-react, zonder node_modules en dist) en heeft Blade drie pictogramsystemen (`server/chat/resources/views/beheer/partials/icoon.blade.php`, 45 bestanden). Voorbeelden: `apps/web/src/app/frame/Bovenbalk.tsx`, `packages/ui/src/componenten/Knop.tsx`. Het onderscheidt zich van de pictogramknop (bedienbaar, eigen sectie) en van het pictogramvlak in lijst en kaart.",
  props: [
    ["naam", "string | ReactNode", "Welk pictogram; een naam uit de vaste set of een eigen lijntekening (24x24, streek 2). Geen merk- of productlogo's."],
    ["maat", "16 | 18 | 20 | 24", "Vaste maat in px; voorstel: standaard 20 (nu 16 in Knop, 18 in de bovenbalk). Schaalt niet mee met het venster."],
    ["label", "string", "Zonder label is het pictogram decoratief (`aria-hidden`, niet focusbaar); met label `role=\"img\"` en `aria-label`."],
    ["kleur", "currentColor", "Neemt de tekstkleur over; een statuskleur komt van de omliggende tekst, nooit als enige drager van betekenis."],
  ],
  staten: [
    staat(
      "Decoratief naast tekst",
      `<div class="${N}demo"><div class="${N}rij">${btnTekst("plus", "Nieuwe factuur")}${btnTekst("scan", "Bon scannen")}</div><ul class="${N}tel" aria-label="Voorbeeld op een telefoon (320 px)"><li class="${N}telrij">${ic("doc", 20)}<span class="${N}tekst">Facturen</span>${ic("pijl", 16, N + "pijl")}</li><li class="${N}telrij">${ic("bank", 20)}<span class="${N}tekst">Bankmutaties</span>${ic("pijl", 16, N + "pijl")}</li><li class="${N}telrij">${ic("btw", 20)}<span class="${N}tekst">Btw-aangifte</span>${ic("pijl", 16, N + "pijl")}</li></ul></div>`,
      "De tekst zegt al wat het is, dus het pictogram is `aria-hidden=\"true\"` en niet focusbaar. De knop blijft 44 px hoog; het pictogram is 20 px en erft de kleur."
    ),
    staat(
      "Betekenisdragend met label",
      `<div class="${N}demo"><div class="${N}rij"><span class="${N}kaartje">${icl("vinkcirkel", 20, "Betaald", N + "ok")}<span class="${N}tekst">Factuur 2026-0142</span></span><span class="${N}kaartje">${icl("waarschuwing", 20, "Let op: btw-nummer ontbreekt")}<span class="${N}tekst">Klant Vos Installatie</span></span></div><p class="note">Hier staat het pictogram als enige aanwijzing van de status. Het heeft <code>role="img"</code> en een <code>aria-label</code>; een schermlezer zegt dus "Betaald" of "Let op: btw-nummer ontbreekt".</p></div>`,
      "Alleen een pictogram dat iets zegt dat nergens anders staat, krijgt een label. Staat de betekenis ook in zichtbare tekst, dan blijft het decoratief."
    ),
    staat(
      "Klein (16)",
      `<div class="${N}demo"><table class="${N}tabel"><thead><tr><th scope="col">Document</th><th scope="col" class="${N}bedragkop">Bedrag</th></tr></thead><tbody><tr><td><span class="${N}nw">${ic("doc", 16)}Factuur 0142</span></td><td class="${N}bedrag">€ 1.210,00</td></tr><tr><td><span class="${N}nw">${ic("doc", 16)}Factuur 0143</span></td><td class="${N}bedrag">€ 348,50</td></tr></tbody></table><div class="${N}rij"><span class="badge badge-succes">${ic("check", 16)}Betaald</span><span class="badge badge-aandacht">${ic("klok", 16)}Open</span></div></div>`,
      "16 px voor lopende tekst van 14 tot 15 px: tabelcellen, badges en uitlegregels. Kleiner (12 tot 14) is niet in de vaste maten opgenomen."
    ),
    staat(
      "Standaard (20)",
      `<div class="${N}demo"><div class="${N}groep"><span class="${N}voor">${ic("zoek", 20)}</span><label class="${N}sr" for="nw-pictogram-zoek">Zoek een factuur</label><input id="nw-pictogram-zoek" type="text" placeholder="Zoek een factuur"></div><div class="${N}rij">${btnTekst("kopieer", "IBAN kopiëren")}<button type="button" class="btn btn-secondary">${ic("slot", 20)}<span>Vergrendelen</span></button></div></div>`,
      "Voorstel: 20 px als standaard in knoppen, velden en navigatie. Nu gebruikt Knop 16 en de bovenbalk 18 (`size={16}` komt ruim 1250 keer voor, `size={20}` ruim 470 keer). Het pictogram in het veld is decoratief; het veld heeft zijn eigen zichtbare of verborgen label."
    ),
    staat(
      "In een statuskleur",
      `<div class="${N}demo"><div class="${N}status ${N}status-succes">${ic("vinkcirkel", 20)}<span class="${N}tekst"><strong>Verwerkt.</strong> De boeking is vastgelegd.</span></div><div class="${N}status ${N}status-aandacht">${ic("waarschuwing", 20)}<span class="${N}tekst"><strong>Controleer.</strong> Het factuurtotaal wijkt af.</span></div><div class="${N}status ${N}status-kritiek">${ic("fout", 20)}<span class="${N}tekst"><strong>Mislukt.</strong> De bank is niet bereikbaar.</span></div><div class="${N}status ${N}status-info">${ic("voorstel", 20)}<span class="${N}tekst"><strong>Voorstel.</strong> Wacht op uw akkoord.</span></div></div>`,
      "De kleur komt via `currentColor` van de tekst, en het woord (Verwerkt, Controleer, Mislukt, Voorstel) draagt de betekenis. Kleur is nooit de enige drager."
    ),
    staat(
      "De vier maten naast elkaar",
      `<div class="${N}demo"><div class="${N}maten">${[16, 18, 20, 24].map((m) => `<div class="${N}maat"><span>${ic("euro", m)}</span><span>${m} px</span></div>`).join("")}</div><p class="note">De streekdikte blijft 2 in alle maten; alleen het vak schaalt. Op 320 px staan de maten gewoon onder elkaar waar de breedte tekortkomt.</p></div>`,
      "Voorstel: vier vaste maten in plaats van twintig losse waarden (nu `size` 12 tot 48). 24 px is voor lege toestanden en kopjes. 14 px (544 keer) en 22 px (154 keer) vragen bij het migreren een keuze."
    ),
  ],
  verbeterpunten: [
    "Voorstel: één Pictogram-component met vier vaste maten vervangt de twintig losse `size`-waarden (12 tot 48) in 482 bestanden en maakt een afwijkende maat zichtbaar in review; 14 en 22 px vragen daarbij een keuze.",
    "Voorstel: de regel decoratief of betekenisdragend zit in het component: zonder `label` wordt het automatisch `aria-hidden`, met `label` `role=\"img\"`. Nu is dat per plek handwerk en niet overal nagelopen.",
    "Voorstel: één set en één tekenstijl (24x24, streek 2) voor web en Blade; drie pictogramsystemen in Blade zakken terug naar één, en merk- of productlogo's worden geen pictogram.",
  ],
};

const rijnaam = (n) => ({ doc: "Facturen", bank: "Bank", btw: "Btw", scan: "Scannen" })[n];

export const varianten = [
  // 1
  variant(
    "Maatkiezer met meetkader",
    `<div class="${X}vak"><fieldset class="${X}maatbalk"><legend>Kies een maat</legend>${[16, 18, 20, 24].map((m) => `<button type="button" class="${X}btn" data-nw-pg-maat="${m}" aria-pressed="${m === 20}">${m}</button>`).join("")}</fieldset><div class="${X}voorbeeld"><span class="${X}omlijn">${ic("doc", 20, "", "data-nw-pg-doel")}</span><span>Factuur 2026-0142 &middot; <span class="${X}nw">€ 1.210,00</span></span></div><p class="${X}uitlees" data-nw-pg-uitlees aria-live="polite">Maat: 20 px</p></div>`,
    "Tik op een maat en het pictogram krijgt direct die maat; het stippelkader toont het echte vak van het pictogram naast de tekst. Voor wie de vaste maten wil leren zien."
  ),
  // 2
  variant(
    "Tekenende statuspictogrammen",
    `<ul class="${X}teken">${[
      ["vinkcirkel", "Verwerkt", "succes"],
      ["waarschuwing", "Controleer", "aandacht"],
      ["fout", "Mislukt", "kritiek"],
      ["info", "Let op", "info"],
    ]
      .map(([n, t, s]) => `<li class="${X}tekenrij ${X}teken-${s}">${ic(n, 24).replaceAll("<path ", '<path pathLength="1" ').replaceAll("<circle ", '<circle pathLength="1" ')}<span>${t}</span></li>`)
      .join("")}</ul>`,
    "De lijn van elk pictogram tekent zich één keer, licht gestaffeld, zodra de reeks in beeld komt. Het woord staat er al; de beweging is alleen een accent."
  ),
  // 3
  variant(
    "Omlijnd en gevuld bij selectie",
    `<div class="${X}gevuld" role="radiogroup" aria-label="Onderdeel" data-nw-pg-groep>${["doc", "bank", "btw", "scan"]
      .map((n, i) => `<button type="button" role="radio" class="${X}btn" aria-checked="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${ic(n, 24)}<span>${rijnaam(n)}</span></button>`)
      .join("")}</div>`,
    "Een enkelvoudige keuze (`radiogroup`, pijltjestoetsen): alleen het gekozen onderdeel krijgt een zachte vulling, de rest blijft omlijnd. De keuze staat ook in `aria-checked` en in de kleur van het label, niet alleen in de vulling."
  ),
  // 4
  variant(
    "Streekdikte-schuif",
    `<div class="${X}vak"><div class="${X}dikte"><label for="im-x-pictogram-dikte">Streekdikte: <span data-nw-pg-dikte-uit>2,0 (standaard)</span></label><input id="im-x-pictogram-dikte" class="${X}range" type="range" min="1" max="3" step="0.5" value="2" data-nw-pg-dikte></div><div class="${X}dikterij" data-nw-pg-rij>${[16, 18, 20, 24].map((m) => `<span>${ic("klok", m)}${m}</span>`).join("")}</div><p class="${X}norm">Alleen om te verkennen: in het product is de streek altijd 2.</p></div>`,
    "Schuif om te zien hoe dun of dik de vier maten worden. Bij 16 px wordt een streek van 1 al fragiel; daarom ligt de dikte vast op 2."
  ),
  // 5
  variant(
    "Pictogramwissel in een tekstregel",
    `<div class="${X}vak"><p class="${X}regel" data-nw-pg-regel><span class="${X}glyph">${ic("klok", 20, X + "g-kop")}${ic("check", 20, X + "g-ok")}</span><span class="${X}t5" data-nw-pg-regeltekst>Factuur 2026-0142 wacht op betaling.</span></p><div class="${X}rij"><button type="button" class="${X}btn" aria-pressed="false" data-nw-pg-wissel><span data-nw-pg-knoptekst>Markeer als betaald</span></button></div><p class="${X}live" data-nw-pg-live aria-live="polite"></p></div>`,
    "Het pictogram vooraan een gewone tekstregel wisselt mee met de zin: klok wordt vinkje. De tekst en de melding voor schermlezers zeggen hetzelfde; de wissel is alleen een weergave-voorbeeld en boekt niets."
  ),
  // 6
  variant(
    "Naamcontrole per pictogram",
    `<div class="${X}vak"><div class="${X}insp"><button type="button" role="switch" class="${X}sw" aria-checked="false" aria-labelledby="im-x-pictogram-insp-l" data-nw-pg-insp></button><span id="im-x-pictogram-insp-l">Toon de toegankelijke namen</span></div><div class="${X}inspkaart" data-nw-pg-inspdoel><div class="${X}inspregel">${ic("doc", 20)}<span>Factuur 2026-0142</span><span class="${X}tag ${X}tag-deco">aria-hidden</span></div><div class="${X}inspregel">${icl("vinkcirkel", 20, "Betaald")}<span>Factuur 2026-0143</span><span class="${X}tag ${X}tag-label">label: Betaald</span></div><div class="${X}inspregel">${icl("waarschuwing", 20, "Let op: btw-nummer ontbreekt")}<span>Klant Vos Installatie</span><span class="${X}tag ${X}tag-label">label: Let op: btw-nummer ontbreekt</span></div></div></div>`,
    "Een schakelaar laat per pictogram zien of het decoratief is of een naam heeft. Handig bij review: een betekenisdragend pictogram zonder naam valt dan meteen op."
  ),
  // 7
  variant(
    "Gestaffelde statusreeks",
    `<ol class="${X}reeks">${[
      ["scan", "Gescand", "Bon van vandaag, 10:42", "klaar"],
      ["doc", "Herkend", "Leverancier en datum gelezen", "klaar"],
      ["voorstel", "Voorstel klaar", "De rekenkern heeft het totaal gecontroleerd", "nu"],
      ["check", "Wacht op uw akkoord", "Er wordt niets geboekt zonder akkoord", ""],
    ]
      .map(([n, t, k, s]) => `<li class="${X}stap${s ? " " + X + "stap-" + s : ""}"${s === "nu" ? ' aria-current="step"' : ""}><span class="${X}punt">${ic(n, 20)}</span><span class="${X}tekst"><b>${t}</b><small>${k}</small></span></li>`)
      .join("")}</ol>`,
    "Vier stappen met een pictogram per stap; de lijn groeit tot de huidige stap en de punten verschijnen na elkaar. Het woord en `aria-current` dragen de betekenis, niet de kleur."
  ),
  // 8
  variant(
    "Pictogram met statusstip",
    `<ul class="${X}regels">${[
      ["doc", "check", "ok", "Factuur 0142 is betaald.", "Document, betaald"],
      ["doc", "waarschuwing", "let", "Bij factuur 0143 ontbreekt het btw-nummer.", "Document, let op: btw-nummer ontbreekt"],
      ["bank", "voorstel", "info", "Voor de bankmutatie van 12 november ligt een voorstel klaar.", "Bankmutatie, voorstel wacht op akkoord"],
    ]
      .map(([n, s, k, t, lab]) => `<li class="${X}item"><span class="${X}drager" role="img" aria-label="${lab}">${ic(n, 24)}<span class="${X}stip ${X}stip-${k}">${ic(s, 10)}</span></span><span class="${X}t">${t}</span></li>`)
      .join("")}</ul>`,
    "Een klein stipje met eigen symbool op een los pictogram voor een zin; het pictogram is één `role=\"img\"` met een volledige naam. De status staat ook in de zin zelf, dus de stip is aanvulling."
  ),
];
