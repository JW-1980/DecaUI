// Kandidaat-component Hulpklassen voor tekst en zichtbaarheid: zeven toestanden en acht immersieve varianten.
// Ontwerp, geen implementatie in packages/ui (CLAUDE.md §2.1). Alleen opacity, transform en (eenmalig, op een klein
// vlak) de hoogte bewegen; niets loopt eindeloos. Alle voorbeeldgegevens zijn verzonnen; bedragen in gehele centen.
import { variant, staat } from "../runtime.mjs";

const N = "nw-hulpklassen";
const X = "im-x-hulpklassen";

// Bedrag uit gehele centen (I1): geen floating point.
const eur = (c) => {
  const neg = c < 0;
  const a = Math.abs(c);
  const hele = String(Math.floor(a / 100)).replace(/\B(?=(\d{3})+$)/g, ".");
  const cent = String(a % 100).padStart(2, "0");
  return `${neg ? "-" : ""}€ ${hele},${cent}`;
};

const LANG = "Onderhoudscontract kantoorpand, jaarfactuur inclusief storingsdienst buiten kantooruren en reiskosten";
const TOELICHTING =
  "Deze factuur is een jaarfactuur voor het onderhoudscontract van het kantoorpand. Daarin zitten de reguliere servicebeurten, de storingsdienst buiten kantooruren en de reiskosten van de monteur. Controleer vóór het akkoord of de meterstanden kloppen met de opgave van de leverancier en of de looptijd van het contract nog aansluit op de planning van de verhuizing in het voorjaar.";

const SV = {
  prullen: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6",
  bel: "M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4",
  vink: "M5 12.5l4.5 4.5L19 7.5",
  doc: "M6 2h8l5 5v15H6zM14 2v5h5",
  zoek: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5",
  pijl: "M6 9l6 6 6-6",
  print: "M7 9V3h10v6M6 17H4v-7h16v7h-2M7 14h10v7H7z",
};
const ic = (n, k = "") => `<svg class="${N}-i${k}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${SV[n]}"/></svg>`;

const bonSvg = `<svg viewBox="0 0 160 90" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice"><rect width="160" height="90" fill="#e8eeff"/><rect x="52" y="8" width="56" height="74" rx="4" fill="#fff" stroke="#b9c7f2"/><path d="M60 22h40M60 32h40M60 42h28M60 56h40" stroke="#7d97e6" stroke-width="3" stroke-linecap="round"/><path d="M60 68h22" stroke="#316bf3" stroke-width="4" stroke-linecap="round"/></svg>`;
const logoSvg = `<svg viewBox="0 0 90 90" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice"><rect width="90" height="90" fill="#eef2ff"/><circle cx="45" cy="45" r="24" fill="#fff" stroke="#b9c7f2"/><path d="M33 47l8 8 16-18" fill="none" stroke="#316bf3" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

export const css = `
.${N}-sr { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
.${N}-sr-focus:not(:focus):not(:focus-within) { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
.${N}-i { width: 20px; height: 20px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.${N}-kader { position: relative; min-width: 0; max-width: 100%; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); padding: 12px; }
.${N}-kader > h4, .${N}-kop { margin: 0 0 8px; font-size: .8rem; font-weight: 700; color: var(--on-surface-variant); }
.${N}-rij { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; min-width: 0; }
.${N}-knop { position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-width: 44px; min-height: 44px; padding: 0 10px; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-weight: 600; cursor: pointer; }
.${N}-knop:hover { background: var(--surface-low); }
.${N}-knop:focus-visible, .${N}-trunc:focus-visible, .${N}-skip:focus-visible, .${N}-doel:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${N}-lees { margin: 10px 0 0; padding: 8px 10px; border: 1px dashed var(--outline); border-radius: 8px; background: var(--surface-low); font-size: .82rem; color: var(--on-surface); overflow-wrap: anywhere; }
.${N}-lees b { color: var(--primary); }
.${N}-meld { position: relative; display: inline-flex; }
.${N}-meld .${N}-tel { position: absolute; top: 2px; right: 2px; min-width: 18px; height: 18px; padding: 0 4px; border-radius: 9px; background: var(--primary); color: var(--on-primary); font-size: .7rem; font-weight: 700; line-height: 18px; text-align: center; }
.${N}-skip { display: inline-flex; align-items: center; min-height: 44px; padding: 0 14px; border-radius: 6px; background: var(--primary); color: var(--on-primary); font-weight: 600; text-decoration: none; }
.${N}-balk { display: flex; align-items: center; gap: 10px; min-height: 44px; padding: 6px 10px; margin-bottom: 8px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); font-size: .85rem; }
.${N}-balk > span { min-width: 0; overflow-wrap: anywhere; }
.${N}-hoofd { margin: 0; padding: 10px; border: 1px dashed var(--outline-variant); border-radius: 8px; font-size: .85rem; color: var(--on-surface-variant); }
.${N}-doel:focus { background: var(--info-vlak); }
.${N}-kbd { display: inline-block; padding: 1px 6px; border: 1px solid var(--outline); border-bottom-width: 2px; border-radius: 4px; background: var(--surface-lowest); font: inherit; font-size: .75rem; font-weight: 600; }
.${N}-lijst { list-style: none; margin: 0; padding: 0; }
.${N}-lijst > li { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 4px 12px; align-items: center; min-width: 0; padding: 6px 0; border-top: 1px solid var(--outline-variant); }
.${N}-lijst > li:first-child { border-top: 0; }
.${N}-trunc { display: block; max-width: 100%; min-width: 0; min-height: 44px; padding: 0; margin: 0; border: 0; background: transparent; color: var(--on-surface); font: inherit; text-align: left; line-height: 44px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; cursor: default; border-radius: 4px; }
.${N}-trunc:focus { white-space: normal; line-height: 1.4; padding: 10px 0; overflow: visible; text-overflow: clip; overflow-wrap: anywhere; background: var(--surface-low); }
.${N}-bedrag { white-space: nowrap; font-variant-numeric: tabular-nums; font-weight: 600; text-align: right; }
.${N}-vast { grid-column: 1 / -1; display: flex; flex-wrap: wrap; gap: 4px 10px; font-size: .78rem; color: var(--on-surface-variant); }
.${N}-vast span { white-space: nowrap; }
.${N}-clamp3 { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; line-clamp: 3; overflow: hidden; margin: 0; line-height: 1.5; font-size: .88rem; overflow-wrap: break-word; }
.${N}-clamp3.${N}-open { display: block; -webkit-line-clamp: unset; line-clamp: unset; }
.${N}-meer { margin-top: 4px; }
.${N}-ratio { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); gap: 10px; align-items: start; }
.${N}-ratio > div { min-width: 0; }
.${N}-kaderbeeld { overflow: hidden; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); }
.${N}-kaderbeeld svg { display: block; width: 100%; height: 100%; }
.${N}-r169 { aspect-ratio: 16 / 9; }
.${N}-r11 { aspect-ratio: 1 / 1; }
.${N}-bijschrift { display: block; margin-top: 4px; font-size: .75rem; color: var(--on-surface-variant); }
.${N}-breek { display: grid; gap: 8px; margin: 0; }
.${N}-breek > div { min-width: 0; padding: 8px 10px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); }
.${N}-breek dt { margin: 0 0 2px; font-size: .74rem; font-weight: 700; color: var(--on-surface-variant); }
.${N}-breek dd { margin: 0; font-size: .86rem; }
.${N}-pad { overflow-wrap: anywhere; font-family: var(--mono); font-size: .8rem; }
.${N}-nl { hyphens: auto; -webkit-hyphens: auto; overflow-wrap: break-word; }
.${N}-nooit { font-variant-numeric: tabular-nums; }
.${N}-nooit span { white-space: nowrap; }
.${N}-tabel { width: 100%; border-collapse: collapse; font-size: .85rem; table-layout: auto; }
.${N}-tabel th, .${N}-tabel td { padding: 6px 4px; border-top: 1px solid var(--outline-variant); text-align: left; vertical-align: middle; min-width: 0; }
.${N}-tabel thead th { border-top: 0; font-size: .74rem; color: var(--on-surface-variant); }
.${N}-tabel .${N}-getal { text-align: right; white-space: nowrap; font-variant-numeric: tabular-nums; width: 1%; padding-left: 10px; }
.${N}-tabel .${N}-akt { width: 1%; padding-left: 6px; }
.${N}-tabel td.${N}-oms { overflow-wrap: break-word; }
.${N}-tabel tfoot td, .${N}-tabel tfoot th { font-weight: 700; }
.${N}-voorbeeld { display: flex; align-items: center; gap: 10px; min-height: 44px; margin-bottom: 8px; font-size: .85rem; }
.${N}-voorbeeld input { width: 20px; height: 20px; margin: 0; flex: none; }
.${N}-voorbeeld label { display: flex; align-items: center; gap: 10px; min-height: 44px; cursor: pointer; }
.${N}-print-aan .${N}-nietprint { display: none; }
.${N}-print-aan { background: #fff; }
@media print { .${N}-nietprint { display: none !important; } }
.states > .state:has(.${N}-breed), .im-grid > .im-state:has(.${N}-breed) { grid-column: 1 / -1; }
.${N}-twee { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr)); gap: 12px; min-width: 0; }

/* ===== Varianten ===== */
.${X} { width: 100%; max-width: 100%; min-width: 0; }
.${X}-doos { min-width: 0; max-width: 100%; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
.${X}-doos h4 { margin: 0 0 6px; font-size: .85rem; }
.${X}-tekst { margin: 0; font-size: .88rem; line-height: 1.5; overflow-wrap: break-word; }
.${X}-btn { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; margin-top: 2px; padding: 0 8px; border: 0; border-radius: 6px; background: transparent; color: var(--primary); font: inherit; font-weight: 600; cursor: pointer; }
.${X}-btn:hover { background: var(--surface-low); }
.${X}-btn:focus-visible, .${X}-trig:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${X}-btn svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; transition: transform .22s cubic-bezier(.2,.8,.2,1); }
.${X}-btn[aria-expanded="true"] svg { transform: rotate(180deg); }

/* 1. Zachte hoogte */
.${X}-hoog { margin: 0; font-size: .88rem; line-height: 1.5; overflow: hidden; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; line-clamp: 3; overflow-wrap: break-word; }
.${X}-hoog.${X}-vrij { display: block; -webkit-line-clamp: unset; line-clamp: unset; }
.${X}-hoog.${X}-glij { display: block; -webkit-line-clamp: unset; line-clamp: unset; transition: height .26s cubic-bezier(.2,.8,.2,1); }

/* 2. Kaartje in de stroom */
.${X}-kaartrij { min-width: 0; }
.${X}-regel { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 8px; align-items: center; }
.${X}-trig { display: block; width: 100%; min-width: 0; min-height: 44px; padding: 0 6px; border: 0; border-radius: 6px; background: transparent; color: var(--on-surface); font: inherit; text-align: left; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; cursor: pointer; }
.${X}-trig:hover { background: var(--surface-low); }
.${X}-kaart { display: grid; grid-template-rows: 0fr; opacity: 0; visibility: hidden; transition: grid-template-rows .22s cubic-bezier(.2,.8,.2,1), opacity .2s ease, visibility 0s .22s; }
.${X}-kaartin { min-height: 0; overflow: hidden; }
.${X}-kaartin > p { margin: 4px 0 0; padding: 10px 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); font-size: .84rem; line-height: 1.45; overflow-wrap: break-word; }
.${X}-kaartrij.im-aan .${X}-kaart { grid-template-rows: 1fr; opacity: 1; visibility: visible; transition-delay: 0s; }

/* 3. Afbreken bij elke breedte */
.${X}-sl { display: flex; align-items: center; gap: 10px; min-height: 44px; font-size: .85rem; font-weight: 600; }
.${X}-sl input { flex: 1 1 auto; min-width: 0; min-height: 44px; margin: 0; accent-color: var(--primary); }
.${X}-sl input:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${X}-uit { margin: 0 0 6px; font-size: .78rem; color: var(--on-surface-variant); font-variant-numeric: tabular-nums; }
.${X}-spoor { padding: 8px; border: 1px dashed var(--outline); border-radius: 8px; background: var(--surface-low); }
.${X}-afbreek { width: var(--hk-b, 100%); margin: 0; padding: 6px 8px; border-radius: 6px; background: var(--info-vlak); font-size: .88rem; line-height: 1.5; hyphens: manual; -webkit-hyphens: manual; overflow-wrap: break-word; }

/* 4. Afdrukvoorbeeld */
.${X}-chk { display: flex; align-items: center; gap: 10px; min-height: 44px; font-size: .88rem; cursor: pointer; }
.${X}-chk input { width: 20px; height: 20px; margin: 0; flex: none; accent-color: var(--primary); }
.${X}-chk input:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${X}-papier { min-width: 0; padding: 10px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); transition: border-color .22s ease, background-color .22s ease; }
.${X}-papier.${X}-print { border-color: var(--outline); background: #fff; }
.${X}-strook { display: grid; grid-template-rows: 1fr; opacity: 1; transition: grid-template-rows .24s cubic-bezier(.2,.8,.2,1), opacity .2s ease, visibility 0s; }
.${X}-strook > div { min-height: 0; overflow: hidden; }
.${X}-strook .${N}-rij { padding-bottom: 8px; }
.${X}-print .${X}-strook { grid-template-rows: 0fr; opacity: 0; visibility: hidden; transition: grid-template-rows .24s cubic-bezier(.2,.8,.2,1), opacity .2s ease, visibility 0s .24s; }
@media print { .${X}-strook { display: none !important; } }

/* 5. Wat de schermlezer hoort */
.${X}-wissel { display: inline-flex; align-items: center; gap: 10px; min-height: 44px; padding: 0 10px 0 4px; border: 0; background: transparent; font: inherit; color: var(--on-surface); cursor: pointer; border-radius: 6px; }
.${X}-wissel:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${X}-schakel { position: relative; width: 40px; height: 24px; flex: none; border-radius: 12px; background: var(--outline); transition: background .2s ease; }
.${X}-schakel::after { content: ""; position: absolute; left: 3px; top: 3px; width: 18px; height: 18px; border-radius: 50%; background: #fff; transition: transform .2s cubic-bezier(.2,.8,.2,1); }
.${X}-wissel[aria-checked="true"] .${X}-schakel { background: var(--primary); }
.${X}-wissel[aria-checked="true"] .${X}-schakel::after { transform: translateX(16px); }
.${X}-bar { display: flex; flex-wrap: wrap; gap: 8px; align-items: flex-start; margin-top: 8px; }
.${X}-pict { display: inline-flex; flex-direction: column; align-items: center; gap: 4px; min-width: 44px; min-height: 44px; padding: 0 10px; justify-content: center; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-lowest); color: var(--primary); font: inherit; cursor: pointer; }
.${X}-pict:hover { background: var(--surface-low); }
.${X}-pict:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${X}-toon .${X}-pict { padding: 6px 10px; }
.${X}-lbl { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
.${X}-toon .${X}-lbl { position: static; width: auto; height: auto; margin: 0; overflow: visible; clip: auto; white-space: normal; max-width: 8.5em; padding: 2px 6px; border: 1px dashed var(--primary); border-radius: 6px; background: var(--info-vlak); color: var(--info-tekst); font-size: .72rem; line-height: 1.25; text-align: center; animation: ${X}-in .22s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}-in { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }

/* 6. Gereserveerde ruimte */
.${X}-beeld { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); gap: 10px; align-items: start; }
.${X}-vak { position: relative; overflow: hidden; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); }
.${X}-vak.${X}-w { aspect-ratio: 16 / 9; }
.${X}-vak.${X}-v { aspect-ratio: 1 / 1; }
.${X}-vak svg { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; transition: opacity .28s ease; }
.${X}-vak::before { content: ""; position: absolute; inset: 0; background: var(--outline-variant); opacity: .35; }
.${X}-vak.${X}-klaar::before { opacity: 0; transition: opacity .28s ease; }
.${X}-vak.${X}-klaar svg { opacity: 1; }
.${X}-vak.${X}-laadt::before { animation: ${X}-puls 1s ease-in-out infinite; }
@keyframes ${X}-puls { 0%, 100% { opacity: .22; } 50% { opacity: .5; } }
.${X}-stat { margin: 6px 0 0; font-size: .8rem; color: var(--on-surface-variant); }

/* 7. Bedragen */
.${X}-tabel { width: 100%; border-collapse: collapse; font-size: .85rem; table-layout: auto; }
.${X}-tabel th, .${X}-tabel td { padding: 8px 4px; border-top: 1px solid var(--outline-variant); text-align: left; min-width: 0; overflow-wrap: break-word; }
.${X}-tabel thead th { border-top: 0; font-size: .74rem; color: var(--on-surface-variant); }
.${X}-tabel .${X}-g { text-align: right; width: 1%; padding-left: 10px; white-space: nowrap; font-variant-numeric: tabular-nums; }
.${X}-tabel tfoot th, .${X}-tabel tfoot td { font-weight: 700; }
.${X}-tot { position: relative; z-index: 0; }
.${X}-tot::before { content: ""; position: absolute; inset: 1px -4px; z-index: -1; border-radius: 6px; background: var(--info-vlak); opacity: 0; pointer-events: none; }
.${X}-tot.${X}-op::before { animation: ${X}-op .6s ease-out; }
@keyframes ${X}-op { 0% { opacity: 1; } 100% { opacity: 0; } }
.${X}-acties { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
.${N}-knop[aria-disabled="true"] { opacity: .5; cursor: not-allowed; }

/* 8. Cijfers naast elkaar */
.${X}-cijfers { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(118px, 100%), 1fr)); gap: 10px; margin-top: 4px; }
.${X}-kol { min-width: 0; padding: 8px; border: 1px solid var(--outline-variant); border-radius: 8px; }
.${X}-kol h5 { margin: 0 0 4px; font-size: .74rem; color: var(--on-surface-variant); }
.${X}-kol ul { list-style: none; margin: 0; padding: 0; }
.${X}-kol li { display: block; padding: 4px 0; border-top: 1px solid var(--outline-variant); text-align: right; font-size: .9rem; white-space: nowrap; }
.${X}-kol li:first-child { border-top: 0; }
.${X}-prop li { font-variant-numeric: proportional-nums; }
.${X}-tab li { font-variant-numeric: tabular-nums; }

@media (max-width: 380px) {
  .${N}-ratio, .${X}-beeld { grid-template-columns: minmax(0, 1fr); }
  .${N}-ratio > div:last-child, .${X}-beeld > div:last-child { max-width: 50%; }
}
@media (prefers-reduced-motion: reduce) {
  .${X}-kaart, .${X}-strook, .${X}-papier, .${X}-schakel, .${X}-schakel::after, .${X}-btn svg, .${X}-vak svg, .${X}-hoog.${X}-glij { transition: none; }
}
`;

export const js = `(() => {
  const rustig = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fig = (el) => el.closest("figure");
  const zoek = (el, id) => { const f = fig(el); return f ? f.querySelector('[id="' + id + '"]') : null; };
  const eur = (c) => {
    const a = Math.abs(c);
    const h = String(Math.floor(a / 100)).split("").reverse().map((d, i) => (i && i % 3 === 0 ? d + "." : d)).reverse().join("");
    return (c < 0 ? "-" : "") + "\\u20ac\\u00a0" + h + "," + String(a % 100).padStart(2, "0");
  };
  const BRON = [["Kantoorartikelen", 4850], ["Onderhoud printer", 12500], ["Reiskosten monteur", 3675], ["Schoonmaakmiddelen", 2190]];

  // Hoogte animeren: meten, dan schrijven (eenmalig per klik, op een klein vlak).
  const zacht = (p, open, klaar) => {
    const eind = () => { p.style.height = ""; p.classList.remove("${X}-glij"); p.classList.toggle("${X}-vrij", open); if (klaar) klaar(); };
    if (rustig()) { eind(); return; }
    const h0 = p.offsetHeight;
    p.style.height = h0 + "px";
    p.classList.add("${X}-glij"); p.classList.remove("${X}-vrij");
    const h1 = open ? p.scrollHeight : 0;
    let doel = h1;
    if (!open) { p.classList.remove("${X}-glij"); p.style.height = ""; const kort = p.offsetHeight; p.style.height = h0 + "px"; p.classList.add("${X}-glij"); doel = kort; }
    void p.offsetHeight;
    p.style.height = doel + "px";
    let gedaan = false;
    const stop = () => { if (gedaan) return; gedaan = true; eind(); };
    p.addEventListener("transitionend", stop, { once: true });
    setTimeout(stop, 340);
  };

  const sluitKaart = (rij) => { rij.classList.remove("im-aan"); const t = rij.querySelector("[data-hk-kaartje]"); if (t) t.setAttribute("aria-expanded", "false"); };
  const uit = (t) => t.getAttribute("aria-disabled") === "true";

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-hk-focus],[data-hk-skip],[data-hk-meer],[data-hk-zacht],[data-hk-kaartje],[data-hk-lezer],[data-hk-laden],[data-hk-regel],[data-hk-reset],[data-hk-bedragen]");
    if (!t || !fig(t) || uit(t)) return;
    if (t.hasAttribute("data-hk-focus")) { const d = zoek(t, t.getAttribute("data-hk-focus")); if (d) d.focus({ preventScroll: true }); return; }
    if (t.hasAttribute("data-hk-skip")) { e.preventDefault(); const d = zoek(t, t.getAttribute("href").slice(1)); if (d) d.focus({ preventScroll: true }); return; }
    if (t.hasAttribute("data-hk-meer")) {
      const p = zoek(t, t.getAttribute("aria-controls")); const open = t.getAttribute("aria-expanded") !== "true";
      t.setAttribute("aria-expanded", String(open)); if (p) p.classList.toggle("${N}-open", open);
      t.firstElementChild.textContent = open ? "Minder tonen" : "Meer tonen"; return;
    }
    if (t.hasAttribute("data-hk-zacht")) {
      const p = zoek(t, t.getAttribute("aria-controls")); if (!p) return;
      const open = t.getAttribute("aria-expanded") !== "true";
      t.setAttribute("aria-expanded", String(open));
      t.firstElementChild.textContent = open ? "Minder tonen" : "Meer tonen";
      zacht(p, open); return;
    }
    if (t.hasAttribute("data-hk-kaartje")) {
      const rij = t.closest(".${X}-kaartrij"); const aan = !rij.classList.contains("im-aan");
      rij.classList.toggle("im-aan", aan); t.setAttribute("aria-expanded", String(aan)); return;
    }
    if (t.hasAttribute("data-hk-lezer")) {
      const aan = t.getAttribute("aria-checked") !== "true";
      t.setAttribute("aria-checked", String(aan)); const w = t.closest(".${X}-doos"); if (w) w.classList.toggle("${X}-toon", aan); return;
    }
    if (t.hasAttribute("data-hk-laden")) { laden(fig(t), t); return; }
    if (t.hasAttribute("data-hk-bedragen")) { bedragen(fig(t)); return; }
    if (t.hasAttribute("data-hk-regel") || t.hasAttribute("data-hk-reset")) { regel(fig(t), t.hasAttribute("data-hk-reset")); }
  });
  document.addEventListener("change", (e) => {
    const c = e.target.closest("[data-hk-print]");
    if (c) { const k = c.closest(".${N}-kader"); if (k) k.classList.toggle("${N}-print-aan", c.checked); return; }
    const s = e.target.closest("[data-hk-strook]");
    if (s) strook(fig(s), s.checked);
  });
  document.addEventListener("input", (e) => {
    const r = e.target.closest("[data-hk-breedte]"); if (r && fig(r)) breedte(fig(r), r.value);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const rij = e.target.closest && e.target.closest(".${X}-kaartrij"); if (rij) sluitKaart(rij);
  });
  document.addEventListener("focusout", (e) => {
    const rij = e.target.closest && e.target.closest(".${X}-kaartrij");
    if (rij && !rij.contains(e.relatedTarget)) sluitKaart(rij);
  });

  // Kolombreedte: alleen de breedte van het voorbeeld verandert, met de schuif.
  const breedte = (f, w) => {
    const p = f.querySelector(".${X}-afbreek"); const o = f.querySelector("[data-hk-uit]");
    if (p) p.style.setProperty("--hk-b", w + "%"); if (o) o.textContent = "Kolombreedte: " + w + " procent";
  };
  // Afdrukvoorbeeld: de strook met acties schuift weg (print:hidden).
  const strook = (f, aan) => {
    const k = f.querySelector(".${X}-papier"); const st = f.querySelector("[data-hk-stat]");
    if (k) k.classList.toggle("${X}-print", aan);
    if (st) st.textContent = aan ? "Op papier: de actieknoppen vallen weg, de regels en het totaal blijven." : "Op het scherm: de actieknoppen staan boven de regels.";
  };
  // Beeld laden: kort bezig op de plek zelf, daarna staat het beeld er weer (de ruimte was al gereserveerd).
  const laden = (f, knop) => {
    const vakken = f.querySelectorAll(".${X}-vak"); const st = f.querySelector("[data-hk-stat]");
    vakken.forEach((v) => { v.classList.remove("${X}-klaar"); v.classList.add("${X}-laadt"); });
    if (st) st.textContent = "Beeld wordt geladen…"; knop.setAttribute("aria-disabled", "true");
    setTimeout(() => {
      vakken.forEach((v) => { v.classList.remove("${X}-laadt"); v.classList.add("${X}-klaar"); });
      if (st) st.textContent = "Beeld geladen; de ruimte was al gereserveerd, er verspringt niets."; knop.removeAttribute("aria-disabled");
    }, rustig() ? 0 : 1100);
  };
  const toon = (f, aantal) => {
    const body = f.querySelector("[data-hk-body]"); const tot = f.querySelector("[data-hk-totaal]"); if (!body || !tot) return;
    let som = 0; let rijen = "";
    for (let i = 0; i < aantal; i++) { som += BRON[i][1]; rijen += "<tr><td>" + BRON[i][0] + "</td><td class='${X}-g'>" + eur(BRON[i][1]) + "</td></tr>"; }
    body.innerHTML = rijen; tot.textContent = eur(som);
    tot.classList.remove("${X}-op"); void tot.offsetWidth; if (!rustig()) tot.classList.add("${X}-op");
    const b = f.querySelector("[data-hk-regel]"); if (b) { if (aantal >= BRON.length) b.setAttribute("aria-disabled", "true"); else b.removeAttribute("aria-disabled"); }
    f.setAttribute("data-hk-n", String(aantal));
  };
  const regel = (f, reset) => {
    const start = Number(f.getAttribute("data-hk-start") || "3");
    const n = Number(f.getAttribute("data-hk-n") || String(start)); toon(f, reset ? start : Math.min(BRON.length, n + 1));
  };
  // Cijfers naast elkaar: een andere reeks bedragen, in gehele centen.
  const REEKSEN = [[111111, 888888, 108118, 88888], [100001, 7777, 1111, 999999], [123456, 98765, 4321, 56789]];
  const bedragen = (f) => {
    const n = (Number(f.getAttribute("data-hk-reeks") || "0") + 1) % REEKSEN.length; f.setAttribute("data-hk-reeks", String(n));
    f.querySelectorAll(".${X}-kol ul").forEach((ul) => { ul.querySelectorAll("li").forEach((li, i) => { li.textContent = eur(REEKSEN[n][i]); }); });
  };
  document.addEventListener("im-herspeel", (e) => {
    const f = e.target; if (!f || !f.querySelector) return;
    if (f.querySelector("[data-hk-totaal]")) toon(f, 3);
    const k = f.querySelector("[data-hk-kaartje]"); if (k) sluitKaart(k.closest(".${X}-kaartrij"));
    const c = f.querySelector("[data-hk-strook]"); if (c) { c.checked = true; strook(f, true); setTimeout(() => { c.checked = false; strook(f, false); }, rustig() ? 0 : 900); }
    const b = f.querySelector("[data-hk-laden]"); if (b && !uit(b)) laden(f, b);
  });
})();`;

const OMS = [
  ["Onderhoudscontract kantoorpand, jaarfactuur inclusief storingsdienst buiten kantooruren en reiskosten", 123456, "2026-0142"],
  ["Abonnement boekhoudkoppeling, kwartaal", 18900, "2026-0143"],
  ["Telefonie en internet vestiging Utrecht, afrekening oktober inclusief gesprekskosten buitenland", 9275, "2026-0144"],
];

const s1 = "nw-hulpklassen-s1";
const s2 = "nw-hulpklassen-s2";
const s3 = "nw-hulpklassen-s3";
const s4 = "nw-hulpklassen-s4";
const s5 = "nw-hulpklassen-s5";
const s6 = "nw-hulpklassen-s6";
const s7 = "nw-hulpklassen-s7";

// De afgekapte tekst is een gewone tekst met tabindex: de toegankelijke naam is de volledige tekst uit de DOM.
const regelsAfgekaptKnop = (pre) =>
  `<ul class="${N}-lijst">` +
  OMS.map(
    ([t, c, nr], i) =>
      `<li><span style="min-width:0"><span class="${N}-trunc" role="group" tabindex="0" id="${pre}-t${i}" title="${t}" aria-label="${t}">${t}</span></span><span class="${N}-bedrag">${eur(c)}</span><span class="${N}-vast"><span>Factuur ${nr}</span><span>Vervalt 14-12-2026</span></span></li>`
  ).join("") +
  `</ul>`;

const tabelRijen = [
  ["Kantoorartikelen", 4850],
  ["Onderhoud printer", 12500],
  ["Reiskosten monteur", 3675],
];
const somTabel = tabelRijen.reduce((a, r) => a + r[1], 0);

export const sectie = {
  titel: "Hulpklassen voor tekst en zichtbaarheid",
  doel:
    "De kleine hulpstukken uit Bootstrap Helpers en Tailwind die geen eigen component zijn maar overal terugkomen: tekst alleen voor de schermlezer (`sr-only`, en zichtbaar bij focus), afkappen met ellips op één regel of op n regels, woorden afbreken, een vaste beeldverhouding (`aspect-ratio`), niet afdrukken (`print:hidden`) en tabelcijfers (`tabular-nums`). Nog geen component in packages/ui; nu schrijft elk scherm eigen Tailwind-klassen zonder gedeelde uitleg over wanneer afkappen mag. Eigen telling 25-11 met grep over de 1816 .ts- en .tsx-bestanden in git (aantal bestanden): `print:hidden` 54 (o.a. apps/web/src/app/Frame.tsx, Modusbalk.tsx, frame/Bovenbalk.tsx); `break-all` 46 (o.a. gemeenschap/TweeStapsVerificatie.tsx, e2ee/Vingerafdruk.tsx); `whitespace-pre-line` 16 (o.a. experthulp/Beoordelen.tsx, ExperthulpPage.tsx); `sr-only` 129 (o.a. apps/mobiel/src/Codes.tsx, Kerncijfers.tsx); `truncate` 27 (o.a. app/Commandopalet.tsx, MenuAanpassen.tsx); `line-clamp` 4 (o.a. gemeenschap/AdminPage.tsx, RoomsPage.tsx); `aspect-` 1 (gemeenschap/experthulp/GesprekStroom.tsx); `tabular-nums` 103. De getallen tellen bestanden, geen gebruiksplekken, en `truncate` telt ook het woord als functienaam. Dit is geen meer-uitleg (inhoudelijke uitklap) en geen sla-over-link (eigen sectie): hier gaat het om de losse klassen eronder.",
  props: [
    ["verborgen", "boolean | \"bij-focus\"", "Optioneel, standaard `false`. `true` is `sr-only`: alleen voor de schermlezer; `\"bij-focus\"` is `sr-only` dat zichtbaar wordt zodra het element of een kind de focus krijgt (`focus:not-sr-only`)."],
    ["afkappen", "1 | 2 | 3 | 4 | false", "Optioneel, standaard `false`. `1` is `truncate` (ellips op één regel); een getal groter dan 1 is `line-clamp-n`. Alleen voor omschrijvingen, nooit voor bedragen, IBAN, btw-id of datums."],
    ["volledigeTekst", "\"titel\" | \"focus\" | \"uitklap\"", "Verplicht als `afkappen` aan staat: hoe de volledige tekst bereikbaar blijft (`title`, wrappen bij focus, of een knop *Meer tonen* met `aria-expanded`)."],
    ["breken", "\"woord\" | \"overal\" | \"nooit\"", "Optioneel, standaard `\"woord\"`: `hyphens-auto` met `lang=\"nl\"`; `\"overal\"` is `break-all` (alleen paden en codes); `\"nooit\"` is `whitespace-nowrap` voor bedragen, IBAN, btw-id en datums."],
    ["verhouding", "\"16/9\" | \"4/3\" | \"1/1\" | \"3/4\"", "Optioneel: `aspect-ratio` op de omlijsting van een beeld, zodat de ruimte vooraf vastligt en er bij laden niets verspringt."],
    ["nietAfdrukken", "boolean", "Optioneel, standaard `false`: `print:hidden` voor knoppen, menu's en de statusbalk; de inhoud blijft staan."],
    ["cijfers", "\"tabel\" | \"normaal\"", "Optioneel, standaard `\"normaal\"`: `tabular-nums` voor kolommen met bedragen of aantallen, rechts uitgelijnd, zodat cijfers onder elkaar staan."],
  ],
  staten: [
    staat(
      "Alleen voor de schermlezer",
      `<div class="${N}-kader"><h4>Factuur 2026-0142</h4><div class="${N}-rij">` +
        `<button type="button" class="${N}-knop" id="${s1}-a">${ic("prullen")}<span class="${N}-sr">Concept verwijderen: factuur 2026-0142</span></button>` +
        `<span class="${N}-meld"><button type="button" class="${N}-knop" id="${s1}-b">${ic("bel")}<span class="${N}-sr">3 nieuwe meldingen</span></button><span class="${N}-tel" aria-hidden="true">3</span></span>` +
        `<span class="badge badge-succes">${ic("vink")}Betaald<span class="${N}-sr"> op 28-11-2026</span></span></div>` +
        `<p class="${N}-lees"><b>De schermlezer zegt:</b> &ldquo;Concept verwijderen: factuur 2026-0142, knop&rdquo;; &ldquo;3 nieuwe meldingen, knop&rdquo;; &ldquo;Betaald op 28-11-2026&rdquo;.</p></div>`,
      "`sr-only` zet de tekst buiten beeld maar laat hem in de toegankelijkheidsboom. Gebruik het voor de naam van een knop met alleen een pictogram en voor aanvullende context bij een badge. Het zichtbare cijfer `3` is `aria-hidden`; de verborgen tekst bevat het zichtbare getal, zodat de naam klopt met wat je ziet."
    ),
    staat(
      "Zichtbaar bij focus",
      `<div class="${N}-kader"><div class="${N}-balk"><a class="${N}-sr-focus ${N}-skip" href="#${s2}-hoofd" data-hk-skip id="${s2}-link">Naar de inhoud</a><span>Bovenbalk met zoeken en menu</span></div>` +
        `<p class="${N}-hoofd ${N}-doel" id="${s2}-hoofd" tabindex="-1">Hoofdinhoud van het scherm</p>` +
        `<div class="${N}-rij" style="margin-top:8px"><button type="button" class="${N}-knop" data-hk-focus="${s2}-link">Zet de focus op de link</button></div></div>`,
      "In rust staat de link in `sr-only`; hij is wel de eerste tabstop. Met de focus (toets <kbd>Tab</kbd> of de knop) wordt hij een gewone link met focusring van 3 px. Kandidaat-onderscheid: de volledige sla-over-link heeft een eigen sectie; dit is alleen de hulpklasse `focus:not-sr-only`."
    ),
    staat(
      "Eén regel afgekapt, volledige tekst bij focus",
      `<div class="${N}-kader">${regelsAfgekaptKnop(s3)}<p class="${N}-lees"><b>Toegankelijke naam, ook op 320&nbsp;px:</b> &ldquo;${OMS[0][0]}&rdquo;. Bedrag en factuurnummer staan buiten de afkapping.</p></div>`,
      "`truncate` kapt alleen de omschrijving af; `min-w-0` op de ouder is nodig, anders rekt de grid-cel op. Met focus (Tab of tik) wordt de tekst volledig getoond, `title` dient als aanvulling voor de muis. De afkapping raakt de toegankelijke naam niet: de volledige tekst staat in de DOM. Bedragen, IBAN, btw-id en datums worden *nooit* afgekapt."
    ),
    staat(
      "Drie regels met Meer tonen",
      `<div class="${N}-kader"><p class="${N}-clamp3" id="${s4}-p">${TOELICHTING}</p><button type="button" class="${N}-knop ${N}-meer" data-hk-meer aria-expanded="false" aria-controls="${s4}-p"><span>Meer tonen</span></button></div>`,
      "`line-clamp-3` met een knop die `aria-expanded` wisselt en met `aria-controls` naar de alinea verwijst. Een afkapping op meer regels is alleen toegestaan als de knop er altijd is; zonder knop zou de rest onbereikbaar zijn. Anders dan *meer-uitleg*: hier is het dezelfde tekst, niet een aparte toelichting."
    ),
    staat(
      "Vaste beeldverhouding 16:9 en 1:1",
      `<div class="${N}-kader"><div class="${N}-ratio"><div><div class="${N}-kaderbeeld ${N}-r169" role="img" aria-label="Voorbeeld van een gescand bonnetje">${bonSvg}</div><span class="${N}-bijschrift">16:9 (bonnetje)</span></div><div><div class="${N}-kaderbeeld ${N}-r11" role="img" aria-label="Logo van de leverancier">${logoSvg}</div><span class="${N}-bijschrift">1:1 (logo)</span></div></div></div>`,
      "`aspect-video` en `aspect-square` leggen de ruimte vast voordat het beeld geladen is, zodat de pagina niet verspringt. Het beeld vult de omlijsting met `object-cover`. Op 320 px staan de twee onder elkaar."
    ),
    staat(
      "Woorden afbreken, nooit bij bedragen",
      `<dl class="${N}-breek"><div><dt>Lange woorden: <code>hyphens-auto</code></dt><dd class="${N}-nl" lang="nl">Arbeidsonge&shy;schiktheids&shy;verzekerings&shy;premie voor het vierde kwartaal</dd></div>` +
        `<div><dt>Paden en codes: <code>break-all</code></dt><dd class="${N}-pad">facturen/2026/Factuur-2026-0142-onderhoudscontract-kantoorpand-definitief-versie-3.pdf</dd></div>` +
        `<div><dt>Nooit afbreken: <code>whitespace-nowrap</code></dt><dd class="${N}-nooit"><span>${eur(123456)}</span> &middot; <span>NL91&nbsp;ABNA&nbsp;0417&nbsp;1643&nbsp;00</span> &middot; <span>14-12-2026</span></dd></div></dl>`,
      "Lange Nederlandse samenstellingen krijgen een afbreekstreepje op een lettergreepgrens, paden en codes breken overal, maar bedragen, IBAN, btw-id en datums blijven in één stuk (harde spatie). Zo verdwijnt het euroteken nooit van het getal."
    ),
    staat(
      "Tabelcijfers en niet afdrukken",
      `<div class="${N}-kader ${N}-breed"><div class="${N}-voorbeeld"><label><input type="checkbox" data-hk-print id="${s7}-c"> Afdrukvoorbeeld (verbergt wat niet op papier hoort)</label></div>` +
        `<table class="${N}-tabel"><caption class="${N}-sr">Inkoopregels met bedragen</caption><thead><tr><th scope="col">Omschrijving</th><th scope="col" class="${N}-getal">Bedrag</th><th scope="col" class="${N}-akt ${N}-nietprint"><span class="${N}-sr">Acties</span></th></tr></thead><tbody>` +
        tabelRijen.map(([o, c], i) => `<tr><td class="${N}-oms">${o}</td><td class="${N}-getal">${eur(c)}</td><td class="${N}-akt ${N}-nietprint"><button type="button" class="${N}-knop" style="min-width:44px;padding:0" aria-label="Regel ${i + 1} afdrukken: ${o}">${ic("print")}</button></td></tr>`).join("") +
        `</tbody><tfoot><tr><th scope="row">Totaal</th><td class="${N}-getal">${eur(somTabel)}</td><td class="${N}-nietprint"></td></tr></tfoot></table></div>`,
      "`tabular-nums` geeft elk cijfer dezelfde breedte, zodat de kolom recht onder elkaar staat. `print:hidden` laat de actieknoppen weg op papier; het afdrukvoorbeeld hier gebruikt dezelfde regel. Een omschrijving in een tabel breekt op een smal scherm af op een woordgrens in plaats van af te kappen, dus ook zonder `title` is alles leesbaar. Op brede schermen krijgt deze toestand de volle rasterbreedte."
    ),
  ],
  verbeterpunten: [
    "Eén gedeelde uitleg en vaste klassen voor *wanneer afkappen mag*: alleen omschrijvingen en titels, nooit bedragen, IBAN, btw-id of datums; afgekapte tekst is altijd volledig bereikbaar (focus, `title` of een knop).",
    "`sr-only` en `focus:not-sr-only` krijgen één benoemde plek met de regel dat de verborgen tekst het zichtbare label bevat (WCAG 2.5.3). Nu staat dezelfde Tailwind-klasse in 129 bestanden zonder gedeelde uitleg; de klasse zelf is overal gelijk, het ontbreken is de uitleg.",
    "Voorstel: `print:hidden` (54 bestanden), `break-all` (46) en `whitespace-pre-line` (16) krijgen elk één benoemde plek met een regel wanneer ze mogen; `aspect-` staat in 1 bestand en kan vaste hulpklassen voor beeldverhoudingen krijgen, zodat beelden niet verspringen; `tabular-nums` (103 bestanden) voor bedragen wordt overal gelijk.",
  ],
};

const tekstDoos = (id, kop, tekst, knopTekst, kenmerk, klasse) =>
  `<div class="${X}-doos"><h4>${kop}</h4><p class="${klasse}" id="${id}">${tekst}</p><button type="button" class="${X}-btn" ${kenmerk} aria-expanded="false" aria-controls="${id}"><span>${knopTekst}</span><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${SV.pijl}"/></svg></button></div>`;

const BRONVOOR = () => {
  const rijen3 = [["Kantoorartikelen", 4850], ["Onderhoud printer", 12500], ["Reiskosten monteur", 3675]];
  let som = 0;
  let rijen = "";
  for (const [o, c] of rijen3) {
    som += c;
    rijen += `<tr><td>${o}</td><td class="${X}-g">${eur(c)}</td></tr>`;
  }
  return { rijen, som };
};
const V7 = BRONVOOR();
const REEKS0 = [111111, 888888, 108118, 88888];
const kolom = (kop, klasse) => `<div class="${X}-kol ${klasse}"><h5>${kop}</h5><ul>${REEKS0.map((c) => `<li>${eur(c)}</li>`).join("")}</ul></div>`;
const AFBREEK = "De Arbeidsonge&shy;schiktheids&shy;verzekerings&shy;premie en de Omzet&shy;belasting&shy;aangifte voor het vierde kwartaal worden pas na akkoord geboekt.";

export const varianten = [
  variant(
    "Meer tonen met zachte hoogte",
    `<div class="${X}">${tekstDoos("im-x-hulpklassen-v1", "Toelichting bij factuur 2026-0142", TOELICHTING, "Meer tonen", "data-hk-zacht", `${X}-hoog`)}</div>`,
    "Volgt de familieregel *Uitklappen*: drie regels met ellips (`line-clamp-3`); de knop laat de hoogte in 260 ms vloeiend meegroeien terwijl de pijl draait. Met minder beweging staat de eindtoestand direct. De tekst blijft volledig in de DOM."
  ),
  variant(
    "Volledige tekst onder de regel",
    `<div class="${X}"><div class="${X}-kaartrij"><div class="${X}-regel"><button type="button" class="${X}-trig" data-hk-kaartje aria-expanded="false" aria-controls="im-x-hulpklassen-v2-k">${LANG}</button><span class="${N}-bedrag">${eur(123456)}</span></div><div class="${X}-kaart" id="im-x-hulpklassen-v2-k"><div class="${X}-kaartin"><p>${LANG}</p></div></div></div></div>`,
    "De afgekapte regel is een knop (tik, Enter of Spatie) die de volledige tekst in een kaartje direct onder de regel laat openklappen, in de normale stroom en dus binnen het kader: er ligt niets over andere tekst heen. 220 ms met hoogte en doorzichtigheid; Escape of de focus verlaten sluit het."
  ),
  variant(
    "Afbreken bij elke kolombreedte",
    `<div class="${X}"><div class="${X}-doos"><label class="${X}-sl" for="im-x-hulpklassen-v3-r"><span>Breedte</span><input type="range" id="im-x-hulpklassen-v3-r" min="65" max="100" step="1" value="100" data-hk-breedte aria-describedby="im-x-hulpklassen-v3-u"></label><output class="${X}-uit" id="im-x-hulpklassen-v3-u" data-hk-uit for="im-x-hulpklassen-v3-r">Kolombreedte: 100 procent</output><div class="${X}-spoor"><p class="${X}-afbreek" lang="nl">${AFBREEK}</p></div></div></div>`,
    "Sleep of gebruik de pijltoetsen: de kolom wordt smaller en lange Nederlandse samenstellingen breken alleen op een lettergreepgrens, met een afbreekstreepje (`hyphens` met zachte koppeltekens). De tekst verspringt alleen mee met de schuif; er is geen eigen animatie."
  ),
  variant(
    "Afdrukvoorbeeld met wegschuivende strook",
    `<div class="${X}"><div class="${X}-doos"><label class="${X}-chk"><input type="checkbox" data-hk-strook id="im-x-hulpklassen-v4-c"><span>Afdrukvoorbeeld</span></label><div class="${X}-papier"><div class="${X}-strook"><div><div class="${N}-rij"><button type="button" class="${N}-knop">Afdrukken</button><button type="button" class="${N}-knop">Delen</button></div></div></div><table class="${X}-tabel"><caption class="${N}-sr">Inkoopregels met totaal</caption><thead><tr><th scope="col">Omschrijving</th><th scope="col" class="${X}-g">Bedrag</th></tr></thead><tbody>${V7.rijen}</tbody><tfoot><tr><th scope="row">Totaal</th><td class="${X}-g">${eur(V7.som)}</td></tr></tfoot></table></div><p class="${X}-stat" role="status" data-hk-stat>Op het scherm: de actieknoppen staan boven de regels.</p></div></div>`,
    "Het vinkje schakelt het afdrukvoorbeeld in: de strook met actieknoppen (`print:hidden`) schuift in 240 ms weg en is dan ook voor toetsenbord en schermlezer verborgen; de regels en het totaal blijven staan. Zo zie je zonder af te drukken wat op papier komt."
  ),
  variant(
    "Wat de schermlezer hoort zichtbaar maken",
    `<div class="${X}"><div class="${X}-doos"><button type="button" class="${X}-wissel" role="switch" aria-checked="false" data-hk-lezer><span class="${X}-schakel" aria-hidden="true"></span><span>Toon verborgen tekst</span></button><div class="${X}-bar">` +
      [
        ["prullen", "Concept verwijderen"],
        ["bel", "3 nieuwe meldingen"],
        ["print", "Factuur afdrukken"],
      ]
        .map(([i, t]) => `<button type="button" class="${X}-pict">${ic(i)}<span class="${X}-lbl">${t}</span></button>`)
        .join("") +
      `</div></div></div>`,
    "Een hulpmiddel voor ontwerpers en testers: de schakelaar zet de `sr-only`-teksten als gestippelde labels bij de pictogrammen, zodat zichtbaar is wat de schermlezer voorleest. De pictogrammen zijn echte knoppen met de verborgen tekst als naam. Geen informatie hangt aan beweging; het is een controle, geen gebruikersfunctie."
  ),
  variant(
    "Beeld met gereserveerde ruimte",
    `<div class="${X}"><div class="${X}-doos"><div class="${X}-beeld"><div><div class="${X}-vak ${X}-w ${X}-klaar" role="img" aria-label="Voorbeeld van een gescand bonnetje">${bonSvg}</div></div><div><div class="${X}-vak ${X}-v ${X}-klaar" role="img" aria-label="Logo van de leverancier">${logoSvg}</div></div></div><p class="${X}-stat" role="status" data-hk-stat>Beeld geladen; de ruimte was al gereserveerd, er verspringt niets.</p><button type="button" class="${X}-btn" data-hk-laden><span>Opnieuw laden</span></button></div></div>`,
    "De omlijsting heeft vooraf haar verhouding (16:9 en 1:1), dus er verspringt niets. *Opnieuw laden* toont het wachten: alleen het vlak zelf pulseert zolang het duurt, daarna vloeit het beeld in 280 ms binnen en staat alles weer zoals in rust."
  ),
  variant(
    "Bedragen die oplichten bij wijziging",
    `<div class="${X}"><div class="${X}-doos"><table class="${X}-tabel"><caption class="${N}-sr">Inkoopregels met totaal</caption><thead><tr><th scope="col">Omschrijving</th><th scope="col" class="${X}-g">Bedrag</th></tr></thead><tbody data-hk-body>` +
      V7.rijen +
      `</tbody><tfoot><tr><th scope="row">Totaal</th><td class="${X}-g"><span class="${X}-tot" data-hk-totaal aria-live="polite">${eur(V7.som)}</span></td></tr></tfoot></table><div class="${X}-acties"><button type="button" class="${N}-knop" data-hk-regel data-hk-start="3">Regel toevoegen</button><button type="button" class="${N}-knop" data-hk-reset>Terugzetten</button></div></div></div>`,
    "`tabular-nums` houdt de kolom recht; bij een wijziging van het totaal licht alleen het totaal 600 ms kort op en rolt niet (bedragen rollen nooit). Alles wordt in gehele centen gerekend. *Regel toevoegen* staat uit (`aria-disabled`, de focus blijft) als alle regels er staan; *Terugzetten* gaat naar de rusttoestand van drie regels."
  ),
  variant(
    "Tabelcijfers naast proportionele cijfers",
    `<div class="${X}"><div class="${X}-doos"><div class="${X}-cijfers">${kolom("Proportioneel: kolom wiebelt", `${X}-prop`)}${kolom("Tabelcijfers: kolom blijft recht", `${X}-tab`)}</div><div class="${X}-acties"><button type="button" class="${N}-knop" data-hk-bedragen>Andere bedragen</button></div></div></div>`,
    "Dezelfde vier bedragen rechts uitgelijnd, links met de gewone cijferbreedte, rechts met `tabular-nums`: bij tabelcijfers staan de duizendtallen en de komma onder elkaar. Geen beweging; *Andere bedragen* wisselt alleen de getallen, gerekend in gehele centen."
  ),
];

export const keuze = {
  standaard: "Meer tonen met zachte hoogte",
  accent: null,
  reden: "Afkappen op meerdere regels met een knop is de enige hulpklasse met een eigen beweging; die volgt de familieregel Uitklappen (hoogte en pijl in één vloeiende beweging, functioneel en subtiel), terwijl de overige varianten tonen hoe verborgen, afgekapte en afgebroken tekst en cijfers bereikbaar en leesbaar blijven, zonder decoratie.",
  varianten: [
    { titel: "Meer tonen met zachte hoogte", familie: "uitklappen", rol: "functioneel", sterkte: "subtiel" },
    { titel: "Volledige tekst onder de regel", familie: "uitklappen", rol: "functioneel", sterkte: "subtiel" },
    { titel: "Afbreken bij elke kolombreedte", familie: "invoerhulp", rol: "ondersteunend", sterkte: "geen" },
    { titel: "Afdrukvoorbeeld met wegschuivende strook", familie: "toestand", rol: "ondersteunend", sterkte: "subtiel" },
    { titel: "Wat de schermlezer hoort zichtbaar maken", familie: "toestand", rol: "ondersteunend", sterkte: "subtiel" },
    { titel: "Beeld met gereserveerde ruimte", familie: "bezig", rol: "functioneel", sterkte: "subtiel" },
    { titel: "Bedragen die oplichten bij wijziging", familie: "getal", rol: "functioneel", sterkte: "subtiel" },
    { titel: "Tabelcijfers naast proportionele cijfers", familie: "getal", rol: "ondersteunend", sterkte: "geen" },
  ],
};
