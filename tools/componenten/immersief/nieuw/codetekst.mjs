// Sectie Codetekst en codeblok (kandidaat-component; nog niet in packages/ui).
// Ontwerpverkenning (CLAUDE.md §2.1): inline code in een zin en een codeblok in monospace, met een kopieerknop voor
// een blok (kenmerk, pad, afdruk). Alle voorbeeldwaarden zijn verzonnen; er staat nooit een echte sleutel of herstelcode in.
// Het script schrijft echt naar het klembord; de mislukte toestand wordt in de catalogus geforceerd (data-forceer).
import { variant, staat } from "../runtime.mjs";

const N = "nw-codetekst-";
const X = "im-x-codetekst-";

let teller = 0;
const nid = (p) => `nw-codetekst-${p}${++teller}`;
const xid = (p) => `im-x-codetekst-${p}${++teller}`;
const wbr = (s) => String(s).replace(/([\\/])/g, "$1<wbr>");
const att = (s) => String(s).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("\n", "&#10;");

const KENMERK = "2026 0142 7781 0035";
const PAD = "C:\\Users\\demo\\Downloads\\Bankafschriften";
const LANGPAD = "C:\\Users\\demo\\Documenten\\Boekhouding\\2026\\Bankafschriften\\camt053-2026-10.xml";
const AFDRUK = "A1B2 C3D4 E5F6 0718 293A 4B5C 6D7E 8F90";
const LANGEURL = "https://voorbeeld.invalid/betalen/DEMO-0000-1111-2222-3333-4444-5555-6666-7777";

const ICOON = `<span class="${N}i" aria-hidden="true"><svg class="${N}c" viewBox="0 0 24 24" focusable="false"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/></svg><svg class="${N}o" viewBox="0 0 24 24" focusable="false"><path pathLength="1" d="M20 6 9 17l-5-5"/></svg><svg class="${N}f" viewBox="0 0 24 24" focusable="false"><path d="M18 6 6 18M6 6l12 12"/></svg></span>`;

/** Kopieerknop zoals `Knop` met `kopieerWaarde`: tekst, pictogram, onzichtbare statusregio. */
const kn = (o = {}) => {
  const { doel = "", waarde = "", label = "Kopieer", tekst = "Kopieer", stand = "rust", klasse = "btn btn-secondary", ok = "Gekopieerd", fout = "Kopiëren mislukt", forceer = "", icoon = false, extra = "" } = o;
  const zicht = stand === "gelukt" ? ok : stand === "fout" ? fout : tekst;
  const melding = stand === "gelukt" ? ok : stand === "fout" ? fout : "";
  const naam = stand === "gelukt" ? `${label}: ${ok}` : stand === "fout" ? `${label}: ${fout}` : label;
  const bron = doel ? ` data-doel="${doel}"` : ` data-waarde="${att(waarde)}"`;
  return `<button type="button" class="${klasse} ${N}k${icoon ? " " + N + "ico" : ""}" data-nw-ct-kopieer${bron} data-stand="${stand}" data-begin="${stand}" data-tekst="${tekst}" data-gekopieerd="${ok}" data-fout="${fout}" data-label="${label}" aria-label="${naam}"${forceer ? ` data-forceer="${forceer}"` : ""}${extra}>${icoon ? "" : `<span class="${N}t">${zicht}</span>`}${ICOON}<span class="${N}sr" aria-live="polite">${melding}</span></button>`;
};

/** Kopregel van een blok: label links, acties rechts. */
const kop = (labelId, label, acties = "") => `<div class="${N}kop"><span class="${N}label" id="${labelId}">${label}</span>${acties ? `<span class="${N}acties">${acties}</span>` : ""}</div>`;

/** Een blok: kop, scrollbaar gebied met de code. */
const blok = (o) => {
  const { label, code, waarde, stand = "rust", klasse = "", tekst = "Kopieer", knop = true, forceer = "", scroll = true, kopLabel = "" } = o;
  const l = nid("l");
  const c = nid("c");
  const k = knop ? kn({ doel: c, label: kopLabel || `Kopieer ${label.toLowerCase()}`, tekst, stand, forceer }) : "";
  return `<div class="${N}blok ${klasse}" data-ct data-stand="${stand}">${kop(l, label, k)}<pre class="${N}pre${scroll ? "" : " " + N + "breek"}" tabindex="0" role="region" aria-labelledby="${l}"><code id="${c}">${code}</code></pre></div>`;
};

export const css = `
.${N}i { display: inline-grid; flex: none; width: 16px; height: 16px; }
.${N}i svg { grid-area: 1 / 1; width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; opacity: 0; transition: opacity .18s, transform .3s cubic-bezier(.2,.8,.2,1); }
.${N}k:is([data-stand="rust"], [data-stand="bezig"]) .${N}c, .${N}k[data-stand="gelukt"] .${N}o, .${N}k[data-stand="fout"] .${N}f,
.${X}chip:is([data-stand="rust"], [data-stand="bezig"]) .${N}c, .${X}chip[data-stand="gelukt"] .${N}o, .${X}chip[data-stand="fout"] .${N}f { opacity: 1; }
.${N}k { position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 44px; min-width: 44px; max-width: 100%; white-space: nowrap; transition: background-color .2s, border-color .2s, color .2s, transform .2s cubic-bezier(.2,.8,.2,1); }
.${N}k:active:not(:disabled) { transform: scale(.98); }
.${N}ico { padding-inline: 0; }
.${N}sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
.${N}k[data-stand="gelukt"] { color: var(--succes-tekst); border-color: var(--succes-rand); background: var(--succes-vlak); }
.${N}k[data-stand="fout"] { color: var(--kritiek-tekst); border-color: var(--kritiek-rand); background: var(--kritiek-vlak); }
.${N}k[data-stand="bezig"] { cursor: progress; }

/* Inline code */
.${N}zin { margin: 0; line-height: 1.7; overflow-wrap: anywhere; }
code.${N}ic { font-family: var(--mono); font-size: .88em; padding: 1px 6px; border: 1px solid var(--outline-variant); border-radius: 4px; background: var(--surface-low); color: var(--on-surface); overflow-wrap: anywhere; word-break: break-word; box-decoration-break: clone; -webkit-box-decoration-break: clone; }

/* Blok */
.${N}blok { min-width: 0; max-width: 100%; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); overflow: hidden; transition: border-color .25s; }
.${N}blok[data-stand="gelukt"] { border-color: var(--succes-rand); }
.${N}blok[data-stand="fout"] { border-color: var(--kritiek-rand); }
.${N}kop { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px 10px; padding: 6px 6px 6px 12px; border-bottom: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.${N}label { min-width: 0; font-size: .78rem; font-weight: 700; letter-spacing: .03em; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.${N}acties { display: inline-flex; flex-wrap: wrap; gap: 6px; }
.${N}pre { margin: 0; padding: 12px; overflow-x: auto; max-width: 100%; font-family: var(--mono); font-size: .875rem; line-height: 1.6; color: var(--on-surface); white-space: pre; tab-size: 2; }
.${N}pre code { font: inherit; }
.${N}pre:focus-visible { outline: 2px solid var(--secondary); outline-offset: -2px; }
.${N}breek { white-space: pre-wrap; overflow-wrap: anywhere; overflow-x: hidden; user-select: all; }
.${N}smal { max-width: 300px; padding: 10px; border: 1px dashed var(--outline-variant); border-radius: 8px; }
.${N}stapel { display: grid; gap: 12px; min-width: 0; }
.${N}hint { margin: 0; font-size: .78rem; color: var(--on-surface-variant); }

/* ===== Variant 1: Regelnummers en markeerlaag ===== */
.${X}regels code { display: block; min-width: max-content; counter-reset: r; }
.${X}r { position: relative; display: block; padding-left: 3.2ch; counter-increment: r; isolation: isolate; }
.${X}r::before { content: counter(r); position: absolute; left: 0; width: 2ch; text-align: right; color: var(--on-surface-variant); user-select: none; }
.${X}r::after { content: ""; position: absolute; inset: 0 -12px 0 -12px; z-index: -1; background: #dbeafe; opacity: 0; transition: opacity .3s calc(var(--n) * 80ms); }
.${X}r-let { font-weight: 700; box-shadow: inset 3px 0 0 var(--primary); margin-left: -12px; padding-left: calc(3.2ch + 12px); background: var(--info-vlak); }
.${X}r-let::before { left: 12px; color: var(--primary); }
.${X}regels[data-stand="gelukt"] .${X}r::after { opacity: .85; }

/* ===== Variant 2: Verborgen waarde met tonen ===== */
.${X}cel { display: grid; padding: 14px 12px; min-height: 56px; align-items: center; }
.${X}cel code { grid-area: 1 / 1; font-family: var(--mono); font-size: 1rem; overflow-wrap: anywhere; letter-spacing: .02em; transition: opacity .3s, filter .3s, visibility 0s; }
.${X}dots { color: var(--on-surface-variant); letter-spacing: .18em !important; }
.${X}cel .${X}echt { opacity: 0; filter: blur(6px); visibility: hidden; transition: opacity .3s, filter .3s, visibility 0s .3s; user-select: all; }
.${X}mask[data-toon="ja"] .${X}cel .${X}echt { opacity: 1; filter: none; visibility: visible; transition-delay: 0s; }
.${X}mask[data-toon="ja"] .${X}dots { opacity: 0; filter: blur(6px); visibility: hidden; transition-delay: 0s, 0s, .3s; }
.${X}toon[aria-pressed="true"] { border-color: var(--primary); color: var(--primary); background: var(--info-vlak); }

@media (prefers-reduced-motion: reduce) { .${X}cel code { transition: none; } }

/* ===== Variant 3: Afdruk in groepen ===== */
.${X}gr { display: block; padding: 10px 6px; line-height: 1; font-family: var(--mono); font-size: 1rem; }
.${X}gr span { position: relative; display: inline-block; margin: 3px; padding: 11px 9px; border-radius: 6px; background: #f1f4ff; isolation: isolate; transition: transform .35s calc(var(--i) * 70ms) cubic-bezier(.2,.8,.2,1); user-select: all; }
.${X}gr span:nth-child(even) { background: #e8eeff; }
.${X}gr span::after { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: 6px; background: #bfdbfe; opacity: 0; transition: opacity .35s calc(var(--i) * 70ms); }
.${X}groepen[data-stand="gelukt"] .${X}gr span { transform: translateY(-3px); }
.${X}groepen[data-stand="gelukt"] .${X}gr span::after { opacity: 1; }
.${X}lees { margin: 0; padding: 0 12px 10px; font-size: .78rem; color: var(--on-surface-variant); }

/* ===== Variant 4: Twee waarden naast elkaar vergelijken ===== */
.${X}rij { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 2px 8px; padding: 8px 6px 8px 12px; border-bottom: 1px solid var(--outline-variant); }
.${X}rij .${N}label { grid-column: 1 / -1; }
.${X}rij code { font-family: var(--mono); font-size: .95rem; overflow-wrap: anywhere; }
.${X}rij .${N}k { grid-row: 2; grid-column: 2; }
.${X}diff mark { padding: 1px 2px; border-radius: 3px; color: inherit; background: transparent; border-bottom: 2px solid transparent; transition: background-color .3s, color .3s, border-color .3s; }
.${X}diff:has([aria-pressed="true"]) mark { background: var(--kritiek-vlak); color: var(--kritiek-tekst); font-weight: 700; border-bottom-color: var(--kritiek-tekst); }
.${X}wis[aria-pressed="true"] { border-color: var(--primary); color: var(--primary); background: var(--info-vlak); }
.${X}uitkomst { margin: 0; padding: 10px 12px; font-size: .84rem; overflow-wrap: anywhere; }

/* ===== Variant 5: Pad in kopieerbare onderdelen ===== */
.${X}seg { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 2px; padding: 8px 8px 4px; }
.${X}s { min-height: 44px; min-width: 44px; padding: 6px 10px; border: 1px solid var(--outline-variant); border-radius: 6px; background: var(--surface-lowest); color: var(--on-surface); font: inherit; font-family: var(--mono); font-size: .86rem; cursor: pointer; overflow-wrap: anywhere; transition: background-color .2s, border-color .2s, color .2s, transform .2s cubic-bezier(.2,.8,.2,1); }
.${X}s:hover { background: var(--info-vlak); border-color: var(--info-rand); }
.${X}s:active { transform: scale(.97); }
.${X}s[aria-pressed="true"] { background: var(--info-vlak); border-color: var(--primary); color: var(--primary); font-weight: 700; box-shadow: inset 0 -3px 0 var(--primary); }
.${X}pad[data-stand="gelukt"] .${X}s[aria-pressed="true"] { background: var(--succes-vlak); border-color: var(--succes-tekst); color: var(--succes-tekst); box-shadow: inset 0 -3px 0 var(--succes-tekst); }
.${X}sep { color: var(--on-surface-variant); font-family: var(--mono); user-select: none; }
.${X}uitlees { margin: 0; padding: 4px 12px 12px; display: grid; gap: 4px; font-size: .78rem; color: var(--on-surface-variant); }
.${X}uitlees code { font-family: var(--mono); font-size: .86rem; color: var(--on-surface); overflow-wrap: anywhere; }
.${X}status { min-height: 1.4em; padding: 0 12px 10px; margin: 0; font-size: .78rem; color: var(--succes-tekst); }

/* ===== Variant 6: Inline code die je kunt tikken ===== */
.${X}zin { margin: 0; padding: 8px 12px 4px; line-height: 1.5; overflow-wrap: anywhere; }
.${X}chip { position: relative; display: inline-flex; align-items: center; gap: 6px; min-height: 44px; margin: 2px 1px; padding: 4px 10px; max-width: 100%; border: 1px solid var(--info-rand); border-radius: 6px; background: var(--info-vlak); color: var(--info-tekst); font-family: var(--mono); font-size: .86rem; text-align: left; overflow-wrap: anywhere; cursor: pointer; vertical-align: middle; transition: background-color .25s, border-color .25s, color .25s; }
.${X}chip .${N}i { width: 14px; height: 14px; }
.${X}chip .${N}i svg { width: 14px; height: 14px; }
.${X}chip::after { content: ""; position: absolute; inset: -1px; border-radius: 7px; border: 2px solid var(--succes-tekst); opacity: 0; pointer-events: none; }
.${X}chip[data-stand="gelukt"] { background: var(--succes-vlak); border-color: var(--succes-rand); color: var(--succes-tekst); }
.${X}chip[data-stand="gelukt"]::after { animation: ${X}ring .7s cubic-bezier(.2,.8,.2,1) 1; }
.${X}chip[data-stand="fout"] { background: var(--kritiek-vlak); border-color: var(--kritiek-rand); color: var(--kritiek-tekst); }
.${X}chip .${N}t { min-width: 0; }
@keyframes ${X}ring { from { transform: scale(1); opacity: .8; } to { transform: scale(1.12); opacity: 0; } }

/* ===== Variant 7: Kopieer per regel en alles ===== */
.${X}regel { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 0 8px; padding: 6px 6px 6px 12px; border-bottom: 1px solid var(--outline-variant); isolation: isolate; }
.${X}regel:last-child { border-bottom: 0; }
.${X}regel::before { content: ""; position: absolute; inset: 0; z-index: -1; background: var(--succes-vlak); opacity: 0; transform-origin: left; transform: scaleX(.2); transition: opacity .3s, transform .45s cubic-bezier(.2,.8,.2,1); }
.${X}regel[data-stand="gelukt"]::before, .${X}alles[data-stand="gelukt"] .${X}regel::before { opacity: 1; transform: none; }
.${X}regel .${N}label { grid-column: 1; font-weight: 600; }
.${X}regel code { grid-column: 1; font-family: var(--mono); font-size: .86rem; overflow-wrap: anywhere; user-select: all; }
.${X}regel .${N}k { grid-column: 2; grid-row: 1 / 3; }

/* ===== Variant 8: Samenvouwbaar bij een lang blok ===== */
.${X}vouw { position: relative; }
.${X}vouw .${N}pre { overflow-y: hidden; }
[data-open="nee"] > .${X}vouw .${N}pre { max-height: calc(1.6em * 5 + 24px); }
.${X}vouw::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 56px; background: linear-gradient(to bottom, transparent, var(--surface-low)); pointer-events: none; opacity: 0; transition: opacity .3s; }
[data-open="nee"] > .${X}vouw::after { opacity: 1; }
.${X}vouw .${N}pre { transition: none; }
.${X}meer { display: flex; justify-content: center; padding: 6px; border-top: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.${X}meer .btn { min-height: 44px; }
.${X}chevron { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; transition: transform .3s cubic-bezier(.2,.8,.2,1); }
[aria-expanded="true"] > .${X}chevron { transform: rotate(180deg); }
`;

export const js = `(() => {
  const TERUG = 2000;
  const klembord = async (waarde) => {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try { await navigator.clipboard.writeText(waarde); return true; } catch (e) { /* terugval hieronder */ }
    }
    const actief = document.activeElement;
    const veld = document.createElement("textarea");
    veld.value = waarde; veld.setAttribute("readonly", ""); veld.setAttribute("aria-hidden", "true");
    veld.style.cssText = "position:fixed;top:-1000px;opacity:0";
    document.body.appendChild(veld);
    let gelukt = false;
    try { veld.select(); gelukt = typeof document.execCommand === "function" && document.execCommand("copy"); } catch (e) { gelukt = false; }
    veld.remove();
    if (actief && actief.focus) actief.focus({ preventScroll: true });
    return gelukt;
  };
  const waardeVan = (knop) => {
    const d = knop.dataset;
    if (d.waarde !== undefined) return d.waarde;
    const el = d.doel ? document.getElementById(d.doel) : null;
    return el ? el.textContent : "";
  };
  const zet = (knop, stand) => {
    const d = knop.dataset;
    knop.dataset.stand = stand;
    const tekst = stand === "gelukt" ? d.gekopieerd : stand === "fout" ? d.fout : d.tekst;
    const t = knop.querySelector(".${N}t");
    if (t) t.textContent = tekst;
    if (stand === "bezig") knop.setAttribute("aria-busy", "true"); else knop.removeAttribute("aria-busy");
    const sr = knop.querySelector(".${N}sr");
    const melding = stand === "gelukt" ? d.gekopieerd : stand === "fout" ? d.fout : "";
    if (sr) sr.textContent = melding;
    if (d.label) knop.setAttribute("aria-label", melding ? d.label + ": " + melding : d.label);
    const wrap = knop.closest("[data-ct]");
    if (wrap) {
      wrap.dataset.stand = stand === "bezig" ? "rust" : stand;
      const st = wrap.querySelector("[data-ct-status]");
      if (st) st.textContent = melding;
    }
  };
  const kopieer = async (knop) => {
    if (knop.disabled || knop.dataset.stand === "bezig") return;
    const waarde = waardeVan(knop);
    if (knop.hasAttribute("data-ct-segment")) {
      const groep = knop.closest("[data-ct-segmenten]");
      if (groep) {
        groep.querySelectorAll("[data-ct-segment]").forEach((s) => s.setAttribute("aria-pressed", "false"));
        knop.setAttribute("aria-pressed", "true");
        const u = groep.querySelector("[data-ct-uitlees]");
        if (u) {
          u.textContent = "";
          waarde.split("\\\\").forEach((d, i) => {
            if (i) { u.appendChild(document.createTextNode("\\\\")); u.appendChild(document.createElement("wbr")); }
            u.appendChild(document.createTextNode(d));
          });
        }
      }
    }
    zet(knop, "bezig");
    const gelukt = knop.dataset.forceer === "fout" ? false : await klembord(waarde);
    zet(knop, gelukt ? "gelukt" : "fout");
    clearTimeout(knop._terug);
    knop._terug = setTimeout(() => zet(knop, knop.dataset.begin || "rust"), TERUG);
  };
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!t || !t.closest) return;
    const knop = t.closest("[data-nw-ct-kopieer]");
    if (knop) { kopieer(knop); return; }
    const toon = t.closest("[data-ct-toon]");
    if (toon) {
      const aan = toon.getAttribute("aria-pressed") !== "true";
      toon.setAttribute("aria-pressed", String(aan));
      const wrap = toon.closest("[data-ct]");
      if (wrap) wrap.dataset.toon = aan ? "ja" : "nee";
      return;
    }
    const uit = t.closest("[data-ct-uitklap]");
    if (uit) {
      const open = uit.getAttribute("aria-expanded") !== "true";
      uit.setAttribute("aria-expanded", String(open));
      const wrap = uit.closest("[data-ct]");
      if (wrap) wrap.dataset.open = open ? "ja" : "nee";
      const tx = uit.querySelector("[data-ct-uitklap-tekst]");
      if (tx) tx.textContent = open ? uit.dataset.openTekst : uit.dataset.dichtTekst;
    }
  });
  const wissel = (e) => {
    const t = e.target;
    if (!t || !t.closest) return;
    const w = t.closest("[data-ct-wis]");
    if (!w) return;
    w.setAttribute("aria-pressed", String(w.getAttribute("aria-pressed") !== "true"));
  };
  document.addEventListener("click", wissel);
  // Opnieuw afspelen: toon de gelukt-toestand zonder het klembord te raken.
  document.addEventListener("im-herspeel", (e) => {
    const fig = e.target;
    if (!fig || !fig.querySelector) return;
    const knop = fig.querySelector("[data-nw-ct-kopieer]");
    if (!knop) return;
    clearTimeout(knop._terug);
    zet(knop, "rust");
    requestAnimationFrame(() => requestAnimationFrame(() => {
      zet(knop, "gelukt");
      knop._terug = setTimeout(() => zet(knop, knop.dataset.begin || "rust"), TERUG);
    }));
  });
})();
`;

const regelData = [
  ["Afschrift camt053-2026-10.xml gelezen: 14 mutaties", false],
  ["Mutatie 9: IBAN van de tegenpartij ontbreekt", true],
  ["Mutatie 9 overgeslagen; controleer het bronbestand", false],
  ["13 mutaties klaargezet voor uw beoordeling", false],
];

const logRegels = [
  "[10:02:11] Verbinding met de bankmap gecontroleerd",
  "[10:02:11] Map: " + PAD,
  "[10:02:12] Nieuw bestand: camt053-2026-10.xml",
  "[10:02:12] Formaat herkend: CAMT.053",
  "[10:02:13] 14 mutaties gelezen",
  "[10:02:13] Mutatie 9: IBAN tegenpartij ontbreekt",
  "[10:02:13] Mutatie 9 overgeslagen",
  "[10:02:14] 13 mutaties opgeslagen als concept",
  "[10:02:14] Koppelvoorstellen berekend door de rekenkern",
  "[10:02:14] Wacht op beoordeling door een gebruiker",
];

// Variantbouwers
const v1 = () => {
  const l = xid("l");
  const c = xid("c");
  const spans = regelData.map(([t, let_], i) => `<span class="${X}r${let_ ? " " + X + "r-let" : ""}" style="--n:${i}">${t}</span>`).join("");
  const waarde = regelData.map(([t]) => t).join("\n");
  return `<div class="${N}blok ${X}regels" data-ct data-stand="rust">${kop(l, "Melding bij het inlezen", kn({ waarde, label: "Kopieer de melding", tekst: "Kopieer" }))}<pre class="${N}pre" tabindex="0" role="region" aria-labelledby="${l}"><code id="${c}">${spans}</code></pre></div>`;
};

const v2 = () => {
  const l = xid("l");
  const c = xid("c");
  return `<div class="${N}blok ${X}mask" data-ct data-toon="nee" data-stand="rust">${kop(l, "Koppelcode (voorbeeld)", `<button type="button" class="btn btn-secondary ${N}k ${X}toon" data-ct-toon aria-pressed="false" aria-controls="${c}"><span>Toon waarde</span></button>${kn({ waarde: "DEMO-4821-0000-7315", label: "Kopieer de koppelcode", tekst: "Kopieer" })}`)}<div class="${X}cel"><code class="${X}dots" aria-hidden="true">&bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull;</code><code class="${X}echt" id="${c}">DEMO-4821-0000-7315</code></div></div>`;
};

const v3 = () => {
  const l = xid("l");
  const c = xid("c");
  const groepen = AFDRUK.split(" ").map((g, i) => `<span style="--i:${i}">${g}</span>`).join(" ");
  return `<div class="${N}blok ${X}groepen" data-ct data-stand="rust">${kop(l, "Afdruk (voorbeeld)", kn({ doel: c, label: "Kopieer de afdruk", tekst: "Kopieer" }))}<code class="${X}gr" id="${c}" role="group" aria-labelledby="${l}">${groepen}</code><p class="${X}lees">Lees de afdruk groep voor groep voor aan de ander.</p></div>`;
};

const v4 = () => {
  const l1 = xid("l");
  const l2 = xid("l");
  const c1 = xid("c");
  const c2 = xid("c");
  const wis = `<button type="button" class="btn btn-secondary ${N}k ${X}wis" data-ct-wis aria-pressed="true"><span>Verschillen markeren</span></button>`;
  return `<div class="${N}blok ${X}diff" data-ct data-stand="rust">${kop(xid("k"), "Kenmerk vergelijken", wis)}<div class="${X}rij"><span class="${N}label" id="${l1}">Op het bankafschrift</span><code id="${c1}" aria-labelledby="${l1}">2026 0142 7781 00<mark>35</mark></code>${kn({ doel: c1, label: "Kopieer kenmerk van het bankafschrift", icoon: true })}</div><div class="${X}rij"><span class="${N}label" id="${l2}">In de boekhouding</span><code id="${c2}" aria-labelledby="${l2}">2026 0142 7781 00<mark>53</mark></code>${kn({ doel: c2, label: "Kopieer kenmerk uit de boekhouding", icoon: true })}</div><p class="${X}uitkomst">2 tekens wijken af (tekens 15 en 16). Controleer het kenmerk voordat u de betaling koppelt.</p></div>`;
};

const v5 = () => {
  const delen = ["C:", "Users", "demo", "Documenten", "Boekhouding", "2026", "Bankafschriften"];
  const knoppen = delen
    .map((d, i) => {
      const pad = delen.slice(0, i + 1).join("\\") + (i === 0 ? "\\" : "");
      const laatste = i === delen.length - 1;
      return `<button type="button" class="${X}s" data-nw-ct-kopieer data-ct-segment data-waarde="${att(pad)}" data-stand="rust" data-begin="rust" data-gekopieerd="Gekopieerd" data-fout="Kopiëren mislukt" data-label="Kopieer het pad tot ${d}" aria-label="Kopieer het pad tot ${d}" aria-pressed="${laatste ? "true" : "false"}">${d}</button>`;
    })
    .join(`<span class="${X}sep" aria-hidden="true">\\</span>`);
  return `<div class="${N}blok ${X}pad" data-ct data-ct-segmenten data-stand="rust">${kop(xid("l"), "Kies tot waar u het pad kopieert")}<div class="${X}seg" role="group" aria-label="Onderdelen van het pad">${knoppen}</div><p class="${X}uitlees"><span>Gekozen pad</span><code data-ct-uitlees>${wbr(delen.join("\\"))}</code></p><p class="${X}status" role="status" data-ct-status></p></div>`;
};

const v6 = () => {
  const chip = (w, tekst) => `<button type="button" class="${X}chip" data-nw-ct-kopieer data-waarde="${att(w)}" data-stand="rust" data-begin="rust" data-tekst="${att(tekst)}" data-gekopieerd="Gekopieerd" data-fout="Kopiëren mislukt" data-label="Kopieer ${att(tekst)}" aria-label="Kopieer ${att(tekst)}"><span class="${N}t">${tekst}</span>${ICOON}<span class="${N}sr" aria-live="polite"></span></button>`;
  return `<div class="${N}blok" data-ct data-stand="rust"><p class="${X}zin">Gebruik ${chip(KENMERK, KENMERK)} als betalingskenmerk en bewaar het bestand ${chip("Bankafschriften-2026.zip", "Bankafschriften-2026.zip")} in de map ${chip("Archief", "Archief")}.</p><p class="${N}hint" style="padding:0 12px 10px">Tik op een waarde om die te kopiëren.</p></div>`;
};

const v7 = () => {
  const rijen = [
    ["Downloadmap", PAD],
    ["Archiefmap", "C:\\Users\\demo\\Documenten\\Boekhouding\\2026\\Archief"],
    ["Back-upmap", "D:\\Back-up\\Boekhouding\\2026"],
  ];
  const l = xid("l");
  const alles = rijen.map((r) => r[1]).join("\n");
  const html = rijen
    .map(([naam, pad]) => {
      const rl = xid("l");
      const rc = xid("c");
      return `<div class="${X}regel" data-ct data-stand="rust"><span class="${N}label" id="${rl}">${naam}</span><code id="${rc}">${wbr(pad)}</code>${kn({ doel: rc, label: `Kopieer ${naam.toLowerCase()}`, icoon: true })}</div>`;
    })
    .join("");
  return `<div class="${N}blok ${X}alles" data-ct data-stand="rust">${kop(l, "Mappen van deze administratie", kn({ waarde: alles, label: "Kopieer alles (alle mappen)", tekst: "Kopieer alles" }))}<div role="group" aria-labelledby="${l}">${html}</div></div>`;
};

const v8 = () => {
  const l = xid("l");
  const c = xid("c");
  const code = logRegels.map((r) => `<span style="display:block">${r}</span>`).join("");
  const waarde = logRegels.join("\n");
  return `<div class="${N}blok" data-ct data-open="nee" data-stand="rust">${kop(l, "Logboek van de bankmap", kn({ waarde, label: "Kopieer alles (het hele logboek)", tekst: "Kopieer alles" }))}<div class="${X}vouw" data-ct-venster><pre class="${N}pre" id="${c}" tabindex="0" role="region" aria-labelledby="${l}"><code style="display:block;min-width:max-content">${code}</code></pre></div><div class="${X}meer"><button type="button" class="btn btn-secondary ${N}k" data-ct-uitklap aria-expanded="false" aria-controls="${c}" data-open-tekst="Minder tonen" data-dicht-tekst="Toon alle ${logRegels.length} regels"><span data-ct-uitklap-tekst>Toon alle ${logRegels.length} regels</span><svg class="${X}chevron" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg></button></div></div>`;
};

export const sectie = {
  titel: "Codetekst en codeblok",
  doel:
    "Een waarde in monospace die letterlijk bewaard moet blijven: inline in een zin (een kenmerk, een mapnaam) of als blok (een pad, een afdruk, een logregel), met voor een blok een kopieerknop. Nog geen component in packages/ui; nu bouwen 13 bestanden een losse `<code>` met eigen klassen (eigen telling met grep, zonder testbestanden), onder meer apps/web/src/paginas/BetaallinkKaart.tsx, apps/web/src/paginas/BankmapKaart.tsx en apps/web/src/gemeenschap/e2ee/Vingerafdruk.tsx. Het kopiëren is per plek los gebouwd; de kopieerknop zelf bestaat wel (`Knop` met `kopieerWaarde`) en is een ander onderdeel. Onderscheid van een toetsaanduiding (`kbd`, een sneltoets).",
  props: [
    ["children", "ReactNode", "De letterlijke tekst. Een blok bewaart regeleinden en inspringing; inline mag afbreken."],
    ["blok", "boolean (false)", "Toont een afgebakend codeblok met kop in plaats van een stukje code in de zin."],
    ["kopieerbaar", "boolean (false)", "Zet een kopieerknop in de kop van het blok; gebruikt `Knop` met `kopieerWaarde` (de tekst uit `children`, of `kopieerWaarde`)."],
    ["kopieerWaarde", "string", "Afwijkende waarde voor het klembord, bijvoorbeeld zonder de regelnummers of de verborgen tekens."],
    ["label", "string", "Kopregel van het blok en toegankelijke naam van het scrollgebied en van de kopieerknop (`Kopieer ...`)."],
    ["afbreken", "boolean (false)", "Breekt een lange waarde af binnen het blok in plaats van horizontaal te scrollen (afdrukken, links)."],
  ],
  staten: [
    staat(
      "Inline in een zin",
      `<p class="${N}zin">Zet het betalingskenmerk <code class="${N}ic">${KENMERK}</code> in de omschrijving van de overboeking. De afschriften worden gelezen uit de map <code class="${N}ic">${wbr(PAD)}</code>.</p>`,
      "Inline code breekt af waar nodig (`overflow-wrap: anywhere`). Een sneltoets zoals Ctrl + K is geen code maar een toets (`kbd`)."
    ),
    staat(
      "Blok",
      blok({
        label: "Voorbeeld van een bankbestand",
        knop: false,
        code: "Afschrift: camt053-2026-10.xml\nRekening: NL02 TEST 0123 4567 89\nPeriode: 01-10-2026 tot en met 31-10-2026",
      }),
      "Het blok bewaart regeleinden. Het scrollgebied is met het toetsenbord bereikbaar (`tabindex`, `role=region`, naam via de kop)."
    ),
    staat(
      "Blok met kopieerknop",
      blok({ label: "Betalingskenmerk", code: KENMERK, waarde: KENMERK }),
      "De knop kopieert exact de waarde in het blok en meldt de uitkomst in de knop zelf en in een onzichtbare statusregio."
    ),
    staat(
      "Lange waarde die afbreekt",
      `<div class="${N}stapel"><p class="${N}zin">Open <code class="${N}ic">${wbr(LANGEURL)}</code> om te betalen.</p>${blok({ label: "Afdruk van de versleuteling (voorbeeld)", code: AFDRUK, scroll: false })}</div>`,
      "Inline en in een blok met `afbreken` loopt een lange waarde door op de volgende regel; alles is met een tik te selecteren."
    ),
    staat(
      "Gekopieerd",
      blok({ label: "Betalingskenmerk", code: KENMERK, stand: "gelukt" }),
      "Na een gelukte kopie kleurt de rand groen en toont de knop *Gekopieerd* met een vinkje; na twee seconden valt de knop terug op rust."
    ),
    staat(
      "Smal scherm: scrollen in het blok",
      `<div class="${N}smal">${blok({ label: "Pad van het bestand", code: LANGPAD })}<p class="${N}hint" style="margin-top:8px">Het blok scrolt horizontaal; de pagina niet.</p></div>`,
      "Op 320 px past het pad niet. Het blok scrolt dan binnen zichzelf en de kopieerknop blijft zichtbaar in de kop."
    ),
    staat(
      "Kopiëren mislukt",
      blok({ label: "Betalingskenmerk", code: `<span style="user-select:all">${KENMERK}</span>`, stand: "fout", forceer: "fout" }),
      "Weigert het klembord de kopie, dan meldt de knop dat zichtbaar; de tekst blijft te selecteren. De kopie wordt nooit stil overgeslagen."
    ),
  ],
  verbeterpunten: [
    "Eén component in plaats van 13 losse `<code>`-elementen met eigen klassen: dezelfde rand, achtergrond, lettergrootte en afbreekregel overal in het product.",
    "Een blok dat scrolt binnen zichzelf, met toetsenbordbediening en naam, zodat een lang pad of afdruk nooit de pagina breder maakt.",
    "Kopiëren één keer goed: hergebruik van `Knop` met `kopieerWaarde` (klembordhulp met terugval en meldingen) in plaats van een eigen kopieerhandeling per plek.",
  ],
};

export const varianten = [
  variant("Regelnummers en markeerlaag", v1(), "De regelnummers staan buiten de selectie; de regel met het probleem draagt een balk en is vet, dus niet alleen kleur. Bij kopiëren licht elke regel kort na elkaar op."),
  variant("Verborgen waarde met tonen", v2(), "Een gevoelige waarde staat standaard als stippen. *Toon waarde* (een schakelknop met vaste naam) maakt hem leesbaar; kopiëren werkt ook als de waarde verborgen is. De verborgen tekst staat niet in de toegankelijkheidsboom."),
  variant("Afdruk in groepen", v3(), "De afdruk staat in vaste groepen van vier tekens met een zacht wisselende ondergrond, zodat voorlezen en vergelijken makkelijk gaat. Bij kopiëren lichten de groepen na elkaar op."),
  variant("Twee waarden vergelijken", v4(), "Twee kenmerken onder elkaar met de afwijkende tekens gemarkeerd (onderstreept en vet, dus niet alleen kleur). *Verschillen markeren* zet de markering aan of uit; de tekst eronder noemt het aantal."),
  variant("Pad in kopieerbare onderdelen", v5(), "Elk onderdeel van een pad is een knop die het pad tot en met dat onderdeel kopieert; het gekozen pad staat eronder en de uitkomst wordt voorgelezen."),
  variant("Tikbare inline code", v6(), "Waarden in een zin zijn zelf de kopieerknop (44 px hoog). Na een kopie krijgt de waarde een groene stand met een kort ringetje."),
  variant("Kopiëren per regel en alles", v7(), "Elke map heeft een eigen kopieerknop; *Kopieer alles* neemt alle regels mee. De gekopieerde regels krijgen een zachte groene vulling."),
  variant("Samenvouwbaar bij een lang blok", v8(), "Een lang logboek toont eerst vijf regels met een uitlopende rand en *Toon alle regels*. Kopiëren neemt altijd het hele logboek mee, ook ingeklapt."),
];
