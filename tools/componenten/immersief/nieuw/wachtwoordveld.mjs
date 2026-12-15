// Sectie Wachtwoordveld (bestaand component in packages/ui/src/componenten/Wachtwoordveld.tsx, export Wachtwoordveld).
// Ontwerpverkenning (CLAUDE.md §2.1): de toestanden tonen het echte gedrag van de code, de varianten zijn een laag erop.
// Echte <label for>, <input> met aria-describedby naar hulp, sterkte en fout, een Tonen/Verbergen-knop met aria-pressed en aria-controls.
// Geen enkel voorbeeld is een echt wachtwoord; de meter leest het wachtwoord nooit voor (alleen het niveau en een tip).
import { variant, staat } from "../runtime.mjs";

const N = "nw-wachtwoordveld-";
const X = "im-x-wachtwoordveld-";
let teller = 0;

// Letterlijke kopie van wachtwoordSterkte uit packages/ui/src/wachtwoord.ts (zonder types), zodat niveaus en tips gelijk zijn aan het product.
// Dezelfde functie draait bij het bouwen (beginstand) en in de browser (live). Teruggegeven: n = niveau, l = label, b = bits, t = eerste tip.
function sterkte(wachtwoord, context = []) {
  const STERKTE_LABELS = { 0: "Zeer zwak", 1: "Zwak", 2: "Redelijk", 3: "Sterk", 4: "Zeer sterk" };
  const VEELGEBRUIKT = [
    "password", "wachtwoord", "welkom", "welcome", "qwerty", "azerty", "letmein", "admin", "geheim",
    "boekhouder", "boekhouding", "administratie", "iloveyou", "monkey", "dragon", "sunshine", "princess",
    "football", "voetbal", "ajax", "feyenoord", "psv", "zomer", "winter", "lente", "herfst", "hallo",
    "test", "gebruiker", "user", "master", "login", "inloggen", "abc", "asdf", "zxcv",
  ];
  const REEKSEN = ["abcdefghijklmnopqrstuvwxyz", "0123456789", "qwertyuiop", "asdfghjkl", "zxcvbnm", "azertyuiop"];
  function tekenruimte(w) {
    let ruimte = 0;
    if (/[a-z]/.test(w)) ruimte += 26;
    if (/[A-Z]/.test(w)) ruimte += 26;
    if (/[0-9]/.test(w)) ruimte += 10;
    if (/[^a-zA-Z0-9]/.test(w)) ruimte += 33;
    return ruimte;
  }
  function tekensInReeksen(klein) {
    const gemarkeerd = new Array(klein.length).fill(false);
    for (const reeks of REEKSEN) {
      for (const richting of [reeks, [...reeks].reverse().join("")]) {
        for (let i = 0; i + 3 <= klein.length; i++) {
          let lengte = 0;
          while (i + lengte < klein.length && richting.includes(klein.slice(i, i + lengte + 1))) lengte++;
          if (lengte >= 3) for (let k = i; k < i + lengte; k++) gemarkeerd[k] = true;
        }
      }
    }
    return gemarkeerd.filter(Boolean).length;
  }
  function herhaaldeTekens(w) {
    let herhaald = 0;
    for (let i = 1; i < w.length; i++) {
      if (w[i] === w[i - 1]) herhaald++;
      else if (i >= 2 && w.slice(i - 1, i + 1) === w.slice(i - 3, i - 1)) herhaald++;
    }
    return herhaald;
  }
  const tips = [];
  if (wachtwoord.length === 0) return { n: 0, l: STERKTE_LABELS[0], b: 0, t: "" };
  const klein = wachtwoord.toLowerCase();
  const ontleet = klein.replace(/[@4]/g, "a").replace(/3/g, "e").replace(/[1!|]/g, "i").replace(/0/g, "o").replace(/[5$]/g, "s").replace(/7/g, "t");
  let zwakkeTekens = 0;
  let bevatWoord = false;
  for (const woord of VEELGEBRUIKT) {
    if (woord.length >= 3 && (klein.includes(woord) || ontleet.includes(woord))) { zwakkeTekens += woord.length; bevatWoord = true; }
  }
  if (bevatWoord) tips.push("Vermijd bekende woorden en veelgebruikte wachtwoorden.");
  const contextDelen = (context || []).flatMap((c) => c.toLowerCase().split(/[^a-z0-9]+/)).filter((deel) => deel.length >= 4);
  if (contextDelen.some((deel) => klein.includes(deel) || ontleet.includes(deel))) {
    zwakkeTekens += Math.max(...contextDelen.filter((d) => klein.includes(d) || ontleet.includes(d)).map((d) => d.length));
    tips.push("Gebruik geen delen van uw naam of e-mailadres.");
  }
  const inReeks = tekensInReeksen(klein);
  if (inReeks > 0) tips.push("Vermijd reeksen zoals 1234 of abcd.");
  const herhaald = herhaaldeTekens(wachtwoord);
  if (herhaald >= 2) tips.push("Vermijd herhalingen zoals aaa of abab.");
  const jaartallen = (wachtwoord.match(/(19|20)\d\d/g) ?? []).length;
  if (jaartallen > 0) tips.push("Een jaartal is makkelijk te raden.");
  const ruimte = tekenruimte(wachtwoord);
  const bitsPerTeken = Math.log2(Math.max(ruimte, 2));
  const sterkeTekens = Math.max(0, wachtwoord.length - zwakkeTekens - inReeks - herhaald - jaartallen * 4);
  const zwakkeTellingen = wachtwoord.length - sterkeTekens;
  const bits = Math.round(sterkeTekens * bitsPerTeken + zwakkeTellingen * bitsPerTeken * 0.25);
  let niveau = bits < 28 ? 0 : bits < 40 ? 1 : bits < 60 ? 2 : bits < 80 ? 3 : 4;
  if (wachtwoord.length < 10) niveau = Math.min(niveau, 1);
  if (wachtwoord.length < 12) { niveau = Math.min(niveau, 2); tips.unshift("Maak het wachtwoord minstens 12 tekens lang."); }
  if (tips.length === 0 && niveau < 3) tips.push("Maak het langer of gebruik de knop Sterk wachtwoord maken.");
  return { n: niveau, l: STERKTE_LABELS[niveau], b: bits, t: tips.slice(0, 3)[0] || "" };
}

const pAfgeleid = (w, s) => (w ? Math.max(0.06, Math.min(1, s.b / 90)).toFixed(2) : "0");

const svg = (d, extra = "") => `<svg class="${N}ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${extra}>${d}</svg>`;
const ICOON = {
  oog: svg(`<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>`, `data-ico="oog"`),
  oogUit: svg(`<path d="M10.7 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-2.6 3.6M6.6 6.6C3.7 8.4 2 12 2 12s3.6 7 10 7c1.7 0 3.2-.4 4.4-1M3 3l18 18"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>`, `data-ico="uit"`),
  wand: svg(`<path d="M15 4V2M15 16v-2M8 9h2M20 9h2M17.8 11.8 19 13M15 9h.01M17.8 6.2 19 5M3 21l9-9M12.2 6.2 11 5"/>`),
  kopie: svg(`<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>`, `data-ico="kopie"`),
  vink: svg(`<path d="M20 6 9 17l-5-5"/>`, `data-ico="vink"`),
};
const infoIcoon = `<svg class="${N}ic" viewBox="0 0 20 20" aria-hidden="true" focusable="false" fill="currentColor"><path d="M10 1.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17Zm0 3a1 1 0 0 1 1 1v5a1 1 0 1 1-2 0v-5a1 1 0 0 1 1-1Zm0 11a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Z"/></svg>`;

// De standaardmeter van de component: vier streepjes en een regel met niveau en eerste tip.
const meterStreep = (id, s, w) =>
  `<div class="${N}meter" id="${id}-sterkte" data-wv-meter aria-live="polite"${w ? "" : " hidden"}><div class="${N}strepen" aria-hidden="true"><span class="${N}streep"></span><span class="${N}streep"></span><span class="${N}streep"></span><span class="${N}streep"></span></div><p class="${N}meter-tekst">Sterkte: <span class="${N}niveau" data-wv-label>${w ? s.l : ""}</span><span data-wv-tip>${w && s.t ? " — " + s.t : ""}</span></p></div>`;

// Eén wachtwoordveld zoals de component het opbouwt: labelregel (label, badge), invoer met Tonen/Verbergen, acties, meter, hulp, fout.
// soort: "huidig" | "nieuw" | "herhaling" | "sleutel" (sleutel = soort huidig met autoComplete="off").
const wv = (label, o = {}) => {
  const { pre = N, soort = "huidig", waarde = "", toon = false, hulp = "", fout = "", ctx = "", cls = "", data = "", meter, voor = "", na = "", acties, naam, ph = "", uit = false } = o;
  const dis = uit ? " disabled" : "";
  const id = `${pre}${++teller}`;
  const metMeter = soort === "nieuw";
  const maakKnop = acties ?? metMeter;
  const ctxLijst = ctx ? ctx.split(",").map((x) => x.trim()) : [];
  const s = metMeter ? sterkte(waarde, ctxLijst) : { n: 0, l: "", t: "", b: 0 };
  const autoc = soort === "sleutel" ? "off" : soort === "huidig" ? "current-password" : "new-password";
  const name = naam ?? (soort === "sleutel" ? "api-sleutel" : soort === "huidig" ? "wachtwoord" : soort === "herhaling" ? "wachtwoord-herhalen" : "nieuw-wachtwoord");
  const meterHtml = metMeter ? (meter ? meter(id, s, waarde) : meterStreep(id, s, waarde)) : "";
  const d = [hulp ? `${id}-hulp` : "", meterHtml ? `${id}-sterkte` : "", fout ? `${id}-fout` : ""].filter(Boolean).join(" ");
  const knoppen = maakKnop
    ? `<div class="${N}acties"><button type="button" class="${N}knop" data-wv-maak${dis}>${ICOON.wand}<span>Sterk wachtwoord maken</span></button><button type="button" class="${N}knop" data-wv-kopie${waarde && toon ? "" : " hidden"}><span class="${N}kopie-ic" aria-hidden="true">${ICOON.kopie}${ICOON.vink}</span><span data-wv-kopietekst>Kopiëren</span></button></div>`
    : "";
  return `<div class="${N}veld ${cls}" data-wv data-wv-soort="${soort}"${toon ? " data-toon" : ""} data-niveau="${s.n}" style="--p:${pAfgeleid(waarde, s)}"${ctx ? ` data-wv-ctx="${ctx}"` : ""}${data ? " " + data : ""}>`
    + `<div class="${N}kop"><label for="${id}" class="${N}label">${label}</label>${fout ? `<span class="${N}badge">Ongeldige invoer</span>` : ""}</div>`
    + `<div class="${N}rij">${voor}<input id="${id}" name="${name}" type="${toon ? "text" : "password"}" autocomplete="${autoc}" autocapitalize="off" autocorrect="off" spellcheck="false" class="${N}vak" data-wv-input value="${waarde}"${ph ? ` placeholder="${ph}"` : ""}${fout ? ` aria-invalid="true"` : ""}${dis}${d ? ` aria-describedby="${d}"` : ""}>`
    + `<button type="button" class="${N}toon" aria-pressed="${toon}" aria-controls="${id}" data-wv-toon${dis}><span class="${N}ico" aria-hidden="true">${ICOON.oog}${ICOON.oogUit}</span><span data-wv-toontekst>${toon ? "Verbergen" : "Tonen"}</span></button></div>`
    + `${knoppen}${meterHtml}${hulp ? `<p class="${N}hulp" id="${id}-hulp">${hulp}</p>` : ""}${fout ? `<p class="${N}fout" id="${id}-fout">${infoIcoon}<span>${fout}</span></p>` : ""}${na}</div>`;
};

export const css = `
[class*="${N}"][hidden], [class*="${X}"][hidden] { display: none !important; }
.${N}veld { --kleur: var(--kritiek-tekst); min-width: 0; max-width: 100%; }
.${N}veld[data-niveau="2"] { --kleur: var(--aandacht-tekst); }
.${N}veld[data-niveau="3"], .${N}veld[data-niveau="4"] { --kleur: var(--succes-tekst); }
.${N}kop { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 4px 8px; margin-bottom: 4px; }
.${N}label { font-size: .78rem; font-weight: 600; color: var(--on-surface); overflow-wrap: break-word; min-width: 0; }
.${N}badge { white-space: nowrap; border-radius: 999px; padding: 1px 8px; font-size: .72rem; font-weight: 600; color: var(--kritiek-tekst); background: var(--kritiek-vlak); }
.${N}rij { position: relative; min-width: 0; }
.${N}vak { display: block; box-sizing: border-box; width: 100%; max-width: 100%; min-height: 44px; padding: 0 116px 0 12px; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-lowest); color: var(--on-surface); font: inherit; font-size: .95rem; transition: background-color .15s, border-color .25s, box-shadow .25s; }
.${N}vak::placeholder { color: var(--on-surface-variant); opacity: 1; }
.${N}vak:focus-visible, .${N}focus { outline: 2px solid var(--secondary); outline-offset: 1px; background: var(--surface-lowest); }
.${N}vak[aria-invalid="true"] { border: 2px solid var(--error); background: var(--kritiek-vlak); padding-left: 11px; }
.${N}toon { position: absolute; top: 0; right: 0; display: inline-flex; align-items: center; justify-content: center; gap: 4px; min-width: 44px; min-height: 44px; padding: 0 12px; border: 0; border-radius: 6px; background: transparent; color: var(--primary); font: inherit; font-size: .82rem; font-weight: 600; cursor: pointer; transition: background-color .2s; }
.${N}toon:hover:not(:disabled) { background: var(--surface-container); }
/* Uitgeschakeld (PASSKEY-COMP-1, F24 punt 4; review F24 punt 1): uitgeschakeld vlak, uitgeschakelde tekst, cursor not-allowed en een gestreepte rand als niet-kleurafhankelijk kenmerk. */
.${N}vak:disabled { cursor: not-allowed; border-style: dashed; background: var(--disabled); color: var(--on-disabled); }
.${N}toon:disabled, .${N}knop:disabled { cursor: not-allowed; color: var(--on-disabled); background: transparent; }
.${N}toon:focus-visible { outline: 2px solid var(--secondary); outline-offset: -2px; }
.${N}ico { display: inline-flex; }
.${N}ic { flex: none; width: 16px; height: 16px; }
.${N}veld:not([data-toon]) [data-ico="uit"], .${N}veld[data-toon] [data-ico="oog"] { display: none; }
.${N}acties { display: flex; flex-wrap: wrap; gap: 4px 8px; margin-top: 4px; }
.${N}knop { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0 8px; border: 0; border-radius: 6px; background: transparent; color: var(--primary); font: inherit; font-size: .82rem; font-weight: 600; cursor: pointer; text-align: left; transition: background-color .2s; }
.${N}knop:hover:not(:disabled) { background: var(--surface-low); }
.${N}knop:focus-visible { outline: 2px solid var(--secondary); outline-offset: 1px; }
.${N}kopie-ic { display: inline-flex; }
.${N}knop:not([data-gekopieerd]) [data-ico="vink"], .${N}knop[data-gekopieerd] [data-ico="kopie"] { display: none; }
.${N}meter { margin-top: 4px; }
.${N}strepen { display: flex; gap: 4px; }
.${N}streep { flex: 1; height: 6px; border-radius: 999px; background: var(--outline-variant); transition: background-color .3s; }
.${N}veld:is([data-niveau="0"], [data-niveau="1"]) .${N}streep:nth-child(-n+1), .${N}veld[data-niveau="2"] .${N}streep:nth-child(-n+2), .${N}veld[data-niveau="3"] .${N}streep:nth-child(-n+3), .${N}veld[data-niveau="4"] .${N}streep:nth-child(-n+4) { background: var(--kleur); }
.${N}meter-tekst { margin: 4px 0 0; font-size: .78rem; color: var(--on-surface-variant); overflow-wrap: break-word; }
.${N}niveau { color: var(--on-surface); font-weight: 600; }
.${N}hulp { margin: 4px 0 0; font-size: .78rem; color: var(--on-surface-variant); overflow-wrap: break-word; }
.${N}fout { display: flex; align-items: flex-start; gap: 6px; margin: 4px 0 0; font-size: .78rem; color: var(--kritiek-tekst); overflow-wrap: break-word; }
.${N}fout span { min-width: 0; }
.${N}fout .${N}ic { margin-top: 1px; }
.${N}raster { display: grid; gap: 16px; min-width: 0; }
.${N}smal { max-width: 300px; border: 1px dashed var(--outline-variant); border-radius: 8px; padding: 8px; }

/* ===== Varianten ===== */
.${X}vol { width: 100%; min-width: 0; max-width: 100%; }
.${X}vol > .${N}veld, .${X}vol .${N}veld { max-width: 100%; }

/* 1. Vloeiende sterktebalk */
.${X}balk { margin-top: 8px; }
.${X}spoor { position: relative; height: 8px; border-radius: 999px; background: var(--outline-variant); overflow: hidden; }
.${X}vul { position: absolute; inset: 0; background: var(--kleur); transform-origin: left center; transform: scaleX(var(--p, 0)); transition: transform .6s cubic-bezier(.2,.8,.2,1), background-color .4s; }
.${X}spoor::after { content: ""; position: absolute; inset: 0; background: repeating-linear-gradient(90deg, transparent 0, transparent calc(25% - 2px), var(--surface-lowest) calc(25% - 2px), var(--surface-lowest) 25%); }
.${X}chiprij { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; margin-top: 8px; min-width: 0; }
.${X}chip { display: inline-flex; align-items: center; gap: 6px; padding: 2px 10px; border: 1px solid var(--outline-variant); border-radius: 999px; background: var(--surface-low); color: var(--kleur); font-size: .74rem; font-weight: 700; white-space: nowrap; transition: color .4s; }
.${X}chip::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: var(--kleur); transition: background-color .4s; }
.${X}tipregel { margin: 0; font-size: .78rem; color: var(--on-surface-variant); overflow-wrap: break-word; min-width: 0; flex: 1 1 160px; }

/* 2. Eisen als lijstje */
.${X}eisen { list-style: none; margin: 10px 0 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 190px), 1fr)); gap: 4px 12px; }
.${X}eis { display: flex; align-items: center; gap: 8px; min-height: 28px; min-width: 0; font-size: .82rem; color: var(--on-surface-variant); overflow-wrap: anywhere; transition: color .3s; }
.${X}vink { flex: none; width: 18px; height: 18px; border-radius: 50%; border: 2px solid var(--outline); display: grid; place-items: center; transition: background-color .3s, border-color .3s, transform .3s cubic-bezier(.2,.8,.2,1); }
.${X}vink svg { width: 11px; height: 11px; fill: none; stroke: #fff; stroke-width: 2.8; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 20; stroke-dashoffset: 20; transition: stroke-dashoffset .35s ease-out .08s; }
.${X}eis.${X}ok { color: var(--succes-tekst); }
.${X}eis.${X}ok .${X}vink { background: var(--succes-tekst); border-color: var(--succes-tekst); transform: scale(1.08); }
.${X}eis.${X}ok .${X}vink svg { stroke-dashoffset: 0; }
.${X}sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0; }
.${X}eistel { margin: 6px 0 0; font-size: .78rem; color: var(--on-surface-variant); }

/* 3. Tonen met aftelbalk */
.${X}telspoor { height: 3px; margin-top: 6px; border-radius: 2px; background: var(--outline-variant); overflow: hidden; opacity: 0; transition: opacity .25s; }
.${X}loopt .${X}telspoor { opacity: 1; }
.${X}tel { display: block; height: 100%; background: linear-gradient(90deg, var(--primary), var(--secondary), #316bf3); transform-origin: left center; transform: scaleX(0); }
.${X}loopt .${X}tel { animation: ${X}af 5s linear forwards; }
@keyframes ${X}af { from { transform: scaleX(1); } to { transform: scaleX(0); } }
.${X}autotekst { display: flex; align-items: center; gap: 8px; min-height: 28px; margin: 4px 0 0; font-size: .78rem; color: var(--on-surface-variant); }

@media (prefers-reduced-motion: reduce) { .${X}telspoor { display: none; } }

/* 4. Sterktering in het veld */
.${X}ringveld .${N}vak { padding-left: 48px; }
.${X}ring { position: absolute; left: 10px; top: 8px; width: 28px; height: 28px; transform: rotate(-90deg); pointer-events: none; }
.${X}ring circle { fill: none; stroke-width: 3; }
.${X}ringspoor { stroke: var(--outline-variant); }
.${X}ringvul { stroke: var(--kleur); stroke-linecap: round; stroke-dasharray: 69.12; stroke-dashoffset: calc(69.12 * (1 - var(--p, 0))); transition: stroke-dashoffset .6s cubic-bezier(.2,.8,.2,1), stroke .4s; }

/* 5. Voorstellen om uit te kiezen */
.${X}voorstel { margin-top: 8px; padding: 10px 12px; border: 1px solid var(--info-rand); border-radius: 8px; background: linear-gradient(135deg, #f4f7ff, #eef3ff); }
.${X}voorstel > strong { display: block; margin-bottom: 6px; font-size: .74rem; letter-spacing: .04em; text-transform: uppercase; color: var(--primary); }
.${X}keuzes { display: grid; gap: 6px; }
.${X}keuze { display: flex; align-items: center; justify-content: space-between; gap: 10px; box-sizing: border-box; width: 100%; min-height: 44px; padding: 6px 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); color: var(--on-surface); font-family: var(--mono); font-size: .85rem; text-align: left; cursor: pointer; overflow-wrap: anywhere; transition: border-color .2s, background-color .2s, transform .2s; }
.${X}keuze:hover { border-color: var(--secondary); background: var(--surface-low); }
.${X}keuze:active { transform: scale(.985); }
.${X}keuze:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${X}keuze > span:first-child { min-width: 0; }
@media (max-width: 420px) { .${X}kies { display: none; } .${X}keuze { font-size: .8rem; } }
.${X}kies { flex: none; font-family: var(--font); font-size: .74rem; font-weight: 700; color: var(--primary); }
.${X}voorstel .btn { margin-top: 8px; min-height: 44px; }
.${X}vers .${X}keuze { animation: ${X}in .45s cubic-bezier(.2,.8,.2,1) both; }
.${X}vers .${X}keuze:nth-child(2) { animation-delay: .07s; }
.${X}vers .${X}keuze:nth-child(3) { animation-delay: .14s; }
@keyframes ${X}in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
.${X}melding { margin: 6px 0 0; min-height: 1.2em; font-size: .78rem; color: var(--succes-tekst); }

/* 6. Waarschuwing bij Caps Lock */
.${X}caps { display: flex; align-items: center; gap: 8px; margin-top: 8px; min-height: 36px; padding: 4px 10px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); color: var(--on-surface-variant); font-size: .8rem; transition: background-color .3s, border-color .3s, color .3s; }
.${X}capsic { flex: none; width: 18px; height: 18px; transition: transform .35s cubic-bezier(.2,.8,.2,1); }
.${X}caps[data-caps="aan"] { background: var(--aandacht-vlak); border-color: var(--aandacht-rand); color: var(--aandacht-tekst); }
.${X}caps[data-caps="aan"] .${X}capsic { transform: translateY(-2px) scale(1.12); }
.${X}capstekst { min-width: 0; overflow-wrap: anywhere; }

/* 7. Herhaling met live controle */
.${X}paar { display: grid; gap: 12px; min-width: 0; }
.${X}match { display: flex; align-items: flex-start; gap: 8px; min-height: 28px; font-size: .82rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.${X}pil { flex: none; width: 18px; height: 18px; margin-top: 1px; border-radius: 50%; border: 2px solid var(--outline); display: grid; place-items: center; transition: background-color .3s, border-color .3s, transform .3s cubic-bezier(.2,.8,.2,1); position: relative; }
.${X}pil svg { width: 11px; height: 11px; fill: none; stroke: #fff; stroke-width: 2.8; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 20; stroke-dashoffset: 20; transition: stroke-dashoffset .35s ease-out .08s; }
.${X}pil::after { content: ""; position: absolute; width: 8px; height: 2px; border-radius: 1px; background: var(--aandacht-tekst); opacity: 0; transition: opacity .2s; }
.${X}paar[data-paar="gelijk"] .${X}pil { background: var(--succes-tekst); border-color: var(--succes-tekst); transform: scale(1.08); }
.${X}paar[data-paar="gelijk"] .${X}pil svg { stroke-dashoffset: 0; }
.${X}paar[data-paar="gelijk"] .${X}match { color: var(--succes-tekst); }
.${X}paar[data-paar="afwijkend"] .${X}pil { border-color: var(--aandacht-tekst); }
.${X}paar[data-paar="afwijkend"] .${X}pil::after { opacity: 1; }
.${X}paar[data-paar="afwijkend"] .${X}match { color: var(--aandacht-tekst); }
.${X}paar[data-paar="gelijk"] .${X}tweede .${N}vak { border-color: var(--succes-tekst); }
.${X}paar[data-paar="afwijkend"] .${X}tweede .${N}vak { border-color: var(--aandacht-tekst); }

/* 8. Slot dat meebeweegt */
.${X}slotveld .${N}vak { padding-left: 44px; }
.${X}slot { position: absolute; left: 12px; top: 12px; width: 20px; height: 20px; color: var(--primary); pointer-events: none; transition: color .35s; }
.${X}beugel { transform-box: fill-box; transform-origin: 50% 100%; transition: transform .45s cubic-bezier(.2,.8,.2,1); }
.${N}veld[data-toon] .${X}slot { color: var(--secondary); }
.${N}veld[data-toon] .${X}beugel { transform: translateY(-3px) rotate(-16deg); }
.${X}slottekst { display: flex; align-items: center; gap: 6px; margin: 6px 0 0; font-size: .78rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
`;

export const js = `(() => {
  const sterkte = ${sterkte.toString()};
  const KLEIN = "abcdefghijkmnpqrstuvwxyz", GROOT = "ABCDEFGHJKLMNPQRSTUVWXYZ", CIJFER = "23456789", TEKEN = "!#$%&*+-=?@^_~";
  const timers = new WeakMap();
  const veld = (el) => el && el.closest ? el.closest("[data-wv]") : null;
  const q = (r, s) => r.querySelector(s);
  // Veilig getal uit een cryptografische bron (afwijzende steekproef), zoals packages/ui/src/wachtwoord.ts.
  const getal = (grens) => {
    const max = 256 - (256 % grens), b = new Uint8Array(1);
    for (;;) { crypto.getRandomValues(b); if (b[0] < max) return b[0] % grens; }
  };
  const kies = (t) => t.charAt(getal(t.length));
  const maak = (lengte) => {
    const t = [kies(KLEIN), kies(GROOT), kies(CIJFER), kies(TEKEN)], alle = KLEIN + GROOT + CIJFER + TEKEN;
    while (t.length < (lengte || 20)) t.push(kies(alle));
    for (let i = t.length - 1; i > 0; i--) { const j = getal(i + 1), x = t[i]; t[i] = t[j]; t[j] = x; }
    return t.join("");
  };
  const EISEN = {
    lengte: (w) => w.length >= 12,
    letters: (w) => /[a-z]/.test(w) && /[A-Z]/.test(w),
    cijfer: (w) => /[0-9]/.test(w),
    teken: (w) => /[^a-zA-Z0-9]/.test(w),
  };
  const ok = "${X}ok";

  function beoordeel(r) {
    const i = q(r, "[data-wv-input]"); if (!i) return;
    const w = i.value;
    if (r.dataset.wvSoort === "nieuw") {
      const ctx = (r.dataset.wvCtx || "").split(",").map((x) => x.trim());
      const s = sterkte(w, ctx);
      r.dataset.niveau = s.n;
      r.style.setProperty("--p", w ? Math.max(0.06, Math.min(1, s.b / 90)).toFixed(2) : "0");
      const m = q(r, "[data-wv-meter]"); if (m) m.hidden = !w;
      r.querySelectorAll("[data-wv-label]").forEach((e) => { e.textContent = w ? s.l : ""; });
      r.querySelectorAll("[data-wv-tip]").forEach((e) => { e.textContent = w && s.t ? (e.hasAttribute("data-wv-kaal") ? "" : " \\u2014 ") + s.t : ""; });
    }
    let n = 0;
    r.querySelectorAll("[data-wv-eis]").forEach((li) => {
      const goed = EISEN[li.dataset.wvEis](w); if (goed) n++;
      li.classList.toggle(ok, goed);
      const sr = q(li, "[data-wv-eisstatus]"); if (sr) sr.textContent = goed ? "voldaan" : "nog niet voldaan";
    });
    const tel = q(r, "[data-wv-eistel]"); if (tel) tel.textContent = n + " van 4 eisen voldaan";
    const k = q(r, "[data-wv-kopie]"); if (k) { k.hidden = !(r.hasAttribute("data-toon") && w); k.removeAttribute("data-gekopieerd"); const t = q(k, "[data-wv-kopietekst]"); if (t) t.textContent = "Kopiëren"; }
  }

  function zet(r, toon) {
    const i = q(r, "[data-wv-input]"); if (!i) return;
    i.type = toon ? "text" : "password";
    if (toon) r.setAttribute("data-toon", ""); else r.removeAttribute("data-toon");
    const b = q(r, "[data-wv-toon]");
    if (b) { b.setAttribute("aria-pressed", String(toon)); const t = q(b, "[data-wv-toontekst]"); if (t) t.textContent = toon ? "Verbergen" : "Tonen"; }
    const k = q(r, "[data-wv-kopie]"); if (k) k.hidden = !(toon && i.value);
    const sl = q(r, "[data-wv-slottekst]");
    if (sl) sl.textContent = toon ? "Ontgrendeld: het wachtwoord is zichtbaar." : "Vergrendeld: het wachtwoord is verborgen.";
    clearTimeout(timers.get(r));
    if (r.hasAttribute("data-wv-auto")) {
      const hint = q(r, "[data-wv-autotekst]");
      r.classList.remove("${X}loopt");
      if (toon) {
        void r.offsetWidth; r.classList.add("${X}loopt");
        if (hint) hint.textContent = "Het wachtwoord wordt over 5 seconden weer verborgen.";
        timers.set(r, setTimeout(() => zet(r, false), 5000));
      } else if (hint) hint.textContent = "Tonen verbergt het wachtwoord na 5 seconden vanzelf.";
    }
  }

  function paar(wrap) {
    const ii = wrap.querySelectorAll("[data-wv-input]"); if (ii.length < 2) return;
    const a = ii[0].value, b = ii[1].value;
    const st = !b ? "leeg" : a === b ? "gelijk" : "afwijkend";
    wrap.dataset.paar = st;
    const t = q(wrap, "[data-wv-paartekst]");
    if (t) t.textContent = st === "gelijk" ? "De wachtwoorden komen overeen." : st === "afwijkend" ? "De wachtwoorden komen nog niet overeen." : "Herhaal het wachtwoord om het te controleren.";
  }

  function vulVoorstellen(box, speel) {
    box.querySelectorAll("[data-wv-keuzetekst]").forEach((e) => { e.textContent = maak(18); });
    box.classList.remove("${X}vers");
    if (speel === false) return;
    void box.offsetWidth; box.classList.add("${X}vers");
  }

  function caps(r, stand) {
    const c = q(r, "[data-caps]"); if (!c) return;
    c.dataset.caps = stand;
    const t = q(c, "[data-wv-capstekst]");
    if (t) t.textContent = stand === "aan" ? "Caps Lock staat aan: let op de hoofdletters." : stand === "uit" ? "Caps Lock staat uit." : "U ziet hier een waarschuwing als Caps Lock aan staat.";
  }

  document.addEventListener("input", (e) => {
    const r = veld(e.target); if (!r || !e.target.matches("[data-wv-input]")) return;
    beoordeel(r);
    const p = e.target.closest("[data-wv-paar]"); if (p) paar(p);
  });

  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-wv-toon],[data-wv-maak],[data-wv-kopie],[data-wv-keuze],[data-wv-nieuwe]");
    if (!b) return;
    if (b.hasAttribute("data-wv-nieuwe")) { const box = b.closest("[data-wv-voorstellen]"); if (box) vulVoorstellen(box); return; }
    const r = veld(b); if (!r) return;
    const i = q(r, "[data-wv-input]");
    if (b.hasAttribute("data-wv-toon")) { zet(r, !r.hasAttribute("data-toon")); return; }
    if (b.hasAttribute("data-wv-maak")) { i.value = maak(20); zet(r, true); beoordeel(r); i.focus(); return; }
    if (b.hasAttribute("data-wv-keuze")) {
      i.value = b.querySelector("[data-wv-keuzetekst]").textContent; zet(r, true); beoordeel(r);
      const m = q(r, "[data-wv-keuzemelding]"); if (m) m.textContent = "Voorstel overgenomen; u kunt het nog aanpassen.";
      i.focus(); return;
    }
    if (b.hasAttribute("data-wv-kopie")) {
      const t = q(b, "[data-wv-kopietekst]");
      const klaar = (gelukt) => { if (gelukt) b.setAttribute("data-gekopieerd", ""); if (t) t.textContent = gelukt ? "Gekopieerd" : "Kopiëren niet gelukt"; };
      if (!navigator.clipboard) { klaar(false); return; }
      navigator.clipboard.writeText(i.value).then(() => klaar(true), () => klaar(false));
    }
  });

  const capsGebeurtenis = (e) => {
    const r = veld(e.target); if (!r || !r.hasAttribute("data-wv-caps") || !e.getModifierState) return;
    caps(r, e.getModifierState("CapsLock") ? "aan" : "uit");
  };
  document.addEventListener("keydown", capsGebeurtenis);
  document.addEventListener("keyup", capsGebeurtenis);
  document.addEventListener("focusout", (e) => { const r = veld(e.target); if (r && r.hasAttribute("data-wv-caps")) caps(r, "onbekend"); });

  // Opnieuw afspelen: de meter vult zich opnieuw, de teller loopt, de voorstellen worden vernieuwd, de waarschuwing verschijnt.
  document.addEventListener("im-herspeel", (e) => {
    const fig = e.target; if (!fig.querySelectorAll) return;
    fig.querySelectorAll("[data-wv]").forEach((r) => {
      if (r.dataset.wvSoort === "nieuw") {
        const had = r.style.getPropertyValue("--p");
        r.style.setProperty("--p", "0");
        setTimeout(() => r.style.setProperty("--p", had), 80);
      }
      if (r.hasAttribute("data-wv-auto")) zet(r, true);
      if (r.hasAttribute("data-wv-caps")) { caps(r, "aan"); clearTimeout(timers.get(r)); timers.set(r, setTimeout(() => caps(r, "onbekend"), 3000)); }
    });
    fig.querySelectorAll("[data-wv-voorstellen]").forEach((b) => vulVoorstellen(b, true));
  });

  // Eenmalige timers (automatisch verbergen, Caps Lock terugzetten) stoppen zodra de figuur uit beeld raakt.
  const stop = (r) => {
    clearTimeout(timers.get(r));
    if (r.hasAttribute("data-wv-auto") && r.hasAttribute("data-toon")) zet(r, false);
    if (r.hasAttribute("data-wv-caps")) caps(r, "onbekend");
  };
  if ("IntersectionObserver" in window) {
    const uit = new IntersectionObserver((items) => {
      for (const it of items) if (!it.isIntersecting) it.target.querySelectorAll("[data-wv-auto],[data-wv-caps]").forEach(stop);
    }, { threshold: 0 });
    document.querySelectorAll(".im-state").forEach((f) => { if (f.querySelector("[data-wv-auto],[data-wv-caps]")) uit.observe(f); });
  }

  document.querySelectorAll("[data-wv]").forEach(beoordeel);
  document.querySelectorAll("[data-wv-paar]").forEach(paar);
  document.querySelectorAll("[data-wv-voorstellen]").forEach((b) => vulVoorstellen(b, false));
})();`;

export const sectie = {
  titel: "Wachtwoordveld",
  doel: "Een invoerveld voor een wachtwoord met een knop *Tonen/Verbergen* en, voor een nieuw wachtwoord, een sterktemeter en de knop *Sterk wachtwoord maken*. Bestaand component in packages/ui (packages/ui/src/componenten/Wachtwoordveld.tsx, export `Wachtwoordveld`), maar het wordt nog weinig gebruikt: 7 bestanden gebruiken het (o.a. apps/web/src/gemeenschap/ChatAuth.tsx, apps/web/src/paginas/BackupPagina.tsx), 28 bestanden bouwen nog een eigen wachtwoordveld (o.a. apps/web/src/gemeenschap/e2ee/SleutelKaart.tsx, apps/web/src/gemeenschap/AdminAssistent.tsx, apps/mobiel/src/Gemeenschap.tsx). Telling met grep op .tsx in apps en packages, zonder tests en zonder Wachtwoordveld.tsx zelf: 26 bestanden met de letterlijke `type=\"password\"`, plus 2 die het type met een expressie zetten (`type={… \"password\"}`, zoals apps/mobiel/src/Gemeenschap.tsx en apps/web/src/paginas/AiCloudWizard.tsx). Onderscheid: het *Invoerveld* is een gewoon tekstveld; het *Codeveld* is een eenmalige code met vaste lengte; dit veld heeft de juiste `autocomplete` voor wachtwoordbeheerders.",
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/Wachtwoordveld.tsx",
  exports: ["Wachtwoordveld"],
  props: [
    ["label", "string", "Verplicht. Vormt de toegankelijke naam (`label for`)."],
    ["value", "string", "Verplicht. De huidige waarde (het veld is beheerd)."],
    ["onWaarde", "(waarde: string) => void", "Verplicht. Wordt bij elke wijziging aangeroepen, ook nadat de knop een wachtwoord heeft gemaakt."],
    ["soort", "'huidig' | 'nieuw'", "Verplicht. `huidig`: inloggen, `autocomplete=\"current-password\"`. `nieuw`: een nieuw wachtwoord kiezen, `autocomplete=\"new-password\"`, met sterktemeter en de knop *Sterk wachtwoord maken*."],
    ["autoComplete", "string", "Overschrijft de standaardwaarde. Nodig voor een sleutelveld dat geen accountwachtwoord is (`off`), zodat een wachtwoordbeheerder het niet vult."],
    ["context", "readonly string[] ([])", "Woorden die niet in het wachtwoord horen (e-mailadres, naam). Alleen voor de sterktemeter."],
    ["hulptekst", "string", "Uitleg onder het veld; gekoppeld met `aria-describedby`."],
    ["fout", "string | null", "Nederlandse foutmelding; zet `aria-invalid`, toont de badge *Ongeldige invoer* naast het label en de melding via `VeldFout`."],
    ["onGemaakt", "(wachtwoord: string) => void", "Wordt aangeroepen nadat de knop een wachtwoord heeft gemaakt, bijvoorbeeld om een herhaalveld te vullen."],
    ["herhaling", "boolean (false)", "Een herhaalveld: `new-password`, maar zonder sterktemeter en zonder maakknop."],
    ["name", "string", "Standaard `wachtwoord` (huidig) of `nieuw-wachtwoord` (nieuw), zodat wachtwoordbeheerders het herkennen."],
    ["className", "string", "Klassen op de omhullende `div`."],
    ["ref", "Ref<HTMLInputElement>", "Doorgegeven via `forwardRef`."],
    ["…input-props", "InputHTMLAttributes (zonder id, type, value, onChange)", "Alle overige eigenschappen (`disabled`, `placeholder`, `required`, `maxLength` …)."],
  ],
  staten: [
    staat("Verborgen (huidig wachtwoord)", `<div class="${N}raster">${wv("Wachtwoord", { soort: "huidig", waarde: "voorbeeldwachtwoord" })}</div>`, "`soort=\"huidig\"`: `type=\"password\"`, `autocomplete=\"current-password\"`. De knop *Tonen* is 44 px hoog, staat rechts in het veld en heeft `aria-pressed` en `aria-controls`."),
    staat("Getoond", `<div class="${N}raster">${wv("Wachtwoord", { soort: "huidig", waarde: "voorbeeldwachtwoord", toon: true })}</div>`, "Na een tik op *Tonen* wordt het veld `type=\"text\"`, verandert de knop in *Verbergen* en wisselt het oogicoon. Probeer het: de knop werkt echt."),
    staat("Nieuw wachtwoord met sterktemeter", `<div class="${N}raster">${wv("Nieuw wachtwoord", { soort: "nieuw", waarde: "Tulpenveld-Fietsbel", ctx: "info@vandenberg.example, Van den Berg", hulp: "Gebruik minstens 12 tekens." })}</div>`, "`soort=\"nieuw\"`: vier streepjes en een regel *Sterkte: …* met de eerste tip. De regel leest alleen het niveau voor, nooit het wachtwoord. Typ zelf of kies *Sterk wachtwoord maken*; de demo draait een letterlijke kopie van `wachtwoordSterkte` uit `packages/ui/src/wachtwoord.ts`."),
    staat("Zwak wachtwoord met tip", `<div class="${N}raster">${wv("Nieuw wachtwoord", { soort: "nieuw", waarde: "boekhouder2026", ctx: "info@vandenberg.example, Van den Berg" })}</div>`, "Een bekend woord en een jaartal maken het wachtwoord zwak; de meter noemt de eerste tip. De meter beslist niets: de server houdt zijn eigen eisen."),
    staat("Gemaakt en getoond", `<div class="${N}raster">${wv("Nieuw wachtwoord", { soort: "nieuw", waarde: "Kq7#vXm2-Wd9+Tn4Zb=R", toon: true, ctx: "info@vandenberg.example" })}</div>`, "Na *Sterk wachtwoord maken* (20 tekens uit kleine letters, hoofdletters, cijfers en leestekens, zoals `maakWachtwoord`) staat het veld op *Tonen*, zodat de gebruiker ziet wat is ingevuld, en verschijnt de knop *Kopiëren* (alleen bij een zichtbaar wachtwoord). De voorbeeldwaarde is verzonnen en geen echt wachtwoord."),
    staat("Herhaling", `<div class="${N}raster">${wv("Wachtwoord herhalen", { soort: "herhaling", waarde: "Tulpenveld-Fietsbel", hulp: "Typ het nieuwe wachtwoord nog een keer." })}</div>`, "`herhaling`: `new-password`, maar zonder sterktemeter en zonder maakknop, zodat een gemaakt wachtwoord via `onGemaakt` in beide velden kan komen."),
    staat("Fout", `<div class="${N}raster">${wv("Wachtwoord", { soort: "huidig", waarde: "voorbeeld", fout: "Het wachtwoord klopt niet. Probeer het opnieuw." })}</div>`, "Rode rand van 2 px, lichte rode vulling, de badge *Ongeldige invoer* en de melding met icoon; `aria-invalid` en `aria-describedby` naar de melding. In het product opent naast de melding ook de uitlegknop van `VeldFout`."),
    staat("Sleutelveld (geen accountwachtwoord)", `<div class="${N}raster">${wv("Sleutel van Voorbeeldaanbieder", { soort: "sleutel", waarde: "voorbeeldsleutel", hulp: "Dit is geen wachtwoord van uw account; uw wachtwoordbeheerder vult het niet in." })}</div>`, "`soort=\"huidig\"` met `autoComplete=\"off\"` en een eigen `name`: de wachtwoordbeheerder biedt niets aan en er is geen sterktemeter. Zo staat het bij de API-sleutel van een lokale-AI-aanbieder (`apps/web/src/paginas/lokale-ai/Gevonden.tsx`, `name=\"api-sleutel\"`)."),
    staat("Uitgeschakeld", `<div class="${N}raster">${wv("Wachtwoord", { soort: "huidig", waarde: "voorbeeldwachtwoord", uit: true })}${wv("Nieuw wachtwoord", { soort: "nieuw", waarde: "", uit: true })}</div>`, "Met `disabled` (PASSKEY-COMP-1, F24 punt 4) staan het veld, *Tonen* en *Sterk wachtwoord maken* uit, zoals een uitgeschakeld Invoerveld: uitgeschakeld vlak, uitgeschakelde tekstkleur `on-disabled` (ook voor *Tonen* en *Sterk wachtwoord maken*, die anders `primary` zijn; 8,41:1 licht, 8,14:1 donker), de cursor *niet toegestaan* en een gestreepte rand (een kenmerk dat niet van kleur afhangt; review F24 punt 1). Bijvoorbeeld tijdens het inloggen (`bezig`)."),
    staat("Smal scherm (320 px)", `<div class="${N}smal">${wv("Nieuw wachtwoord voor het medewerkerportaal", { soort: "nieuw", waarde: "boekhouder2026", ctx: "info@vandenberg.example", hulp: "Gebruik minstens 12 tekens." })}</div>`, "Altijd de volle breedte van de ouder. De knop *Tonen* blijft 44 px hoog en staat in het veld; meter, hulp en fout staan eronder en breken af binnen het vak."),
  ],
  verbeterpunten: [
    "Voorstel: de 28 losse wachtwoordvelden vervangen door het gedeelde `Wachtwoordveld`. Alleen ChatAuth, TweeStapsVerificatie, WachtwoordHerstellen, BackupPagina, MedewerkerPortaal, CloudApp en Gevonden gebruiken het nu; de rest heeft geen *Tonen/Verbergen*, geen koppeling van hulp en fout en vaak geen `autocomplete`.",
    "Voorstel: een waarschuwing voor Caps Lock (via `getModifierState`) en een optionele automatische verberging na enkele seconden als bewuste, aparte props; nu bestaat geen van beide in het component.",
    "Voorstel: een lintregel in `controleer-gebruik.mjs` die een nieuw los `type=\"password\"` buiten `packages/ui` meldt, zodat het aantal alleen daalt.",
  ],
};

const jv = (v) => `<div class="${X}vol">${v}</div>`;

const balkMeter = (id, s, w) =>
  `<div class="${N}meter ${X}balk" id="${id}-sterkte" data-wv-meter aria-live="polite"${w ? "" : " hidden"}><div class="${X}spoor" aria-hidden="true"><span class="${X}vul"></span></div><div class="${X}chiprij"><span class="${X}chip">Sterkte: <span data-wv-label>${w ? s.l : ""}</span></span><p class="${X}tipregel" data-wv-tip data-wv-kaal>${w ? s.t : ""}</p></div></div>`;

const eisenLijst = (w) => {
  const rij = (k, t, goed) => `<li class="${X}eis${goed ? " " + X + "ok" : ""}" data-wv-eis="${k}"><span class="${X}vink" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7"/></svg></span><span>${t}</span><span class="${X}sr" data-wv-eisstatus>${goed ? "voldaan" : "nog niet voldaan"}</span></li>`;
  const e = { lengte: w.length >= 12, letters: /[a-z]/.test(w) && /[A-Z]/.test(w), cijfer: /[0-9]/.test(w), teken: /[^a-zA-Z0-9]/.test(w) };
  const n = Object.values(e).filter(Boolean).length;
  return `<ul class="${X}eisen" aria-label="Hulp bij een sterk wachtwoord">${rij("lengte", "Minstens 12 tekens", e.lengte)}${rij("letters", "Hoofdletter en kleine letter", e.letters)}${rij("cijfer", "Een cijfer", e.cijfer)}${rij("teken", "Een leesteken", e.teken)}</ul><p class="${X}eistel" data-wv-eistel>${n} van 4 eisen voldaan</p>`;
};

const ringSvg = `<svg class="${X}ring" viewBox="0 0 28 28" aria-hidden="true" focusable="false"><circle class="${X}ringspoor" cx="14" cy="14" r="11"/><circle class="${X}ringvul" cx="14" cy="14" r="11"/></svg>`;

const slotSvg = `<svg class="${X}slot" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path class="${X}beugel" d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`;

const capsSvg = `<svg class="${X}capsic" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 12h5v5h6v-5h5L12 3Z"/><path d="M9 21h6"/></svg>`;

const vinkPil = `<span class="${X}pil" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7"/></svg></span>`;

const voorstellen = ["Mf7#qWzR4+tKp8-xBn", "hD3&Vs9*cNx2Yq=LrA", "Pz8?uGe5-Tm4@Jw6Hk"];

export const varianten = [
  variant("Vloeiende sterktebalk", jv(wv("Nieuw wachtwoord", { pre: X, soort: "nieuw", waarde: "fietsbelkaas", ctx: "info@vandenberg.example", meter: balkMeter, hulp: "De balk vult zich vloeiend terwijl u typt." })), "Een doorlopende balk met vier mijlpalen vult zich met een zachte beweging (transform) en kleurt mee met het niveau. Het niveau staat ook als woord in de chip, dus kleur is nooit het enige signaal."),
  variant("Eisen als lijstje", jv(wv("Nieuw wachtwoord", { pre: X, soort: "nieuw", waarde: "Tulpenveld1", ctx: "info@vandenberg.example", meter: (id, s, w) => meterStreep(id, s, w) + eisenLijst(w) })), "Naast de meter staan vier hulpregels die één voor één een vinkje krijgen. Ze zijn hulp, geen wet: de meter beslist. Elke regel heeft ook een verborgen tekst *voldaan* of *nog niet voldaan* voor schermlezers."),
  variant("Tonen met aftelbalk", jv(wv("Wachtwoord", { pre: X, soort: "huidig", waarde: "voorbeeldwachtwoord", data: "data-wv-auto", na: `<div class="${X}telspoor" aria-hidden="true"><span class="${X}tel"></span></div><p class="${X}autotekst" data-wv-autotekst role="status">Tonen verbergt het wachtwoord na 5 seconden vanzelf.</p>` })), "Een tik op *Tonen* laat het wachtwoord vijf seconden zien; een dunne balk telt rustig af en daarna wordt het weer verborgen (ook zodra de figuur uit beeld raakt). Bij verminderde beweging blijft alleen de tekst met de seconden over. Zo blijft het niet per ongeluk zichtbaar. *Verbergen* kan altijd eerder."),
  variant("Sterktering in het veld", jv(wv("Nieuw wachtwoord", { pre: X, soort: "nieuw", waarde: "fietsbelkaas", ctx: "info@vandenberg.example", cls: `${X}ringveld`, voor: ringSvg, acties: false })), "Een kleine ring links in het veld loopt vol terwijl u typt en neemt de kleur van het niveau over. De tekstregel eronder noemt het niveau en de eerste tip, dus de ring is een aanvulling en geen vervanging."),
  variant("Voorstellen om uit te kiezen", jv(`<div data-wv-voorstellen>${wv("Nieuw wachtwoord", { pre: X, soort: "nieuw", waarde: "", ctx: "info@vandenberg.example", hulp: "Kies een voorstel of typ zelf een wachtwoord.", acties: false, na: `<p class="${X}melding" role="status" data-wv-keuzemelding></p><div class="${X}voorstel"><strong>De generator stelt voor</strong><div class="${X}keuzes">${voorstellen.map((p) => `<button type="button" class="${X}keuze" data-wv-keuze><span data-wv-keuzetekst>${p}</span><span class="${X}kies">Kiezen</span></button>`).join("")}</div><button type="button" class="btn btn-secondary" data-wv-nieuwe>Nieuwe voorstellen</button></div>` })}</div>`), "In plaats van één knop toont de generator drie voorstellen; u kiest er zelf een, het veld toont het gekozen wachtwoord en de meter reageert. Niets wordt opgeslagen of verstuurd: de voorstellen komen uit `crypto.getRandomValues` in de browser."),
  variant("Waarschuwing bij Caps Lock", jv(wv("Wachtwoord", { pre: X, soort: "huidig", waarde: "", ph: "Wachtwoord", data: "data-wv-caps", na: `<div class="${X}caps" data-caps="onbekend" aria-live="polite">${capsSvg}<span class="${X}capstekst" data-wv-capstekst>U ziet hier een waarschuwing als Caps Lock aan staat.</span></div>` })), "Terwijl u typt leest het veld de stand van Caps Lock af (`getModifierState`) en toont een rustige waarschuwing met een kort opwippend icoon. Met de knop *Opnieuw afspelen* ziet u de waarschuwing zonder toetsenbord (die knop is er niet bij verminderde beweging); de melding verdwijnt vanzelf na 3 seconden of zodra de figuur uit beeld is."),
  variant("Herhaling met live controle", `<div class="${X}vol ${X}paar" data-wv-paar data-paar="afwijkend">${wv("Nieuw wachtwoord", { pre: X, soort: "nieuw", waarde: "Tulpenveld-Fietsbel", acties: false, meter: () => "" })}${wv("Wachtwoord herhalen", { pre: X, soort: "herhaling", waarde: "Tulpenveld", cls: `${X}tweede` })}<p class="${X}match" aria-live="polite">${vinkPil}<span data-wv-paartekst>De wachtwoorden komen nog niet overeen.</span></p></div>`, "Het herhaalveld vergelijkt tijdens het typen met het eerste veld. Bij verschil blijft de melding zacht (oranje met een streepje, geen fout); bij een gelijke invoer verschijnt een vinkje en kleurt de rand groen. Zonder kleur blijft de tekst de boodschap."),
  variant("Slot dat meebeweegt", jv(wv("Wachtwoord", { pre: X, soort: "huidig", waarde: "voorbeeldwachtwoord", cls: `${X}slotveld`, voor: slotSvg, na: `<p class="${X}slottekst" data-wv-slottekst role="status">Vergrendeld: het wachtwoord is verborgen.</p>` })), "Een slot-icoon links in het veld volgt de stand van *Tonen/Verbergen*: de beugel gaat omhoog als het wachtwoord zichtbaar is. De zin eronder zegt hetzelfde in woorden, voor wie het icoon niet ziet."),
];
