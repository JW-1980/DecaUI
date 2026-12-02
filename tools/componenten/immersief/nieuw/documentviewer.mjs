// Documentviewer (pdf en beeld): zeven toestanden en acht immersieve varianten.
// Component: packages/ui/src/componenten/Documentviewer.tsx (VERVOLG-30-11-2); deze toestanden en varianten zijn ontwerp. De viewer toont alleen: hij rekent niets en leest
// niets uit; een markering komt van de scan (OCR-regel §0.4: het gemarkeerde bedrag staat letterlijk in de tekst).
// Zoomen verandert de breedte van het blad (geen transform), zodat het documentvlak echt kan schuiven; draaien en de
// varianten animeren alleen transform en opacity. Alle voorbeeldgegevens zijn verzonnen.
import { variant, staat } from "../runtime.mjs";

const N = "nw-documentviewer";
const X = "im-x-documentviewer";
let teller = 0;
const uid = (p = N) => `${p}-${++teller}`;

const PAD = {
  min: "M5 12h14",
  plus: "M12 5v14M5 12h14",
  draai: "M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7",
  links: "M15 6l-6 6 6 6",
  rechts: "M9 6l6 6-6 6",
  down: "M12 4v11M7 10l5 5 5-5M5 20h14",
  vol: "M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5",
  sluit: "M6 6l12 12M18 6L6 18",
  op: "M6 15l6-6 6 6",
  neer: "M6 9l6 6 6-6",
};
const ic = (n) => `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="${PAD[n]}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const knop = (dv, label, icoon, { uit = false, extra = "" } = {}) =>
  `<button type="button" class="${N}-k" data-dv="${dv}" aria-label="${label}" title="${label}"${uit ? " disabled" : ""}${extra}>${ic(icoon)}</button>`;

const BESTAND = {
  pdf: { naam: "Factuur-2026-118.pdf", soort: "PDF", grootte: "84 kB", titel: "Factuur 2026-118 van Drukkerij Lindeboom" },
  beeld: { naam: "Bon-kantoorhandel.jpg", soort: "JPEG", grootte: "1,2 MB", titel: "Bon van Kantoorhandel De Ganzenveer" },
};

const m = (sleutel, tekst, mk) => `<span class="${N}-m${mk === sleutel ? " im-aan" : ""}" data-m="${sleutel}">${tekst}</span>`;
const factuur1 = (mk) => `<div class="${N}-dkop"><div><p class="${N}-dnaam">${m("leverancier", "Drukkerij Lindeboom", mk)}</p><p class="${N}-dklein">Voorbeeldstraat 12, 1234 AB Voorbeeldstad</p></div><p class="${N}-dsoort">Factuur</p></div>
<dl class="${N}-dgeg"><div><dt>Factuurnummer</dt><dd>2026-118</dd></div><div><dt>Factuurdatum</dt><dd>${m("datum", "14-11-2026", mk)}</dd></div><div><dt>Aan</dt><dd>Bakkerij De Hoek</dd></div></dl>
<table class="${N}-dtab"><thead><tr><th scope="col">Omschrijving</th><th scope="col">Bedrag</th></tr></thead><tbody>
<tr><td>Visitekaartjes, 500 stuks</td><td>€&nbsp;85,00</td></tr><tr><td>Folders A5, 1.000 stuks</td><td>€&nbsp;240,00</td></tr><tr><td>Ontwerp en opmaak</td><td>€&nbsp;87,50</td></tr></tbody>
<tfoot><tr><td>Subtotaal</td><td>€&nbsp;412,50</td></tr><tr><td>Btw</td><td>€&nbsp;86,63</td></tr><tr class="${N}-dtot"><td>Totaal</td><td>${m("totaal", "€&nbsp;499,13", mk)}</td></tr></tfoot></table>
<p class="${N}-dvoet">Pagina 1 van 2</p>`;
const balk = (b) => `<span class="${N}-dlijn" style="width:${b}%"></span>`;
const factuur2 = () => `<p class="${N}-dnaam">Leveringsvoorwaarden</p><div class="${N}-dtekst">${[96, 88, 92, 70, 95, 84, 60].map(balk).join("")}</div>
<p class="${N}-dklein">Op deze levering zijn de algemene voorwaarden van Drukkerij Lindeboom van toepassing.</p><div class="${N}-dtekst">${[90, 94, 76, 52].map(balk).join("")}</div><p class="${N}-dvoet">Pagina 2 van 2</p>`;
const bon = () => `<div class="${N}-bon"><p class="${N}-bkop">Kantoorhandel<br>De Ganzenveer</p><p>12-11-2026 10:42</p><p class="${N}-bregel"><span>Printpapier A4</span><span>6,95</span></p><p class="${N}-bregel"><span>Ordners, 2 st.</span><span>7,90</span></p><p class="${N}-bregel"><span>Pennen</span><span>3,49</span></p><p class="${N}-bregel ${N}-btot"><span>Totaal</span><span>€&nbsp;18,34</span></p><p>Betaald met pin</p><p class="${N}-bkop">Dank u wel</p></div>`;

const blad = (o, n) => {
  const pdf = o.soort === "pdf";
  const ar = pdf ? 0.7071 : 0.75;
  const dwars = o.draai % 180 !== 0 ? ` ${N}-dwars` : "";
  const inhoud = pdf ? (n === 1 ? factuur1(o.markeer) : factuur2()) : bon();
  const spot = o.spot ? ` data-im-spot style="--my:${o.spot}%"` : "";
  return `<div class="${N}-blad${dwars}${pdf ? "" : ` ${N}-beeld`}" data-pagina="${n}" style="--ar:${ar};--z:${o.zoom / 100};--r:${o.draai}deg"><article class="${N}-papier" aria-label="Pagina ${n} van ${o.paginas}"${spot}>${o.laag || ""}${inhoud}</article></div>`;
};

/** De viewer. Opties: soort, paginas, zoom, draai, staat (klaar | laden | fout), klasse, voor (naast het vlak), inVlak, kopNa. */
const viewer = (opties = {}) => {
  const o = { soort: "pdf", paginas: 2, zoom: 100, draai: 0, staat: "klaar", klasse: "", voor: "", inVlak: "", kopNa: "", markeer: null, spot: 0, laag: "", hoogte: 0, volKnop: "", ...opties };
  if (o.soort === "beeld") o.paginas = 1;
  const b = BESTAND[o.soort];
  const id = uid();
  const uit = o.staat !== "klaar";
  const paginaBed = o.paginas > 1 && !uit
    ? `<span class="${N}-groep">${knop("vorige", "Vorige pagina", "links", { uit: true })}<span class="${N}-p"><span class="${N}-pw">Pagina </span><span class="${N}-pnr">1</span> van ${o.paginas}</span>${knop("volgende", "Volgende pagina", "rechts", { uit })}</span>`
    : "";
  const bed = `<div class="${N}-bed" role="toolbar" aria-label="Bediening van het document" aria-controls="${id}-vlak"><span class="${N}-groep">${knop("uit", "Uitzoomen", "min", { uit: uit || o.zoom <= 50 })}<output class="${N}-z" id="${id}-z" aria-live="polite" aria-label="Zoom">${o.zoom}%</output>${knop("in", "Inzoomen", "plus", { uit: uit || o.zoom >= 300 })}${knop("draai", "Een kwartslag draaien", "draai", { uit })}${o.volKnop}<a class="${N}-k" href="#${id}" data-dv="download" aria-label="${b.naam} downloaden" title="Downloaden">${ic("down")}</a></span>${paginaBed}</div>`;
  let inhoud;
  if (o.staat === "laden")
    inhoud = `<div class="${N}-laad" role="status"><div class="${N}-lblad" aria-hidden="true"><div class="skeleton title"></div><div class="skeleton"></div><div class="skeleton"></div><div class="skeleton short"></div></div><p><span class="spinner" aria-hidden="true"></span> Het document wordt geladen…</p></div>`;
  else if (o.staat === "fout")
    inhoud = `<div class="alert alert-aandacht ${N}-fout" role="alert"><strong>Dit document kan hier niet worden getoond.</strong><p>Het bestand is mogelijk beschadigd of in een vorm die de browser niet opent. Download het en open het in een ander programma; het origineel blijft bewaard.</p><a class="btn btn-secondary ${N}-down" href="#${id}" data-dv="download">${ic("down")}<span>${b.naam} downloaden (${b.grootte})</span></a></div>`;
  else inhoud = `<div class="${N}-stapel">${Array.from({ length: o.paginas }, (_, i) => blad(o, i + 1)).join("")}</div>`;
  const vlak = `<div class="${N}-vlak" id="${id}-vlak" role="region" tabindex="0" aria-label="${b.titel}"${o.staat === "laden" ? ' aria-busy="true"' : ""}${o.hoogte ? ` style="--dv-h:${o.hoogte}px"` : ""}>${inhoud}${o.inVlak}</div>`;
  return `<section class="${N} ${o.klasse}" id="${id}" aria-label="Brondocument" data-zoom="${o.zoom}" data-draai="${o.draai}" data-pagina="1"><div class="${N}-kop"><p class="${N}-titel"><span class="badge badge-neutraal">${b.soort}</span><span class="${N}-naam">${b.naam}</span></p>${bed}</div>${o.kopNa}<div class="${N}-romp">${o.voor}${vlak}</div></section>`;
};

const veld = (id, label, waarde, extra = "") =>
  `<div class="field"><label class="label" for="${id}">${label}</label><input class="input" id="${id}" value="${waarde}" readonly${extra}>${""}</div>`;
const gegevens = (p, kort = false) =>
  `<form class="${N}-geg" aria-label="Gegevens van de factuur">${veld(`${p}-lev`, "Leverancier", "Drukkerij Lindeboom")}${kort ? "" : veld(`${p}-dat`, "Factuurdatum", "14-11-2026")}${veld(`${p}-tot`, "Totaal", "€ 499,13")}<p class="hint">Overgenomen uit de scan; controleer en keur goed.</p></form>`;

export const css = `
.states > .state:has(.${N}-vol), .im-grid > .im-state:has(.${N}-vol) { grid-column: 1 / -1; }
.${N} { container-type: inline-size; display: flex; flex-direction: column; width: 100%; min-width: 0; max-width: 100%; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); overflow: hidden; }
.${N}-kop { display: flex; flex-wrap: wrap; align-items: center; gap: 2px 8px; padding: 4px 6px 4px 12px; border-bottom: 1px solid var(--outline-variant); }
.${N}-titel { flex: 1 1 150px; display: flex; align-items: center; gap: 8px; min-width: 0; margin: 0; padding: 6px 0; font-size: .84rem; font-weight: 600; }
.${N}-naam { min-width: 0; overflow-wrap: anywhere; }
.${N}-bed { display: flex; flex-wrap: wrap; align-items: center; gap: 0 10px; min-width: 0; }
.${N}-groep { display: flex; align-items: center; }
.${N}-k { position: relative; display: inline-grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 0; border-radius: 8px; background: transparent; color: var(--primary); font: inherit; cursor: pointer; text-decoration: none; }
.${N}-k:hover:not(:disabled) { background: var(--surface-low); }
.${N}-k:disabled { color: #8a8c99; cursor: not-allowed; }
.${N}-k:focus-visible, .${N}-vlak:focus-visible { outline: 2px solid var(--secondary); outline-offset: -2px; }
.${N}-z { min-width: 46px; text-align: center; font-size: .8rem; font-variant-numeric: tabular-nums; color: var(--on-surface); }
.${N}-p { padding: 0 2px; font-size: .8rem; white-space: nowrap; font-variant-numeric: tabular-nums; }
.${N}-romp { display: flex; min-width: 0; }
.${N}-vlak { position: relative; flex: 1 1 auto; min-width: 0; height: var(--dv-h, 330px); overflow: auto; padding: 12px; background: var(--surface-low); overscroll-behavior: contain; }
.${N}-stapel { display: flex; flex-wrap: wrap; gap: 12px; }
.${N}-blad { container-type: inline-size; position: relative; flex: none; width: calc(var(--z, 1) * 100%); margin-inline: auto; aspect-ratio: var(--ar); }
.${N}-blad.${N}-dwars { aspect-ratio: 1 / var(--ar); }
.${N}-papier { --k: 1; position: absolute; left: 50%; top: 50%; width: calc(var(--k) * 100cqi); aspect-ratio: var(--ar); overflow: hidden; padding: 2.2em 2.3em; border: 1px solid #d5d7e2; border-radius: 2px; background: #fff; color: #1f2937; font-size: calc(var(--k) * 100cqi / 34); line-height: 1.35; transform: translate(-50%, -50%) rotate(var(--r, 0deg)); }
.${N}-dwars .${N}-papier { --k: var(--ar); }
.${N}-papier p { margin: 0; }
.${N}-dkop { display: flex; justify-content: space-between; gap: 1em; margin-bottom: 1.6em; }
.${N}-dnaam { font-size: 1.35em; font-weight: 700; color: #0b1c30; }
.${N}-dklein { color: #555866; }
.${N}-dsoort { font-size: 1.5em; font-weight: 700; letter-spacing: .06em; color: #1e40af; text-transform: uppercase; }
.${N}-dgeg { display: grid; gap: .2em; margin: 0 0 1.4em; }
.${N}-dgeg div { display: flex; gap: 1em; }
.${N}-dgeg dt { width: 8em; color: #555866; }
.${N}-dgeg dd { margin: 0; }
.${N}-dtab { width: 100%; border-collapse: collapse; font-size: 1em; }
.${N}-dtab th, .${N}-dtab td { padding: .35em 0; border-bottom: 1px solid #e3e5ee; text-align: left; }
.${N}-dtab th:last-child, .${N}-dtab td:last-child { text-align: right; white-space: nowrap; }
.${N}-dtab thead th { color: #555866; font-weight: 600; }
.${N}-dtot td { font-weight: 700; border-bottom: 0; }
.${N}-dvoet { position: absolute; left: 0; right: 0; bottom: 1.6em; text-align: center; color: #6b6e7c; font-size: .9em; }
.${N}-dtekst { display: grid; gap: .55em; margin: 1.2em 0; }
.${N}-dlijn { display: block; height: .55em; border-radius: .3em; background: #e6e8f0; }
.${N}-beeld .${N}-papier { display: grid; place-items: center; padding: 0; border-color: #c9ccd8; background: linear-gradient(160deg, #d9dce4, #c9cdd8); }
.${N}-bon { width: 58%; padding: 1.6em 1.4em; background: #fdfdfb; color: #222; font-family: var(--mono); font-size: 1.05em; box-shadow: 0 .2em .6em rgba(11,28,48,.18); transform: rotate(-1.5deg); }
.${N}-bon p { margin: 0 0 .45em; }
.${N}-bkop { text-align: center; font-weight: 700; }
.${N}-bregel { display: flex; justify-content: space-between; gap: .6em; }
.${N}-btot { padding-top: .4em; border-top: 1px dashed #777; font-weight: 700; }
.${N}-bregel span:last-child { white-space: nowrap; }
.${N}-m { border-radius: .2em; }
.${N}-m.im-aan { background: var(--aandacht-vlak); box-shadow: 0 0 0 .18em var(--aandacht-rand); }
.${N}-laad { display: grid; justify-items: center; gap: 12px; }
.${N}-laad p { display: flex; align-items: center; gap: 8px; margin: 0; color: var(--on-surface-variant); font-size: .86rem; }
.${N}-lblad { display: flex; flex-direction: column; gap: 10px; width: min(100%, 240px); aspect-ratio: .7071; padding: 22px 18px; border: 1px solid var(--outline-variant); border-radius: 2px; background: #fff; }
.${N}-lblad .skeleton { height: 12px; }
.${N}-fout { max-width: 460px; margin: 24px auto 0; background: var(--surface-lowest); }
.${N}-fout .btn { margin-top: 10px; max-width: 100%; height: auto; padding: 8px 14px; text-align: left; }
.${N}-fout .btn span { overflow-wrap: anywhere; }
.${N}-naast { container-type: inline-size; width: 100%; min-width: 0; }
.${N}-naast-in { display: grid; gap: 16px; }
@container (min-width: 720px) { .${N}-naast-in { grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); align-items: start; } }
.${N}-geg { display: grid; gap: 12px; min-width: 0; margin: 0; }
.${N}-tel { width: 100%; max-width: 320px; margin: 0 auto; padding: 10px; border: 1px solid var(--outline-variant); border-radius: 26px; background: var(--surface); }
.${N}-tel .${N}-naast-in { gap: 12px; }

/* 1 Vloeiend zoomen */
.${X}-vloei .${N}-z { position: relative; padding-bottom: 6px; }
.${X}-vloei .${N}-z::after { content: ""; position: absolute; left: 6px; right: 6px; bottom: 2px; height: 3px; border-radius: 2px; background: linear-gradient(90deg, #00288e, #316bf3); transform: scaleX(var(--zf, .333)); transform-origin: left; transition: transform .45s cubic-bezier(.2,.8,.2,1); }
.${X}-vloei .${N}-z::before { content: ""; position: absolute; left: 6px; right: 6px; bottom: 2px; height: 3px; border-radius: 2px; background: #dbe6ff; }
.${X}-vloei .${N}-papier { transition: box-shadow .4s; }
.${X}-vloei .${N}-vlak:focus-within .${N}-papier, .${X}-vloei .${N}-vlak:hover .${N}-papier { box-shadow: 0 6px 18px rgba(0,40,142,.10); }

/* 2 Leesliniaal */
.${X}-lijn .${N}-papier { cursor: crosshair; }
.${X}-lijn-laag { position: absolute; inset: 0; pointer-events: none; transform: translateY(var(--my, 48%)); transition: transform .3s cubic-bezier(.2,.8,.2,1); }
.${X}-lijn-laag::before { content: ""; position: absolute; left: 0; right: 0; top: -.9em; height: 1.8em; background: rgba(49,107,243,.09); border-block: 1px solid rgba(49,107,243,.45); box-shadow: 0 -60em 0 60em rgba(11,28,48,.05); }

/* 3 Herkomst van de velden */
.${X}-herk { display: grid; gap: 10px; width: 100%; min-width: 0; }
.${X}-herk-knoppen { display: flex; flex-wrap: wrap; gap: 6px; }
.${X}-herk-knoppen button { min-height: 44px; padding: 0 14px; border: 1px solid var(--outline-variant); border-radius: 999px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-size: .84rem; font-weight: 600; cursor: pointer; transition: background .3s, border-color .3s; }
.${X}-herk-knoppen button[aria-pressed="true"] { background: #eef2ff; border-color: #316bf3; }
.${X}-herk .${N}-m { position: relative; transition: background .4s; }
.${X}-herk .${N}-m::after { content: ""; position: absolute; inset: -.3em -.4em; border: .16em solid #316bf3; border-radius: .35em; opacity: 0; transform: scale(1.25); transition: opacity .35s, transform .45s cubic-bezier(.2,.8,.2,1); pointer-events: none; }
.${X}-herk .${N}-m.im-aan { background: rgba(49,107,243,.12); box-shadow: none; }
.${X}-herk .${N}-m.im-aan::after { opacity: 1; transform: none; }
.${X}-herk-uitleg { margin: 0; padding: 8px 12px; border-left: 3px solid #316bf3; border-radius: 4px; background: #f3f6ff; font-size: .84rem; }

/* 4 Miniaturen */
.${X}-mini .${N}-romp { flex-direction: column; }
@container (min-width: 480px) { .${X}-mini .${N}-romp { flex-direction: row; } .${X}-mini-rij { flex-direction: column; border-right: 1px solid var(--outline-variant); border-bottom: 0 !important; } }
.${X}-mini-rij { display: flex; gap: 8px; padding: 8px; border-bottom: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.${X}-duim { position: relative; display: grid; justify-items: center; gap: 4px; min-width: 56px; min-height: 44px; padding: 4px; border: 0; border-radius: 8px; background: transparent; color: var(--on-surface-variant); font: inherit; font-size: .72rem; cursor: pointer; }
.${X}-duim span:first-child { display: grid; gap: 3px; align-content: start; width: 38px; aspect-ratio: .7071; padding: 5px 4px; border: 1px solid var(--outline-variant); border-radius: 2px; background: #fff linear-gradient(#e6e8f0, #e6e8f0) 4px 6px / 60% 3px no-repeat; transition: border-color .3s, transform .4s cubic-bezier(.2,.8,.2,1); }
.${X}-duim span:first-child::before, .${X}-duim span:first-child::after { content: ""; height: 2px; margin-top: 8px; background: #e6e8f0; }
.${X}-duim[aria-current="page"] { color: var(--primary); font-weight: 700; }
.${X}-duim[aria-current="page"] span:first-child { border-color: #316bf3; box-shadow: 0 0 0 2px #dbe6ff; transform: translateY(-2px); }
.${X}-duim:hover span:first-child { border-color: #316bf3; }

/* 5 Rechtzetten */
.${X}-recht .${N}-blad { aspect-ratio: 1; }
.${X}-recht .${N}-papier { --k: .75; transition: transform .6s cubic-bezier(.2,.8,.2,1); }
.${X}-recht-hint { display: flex; align-items: center; gap: 8px; margin: 0; padding: 8px 12px; border-bottom: 1px solid var(--outline-variant); background: #f3f6ff; font-size: .84rem; }
.${X}-recht-hint::before { content: ""; flex: none; width: 8px; height: 8px; border-radius: 50%; background: #316bf3; }
.${X}-recht.${X}-goed .${X}-recht-hint::before { background: var(--succes-tekst); }
.${X}-recht:not(.${X}-goed) [data-dv="draai"]::after { content: ""; position: absolute; inset: 6px; border-radius: 50%; border: 2px solid #316bf3; opacity: 0; animation: im-x-documentviewer-wijs 1.6s cubic-bezier(.2,.8,.2,1) .4s 2; }
.${X}-recht [data-dv="draai"] svg { transition: transform .6s cubic-bezier(.2,.8,.2,1); }
.${X}-recht.${X}-goed [data-dv="draai"] svg { transform: rotate(360deg); }
@keyframes im-x-documentviewer-wijs { 0% { opacity: .7; transform: scale(.8); } 100% { opacity: 0; transform: scale(1.35); } }

/* 6 Telefoon met volledig scherm */
.${X}-tel { position: relative; overflow: hidden; }
.${X}-laag { position: absolute; inset: 0; z-index: 3; display: flex; flex-direction: column; border-radius: 26px; background: var(--surface-lowest); visibility: hidden; opacity: 0; transform: translateY(24px); transition: opacity .35s, transform .45s cubic-bezier(.2,.8,.2,1), visibility 0s .45s; }
.${X}-laag.im-aan { visibility: visible; opacity: 1; transform: none; transition: opacity .35s, transform .45s cubic-bezier(.2,.8,.2,1), visibility 0s; }
.${X}-laag .${N} { flex: 1; border: 0; border-radius: 26px; }
.${X}-laag .${N}, .${X}-laag .${N}-romp { min-height: 0; }
.${X}-laag .${N}-romp { flex: 1; }
.${X}-laag .${N}-vlak { height: auto; }
.${X}-laag .${N} { flex-direction: column-reverse; }
.${X}-laag .${N}-kop { border-bottom: 0; border-top: 1px solid var(--outline-variant); justify-content: center; padding: 6px; }
.${X}-laag .${N}-titel { display: none; }

/* 7 Werkbalk in de duimzone */
.${X}-duimzone .${N}-kop { border-bottom: 0; }
.${X}-duimzone .${N}-bed { position: absolute; left: 50%; bottom: 10px; z-index: 2; width: max-content; max-width: calc(100% - 10px); justify-content: center; padding: 2px 6px; border: 1px solid rgba(196,197,213,.9); border-radius: 999px; background: rgba(255,255,255,.82); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); box-shadow: 0 4px 14px rgba(0,40,142,.12); transform: translateX(-50%); transition: transform .45s cubic-bezier(.2,.8,.2,1), opacity .3s; }
.${X}-duimzone { position: relative; }
.${X}-duimzone .${N}-bed { flex-wrap: nowrap; gap: 0; padding: 2px 1px; }
.${X}-duimzone .${N}-bed .${N}-k { width: 40px; height: 40px; }
.${X}-duimzone .${N}-bed .${N}-k::after { content: ""; position: absolute; inset: -2px; }
.${X}-duimzone [data-dv="vorige"], .${X}-duimzone [data-dv="volgende"], .${X}-duimzone .${N}-pw { display: none; }
.${X}-duimzone .${N}-z { position: absolute; width: 1px; height: 1px; min-width: 0; overflow: hidden; clip: rect(0 0 0 0); }
.${X}-duimzone .${N}-p { padding: 0 3px 0 5px; border-left: 1px solid var(--outline-variant); font-size: .76rem; }
.${X}-duimzone .${N}-vlak { padding-bottom: 76px; }
.${X}-duimzone .${N}-papier { box-shadow: 0 3px 12px rgba(11,28,48,.08); }
.${X}-duimzone.${X}-weg .${N}-bed { transform: translate(-50%, 8px); opacity: .55; }
.${X}-duimzone .${N}-bed:focus-within, .${X}-duimzone .${N}-bed:hover { transform: translateX(-50%); opacity: 1; }

/* 8 Spreidweergave */
.${X}-spreid-keus { display: inline-flex; margin: 0; padding: 0; border: 1px solid var(--outline-variant); border-radius: 8px; overflow: hidden; }
.${X}-spreid-keus legend { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
.${X}-spreid-keus button { min-height: 44px; padding: 0 12px; border: 0; background: var(--surface-lowest); color: var(--primary); font: inherit; font-size: .82rem; font-weight: 600; cursor: pointer; }
.${X}-spreid-keus button + button { border-left: 1px solid var(--outline-variant); }
.${X}-spreid-keus button[aria-pressed="true"] { background: #eef2ff; box-shadow: inset 0 -2px 0 #316bf3; }
.${X}-spreid-balk { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 12px; border-bottom: 1px solid var(--outline-variant); font-size: .8rem; color: var(--on-surface-variant); }
.${N}.${X}-twee .${N}-blad { width: calc(var(--z, 1) * (50% - 6px)); }
.${X}-spreid .${N}-papier { box-shadow: 0 2px 8px rgba(11,28,48,.06); }

@media (prefers-reduced-motion: reduce) {
  .${X}-vloei .${N}-z::after, .${X}-lijn-laag, .${X}-herk .${N}-m::after, .${X}-duim span:first-child, .${X}-recht .${N}-papier, .${X}-recht [data-dv="draai"] svg, .${X}-laag, .${X}-duimzone .${N}-bed { transition: none !important; }
  .${X}-recht [data-dv="draai"]::after { animation: none !important; }
}
`;

export const js = `(() => {
  const N = "nw-documentviewer", X = "im-x-documentviewer";
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const STAP = [50, 75, 100, 125, 150, 200, 300];
  const gedrag = rustig ? "auto" : "smooth";
  const zelf = (v, sel) => [...v.querySelectorAll(sel)].filter((el) => el.closest("." + N) === v);
  // Wordt de knop met de focus uitgeschakeld, dan gaat de focus eerst naar de tegenoverliggende knop (of het vlak).
  const zet = (v, k, uit, ander) => {
    if (uit && document.activeElement === k) {
      const o = zelf(v, '[data-dv="' + ander + '"]').find((x) => !x.disabled) || v.querySelector("." + N + "-vlak");
      if (o) o.focus({ preventScroll: true });
    }
    k.disabled = uit;
  };
  const meld = (v, tekst) => { const o = v.querySelector("." + N + "-z"); if (o) o.textContent = tekst; };
  function zoom(v, nieuw) {
    const oud = Number(v.dataset.zoom || 100);
    if (nieuw === oud) return;
    v.dataset.zoom = nieuw;
    const bladen = zelf(v, "." + N + "-blad");
    bladen.forEach((b) => b.style.setProperty("--z", nieuw / 100));
    meld(v, nieuw + "%");
    v.style.setProperty("--zf", (nieuw / 300).toFixed(3));
    zelf(v, '[data-dv="uit"]').forEach((k) => zet(v, k, false, "in"));
    zelf(v, '[data-dv="in"]').forEach((k) => zet(v, k, false, "uit"));
    zelf(v, '[data-dv="uit"]').forEach((k) => zet(v, k, nieuw <= STAP[0], "in"));
    zelf(v, '[data-dv="in"]').forEach((k) => zet(v, k, nieuw >= STAP[STAP.length - 1], "uit"));
    if (!rustig && v.classList.contains(X + "-vloei"))
      bladen.forEach((b) => b.firstElementChild.animate([{ scale: String(oud / nieuw) }, { scale: "1" }], { duration: 420, easing: "cubic-bezier(.2,.8,.2,1)" }));
  }
  function pagina(v, n) {
    const max = zelf(v, "[data-pagina]").length;
    v.dataset.pagina = n;
    const t = v.querySelector("." + N + "-pnr"); if (t) t.textContent = n;
    zelf(v, '[data-dv="vorige"]').forEach((k) => zet(v, k, false, "volgende"));
    zelf(v, '[data-dv="volgende"]').forEach((k) => zet(v, k, false, "vorige"));
    zelf(v, '[data-dv="vorige"]').forEach((k) => zet(v, k, n <= 1, "volgende"));
    zelf(v, '[data-dv="volgende"]').forEach((k) => zet(v, k, n >= max, "vorige"));
    v.querySelectorAll("[data-dv-duim]").forEach((d) => { if (Number(d.dataset.dvDuim) === n) d.setAttribute("aria-current", "page"); else d.removeAttribute("aria-current"); });
  }
  function naarPagina(v, n) {
    const vlak = v.querySelector("." + N + "-vlak"), b = vlak && vlak.querySelector('[data-pagina="' + n + '"]');
    if (!b) return;
    vlak.scrollTo({ top: b.offsetTop - 12, left: b.offsetLeft - 12, behavior: gedrag });
    pagina(v, n);
  }
  function draai(v) {
    const r = Number(v.dataset.draai || 0) + 90;
    v.dataset.draai = r;
    zelf(v, "." + N + "-blad").forEach((b) => { b.style.setProperty("--r", r + "deg"); b.classList.toggle(N + "-dwars", r % 180 !== 0); });
    meld(v, (v.dataset.zoom || 100) + "%");
    const hint = v.querySelector("." + X + "-recht-hint");
    if (hint) {
      const goed = r % 360 === 0;
      v.classList.toggle(X + "-goed", goed);
      hint.textContent = goed ? "Rechtgezet. Alleen de weergave is gedraaid; het bestand blijft ongewijzigd." : "De scan ligt gedraaid (" + (r % 360) + " graden). Draai hem tot de tekst rechtop staat.";
    }
  }
  function spreid(fig, twee) {
    const v = fig.querySelector("." + N);
    const bladen = zelf(v, "." + N + "-blad");
    const voor = bladen.map((b) => b.getBoundingClientRect());
    v.classList.toggle(X + "-twee", twee);
    fig.querySelectorAll("[data-dv-spreid]").forEach((k) => k.setAttribute("aria-pressed", String((k.dataset.dvSpreid === "2") === twee)));
    const na = bladen.map((b) => b.getBoundingClientRect());
    if (rustig) return;
    bladen.forEach((b, i) => {
      const a = voor[i], c = na[i];
      if (!c.width) return;
      b.animate([{ transform: "translate(" + (a.left - c.left) + "px," + (a.top - c.top) + "px) scale(" + (a.width / c.width) + ")", transformOrigin: "0 0" }, { transform: "none", transformOrigin: "0 0" }], { duration: 480, easing: "cubic-bezier(.2,.8,.2,1)" });
    });
  }
  function markeer(fig, k) {
    const v = fig.querySelector("." + N), sleutel = k.dataset.dvMark;
    fig.querySelectorAll("[data-dv-mark]").forEach((b) => b.setAttribute("aria-pressed", String(b === k)));
    v.querySelectorAll("[data-m]").forEach((s) => s.classList.toggle("im-aan", s.dataset.m === sleutel));
    const u = fig.querySelector("." + X + "-herk-uitleg"); if (u) u.textContent = k.dataset.uitleg;
    const s = v.querySelector('[data-m="' + sleutel + '"]'), vlak = v.querySelector("." + N + "-vlak");
    if (!s || !vlak) return;
    const rs = s.getBoundingClientRect(), rv = vlak.getBoundingClientRect();
    vlak.scrollBy({ top: rs.top - rv.top - rv.height / 2 + rs.height / 2, behavior: gedrag });
  }
  function laag(fig, open, opener) {
    const l = fig.querySelector("." + X + "-laag"); if (!l) return;
    const k = fig.querySelector('[data-dv="vol"]');
    l.classList.toggle("im-aan", open); l.inert = !open;
    const onder = l.parentElement && l.parentElement.querySelector(":scope > ." + N + "-naast-in");
    if (onder) onder.inert = open;
    if (k) k.setAttribute("aria-expanded", String(open));
    if (open) { const s = l.querySelector('[data-dv="sluit"]'); if (s) s.focus({ preventScroll: true }); }
    else if (k) k.focus({ preventScroll: true });
  }
  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest("[data-dv],[data-dv-duim],[data-dv-spreid],[data-dv-mark]");
    if (!k) return;
    const fig = k.closest("figure"), v = k.closest("." + N);
    if (k.dataset.dvSpreid && fig) return spreid(fig, k.dataset.dvSpreid === "2");
    if (k.dataset.dvMark && fig) return markeer(fig, k);
    if (k.dataset.dvDuim && v) return naarPagina(v, Number(k.dataset.dvDuim));
    const a = k.dataset.dv;
    if (a === "download") { e.preventDefault(); return; }
    if (a === "vol" && fig) return laag(fig, true);
    if (a === "sluit" && fig) return laag(fig, false);
    if (!v) return;
    const z = Number(v.dataset.zoom || 100), i = STAP.indexOf(z);
    if (a === "in") zoom(v, STAP[Math.min(STAP.length - 1, (i < 0 ? 2 : i) + 1)]);
    else if (a === "uit") zoom(v, STAP[Math.max(0, (i < 0 ? 2 : i) - 1)]);
    else if (a === "draai") draai(v);
    else if (a === "vorige") naarPagina(v, Math.max(1, Number(v.dataset.pagina) - 1));
    else if (a === "volgende") naarPagina(v, Number(v.dataset.pagina) + 1);
    else if (a === "lijn-op" || a === "lijn-neer") {
      const p = v.querySelector("." + N + '-blad[data-pagina="' + (v.dataset.pagina || 1) + '"] [data-im-spot]'); if (!p) return;
      const nu = parseFloat(p.style.getPropertyValue("--my")) || 48;
      p.style.setProperty("--my", Math.min(96, Math.max(4, nu + (a === "lijn-op" ? -4 : 4))) + "%");
    }
  });
  document.addEventListener("keydown", (e) => {
    const t = e.target;
    const open = t.closest && t.closest("." + X + "-laag.im-aan");
    if (open && e.key === "Escape") { laag(t.closest("figure"), false); return; }
    if (open && e.key === "Tab") {
      const f = [...open.querySelectorAll('button:not(:disabled), a[href], [tabindex="0"]')].filter((el) => el.getClientRects().length);
      if (!f.length) return;
      const eerste = f[0], laatste = f[f.length - 1];
      if (e.shiftKey && t === eerste) { e.preventDefault(); laatste.focus(); }
      else if (!e.shiftKey && t === laatste) { e.preventDefault(); eerste.focus(); }
      return;
    }
    if (!t.classList || !t.classList.contains(N + "-vlak")) return;
    const v = t.closest("." + N), z = Number(v.dataset.zoom || 100), i = STAP.indexOf(z);
    if (e.key === "+" || e.key === "=") { e.preventDefault(); zoom(v, STAP[Math.min(STAP.length - 1, i + 1)]); }
    else if (e.key === "-") { e.preventDefault(); zoom(v, STAP[Math.max(0, i - 1)]); }
  });
  document.addEventListener("scroll", (e) => {
    const vlak = e.target;
    if (!vlak.classList || !vlak.classList.contains(N + "-vlak") || vlak._dvGepland) return;
    vlak._dvGepland = true;
    requestAnimationFrame(() => {
      vlak._dvGepland = false;
      const v = vlak.closest("." + N);
      if (v.classList.contains(X + "-twee")) return;
      const bladen = [...vlak.querySelectorAll("[data-pagina]")];
      if (bladen.length < 2) return;
      const grens = vlak.scrollTop + vlak.clientHeight / 3;
      let n = 1;
      for (const b of bladen) if (b.offsetTop <= grens) n = Number(b.dataset.pagina);
      if (n !== Number(v.dataset.pagina)) pagina(v, n);
    });
    const dz = vlak.closest("." + X + "-duimzone");
    if (dz) { dz.classList.add(X + "-weg"); clearTimeout(dz._dvT); dz._dvT = setTimeout(() => dz.classList.remove(X + "-weg"), 700); }
  }, true);
  document.querySelectorAll("." + X + "-laag").forEach((l) => { l.inert = true; });
})();`;

// Toestanden
const naast = (p, opties) => `<div class="${N}-naast ${N}-vol"><div class="${N}-naast-in">${viewer({ hoogte: 400, ...opties })}${gegevens(p)}</div></div>`;
const telefoon = (p) => `<div class="${N}-tel"><div class="${N}-naast-in">${viewer({ hoogte: 230 })}${gegevens(p, true)}</div></div>`;

export const sectie = {
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/Documentviewer.tsx",
  exports: ["Documentviewer", "DOCUMENT_ZOOMSTAPPEN"],
  titel: "Documentviewer (pdf en beeld)",
  doel: "Toont het brondocument (afbeelding of pdf) met uitzoomen, percentage, inzoomen en een kwartslag draaien, en optioneel markeringen boven het document. Bestaat sinds 30-11-2026 als `Documentviewer` in packages/ui (`packages/ui/src/componenten/Documentviewer.tsx`, besluit VERVOLG-30-11-2); eerste gebruiker: het scanbeeld in `apps/web/src/paginas/InkoopScanPagina.tsx` (nog zonder markeringen). De viewer toont alleen: hij rekent en leest niets; een markering komt van de OCR-woordposities, nooit van een taalmodel (OCR-regel, `CLAUDE.md` \u00a70.4). Paginabediening, downloaden en gecontroleerde zoom uit de varianten hieronder zitten nog niet in het component; de loonstrook-`iframe`s in `SalarisPaginas.tsx` en `PortaalInhoud.tsx` zijn nog niet overgezet.",
  props: [
    ["bron", "{ soort: 'beeld' | 'pdf'; url: string }", "Het document: `beeld` wordt een `<img>`, `pdf` een `<iframe>` met titel."],
    ["titel", "string", "Alt-tekst van het beeld en naam van het documentvlak (`role=region`)."],
    ["status", "'laden' | 'klaar' | 'fout'", "Laden toont een skelet met `role=status`; fout een melding (`foutTekst`). De knoppen zijn dan uitgeschakeld."],
    ["laadTekst / foutTekst", "string", "Teksten voor laden en fout."],
    ["markeringen", "{ x; y; breedte; hoogte; soort: 'gevonden' | 'hulp'; label }[]", "Rechthoeken in relatieve co\u00f6rdinaten 0\u20131 van de pagina (oorsprong linksboven), begrensd tot de pagina; schalen mee met zoom en draaien. `gevonden` = letterlijk in de OCR-tekst gevonden (groen), `hulp` = *Hulp nodig* (oranje, gestippeld). Zonder prop geen markeringen."],
    ["hoogte", "string (standaard `70vh`)", "Maximale hoogte van het documentvlak; het document schuift erbinnen."],
    ["Toetsenbord", "+ - 0 r", "In het documentvlak: `+` inzoomen, `-` uitzoomen, `0` terug naar 100%, `r` draaien. Zoomstappen 50\u2013300%. Knoppen zijn `Knop alleenIcoon` met naam."],
  ],
  staten: [
    staat("Afbeelding", viewer({ soort: "beeld" }), "Een scan van een bon. Zoom en draaien werken; er is één pagina, dus geen paginabediening. Het origineel kan altijd worden gedownload."),
    staat("Pdf met twee pagina's", viewer({ soort: "pdf" }), "Schuif in het vlak of gebruik de pijlen: *Pagina 1 van 2* volgt mee. Het documentvlak is met Tab te bereiken en met de pijltjestoetsen te schuiven; `+` en `-` zoomen."),
    staat("Ingezoomd", viewer({ soort: "pdf", zoom: 200 }), "Op 200% schuift het blad in beide richtingen binnen het vlak, nooit de pagina zelf. Inzoomen gaat met knoppen; knijpen is niet nodig."),
    staat("Laden", viewer({ staat: "laden" }), "Een skeletblad met `role=status` en `aria-busy`; zoomen en draaien zijn uitgeschakeld tot het document er is en de paginabediening verschijnt pas als het aantal pagina's bekend is; downloaden kan al."),
    staat("Kan niet worden getoond", viewer({ staat: "fout" }), "Geen leeg vlak: een melding met de reden en een downloadlink met naam en grootte. Het origineel blijft bewaard; zonder te openen document is er geen paginabediening."),
    staat("Naast de gegevens", naast("nw-documentviewer-n1", {}), "Vanaf ongeveer 720 px staat het document links en het formulier rechts; smaller staat het document boven de gegevens. De velden zijn alleen-lezen in dit voorbeeld."),
    staat("Telefoon", telefoon("nw-documentviewer-t1"), "Op een telefoon het document over de volle breedte boven de gegevens; de werkbalk loopt door op een tweede regel en elke knop is 44 bij 44 px."),
  ],
  verbeterpunten: [
    "Eén viewer voor scan, factuur, loonstrook en bijlage: nu toont de scanpagina een pdf helemaal niet en zijn er twee losse `iframe`-voorbeelden met elk een eigen hoogteregeling.",
    "Zoomen, draaien en paginanummers ontbreken nu overal; wie een bon wil controleren, kan hem niet vergroten of rechtzetten. Gestandaardiseerd krijgt elke pagina dezelfde bediening met toetsenbord en 44 px-knoppen.",
    "De laad- en fouttoestand liggen dan vast: een skeletblad met `role=status` en bij een fout altijd een downloadlink, in plaats van alleen een rode regel zoals nu op de scanpagina.",
  ],
};

// Varianten
const herk = () => {
  const knoppen = [
    ["leverancier", "Leverancier", "Leverancier *Drukkerij Lindeboom* staat bovenaan pagina 1."],
    ["datum", "Factuurdatum", "Factuurdatum 14-11-2026 staat bij de factuurgegevens."],
    ["totaal", "Totaal", "Totaal € 499,13 staat letterlijk op de totaalregel; de rekenkern controleert het totaal."],
  ];
  return `<div class="${X}-herk"><div class="${X}-herk-knoppen" role="group" aria-label="Toon waar een veld vandaan komt">${knoppen.map(([s, l, u]) => `<button type="button" data-dv-mark="${s}" data-uitleg="${u.replaceAll("*", "")}" aria-pressed="${s === "totaal"}">${l}</button>`).join("")}</div>${viewer({ soort: "pdf", markeer: "totaal" })}<p class="${X}-herk-uitleg" aria-live="polite">Totaal € 499,13 staat letterlijk op de totaalregel; de rekenkern controleert het totaal.</p></div>`;
};
const duimen = `<div class="${X}-mini-rij" role="group" aria-label="Pagina's">${[1, 2].map((n) => `<button type="button" class="${X}-duim" data-dv-duim="${n}" aria-label="Pagina ${n}"${n === 1 ? ' aria-current="page"' : ""}><span aria-hidden="true"></span><span aria-hidden="true">${n}</span></button>`).join("")}</div>`;
const telVol = () => {
  const lid = uid(`${X}-laag`);
  const volKnop = `<button type="button" class="${N}-k" data-dv="vol" aria-label="Volledig scherm" title="Volledig scherm" aria-expanded="false" aria-controls="${lid}">${ic("vol")}</button>`;
  const sluit = `<button type="button" class="${N}-k" data-dv="sluit" aria-label="Volledig scherm sluiten" title="Sluiten">${ic("sluit")}</button>`;
  return `<div class="${N}-tel ${X}-tel"><div class="${N}-naast-in">${viewer({ hoogte: 210, volKnop })}${gegevens(`${X}-v6`, true)}</div><div class="${X}-laag" id="${lid}" role="dialog" aria-modal="true" aria-label="Factuur 2026-118, volledig scherm">${viewer({ volKnop: sluit })}</div></div>`;
};
const spreidBalk = `<div class="${X}-spreid-balk"><span>Weergave</span><fieldset class="${X}-spreid-keus"><legend>Weergave van de pagina's</legend><button type="button" data-dv-spreid="1" aria-pressed="false">Eén pagina</button><button type="button" data-dv-spreid="2" aria-pressed="true">Naast elkaar</button></fieldset></div>`;

export const varianten = [
  variant("Vloeiend zoomen", viewer({ klasse: `${X}-vloei` }), "Bij elke zoomstap glijdt het blad van de oude naar de nieuwe maat (een korte `scale`-overgang op het blad, daarna de echte breedte); onder het percentage loopt een dun streepje mee tot 300%. Gebruik het waar veel wordt ingezoomd, zoals bij scans."),
  variant("Leesliniaal", viewer({ klasse: `${X}-lijn`, spot: 47, laag: `<span class="${X}-lijn-laag" aria-hidden="true"></span>`, kopNa: `<div class="${N}-kop" style="justify-content:flex-end"><span class="hint">Leesliniaal</span>${knop("lijn-op", "Liniaal omhoog", "op")}${knop("lijn-neer", "Liniaal omlaag", "neer")}</div>` }), "Een zachte band volgt de aanwijzer over het blad en dimt de rest heel licht, zodat je een regel van de factuur naast het formulier vasthoudt. Met de twee knoppen gaat het ook zonder muis: zij verplaatsen de band op de pagina die in beeld is, in kleine stappen. In rust staat de band op de regels van de tabel."),
  variant("Herkomst van de velden", herk(), "Kies een veld en de viewer omcirkelt waar de scan het vond en schuift erheen. Het bedrag staat letterlijk in de tekst (OCR-regel); de viewer toont alleen en rekent niets."),
  variant("Miniaturen", viewer({ klasse: `${X}-mini`, voor: duimen }), "Paginaminiaturen naast het vlak, op een smalle kaart als rij erboven. De gekozen pagina heeft `aria-current` en komt een stukje omhoog; schuiven in het vlak werkt de miniatuur bij."),
  variant("Rechtzetten", viewer({ soort: "beeld", draai: 90, klasse: `${X}-recht`, kopNa: `<p class="${X}-recht-hint" aria-live="polite">De scan ligt gedraaid (90 graden). Draai hem tot de tekst rechtop staat.</p>` }), "Een gekantelde scan opent met een hint en een draaiknop die twee keer zacht oplicht. Het blad draait vloeiend in een vierkant vlak, dus niets springt; de melding zegt dat alleen de weergave draait."),
  variant("Telefoon met volledig scherm", telVol(), "Op de telefoon staat het document klein boven de gegevens. *Volledig scherm* schuift een laag omhoog met de werkbalk onderin, binnen bereik van de duim; sluiten zet de focus terug op de knop, ook met Escape."),
  variant("Werkbalk in de duimzone", `<div class="${N}-tel">${viewer({ klasse: `${X}-duimzone`, hoogte: 360 })}</div>`, "De werkbalk zweeft als glazen pil onderin het vlak, compact: zoom, draaien, downloaden en het paginanummer (bladeren gaat met schuiven); tijdens het schuiven zakt hij even weg en komt daarna terug. Vervaging alleen op dat kleine vlak; met de focus erop blijft hij staan."),
  variant("Spreidweergave", `<div class="${X}-spreid" style="width:100%;min-width:0">${viewer({ klasse: `${X}-twee`, kopNa: spreidBalk })}</div>`, "Twee pagina's naast elkaar of onder elkaar. Bij wisselen glijden de bladen naar hun nieuwe plek (alleen `transform`); handig om voorwaarden naast de factuur te lezen op een breed scherm."),
];
