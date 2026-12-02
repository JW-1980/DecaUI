// Kandidaat-component IBAN-veld en IBAN-weergave: invoerveld met voorcontrole en groepen van vier, plus de weergave
// in groepen met kopieerknop. Ontwerp, geen implementatie in packages/ui (CLAUDE.md §2.1).
// Gelezen: apps/web/src/paginas/IbanVeld.tsx (IbanVeld, ibanFout), packages/ui/src/iban.ts (normaliseerIban,
// formatIban, formatIbanWeergave, controleerIban met de redenen leeg, lengte, land, controle, tekens, controlecijfers),
// BankrekeningenPagina.tsx (toont de fout nu pas na een verzendpoging en daarna bij elke wijziging; fout-bij-verlaten is hier een voorstel en wordt in de demo getoond), de meldingen `iban.*` in apps/web/src/i18n/nl.ts.
// De voorbeeld-IBAN's zijn verzonnen (bankcode TEST, nullen en oplopende cijfers) en bewust geen echte rekeningen; de
// controlecijfers zijn wel zo berekend dat modulo 97 klopt. De voorcontrole bewijst alleen de vorm, nooit dat de rekening
// bestaat of van wie zij is; de kern (`boekhoud-bank`) controleert opnieuw.
import { variant, staat } from "../runtime.mjs";

const N = "nw-ibanveld-";
const X = "im-x-ibanveld-";
let teller = 0;

const norm = (s) => String(s).replace(/\s+/g, "").toUpperCase();
const groepen = (s) => norm(s).match(/.{1,4}/g) ?? [];
const fmt = (s) => groepen(s).join(" ");
const spans = (s, k = N + "g") => groepen(s).map((g) => `<span class="${k}">${g}</span>`).join(" ");

const A = "NL13TEST0123456789"; // geldig
const A_FOUT = "NL13TEST0123456788"; // controlecijfers kloppen niet
const A_ANDERS = "NL62TEST0123456780"; // geldig, maar wijkt af van A
const DE = "DE68012345678901234567";

const HULP = "Bijvoorbeeld NL91 ABNA 0417 1643 00";

const svgOk = `<svg class="${N}pic ${N}pic-ok" viewBox="0 0 20 20" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 10.5l3.5 3.5 7.5-8"/></svg>`;
const svgFout = `<svg class="${N}pic ${N}pic-fout" viewBox="0 0 20 20" aria-hidden="true" focusable="false" fill="currentColor"><path d="M10 1.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17Zm0 3a1 1 0 0 1 1 1v5a1 1 0 1 1-2 0v-5a1 1 0 0 1 1-1Zm0 11a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Z"/></svg>`;
const infoIcoon = `<svg class="${N}ic" viewBox="0 0 20 20" aria-hidden="true" focusable="false" fill="currentColor"><path d="M10 1.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17Zm0 3a1 1 0 0 1 1 1v5a1 1 0 1 1-2 0v-5a1 1 0 0 1 1-1Zm0 11a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Z"/></svg>`;
const okIcoon = `<svg class="${N}ic" viewBox="0 0 20 20" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 10.5l3.5 3.5 7.5-8"/></svg>`;
const kopieIcoon = `<svg class="${N}ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/></svg>`;

// Het invoerveld zoals IbanVeld het rendert (label, vak met veld en statuspictogram, hulp) plus de meldingen die de
// aanroeper nu zelf beheert; voorstel: het veld toont de fout uit ibanFout na het verlaten.
const fld = (o = {}) => {
  const { p = N, waarde = "", geraakt = false, uit = false, label = "IBAN", hulp = HULP, cls = "", data = "", ph = "NL00 BANK 0000 0000 00", onder = "" } = o;
  const id = `${p}${++teller}`;
  return `<div class="${N}root ${cls}" data-iv data-geraakt="${geraakt ? "ja" : "nee"}"${data ? " " + data : ""}>` +
    `<div class="${N}kop"><label for="${id}" class="${N}label">${label}</label><span class="${N}badge" data-iv-badge hidden>Ongeldige invoer</span></div>` +
    `<div class="${N}box"><input id="${id}" name="iban" type="text" inputmode="text" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" data-1p-ignore data-lpignore="true" class="${N}inp" data-iv-inp value="${waarde}" placeholder="${ph}"${uit ? " disabled" : ""} aria-describedby="${id}-hulp">` +
    `<span class="${N}status" aria-hidden="true">${svgOk}${svgFout}</span></div>` +
    `<p id="${id}-hulp" class="${N}hulp" data-iv-hulp>${hulp}</p>` +
    `<p id="${id}-fout" class="${N}fout" data-iv-fout hidden role="alert">${infoIcoon}<span data-iv-fout-t></span></p>` +
    `<p id="${id}-ok" class="${N}goed" data-iv-ok hidden>${okIcoon}<span>De vorm klopt en de controlecijfers kloppen. De bank controleert de rekening niet.</span></p>` +
    onder + `</div>`;
};

// Kopieerknop met statusregio, zoals Knop met `kopieerWaarde` (klembord eerst, dan een tijdelijk tekstvak).
const kop = (klasse = "btn btn-secondary") =>
  `<button type="button" class="${klasse} ${N}kn" data-iv-kopieer>${kopieIcoon}<span data-iv-kl data-rust="Kopieer">Kopieer</span><span class="${N}sr"> IBAN</span></button>`;
const live = `<span class="${N}sr" role="status" aria-live="polite" data-iv-live></span>`;

// De weergave: groepen als eigen spans, zodat een lang IBAN alleen tussen groepen afbreekt.
const weer = (iban, o = {}) => {
  const { naam = "Voorbeeld Kantoorservice B.V.", cls = "" } = o;
  return `<div class="${N}root ${N}weer ${cls}" data-iv-kopie data-iban="${norm(iban)}">` +
    `<dl class="${N}dl"><div><dt>Tenaamstelling</dt><dd>${naam}</dd></div>` +
    `<div><dt>IBAN</dt><dd class="${N}rij"><span class="${N}iban">${spans(iban)}</span>${kop()}</dd></div></dl>${live}</div>`;
};

export const css = `
.${N}root { min-width: 0; max-width: 27rem; width: 100%; text-align: left; }
.${N}root [hidden] { display: none !important; }
.${N}sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
.${N}kop { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 4px 8px; margin-bottom: 4px; }
.${N}label { min-width: 0; font-size: .85rem; font-weight: 600; color: var(--on-surface); overflow-wrap: break-word; }
.${N}badge { white-space: nowrap; border-radius: 999px; padding: 1px 8px; font-size: .72rem; font-weight: 600; color: var(--kritiek-tekst); background: var(--kritiek-vlak); }
.${N}box { position: relative; display: flex; align-items: center; min-width: 0; min-height: 46px; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-low); transition: border-color .2s, background-color .2s; }
.${N}box:focus-within { outline: 2px solid var(--secondary); outline-offset: 1px; background: var(--surface-lowest); }
.${N}inp { flex: 1 1 auto; min-width: 0; min-height: 44px; padding: 0 10px; border: 0; border-radius: 6px; background: transparent; color: var(--on-surface); font-family: var(--mono); font-size: .85rem; letter-spacing: .02em; outline: none; text-transform: uppercase; }
.${N}inp::placeholder { color: var(--on-surface-variant); opacity: 1; text-transform: none; }
.${N}inp:disabled { cursor: not-allowed; color: var(--on-disabled); }
.${N}box:has(.${N}inp:disabled) { background: var(--disabled); border-color: var(--outline-variant); }
.${N}status { flex: none; width: 22px; height: 22px; margin-right: 8px; position: relative; }
.${N}pic { position: absolute; inset: 0; width: 22px; height: 22px; opacity: 0; transform: scale(.7); transition: opacity .25s, transform .25s cubic-bezier(.2, .8, .2, 1); }
.${N}pic-ok { color: var(--succes-tekst); }
.${N}pic-fout { color: var(--kritiek-tekst); }
.${N}root[data-toon="ok"] .${N}pic-ok, .${N}root[data-toon="fout"] .${N}pic-fout { opacity: 1; transform: none; }
.${N}root[data-toon="ok"] .${N}box { border-color: var(--succes-tekst); }
.${N}root[data-toon="fout"] .${N}box { border-color: var(--error); background: var(--kritiek-vlak); box-shadow: inset 0 0 0 1px var(--error); }
.${N}hulp { margin: 4px 0 0; font-size: .78rem; color: var(--on-surface-variant); overflow-wrap: break-word; }
.${N}fout, .${N}goed { display: flex; align-items: flex-start; gap: 6px; margin: 4px 0 0; font-size: .78rem; overflow-wrap: break-word; }
.${N}fout { color: var(--kritiek-tekst); }
.${N}goed { color: var(--succes-tekst); }
.${N}fout span, .${N}goed span { min-width: 0; }
.${N}ic { flex: none; width: 16px; height: 16px; margin-top: 1px; }
.${N}kn .${N}ic { margin-top: 0; }
.${N}weer { max-width: 27rem; }
.${N}dl { margin: 0; display: grid; gap: 10px; }
.${N}dl > div { min-width: 0; }
.${N}dl dt { margin: 0 0 2px; font-size: .78rem; color: var(--on-surface-variant); }
.${N}dl dd { margin: 0; min-width: 0; font-size: .92rem; color: var(--on-surface); overflow-wrap: break-word; }
.${N}rij { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; }
.${N}iban { flex: 1 1 12rem; min-width: 0; font-family: var(--mono); font-size: .95rem; font-weight: 600; letter-spacing: .03em; line-height: 1.6; overflow-wrap: normal; word-break: keep-all; }
.${N}g { display: inline-block; white-space: nowrap; }
.${N}kn { flex: none; min-width: 44px; padding: 0 12px; font-size: .85rem; }
.${N}weer[data-stand="gelukt"] .${N}kn { color: var(--succes-tekst); border-color: var(--succes-tekst); background: var(--succes-vlak); }
.${N}weer[data-stand="fout"] .${N}kn { color: var(--kritiek-tekst); border-color: var(--error); background: var(--kritiek-vlak); }
.${N}smal { width: 100%; max-width: 260px; margin-inline: auto; display: grid; gap: 14px; padding: 10px; border: 1px dashed var(--outline-variant); border-radius: 10px; }
.${N}smal .${N}root { max-width: none; }
.${N}smal .${N}inp { font-size: .875rem; letter-spacing: 0; padding: 0 8px; }
@media (max-width: 480px) {
  .${N}inp { font-size: .875rem; letter-spacing: 0; padding: 0 8px; }
  .${N}iban { font-size: .875rem; }
}

/* ===== Varianten ===== */
.${X}root { width: 100%; min-width: 0; display: flex; justify-content: center; }
.${X}root > * { width: 100%; }
.${X}sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
.${X}zet { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
.${X}knop { display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-height: 44px; min-width: 44px; max-width: 100%; padding: 6px 14px; border: 1px solid var(--outline-variant); border-radius: 999px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-size: .8rem; font-weight: 600; text-align: left; cursor: pointer; transition: background-color .2s, transform .2s; }
.${X}knop:hover { background: var(--surface-container); }
.${X}knop:active { transform: scale(.97); }
.${X}knop:focus-visible { outline: 2px solid var(--secondary); outline-offset: 1px; }
.${X}knop code { font-family: var(--mono); overflow-wrap: anywhere; }

/* Knoppen onder het veld staan vóór de foutmelding en de bevestiging, zodat een melding bij het verlaten van het veld ze niet onder de vinger vandaan duwt (de afweging die BankrekeningenPagina maakt); de hulptekst blijft direct onder het veld. */
.${X}flex { display: flex; flex-direction: column; }
.${X}flex .${N}fout, .${X}flex .${N}goed { order: 9; }

/* 1. Groepschips */
.${X}chips { display: flex; flex-wrap: wrap; gap: 6px; margin: 10px 0 0; min-height: 30px; align-items: center; }
.${X}chips:empty::before { content: attr(data-leeg); font-size: .78rem; color: var(--on-surface-variant); }
.${X}chip { display: inline-flex; align-items: center; min-width: 3.6rem; justify-content: center; padding: 3px 10px; border: 1px solid #c9d6fb; border-radius: 8px; background: #eef2ff; color: var(--primary); font-family: var(--mono); font-size: .9rem; font-weight: 600; letter-spacing: .04em; animation: im-x-ibanveld-in .4s cubic-bezier(.2, .8, .2, 1) both; }
.${X}chip.${X}deel { border-style: dashed; background: var(--surface-lowest); color: var(--on-surface-variant); }
@keyframes im-x-ibanveld-in { from { opacity: 0; transform: translateY(6px) scale(.94); } to { opacity: 1; transform: none; } }
.${X}tel { margin: 8px 0 0; font-size: .78rem; font-variant-numeric: tabular-nums; color: var(--on-surface-variant); }

/* 2. Landherkenning */
.${X}land { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 10px; margin: 10px 0 0; padding: 8px 10px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-low); font-size: .85rem; color: var(--on-surface); }
.${X}land-code { display: inline-grid; place-items: center; min-width: 2.6rem; padding: 2px 8px; border-radius: 6px; background: #eef2ff; color: var(--primary); font-family: var(--mono); font-weight: 700; letter-spacing: .06em; }
.${X}land[data-bekend="nee"] .${X}land-code, .${X}land[data-bekend="leeg"] .${X}land-code { background: var(--surface-container); color: var(--on-surface-variant); }
.${X}land-naam { min-width: 0; overflow-wrap: break-word; }
.${X}pop { animation: im-x-ibanveld-pop .45s cubic-bezier(.2, .8, .2, 1); }
@keyframes im-x-ibanveld-pop { from { opacity: .35; transform: scale(.93); } to { opacity: 1; transform: none; } }

/* 3. Voorcontrole in vijf stappen */
.${X}stappen { display: grid; gap: 4px; margin: 12px 0 0; padding: 0; list-style: none; }
.${X}st { display: grid; grid-template-columns: 24px minmax(0, 1fr); align-items: center; gap: 10px; min-height: 30px; font-size: .82rem; color: var(--on-surface-variant); transition: color .25s; }
.${X}punt { display: grid; place-items: center; width: 22px; height: 22px; border: 2px solid var(--outline-variant); border-radius: 50%; background: var(--surface-lowest); font-size: .75rem; font-weight: 700; line-height: 1; transition: border-color .25s, background-color .25s, color .25s, transform .3s cubic-bezier(.2, .8, .2, 1); }
.${X}st[data-s="wacht"] .${X}punt::before { content: "\\00b7"; }
.${X}st[data-s="ok"] { color: var(--on-surface); }
.${X}st[data-s="ok"] .${X}punt { border-color: var(--succes-tekst); background: var(--succes-vlak); color: var(--succes-tekst); transform: scale(1.06); }
.${X}st[data-s="ok"] .${X}punt::before { content: "\\2713"; }
.${X}st[data-s="fout"] { color: var(--kritiek-tekst); font-weight: 600; }
.${X}st[data-s="fout"] .${X}punt { border-color: var(--error); background: var(--kritiek-vlak); color: var(--kritiek-tekst); }
.${X}st[data-s="fout"] .${X}punt::before { content: "\\00d7"; }

/* 4. Rekeningkaart */
.${X}kaart { position: relative; padding: 16px; border: 1px solid var(--outline-variant); border-radius: 14px; background: linear-gradient(135deg, #f3f6ff, var(--surface-lowest) 70%); overflow: hidden; }
.${X}kaart::before { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 3px; background: linear-gradient(90deg, #00288e, #0051d5, #316bf3); }
.${X}kaart::after { content: ""; position: absolute; inset: 0; pointer-events: none; opacity: 0; transition: opacity .3s; background: radial-gradient(180px circle at var(--mx) var(--my), rgba(49, 107, 243, .1), transparent 70%); }
.${X}kaart:hover::after, .${X}kaart:focus-within::after { opacity: 1; }
.${X}kaart > * { position: relative; z-index: 1; }
.${X}kaart-kop { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 8px; margin: 0 0 10px; font-size: .72rem; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; color: var(--primary); }
.${X}kaart .${N}weer { max-width: none; }
.${X}kaart .${N}iban { font-size: 1.05rem; }

/* 5. Plakken en opschonen */
.${X}wijzig { margin: 10px 0 0; padding: 8px 10px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); font-size: .78rem; color: var(--on-surface-variant); }
.${X}raw { display: block; margin-bottom: 4px; font-family: var(--mono); font-size: .85rem; color: var(--on-surface); overflow-wrap: anywhere; }
.${X}raw b { font-weight: 600; }
.${X}raw b.${X}k { color: var(--primary); text-decoration: underline; text-decoration-color: var(--secondary); text-underline-offset: 3px; }
.${X}raw s { color: var(--kritiek-tekst); text-decoration-thickness: 2px; }
.${X}wijzig.${X}nieuw .${X}raw s { animation: im-x-ibanveld-weg .6s cubic-bezier(.2, .8, .2, 1) both; }
.${X}wijzig.${X}nieuw .${X}raw b { animation: im-x-ibanveld-pop .45s cubic-bezier(.2, .8, .2, 1) both; }
@keyframes im-x-ibanveld-weg { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }

/* 6. Vergelijken met de administratie */
.${X}ref { margin: 10px 0 0; padding: 8px 10px; border-radius: 8px; background: var(--surface-low); font-size: .78rem; color: var(--on-surface-variant); }
.${X}ref strong { display: block; margin-bottom: 2px; font-weight: 600; color: var(--on-surface); }
.${X}ref .${N}iban { display: block; font-size: .85rem; font-weight: 500; line-height: 1.5; }
.${X}vl { display: grid; grid-template-columns: repeat(auto-fit, minmax(4.6rem, 1fr)); gap: 6px; margin: 10px 0 0; padding: 0; list-style: none; }
.${X}vc { position: relative; min-width: 0; display: grid; gap: 2px; padding: 6px 8px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); font-family: var(--mono); font-size: .85rem; text-align: center; transition: border-color .25s, background-color .25s; }
.${X}vc span { display: block; min-width: 0; overflow-wrap: anywhere; }
.${X}vc .${X}r { font-size: .75rem; color: var(--on-surface-variant); }
.${X}vc .${X}m { font-weight: 700; color: var(--on-surface); }
.${X}vc::after { content: ""; position: absolute; right: 4px; top: 2px; font-size: .7rem; font-weight: 700; font-family: inherit; }
.${X}vc[data-s="gelijk"] { border-color: var(--succes-tekst); background: var(--succes-vlak); }
.${X}vc[data-s="gelijk"]::after { content: "\\2713"; color: var(--succes-tekst); }
.${X}vc[data-s="anders"] { border-color: var(--error); background: var(--kritiek-vlak); }
.${X}vc[data-s="anders"]::after { content: "\\00d7"; color: var(--kritiek-tekst); }
.${X}vc[data-s="anders"] .${X}m { color: var(--kritiek-tekst); }
.${X}vc[data-s="mist"], .${X}vc[data-s="deel"] { border-style: dashed; }
.${X}vt { margin: 8px 0 0; font-size: .8rem; color: var(--on-surface); overflow-wrap: break-word; }

/* 7. Telefoon met landtoetsen */
.${X}toestel { width: 100%; max-width: 280px; margin-inline: auto; border: 1px solid var(--outline-variant); border-radius: 22px; padding: 14px 14px 16px; background: var(--surface-lowest); overflow: hidden; }
.${X}toestel-kop { margin: 0 0 12px; font-size: .95rem; font-weight: 700; color: var(--on-surface); }
.${X}toestel .${N}root { max-width: none; }
.${X}balk { display: flex; flex-wrap: wrap; gap: 6px; margin: 12px -14px 0; padding: 8px 14px; border-top: 1px solid var(--outline-variant); border-bottom: 1px solid var(--outline-variant); background: var(--surface-low); }
.${X}balk .${X}knop { padding: 6px 12px; border-radius: 10px; }
.${X}toestel .btn { width: 100%; margin-top: 12px; }

/* 8. Kopieer als */
.${X}kies { min-width: 0; margin: 0 0 10px; padding: 0; border: 0; }
.${X}leg { padding: 0; margin-bottom: 4px; font-size: .85rem; font-weight: 600; color: var(--on-surface); }
.${X}bank { position: relative; display: grid; grid-template-columns: repeat(2, 1fr); padding: 3px; border: 1px solid var(--outline-variant); border-radius: 999px; background: var(--surface-low); }
.${X}duim { position: absolute; top: 3px; bottom: 3px; left: 3px; width: calc((100% - 6px) / 2); border-radius: 999px; background: var(--surface-lowest); box-shadow: 0 0 0 1px var(--outline-variant); transition: transform .35s cubic-bezier(.2, .8, .2, 1); }
.${X}bank:has(label:nth-of-type(2) input:checked) .${X}duim { transform: translateX(100%); }
.${X}rad { position: relative; display: flex; align-items: center; justify-content: center; min-height: 44px; min-width: 0; margin: 0; padding: 0 6px; border-radius: 999px; font-size: .85rem; font-weight: 600; color: var(--on-surface-variant); cursor: pointer; transition: color .25s; text-align: center; }
.${X}rad input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.${X}rad:has(input:checked) { color: var(--primary); }
.${X}rad:has(input:focus-visible) { outline: 2px solid var(--secondary); outline-offset: 1px; }
.${X}kopie .${N}root { max-width: none; }
.${X}kopie .${N}g + .${N}g { margin-left: 0; }
.${X}kopie .${N}iban { word-break: normal; overflow-wrap: anywhere; }
.${X}kopie[data-modus="aaneen"] .${N}iban { letter-spacing: .03em; }
.${X}spatie { display: inline-block; width: .5em; transition: width .35s cubic-bezier(.2, .8, .2, 1); }
.${X}kopie[data-modus="aaneen"] .${X}spatie { width: 0; }
.${X}toon { margin: 8px 0 0; font-size: .78rem; color: var(--on-surface-variant); }
`;

export const js = String.raw`(() => {
  const N = "${N}", X = "${X}";
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const MELD = {
    leeg: "Vul een IBAN in.",
    lengte: "Een IBAN heeft 5 tot en met 34 tekens. Controleer of u het hele nummer hebt ingevuld.",
    land: "De eerste twee tekens van een IBAN zijn de landcode, bijvoorbeeld NL.",
    controle: "Tekens 3 en 4 van een IBAN zijn cijfers (de controlecijfers).",
    tekens: "Een IBAN bevat alleen letters en cijfers.",
    controlecijfers: "De controlecijfers van dit IBAN kloppen niet. Controleer of u het nummer goed hebt overgenomen."
  };
  const LAND = { NL: "Nederland", BE: "België", DE: "Duitsland", FR: "Frankrijk", GB: "Verenigd Koninkrijk", ES: "Spanje", IT: "Italië", LU: "Luxemburg" };
  const norm = (s) => String(s).replace(/\s+/g, "").toUpperCase();
  const groepen = (c) => c.match(/.{1,4}/g) || [];
  const fmt = (s) => groepen(norm(s)).join(" ");
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const zet = (el, t) => { if (el && el.textContent !== t) el.textContent = t; };
  const speel = (el, k) => { if (rustig) return; el.classList.remove(k); void el.offsetWidth; el.classList.add(k); };
  // Modulo 97 over de herordende IBAN, cijfer voor cijfer (zoals packages/ui/src/iban.ts).
  const mod97 = (c) => {
    const h = c.slice(4) + c.slice(0, 4); let r = 0;
    for (const t of h) { const v = t >= "A" ? t.charCodeAt(0) - 55 : t.charCodeAt(0) - 48; r = v >= 10 ? (r * 100 + v) % 97 : (r * 10 + v) % 97; }
    return r === 1;
  };
  const check = (raw) => {
    const c = norm(raw);
    if (c === "") return { ok: false, r: "leeg" };
    if (c.length < 5 || c.length > 34) return { ok: false, r: "lengte" };
    if (!/^[A-Z]{2}/.test(c)) return { ok: false, r: "land" };
    if (!/^..[0-9]{2}/.test(c)) return { ok: false, r: "controle" };
    if (!/^[A-Z0-9]+$/.test(c)) return { ok: false, r: "tekens" };
    return mod97(c) ? { ok: true } : { ok: false, r: "controlecijfers" };
  };
  const stappen = (c) => {
    if (c === "") return ["wacht", "wacht", "wacht", "wacht", "wacht"];
    const s = [
      c.length < 5 ? "wacht" : c.length <= 34 ? "ok" : "fout",
      c.length < 2 ? "wacht" : /^[A-Z]{2}/.test(c) ? "ok" : "fout",
      c.length < 4 ? "wacht" : /^..[0-9]{2}/.test(c) ? "ok" : "fout",
      /^[A-Z0-9]+$/.test(c) ? "ok" : "fout"
    ];
    s.push(s.every((x) => x === "ok") ? (mod97(c) ? "ok" : "fout") : "wacht");
    return s;
  };
  const SR = { ok: "gelukt", fout: "mislukt", wacht: "nog niet beoordeeld" };

  function werk(root) {
    const inp = root.querySelector("[data-iv-inp]"); if (!inp) return;
    const c = norm(inp.value), u = check(inp.value), g = groepen(c);
    const geraakt = root.dataset.geraakt === "ja" && !inp.disabled;
    const toon = geraakt && c !== "" ? (u.ok ? "ok" : "fout") : "";
    root.dataset.toon = toon; root.dataset.len = String(c.length);
    if (toon === "fout") inp.setAttribute("aria-invalid", "true"); else inp.removeAttribute("aria-invalid");
    const f = root.querySelector("[data-iv-fout]"), o = root.querySelector("[data-iv-ok]"), b = root.querySelector("[data-iv-badge]"), h = root.querySelector("[data-iv-hulp]");
    if (f) { zet(f.querySelector("[data-iv-fout-t]"), toon === "fout" ? MELD[u.r] : ""); f.hidden = toon !== "fout"; }
    if (o) o.hidden = toon !== "ok";
    if (b) b.hidden = toon !== "fout";
    inp.setAttribute("aria-describedby", [h && h.id, toon === "fout" && f && f.id, toon === "ok" && o && o.id].filter(Boolean).join(" "));
    root.querySelectorAll("[data-iv-chips]").forEach((el) => {
      while (el.children.length > g.length) el.lastChild.remove();
      g.forEach((t, i) => {
        let k = el.children[i];
        if (!k) { k = document.createElement("span"); el.appendChild(k); }
        zet(k, t);
        k.className = X + "chip" + (t.length < 4 && i === g.length - 1 ? " " + X + "deel" : "");
      });
    });
    root.querySelectorAll("[data-iv-teller]").forEach((el) => zet(el, c === "" ? "Nog niets ingevuld." : c.length + (c.length === 1 ? " teken" : " tekens") + " in " + g.length + (g.length === 1 ? " groep" : " groepen") + " van vier."));
    root.querySelectorAll("[data-iv-land]").forEach((el) => {
      const code = /^[A-Z]{2}/.test(c) ? c.slice(0, 2) : "", naam = LAND[code];
      const bekend = naam ? "ja" : code ? "nee" : "leeg";
      if (el.dataset.code !== code) {
        const eerst = el.dataset.code === undefined;
        el.dataset.code = code; el.dataset.bekend = bekend;
        zet(el.querySelector("[data-iv-land-code]"), code || "··");
        zet(el.querySelector("[data-iv-land-naam]"), naam || (code ? "Deze landcode staat niet in dit voorbeeld; de kern controleert het nummer." : "Nog geen landcode ingevuld."));
        if (!eerst) speel(el, X + "pop");
      }
    });
    root.querySelectorAll("[data-iv-stappen]").forEach((ol) => {
      const s = stappen(c);
      Array.from(ol.children).forEach((li, i) => { li.dataset.s = s[i]; zet(li.querySelector("[data-iv-sr]"), ": " + SR[s[i]]); });
    });
    root.querySelectorAll("[data-iv-vergelijk]").forEach((el) => {
      const ref = groepen(norm(el.dataset.ref)), n = Math.max(ref.length, g.length);
      let afw = 0, mist = 0, html = "";
      for (let i = 0; i < n; i++) {
        const r = ref[i] || "", m = g[i] || "";
        let s = !m ? "mist" : m === r ? "gelijk" : (i === g.length - 1 && m.length < 4 && r.indexOf(m) === 0) ? "deel" : "anders";
        if (s === "anders") afw++; else if (s === "mist" || s === "deel") mist++;
        html += '<li class="' + X + 'vc" data-s="' + s + '"><span class="' + X + 'r">' + esc(r || "····") + '</span><span class="' + X + 'm">' + esc(m || "····") + '</span><span class="' + X + 'sr">Groep ' + (i + 1) + ": " + (s === "gelijk" ? "gelijk" : s === "anders" ? "wijkt af" : "nog niet ingevuld") + "</span></li>";
      }
      if (el._h !== html) { el._h = html; el.innerHTML = html; }
      const t = root.querySelector("[data-iv-vergelijk-tekst]");
      if (t) zet(t, c === "" ? "Vul het IBAN van de factuur in om het te vergelijken." : afw === 0 && mist === 0 ? "Alle " + n + " groepen komen overeen met het IBAN in de administratie." : afw === 0 ? "Tot nu toe gelijk; nog " + mist + (mist === 1 ? " groep" : " groepen") + " te gaan." : afw + " van " + n + (n === 1 ? " groep wijkt" : " groepen wijken") + " af. Controleer het nieuwe IBAN bij de leverancier voordat u het opslaat.");
    });
    root.querySelectorAll("[data-iv-vereist]").forEach((k) => { k.disabled = !u.ok || inp.disabled; });
  }

  function wijzig(root, raw) {
    const el = root.querySelector("[data-iv-wijzig]"); if (!el) return;
    let weg = 0, klein = 0, html = "";
    for (const ch of String(raw)) {
      if (/[A-Za-z0-9]/.test(ch)) {
        if (ch !== ch.toUpperCase()) { klein++; html += '<b class="' + X + 'k">' + esc(ch.toUpperCase()) + "</b>"; } else html += "<b>" + esc(ch) + "</b>";
      } else { weg++; html += "<s>" + (ch === " " ? "·" : esc(ch)) + "</s>"; }
    }
    const delen = [];
    if (weg) delen.push(weg + (weg === 1 ? " teken" : " tekens") + " weggelaten (spaties, punten of streepjes)");
    if (klein) delen.push("kleine letters omgezet in hoofdletters");
    el.innerHTML = '<span class="' + X + 'raw" aria-hidden="true">' + html + "</span><span>Geplakt: " + (delen.length ? delen.join("; ") : "er hoefde niets te worden aangepast") + ". De voorcontrole beoordeelt het resultaat.</span>";
    speel(el, X + "nieuw");
  }

  function plak(root, raw, focus) {
    const inp = root.querySelector("[data-iv-inp]"); if (!inp || inp.disabled) return;
    const c = norm(raw).replace(/[^A-Z0-9]/g, "");
    inp.value = fmt(c); root.dataset.geraakt = c ? "ja" : "nee";
    wijzig(root, raw); werk(root);
    if (focus) { try { inp.focus({ preventScroll: true }); } catch (e) { /* geen focus mogelijk */ } }
  }

  async function schrijf(t) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try { await navigator.clipboard.writeText(t); return true; } catch (e) { /* terugval hieronder */ }
    }
    /* Zoals packages/ui/src/klembord.ts: de focus gaat na de terugval terug naar het element dat hem had. */
    const actief = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const ta = document.createElement("textarea");
    try {
      ta.value = t; ta.setAttribute("readonly", ""); ta.setAttribute("aria-hidden", "true");
      ta.style.cssText = "position:fixed;top:-1000px;left:0;opacity:0";
      document.body.appendChild(ta); ta.select();
      const ok = document.execCommand("copy"); ta.remove();
      if (actief) actief.focus({ preventScroll: true });
      return ok;
    } catch (e) {
      ta.remove();
      if (actief) actief.focus({ preventScroll: true });
      return false;
    }
  }

  async function kopieer(btn) {
    const k = btn.closest("[data-iv-kopie]"); if (!k) return;
    const radio = k.querySelector("input[type=radio]:checked");
    const iban = norm(k.dataset.iban), tekst = radio && radio.value === "aaneen" ? iban : fmt(iban);
    const ok = await schrijf(tekst);
    const l = k.querySelector("[data-iv-kl]"), lv = k.querySelector("[data-iv-live]");
    k.dataset.stand = ok ? "gelukt" : "fout";
    zet(l, ok ? "Gekopieerd" : "Kopiëren mislukt");
    zet(lv, ok ? "IBAN gekopieerd: " + tekst : "Kopiëren mislukt. Selecteer het IBAN en kopieer het met Ctrl+C.");
    clearTimeout(k._t);
    k._t = setTimeout(() => { delete k.dataset.stand; zet(l, l.dataset.rust || "Kopieer"); zet(lv, ""); }, 2000);
  }

  document.addEventListener("input", (e) => {
    const i = e.target; if (!i.matches || !i.matches("[data-iv-inp]")) return;
    const r = i.closest("[data-iv]"); if (r) werk(r);
  });
  document.addEventListener("focusout", (e) => {
    const i = e.target; if (!i.matches || !i.matches("[data-iv-inp]") || i.disabled) return;
    const r = i.closest("[data-iv]"); if (!r) return;
    if (norm(i.value) !== "") { const m = fmt(i.value); if (i.value !== m) i.value = m; r.dataset.geraakt = "ja"; }
    werk(r);
  });
  document.addEventListener("paste", (e) => {
    const i = e.target; if (!i.matches || !i.matches("[data-iv-inp]")) return;
    const r = i.closest("[data-iv-schoon]"); if (!r) return;
    e.preventDefault();
    plak(r, (e.clipboardData && e.clipboardData.getData("text")) || "", true);
  });
  document.addEventListener("change", (e) => {
    const i = e.target; if (!i.matches || !i.matches("input[type=radio]")) return;
    const k = i.closest("[data-iv-kopie]"); if (k) k.dataset.modus = i.value;
  });
  document.addEventListener("click", (e) => {
    const t = e.target.closest ? e.target.closest("button") : null; if (!t) return;
    if (t.hasAttribute("data-iv-kopieer")) { kopieer(t); return; }
    const r = t.closest("[data-iv]"); if (!r) return;
    const inp = r.querySelector("[data-iv-inp]"); if (!inp || inp.disabled) return;
    if (t.hasAttribute("data-iv-zet")) {
      if (r.hasAttribute("data-iv-schoon")) { plak(r, t.dataset.ivZet, false); return; }
      inp.value = fmt(t.dataset.ivZet); r.dataset.geraakt = "ja"; werk(r);
    } else if (t.hasAttribute("data-iv-land-zet")) {
      const c = norm(inp.value), rest = /^[A-Z]{2}/.test(c) ? c.slice(2) : c;
      inp.value = fmt(t.dataset.ivLandZet + rest); werk(r);
      try { inp.focus({ preventScroll: true }); } catch (x) { /* geen focus mogelijk */ }
    } else if (t.hasAttribute("data-iv-wis")) {
      inp.value = ""; r.dataset.geraakt = "nee"; werk(r);
      try { inp.focus({ preventScroll: true }); } catch (x) { /* geen focus mogelijk */ }
    }
  });
  document.querySelectorAll("[data-iv]").forEach((r) => {
    const raw = r.dataset.ivStartPlak;
    if (raw) plak(r, raw, false); else werk(r);
  });
})();`;

const zetKnop = (waarde, tekst) => `<button type="button" class="${X}knop" data-iv-zet="${waarde}"><code>${tekst}</code></button>`;

export const sectie = {
  titel: "IBAN-veld en IBAN-weergave",
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/IbanVeld.tsx",
  exports: ["IbanVeld","IbanWeergave","ibanFout","IBAN_FOUTTEKSTEN"],
  doel: "Invoerveld voor een IBAN dat spaties en kleine letters toestaat en bij het verlaten van het veld het nummer in groepen van vier zet (`formatIban`), plus `IbanWeergave` voor een IBAN als tekst in groepen die niet midden in een groep afbreken (`formatIbanWeergave`). Gebouwd in packages/ui (COMPONENT-STANDAARD-1, 30-11-2026) uit het eenmalige bouwsel van de webclient; `apps/web/src/paginas/IbanVeld.tsx` is nu een dunne laag die de teksten uit de vertaallaag (`iban.*`) aan `ibanFout` geeft. Het veld toont zelf geen fout: de aanroeper bepaalt wanneer en geeft `ibanFout(waarde)` als `fout`. `ibanFout` geeft per reden van `controleerIban` (leeg, lengte, land, controle, tekens, landlengte, controlecijfers) een Nederlandse tekst uit `IBAN_FOUTTEKSTEN`, of de teksten die de aanroeper meegeeft. Dit is alleen een voorcontrole; de kern (`boekhoud-bank`) controleert opnieuw en blijft leidend, en de voorcontrole bewijst nooit dat de rekening bestaat of van de juiste partij is. De overige toestanden hieronder (pictogram bij geldig, kopieerknop bij de weergave, fout bij verlaten) zijn het vervolgontwerp en nog niet gebouwd.",
  props: [
    ["waarde","string","Het getypte of opgeslagen IBAN; spaties en kleine letters mogen."],
    ["onWaarde","(waarde: string) => void","Bij elke wijziging; bij het verlaten van een niet-leeg veld met de waarde in groepen van vier."],
    ["label, hulptekst, fout, …","InvoerveldProps","Alle props van `Invoerveld` behalve `value`, `onChange` en `type`."],
    ["ibanFout(invoer, teksten?)","string | null","De foutmelding van de voorcontrole of `null`; `teksten` (standaard `IBAN_FOUTTEKSTEN`) per reden."],
    ["IbanWeergave iban","string","Toont het IBAN in groepen van vier in vaste-breedteletter; leeg toont niets."],
  ],
  staten: [
    staat("Leeg", fld({ cls: "" }), "Rust: label *IBAN*, een voorbeeld als placeholder in `NL00 BANK 0000 0000 00` en de hulptekst uit het product (`bankRek.ibanHulp`). Er is nog geen fout. Het product toont de fout nu pas na een verzendpoging; in deze demo toont het veld hem voorstelsgewijs bij het verlaten (zie verbeterpunt 2). Typ en verlaat het veld om de voorcontrole te zien."),
    staat("Geldig, in groepen van vier", fld({ waarde: fmt(A), geraakt: true }), "Na het verlaten staat het nummer in groepen van vier (`formatIban`, bestaand). Vinkje, groene rand en korte bevestiging zijn een voorstel (`toonStatus`); het product toont bij een geldig IBAN niets. De tekst zegt wat de controle bewijst en wat niet: de vorm en de controlecijfers, niet het bestaan van de rekening."),
    staat("Ongeldig controlegetal", fld({ waarde: fmt(A_FOUT), geraakt: true }), "Alle tekens zijn toegestaan, maar modulo 97 klopt niet: de melding `iban.controlecijfers` uit de i18n-bestanden, de badge *Ongeldige invoer* (zoals `VeldFout`), rode rand en `aria-invalid` (die zet `Invoerveld` al). Dat de fout al bij het verlaten verschijnt, is het voorstel. De andere redenen (lengte, landcode, controlecijfers, tekens) hebben elk hun eigen melding. Het veld blijft bewerkbaar."),
    staat("Weergave met kopieerknop", weer(A), "De weergave van een opgeslagen IBAN: groepen van vier in mono, met een kopieerknop van 44 px. Klik om te kopiëren: de knop meldt *Gekopieerd* en een onzichtbare statusregio leest het uit; na twee seconden is alles weer rust. Lukt het klembord niet, dan volgt eerst een terugval op een tijdelijk tekstvak en anders de melding *Kopiëren mislukt*."),
    staat("Uitgeschakeld", fld({ waarde: fmt(A), uit: true, hulp: "Dit veld is niet te wijzigen." }), "Uitgeschakeld: grijs vlak, geen controle en geen status. De waarde blijft leesbaar in dezelfde groepen."),
    staat("Smal scherm (320 px)", `<div class="${N}smal">${fld({ waarde: fmt(A), geraakt: true, hulp: "Groepen van vier." })}${weer(DE, { naam: "Voorbeeld Kantoorservice B.V." })}</div>`, "Op een telefoon vult het veld de volle breedte; het lettertype wordt iets kleiner zodat een NL-IBAN in het veld past. In de weergave breekt een lang IBAN alleen tussen groepen af, nooit midden in een groep. Vanaf `sm` heeft het veld een vaste breedte van ongeveer 34 tekens."),
  ],
  verbeterpunten: [
    "Voorstel: één IbanVeld in `packages/ui` in plaats van 10 bestanden met een los IBAN-veld (onder meer in `InkoopPagina.tsx` en `RelatiesPagina.tsx`), zodat opmaak, voorcontrole en foutmeldingen overal gelijk zijn.",
    "Voorstel: het IBAN-veld bepaalt zelf wanneer de fout uit `ibanFout` verschijnt (nu beslist elke aanroeper dat; `Invoerveld` koppelt de melding al aan het veld). Afweging: `BankrekeningenPagina` toont de fout bewust pas na een verzendpoging, omdat een melding bij het verlaten van het veld de knop wegschuift en de klik verloren gaat. Een fout-bij-verlaten vraagt daarom een vaste plek voor de melding of ruimte die vooraf is gereserveerd, zoals de varianten die onder het veld de knoppen vóór de melding zetten.",
    "Voorstel: een `IbanWeergave` met een kopieerknop. `formatIbanWeergave` plaatst nu een niet-brekende spatie tussen alle groepen, zodat een lang IBAN op 320 px nergens kan afbreken; groepen als eigen delen breken wel netjes tussen groepen.",
  ],
};

export const varianten = [
  variant("Groepschips",
    `<div class="${X}root">${fld({ p: X, waarde: "nl13 test 0123 45", data: "", onder: `<p class="${X}chips" data-iv-chips data-leeg="De groepen verschijnen hier terwijl u typt." aria-hidden="true"></p><p class="${X}tel" data-iv-teller role="status"></p>` })}</div>`,
    "Terwijl u typt, verschijnen de groepen van vier als chips onder het veld; de laatste, nog onvolledige groep heeft een stippellijn. Alleen nieuwe chips bewegen. De chips herhalen alleen wat in het veld staat (`aria-hidden`); de teller eronder is de leesbare melding."),

  variant("Landherkenning",
    `<div class="${X}root">${fld({ p: X, cls: X + "flex", waarde: fmt(A), geraakt: true, onder: `<p class="${X}land" data-iv-land role="status"><span class="${X}land-code" data-iv-land-code>NL</span><span class="${X}land-naam" data-iv-land-naam>Nederland</span></p><div class="${X}zet">${zetKnop("BE69012345678901", "BE69 0123 …")}${zetKnop(DE, "DE68 0123 …")}${zetKnop(A, "NL13 TEST …")}</div>` })}</div>`,
    "De eerste twee letters worden als landcode herkend en met de naam van het land getoond; bij een wisseling is er een korte zachte pop. Onbekende landcodes in dit voorbeeld worden eerlijk gemeld. De knoppen vullen een verzonnen voorbeeld in en tonen zo ook andere lengtes."),

  variant("Voorcontrole in vijf stappen",
    `<div class="${X}root">${fld({ p: X, waarde: fmt(A_FOUT), geraakt: true, onder: `<ol class="${X}stappen" data-iv-stappen aria-label="Voorcontrole van het IBAN">` +
      ["Lengte: 5 tot en met 34 tekens", "Landcode: twee letters", "Controlegetal: twee cijfers", "Alleen letters en cijfers", "Controlecijfers kloppen (modulo 97)"]
        .map((t) => `<li class="${X}st" data-s="wacht"><span class="${X}punt" aria-hidden="true"></span><span>${t}<span class="${X}sr" data-iv-sr></span></span></li>`).join("") + `</ol>` })}</div>`,
    "De vijf controles van `controleerIban` als lijst. Tijdens het typen krijgt elke stap zijn eigen teken (✓, × of een punt voor *nog niet beoordeeld*) en een verborgen tekst voor schermlezers. De modulo-97-stap wacht tot de vier vormcontroles slagen. Hier staat een IBAN met een fout controlegetal."),

  variant("Rekeningkaart",
    `<div class="${X}root"><div class="${X}kaart" data-im-spot data-im-tilt="3"><p class="${X}kaart-kop"><span>Bankrekening</span><span>Betaalgegevens</span></p>${weer(A, { naam: "Voorbeeld Kantoorservice B.V." })}</div></div>`,
    "De weergave als rekeningkaart: blauwe lijn bovenaan, een zacht licht dat met de aanwijzer meebeweegt en een lichte kanteling. Het component eronder is dezelfde weergave met kopieerknop als in de toestanden; het effect is alleen een laag erop en werkt ook zonder aanwijzer."),

  variant("Plakken en opschonen",
    `<div class="${X}root">${fld({ p: X, cls: X + "flex", data: `data-iv-schoon data-iv-start-plak="nl13 test-0123.4567 89"`, onder: `<p class="${X}wijzig" data-iv-wijzig role="status"></p><div class="${X}zet">${zetKnop("nl13 test-0123.4567 89", "nl13 test-0123.4567 89")}${zetKnop("NL13TEST0123456789", "NL13TEST0123456789")}</div>` })}</div>`,
    "Voorstel: bij plakken haalt het veld streepjes, punten en spaties weg en zet kleine letters om; wat is aangepast staat doorgestreept of onderstreept erboven, zodat niets stilzwijgend verandert. Nu laat `normaliseerIban` alleen spaties vallen; een streepje geeft de melding over tekens. De knoppen plakken een voorbeeld, omdat de catalogus het klembord niet mag lezen."),

  variant("Vergelijken met de administratie",
    `<div class="${X}root">${fld({ p: X, waarde: fmt(A_ANDERS), geraakt: true, label: "IBAN op de factuur", onder: `<p class="${X}ref"><strong>IBAN in de administratie</strong><span class="${N}iban">${spans(A)}</span></p><ul class="${X}vl" data-iv-vergelijk data-ref="${A}" aria-label="Vergelijking per groep"></ul><p class="${X}vt" data-iv-vergelijk-tekst role="status"></p>` })}</div>`,
    "Een nieuw IBAN van een leverancier wordt per groep van vier naast het bekende IBAN gelegd; afwijkende groepen krijgen rand, teken en tekst. Zo valt een gewijzigd rekeningnummer meteen op. Het veld beoordeelt alleen de vorm: een geldig IBAN is nog niet het IBAN van de leverancier, de mens beslist."),

  variant("Telefoon met landtoetsen",
    `<div class="${X}root"><div class="${X}toestel"><p class="${X}toestel-kop">Bankrekening toevoegen</p>${fld({ p: X, cls: X + "flex", waarde: "NL13 TEST 01", hulp: "Typ het IBAN of kies een land.", onder: `<div class="${X}balk" role="group" aria-label="Snelle invoer"><button type="button" class="${X}knop" data-iv-land-zet="NL">NL</button><button type="button" class="${X}knop" data-iv-land-zet="BE">BE</button><button type="button" class="${X}knop" data-iv-land-zet="DE">DE</button><button type="button" class="${X}knop" data-iv-wis>Wissen</button></div><button type="button" class="btn btn-primary" data-iv-vereist disabled>Bewaren</button>` })}</div></div>`,
    "Telefoonvorm: toestel van ongeveer 280 px met een balk onder het veld voor de landcode en *Wissen*, elk 44 px hoog. *Bewaren* blijft uitgeschakeld tot de voorcontrole slaagt; de kern controleert daarna opnieuw. Vul het nummer aan met `NL13 TEST 0123 4567 89` om de knop te activeren."),

  variant("Kopiëren met of zonder spaties",
    `<div class="${X}root"><div class="${X}kopie" data-iv-kopie data-iban="${A}" data-modus="groepen"><fieldset class="${X}kies"><legend class="${X}leg">Kopieer het IBAN</legend><div class="${X}bank"><span class="${X}duim" aria-hidden="true"></span><label class="${X}rad"><input type="radio" name="${X}modus" value="groepen" checked>Met spaties</label><label class="${X}rad"><input type="radio" name="${X}modus" value="aaneen">Zonder spaties</label></div></fieldset>` +
      `<dl class="${N}dl"><div><dt>IBAN</dt><dd class="${N}rij"><span class="${N}iban">${groepen(A).map((g) => `<span class="${N}g">${g}</span>`).join(`<span class="${X}spatie"> </span>`)}</span>${kop()}</dd></div></dl>${live}<p class="${X}toon">Sommige banken en formulieren willen het nummer zonder spaties.</p></div></div>`,
    "Een schakelaar kiest hoe het IBAN wordt gekopieerd: in groepen of aaneengesloten. De spaties in de weergave schuiven zacht dicht, zodat u ziet wat op het klembord komt. Het toetsenbord bedient de keuzerondjes met de pijltjes; de knop meldt *Gekopieerd* en leest dat voor."),
];
