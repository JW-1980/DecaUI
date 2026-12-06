// Component Maskerveld in packages/ui (packages/ui/src/componenten/Maskerveld.tsx, gebouwd 30-11-2026); de toestanden en varianten hieronder zijn het ontwerp.
// Ontwerp, geen implementatie in packages/ui (CLAUDE.md §2.1).
// Gelezen: apps/web/src/paginas/AdministratieFormulier.tsx (KvK, btw-id), MedewerkersPagina.tsx (BsnDialoog: negen cijfers),
// ViesControleKaart.tsx (VIES-uitkomst op verzoek), ExterneToegangPagina.tsx (KvK-nummer optioneel).
// Notatieregels (alleen vorm, geen elfproef): NL-btw-id = NL + 9 cijfers + B + 2 cijfers (crates/boekhoud-core/src/relatie.rs,
// controleer_btw_id); KvK = acht cijfers (VOORTGANG.md, regels van de database); BSN = negen cijfers (i18n personeel.bsnHulp).
// De voorbeeldnummers zijn verzonnen en bewust geen echte nummers.
import { variant, staat } from "../runtime.mjs";

const N = "nw-maskerveld-";
const X = "im-x-maskerveld-";
let teller = 0;

const SOORTEN = {
  "btw-id": { label: "Btw-identificatienummer", hulp: "Voor Nederland: NL, 9 cijfers, B en 2 cijfers (bijv. NL123456789B01).", im: "text", hoofd: true, notatie: "NL + 9 cijfers + B + 2 cijfers" },
  kvk: { label: "KvK-nummer", hulp: "Acht cijfers. Alleen het formaat wordt gecontroleerd; er is geen koppeling met de KVK.", im: "numeric", hoofd: false, notatie: "8 cijfers" },
  bsn: { label: "Burgerservicenummer", hulp: "Negen cijfers; de desktop controleert het nummer met de elfproef.", im: "numeric", hoofd: false, notatie: "9 cijfers" },
};

const svgOk = `<svg class="${N}pic ${N}pic-ok" viewBox="0 0 20 20" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 10.5l3.5 3.5 7.5-8"/></svg>`;
const svgFout = `<svg class="${N}pic ${N}pic-fout" viewBox="0 0 20 20" aria-hidden="true" focusable="false" fill="currentColor"><path d="M10 1.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17Zm0 3a1 1 0 0 1 1 1v5a1 1 0 1 1-2 0v-5a1 1 0 0 1 1-1Zm0 11a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Z"/></svg>`;
const infoIcoon = `<svg class="${N}ic" viewBox="0 0 20 20" aria-hidden="true" focusable="false" fill="currentColor"><path d="M10 1.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17Zm0 3a1 1 0 0 1 1 1v5a1 1 0 1 1-2 0v-5a1 1 0 0 1 1-1Zm0 11a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Z"/></svg>`;
const okIcoon = `<svg class="${N}ic" viewBox="0 0 20 20" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 10.5l3.5 3.5 7.5-8"/></svg>`;

// Eén maskerveld zoals het component het opbouwt: labelregel (label, badge), vak met veld en statuspictogram,
// hulp, fout, bevestiging en een optionele VIES-rij. De opmaak van `waarde` geeft de aanroeper zelf mee.
const mv = (soort, o = {}) => {
  const { p = N, waarde = "", geraakt = false, uit = false, label = null, hulp = null, ph = false, cls = "", boxCls = "", im = null,
    voorBox = "", naVeld = "", onder = "", na = "", viesRij = false, vies = "", viesDatum = "", data = "", type = "text", focus = false } = o;
  const s = SOORTEN[soort];
  const id = `${p}${++teller}`;
  const viesHtml = viesRij
    ? `<div class="${N}vies"><button type="button" class="btn btn-secondary" data-mv-vies-knop${uit ? " disabled" : ""}>Controleren bij VIES</button><p class="${N}vies-regel" data-mv-vies-regel role="status"></p></div>`
    : "";
  return `<div class="${N}root ${cls}" data-nw-mv data-soort="${soort}" data-geraakt="${geraakt ? "ja" : "nee"}"${vies ? ` data-vies="${vies}"` : ""}${viesDatum ? ` data-vies-datum="${viesDatum}"` : ""}${data ? " " + data : ""}>` +
    `<div class="${N}kop"><label for="${id}" class="${N}label" data-mv-label>${label ?? s.label}</label><span class="${N}badge" data-mv-badge hidden>Ongeldige invoer</span></div>` +
    `<div class="${N}box ${boxCls}${focus ? " " + N + "focus" : ""}">${voorBox}` +
    `<input id="${id}" name="${soort}" type="${type}" inputmode="${im ?? s.im}" autocomplete="off" autocapitalize="${s.hoofd ? "characters" : "off"}" autocorrect="off" spellcheck="false" data-1p-ignore data-lpignore="true" class="${N}inp" data-nw-mv-inp value="${waarde}"${ph ? ` placeholder="${ph}"` : ""}${uit ? " disabled" : ""} aria-describedby="${id}-hulp">` +
    `${naVeld}<span class="${N}status" aria-hidden="true">${svgOk}${svgFout}</span></div>` +
    onder +
    `<p id="${id}-hulp" class="${N}hulp" data-mv-hulp>${hulp ?? s.hulp}</p>` +
    `<p id="${id}-fout" class="${N}fout" data-mv-fout hidden role="alert">${infoIcoon}<span data-mv-fout-t></span></p>` +
    `<p id="${id}-ok" class="${N}goed" data-mv-ok hidden>${okIcoon}<span>De notatie klopt; het veld controleert alleen de vorm.</span></p>` +
    viesHtml + na + `</div>`;
};

export const css = `
.${N}root { min-width: 0; max-width: 22rem; width: 100%; text-align: left; }
.${N}root [hidden] { display: none !important; }
.${N}kop { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 4px 8px; margin-bottom: 4px; }
.${N}label { min-width: 0; font-size: .85rem; font-weight: 600; color: var(--on-surface); overflow-wrap: break-word; }
.${N}badge { white-space: nowrap; border-radius: 999px; padding: 1px 8px; font-size: .72rem; font-weight: 600; color: var(--kritiek-tekst); background: var(--kritiek-vlak); }
.${N}box { position: relative; display: flex; align-items: center; min-width: 0; min-height: 44px; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-low); transition: border-color .2s, background-color .2s, box-shadow .2s; }
.${N}box:focus-within, .${N}focus { outline: 2px solid var(--secondary); outline-offset: 1px; background: var(--surface-lowest); }
.${N}inp { flex: 1 1 auto; min-width: 0; min-height: 44px; padding: 0 12px; border: 0; border-radius: 6px; background: transparent; color: var(--on-surface); font-family: var(--mono); font-size: 1rem; letter-spacing: .04em; font-variant-numeric: tabular-nums; outline: none; }
.${N}inp::placeholder { color: var(--on-surface-variant); opacity: 1; letter-spacing: .04em; }
.${N}inp:disabled { cursor: not-allowed; color: var(--on-disabled); }
.${N}box:has(.${N}inp:disabled) { background: var(--disabled); border-color: var(--outline-variant); }
.${N}status { flex: none; width: 22px; height: 22px; margin-right: 10px; position: relative; }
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
.${N}vies { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; margin-top: 10px; }
.${N}vies .btn { min-width: 44px; padding: 0 14px; font-size: .85rem; }
.${N}vies .btn[aria-disabled="true"] { cursor: progress; }
.${N}nb { white-space: nowrap; }
.${N}vies-regel { flex: 1 1 11rem; min-width: 0; display: flex; flex-wrap: wrap; align-items: center; gap: 4px 6px; margin: 0; font-size: .78rem; color: var(--on-surface-variant); overflow-wrap: break-word; }
.${N}vies-regel > span:not([class]) { min-width: 0; }
.${N}lbl { display: inline-flex; align-items: center; padding: 2px 8px; border: 1px solid; border-radius: 6px; font-size: .72rem; font-weight: 600; white-space: nowrap; }
.${N}lbl-succes { color: var(--succes-tekst); background: var(--succes-vlak); border-color: var(--succes-rand); }
.${N}lbl-kritiek { color: var(--kritiek-tekst); background: var(--kritiek-vlak); border-color: var(--kritiek-rand); }
.${N}lbl-aandacht { color: var(--aandacht-tekst); background: var(--aandacht-vlak); border-color: var(--aandacht-rand); }
.${N}spin { flex: none; width: 14px; height: 14px; border: 2px solid var(--outline-variant); border-top-color: var(--secondary); border-radius: 50%; animation: nw-maskerveld-draai .8s linear infinite; }
@keyframes nw-maskerveld-draai { to { transform: rotate(360deg); } }
.${N}stapel { display: grid; gap: 14px; min-width: 0; }
.${N}smal { max-width: 300px; border: 1px dashed var(--outline-variant); border-radius: 8px; padding: 8px; }
.${N}toestel { width: 100%; max-width: 280px; margin-inline: auto; border: 1px solid var(--outline-variant); border-radius: 22px; padding: 14px 14px 16px; background: var(--surface-lowest); overflow: hidden; }
.${N}toestel-kop { margin: 0 0 12px; font-size: .95rem; font-weight: 700; color: var(--on-surface); }
.${N}toestel .${N}root { max-width: none; }
.${N}toestel-tik { margin: 12px 0 0; padding: 8px 10px; border-radius: 10px; background: var(--surface-low); font-size: .78rem; color: var(--on-surface-variant); }

/* ===== Varianten ===== */
.${X}root { width: 100%; min-width: 0; display: flex; flex-direction: column; align-items: center; }
.${X}root > * { width: 100%; max-width: 22rem; }
.${X}sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }

/* 1. Segmentbalk */
.${X}seg { display: flex; gap: 4px; margin: 8px 0 0; padding: 0; list-style: none; }
.${X}seg li { flex: var(--g, 1) 1 0; min-width: 0; }
.${X}seg i { position: relative; display: block; height: 4px; border-radius: 2px; background: var(--outline-variant); overflow: hidden; }
.${X}seg i::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, #316bf3, #0051d5); transform-origin: left; transform: scaleX(var(--v, 0)); transition: transform .35s cubic-bezier(.2, .8, .2, 1), background-color .3s; }
.${X}seg li[data-klaar="ja"] i::after { background: var(--succes-tekst); }
.${X}seg li[data-fout="ja"] i::after { background: var(--error); }
.${X}seg span { display: block; margin-top: 4px; font-size: .72rem; color: var(--on-surface-variant); white-space: nowrap; overflow: hidden; }
.${X}tel { margin: 6px 0 0; font-size: .78rem; font-variant-numeric: tabular-nums; color: var(--on-surface-variant); overflow-wrap: break-word; }

/* 2. Spookmasker */
.${X}spook { position: relative; }
.${X}spook .${N}inp { position: relative; z-index: 1; }
.${X}spook-lg { position: absolute; inset: 0; z-index: 0; display: flex; align-items: center; padding: 0 12px; overflow: hidden; pointer-events: none; white-space: pre; font-family: var(--mono); font-size: 1rem; letter-spacing: .04em; font-variant-numeric: tabular-nums; }
.${X}vast { visibility: hidden; }
.${X}lit { color: var(--on-surface-variant); }
.${X}pt { color: var(--outline); }
.${X}spook-lg .${X}rest { transition: opacity .25s; }
.${X}spook .${N}inp::placeholder { color: transparent; }

/* 3. Soortwisselaar */
.${X}kies { min-width: 0; margin: 0 0 12px; padding: 0; border: 0; }
.${X}leg { padding: 0; margin-bottom: 4px; font-size: .85rem; font-weight: 600; color: var(--on-surface); }
.${X}bank { position: relative; display: grid; grid-template-columns: repeat(3, 1fr); padding: 3px; border: 1px solid var(--outline-variant); border-radius: 999px; background: var(--surface-low); }
.${X}duim { position: absolute; top: 3px; bottom: 3px; left: 3px; width: calc((100% - 6px) / 3); border-radius: 999px; background: var(--surface-lowest); box-shadow: 0 0 0 1px var(--outline-variant); transition: transform .35s cubic-bezier(.2, .8, .2, 1); }
.${X}bank:has(label:nth-of-type(2) input:checked) .${X}duim { transform: translateX(100%); }
.${X}bank:has(label:nth-of-type(3) input:checked) .${X}duim { transform: translateX(200%); }
.${X}rad { position: relative; display: flex; align-items: center; justify-content: center; min-height: 44px; min-width: 0; margin: 0; padding: 0 6px; border-radius: 999px; font-size: .85rem; font-weight: 600; color: var(--on-surface-variant); cursor: pointer; transition: color .25s; }
.${X}rad input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.${X}rad:has(input:checked) { color: var(--primary); }
.${X}rad:has(input:focus-visible) { outline: 2px solid var(--secondary); outline-offset: 1px; }
.${X}notatie { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 8px; margin: 8px 0 0; font-size: .78rem; color: var(--on-surface-variant); }
.${X}notatie code { font-family: var(--mono); color: var(--primary); overflow-wrap: anywhere; }

/* 4. Elfproef rekent mee */
.${X}elf { margin: 10px 0 0; padding: 10px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); }
.${X}elf-rij { display: grid; grid-template-columns: repeat(9, minmax(0, 1fr)); gap: 3px; margin: 0; padding: 0; list-style: none; text-align: center; font-family: var(--mono); font-variant-numeric: tabular-nums; }
.${X}elf-rij li { min-width: 0; display: flex; flex-direction: column; gap: 2px; padding: 5px 0; border: 1px solid var(--outline-variant); border-radius: 6px; background: var(--surface-lowest); }
.${X}elf-d { font-size: .95rem; color: var(--on-surface); }
.${X}elf-w, .${X}elf-p { font-size: .68rem; color: var(--on-surface-variant); }
.${X}elf-p { color: var(--primary); font-weight: 600; }
.${X}elf-som { margin: 8px 0 0; font-size: .8rem; color: var(--on-surface); overflow-wrap: break-word; }
.${X}elf[data-uitkomst="klopt"] { border-color: var(--succes-rand); }
.${X}elf[data-uitkomst="klopt niet"] { border-color: var(--kritiek-rand); }
.${X}elf-noot { margin: 6px 0 0; font-size: .72rem; color: var(--on-surface-variant); overflow-wrap: break-word; }

/* 5. KvK-nummer in vakjes van vier */
.${X}cellen { position: absolute; inset: 0 40px 0 0; z-index: 0; display: flex; align-items: center; gap: 3px; padding: 0 8px; overflow: hidden; pointer-events: none; }
.${X}cellen-veld .${N}inp { position: relative; z-index: 1; color: transparent; caret-color: transparent; }
.${X}cel { box-sizing: border-box; flex: 1 1 0; min-width: 0; max-width: 28px; display: grid; place-items: center; height: 32px; border: 1px solid var(--outline-variant); border-radius: 6px; background: var(--surface-lowest); font-family: var(--mono); font-size: 1rem; color: var(--on-surface); transition: border-color .2s, background-color .2s; }
.${X}cel:nth-child(4) { margin-right: 6px; }
.${X}cel[data-st="leeg"]::before { content: "0"; color: var(--outline); opacity: .7; }
.${X}cel[data-t="X"] { flex: none; width: 24px; }
.${X}cel[data-st="ok"] { border-color: var(--secondary); }
.${X}cel[data-st="fout"] { border-color: var(--error); background: var(--kritiek-vlak); color: var(--kritiek-tekst); }
.${N}box:focus-within .${X}cel[data-volg="ja"] { border-color: var(--secondary); box-shadow: 0 0 0 2px var(--secondary); }
.${X}cellen-veld .${N}status { position: relative; z-index: 1; margin-left: auto; }

/* 8. Foutteken aangewezen */
.${X}wijs { margin: 8px 0 0; min-width: 0; }
.${X}wijs-r { display: flex; flex-wrap: wrap; gap: 2px; margin: 0; font-family: var(--mono); font-size: 1rem; }
.${X}wijs-r span { min-width: 1ch; padding: 2px 3px; border-radius: 4px; color: var(--on-surface); }
.${X}wijs-r span[data-wijs="fout"] { background: var(--kritiek-vlak); color: var(--kritiek-tekst); box-shadow: inset 0 -2px 0 var(--error); font-weight: 700; }
.${X}wijs-r span[data-wijs="na"] { color: var(--on-surface-variant); opacity: .6; }
.${X}wijs-t { margin: 4px 0 0; font-size: .78rem; color: var(--on-surface-variant); overflow-wrap: break-word; }

/* 6. BSN verbergen */
.${X}oog { position: relative; flex: none; display: inline-grid; place-items: center; width: 44px; height: 44px; margin: 0; padding: 0; border: 0; border-radius: 6px; background: transparent; color: var(--on-surface-variant); cursor: pointer; transition: color .2s, background-color .2s; }
.${X}oog:hover { color: var(--primary); background: var(--surface-container); }
.${X}oog:focus-visible { outline: 2px solid var(--secondary); outline-offset: -2px; }
.${X}oog svg { grid-area: 1 / 1; width: 22px; height: 22px; transition: opacity .2s, transform .3s cubic-bezier(.2, .8, .2, 1); }
.${X}oog .${X}weg { opacity: 0; transform: scale(.7); }
.${X}oog[aria-pressed="true"] .${X}zie { opacity: 0; transform: scale(.7); }
.${X}oog[aria-pressed="true"] .${X}weg { opacity: 1; transform: none; }
.${X}onthul .${N}inp { animation: im-x-maskerveld-onthul .45s cubic-bezier(.2, .8, .2, 1); }
@keyframes im-x-maskerveld-onthul { from { opacity: .35; filter: blur(5px); } to { opacity: 1; filter: none; } }
.${X}slot { display: flex; align-items: flex-start; gap: 8px; margin: 10px 0 0; padding: 8px 10px; border-radius: 8px; background: var(--surface-low); font-size: .78rem; color: var(--on-surface-variant); overflow-wrap: break-word; }
.${X}slot svg { flex: none; width: 16px; height: 16px; margin-top: 1px; color: var(--primary); }
.${X}slot span { min-width: 0; }

/* 7. Voorbeeld op de factuur */
.${X}blad { position: relative; margin-top: 12px; padding: 12px 14px 12px 18px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); font-size: .8rem; color: var(--on-surface); overflow: hidden; }
.${X}blad::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 4px; background: linear-gradient(180deg, #316bf3, #0051d5); }
.${X}blad-kop { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 2px 8px; margin: 0 0 6px; font-size: .72rem; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; color: var(--primary); }
.${X}blad p { margin: 0; min-width: 0; overflow-wrap: break-word; }
.${X}blad dl { display: grid; grid-template-columns: auto 1fr; gap: 2px 10px; margin: 8px 0 0; }
.${X}blad dt { color: var(--on-surface-variant); }
.${X}blad dd { margin: 0; min-width: 0; font-family: var(--mono); font-weight: 600; overflow-wrap: anywhere; }
.${X}blad [data-leeg2="ja"] { font-family: inherit; font-weight: 400; font-style: italic; color: var(--on-surface-variant); }
.${X}uit.${X}puls { animation: im-x-maskerveld-inkt .5s cubic-bezier(.2, .8, .2, 1); }
@keyframes im-x-maskerveld-inkt { from { opacity: .35; transform: translateY(3px); } to { opacity: 1; transform: none; } }

`;

export const js = String.raw`(() => {
  const S = ${JSON.stringify(SOORTEN)};
  const N = "${N}", X = "${X}";
  const TPL = { "btw-id": "LLDDDDDDDDDBDD", kvk: "DDDDDDDD", bsn: "DDDDDDDDD" };
  const GHOST = { "btw-id": "NL·········B··", kvk: "········", bsn: "·········" };
  const GROEP = { kvk: [4, 4], bsn: [3, 3, 3] };
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  // Gelijk aan de kern: btw-id zonder witruimte, punten en streepjes in hoofdletters (normaliseer_btw_id); KvK zonder witruimte (controleer_kvk); BSN zoals BsnDialoog. Elk ander teken blijft staan en krijgt de notatiemelding.
  const schoon = (s, w) => { const t = String(w).replace(s === "kvk" ? /\s/g : /[\s.-]/g, ""); return s === "btw-id" ? t.toUpperCase() : t; };
  const opmaak = (s, c) => {
    const g = GROEP[s]; if (!g) return c;
    const d = []; let i = 0;
    for (const n of g) { if (i >= c.length) break; d.push(c.slice(i, i + n)); i += n; }
    if (i < c.length) d.push(c.slice(i));
    return d.join(" ");
  };
  const komt = (t, ch) => (t === "L" ? /[A-Z]/.test(ch) : t === "D" ? /\d/.test(ch) : ch === "B");
  const voortgang = (s, c) => { const t = TPL[s]; let i = 0; while (i < c.length && i < t.length && komt(t[i], c[i])) i++; return { run: i, afw: i < c.length ? i : -1 }; };
  const valideer = (s, c) => {
    if (!c) return { s: "leeg" };
    if (s === "kvk" || s === "bsn") {
      const n = s === "kvk" ? 8 : 9, naam = s === "kvk" ? "Een KvK-nummer bestaat uit acht cijfers" : "Een burgerservicenummer bestaat uit negen cijfers";
      if (/\D/.test(c)) return { s: "fout", r: naam + "; er staan andere tekens in dan cijfers." };
      return c.length === n ? { s: "ok" } : { s: c.length < n ? "onvolledig" : "fout", r: naam + "; u hebt er " + c.length + " ingevuld." };
    }
    if (/[^A-Z0-9]/.test(c)) return { s: "fout", r: "Het btw-id bevat andere tekens dan letters en cijfers." };
    if (c.slice(0, 2) === "XI") return { s: "fout", r: "Btw-id's van Noord-Ierland (XI) worden nog niet ondersteund." };
    if (!/^[A-Z]{2}/.test(c)) return { s: c.length < 2 ? "onvolledig" : "fout", r: "Een btw-id begint met de landcode van twee letters, bijvoorbeeld NL." };
    if (c.slice(0, 2) === "NL") {
      return /^NL\d{9}B\d{2}$/.test(c) ? { s: "ok" } : { s: voortgang(s, c).afw < 0 && c.length < 14 ? "onvolledig" : "fout", r: "Een Nederlands btw-id bestaat uit NL, 9 cijfers, de letter B en 2 cijfers (bijvoorbeeld NL123456789B01)." };
    }
    return /^[A-Z]{2}[A-Z0-9]{2,12}$/.test(c) ? { s: "ok" } : { s: "onvolledig", r: "Na de landcode volgen 2 tot 12 letters of cijfers." };
  };
  const wortel = (el) => (el && el.closest ? el.closest("[data-nw-mv]") : null);
  const speel = (el, klasse) => { if (rustig) return; el.classList.remove(klasse); void el.offsetWidth; el.classList.add(klasse); };
  const badge = (toon, tekst) => '<span class="' + N + 'lbl ' + N + 'lbl-' + toon + '">' + tekst + "</span>";
  const zet = (el, t) => { if (el && el.textContent !== t) el.textContent = t; };

  // Elfproef (alleen weergave van de rekenwijze; het veld zelf keurt niets goed of af): gewichten 9 tot 2 en -1, alles in gehele getallen.
  const GEW = [9, 8, 7, 6, 5, 4, 3, 2, -1];
  function elf(el, s, c) {
    const cel = el.querySelectorAll("li"), geldig = s === "bsn" && /^\d{1,9}$/.test(c);
    let som = 0;
    cel.forEach((li, k) => {
      const d = geldig && k < c.length ? Number(c[k]) : null, p = d === null ? null : d * GEW[k];
      if (p !== null) som += p;
      zet(li.children[0], d === null ? "·" : String(d)); zet(li.children[2], p === null ? "" : String(p).replace("-", "−"));
    });
    const klaar = geldig && c.length === 9, rest = ((som % 11) + 11) % 11;
    el.dataset.uitkomst = klaar ? (rest === 0 ? "klopt" : "klopt niet") : "";
    zet(el.querySelector("[data-mv-elf-som]"), !c ? "Typ negen cijfers; elk cijfer wordt vermenigvuldigd met zijn gewicht."
      : !geldig ? (/\D/.test(c) ? "Alleen cijfers tellen mee; herstel eerst de notatie (negen cijfers)." : "Een BSN heeft negen cijfers; u hebt er " + c.length + " ingevuld.")
      : !klaar ? "Tussensom " + som + "; nog " + (9 - c.length) + " cijfers te gaan."
      : "Som " + som + ", rest " + rest + " bij deling door 11: " + (rest === 0 ? "de elfproef klopt." : "de elfproef klopt niet."));
  }
  function cellen(el, s, c) {
    const t = TPL[s], n = Math.min(t.length + 1, Math.max(t.length, c.length)); let html = "";
    for (let k = 0; k < n; k++) {
      if (k === t.length) { html += '<span class="' + X + 'cel" data-st="fout" data-t="X" data-volg="nee">+' + (c.length - t.length) + "</span>"; continue; }
      const ch = c[k] || "", st = !ch ? "leeg" : k < t.length && komt(t[k], ch) ? "ok" : "fout";
      html += '<span class="' + X + 'cel" data-st="' + st + '" data-t="' + (k < t.length ? t[k] : "X") + '" data-volg="' + (k === c.length ? "ja" : "nee") + '">' + esc(ch) + "</span>";
    }
    if (el._h !== html) { el._h = html; el.innerHTML = html; }
  }
  function wijs(el, s, c, p, anders) {
    const t = TPL[s]; let html = "", tekst;
    if (!c) tekst = "Typ het nummer; het eerste teken dat niet past, wordt hier aangewezen.";
    else if (anders) tekst = "Andere landcode: geen vaste opbouw, dus geen teken om aan te wijzen.";
    else {
      const w = p.afw;
      html = Array.from(c).map((ch, k) => '<span data-wijs="' + (k === w ? "fout" : w >= 0 && k > w ? "na" : "ok") + '">' + esc(ch) + "</span>").join("");
      const soort = w >= 0 && w < t.length ? (t[w] === "L" ? "een hoofdletter" : t[w] === "B" ? "de letter B" : "een cijfer") : "";
      tekst = w < 0 ? (c.length < t.length ? "Tot nu toe past alles; nog " + (t.length - c.length) + " tekens." : "Alle tekens passen in de notatie.")
        : w >= t.length ? "Teken " + (w + 1) + " is te veel; de notatie heeft " + t.length + " tekens."
        : "Teken " + (w + 1) + " (‘" + c[w] + "’) past niet; hier hoort " + soort + ".";
    }
    const r = el.querySelector("[data-mv-wijs-r]"); if (r && r._h !== html) { r._h = html; r.innerHTML = html; }
    zet(el.querySelector("[data-mv-wijs-t]"), tekst);
  }

  function werk(root, g) {
    const inp = root.querySelector("[data-nw-mv-inp]"); if (!inp) return;
    const s = root.dataset.soort, c = schoon(s, inp.value), t = TPL[s], v = valideer(s, c), p = voortgang(s, c);
    const anders = s === "btw-id" && c.length >= 2 && c.slice(0, 2) !== "NL";
    if (g !== undefined) root.dataset.geraakt = g ? "ja" : "nee";
    const geraakt = root.dataset.geraakt === "ja" && !inp.disabled;
    const toon = geraakt && (v.s === "fout" || v.s === "onvolledig") ? "fout" : geraakt && v.s === "ok" ? "ok" : "";
    root.dataset.status = v.s; root.dataset.len = String(c.length); root.dataset.toon = toon;
    root.style.setProperty("--mv-p", anders ? "0" : String(p.run / t.length));
    if (toon === "fout") inp.setAttribute("aria-invalid", "true"); else inp.removeAttribute("aria-invalid");
    const f = root.querySelector("[data-mv-fout]"), o = root.querySelector("[data-mv-ok]"), b = root.querySelector("[data-mv-badge]"), h = root.querySelector("[data-mv-hulp]");
    if (f) { zet(f.querySelector("[data-mv-fout-t]"), toon === "fout" ? v.r : ""); f.hidden = toon !== "fout"; }
    if (o) o.hidden = toon !== "ok";
    if (b) b.hidden = toon !== "fout";
    inp.setAttribute("aria-describedby", [h && h.id, toon === "fout" && f && f.id, toon === "ok" && o && o.id].filter(Boolean).join(" "));
    root.querySelectorAll("[data-mv-seg]").forEach((bal) => {
      const lens = bal.dataset.mvSeg.split(",").map(Number); let start = 0;
      Array.from(bal.children).forEach((li, i) => {
        const fr = anders ? 0 : Math.max(0, Math.min(1, (p.run - start) / lens[i]));
        li.style.setProperty("--v", String(fr));
        li.dataset.klaar = fr === 1 ? "ja" : "nee";
        li.dataset.fout = !anders && p.afw >= start && p.afw < start + lens[i] ? "ja" : "nee";
        start += lens[i];
      });
    });
    root.querySelectorAll("[data-mv-elf]").forEach((el) => elf(el, s, c));
    root.querySelectorAll("[data-mv-cellen]").forEach((el) => cellen(el, s, c));
    root.querySelectorAll("[data-mv-wijs]").forEach((el) => wijs(el, s, c, p, anders));
    root.querySelectorAll("[data-mv-tel]").forEach((el) => zet(el, anders ? "Andere landcode: alleen de algemene vorm wordt voorgecontroleerd." : c.length + " van " + t.length + (s === "btw-id" ? " tekens" : " cijfers")));
    root.querySelectorAll("[data-mv-ghost]").forEach((gh) => {
      let rest = "";
      if (!anders && p.afw < 0) for (const ch of GHOST[s].slice(c.length)) rest += '<span class="' + (/[A-Z]/.test(ch) ? X + "lit" : X + "pt") + '">' + ch + "</span>";
      const html = '<span class="' + X + 'vast">' + esc(inp.value) + '</span><span class="' + X + 'rest">' + rest + "</span>";
      if (gh._h !== html) { gh._h = html; gh.innerHTML = html; }
    });
    root.querySelectorAll("[data-mv-uit]").forEach((el) => {
      const nieuw = c ? opmaak(s, c) : (el.dataset.leeg || "—");
      if (el.textContent !== nieuw) { el.textContent = nieuw; el.dataset.leeg2 = c ? "nee" : "ja"; if (root._actief) speel(el, X + "puls"); }
    });
    const kn = root.querySelector("[data-mv-vies-knop]"), rg = root.querySelector("[data-mv-vies-regel]");
    if (kn && rg) {
      const ok = v.s === "ok" && s === "btw-id", st = root.dataset.vies || "";
      kn.disabled = !ok || inp.disabled; kn.setAttribute("aria-busy", st === "bezig" ? "true" : "false");
      if (st === "bezig") kn.setAttribute("aria-disabled", "true"); else kn.removeAttribute("aria-disabled");
      const dat = root.dataset.viesDatum, wanneer = dat ? ", gecontroleerd " + (dat === "zojuist" ? "zojuist" : 'op <span class="' + N + 'nb">' + esc(dat) + "</span>") : "";
      const html = st === "bezig" ? '<span class="' + N + 'spin" aria-hidden="true"></span><span>Bezig met controleren…</span>'
        : st === "geldig" ? badge("succes", "Geldig") + "<span>volgens VIES" + wanneer + ".</span>"
        : st === "ongeldig" ? badge("kritiek", "Ongeldig") + "<span>volgens VIES" + wanneer + ".</span>"
        : st === "onbereikbaar" ? badge("aandacht", "Mislukt") + "<span>De controle bij VIES lukte niet. Een storing wijzigt de VIES-status niet; probeer het later opnieuw.</span>"
        : "<span>" + (ok ? "Nog niet gecontroleerd bij VIES." : "Vul eerst een btw-id met een kloppende notatie in.") + "</span>";
      if (rg._h !== html) { rg._h = html; rg.innerHTML = html; }
    }
  }

  function verlaat(root) {
    const inp = root.querySelector("[data-nw-mv-inp]"); if (!inp || inp.disabled) return;
    const s = root.dataset.soort, c = schoon(s, inp.value);
    if (root.hasAttribute("data-mv-verbergt")) {
      const oog = root.querySelector("[data-mv-oog]");
      if (oog && oog.getAttribute("aria-pressed") === "true") { oog.setAttribute("aria-pressed", "false"); inp.type = "password"; }
    }
    if (!root.hasAttribute("data-mv-geen-opmaak")) { const m = opmaak(s, c); if (inp.value !== m) inp.value = m; }
    werk(root, c !== "");
  }

  function invoer(inp) {
    const root = wortel(inp); if (!root) return;
    const s = root.dataset.soort, c = schoon(s, inp.value);
    if (inp.value !== c) {
      const p = inp.selectionStart, links = p == null ? c.length : schoon(s, inp.value.slice(0, p)).length;
      inp.value = c;
      if (document.activeElement === inp) { try { inp.setSelectionRange(links, links); } catch (_) { /* type zonder selectie */ } }
    }
    if (root.dataset.vies) { clearTimeout(root._t); delete root.dataset.vies; delete root.dataset.viesDatum; }
    werk(root);
  }

  function vies(root) {
    if (root.dataset.status !== "ok" || root.dataset.soort !== "btw-id" || root.dataset.vies === "bezig") return;
    const uitk = (root.dataset.viesVolgorde || "geldig,onbereikbaar,ongeldig").split(",");
    clearTimeout(root._t);
    root.dataset.vies = "bezig"; werk(root, true);
    root._i = ((root._i == null ? -1 : root._i) + 1) % uitk.length;
    root._t = setTimeout(() => { root.dataset.vies = uitk[root._i]; root.dataset.viesDatum = "zojuist"; werk(root); }, rustig ? 0 : 900);
  }

  function zetSoort(root, s) {
    const inp = root.querySelector("[data-nw-mv-inp]"), d = S[s]; if (!inp || !d) return;
    root.dataset.soort = s; inp.value = ""; inp.inputMode = d.im; inp.name = s;
    inp.setAttribute("autocapitalize", d.hoofd ? "characters" : "off");
    zet(root.querySelector("[data-mv-label]"), d.label); zet(root.querySelector("[data-mv-hulp]"), d.hulp);
    root.querySelectorAll("[data-mv-notatie]").forEach((el) => zet(el, d.notatie));
    werk(root, false);
  }

  document.addEventListener("input", (e) => { if (e.target.matches && e.target.matches("[data-nw-mv-inp]")) invoer(e.target); });
  document.addEventListener("focusin", (e) => {
    const inp = e.target;
    if (!inp.matches || !inp.matches("[data-nw-mv-inp]") || inp.disabled) return;
    const root = wortel(inp), c = schoon(root.dataset.soort, inp.value);
    root._actief = true;
    if (inp.value !== c) inp.value = c;
  });
  document.addEventListener("focusout", (e) => {
    const root = wortel(e.target);
    if (!root || root.contains(e.relatedTarget)) return;
    root._actief = false;
    verlaat(root);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.matches && e.target.matches("[data-nw-mv-inp]")) { const root = wortel(e.target); if (root) verlaat(root); }
  });
  document.addEventListener("change", (e) => {
    const r = e.target;
    if (!r.matches || !r.matches("[data-mv-soort]")) return;
    const fig = r.closest("figure"), root = fig && fig.querySelector("[data-nw-mv]");
    if (root) zetSoort(root, r.value);
  });
  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest("[data-mv-vies-knop],[data-mv-oog]");
    if (!t) return;
    const root = wortel(t), inp = root && root.querySelector("[data-nw-mv-inp]");
    if (!inp) return;
    const s = root.dataset.soort;
    if (t.hasAttribute("data-mv-vies-knop")) { if (t.getAttribute("aria-disabled") !== "true") vies(root); return; }
    if (t.hasAttribute("data-mv-oog")) {
      const aan = t.getAttribute("aria-pressed") !== "true";
      t.setAttribute("aria-pressed", String(aan)); inp.type = aan ? "text" : "password";
      const box = inp.closest("." + N + "box"); if (box) speel(box, X + "onthul");
      return;
    }
  });
  function start() {
    document.querySelectorAll("[data-nw-mv]").forEach((root) => {
      if (root.dataset.vies) root._i = (root.dataset.viesVolgorde || "geldig,onbereikbaar,ongeldig").split(",").indexOf(root.dataset.vies);
      werk(root);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();`;

// ---------------------------------------------------------------- toestanden
const kaart = (html) => `<div class="${N}stapel">${html}</div>`;
const viesNote = "In de catalogus wisselt de knop de drie uitkomsten af (geldig, niet bereikbaar, ongeldig) om ze te tonen; in het product komt de uitkomst van de aanroeper (crate `boekhoud-vies`). Teksten van het product: knop, *Bezig met controleren…* en *De controle bij VIES lukte niet*; de overige regels (zoals *Nog niet gecontroleerd bij VIES*) zijn een voorstel.";

export const sectie = {
  titel: "Maskerveld (nummerveld met vaste notatie)",
  doel: "Invoerveld voor een identificatienummer met een vaste notatie en een voorcontrole van de vorm: btw-id (landcode), KvK-nummer en BSN. Het veld ruimt de invoer op (hoofdletters, geen spaties of punten), groepeert het nummer bij verlaten en meldt een afwijkende notatie in het Nederlands. De echte controle blijft bij de kern en bij VIES (op verzoek); het veld doet alleen de notatie. In de schermen nog bouwt elke plek het veld zelf met een gewoon Invoerveld en eigen regels (eigen telling in deze sessie: 18 bestanden in apps/web/src met een los veld voor btw-id, KvK of BSN, onder meer apps/web/src/paginas/AdministratieFormulier.tsx, apps/web/src/paginas/MedewerkersPagina.tsx en apps/web/src/paginas/ExterneToegangPagina.tsx). De VIES-uitkomst als statusregel komt uit apps/web/src/paginas/ViesControleKaart.tsx.",
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/Maskerveld.tsx",
  exports: ["Maskerveld"],
  props: [
    ["soort", "'btw-id' | 'kvk' | 'bsn'", "Voorinstelling: label, toetsenbord, toegelaten lengte, groepering en melding. Regels met bron in `nummer-notatie.ts` (KEUZE-1-C6)."],
    ["waarde / onWaarde", "string / (schoon) => void", "Het schone nummer; na verlaten de genormaliseerde vorm (BSN van 8 cijfers met voorloopnul)."],
    ["label / hulptekst / fout", "string / ReactNode / string | null", "Standaardlabel per soort; `fout` van buiten wint van de notatiemelding."],
    ["vies / onControleerVies", "'geldig' | 'ongeldig' | 'onbereikbaar' | 'bezig' / () => void", "Alleen bij btw-id: knop *Controleren bij VIES* zodra de notatie klopt en de uitkomst als statusregel; de aanroeper doet de aanroep."],
    ["required / disabled / …Invoerveld-props", "…", "Leeg is alleen een fout als het veld verplicht is."],
    ["Notatie", "—", "Btw-id NL: `NL` + 9 cijfers + `B` + 2 cijfers, geen controlegetal; ander land: alleen landcode en algemene vorm. KvK: 8 cijfers. BSN: 8 of 9 cijfers, elfproef, niet alleen nullen."],
  ],
  staten: [
    staat("Leeg met notatiehulp", kaart(mv("btw-id", { label: "Btw-identificatienummer (optioneel)" })), "Eén veld in mono; de notatie staat alleen in de hulptekst (de tekst van het product, `bedrijf.btwIdHulp`), zonder voorbeeld in het veld, zodat leeg er leeg uitziet. Leeg is geen fout: het veld is optioneel zolang de ouder het niet verplicht. Het voorbeeld `NL123456789B01` is verzonnen."),
    staat("Geldige notatie", kaart(mv("kvk", { waarde: "1234 5678", geraakt: true })), "Bij verlaten staat het nummer in groepen van vier; groen vinkje, groene rand en de melding dat alleen de vorm klopt. Het veld zegt niet dat het nummer bestaat."),
    staat("Ongeldige notatie", kaart(mv("btw-id", { waarde: "NL12345678B01", geraakt: true })), "Alleen 8 cijfers na NL. De melding noemt de regel (uit `controleer_btw_id` in de rekenkern), niet de geweigerde invoer, met badge, icoon en `role=alert`. De fout verschijnt bij verlaten en verdwijnt zodra de notatie klopt."),
    staat("Btw-id met VIES-uitkomst", kaart(mv("btw-id", { waarde: "NL123456789B01", geraakt: true, viesRij: true, vies: "geldig", viesDatum: "12-11-2026" })), "Statusregel onder het veld met de uitkomst van VIES, de datum en de knop *Controleren bij VIES* (tekst van `vies.controleren`) (alleen bij een kloppende notatie). Wijzigt het nummer, dan vervalt de uitkomst. " + viesNote),
    staat("Uitgeschakeld", kaart(mv("btw-id", { waarde: "NL123456789B01", uit: true, viesRij: true, hulp: "Tijdens het opslaan kan het nummer niet worden gewijzigd." })), "`disabled`: gedempte vulling, niet focusbaar, ook de VIES-knop is uit. Het nummer blijft leesbaar."),
    staat("BSN: negen cijfers", kaart(mv("bsn", { waarde: "123 456 789", geraakt: true })), "Groepen van drie. Het voorbeeld is bewust geen echt nummer en voldoet niet aan de elfproef; die controle blijft bij de kern (de huidige hulptekst zegt: de desktop controleert het nummer met de elfproef)."),
    staat("Zelf proberen (drie soorten)", kaart(mv("btw-id", { label: "Btw-id van de relatie" }) + mv("kvk") + mv("bsn")), "Typ en verlaat het veld met Tab of Enter: kleine letters in het btw-id worden hoofdletters, spaties, punten en streepjes verdwijnen (zoals `normaliseer_btw_id` en `controleer_kvk` in de kern) en elk ander teken, ook een letter in een cijferveld, blijft staan en krijgt de notatiemelding."),
    staat("Telefoon en focus", `<div class="${N}toestel"><p class="${N}toestel-kop">Relatie bewerken</p>${mv("kvk", { focus: true, waarde: "1234", boxCls: "", hulp: "Acht cijfers. Op een telefoon verschijnt het cijfertoetsenbord.", label: "KvK-nummer van de relatie" })}<p class="${N}toestel-tik">Het veld is minstens 44 px hoog en neemt de volle breedte; <code>inputmode=numeric</code> toont het cijfertoetsenbord.</p></div>`, "Telefoonvorm met zichtbare focusring van 2 px. Op 320 px staat alles onder elkaar; vanaf `sm` houdt het veld een vaste breedte van ongeveer 22 rem."),
  ],
  verbeterpunten: [
    "Eén veld met één set regels voorkomt dat elk van de 18 bestanden zijn eigen maxLength, hoofdletterregel en foutmelding heeft (nu bijvoorbeeld `maxLength={9}` voor KvK en `maxLength={24}` voor het btw-id in AdministratieFormulier.tsx).",
    "De notatieregel hoort op één plek te staan, met bron per soort (rekenkern voor btw-id, regels van de database voor KvK, de hulptekst voor BSN); anders raakt een tweede plek ongemerkt anders afgesteld. Welke voorcontrole per soort geldt moet uit een bron komen (open punt 3 in docs/COMPONENTEN-STANDAARDISATIE.md); tot dan alleen notatie.",
    "Een vaste statusregel voor de VIES-uitkomst maakt de koppeling met de aparte controlekaart zichtbaar op de plek waar het nummer staat, zonder dat het veld zelf iets bij een externe dienst opvraagt.",
  ],
};

// ---------------------------------------------------------------- varianten
const segBalk = `<ol class="${X}seg" data-mv-seg="2,9,1,2" aria-hidden="true"><li style="--g:3"><i></i><span>Land</span></li><li style="--g:6"><i></i><span>9 cijfers</span></li><li style="--g:2"><i></i><span>B</span></li><li style="--g:3"><i></i><span>2 cijfers</span></li></ol><p class="${X}tel" data-mv-tel></p>`;

const oogIcoon = `<svg class="${X}zie" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg><svg class="${X}weg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l18 18M10.6 5.7A10.7 10.7 0 0 1 12 5.5c6.4 0 10 6.5 10 6.5a17 17 0 0 1-3.2 4M6.5 7.3A17.5 17.5 0 0 0 2 12s3.6 6.5 10 6.5c1.4 0 2.7-.3 3.8-.8M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>`;
const slotIcoon = `<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="9" width="12" height="8" rx="2"/><path d="M7 9V6.5a3 3 0 0 1 6 0V9"/></svg>`;



const keuze = (naam) => `<fieldset class="${X}kies"><legend class="${X}leg">Soort nummer</legend><div class="${X}bank"><span class="${X}duim" aria-hidden="true"></span>` +
  [["btw-id", "Btw-id"], ["kvk", "KvK"], ["bsn", "BSN"]].map(([w, t], i) => `<label class="${X}rad"><input type="radio" name="${naam}" value="${w}" data-mv-soort${i === 0 ? " checked" : ""}><span>${t}</span></label>`).join("") + `</div></fieldset>`;


const elfBlok = `<div class="${X}elf" data-mv-elf><ol class="${X}elf-rij" aria-hidden="true">${[9, 8, 7, 6, 5, 4, 3, 2, -1].map((w) => `<li><span class="${X}elf-d">·</span><span class="${X}elf-w">×${String(w).replace("-", "\u2212")}</span><span class="${X}elf-p"></span></li>`).join("")}</ol><p class="${X}elf-som" data-mv-elf-som role="status"></p><p class="${X}elf-noot">Dit is een voorbeeld van de rekenwijze die de desktop op het BSN toepast; het veld zelf controleert alleen de vorm.</p></div>`;

const wijsBlok = `<div class="${X}wijs" data-mv-wijs><p class="${X}wijs-r" data-mv-wijs-r aria-hidden="true"></p><p class="${X}wijs-t" data-mv-wijs-t role="status"></p></div>`;

export const varianten = [
  variant("Segmentbalk volgt de opbouw",
    `<div class="${X}root">${mv("btw-id", { p: X, waarde: "NL1234", onder: segBalk })}</div>`,
    "Onder het veld vult een balk per deel van het Nederlandse btw-id (land, 9 cijfers, B, 2 cijfers) zich terwijl u typt; een deel kleurt groen als het klaar is en rood bij het eerste teken dat er niet hoort. Een andere landcode dimt de balk en meldt dat alleen de algemene vorm telt. De tekst eronder telt de tekens, dus de balk is nooit de enige informatie."),
  variant("Spookmasker met resterende tekens",
    `<div class="${X}root ${X}spook">${mv("btw-id", { p: X, waarde: "NL12", voorBox: `<span class="${X}spook-lg" data-mv-ghost aria-hidden="true"></span>`, hulp: "Het grijze masker toont wat er nog volgt: hoofdletters als vaste tekens, stippen voor cijfers." })}</div>`,
    "Achter de getypte tekens staat het masker van de notatie (`NL`, stippen, `B`, stippen) in dezelfde mono, zodat u ziet hoeveel er nog volgt. Het masker is `aria-hidden` en een echt veld blijft eronder; het masker krimpt per getypt teken en verdwijnt bij een andere landcode."),
  variant("Soort wisselt label, regel en opbouw",
    `<div class="${X}root">${keuze(X + "soort")}${mv("btw-id", { p: X, onder: `<p class="${X}notatie"><span>Opbouw:</span><code data-mv-notatie>NL + 9 cijfers + B + 2 cijfers</code></p>` })}</div>`,
    "Eén veld voor alle drie de soorten: een schuivende keuze met native keuzerondjes (pijltjes en Tab werken) wisselt label, hulptekst, toetsenbord en opbouw. Het veld wordt bij wisselen geleegd, zodat een btw-id nooit als KvK-nummer wordt gecontroleerd."),
  variant("Elfproef rekent zichtbaar mee",
    `<div class="${X}root">${mv("bsn", { p: X, waarde: "111222333", geraakt: true, hulp: "Negen cijfers; typ ze en kijk hoe de som onder het veld meeloopt.", onder: elfBlok })}</div>`,
    "Alleen bij het BSN: onder het veld staat bij elk cijfer zijn gewicht (9 tot 2, en min 1 voor het laatste) en het product. De som loopt mee terwijl u typt en na negen cijfers staat er in woorden of de som deelbaar is door 11. Alles is gehele getallen. Het veld zelf keurt niets goed of af: dit blok toont de rekenwijze waarvan de hulptekst zegt dat de desktop haar toepast, en het voorbeeldnummer is verzonnen. Een voorstel."),
  variant("KvK-nummer in vakjes",
    `<div class="${X}root">${mv("kvk", { p: X, waarde: "1234A678", geraakt: true, cls: X + "cellen-veld", data: "data-mv-geen-opmaak", voorBox: `<span class="${X}cellen" data-mv-cellen aria-hidden="true"></span>` })}</div>`,
    "Acht vakjes voor de acht cijfers van het KvK-nummer, met een tussenruimte na het vierde. Een leeg vakje toont een bleke nul; het volgende vakje licht op zodra het veld focus heeft. Een teken dat geen cijfer is kleurt rood en de melding eronder zegt het in woorden; een teken te veel verschijnt als één vakje met een plus en het aantal. Onder de vakjes staat een echt invoerveld (de tekst is onzichtbaar), dus plakken, schermlezer en toetsenbord werken gewoon. Alleen de vorm wordt gecontroleerd."),
  variant("Foutteken aangewezen",
    `<div class="${X}root">${mv("kvk", { p: X, waarde: "123456A8", geraakt: true, onder: wijsBlok })}</div>`,
    "Onder het veld staat het ingevoerde nummer teken voor teken; het eerste teken dat niet in de notatie past, krijgt een rode streep en de regel eronder noemt de plek en wat er hoort te staan ('Teken 7 past niet; hier hoort een cijfer'). Dat helpt vooral bij een lang nummer waarin een letter O voor een nul is ingetikt. De tekens na de fout zijn gedempt. Werkt voor btw-id, KvK-nummer en BSN; bij een andere landcode zegt de regel eerlijk dat er geen vaste opbouw is."),
  variant("BSN verbergen en tonen",
    `<div class="${X}root">${mv("bsn", { p: X, waarde: "123456789", type: "password", data: "data-mv-verbergt data-mv-geen-opmaak", naVeld: `<button type="button" class="${X}oog" data-mv-oog aria-pressed="false" aria-label="Burgerservicenummer tonen">${oogIcoon}</button>`, onder: `<p class="${X}slot">${slotIcoon}<span>Het burgerservicenummer wordt versleuteld opgeslagen en alleen met salarisrecht getoond.</span></p>` })}</div>`,
    "Een gevoelig nummer staat standaard verborgen (`type=password`); de oogknop is een echte schakelknop met `aria-pressed` en onthult de cijfers met een korte scherpstelling. Zodra de focus het veld verlaat, verbergt het zich weer. De tekst onder het veld is de huidige uitleg uit het personeelsscherm."),
  variant("Voorbeeld op de factuur",
    `<div class="${X}root">${mv("btw-id", { p: X, waarde: "NL123456789B01", data: "", onder: `<div class="${X}blad" aria-label="Voorbeeld van de factuurkop"><p class="${X}blad-kop"><span>Factuur</span><span>2026-0142</span></p><p>Bakkerij De Korenaar B.V.</p><p>Voorbeeldstraat 12, 1234 AB Voorbeeldstad</p><dl><dt>Btw-id</dt><dd><span class="${X}uit" data-mv-uit data-leeg="nog niet ingevuld">NL123456789B01</span></dd></dl></div>` })}</div>`,
    "Het veld laat meteen zien hoe het nummer op de factuur komt te staan: in de kop verschijnt elke wijziging in de opgeschoonde vorm met een korte inktbeweging. Zo ziet u een typefout voordat u opslaat. Het blok is een voorbeeld; het echte document maakt de app bij het afdrukken; dit blok is alleen een voorbeeld."),
];
