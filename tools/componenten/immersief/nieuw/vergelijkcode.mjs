// Vergelijkcode (packages/ui/src/componenten/Vergelijkcode.tsx, sleutelscherm, ONTWERP-REGIE-1, 30-11-2026): een code in
// groepen in een raster, om op twee schermen te vergelijken. Alle codes zijn verzonnen voorbeelden.
import { createRequire } from "node:module";
import { variant, staat } from "../runtime.mjs";

// De QR in het voorbeeld is echt, met dezelfde bibliotheek als packages/ui (qrcode-generator) en een voorbeeldtekst.
// Module-resolutie vanuit packages/ui (waar de afhankelijkheid staat), zonder vast pad of symlink.
const require = createRequire(new URL("../../../../packages/ui/package.json", import.meta.url));
const qrcode = require("qrcode-generator");

const N = "nw-vergelijkcode-";
const X = "im-x-vergelijkcode-";

const A = ["48201", "93756", "10482", "66519", "27034", "85197", "30642", "71858", "56093", "14720", "98365", "20471"];
const B = ["71935", "04826", "55173", "90264", "38817", "62450", "19703", "84391", "27568", "46032", "93185", "70624"];
const KORT = ["4820", "1937", "5610", "4826", "6519", "2703"];

/** Het raster zoals het component het bouwt: aria-hidden raster van groepen en één voorleestekst. */
const kaart = (groepen, { label = "Code van het andere apparaat", kolommen = 4, extra = "", groepKlasse = "" } = {}) =>
  `<div class="${N}kaart ${extra}" role="group" aria-label="${label}" translate="no"><ol class="${N}raster ${N}k${kolommen}" aria-hidden="true">${groepen.map((g) => `<li class="${N}groep ${groepKlasse}">${g}</li>`).join("")}</ol><span class="${N}sr">${groepen.join(" ")}</span></div>`;

export const css = `
.${N}kaart { container-type: inline-size; width: 100%; max-width: 40rem; box-sizing: border-box; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); padding: 16px 20px; }
.${N}raster { display: grid; margin: 0; padding: 0; list-style: none; gap: 14px 24px; }
.${N}k4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.${N}k2 { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px 16px; }
.${N}k3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
/* Korte code (≤ 4 groepen, G55): groepen naast elkaar, vast 28 px (text-headline-lg). */
.${N}kort { display: grid; grid-template-columns: repeat(2, max-content); gap: 12px 24px; width: max-content; max-width: 100%; margin: 0; padding: 0; list-style: none; }
.${N}kort .${N}groep, .${N}smal .${N}kort .${N}groep { font-size: 1.75rem; line-height: 2.125rem; }
.${N}groep { font-size: min(1.5rem, 4.4cqw); line-height: 2rem; font-weight: 700; letter-spacing: .12em; font-variant-numeric: tabular-nums; color: var(--on-surface); user-select: all; white-space: nowrap; }
.${N}sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
.${N}smal { width: 300px; max-width: 100%; }
.${N}smal .${N}kaart { padding: 12px 14px; }
.${N}smal .${N}groep, .${N}k2 .${N}groep { font-size: min(1.25rem, 9cqw); }
.${N}naast { display: flex; flex-wrap: wrap; align-items: flex-start; gap: 16px; width: 100%; }
.${N}naast > .${N}kaart { flex: 1 1 22rem; }
.${N}qr { flex: none; display: flex; flex-direction: column; align-items: center; gap: 6px; font-size: .78rem; color: var(--on-surface-variant); }
.${N}qr svg { width: 120px; height: 120px; background: #fff; border: 1px solid var(--outline-variant); border-radius: 6px; box-sizing: border-box; }
.${N}qr svg path { fill: #000; }
.${N}uitleg { margin: 0 0 8px; font-size: .85rem; color: var(--on-surface-variant); }
.${N}tekst { margin: 8px 0 0; padding: 8px 10px; border: 1px dashed var(--outline); border-radius: 6px; font-size: .85rem; color: var(--on-surface); font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }
.${N}tekst b { display: block; margin-bottom: 2px; font-size: .75rem; color: var(--on-surface-variant); font-weight: 600; }
/* Varianten */
.${X}nr { counter-reset: g; }
.${X}nr .${N}groep { position: relative; }
.${X}nr .${N}groep::before { counter-increment: g; content: counter(g); position: absolute; left: 0; top: -.55rem; font-size: .62rem; letter-spacing: 0; font-weight: 600; color: var(--on-surface-variant); }
.${X}wijs .${N}groep { border-radius: 4px; padding: 0 4px; margin: 0 -4px; transition: background-color .12s ease; }
.${X}wijs .${N}groep:hover { background: color-mix(in srgb, var(--secondary) 16%, transparent); }
.${X}zebra .${N}groep:nth-child(4n+2), .${X}zebra .${N}groep:nth-child(4n+4) { background: color-mix(in srgb, var(--primary) 7%, transparent); border-radius: 4px; box-shadow: -6px 0 0 color-mix(in srgb, var(--primary) 7%, transparent), 6px 0 0 color-mix(in srgb, var(--primary) 7%, transparent); }
.${X}kop { display: flex; align-items: center; justify-content: space-between; gap: 8px; max-width: 40rem; margin-bottom: 8px; font-size: .85rem; font-weight: 600; }
.${X}kop .btn { min-height: 44px; padding: 0 12px; font-size: .82rem; }
.${X}twee { display: grid; grid-template-columns: repeat(auto-fit, minmax(17rem, 1fr)); gap: 14px; width: 100%; }
.${X}twee .${N}groep { font-size: min(1.15rem, 4.4cqw); }
.${X}twee p { margin: 0 0 6px; font-size: .8rem; font-weight: 600; }
.${X}ok { border-color: var(--succes-rand); }
.${X}melding { display: inline-flex; align-items: center; gap: 6px; margin-top: 8px; font-size: .82rem; font-weight: 600; color: var(--succes-tekst); }
.im-actief .${X}in .${N}groep { animation: ${X}in .4s ease both; animation-delay: calc(var(--i, 0) * 35ms); }
@keyframes ${X}in { from { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .${X}wijs .${N}groep { transition: none; } .im-actief .${X}in .${N}groep { animation: none; } }
`;

const rij = (groepen) => groepen.map((g, i) => `<li class="${N}groep" style="--i:${i}">${g}</li>`).join("");
const qrIcoon = (() => {
  const qr = qrcode(0, "M");
  qr.addData("VOORBEELD: geen echte koppelcode");
  qr.make();
  const n = qr.getModuleCount();
  let d = "";
  for (let y = 0; y < n; y += 1) for (let x = 0; x < n; x += 1) if (qr.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`;
  return `<svg viewBox="-4 -4 ${n + 8} ${n + 8}" role="img" aria-label="QR-code om het andere apparaat te koppelen" shape-rendering="crispEdges"><path d="${d}"/></svg>`;
})();

export const sectie = {
  titel: "Vergelijkcode",
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/Vergelijkcode.tsx",
  exports: ["Vergelijkcode", "vergelijkcodeGroepen"],
  doel: "Een code die twee schermen met elkaar vergelijken, zoals bij het koppelen van een ander apparaat: groot, in groepen en in een raster, in het gewone lettertype met tabelcijfers zodat de cijfers onder elkaar staan. Gebouwd in packages/ui (sleutelscherm, ONTWERP-REGIE-1, 30-11-2026). Breed drie rijen van vier groepen, smal zes rijen van twee. Het onderdeel toont alleen: de code komt van de aanroeper en het onderdeel rekent, bewaart en verstuurt niets. Voor een schermlezer is het één tekst met de groepen gescheiden door spaties, onder de naam `label`; het raster zelf staat niet in de leesboom, zodat niets dubbel wordt voorgelezen. Onderscheid met `vingerafdruk` (een hexcode van een sleutel in vaste groepen van vier, in een niet-proportioneel lettertype): de vergelijkcode is bedoeld om op twee schermen naast elkaar te lezen, en past de groepsgrootte aan. De voorbeeldcodes zijn verzonnen.",
  props: [
    ["code", "string", "De code, bijvoorbeeld 60 cijfers. Spaties en streepjes tellen niet mee."],
    ["groepGrootte", "number (5)", "Tekens per groep; 60 cijfers worden 12 groepen van 5. Een waarde onder 1 wordt 1; een korte laatste groep blijft zoals zij is."],
    ["label", "string", "Verplicht. Naam voor een schermlezer, bijvoorbeeld *Code van het andere apparaat*."],
    ["className", "string", "Extra afstand rond het blok."],
    ["vergelijkcodeGroepen(code, groepGrootte)", "string[]", "De losse groepen, voor een aanroeper die de code ook als tekst wil tonen of kopiëren."],
  ],
  staten: [
    staat("Breed: drie rijen van vier", kaart(A), "Zestig cijfers in twaalf groepen van vijf, in het gewone lettertype met tabelcijfers. Vanaf 640 px breed (`sm`) vier kolommen."),
    staat("Smal: zes rijen van twee", `<div class="${N}smal">${kaart(A, { kolommen: 2 })}</div>`, "Onder 640 px twee kolommen. De cijfers blijven onder elkaar en een groep breekt nooit af."),
    staat(
      "Naast de QR-code",
      `<div class="${N}naast">${kaart(A)}<div class="${N}qr">${qrIcoon}<span>Scan met het andere apparaat</span></div></div>`,
      "Zoals in het sleutelscherm: wie niet kan scannen, vergelijkt de code. De QR-code is echt maar bevat een voorbeeldtekst, geen koppelcode; het onderdeel erachter is `QrCode`."
    ),
    staat("Eigen groepsgrootte", kaart(KORT, { kolommen: 3 }), "`groepGrootte={4}` voor een code van 24 tekens: zes groepen. Het raster volgt de breedte, niet de groepsgrootte."),
    staat(
      "Zo leest een schermlezer",
      `${kaart(B)}<p class="${N}tekst"><b>Voorgelezen als</b>${B.join(" ")}</p>`,
      "De groep heeft de naam van het label en één tekst met spaties tussen de groepen. Het raster is `aria-hidden`, dus groepen worden niet dubbel voorgelezen."
    ),
    staat("Korte code, twee groepen", `<div style="display:grid;gap:16px"><div class="${N}kaart" role="group" aria-label="Controlecode" translate="no" style="max-width:24rem"><ol class="${N}kort" aria-hidden="true"><li class="${N}groep">6W58</li><li class="${N}groep">LQ43</li></ol><span class="${N}sr">6W58 LQ43</span></div><div class="${N}smal"><div class="${N}kaart" role="group" aria-label="Controlecode" translate="no"><ol class="${N}kort" aria-hidden="true"><li class="${N}groep">6W58</li><li class="${N}groep">LQ43</li></ol><span class="${N}sr">6W58 LQ43</span></div></div></div>`, "PASSKEY-COMP-1 punt 5 (G55): bij hoogstens vier groepen staan de groepen naast elkaar (kolommen = aantal groepen, via container-queries) in een vast groot formaat, `text-headline-lg` (28 px), breed en in een smalle kaart. De controlecode `6W58-LQ43` met `groepGrootte={4}`; het streepje telt niet mee. Lange codes (12 groepen) houden het raster hierboven."),
    staat("Selecteren", kaart(A), "Elke groep is in één keer te selecteren (`select-all`), bijvoorbeeld om één groep te kopiëren."),
    staat("Lege code", kaart([], { label: "Code van het andere apparaat" }), "Zonder tekens blijft alleen het lege blok over; het onderdeel vult niets aan. De aanroeper toont een laadtoestand zolang de code er niet is."),
  ],
  verbeterpunten: [
    "Eén raster voor elke code die op twee schermen wordt vergeleken, in plaats van een eigen opmaak per scherm met eigen groepering.",
    "De voorleestekst met spaties staat in het onderdeel zelf; een schermlezer leest een lange reeks cijfers anders als één getal voor.",
    "De kolommen volgen nu de schermbreedte (`sm`). Een container-query zou ook werken in een smal venster op een breed scherm; dat is een vervolg als daar een geval voor komt.",
  ],
};

export const varianten = [
  variant("Rustig raster", kaart(A), "Het raster zelf, zonder beweging of effect. De standaard: vergelijken vraagt dat niets verschuift."),
  variant("Groepnummers", `<div class="${X}nr">${kaart(A)}</div>`, "Een klein nummer boven elke groep, zodat twee mensen aan de telefoon kunnen zeggen welke groep zij lezen. Het nummer staat niet in de leesboom."),
  variant("Groep onder de aanwijzer", `<div class="${X}wijs">${kaart(A)}</div>`, "De groep onder de muis krijgt een lichte tint; zo houdt het oog de plek vast. Geen effect op aanraakschermen."),
  variant("Afwisselende groepen", `<div class="${X}zebra">${kaart(A)}</div>`, "Elke tweede groep op een lichte ondergrond, zodat groepen ook bij een grotere afstand gescheiden blijven."),
  variant(
    "Met kopieerknop",
    `<div><div class="${X}kop"><span>Code van het andere apparaat</span><button type="button" class="btn btn-secondary">Kopieer code</button></div>${kaart(A)}</div>`,
    "Een kopieerknop in de kop, voor wie de code in een eigen overzicht bewaart. Vergelijken gebeurt nog steeds op de twee schermen."
  ),
  variant(
    "Twee codes naast elkaar",
    `<div class="${X}twee"><div><p>Dit apparaat</p>${kaart(A, { label: "Code van dit apparaat", kolommen: 3 })}</div><div><p>Het andere apparaat</p>${kaart(B, { label: "Code van het andere apparaat", kolommen: 3 })}</div></div>`,
    "Bij een vergelijking op één scherm staan de twee codes naast elkaar, elk met een eigen naam; onder 17rem breed onder elkaar."
  ),
  variant(
    "Bevestigd",
    `<div>${kaart(A, { extra: `${X}ok` })}<span class="${X}melding"><span aria-hidden="true">✓</span>De codes komen overeen</span></div>`,
    "Nadat de gebruiker bevestigt dat de codes gelijk zijn: een groene rand en een regel met tekst. De tekst draagt de betekenis, de kleur is extra."
  ),
  variant(
    "Rustig verschijnen",
    `<div class="${X}in">${`<div class="${N}kaart" role="group" aria-label="Code van het andere apparaat" translate="no"><ol class="${N}raster ${N}k4" aria-hidden="true">${rij(A)}</ol><span class="${N}sr">${A.join(" ")}</span></div>`}</div>`,
    "De groepen verschijnen kort na elkaar door alleen de dekking te veranderen; de cijfers bewegen niet. Uit bij minder beweging."
  ),
];
