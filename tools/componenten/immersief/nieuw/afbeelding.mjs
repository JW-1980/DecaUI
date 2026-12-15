// Component Afbeelding in packages/ui (packages/ui/src/componenten/Afbeelding.tsx, gebouwd 30-11-2026); de toestanden en varianten hieronder zijn het ontwerp.
// terugval bij een fout en figuur met bijschrift. Ontwerpverkenning (status ONTWERP), geen implementatie in
// packages/ui (CLAUDE.md §2.1, §4.12). Alle beelden zijn verzonnen en ingebed als SVG; er is geen externe bron.
import { variant, staat } from "../runtime.mjs";

/** Verzonnen illustratie als data-URI (geen externe bron). Drie taferelen, alle in de zachte blauwe familie. */
const scene = (n) => {
  const luifel = Array.from({ length: 8 }, (_, i) => `<rect x='${150 + i * 42.5}' y='104' width='42.5' height='40' fill='${i % 2 ? "#ffffff" : "#316bf3"}'/>`).join("");
  const tafereel = [
    `<rect x='150' y='144' width='340' height='146' fill='#ffffff' stroke='#9db4e8'/>${luifel}<rect x='172' y='176' width='84' height='114' fill='#dce9ff'/><rect x='292' y='172' width='170' height='78' rx='4' fill='#dce9ff'/><circle cx='520' cy='80' r='32' fill='#ffffff' opacity='.9'/>`,
    `<rect x='120' y='250' width='400' height='16' rx='3' fill='#9db4e8'/><rect x='150' y='266' width='14' height='60' fill='#9db4e8'/><rect x='476' y='266' width='14' height='60' fill='#9db4e8'/><rect x='240' y='120' width='160' height='108' rx='8' fill='#ffffff' stroke='#9db4e8' stroke-width='3'/><rect x='254' y='134' width='132' height='80' rx='4' fill='#dce9ff'/><rect x='312' y='228' width='16' height='22' fill='#9db4e8'/><circle cx='450' cy='226' r='22' fill='#bcd0f7'/><rect x='446' y='240' width='8' height='12' fill='#9db4e8'/>`,
    `<rect x='110' y='210' width='120' height='90' fill='#ffffff' stroke='#9db4e8'/><rect x='240' y='210' width='120' height='90' fill='#ffffff' stroke='#9db4e8'/><rect x='370' y='210' width='120' height='90' fill='#ffffff' stroke='#9db4e8'/><rect x='170' y='120' width='120' height='90' fill='#dce9ff' stroke='#9db4e8'/><rect x='300' y='120' width='120' height='90' fill='#ffffff' stroke='#9db4e8'/><rect x='232' y='50' width='130' height='70' fill='#dce9ff' stroke='#9db4e8'/><rect x='120' y='222' width='100' height='8' fill='#316bf3' opacity='.5'/><rect x='250' y='222' width='100' height='8' fill='#316bf3' opacity='.5'/>`,
  ][n % 3];
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 360'><defs><linearGradient id='h' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#dce9ff'/><stop offset='1' stop-color='#f3f6ff'/></linearGradient></defs><rect width='640' height='360' fill='url(#h)'/><rect y='290' width='640' height='70' fill='#c7d6f5'/>${tafereel}</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
};
const LOGO = `data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 80'><rect x='6' y='10' width='60' height='60' rx='14' fill='#00288e'/><path d='M22 52V28h6v10l10-10h8L35 40l12 12h-8L28 42v10z' fill='#ffffff'/><text x='80' y='42' font-family='sans-serif' font-size='24' font-weight='700' fill='#00288e'>Korenschoof</text><text x='81' y='62' font-family='sans-serif' font-size='13' fill='#4a5a82'>Bakkerij en banket</text></svg>",
)}`;
const KAPOT = "data:image/png;base64,AAAA";

const BEELD =
  '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/></svg>';
const PERSOON =
  '<svg viewBox="0 0 24 24" width="55%" height="55%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>';
const STER =
  '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/></svg>';
const VINK =
  '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';

/** Een beeld met vaste maat en verhouding, zodat de layout niet verspringt. */
const img = (n, alt, { w = 640, h = 360, extra = "", cls = "" } = {}) =>
  `<img${cls ? ` class="${cls}"` : ""} src="${scene(n)}" alt="${alt}" width="${w}" height="${h}" decoding="async"${extra}>`;
const kader = (inhoud, cls = "") => `<div class="nw-afbeelding-kader ${cls}">${inhoud}</div>`;

export const css = `
/* Toestanden */
.nw-afbeelding-kader { position: relative; box-sizing: border-box; width: 100%; max-width: 420px; aspect-ratio: 16 / 9; overflow: hidden; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-container); }
.nw-afbeelding-kader img { display: block; width: 100%; max-width: 100%; height: 100%; object-fit: cover; }
.nw-afbeelding-kader img[hidden] { display: none; }
.nw-afbeelding-kader[data-verhouding="4-3"] { aspect-ratio: 4 / 3; max-width: 320px; }
.nw-afbeelding-kader[data-verhouding="1-1"] { aspect-ratio: 1 / 1; max-width: 200px; }
.nw-afbeelding-sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.nw-afbeelding-laden { background: var(--surface-container); }
.nw-afbeelding-laden::after { content: ""; position: absolute; inset: 0; background: var(--surface-lowest); animation: nw-afbeelding-puls 1.4s ease-in-out infinite; }
@keyframes nw-afbeelding-puls { 0%, 100% { opacity: .15; } 50% { opacity: .65; } }
.nw-afbeelding-terugval { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; box-sizing: border-box; width: 100%; height: 100%; padding: 8px; text-align: center; color: var(--on-surface-variant); font-size: .8rem; line-height: 1.3; }
.nw-afbeelding-terugval[hidden] { display: none; }
.nw-afbeelding-terugval span { min-width: 0; overflow-wrap: break-word; }
.nw-afbeelding-tegel { display: inline-flex; flex: none; align-items: center; justify-content: center; box-sizing: border-box; width: var(--s, 56px); height: var(--s, 56px); border-radius: 8px; background: var(--surface-container); color: var(--on-surface-variant); overflow: hidden; }
.nw-afbeelding-tegel img { width: 100%; height: 100%; object-fit: cover; display: block; }
.nw-afbeelding-rij { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 16px; min-width: 0; }
.nw-afbeelding-rij > p { margin: 0; flex: 1 1 160px; min-width: 0; font-size: .85rem; line-height: 1.4; }
.nw-afbeelding-alt { margin: 6px 0 0; font-size: .75rem; color: var(--on-surface-variant); overflow-wrap: break-word; }
.nw-afbeelding-logo { display: flex; align-items: center; justify-content: center; box-sizing: border-box; width: 100%; max-width: 280px; aspect-ratio: 3 / 1; padding: 8px 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: #fff; }
.nw-afbeelding-logo img { display: block; max-width: 100%; max-height: 100%; width: auto; height: auto; object-fit: contain; }
.nw-afbeelding-logo.klein { max-width: 140px; }
.nw-afbeelding-logos { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 12px 16px; }
.nw-afbeelding-fig { margin: 0; max-width: 420px; }
.nw-afbeelding-fig .nw-afbeelding-kader { max-width: 100%; }
.nw-afbeelding-fig figcaption { display: block; margin-top: 8px; min-height: 0; font-size: .8rem; font-weight: 400; line-height: 1.4; letter-spacing: 0; text-transform: none; color: var(--on-surface-variant); overflow-wrap: break-word; }
.nw-afbeelding-fig figcaption strong { color: var(--on-surface); font-weight: 600; }

/* Varianten */
.im-x-afbeelding-kolom { display: grid; gap: 10px; width: 100%; max-width: 420px; min-width: 0; }
.im-x-afbeelding-kolom .nw-afbeelding-kader { max-width: 100%; }
.im-x-afbeelding-knoppen { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.im-x-afbeelding-knop { display: inline-flex; align-items: center; justify-content: center; gap: 6px; box-sizing: border-box; min-height: 44px; min-width: 44px; padding: 0 14px; border: 1px solid var(--outline); border-radius: 8px; background: var(--surface-lowest); color: var(--on-surface); font: inherit; font-size: .85rem; cursor: pointer; transition: background-color .15s ease; }
.im-x-afbeelding-knop:hover { background: var(--surface-low); }
.im-x-afbeelding-knop:focus-visible, .im-x-afbeelding-thumb:focus-visible, .im-x-afbeelding-open:focus-visible { outline: 3px solid var(--primary); outline-offset: 2px; }
.im-x-afbeelding-knop.primair { background: var(--primary); border-color: var(--primary); color: #fff; }
.im-x-afbeelding-knop.primair:hover { filter: brightness(1.08); background: var(--primary); }
.im-x-afbeelding-knop[hidden] { display: none; }
.im-x-afbeelding-status { margin: 0; font-size: .8rem; color: var(--on-surface-variant); min-height: 1.2em; overflow-wrap: break-word; }
.im-x-afbeelding-status[hidden] { display: none; }

/* 1. Skelet naar scherp: het vlak heeft al de maat van het beeld, pulseert twee keer en geeft dan het beeld vrij */
.im-x-afbeelding-skel { position: absolute; inset: 0; z-index: 1; background: var(--surface-container); opacity: 0; pointer-events: none; animation: im-x-afbeelding-skel 1.6s ease-in-out forwards; }
.im-x-afbeelding-skel::after { content: ""; position: absolute; inset: 0; background: var(--surface-lowest); opacity: .35; }
.im-x-afbeelding-scherp img { animation: im-x-afbeelding-scherp .5s cubic-bezier(.2, .8, .2, 1) 1.3s backwards; }
@keyframes im-x-afbeelding-skel { 0% { opacity: 1; } 25% { opacity: .7; } 50% { opacity: 1; } 75% { opacity: .7; } 100% { opacity: 0; } }
@keyframes im-x-afbeelding-scherp { from { opacity: 0; filter: blur(10px); } to { opacity: 1; filter: blur(0); } }

/* 2. Vergroten in venster */
.im-x-afbeelding-open { position: relative; display: block; width: 100%; padding: 0; border: 0; border-radius: 8px; background: transparent; cursor: zoom-in; }
.im-x-afbeelding-open .nw-afbeelding-kader { max-width: 100%; }
.im-x-afbeelding-lupe { position: absolute; right: 8px; bottom: 8px; z-index: 1; display: inline-flex; align-items: center; gap: 4px; padding: 4px 8px; border-radius: 999px; background: rgba(255,255,255,.92); color: #00288e; font-size: .72rem; font-weight: 600; pointer-events: none; }
.im-x-afbeelding-dlg { box-sizing: border-box; width: calc(100% - 24px); max-width: 640px; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface-lowest); color: var(--on-surface); }
.im-x-afbeelding-dlg::backdrop { background: rgba(15, 42, 92, .45); }
.im-x-afbeelding-dlg[open] { animation: im-x-afbeelding-venster .26s cubic-bezier(.2, .8, .2, 1); }
.im-x-afbeelding-dlg[open]::backdrop { animation: im-x-afbeelding-sluier .26s ease-out; }
.im-x-afbeelding-dlg h4 { margin: 0 0 8px; font-size: .95rem; overflow-wrap: break-word; }
.im-x-afbeelding-dlg img { display: block; width: 100%; height: auto; border-radius: 8px; }
.im-x-afbeelding-dlg .im-x-afbeelding-knoppen { margin-top: 10px; justify-content: flex-end; }
@keyframes im-x-afbeelding-venster { from { opacity: 0; transform: scale(.94); } to { opacity: 1; transform: none; } }
@keyframes im-x-afbeelding-sluier { from { opacity: 0; } to { opacity: 1; } }

/* 3. Bijschrift uitklappen: het paneel schuift over de onderkant van het beeld */
.im-x-afbeelding-paneel { position: absolute; left: 0; right: 0; bottom: 0; z-index: 1; box-sizing: border-box; padding: 10px 12px; background: rgba(255,255,255,.96); border-top: 1px solid var(--outline-variant); font-size: .78rem; line-height: 1.4; color: var(--on-surface); transform: translateY(100%); opacity: 0; visibility: hidden; transition: transform .26s cubic-bezier(.2, .8, .2, 1), opacity .26s ease, visibility 0s linear .26s; }
.im-x-afbeelding-paneel p { margin: 0; overflow-wrap: break-word; }
[aria-expanded="true"] + .nw-afbeelding-kader .im-x-afbeelding-paneel, .im-x-afbeelding-uit .im-x-afbeelding-paneel { transform: none; opacity: 1; visibility: visible; transition-delay: 0s; }
.im-x-afbeelding-pijl { display: inline-block; transition: transform .26s cubic-bezier(.2, .8, .2, 1); }
[aria-expanded="true"] .im-x-afbeelding-pijl { transform: rotate(180deg); }
.im-x-afbeelding-bijschrift { margin: 0; font-size: .8rem; color: var(--on-surface-variant); overflow-wrap: break-word; }

/* 4. Voorstel om bij te snijden: gestippelde paarse rand en herkomstlabel, geen beweging in rust */
.im-x-afbeelding-voorstel { position: relative; overflow: hidden; }
.im-x-afbeelding-voorstel { transition: aspect-ratio .28s cubic-bezier(.2, .8, .2, 1), max-width .28s cubic-bezier(.2, .8, .2, 1); }
.im-x-afbeelding-voorstel img { transform-origin: 50% 50%; transition: transform .28s cubic-bezier(.2, .8, .2, 1); }
.im-x-afbeelding-uitsnede { position: absolute; z-index: 1; left: 30.3%; top: 15%; width: 39.4%; height: 70%; box-sizing: border-box; border: 2px dashed #7c3aed; border-radius: 4px; box-shadow: 0 0 0 100vmax color-mix(in srgb, var(--color-overlay) 40%, transparent); transition: opacity .2s ease; pointer-events: none; }
.im-x-afbeelding-label { position: absolute; z-index: 2; left: 8px; top: 8px; display: inline-flex; align-items: center; gap: 4px; padding: 3px 8px; border-radius: 999px; background: #ede9fe; color: #4c1d95; font-size: .7rem; font-weight: 700; }
.im-x-afbeelding-kolom[data-besluit="over"] .nw-afbeelding-kader.im-x-afbeelding-voorstel { aspect-ratio: 1 / 1; max-width: 260px; }
.im-x-afbeelding-kolom[data-besluit="over"] .im-x-afbeelding-voorstel img { transform: scale(1.43); }
.im-x-afbeelding-kolom[data-besluit] .im-x-afbeelding-uitsnede { opacity: 0; }
.im-x-afbeelding-kolom[data-besluit] .im-x-afbeelding-label { display: none; }

/* 5. Zacht inzoomen: de foto zoomt binnen het kader bij aanwijzen en focus; kiezen toont een vinkje met tekst */
.im-x-afbeelding-tegels { display: grid; grid-template-columns: repeat(auto-fill, minmax(104px, 1fr)); gap: 8px; width: 100%; max-width: 420px; min-width: 0; margin: 0; padding: 0; border: 0; }
.im-x-afbeelding-tegel { position: relative; display: block; box-sizing: border-box; min-width: 44px; min-height: 44px; padding: 0; overflow: hidden; border: 2px solid var(--outline-variant); border-radius: 10px; background: var(--surface-container); cursor: pointer; aspect-ratio: 4 / 3; }
.im-x-afbeelding-tegel img { display: block; width: 100%; height: 100%; object-fit: cover; transition: transform .2s ease-out; }
.im-x-afbeelding-tegel input { position: absolute; inset: 0; z-index: 2; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.im-x-afbeelding-tegel:hover img, .im-x-afbeelding-tegel:has(input:focus-visible) img { transform: scale(1.06); }
.im-x-afbeelding-tegel:has(input:checked) { border-color: var(--primary); }
.im-x-afbeelding-tegel:has(input:focus-visible) { outline: 3px solid var(--primary); outline-offset: 2px; }
.im-x-afbeelding-hoofd { position: absolute; left: 6px; bottom: 6px; z-index: 1; display: inline-flex; align-items: center; gap: 3px; max-width: calc(100% - 12px); box-sizing: border-box; white-space: nowrap; padding: 3px 7px; border-radius: 999px; background: var(--primary); color: #fff; font-size: .7rem; font-weight: 600; opacity: 0; transform: translateY(4px); transition: opacity .18s ease, transform .18s ease; }
.im-x-afbeelding-tegel:has(input:checked) .im-x-afbeelding-hoofd { opacity: 1; transform: none; }

/* 6. Terugval met herstel */
.im-x-afbeelding-terugval-vlak { animation: im-x-afbeelding-zacht .2s ease-out; }
@keyframes im-x-afbeelding-zacht { from { opacity: 0; } to { opacity: 1; } }

/* 7. Galerij met glijdende markering */
.im-x-afbeelding-galerij .nw-afbeelding-kader img { position: absolute; inset: 0; opacity: 0; visibility: hidden; transition: opacity .25s ease, visibility 0s linear .25s; }
.im-x-afbeelding-galerij .nw-afbeelding-kader img[data-actief] { opacity: 1; visibility: visible; transition-delay: 0s; }
.im-x-afbeelding-strook { position: relative; display: flex; gap: 8px; width: 208px; max-width: 100%; padding-bottom: 6px; }
.im-x-afbeelding-thumb { flex: none; box-sizing: border-box; width: 64px; height: 48px; padding: 0; overflow: hidden; border: 1px solid var(--outline-variant); border-radius: 6px; background: var(--surface-container); cursor: pointer; opacity: .75; transition: opacity .15s ease; }
.im-x-afbeelding-thumb[aria-current="true"], .im-x-afbeelding-thumb:hover { opacity: 1; }
.im-x-afbeelding-thumb img { display: block; width: 100%; height: 100%; object-fit: cover; }
.im-x-afbeelding-markering { position: absolute; left: 0; bottom: 0; width: 64px; height: 3px; border-radius: 2px; background: var(--primary); transform: translateX(calc(var(--i, 0) * 72px)); transition: transform .26s cubic-bezier(.2, .8, .2, 1); pointer-events: none; }

/* 8. Rustige camerabeweging: één keer, daarna stil */
.im-x-afbeelding-hero { position: relative; box-sizing: border-box; width: 100%; max-width: 420px; aspect-ratio: 16 / 9; overflow: hidden; border-radius: 10px; background: var(--surface-container); }
.im-x-afbeelding-hero img { display: block; width: 100%; height: 100%; object-fit: cover; transform-origin: 60% 40%; animation: im-x-afbeelding-camera 6s cubic-bezier(.2, .8, .2, 1) both; }
.im-x-afbeelding-scrim { position: absolute; inset: auto 0 0 0; box-sizing: border-box; padding: 28px 14px 12px; background: linear-gradient(180deg, rgba(0,26,94,0), rgba(0,26,94,.82)); color: #fff; }
.im-x-afbeelding-scrim strong { display: block; font-size: 1rem; line-height: 1.25; overflow-wrap: break-word; }
.im-x-afbeelding-scrim span { display: block; margin-top: 2px; font-size: .78rem; opacity: .92; overflow-wrap: break-word; }
@keyframes im-x-afbeelding-camera { from { transform: scale(1); } to { transform: scale(1.07) translate(-1.5%, 1%); } }

@media (prefers-reduced-motion: reduce) {
  .nw-afbeelding-laden::after, .im-x-afbeelding-skel, .im-x-afbeelding-scherp img, .im-x-afbeelding-dlg[open], .im-x-afbeelding-dlg[open]::backdrop, .im-x-afbeelding-terugval-vlak, .im-x-afbeelding-hero img { animation: none !important; }
  .im-x-afbeelding-paneel, .im-x-afbeelding-pijl, .im-x-afbeelding-tegel img, .im-x-afbeelding-hoofd, .im-x-afbeelding-markering, .im-x-afbeelding-voorstel img, .im-x-afbeelding-uitsnede { transition: none !important; }
}
`;

export const js = `(() => {
  const GOED = {};
  document.addEventListener("error", (e) => {
    const b = e.target;
    if (!(b instanceof HTMLImageElement) || !b.hasAttribute("data-afb-demo")) return;
    const k = b.closest("[data-afb-kader]");
    if (!k) return;
    const vlak = k.querySelector("[data-afb-terugval]");
    b.hidden = true;
    if (vlak) vlak.hidden = false;
    const f = b.closest("figure");
    const s = f && f.querySelector("[data-afb-status]");
    if (s) { s.hidden = false; s.textContent = "De afbeelding kon niet worden geladen. Een vervangend vlak neemt de plek in."; }
    const knop = f && f.querySelector("[data-afb-herstel]");
    if (knop) knop.hidden = false;
  }, true);

  const herstel = (f) => {
    const b = f.querySelector("img[data-afb-demo]");
    if (!b) return;
    const vlak = f.querySelector("[data-afb-terugval]");
    const eigen = f.querySelector("[data-afb-herstel]");
    if (eigen && eigen === document.activeElement) {
      const demo = f.querySelector("[data-afb-breek]");
      if (demo) demo.focus({ preventScroll: true });
    }
    if (vlak) vlak.hidden = true;
    b.hidden = false;
    if (GOED[b.id]) b.src = GOED[b.id];
    const s = f.querySelector("[data-afb-status]");
    if (s) { s.hidden = false; s.textContent = "De afbeelding is opnieuw geladen."; }
    const knop = f.querySelector("[data-afb-herstel]");
    if (knop) knop.hidden = true;
  };
  const wis = (f) => {
    f.querySelectorAll("[data-afb-kolom]").forEach((k) => k.removeAttribute("data-besluit"));
    f.querySelectorAll('[data-afb-besluit="terug"]').forEach((k) => { k.hidden = true; });
    const r0 = f.querySelector("input[data-afb-tegel]");
    if (r0) r0.checked = true;
    const v = f.querySelector("[data-afb-voorstel-tekst]");
    if (v) v.textContent = "Voorstel van de assistent, nog niet toegepast: snij bij tot een vierkant rond het pand.";
    f.querySelectorAll("[data-afb-bijschrift]").forEach((k) => k.setAttribute("aria-expanded", "false"));
  };

  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;
    const f = t.closest("figure");
    if (!f) return;

    const breek = t.closest("[data-afb-breek]");
    if (breek) {
      const b = f.querySelector("img[data-afb-demo]");
      if (b && !GOED[b.id]) GOED[b.id] = b.getAttribute("src");
      if (b) b.src = ${JSON.stringify(KAPOT)};
      return;
    }
    if (t.closest("[data-afb-herstel]")) { herstel(f); return; }

    const open = t.closest("[data-afb-open]");
    if (open) {
      const d = f.querySelector("dialog");
      if (!d || d.open) return;
      const r = open.getBoundingClientRect();
      d.showModal();
      const dr = d.getBoundingClientRect();
      d.style.transformOrigin = (r.left + r.width / 2 - dr.left) + "px " + (r.top + r.height / 2 - dr.top) + "px";
      return;
    }
    if (t.closest("[data-afb-sluit]")) { const d = t.closest("dialog"); if (d) d.close(); return; }
    if (t instanceof HTMLDialogElement) { t.close(); return; }

    const bij = t.closest("[data-afb-bijschrift]");
    if (bij) { bij.setAttribute("aria-expanded", bij.getAttribute("aria-expanded") === "true" ? "false" : "true"); return; }

    const besluit = t.closest("[data-afb-besluit]");
    if (besluit) {
      const k = besluit.closest("[data-afb-kolom]");
      const w = besluit.getAttribute("data-afb-besluit");
      const s = k.querySelector("[data-afb-voorstel-tekst]");
      const ong = k.querySelector('[data-afb-besluit="terug"]');
      if (ong) ong.hidden = w === "terug";
      if (w === "over") { k.setAttribute("data-besluit", "over"); s.textContent = "Uitsnede overgenomen door u. Het origineel blijft bewaard."; }
      else if (w === "orig") { k.setAttribute("data-besluit", "orig"); s.textContent = "Origineel behouden. Er is niets gewijzigd."; }
      else { k.removeAttribute("data-besluit"); s.textContent = "Voorstel van de assistent, nog niet toegepast: snij bij tot een vierkant rond het pand."; }
      return;
    }

    const thumb = t.closest("[data-afb-thumb]");
    if (thumb) {
      const i = Number(thumb.getAttribute("data-afb-thumb"));
      f.querySelectorAll("[data-afb-thumb]").forEach((x) => x.setAttribute("aria-current", x === thumb ? "true" : "false"));
      f.querySelectorAll("[data-afb-dia]").forEach((x, n) => { if (n === i) x.setAttribute("data-actief", ""); else x.removeAttribute("data-actief"); });
      const m = f.querySelector(".im-x-afbeelding-markering");
      if (m) m.style.setProperty("--i", String(i));
      const c = f.querySelector("[data-afb-titel]");
      if (c) c.textContent = thumb.getAttribute("data-afb-naam");
    }
  });

  document.addEventListener("im-herspeel", (e) => {
    const f = e.target instanceof Element ? e.target.closest("figure") : null;
    if (!f) return;
    if (f.querySelector("img[data-afb-demo]")) herstel(f);
    wis(f);
  });
})();`;

const FIG = (sceneNr) => scene(sceneNr);

export const sectie = {
  titel: "Afbeelding, figuur en logo",
  doel:
    "Toont een beeld met een vaste maat of verhouding, `object-fit`, een alternatieve tekst en een terugval als het beeld ontbreekt of niet laadt, en een figuur met bijschrift. In de schermen nog per scherm los gebouwd: `<img` 17 keer in 15 bestanden (echte elementen, zonder tests en commentaar; eigen telling 25-11 over .ts en .tsx in apps en packages), onder meer apps/web/src/app/frame/Bovenbalk.tsx, apps/web/src/gemeenschap/experthulp/Gedeeld2.tsx (`AanbodAfbeelding`: met token opgehaald, terugval op een pictogram) en apps/web/src/paginas/BeveiligingPagina.tsx, en `<figure` in 3 bestanden (apps/web/src/paginas/FactuurDocument.tsx, apps/web/src/paginas/ToegangWizard.tsx, packages/ui/src/grafiek/Grafiek.tsx). Alleen de Hub kent een terugval; elders breekt een kapot beeld naar de alternatieve tekst. Een bon of factuur hoort niet hier maar in de documentviewer.",
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/Afbeelding.tsx",
  exports: ["Afbeelding"],
  props: [
    ["src", "string | null", "Adres, data-URI of object-URL; zonder bron meteen de terugval."],
    ["alt / decoratief", "string / true", "Verplicht één van beide: een betekenisvolle `alt`, of `decoratief` (`alt=\"\"`, buiten de leesvolgorde). Een lege alt zonder `decoratief` geeft een TypeScript-fout en een fout bij het tekenen."],
    ["verhouding", "'16/9' | '4/3' | '1/1' | '3/1' | '3/4'", "Vaste verhouding van het kader; standaard 16/9."],
    ["pasIn", "'bedek' | 'bevat'", "`object-fit` cover of contain (logo)."],
    ["breedte / hoogte / laden", "number / number / 'lui' | 'direct'", "Intrinsieke maat en `loading`."],
    ["terugval / herstelbaar", "ReactNode / boolean", "Eigen terugval; standaard een vlak met pictogram en tekst (`role=\"img\"` met de alt en de reden) en de knop *Opnieuw proberen*."],
    ["bijschrift / afgerond", "ReactNode / boolean", "Met bijschrift een `<figure>` met `<figcaption>`."],
  ],
  staten: [
    staat(
      "Laden",
      `<div class="nw-afbeelding-kader nw-afbeelding-laden" role="status"><span class="nw-afbeelding-sr">Afbeelding wordt geladen</span></div>`,
      "Het vlak heeft al de maat en verhouding van het beeld, zodat er niets verspringt als het beeld komt; alleen een zachte puls (alleen `opacity`) toont dat er gewacht wordt. Dit is een bezig-toestand: de puls loopt zolang er geladen wordt en hoort in het product te stoppen zodra het beeld er is.",
    ),
    staat(
      "Geladen met alternatieve tekst",
      `${kader(img(0, "Voorgevel van bakkerij De Korenschoof met een blauw-wit gestreepte luifel", { extra: ' loading="lazy"' }))}<p class="nw-afbeelding-alt">alt: &ldquo;Voorgevel van bakkerij De Korenschoof met een blauw-wit gestreepte luifel&rdquo;</p>`,
      "`object-fit: cover` in een kader met vaste verhouding; `width` en `height` staan op het beeld. De alt-tekst beschrijft de inhoud en staat hier alleen ter uitleg zichtbaar.",
    ),
    staat(
      "Fout of geen beeld: terugvalvlak",
      `<div class="nw-afbeelding-rij"><div class="nw-afbeelding-kader" style="max-width:220px"><div class="nw-afbeelding-terugval" role="img" aria-label="Afbeelding niet beschikbaar">${BEELD}<span>Afbeelding niet beschikbaar</span></div></div><span class="nw-afbeelding-tegel" style="--s:56px" role="img" aria-label="Geen foto van Bakkerij De Korenschoof">${PERSOON}</span><p>Hetzelfde vlak als het beeld zou hebben, in dezelfde maat. De tegel rechts is de terugval van <code>AanbodAfbeelding</code>.</p></div>`,
      "Geen gebroken beeldpictogram en geen verschoven layout: de terugval neemt de plek in en zegt in woorden dat het beeld ontbreekt. Let op: dit is een voorstel. In het product is de terugval van `AanbodAfbeelding` nu een `span` met `aria-hidden` zonder naam, met een pictogram op 50\u00a0% van de tegel; de toegankelijke naam en het pictogram op 55\u00a0% zijn hier nieuw.",
    ),
    staat(
      "Logo in een vaste verhouding",
      `<div class="nw-afbeelding-logos"><div class="nw-afbeelding-logo"><img src="${LOGO}" alt="Bakkerij De Korenschoof" width="240" height="80"></div><div class="nw-afbeelding-logo klein"><img src="${LOGO}" alt="Bakkerij De Korenschoof" width="240" height="80"></div></div><p class="nw-afbeelding-alt">Verhouding 3:1 met <code>object-fit: contain</code>: het logo wordt nooit bijgesneden of uitgerekt, ook niet in het kleine kader.</p>`,
      "Een logo past in het kader (`contain`) en krijgt de naam van de partij als alt-tekst; staat de naam al als tekst ernaast, dan is `alt=\"\"` genoeg.",
    ),
    staat(
      "Figuur met bijschrift",
      `<figure class="nw-afbeelding-fig">${kader(img(1, "Werkplek met een beeldscherm en een plant"))}<figcaption><strong>Afbeelding 1.</strong> Werkplek van de boekhouder in het kantoor aan de Kerkstraat (verzonnen voorbeeld).</figcaption></figure>`,
      "Een echte `figure` met `figcaption`: het bijschrift hoort bij het beeld, loopt door als het smal wordt en blijft onder het beeld staan.",
    ),
    staat(
      "Decoratief beeld en tegel",
      `<div class="nw-afbeelding-rij"><span class="nw-afbeelding-tegel" style="--s:56px"><img src="${FIG(2)}" alt="" width="56" height="56"></span><p>Een decoratief beeld naast tekst heeft <code>alt=""</code>: schermlezers slaan het over. De tekst ernaast draagt de betekenis.</p></div>`,
      "Een leeg alt-attribuut is een bewuste keuze, geen vergeten attribuut; een beeld zonder `alt` is een fout.",
    ),
  ],
  verbeterpunten: [
    "Eén component met verplichte `alt`, vaste verhouding en `width`/`height` voorkomt verspringen en vergeten alt-teksten in 15 bestanden die nu elk hun eigen `<img` schrijven.",
    "De terugval bij een fout bestaat nu alleen in `AanbodAfbeelding`; als standaard in het component krijgt elk beeld (logo, foto, QR-code) een vlak in dezelfde maat en een melding in woorden.",
    "Een eigen `figure` met bijschrift (nu `FactuurDocument.tsx`, `ToegangWizard.tsx`, `Grafiek.tsx`) maakt de koppeling beeld en bijschrift overal gelijk; bonnen en facturen blijven bij de documentviewer.",
  ],
};

const sluit = `<button type="button" class="im-x-afbeelding-knop" data-afb-sluit>Sluiten</button>`;

export const varianten = [
  variant(
    "Skelet naar scherp",
    `<div class="im-x-afbeelding-kolom"><div class="nw-afbeelding-kader im-x-afbeelding-scherp"><div class="im-x-afbeelding-skel" aria-hidden="true"></div>${img(0, "Voorgevel van bakkerij De Korenschoof met een blauw-wit gestreepte luifel")}</div></div>`,
    "Het vlak heeft al de maat van het beeld en pulseert tweemaal; daarna schuift het weg en wordt het beeld in een halve seconde scherp. Speelt alleen bij het eerste tonen. Zonder animaties staat het beeld er direct.",
  ),
  variant(
    "Vergroten in venster",
    `<div class="im-x-afbeelding-kolom"><button type="button" class="im-x-afbeelding-open" data-afb-open aria-haspopup="dialog" aria-label="Vergroot: Werkplek met een beeldscherm en een plant"><div class="nw-afbeelding-kader">${img(1, "")}</div><span class="im-x-afbeelding-lupe" aria-hidden="true">Vergroten</span></button><dialog class="im-x-afbeelding-dlg" aria-labelledby="im-x-afbeelding-dlg-titel"><h4 id="im-x-afbeelding-dlg-titel">Werkplek van de boekhouder</h4>${img(1, "Werkplek met een beeldscherm en een plant, vergroot")}<div class="im-x-afbeelding-knoppen">${sluit}</div></dialog></div>`,
    "De knop opent het beeld in een modaal venster dat uit de plek van de knop komt (vervagen en kleine schaal, 260 ms) met een sluier erachter. Esc, Sluiten of een klik naast het venster sluit; de focus keert terug naar de knop.",
  ),
  variant(
    "Bijschrift uitklappen",
    `<div class="im-x-afbeelding-kolom"><button type="button" class="im-x-afbeelding-knop" data-afb-bijschrift aria-expanded="false" aria-controls="im-x-afbeelding-paneel">Over deze foto <span class="im-x-afbeelding-pijl" aria-hidden="true">&#9662;</span></button><div class="nw-afbeelding-kader">${img(2, "Gestapelde dozen in het magazijn")}<div class="im-x-afbeelding-paneel" id="im-x-afbeelding-paneel"><p>Magazijn van de vestiging Utrecht, eigen foto van 12 november 2026. Voorraadtelling op deze locatie volgt in december.</p></div></div><p class="im-x-afbeelding-bijschrift">Magazijn Utrecht, vestiging Kerkstraat</p></div>`,
    "Het korte bijschrift staat altijd onder het beeld; de knop schuift een paneel met meer uitleg over de onderkant van het beeld (schuiven en vervagen, 260 ms) en draait de pijl. De knop meldt `aria-expanded`.",
  ),
  variant(
    "Voorstel om bij te snijden",
    `<div class="im-x-afbeelding-kolom" data-afb-kolom><div class="nw-afbeelding-kader im-x-afbeelding-voorstel">${img(0, "Voorgevel van bakkerij De Korenschoof")}<span class="im-x-afbeelding-uitsnede" aria-hidden="true"></span><span class="im-x-afbeelding-label">${STER} AI-voorstel</span></div><p class="im-x-afbeelding-status" data-afb-voorstel-tekst role="status">Voorstel van de assistent, nog niet toegepast: snij bij tot een vierkant rond het pand.</p><div class="im-x-afbeelding-knoppen"><button type="button" class="im-x-afbeelding-knop primair" data-afb-besluit="over">Voorstel overnemen</button><button type="button" class="im-x-afbeelding-knop" data-afb-besluit="orig">Origineel houden</button><button type="button" class="im-x-afbeelding-knop" data-afb-besluit="terug" hidden>Ongedaan maken</button></div></div>`,
    "Een AI-voorstel herken je aan het label en de gestippelde paarse uitsnede, niet aan beweging. Pas na een klik van de gebruiker wordt het kader vierkant en toont het precies de uitsnede (280 ms); er wordt niets bewaard of verzonden.",
  ),
  variant(
    "Zacht inzoomen",
    `<fieldset class="im-x-afbeelding-tegels"><legend class="nw-afbeelding-sr">Kies de hoofdfoto</legend>${[
      [0, "Voorgevel"],
      [1, "Werkplek"],
      [2, "Magazijn"],
    ]
      .map(([n, naam]) => `<label class="im-x-afbeelding-tegel"><input type="radio" name="im-x-afbeelding-hoofd" data-afb-tegel${n === 0 ? " checked" : ""}>${img(n, naam, { w: 320, h: 240 })}<span class="im-x-afbeelding-hoofd" aria-hidden="true">${VINK} Hoofdfoto</span></label>`)
      .join("")}</fieldset>`,
    "Kies de hoofdfoto van een relatie: aanwijzen of focus zoomt het beeld rustig in binnen zijn kader (200 ms), kiezen toont een rand en het label *Hoofdfoto*. Het is een echte keuzegroep (radio's in een `fieldset`): altijd precies één hoofdfoto, pijltjestoetsen wisselen, en de stand staat niet alleen in kleur.",
  ),
  variant(
    "Terugval met herstel",
    `<figure class="im-x-afbeelding-kolom" style="margin:0"><div class="nw-afbeelding-kader" data-afb-kader><img id="im-x-afbeelding-fout" data-afb-demo src="${scene(1)}" alt="Werkplek met een beeldscherm en een plant" width="640" height="360" decoding="async"><div class="nw-afbeelding-terugval im-x-afbeelding-terugval-vlak" data-afb-terugval role="img" aria-label="Afbeelding niet beschikbaar" hidden>${BEELD}<span>Afbeelding niet beschikbaar</span></div></div><p class="im-x-afbeelding-status" data-afb-status role="status" hidden></p><div class="im-x-afbeelding-knoppen"><button type="button" class="im-x-afbeelding-knop" data-afb-breek>Laat de bron mislukken (demo)</button><button type="button" class="im-x-afbeelding-knop primair" data-afb-herstel hidden>Opnieuw proberen</button></div></figure>`,
    "Mislukt het laden, dan vervangt een vlak in dezelfde maat het beeld (vervagen, 200 ms) en een melding zegt wat er is gebeurd; *Opnieuw proberen* laadt het beeld weer. De demo-knop veroorzaakt de fout zodat je het kunt zien.",
  ),
  variant(
    "Galerij met glijdende markering",
    `<div class="im-x-afbeelding-kolom im-x-afbeelding-galerij"><div class="nw-afbeelding-kader">${[0, 1, 2]
      .map((n) => img(n, ["Voorgevel van de bakkerij", "Werkplek met een beeldscherm", "Gestapelde dozen in het magazijn"][n], { extra: `${n === 0 ? " data-actief" : ""} data-afb-dia` }))
      .join("")}</div><p class="im-x-afbeelding-bijschrift" data-afb-titel aria-live="polite">Voorgevel</p><div class="im-x-afbeelding-strook">${[
      ["Voorgevel", 0],
      ["Werkplek", 1],
      ["Magazijn", 2],
    ]
      .map(([naam, n]) => `<button type="button" class="im-x-afbeelding-thumb" data-afb-thumb="${n}" data-afb-naam="${naam}" aria-label="Foto ${n + 1} van 3: ${naam}" aria-current="${n === 0 ? "true" : "false"}">${img(n, "", { w: 128, h: 96 })}</button>`)
      .join("")}<span class="im-x-afbeelding-markering" aria-hidden="true"></span></div></div>`,
    "Een streep onder de miniaturen glijdt naar de gekozen foto en het grote beeld wisselt zacht over (250 ms) op dezelfde plek, zodat je ziet waar je naartoe ging. Elke miniatuur is een knop met `aria-current`.",
  ),
  variant(
    "Rustige camerabeweging",
    `<div class="im-x-afbeelding-hero">${img(0, "Voorgevel van bakkerij De Korenschoof")}<div class="im-x-afbeelding-scrim"><strong>Jaaroverzicht 2026</strong><span>Bakkerij De Korenschoof BV</span></div></div>`,
    "Decoratief, alleen voor een openingsbeeld: het beeld zoomt één keer traag in (6 s) en blijft dan staan; de tekst op de blauwe onderrand is altijd leesbaar. Niet voor beelden die de gebruiker moet beoordelen.",
  ),
];
