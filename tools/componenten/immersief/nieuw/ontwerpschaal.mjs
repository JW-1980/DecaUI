// Kandidaat-component Ontwerpschalen (schaduw, afronding, ruimte, lagen). Ontwerp, geen implementatie in packages/ui
// (CLAUDE.md §2.1). Waarden komen uit packages/ui/src/tokens.css, design/DESIGN.md en de Tailwind-standaard (4.3.3).
import { variant, staat } from "../runtime.mjs";

// Schaduwen zoals Tailwind 4.3.3 ze levert (node_modules/tailwindcss/theme.css); de app overschrijft ze niet.
const SCH = {
  1: "0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1)",
  2: "0 10px 15px -3px rgb(0 0 0 / .1), 0 4px 6px -4px rgb(0 0 0 / .1)",
  3: "0 25px 50px -12px rgb(0 0 0 / .25)",
};

const NIVEAUS = [
  [0, "Vlak", "1px-rand, geen schaduw", "Kaart, binnenvak (regel D-8)"],
  [1, "Document", "shadow-sm", "Briefdocument"],
  [2, "Zwevend", "shadow-lg", "Menu&rsquo;s, toelichting bij een veld"],
  [3, "Venster", "shadow-2xl", "Dialoog"],
];
const hoogteTegel = ([n, naam, klasse, gebruik]) =>
  `<li class="nw-os-tegel"><span class="nw-os-vlak nw-os-n${n}"><b>Niveau ${n}</b><span>${naam}</span></span><code>${klasse}</code><small>${gebruik}</small></li>`;
const hoogteLijst = (klas = "") => `<ul class="nw-os-tegels ${klas}" role="list">${NIVEAUS.map(hoogteTegel).join("")}</ul>`;

// [klasse, rem, px, plekken in packages/ui]
const RAND = [
  ["rounded-sm / rounded", ".25rem", 4, "7×"],
  ["rounded-md", ".375rem", 6, "72×"],
  ["rounded-lg", ".5rem", 8, "23×"],
  ["rounded-xl", ".75rem", 12, "3×"],
  ["rounded-2xl", "1rem", 16, "1×"],
  ["rounded-full", "9999px", "rond", "18×"],
];
const randLijst = `<ul class="nw-os-tegels nw-os-rand" role="list">${RAND.map(
  ([k, r, px, n]) => `<li class="nw-os-tegel"><span class="nw-os-rvlak" style="--r:${r}"></span><code>${k}</code><small>${px === "rond" ? "volledig rond" : px + " px"} · ${n}</small></li>`,
).join("")}</ul>`;

// [naam, rem, px, bron]
const RUIMTE = [
  ["gutter", 1, 16, "tokens.css"],
  ["gutter-compact", 0.5, 8, "tokens.css"],
  ["marge", 1.5, 24, "tokens.css"],
  ["marge-paneel", 1, 16, "tokens.css"],
  ["space-xs", 0.25, 4, "DESIGN.md"],
  ["space-sm", 0.5, 8, "DESIGN.md"],
  ["space-md", 0.75, 12, "DESIGN.md"],
  ["space-lg", 1, 16, "DESIGN.md"],
  ["space-xl", 1.5, 24, "DESIGN.md"],
];
const ruimteLijst = `<ul class="nw-os-ruimte" role="list">${RUIMTE.map(
  ([n, rem, px, bron]) => `<li><span class="nw-os-blok" style="--w:${rem}rem" aria-hidden="true"></span><code>${n}</code><span class="nw-os-maat">${px} px</span><small>${bron}</small></li>`,
).join("")}</ul>`;

const schema = `<div class="nw-os-schema" role="img" aria-label="Schema op schaal 1 op 4: bovenbalk 16 px hoog, zijbalk 60 px breed, detailpaneel 85 px breed, statusbalk 8 px hoog, ertussen de inhoud"><i class="nw-os-sb-bb"></i><i class="nw-os-sb-zb"></i><i class="nw-os-sb-in"></i><i class="nw-os-sb-dp"></i><i class="nw-os-sb-st"></i></div>
<dl class="nw-os-legenda"><div><dt>Bovenbalk</dt><dd><code>--spacing-bovenbalk</code> 4 rem · 64 px</dd></div><div><dt>Zijbalk</dt><dd><code>--spacing-zijbalk</code> 15 rem · 240 px</dd></div><div><dt>Zijbalk ingeklapt</dt><dd><code>--spacing-zijbalk-inklap</code> 3,5 rem · 56 px</dd></div><div><dt>Detailpaneel</dt><dd><code>--spacing-detailpaneel</code> 21,25 rem · 340 px</dd></div><div><dt>Statusbalk</dt><dd><code>--spacing-statusbalk</code> 2 rem · 32 px</dd></div></dl>`;

// [z, naam, waar] van boven naar onder; bewijs uit packages/ui en apps/web/src
const LAGEN = [
  ["z-[70]", "Vergrendelwaarschuwing", "App.tsx"],
  ["z-[60]", "Afschermlaag van het vergrendelscherm", "Dialoog.tsx"],
  ["z-50", "Venster, zijpaneel, menu&rsquo;s, melding Nieuwe versie", "Dialoog.tsx, BestandMenu.tsx, NieuweVersie.tsx"],
  ["z-40", "Deklaag achter het venster", "Dialoog.tsx"],
  ["z-30", "Uitklaplijst en toelichting", "Zoekkeuze.tsx, AiToverknop.tsx, VeldFout.tsx"],
  ["z-20", "Toverknop-paneel, acties in een klikbare kaart", "AiToverknop.tsx, Kaart.tsx"],
  ["z-10", "Plakkende wizardvoet, stapper, watermerk", "Wizard.tsx, Stapper.tsx, Watermerk.tsx"],
  ["z-0", "Klikvlak van een klikbare kaart", "Kaart.tsx"],
  ["auto", "Gewone inhoud", "geen z-index"],
];
const lagenLijst = `<ol class="nw-os-lagen" reversed>${LAGEN.map(
  ([z, naam, waar], i) => `<li style="--i:${LAGEN.length - 1 - i}"><code>${z}</code><span>${naam}<small>${waar}</small></span></li>`,
).join("")}</ol>`;

// Donker thema: de echte waarden uit :root[data-theme="dark"] in tokens.css, lokaal gezet zodat de figuur in elk thema hetzelfde toont.
// Licht thema: de echte waarden uit :root in tokens.css (als hsl(), zodat de themavertaler ze niet omzet), lokaal gezet zodat de lichte kant van de vergelijking licht blijft in elk thema.
const LICHT = `--surface: hsl(231.429 100.000% 98.627%); --surface-lowest: hsl(0.000 0.000% 100.000%); --on-surface: hsl(212.432 62.712% 11.569%); --on-surface-variant: hsl(232.000 9.934% 29.608%); --outline-variant: hsl(236.471 16.832% 80.196%);`;
const DONKER = `--surface: #101418; --surface-lowest: #0b0e11; --surface-low: #181d22; --surface-container: #1f252b; --surface-high: #2a3138; --on-surface: #e6eaf0; --on-surface-variant: #b8c2cc; --outline: #8c98a4; --outline-variant: #46515c; --primary: #aac7ff; --secondary: #8fb3ff;`;

export const css = `
.states > .state:has(.nw-os-breed), .im-grid > .im-state:has(.nw-os-breed) { grid-column: 1 / -1; }
.nw-os-tegels, .nw-os-ruimte, .nw-os-lagen { list-style: none; margin: 0; padding: 0; min-width: 0; }
.nw-os-tegels { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(130px, 100%), 1fr)); gap: 14px; }
.nw-os-tegel { display: grid; gap: 6px; align-content: start; min-width: 0; padding: 4px 4px 8px; }
.nw-os-tegel code, .nw-os-ruimte code, .nw-os-lagen code, .nw-os-legenda code { font: 600 .74rem var(--mono); color: var(--primary); overflow-wrap: anywhere; }
.nw-os-tegel small, .nw-os-ruimte small, .nw-os-lagen small { color: var(--on-surface-variant); font-size: .76rem; overflow-wrap: anywhere; }
.nw-os-vlak { display: grid; align-content: center; gap: 2px; min-height: 76px; padding: 10px 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); color: var(--on-surface); font-size: .84rem; }
.nw-os-vlak b { font-size: .86rem; }
.nw-os-vlak span { color: var(--on-surface-variant); font-size: .78rem; }
.nw-os-n1 { box-shadow: ${SCH[1]}; }
.nw-os-n2 { box-shadow: ${SCH[2]}; }
.nw-os-n3 { box-shadow: ${SCH[3]}; }
.nw-os-rvlak { display: block; width: 56px; height: 56px; border: 1px solid var(--outline); border-radius: var(--r); background: var(--surface-low); }
.nw-os-ruimte { display: grid; gap: 4px; }
.nw-os-ruimte li { display: grid; grid-template-columns: 24px minmax(0, 1fr) auto; grid-template-areas: "b n m" "b s s"; align-items: center; column-gap: 12px; min-height: 44px; padding: 4px 0; border-bottom: 1px solid var(--outline-variant); }
.nw-os-blok { grid-area: b; width: var(--w); height: var(--w); max-width: 24px; background: var(--secondary); border-radius: 2px; opacity: .8; }
.nw-os-ruimte code { grid-area: n; }
.nw-os-maat { grid-area: m; font-variant-numeric: tabular-nums; font-size: .84rem; font-weight: 600; white-space: nowrap; }
.nw-os-ruimte small { grid-area: s; }
.nw-os-schema { position: relative; display: grid; grid-template: 16px minmax(70px, 90px) 8px / 60px minmax(0, 1fr) 85px; gap: 1px; width: 100%; max-width: 420px; border: 1px solid var(--outline); border-radius: 6px; overflow: hidden; background: var(--outline-variant); }
.nw-os-schema i { display: block; background: var(--surface-low); }
.nw-os-sb-bb { grid-area: 1 / 1 / 2 / 4; background: var(--primary) !important; opacity: .85; }
.nw-os-sb-zb { grid-area: 2 / 1 / 3 / 2; background: var(--surface-container) !important; }
.nw-os-sb-in { grid-area: 2 / 2 / 3 / 3; background: var(--surface-lowest) !important; }
.nw-os-sb-dp { grid-area: 2 / 3 / 3 / 4; background: var(--surface-container) !important; }
.nw-os-sb-st { grid-area: 3 / 1 / 4 / 4; background: var(--secondary) !important; opacity: .7; }
.nw-os-legenda { display: grid; gap: 6px; margin: 12px 0 0; }
.nw-os-legenda div { display: flex; flex-wrap: wrap; column-gap: 8px; align-items: baseline; }
.nw-os-legenda dt { min-width: 8.5em; font-weight: 600; font-size: .84rem; }
.nw-os-legenda dd { margin: 0; min-width: 0; font-size: .8rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.nw-os-lagen { display: grid; gap: 6px; }
.nw-os-lagen li { display: grid; grid-template-columns: 4.2em minmax(0, 1fr); gap: 10px; align-items: start; min-height: 44px; padding: 6px 10px 6px calc(10px + var(--i) * 2px); border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); font-size: .84rem; }
.nw-os-lagen li > span { display: grid; min-width: 0; overflow-wrap: anywhere; }
.nw-os-lagen li:first-child { border-color: var(--outline); }
.nw-os-donker { ${DONKER} padding: 14px; border-radius: 10px; background: var(--surface); color: var(--on-surface); }
.nw-os-donker .nw-os-vlak { background: var(--surface-lowest); }
.nw-os-donker .nw-os-n3 { box-shadow: ${SCH[3]}; }
.nw-os-kantlijnen { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(190px, 100%), 1fr)); gap: 14px; }
.nw-os-kader { display: grid; gap: 6px; min-width: 0; }
.nw-os-kader > b { font-size: .8rem; }
.nw-os-scherm { background: var(--surface); border: 1px solid var(--outline); border-radius: 8px; padding: var(--k); min-width: 0; }
.nw-os-scherm > div { display: grid; gap: 6px; padding: 10px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); font-size: .8rem; }
.nw-os-scherm i { display: block; height: 8px; border-radius: 3px; background: var(--outline-variant); }
.nw-os-scherm i:nth-child(2) { width: 70%; }
.nw-os-kader small { color: var(--on-surface-variant); font-size: .76rem; overflow-wrap: anywhere; }

/* ========== Varianten ========== */
.im-x-ontwerpschaal-niveau, .im-x-ontwerpschaal-kopie, .im-x-ontwerpschaal-rand, .im-x-ontwerpschaal-ruimte, .im-x-ontwerpschaal-lagen, .im-x-ontwerpschaal-donker, .im-x-ontwerpschaal-stapel, .im-x-ontwerpschaal-trap { display: grid; gap: 12px; width: 100%; min-width: 0; max-width: 100%; }
.im-x-os-set { margin: 0; padding: 0; border: 0; min-width: 0; }
.im-x-os-set > legend { padding: 0; margin-bottom: 6px; font-size: .8rem; font-weight: 600; color: var(--on-surface-variant); }
.im-x-os-keuzes { display: flex; flex-wrap: wrap; gap: 6px; }
.im-x-os-keuzes input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.im-x-os-keuzes label { display: inline-flex; align-items: center; justify-content: center; min-width: 44px; min-height: 44px; padding: 0 12px; border: 1px solid var(--outline); border-radius: 8px; background: var(--surface-lowest); color: var(--primary); font-size: .84rem; font-weight: 600; cursor: pointer; transition: background-color .15s, color .15s; }
.im-x-os-keuzes input:checked + label { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }
.im-x-os-keuzes input:focus-visible + label { outline: 2px solid var(--secondary); outline-offset: 2px; }
.im-x-os-podium { display: grid; place-items: center; min-height: 130px; padding: 18px; border-radius: 10px; background: var(--surface-low); min-width: 0; }
.im-x-os-kaart { position: relative; display: grid; gap: 2px; width: min(100%, 260px); padding: 14px 16px; border: 1px solid var(--outline-variant); border-radius: var(--r, 8px); background: var(--surface-lowest); color: var(--on-surface); font-size: .86rem; }
.im-x-os-kaart b { overflow-wrap: anywhere; }
.im-x-os-kaart span { font-variant-numeric: tabular-nums; color: var(--on-surface-variant); }
.im-x-os-laag { position: absolute; inset: -1px; border-radius: inherit; opacity: 0; transition: opacity .2s cubic-bezier(.2,.8,.2,1); pointer-events: none; }
.im-x-os-l1 { box-shadow: ${SCH[1]}; }
.im-x-os-l2 { box-shadow: ${SCH[2]}; }
.im-x-os-l3 { box-shadow: ${SCH[3]}; }
.im-x-ontwerpschaal-niveau:has(#im-x-ontwerpschaal-n1:checked) .im-x-os-l1,
.im-x-ontwerpschaal-niveau:has(#im-x-ontwerpschaal-n2:checked) .im-x-os-l2,
.im-x-ontwerpschaal-niveau:has(#im-x-ontwerpschaal-n3:checked) .im-x-os-l3 { opacity: 1; }
.im-x-os-uitleg { margin: 0; min-height: 2.8em; font-size: .82rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.im-x-os-uitleg [data-n] { display: none; }
.im-x-ontwerpschaal-niveau:has(#im-x-ontwerpschaal-n0:checked) [data-n="0"], .im-x-ontwerpschaal-niveau:has(#im-x-ontwerpschaal-n1:checked) [data-n="1"], .im-x-ontwerpschaal-niveau:has(#im-x-ontwerpschaal-n2:checked) [data-n="2"], .im-x-ontwerpschaal-niveau:has(#im-x-ontwerpschaal-n3:checked) [data-n="3"] { display: inline; }
.im-x-os-uitleg code, .im-x-os-tabel code, .im-x-os-status code { font: 600 .76rem var(--mono); color: var(--primary); }

/* 2 */
.im-x-os-tabel { display: grid; gap: 6px; margin: 0; padding: 0; list-style: none; }
.im-x-os-kopieer { display: grid; grid-template-columns: minmax(0, 1fr) auto 20px; align-items: center; gap: 10px; width: 100%; min-height: 44px; padding: 6px 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); color: var(--on-surface); font: inherit; font-size: .84rem; text-align: left; cursor: pointer; transition: background-color .15s, border-color .15s; }
.im-x-os-kopieer:hover { background: var(--surface-low); }
.im-x-os-kopieer code { overflow-wrap: anywhere; }
.im-x-os-kopieer .w { font-variant-numeric: tabular-nums; color: var(--on-surface-variant); white-space: nowrap; }
.im-x-os-kopieer svg { width: 18px; height: 18px; fill: none; stroke: var(--primary); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.im-x-os-kopieer .vink { stroke-dasharray: 24; stroke-dashoffset: 24; transition: stroke-dashoffset .2s ease-out; }
.im-x-os-kopieer .doos { transition: opacity .15s; }
.im-x-os-kopieer[data-gelukt] { border-color: var(--succes-rand, var(--outline)); background: var(--succes-vlak, var(--surface-low)); }
.im-x-os-kopieer[data-gelukt] .vink { stroke-dashoffset: 0; stroke: var(--succes-tekst, var(--primary)); }
.im-x-os-kopieer[data-gelukt] .doos { opacity: 0; }
.im-x-os-status { margin: 0; min-height: 1.6em; font-size: .8rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }

/* 3 */
.im-x-os-bereik { display: grid; gap: 6px; }
.im-x-os-bereik input[type=range] { width: 100%; min-height: 44px; margin: 0; accent-color: var(--secondary); }
.im-x-os-stappen { display: flex; justify-content: space-between; gap: 4px; margin: 0; padding: 0 6px; list-style: none; font-size: .72rem; color: var(--on-surface-variant); }
.im-x-os-stappen li { min-width: 0; text-align: center; overflow-wrap: anywhere; }
.im-x-ontwerpschaal-rand .im-x-os-kaart { transition: border-radius .2s cubic-bezier(.2,.8,.2,1); }

/* 4 */
.im-x-ontwerpschaal-ruimte { --p: 16px; }
.im-x-ontwerpschaal-ruimte:has(#im-x-ontwerpschaal-p4:checked) { --p: 4px; }
.im-x-ontwerpschaal-ruimte:has(#im-x-ontwerpschaal-p8:checked) { --p: 8px; }
.im-x-ontwerpschaal-ruimte:has(#im-x-ontwerpschaal-p12:checked) { --p: 12px; }
.im-x-ontwerpschaal-ruimte:has(#im-x-ontwerpschaal-p16:checked) { --p: 16px; }
.im-x-ontwerpschaal-ruimte:has(#im-x-ontwerpschaal-p24:checked) { --p: 24px; }
.im-x-ontwerpschaal-ruimte .im-x-os-kaart { gap: 0; padding: 0; width: min(100%, 280px); overflow: hidden; }
.im-x-os-binnen { display: grid; gap: 2px; padding: var(--p); box-shadow: inset 0 0 0 var(--p) rgb(49 107 243 / .16); }
.im-x-os-binnen > span { display: grid; gap: 2px; padding: 6px 8px; border: 1px dashed var(--secondary); border-radius: 4px; background: var(--surface-lowest); }

/* 5 */
.im-x-os-wissel { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 14px; border: 1px solid var(--outline); border-radius: 8px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-size: .84rem; font-weight: 600; cursor: pointer; justify-self: start; max-width: 100%; }
.im-x-os-wissel[aria-pressed="true"], .im-x-os-wissel[aria-checked="true"] { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }
.im-x-os-stapelbak { position: relative; height: 170px; min-width: 0; transition: height .28s cubic-bezier(.2,.8,.2,1); }
.im-x-ontwerpschaal-lagen:has(.im-x-os-wissel[aria-pressed="true"]) .im-x-os-stapelbak { height: 260px; }
.im-x-os-plaat { position: absolute; left: 0; right: 0; top: 0; display: grid; grid-template-columns: 4.2em minmax(0, 1fr); gap: 8px; align-items: start; height: 40px; padding: 3px 10px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); box-shadow: 0 -2px 6px rgb(0 0 0 / .06); font-size: .8rem; line-height: 1.3; overflow: hidden; transform: translateY(calc(var(--i) * 26px)); transition: transform .28s cubic-bezier(.2,.8,.2,1); z-index: var(--i); }
.im-x-os-plaat code { font: 600 .74rem var(--mono); color: var(--primary); padding-top: 2px; }
.im-x-os-plaat > span { min-width: 0; overflow-wrap: anywhere; line-height: 1.3; }
.im-x-ontwerpschaal-lagen:has(.im-x-os-wissel[aria-pressed="true"]) .im-x-os-plaat { transform: translateY(calc(var(--i) * 44px)); }

/* 6 */
.im-x-os-schaal { ${LICHT} display: grid; gap: 12px; padding: 14px; border-radius: 10px; background: var(--surface); color: var(--on-surface); transition: background-color .22s, color .22s; min-width: 0; }
.im-x-os-schaal .rij { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(110px, 100%), 1fr)); gap: 12px; }
.im-x-os-schaal .t { display: grid; gap: 2px; min-height: 64px; align-content: center; padding: 8px 10px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); font-size: .8rem; transition: background-color .22s, border-color .22s; }
.im-x-os-schaal .t span { color: var(--on-surface-variant); font-size: .74rem; }
.im-x-os-schaal .t.s2 { box-shadow: ${SCH[2]}; }
.im-x-os-schaal .t.s3 { box-shadow: ${SCH[3]}; }
.im-x-ontwerpschaal-donker:has([aria-checked="true"]) .im-x-os-schaal { ${DONKER} }
.im-x-os-melding { margin: 0; min-height: 2.8em; font-size: .8rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.im-x-os-melding .d { display: none; }
.im-x-ontwerpschaal-donker:has([aria-checked="true"]) .im-x-os-melding .l { display: none; }
.im-x-ontwerpschaal-donker:has([aria-checked="true"]) .im-x-os-melding .d { display: inline; }

/* 7: decoratief */
.im-x-os-wereld { display: grid; place-items: center; min-height: 190px; padding: 18px; border-radius: 12px; background: linear-gradient(135deg, #eef2ff, #e4ecff 60%, #f1ecff); overflow: hidden; min-width: 0; }
.im-x-os-stapel { position: relative; width: min(100%, 220px); height: 130px; transform-style: preserve-3d; }
.im-x-os-stapel > i { position: absolute; inset: 0; border: 1px solid #9db4ee; border-radius: 10px; background: #fff; transform: translateZ(calc(var(--z) * 14px)) translateY(calc(var(--z) * -6px)); }
.im-x-os-stapel > i:nth-child(1) { --z: 0; box-shadow: 0 1px 3px rgb(15 42 92 / .1); }
.im-x-os-stapel > i:nth-child(2) { --z: 1; box-shadow: 0 6px 10px -3px rgb(15 42 92 / .12); }
.im-x-os-stapel > i:nth-child(3) { --z: 2; box-shadow: 0 12px 20px -6px rgb(15 42 92 / .16); }
.im-x-os-stapel > i:nth-child(4) { --z: 3; box-shadow: 0 20px 32px -10px rgb(15 42 92 / .22); display: grid; place-items: center; font-style: normal; font-size: .8rem; font-weight: 700; color: #00288e; }
.im-x-ontwerpschaal-stapel:has([aria-pressed="true"]) .im-x-os-stapel { --rx: 14deg; --ry: -18deg; }

/* 8 */
.im-x-os-trap { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 12px; padding: 14px 10px 6px; min-width: 0; }
.im-x-os-trap > div { flex: 1 1 90px; min-width: 0; min-height: 70px; display: grid; align-content: center; gap: 2px; padding: 8px 10px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); font-size: .8rem; animation: im-x-ontwerpschaal-trap .45s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(var(--n) * 90ms); }
.im-x-os-trap > div span { color: var(--on-surface-variant); font-size: .74rem; }
.im-x-os-trap > div:nth-child(2) { box-shadow: ${SCH[1]}; }
.im-x-os-trap > div:nth-child(3) { box-shadow: ${SCH[2]}; }
.im-x-os-trap > div:nth-child(4) { box-shadow: ${SCH[3]}; }
@keyframes im-x-ontwerpschaal-trap { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }

@media (prefers-reduced-motion: reduce) {
  .im-x-os-laag, .im-x-os-plaat, .im-x-os-stapelbak, .im-x-os-schaal, .im-x-os-schaal .t, .im-x-os-kopieer, .im-x-os-kopieer .vink, .im-x-ontwerpschaal-rand .im-x-os-kaart, .im-x-os-keuzes label { transition: none; }
  .im-x-os-trap > div { animation: none; }
}
@media (forced-colors: active) {
  .nw-os-vlak, .im-x-os-kaart, .im-x-os-plaat { forced-color-adjust: auto; border-color: CanvasText; }
}
`;

export const js = `(() => {
  const RAND = [["rounded-sm", "4 px", "4px"], ["rounded-md", "6 px", "6px"], ["rounded-lg", "8 px", "8px"], ["rounded-xl", "12 px", "12px"], ["rounded-2xl", "16 px", "16px"], ["rounded-full", "volledig rond", "40px"]];
  document.addEventListener("input", (e) => {
    const r = e.target.closest && e.target.closest("[data-os-rand]");
    if (!r) return;
    const fig = r.closest(".im-x-ontwerpschaal-rand");
    const s = RAND[Number(r.value)] || RAND[1];
    fig.querySelector(".im-x-os-kaart").style.setProperty("--r", s[2]);
    fig.querySelector("[data-os-rand-uit]").innerHTML = "<code>" + s[0] + "</code> &middot; " + s[1];
    r.setAttribute("aria-valuetext", s[0] + ", " + s[1]);
  });
  const terug = new WeakMap();
  const zet = (fig, tekst, knop) => {
    const st = fig.querySelector("[data-os-kopie-status]");
    if (st) st.textContent = tekst;
    fig.querySelectorAll("[data-os-kopie]").forEach((k) => k.removeAttribute("data-gelukt"));
    clearTimeout(terug.get(fig));
    if (knop) {
      knop.setAttribute("data-gelukt", "");
      terug.set(fig, setTimeout(() => { knop.removeAttribute("data-gelukt"); if (st) st.textContent = ""; }, 2400));
    }
  };
  document.addEventListener("click", async (e) => {
    const k = e.target.closest && e.target.closest("[data-os-kopie]");
    if (!k) return;
    const fig = k.closest(".im-x-ontwerpschaal-kopie");
    const naam = k.getAttribute("data-os-kopie");
    try {
      await navigator.clipboard.writeText("var(" + naam + ")");
      zet(fig, "Gekopieerd: var(" + naam + ")", k);
    } catch (fout) {
      zet(fig, "Kopi\\u00ebren lukt hier niet. Selecteer " + naam + " en kopieer zelf.", null);
    }
  });
  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest("[data-os-trap]");
    if (!k) return;
    const rij = k.closest(".im-x-ontwerpschaal-trap").querySelector(".im-x-os-trap");
    const delen = rij.querySelectorAll(":scope > div");
    delen.forEach((d) => { d.style.animation = "none"; });
    void rij.offsetWidth;
    delen.forEach((d) => { d.style.animation = ""; });
  });
  document.addEventListener("im-herspeel", (e) => {
    const fig = e.target.querySelector && e.target.querySelector(".im-x-ontwerpschaal-kopie");
    if (fig) zet(fig, "", null);
  });
})();`;

const wisselKnop = (tekst, rol = "pressed") =>
  rol === "switch"
    ? `<button type="button" class="im-x-os-wissel" role="switch" aria-checked="false" data-im-wissel>${tekst}</button>`
    : `<button type="button" class="im-x-os-wissel" aria-pressed="false" data-im-wissel>${tekst}</button>`;

const keuzes = (naam, legend, items, standaard) =>
  `<fieldset class="im-x-os-set"><legend>${legend}</legend><div class="im-x-os-keuzes">${items
    .map(([id, label]) => `<input type="radio" name="${naam}" id="${naam.replace(/-n$|-p$/, "")}-${id}"${id === standaard ? " checked" : ""}><label for="${naam.replace(/-n$|-p$/, "")}-${id}">${label}</label>`)
    .join("")}</div></fieldset>`;

export const sectie = {
  titel: "Ontwerpschalen (schaduw, afronding, ruimte, lagen)",
  doel: "Een overzicht van de schalen van het ontwerpsysteem: schaduw per hoogteniveau, afronding, ruimte, vaste layoutmaten en z-lagen, in licht en donker, zoals Bootstrap Utilities (Shadows, Borders, Spacing, Z-index) en de themavariabelen van Tailwind. Nog geen component in packages/ui; nu verspreid: schaduwklassen shadow-sm tot shadow-2xl in 18 bestanden en rounded-klassen in 437 bestanden (eigen telling 25-11 over .ts- en .tsx-bestanden in apps en packages), z-lagen in onder meer packages/ui/src/componenten/Dialoog.tsx en apps/web/src/app/App.tsx, en de maten in packages/ui/src/tokens.css. De --spacing-gutter-, -marge- en -marge-paneel-tokens worden in 0 bestanden als hulpklasse gebruikt: schermen schrijven p-4 en p-6.",
  props: [
    ["schaal", `"hoogte" | "afronding" | "ruimte" | "layout" | "lagen"`, "Welke schaal getoond wordt; standaard alle vijf onder elkaar."],
    ["thema", `"huidig" | "licht" | "donker"`, "Welke tokenwaarden de figuur toont; standaard het actieve thema."],
    ["toonWaarden", "boolean", "Toont naast elke trede de klasse of het token met de echte waarde."],
    ["kopieerbaar", "boolean", "Maakt van elke tokennaam een knop die `var(--naam)` naar het klembord kopieert."],
    ["compact", "boolean", "Een regel per trede, voor in een zijpaneel of de handleiding."],
  ],
  staten: [
    staat(
      "Hoogteniveaus 0 tot 3",
      `<div class="nw-os-breed">${hoogteLijst()}</div>`,
      "Regel D-8: diepte komt uit vlaktinten en 1px-randen; schaduw alleen voor wat boven de pagina zweeft. Daarom kent een gewone kaart geen schaduw (niveau 0). Waarden: Tailwind 4.3.3, door de app niet overschreven. In de thema&rsquo;s `gradient` en `nocturne` vervangen `--weergave-schaduw-kaart` (niveau 1 op elke kaart) en `--weergave-schaduw-venster` (niveau 3) deze waarden.",
    ),
    staat(
      "Afrondingsschaal",
      randLijst,
      "Tailwind-treden zoals de app ze gebruikt (`rounded-none` en de zijdeklassen zoals `rounded-t-lg` staan er niet bij); het getal is het aantal plekken in packages/ui. Let op: `design/DESIGN.md` noemt `sm` 2 px en `DEFAULT` 4 px, terwijl `rounded-sm` in Tailwind 4 al 4 px is. Een bevinding, geen nieuw token.",
    ),
    staat(
      "Ruimteschaal met maten",
      ruimteLijst,
      "De vierkantjes tonen de echte maat (hoogstens 24 px). `space-xs` tot `space-xl` staan alleen in `design/DESIGN.md`, niet in `tokens.css`.",
    ),
    staat(
      "Vaste layoutmaten op schaal",
      `<div class="nw-os-breed">${schema}</div>`,
      "Schaal 1 op 4, de inhoud is de rest. Op een smal venster (onder 1024 px) wordt de zijbalk een uitschuifpaneel en het detailpaneel een lade onder de inhoud (UI-spec §3.1).",
    ),
    staat(
      "Z-lagen van inhoud tot melding",
      `<div class="nw-os-breed">${lagenLijst}</div>`,
      "Bovenaan het hoogst. Waarden en bestanden uit eigen telling in packages/ui en apps/web/src. Menu&rsquo;s en vensters delen z-50; welke boven ligt, hangt dan af van de volgorde in de pagina.",
    ),
    staat(
      "Hetzelfde in het donkere thema",
      `<div class="nw-os-donker"><div class="nw-os-breed">${hoogteLijst()}</div></div>`,
      "Waarden uit `:root[data-theme=&quot;dark&quot;]`. Een zwarte schaduw is op een donkere pagina bijna onzichtbaar; de hoogte blijft leesbaar door de 1px-rand (`outline-variant`) en de deklaag achter een venster.",
    ),
    staat(
      "Kantlijn op smal en breed",
      `<div class="nw-os-kantlijnen"><div class="nw-os-kader"><b>Vanaf 1024 px: 24 px</b><div class="nw-os-scherm" style="--k:24px"><div><i></i><i></i><i></i></div></div><small>Marge rond de inhoud (<code>--spacing-marge</code> 1,5 rem).</small></div><div class="nw-os-kader"><b>Onder 1024 px: 16 px</b><div class="nw-os-scherm" style="--k:16px"><div><i></i><i></i><i></i></div></div><small>Reflow tot 320 px (UI-spec §3.1). <code>--spacing-gutter-compact</code> (8 px) bestaat, maar wordt nu nergens gebruikt.</small></div></div>`,
      "De schaal zelf is gelijk op elk scherm; alleen de kantlijn van de inhoud krimpt.",
    ),
  ],
  verbeterpunten: [
    "Schalen die elk scherm met losse Tailwind-klassen kiest (shadow in 18, rounded in 437 bestanden) krijgen hier één benoemde plek: een nieuw scherm kiest een niveau of trede, geen losse waarde.",
    "Voorstel: één ladder van z-lagen als tokens (inhoud, plakkend, uitklap, deklaag, venster, melding, vergrendelen). Nu delen menu&rsquo;s en vensters z-50 en staan z-[60] en z-[70] los in de code.",
    "Voorstel: de verschillen in `design/DESIGN.md` (afronding sm en DEFAULT, `space-*` zonder token, ongebruikte `gutter-compact`) eerst door de operator laten beslissen en dan in `tokens.css` gelijktrekken; hier is niets nieuws verzonnen.",
  ],
};

export const varianten = [
  variant(
    "Niveaukiezer",
    `<div class="im-x-ontwerpschaal-niveau">${keuzes("im-x-ontwerpschaal-n", "Hoogteniveau", [["n0", "0 Vlak"], ["n1", "1 Document"], ["n2", "2 Zwevend"], ["n3", "3 Venster"]], "n0")}<div class="im-x-os-podium"><div class="im-x-os-kaart"><i class="im-x-os-laag im-x-os-l1" aria-hidden="true"></i><i class="im-x-os-laag im-x-os-l2" aria-hidden="true"></i><i class="im-x-os-laag im-x-os-l3" aria-hidden="true"></i><b>Factuur 2026-0142</b><span>€ 1.234,56</span></div></div><p class="im-x-os-uitleg" role="status"><span data-n="0">Niveau 0: alleen een 1px-rand, zoals een kaart.</span><span data-n="1">Niveau 1: <code>shadow-sm</code>, een document op de pagina.</span><span data-n="2">Niveau 2: <code>shadow-lg</code>, menu&rsquo;s en toelichtingen.</span><span data-n="3">Niveau 3: <code>shadow-2xl</code>, een venster.</span></p></div>`,
    "De kaart blijft op zijn plek; alleen de schaduw vloeit in 200 ms in. Kies met de pijltoetsen of een tik. Dit is de rustige standaard: functioneel, zonder aanwijzereffect.",
  ),
  variant(
    "Tokennaam kopiëren",
    `<div class="im-x-ontwerpschaal-kopie"><ul class="im-x-os-tabel" role="list">${[["--spacing-gutter", "1 rem"], ["--spacing-marge", "1,5 rem"], ["--spacing-bovenbalk", "4 rem"], ["--spacing-zijbalk", "15 rem"], ["--spacing-statusbalk", "2 rem"]]
      .map(([n, w]) => `<li><button type="button" class="im-x-os-kopieer" data-os-kopie="${n}" aria-label="Kopieer var(${n}), waarde ${w}"><code>${n}</code><span class="w">${w}</span><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect class="doos" x="8" y="8" width="12" height="12" rx="2"/><path class="doos" d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/><path class="vink" d="M5 12.5l4.5 4.5L19 7"/></svg></button></li>`)
      .join("")}</ul><p class="im-x-os-status" role="status" aria-live="polite" data-os-kopie-status></p></div>`,
    "Een tik kopieert `var(--naam)`; op de plek van de knop tekent zich een vinkje en na enkele seconden keert alles terug. Lukt het klembord niet (bijvoorbeeld zonder toestemming), dan zegt de regel eronder dat in gewone taal.",
  ),
  variant(
    "Afronding live",
    `<div class="im-x-ontwerpschaal-rand"><div class="im-x-os-podium"><div class="im-x-os-kaart" style="--r:6px"><b>Betaalverzoek</b><span>€ 482,10</span></div></div><div class="im-x-os-bereik"><label for="im-x-ontwerpschaal-r">Afronding</label><input type="range" id="im-x-ontwerpschaal-r" min="0" max="5" step="1" value="1" data-os-rand aria-valuetext="rounded-md, 6 px"><ol class="im-x-os-stappen" aria-hidden="true"><li>sm</li><li>md</li><li>lg</li><li>xl</li><li>2xl</li><li>vol</li></ol></div><p class="im-x-os-uitleg" role="status" data-os-rand-uit><code>rounded-md</code> &middot; 6 px</p></div>`,
    "Sleep of gebruik de pijltoetsen: de kaart krijgt de gekozen afronding en de regel eronder noemt de klasse. Het voorbeeld verandert alleen mee met de invoer. De volledig ronde trede gebruikt hier 40 px, zodat de overgang gelijkmatig loopt; de klasse `rounded-full` is in de app 9999 px.",
  ),
  variant(
    "Ruimte als zone",
    `<div class="im-x-ontwerpschaal-ruimte">${keuzes("im-x-ontwerpschaal-p", "Binnenruimte", [["p4", "xs 4"], ["p8", "sm 8"], ["p12", "md 12"], ["p16", "lg 16"], ["p24", "xl 24"]], "p16")}<div class="im-x-os-podium"><div class="im-x-os-kaart"><div class="im-x-os-binnen"><span><b>Factuurregel</b><span>Advies, 2 uur · € 190,00</span></span></div></div></div><p class="im-x-os-uitleg">De blauwe zone is de binnenruimte; de gestippelde rand is de inhoud.</p></div>`,
    "Kies een tree: de kaart krijgt die binnenruimte en de zone eromheen kleurt zacht blauw, zodat je de maat ziet in plaats van leest. Verspringt direct, zonder animatie.",
  ),
  variant(
    "Lagen uit elkaar",
    `<div class="im-x-ontwerpschaal-lagen">${wisselKnop("Lagen uit elkaar halen")}<ol class="im-x-os-stapelbak" aria-label="Z-lagen van onder naar boven">${[
      ["auto", "Inhoud"],
      ["z-10", "Plakkende voet"],
      ["z-30", "Uitklaplijst"],
      ["z-40", "Deklaag"],
      ["z-50", "Venster"],
      ["z-[70]", "Waarschuwing"],
    ]
      .map(([z, n], i) => `<li class="im-x-os-plaat" style="--i:${i}"><code>${z}</code><span>${n}</span></li>`)
      .join("")}</ol></div>`,
    "In rust liggen de lagen als een waaier op elkaar, elk met een leesbare rand; de knop schuift ze in 280 ms uit elkaar. Aangeduid met `aria-pressed`; de lijst blijft onder en boven dezelfde volgorde houden.",
  ),
  variant(
    "Licht en donker naast elkaar",
    `<div class="im-x-ontwerpschaal-donker">${wisselKnop("Donker thema", "switch")}<div class="im-x-os-schaal"><div class="rij"><div class="t"><b>Niveau 0</b><span>1px-rand</span></div><div class="t s2"><b>Niveau 2</b><span>shadow-lg</span></div><div class="t s3"><b>Niveau 3</b><span>shadow-2xl</span></div></div></div><p class="im-x-os-melding" role="status"><span class="l">Licht: de schaduw draagt de hoogte, de rand houdt het vlak herkenbaar.</span><span class="d">Donker: de schaduw verdwijnt bijna; de rand en de deklaag dragen de hoogte.</span></p></div>`,
    "Eén schakelaar wisselt de tokens van licht naar donker; kleuren vloeien in 220 ms over op dezelfde plek. De tekst eronder past mee, zodat het niet alleen aan kleur blijkt.",
  ),
  variant(
    "Stapel met diepte",
    `<div class="im-x-ontwerpschaal-stapel">${wisselKnop("Stapel kantelen")}<div class="im-x-os-wereld"><div class="im-x-os-stapel" data-im-tilt="6" role="img" aria-label="Vier kaarten op elkaar, van vlak tot venster"><i></i><i></i><i></i><i>Venster</i></div></div></div>`,
    "Decoratief: vier kaarten tonen de niveaus als echte diepte. De stapel kantelt licht met de aanwijzer; de knop kantelt hem vast voor toetsenbord en aanraking.",
  ),
  variant(
    "Trap bij eerste tonen",
    `<div class="im-x-ontwerpschaal-trap"><button type="button" class="im-x-os-wissel" data-os-trap>Toon de niveaus</button><div class="im-x-os-trap"><div style="--n:0"><b>Niveau 0</b><span>Vlak</span></div><div style="--n:1"><b>Niveau 1</b><span>Document</span></div><div style="--n:2"><b>Niveau 2</b><span>Zwevend</span></div><div style="--n:3"><b>Niveau 3</b><span>Venster</span></div></div></div>`,
    "Bij het eerste tonen komen de vier niveaus na elkaar binnen, samen in ongeveer 700 ms, en staan daarna stil. De knop *Toon de niveaus* speelt de trap opnieuw af; zonder animatie staan ze er direct.",
  ),
];
