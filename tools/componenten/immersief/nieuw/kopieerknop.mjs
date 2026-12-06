// Sectie Kopieerknop (bestaand component: `Knop` met de prop `kopieerWaarde`, packages/ui/src/componenten/Knop.tsx).
// Ontwerpverkenning (CLAUDE.md §2.1): de toestanden tonen het echte gedrag van de code (klembord.ts: eerst
// navigator.clipboard, dan een tijdelijk tekstvak; uitkomst in de knop en in een sr-only aria-live-regio; na
// 2 seconden terug naar rust). De varianten zijn een laag erop. Alle voorbeeldwaarden zijn verzonnen.
// Het script schrijft echt naar het klembord; de mislukte toestand wordt in de catalogus geforceerd (data-forceer).
import { variant, staat } from "../runtime.mjs";

const N = "nw-kopieerknop-";
const X = "im-x-kopieerknop-";

const IBAN = "NL02 TEST 0123 4567 89";
const KENMERK = "2026 0142 7781 0035";

const ICOON = `<span class="${N}i" aria-hidden="true"><svg class="${N}c" viewBox="0 0 24 24" focusable="false"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/></svg><svg class="${N}o" viewBox="0 0 24 24" focusable="false"><path pathLength="1" d="M20 6 9 17l-5-5"/></svg><svg class="${N}f" viewBox="0 0 24 24" focusable="false"><path d="M18 6 6 18M6 6l12 12"/></svg></span>`;

/**
 * Eén kopieerknop zoals `Knop` die rendert: tekst, pictogram erachter, onzichtbare statusregio in de knop zelf.
 * `rol: true` zet drie gestapelde labels (voor de variant Tekstrol) in plaats van één.
 */
const kn = (o = {}) => {
  const {
    tekst = "Kopieer",
    waarde = IBAN,
    stand = "rust",
    klasse = "btn btn-secondary",
    label = "",
    uit = false,
    ok = "Gekopieerd",
    fout = "Kopiëren mislukt",
    forceer = "",
    rol = false,
    extra = "",
    voor = "",
    tekstKlasse = "",
  } = o;
  const zichtbaar = stand === "gelukt" ? ok : stand === "fout" ? fout : tekst;
  const melding = stand === "gelukt" ? ok : stand === "fout" ? fout : "";
  const naam = label ? (stand === "gelukt" ? `${label}: ${ok}` : stand === "fout" ? `${label}: ${fout}` : label) : "";
  const binnen = rol
    ? `<span class="${X}rol" aria-hidden="true"><span class="${X}r ${X}r-rust">${tekst}</span><span class="${X}r ${X}r-ok">${ok}</span><span class="${X}r ${X}r-fout">${fout}</span></span>`
    : `<span class="${N}t${tekstKlasse ? " " + tekstKlasse : ""}">${zichtbaar}</span>`;
  return `<button type="button" class="${klasse} ${N}k" data-nw-kopieer data-waarde="${waarde}" data-stand="${stand}" data-begin="${stand}" data-tekst="${tekst}" data-gekopieerd="${ok}" data-fout="${fout}"${label ? ` data-label="${label}" aria-label="${naam}"` : ""}${forceer ? ` data-forceer="${forceer}"` : ""}${rol ? " data-rol" : ""}${uit ? " disabled" : ""}${extra}>${voor}${binnen}${ICOON}<span class="${N}sr" aria-live="polite">${melding}</span></button>`;
};

/** Een waardevak met label erboven (de waarde zelf blijft selecteerbaar, ook als kopiëren mislukt). */
const vak = (naam, waarde, klasse = "") => `<div class="${N}vak ${klasse}"><span class="${N}vaklabel">${naam}</span><span class="${N}waarde">${waarde}</span></div>`;

const rij = (naam, waarde, knop) => `<div class="${N}cq"><div class="${N}rij">${vak(naam, waarde)}${knop}</div></div>`;

export const css = `
.${N}k { position: relative; max-width: 100%; white-space: nowrap; transition: background-color .2s, border-color .2s, color .2s, transform .2s cubic-bezier(.2,.8,.2,1); }
.${N}k:active:not(:disabled) { transform: scale(.98); }
.${N}i { display: inline-grid; flex: none; width: 16px; height: 16px; }
.${N}i svg { grid-area: 1 / 1; width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; opacity: 0; transition: opacity .18s, transform .3s cubic-bezier(.2,.8,.2,1); }
.${N}k:is([data-stand="rust"], [data-stand="bezig"]) .${N}c, .${N}k[data-stand="gelukt"] .${N}o, .${N}k[data-stand="fout"] .${N}f { opacity: 1; }
.${N}sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
.${N}k[data-stand="bezig"] { cursor: progress; }
.${N}k.${N}breed { width: 100%; }

.${N}vak { min-width: 0; flex: 1 1 220px; display: grid; gap: 2px; padding: 8px 12px; border: 1px solid var(--outline-variant); border-radius: 6px; background: var(--surface-low); }
.${N}vaklabel { font-size: .72rem; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; color: var(--on-surface-variant); }
.${N}waarde { min-width: 0; font-family: var(--mono); font-size: .92rem; overflow-wrap: anywhere; color: var(--on-surface); }
.${N}cq { container-type: inline-size; width: 100%; min-width: 0; }
.${N}rij { display: flex; flex-wrap: wrap; align-items: stretch; gap: 10px; min-width: 0; }
.${N}rij > .${N}k { flex: 0 0 auto; align-self: center; }
@container (max-width: 420px) {
  .${N}rij { flex-direction: column; align-items: stretch; }
  .${N}rij > .${N}k { width: 100%; }
  .${N}rij > .${N}vak { flex: 0 0 auto; }
}
.${N}stapel { display: grid; gap: 14px; min-width: 0; }
.${N}smal { max-width: 300px; padding: 10px; border: 1px dashed var(--outline-variant); border-radius: 8px; }
.${N}kopje { margin: 0 0 6px; font-size: .74rem; color: var(--on-surface-variant); }
.${N}groep { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; min-width: 0; }
.states > .state:has(.${N}stapel) { grid-column: 1 / -1; }

/* ===== Variant 1: Vulbalk met terugtelling ===== */
.${X}vul { overflow: hidden; isolation: isolate; }
.${X}vul::before { content: ""; position: absolute; inset: 0; z-index: -1; background: var(--succes-vlak); transform: scaleX(0); transform-origin: left; transition: transform .45s cubic-bezier(.2,.8,.2,1); }
.${X}vul[data-stand="gelukt"]::before { transform: scaleX(1); }
.${X}vul[data-stand="fout"]::before { background: var(--kritiek-vlak); transform: scaleX(1); }
.${X}vul::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 3px; background: currentColor; opacity: 0; transform-origin: left; }
.${X}vul[data-stand="gelukt"]::after, .${X}vul[data-stand="fout"]::after { opacity: .55; animation: ${X}tel 2s linear forwards; }
@keyframes ${X}tel { from { transform: scaleX(1); } to { transform: scaleX(0); } }

/* ===== Variant 2: Vinkje tekenen ===== */
.${X}vink .${N}o path { stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset .45s .1s cubic-bezier(.2,.8,.2,1); }
.${X}vink[data-stand="gelukt"] .${N}o path { stroke-dashoffset: 0; }
.${X}vink .${N}c { transform: scale(1) rotate(0); }
.${X}vink:not([data-stand="rust"]):not([data-stand="bezig"]) .${N}c { transform: scale(.4) rotate(-25deg); }
.${X}vink .${N}i { width: 20px; height: 20px; border-radius: 50%; box-shadow: 0 0 0 0 transparent; transition: box-shadow .5s, background-color .3s; }
.${X}vink .${N}i svg { width: 16px; height: 16px; margin: 2px; }
.${X}vink[data-stand="gelukt"] .${N}i { background: #d1fae5; box-shadow: 0 0 0 4px #ecfdf5; }
.${X}vink[data-stand="fout"] .${N}i { background: #fee2e2; box-shadow: 0 0 0 4px #fef2f2; }

/* ===== Variant 3: Tekstrol met vaste breedte ===== */
.${X}rol { display: inline-grid; overflow: hidden; padding-block: 2px; }
.${X}r { grid-area: 1 / 1; text-align: center; transition: transform .38s cubic-bezier(.2,.8,.2,1), opacity .28s; }
.${X}r-ok, .${X}r-fout { transform: translateY(70%); opacity: 0; }
.${X}k[data-stand="gelukt"] .${X}r-rust, .${X}k[data-stand="fout"] .${X}r-rust { transform: translateY(-70%); opacity: 0; }
.${X}k[data-stand="gelukt"] .${X}r-ok, .${X}k[data-stand="fout"] .${X}r-fout { transform: none; opacity: 1; }

/* ===== Variant 4: Markering van de gekopieerde waarde ===== */
.${X}mark { display: grid; gap: 10px; min-width: 0; width: 100%; }
.${X}mark .${N}waarde { display: inline; padding: 2px 3px; border-radius: 3px; background: linear-gradient(var(--info-vlak), var(--info-vlak)) no-repeat left / 0% 100%; transition: background-size .5s cubic-bezier(.2,.8,.2,1), color .3s; box-decoration-break: clone; -webkit-box-decoration-break: clone; }
.${X}mark:has([data-stand="gelukt"]) .${N}waarde { background-size: 100% 100%; background-image: linear-gradient(#bfdbfe, #bfdbfe); }
.${X}mark:has([data-stand="fout"]) .${N}waarde { text-decoration: underline wavy var(--kritiek-tekst); text-underline-offset: 4px; }
.${X}hulp { margin: 0; min-height: 2.6em; font-size: .8rem; color: var(--on-surface-variant); opacity: 0; transform: translateY(-4px); transition: opacity .3s, transform .3s; }
.${X}mark:has([data-stand="fout"]) .${X}hulp-fout { opacity: 1; transform: none; }
.${X}mark:has([data-stand="gelukt"]) .${X}hulp-ok { opacity: 1; transform: none; }
.${X}hulp-ok { color: var(--succes-tekst); }
.${X}hulp + .${X}hulp { margin-top: calc(-2.6em - 10px); }

/* ===== Variant 5: Bevestigingsbolletje boven de knop ===== */
.${X}bol { position: relative; display: inline-flex; padding-top: 44px; max-width: 100%; }
.${X}bolletje { position: absolute; left: 50%; top: 0; z-index: 1; max-width: 100%; padding: 6px 12px; border: 1px solid var(--succes-rand); border-radius: 999px; background: #fff; color: var(--succes-tekst); font-size: .82rem; font-weight: 600; white-space: nowrap; pointer-events: none; opacity: 0; transform: translate(-50%, 8px) scale(.94); transition: opacity .25s, transform .35s cubic-bezier(.2,.8,.2,1); }
.${X}bolletje::after { content: ""; position: absolute; left: 50%; bottom: -5px; width: 8px; height: 8px; background: #fff; border-right: 1px solid var(--succes-rand); border-bottom: 1px solid var(--succes-rand); transform: translateX(-50%) rotate(45deg); }
.${X}bolletje-fout { border-color: var(--kritiek-rand); color: var(--kritiek-tekst); }
.${X}bolletje-fout::after { border-color: var(--kritiek-rand); }
.${X}bol:has([data-stand="gelukt"]) .${X}bolletje-ok, .${X}bol:has([data-stand="fout"]) .${X}bolletje-fout { opacity: 1; transform: translate(-50%, 0) scale(1); }

/* ===== Variant 6: De waarde zelf is de knop ===== */
.${X}pil { display: flex; align-items: center; justify-content: space-between; gap: 12px; width: 100%; min-height: 56px; padding: 6px 8px 6px 14px; white-space: normal; text-align: left; border-radius: 10px; }
.${X}pil .${N}waarde { flex: 1 1 auto; font-weight: 500; }
.${X}pil-actie { flex: none; display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 12px; border-radius: 8px; background: var(--surface-low); font-size: .86rem; font-weight: 700; color: var(--primary); transition: background-color .25s, color .25s, transform .35s cubic-bezier(.2,.8,.2,1); }
.${X}pil[data-stand="gelukt"] .${X}pil-actie { background: #d1fae5; color: var(--succes-tekst); animation: ${X}pop .45s cubic-bezier(.2,.8,.2,1); }
.${X}pil[data-stand="fout"] .${X}pil-actie { background: #fee2e2; color: var(--kritiek-tekst); }
@keyframes ${X}pop { 0% { transform: scale(.9); } 55% { transform: scale(1.06); } 100% { transform: scale(1); } }

/* ===== Variant 7: Rij met bevestiging in de rij zelf ===== */
.${X}lijst { list-style: none; margin: 0; padding: 0; width: 100%; border: 1px solid var(--outline-variant); border-radius: 10px; overflow: hidden; }
.${X}rij { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 4px 10px; padding: 8px 8px 8px 14px; background: #fff; transition: background-color .3s; }
.${X}rij + .${X}rij { border-top: 1px solid var(--outline-variant); }
.${X}rij::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 3px; background: var(--succes-tekst); transform: scaleY(0); transition: transform .35s cubic-bezier(.2,.8,.2,1); }
.${X}rij:has([data-stand="gelukt"]) { background: var(--succes-vlak); }
.${X}rij:has([data-stand="gelukt"])::before { transform: scaleY(1); }
.${X}rij:has([data-stand="fout"]) { background: var(--kritiek-vlak); }
.${X}rij-tekst { min-width: 0; display: grid; gap: 1px; }
.${X}rij-naam { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; font-size: .74rem; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; color: var(--on-surface-variant); }
.${X}rij-bev { position: absolute; top: 8px; right: 70px; padding: 1px 8px; border-radius: 999px; border: 1px solid var(--succes-rand); background: #fff; color: var(--succes-tekst); font-size: .72rem; letter-spacing: 0; text-transform: none; opacity: 0; transform: translateX(6px); transition: opacity .25s, transform .35s cubic-bezier(.2,.8,.2,1); }
.${X}rij:has([data-stand="gelukt"]) .${X}rij-bev { opacity: 1; transform: none; }
.${X}rij .${N}waarde { font-size: .88rem; }
.${X}rij .${N}k { width: 44px; min-width: 44px; padding: 0; }
.${X}rij .${N}t { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }

/* ===== Variant 8: Telefoon met brede knop en vervolgstap ===== */
.${X}tel { width: 100%; max-width: 300px; margin-inline: auto; border: 1px solid var(--outline); border-radius: 22px; padding: 8px; background: var(--surface-low); }
.${X}tel-in { display: grid; gap: 10px; padding: 14px; border-radius: 16px; background: #fff; border: 1px solid var(--outline-variant); }
.${X}tel-kop { margin: 0; font-size: .95rem; font-weight: 700; }
.${X}tel-sub { margin: 0; font-size: .8rem; color: var(--on-surface-variant); }
.${X}tel .${N}waarde { padding: 8px 10px; border-radius: 6px; background: var(--surface-low); font-size: .8rem; }
.${X}stap { position: relative; min-height: 4.6em; }
.${X}stap p { position: absolute; inset: 0; margin: 0; padding: 8px 10px; border-radius: 6px; font-size: .8rem; opacity: 0; transform: translateY(8px); transition: opacity .3s, transform .4s cubic-bezier(.2,.8,.2,1); pointer-events: none; }
.${X}stap-ok { background: var(--succes-vlak); color: var(--succes-tekst); border: 1px solid var(--succes-rand); }
.${X}stap-fout { background: var(--kritiek-vlak); color: var(--kritiek-tekst); border: 1px solid var(--kritiek-rand); }
.${X}tel-in:has([data-stand="gelukt"]) .${X}stap-ok, .${X}tel-in:has([data-stand="fout"]) .${X}stap-fout { opacity: 1; transform: none; }

@media (prefers-reduced-motion: reduce) {
  .${N}k, .${N}i svg { transition: none; }
}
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
  const zet = (knop, stand) => {
    knop.dataset.stand = stand;
    const d = knop.dataset;
    const tekst = stand === "gelukt" ? d.gekopieerd : stand === "fout" ? d.fout : d.tekst;
    const t = knop.querySelector(".${N}t");
    if (t && !("rol" in d)) t.textContent = tekst;
    if (stand === "bezig") knop.setAttribute("aria-busy", "true"); else knop.removeAttribute("aria-busy");
    const sr = knop.querySelector(".${N}sr");
    if (sr) sr.textContent = stand === "gelukt" ? d.gekopieerd : stand === "fout" ? d.fout : "";
    if (d.label) knop.setAttribute("aria-label", stand === "gelukt" ? d.label + ": " + d.gekopieerd : stand === "fout" ? d.label + ": " + d.fout : d.label);
  };
  const kopieer = async (knop) => {
    if (knop.disabled || knop.dataset.stand === "bezig") return;
    zet(knop, "bezig");
    const gelukt = knop.dataset.forceer === "fout" ? false : await klembord(knop.dataset.waarde || "");
    zet(knop, gelukt ? "gelukt" : "fout");
    clearTimeout(knop._terug);
    knop._terug = setTimeout(() => zet(knop, knop.dataset.begin || "rust"), TERUG);
  };
  document.addEventListener("click", (e) => {
    const knop = e.target.closest && e.target.closest("[data-nw-kopieer]");
    if (knop) kopieer(knop);
  });
  document.addEventListener("im-herspeel", (e) => {
    const knop = e.target.querySelector && e.target.querySelector("[data-nw-kopieer]");
    if (!knop) return;
    clearTimeout(knop._terug);
    zet(knop, "rust");
    requestAnimationFrame(() => requestAnimationFrame(() => {
      zet(knop, "gelukt");
      knop._terug = setTimeout(() => zet(knop, knop.dataset.begin || "rust"), TERUG);
    }));
  });
})();`;

export const sectie = {
  titel: "Kopieerknop",
  doel:
    "Een knop die één exacte waarde (een IBAN, betalingskenmerk, link of sleutel) naar het klembord kopieert en de uitkomst in de knop zelf toont. Bestaand component in packages/ui (packages/ui/src/componenten/Knop.tsx, export `Knop`, prop `kopieerWaarde`, met de klembordhulp packages/ui/src/klembord.ts); de catalogus had er nog geen sectie voor. Nu gebruikt 0 bestanden buiten packages/ui de prop `kopieerWaarde`, terwijl 39 bestanden in apps en packages het klembord zelf aanroepen (grep op `clipboard.writeText`, `navigator.clipboard`, `kopieerNaarKlembord` en `execCommand('copy')`, zonder node_modules, Knop.tsx en packages/ui/src/klembord.ts): 37 aanroepers, het mobiele hulpbestand apps/mobiel/src/klembord.ts (met eigen gebruikers Codes.tsx en Snelcode.tsx) en 1 testbestand (apps/web/src/paginas/beveiliging.test.tsx). Voorbeelden: apps/web/src/paginas/BetaallinkKaart.tsx, apps/web/src/paginas/dossier/LinkKopieren.tsx, apps/mobiel/src/Scannen.tsx. Alleen Bedrag.tsx (gedeelde hulp `kopieerNaarKlembord`) en apps/mobiel/src/Onderdelen.tsx (eigen `execCommand`-terugval) hebben een tekstvak-terugval; de overige aanroepers hebben er geen en een eigen terugzetgedrag (eigen telling met grep).",
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/Knop.tsx",
  exports: ["Knop"],
  props: [
    ["kopieerWaarde", "string", "Maakt van de knop een kopieerknop. Kopieert precies deze waarde (niet de weergave). Zonder deze prop is `Knop` een gewone knop; een lege tekenreeks kopieert een lege waarde, dus laat de pagina de knop dan `disabled` zijn."],
    ["children", "ReactNode", "Het label in rust, bijvoorbeeld `Kopieer IBAN`. Tijdens de uitkomst vervangt de knop het door het gekopieerd- of foutlabel."],
    ["kopieerLabel", "string", "Toegankelijke naam (`aria-label`). De knop voegt de uitkomst toe: `Kopieer IBAN: Gekopieerd`. Standaard geldt de zichtbare tekst."],
    ["gekopieerdLabel", "string (Gekopieerd)", "Tekst, vinkje en melding na een gelukte kopie."],
    ["kopieerFoutLabel", "string (Kopiëren mislukt)", "Tekst, kruisje en melding als het klembord geweigerd wordt."],
    ["variant", "\"primair\" | \"secundair\" | \"tekst\" | \"gevaar\" (primair)", "Uiterlijk van de knop; de uitkomst staat in tekst en pictogram; de kleur van de knop verandert niet."],
    ["icoon", "ReactNode", "Pictogram vóór de tekst; decoratief. Het kopieerpictogram staat altijd achter de tekst."],
    ["breed", "boolean", "Volle breedte, bijvoorbeeld onder een lange waarde op een telefoon."],
    ["bezig", "boolean", "Laadtoestand van `Knop` zelf (spinner, `aria-busy`, `disabled`). Tijdens het kopiëren zet de knop ook zelf `aria-busy`."],
    ["disabled", "boolean", "Geen klik, geen kopie; de pagina zet dit zolang er geen waarde is."],
    ["onClick", "(event) => void", "Wordt vóór het kopiëren aangeroepen; `event.preventDefault()` voorkomt het kopiëren."],
  ],
  staten: [
    staat(
      "Klaar om te kopiëren",
      `<div class="${N}groep">${kn({ tekst: "Kopieer IBAN", label: "Kopieer IBAN" })}</div>`,
      "`kopieerWaarde=\"NL02 TEST 0123 4567 89\"` en `kopieerLabel=\"Kopieer IBAN\"`. Klik: de knop kopieert echt naar het klembord (eerst `navigator.clipboard`, anders een tijdelijk tekstvak), toont de uitkomst en zet zichzelf na 2 seconden terug. De statusregio in de knop (`aria-live=\"polite\"`) meldt de uitkomst aan een schermlezer.",
    ),
    staat(
      "Gekopieerd",
      `<div class="${N}groep">${kn({ tekst: "Kopieer IBAN", label: "Kopieer IBAN", stand: "gelukt" })}</div>`,
      "Alleen tekst en pictogram wisselen (`Gekopieerd` en een vinkje); de knop behoudt zijn kleur, zoals `Knop` doet. De toegankelijke naam wordt `Kopieer IBAN: Gekopieerd`. Na 2 seconden gaat een echte knop terug naar rust; dit voorbeeld blijft vast staan en keert na een klik terug naar deze stand.",
    ),
    staat(
      "Kopiëren mislukt",
      `<div class="${N}groep">${kn({ tekst: "Kopieer IBAN", label: "Kopieer IBAN", stand: "fout", forceer: "fout" })}</div>`,
      "Weigert zowel `navigator.clipboard` als de terugval met het tekstvak, dan staat er `Kopiëren mislukt` met een kruisje. De uitkomst is eerlijk: `true` alleen als het kopiëren echt gelukt is. In de catalogus forceert dit voorbeeld de mislukking; de waarde moet voor de gebruiker ook zelf te selecteren blijven (zie de toestand *Naast een IBAN of kenmerk*).",
    ),
    staat(
      "Uitgeschakeld (geen waarde)",
      `<div class="${N}groep">${kn({ tekst: "Kopieer kenmerk", label: "Kopieer kenmerk", uit: true, waarde: "" })}</div><p class="note">Het kenmerk wordt pas gemaakt na het opslaan van de factuur.</p>`,
      "Er is nog niets om te kopiëren: de pagina zet `disabled`. De knop kopieert dan niets en toont geen uitkomst. Een knop zonder `kopieerWaarde` is een gewone knop.",
    ),
    staat(
      "Naast een IBAN of kenmerk",
      `<div class="${N}stapel"><div><p class="${N}kopje">Breed scherm: knop rechts naast de waarde</p>${rij("IBAN", IBAN, kn({ tekst: "Kopieer IBAN", label: "Kopieer IBAN" }))}</div><div class="${N}smal"><p class="${N}kopje">Smal (320 px): knop onder de waarde, volle breedte</p>${rij("Betalingskenmerk", KENMERK, kn({ tekst: "Kopieer kenmerk", label: "Kopieer kenmerk (betalingskenmerk)", waarde: KENMERK }))}</div></div>`,
      "De rij-layout met waardevak is voorbeeldopmaak van de pagina, niet van `Knop`; `Knop` levert alleen de knop. Een lange waarde breekt af binnen het vak (`overflow-wrap: anywhere`) en blijft selecteerbaar. De knop houdt 44 px hoogte; vanaf ongeveer 420 px beschikbare breedte staat hij rechts naast de waarde, daaronder op een eigen regel over de volle breedte (met een containerquery, niet met het venster).",
    ),
    staat(
      "Varianten en breed",
      `<div class="${N}stapel"><div class="${N}groep">${kn({ tekst: "Kopieer link", label: "Kopieer link", klasse: "btn btn-primary", waarde: "https://betaal.example/b/Xk3pQ9" })}${kn({ tekst: "Kopieer link", label: "Kopieer link (secundair)", waarde: "https://betaal.example/b/Xk3pQ9" })}${kn({ tekst: "Kopieer", label: "Kopieer link (tekst)", klasse: "btn btn-text", waarde: "https://betaal.example/b/Xk3pQ9" })}</div><div class="${N}smal">${kn({ tekst: "Kopieer betaallink", label: "Kopieer betaallink", klasse: `btn btn-primary ${N}breed`, waarde: "https://betaal.example/b/Xk3pQ9" })}</div></div>`,
      "`variant` primair, secundair en tekst; `breed` voor een telefoon. De uitkomst staat bij elke variant in tekst en pictogram.",
    ),
  ],
  verbeterpunten: [
    "Voorstel: de losse klembordaanroepen (37 productiebestanden) vervangen door `Knop` met `kopieerWaarde`; alleen `Bedrag.tsx` (gedeelde hulp) en `Onderdelen.tsx` (eigen terugval) hebben de tekstvak-terugval voor webviews, en een eigen melding per scherm valt weg.",
    "Voorstel: één vaste terugzettijd (nu 2 seconden) en één toegankelijke melding, zodat een schermlezer overal dezelfde uitkomst hoort; losse versies melden soms niets of tonen een melding van 4 seconden.",
    "Voorstel: een `kopieerWaarde` die leeg is behandelt `Knop` zelf als uitgeschakeld, zodat een pagina geen lege waarde kan kopiëren.",
  ],
};

const w = "betaal.example/Xk3pQ9";

export const varianten = [
  variant(
    "Vulbalk met terugtelling",
    `<div class="${N}groep">${kn({ tekst: "Kopieer IBAN", label: "Kopieer IBAN", klasse: `btn btn-secondary ${X}vul` })}</div>`,
    "Bij een gelukte kopie schuift een zachte groene vulling van links door de knop en loopt een dunne lijn in 2 seconden terug naar nul: je ziet vanzelf wanneer de knop weer klaar is. Alleen `transform` en `opacity`. Klik of gebruik ↻.",
  ),
  variant(
    "Vinkje tekenen",
    `<div class="${N}groep">${kn({ tekst: "Kopieer IBAN", label: "Kopieer IBAN", klasse: `btn btn-secondary ${X}vink` })}</div>`,
    "Het kopieerpictogram krimpt weg en het vinkje wordt in een ronde markering getekend (`stroke-dashoffset`). Een mislukking toont een kruisje in een rode ring. Rustig en eenmalig per klik.",
  ),
  variant(
    "Tekstrol met vaste breedte",
    `<div class="${N}groep">${kn({ tekst: "Kopieer IBAN", label: "Kopieer IBAN", rol: true, klasse: `btn btn-secondary ${X}k` })}</div>`,
    "Het label rolt omhoog uit beeld en `Gekopieerd` rolt erin. Omdat alle labels op één plek gestapeld staan, springt de knop niet van breedte en schuiven buurelementen niet op. De toegankelijke naam komt uit `aria-label`.",
  ),
  variant(
    "Markering van de gekopieerde waarde",
    `<div class="${X}mark">${vak("IBAN", IBAN)}<div class="${N}groep">${kn({ tekst: "Kopieer IBAN", label: "Kopieer IBAN" })}</div><p class="${X}hulp ${X}hulp-ok" aria-hidden="true">De gemarkeerde waarde staat op het klembord.</p><p class="${X}hulp ${X}hulp-fout" aria-hidden="true">Selecteer de waarde zelf en kopieer met Ctrl C.</p></div>`,
    "Na het kopiëren kleurt de waarde zelf als geselecteerde tekst: je ziet precies wat er op het klembord staat. Mislukt het kopiëren, dan krijgt de waarde een golflijn en komt er een aanwijzing om zelf te selecteren.",
  ),
  variant(
    "Bevestigingsbolletje boven de knop",
    `<div class="${X}bol"><span class="${X}bolletje ${X}bolletje-ok" aria-hidden="true">Op het klembord</span><span class="${X}bolletje ${X}bolletje-fout" aria-hidden="true">Niet gelukt</span>${kn({ tekst: "Kopieer link", label: "Kopieer link", waarde: w })}</div>`,
    "Naast de wissel in de knop verschijnt een klein bolletje met pijltje erboven. Het bolletje is een visuele extra (`aria-hidden`); de melding voor een schermlezer komt uit de statusregio in de knop. Het neemt vooraf plaats in, dus er verspringt niets.",
  ),
  variant(
    "De waarde zelf is de knop",
    `<div class="${N}cq" style="width:100%">${kn({ tekst: "Kopieer", klasse: `btn btn-secondary ${X}pil`, voor: `<span class="${N}waarde">${IBAN}</span>`, tekstKlasse: "" }).replace(`<span class="${N}t">Kopieer</span>${ICOON}`, ` <span class="${X}pil-actie"><span class="${N}t">Kopieer</span>${ICOON}</span>`)}</div>`,
    "Het hele vak is één aanraakdoel van minstens 56 px; de actie rechts toont de uitkomst met een kleine veer. Op 320 px breekt de waarde af in het vak en blijft de actie zichtbaar. Handig als de waarde zelf het eerste is wat iemand aantikt.",
  ),
  variant(
    "Rij met bevestiging in de rij",
    `<ul class="${X}lijst" aria-label="Betaalgegevens"><li class="${X}rij"><div class="${X}rij-tekst"><span class="${X}rij-naam">IBAN<span class="${X}rij-bev" aria-hidden="true">Gekopieerd</span></span><span class="${N}waarde">${IBAN}</span></div>${kn({ tekst: "Kopieer", label: "Kopieer IBAN", klasse: "btn btn-text", waarde: IBAN })}</li><li class="${X}rij"><div class="${X}rij-tekst"><span class="${X}rij-naam">Betalingskenmerk<span class="${X}rij-bev" aria-hidden="true">Gekopieerd</span></span><span class="${N}waarde">${KENMERK}</span></div>${kn({ tekst: "Kopieer", label: "Kopieer betalingskenmerk", klasse: "btn btn-text", waarde: KENMERK })}</li></ul>`,
    "Bij meerdere waarden onder elkaar markeert alleen de gekopieerde rij zich: een groene balk, een lichte achtergrond en het woord `Gekopieerd`. De knoppen zijn pictogramknoppen van 44 px met een eigen toegankelijke naam per rij.",
  ),
  variant(
    "Telefoon: brede knop met vervolgstap",
    `<div class="${X}tel"><div class="${X}tel-in"><p class="${X}tel-kop">Betaallink factuur 2026-0142</p><p class="${X}tel-sub">Stuur de link zelf naar de klant.</p><span class="${N}waarde">${w}</span>${kn({ tekst: "Kopieer betaallink", label: "Kopieer betaallink", klasse: `btn btn-primary ${N}breed`, waarde: w })}<div class="${X}stap" aria-hidden="true"><p class="${X}stap-ok">Plak de link in je e-mail of chat. Verzenden doe je zelf.</p><p class="${X}stap-fout">Selecteer de link hierboven en kopieer hem zelf.</p></div></div></div>`,
    "In een telefoonkader: de knop heeft de volle breedte, en na de kopie verschijnt onder de knop de volgende stap. De boekhouding verstuurt niets; verzenden blijft een menselijke handeling. De ruimte voor de stap is vooraf gereserveerd.",
  ),
];
