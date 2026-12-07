// Sectie Commandobalk (bestaand bouwsel in apps/web, nog niet in packages/ui): vijf toestanden en acht immersieve
// varianten. Ontwerp, geen implementatie (CLAUDE.md §2.1). De balk staat in een afgebakend mini-appkader; container
// queries tonen dezelfde balk als desktopbalk (breed) of telefoonbalk (smal). Beweging: transform en opacity.
import { variant, staat } from "../runtime.mjs";

const N = "nw-commandobalk-";
const X = "im-x-commandobalk-";

const PAD = {
  map: "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
  pijl: "M6 9l6 6 6-6",
  undo: "M9 14L4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11",
  redo: "M15 14l5-5-5-5M20 9H9.5a5.5 5.5 0 0 0 0 11H13",
  klok: "M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l4 2",
  hulp: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01",
  print: "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
  meer: "M5 12h.01M12 12h.01M19 12h.01",
  vink: "M5 12l5 5 9-10",
  bewaar: "M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2zM17 21v-8H7v8M7 3v5h8",
  bewaarals: "M11 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v4M7 3v5h8M14 19h7M18 16l3 3-3 3",
  open: "M3 17V7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v1M3 19l3-8h16l-3 8z",
  plus: "M12 5v14M5 12h14",
  boek: "M4 5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2zM4 21V5M8 7h8",
  toets: "M3 6h18v12H3zM7 10h.01M11 10h.01M15 10h.01M7 14h10",
};
const ic = (n, k = "") => `<svg class="${N}i${k}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${PAD[n]}"/></svg>`;

// Verzonnen voorbeeldstappen van het formulier Bedrijfsgegevens: [veld, label, oud, nieuw, tijd].
const S_NAAM = ["naam", "Naam van de onderneming", "Bakkerij Korenschoof", "Bakkerij De Korenschoof B.V.", "25-11-2026 14:02"];
const S_PLAATS = ["plaats", "Plaats", "Utrecht", "Amersfoort", "25-11-2026 14:05"];
const S_POST = ["postcode", "Postcode", "3511 AB", "3811 KL", "25-11-2026 14:06"];
const VELDEN = [
  ["naam", "Naam van de onderneming", "Bakkerij Korenschoof"],
  ["postcode", "Postcode", "3511 AB"],
  ["plaats", "Plaats", "Utrecht"],
];
const EXTRA = [
  ["adres", "Straat en huisnummer", "Lindenlaan 12"],
  ["kvk", "KvK-nummer (optioneel)", "12345678"],
  ["email", "E-mailadres (optioneel)", "administratie@korenschoof.example"],
];

const waarde = (veld, start, stappen, pos) => {
  let w = start;
  stappen.slice(0, pos).forEach((s) => { if (s[0] === veld) w = s[3]; });
  return w;
};

const mi = (icoon, tekst, kbd, actie, o = {}) =>
  `<button type="button" role="menuitem" class="${N}mi${o.klasse ? " " + o.klasse : ""}" tabindex="-1" data-cb-actie="${actie}" aria-label="${tekst}"${kbd ? ` aria-keyshortcuts="${kbd.replace("Ctrl", "Control")}"` : ""}${o.uit ? ' aria-disabled="true"' : ""}${o.attr ?? ""}>${ic(icoon)}<span>${tekst}</span>${kbd ? `<kbd>${kbd}</kbd>` : ""}</button>`;

const bestandMenu = (pre, o) =>
  `<div class="${N}pop ${N}menu" id="${pre}-menu" data-cb-pop${o.menuOpen ? " data-cb-rust" : " hidden"}><div role="menu" aria-label="Bestand">${mi("bewaar", "Bewaren", "Ctrl+S", "bewaren", { uit: !o.form, attr: " data-cb-bewaar" })}${mi("bewaarals", "Bewaren als…", "Ctrl+Shift+S", "bewarenals")}${mi("open", "Openen…", "Ctrl+O", "openen")}<div role="separator" class="${N}lijn"></div>${mi("plus", "Nieuwe administratie", "", "nieuw", { klasse: N + "primair" })}<div role="separator" class="${N}lijn"></div>${mi("print", "Afdrukken", "", "afdrukken")}</div><p class="${N}voet" data-cb-voet>${o.form ? "Actief formulier: Bedrijfsgegevens" : "Er is geen formulier open dat u kunt bewaren."} · Exporteer het document of de administratie als bestand.</p></div>`;

const meerMenu = (pre, o) =>
  `<div class="${N}pop ${N}meer${o.sheet ? " " + X + "blad" : ""}" id="${pre}-meer" data-cb-pop${o.meerOpen ? " data-cb-rust" : " hidden"}>${o.sheet ? `<span class="${X}greep" aria-hidden="true"></span>` : ""}<div role="menu" aria-label="Meer acties">${o.form ? mi("klok", "Geschiedenis", "", "geschiedenis", { klasse: N + "o-ges", attr: ` aria-haspopup="dialog" aria-expanded="false" aria-controls="${pre}-ges"` }) : ""}${mi("hulp", "Uitleg over deze pagina", "", "uitleg")}${mi("print", "Afdrukken", "", "afdrukken")}${mi("boek", "Hulp", "", "hulp")}</div></div>`;

const kbd = (t) => `<kbd class="${X}kbd" aria-hidden="true">${t}</kbd>`;

// Opbouw zoals Sessiegeschiedenis in GeschiedenisPaneel.tsx: selectievakje met het label, de tijd en per stap een knop.
const stapRij = (s, i, pos, gekozen = false) => {
  const aan = i < pos;
  const knop = aan ? "Terug naar hier" : "Toepassen";
  return `<li class="${N}stap${aan ? "" : " " + N + "weg"}"><label class="${N}kies"><input type="checkbox" data-cb-kies="${i}" aria-label="Kies stap ${s[1]} van ${s[4]}"${gekozen ? " checked" : ""}><span class="${N}sl">${s[1]}</span></label><span class="${N}tijd">${s[4]}</span><button type="button" class="btn btn-text ${N}naar" data-cb-naar="${i}" aria-label="${knop}: ${s[1]}">${ic(aan ? "undo" : "redo")}${knop}</button></li>`;
};
const lijst = (stappen, pos) =>
  stappen.length ? stappen.map((s, i) => stapRij(s, i, pos)).join("") : `<li class="${N}leegstap">Nog geen wijzigingen in dit formulier.</li>`;

const gesPaneel = (pre, o) =>
  `<div class="${N}pop ${N}ges" id="${pre}-ges" role="dialog" aria-label="Geschiedenis" tabindex="-1" data-cb-pop${o.gesOpen ? " data-cb-rust" : " hidden"}><div class="${N}geskop"><b>Geschiedenis</b><button type="button" class="btn btn-text" data-cb-sluit>Sluiten</button></div><p class="${N}gesl">Deze sessie (nog niet opgeslagen)</p><p class="${N}uitleg">Elke wijziging in dit formulier staat hier. U kunt één stap terugdraaien of meerdere stappen kiezen en in één keer ongedaan maken.</p><div class="${N}lw">${o.markering ? `<span class="${X}markering" aria-hidden="true"></span>` : ""}<ul class="${N}stappen" data-cb-lijst>${lijst(o.stappen, o.pos)}</ul></div><div class="${N}bulk" data-cb-bulkdeel${o.stappen.length ? "" : " hidden"}><button type="button" class="btn btn-secondary" data-cb-bulk="undo" disabled>${ic("undo")}Geselecteerde ongedaan maken</button><button type="button" class="btn btn-secondary" data-cb-bulk="redo" disabled>${ic("redo")}Geselecteerde opnieuw toepassen</button><span class="${N}bulku">De geschiedenis is één lijn: bij het terugdraaien gaan de nieuwere stappen mee.</span></div><p class="${N}gesmeld" role="status" aria-live="polite" data-cb-gesmeld></p><p class="${N}gesl">Bewaard</p><p class="${N}uitleg">Versie 1 · 24-11-2026 16:40 · door Sanne de Vries (eigenaar)</p></div>`;

/** Het mini-appkader met de balk. `pre` maakt de id's uniek per figuur. */
const app = (pre, opties = {}) => {
  const o = { form: true, stappen: [], pos: 0, klasse: "", titel: "Bedrijfsgegevens", ...opties };
  const su = o.stappen[o.pos - 1];
  const sr = o.stappen[o.pos];
  const toets = (t) => (o.toetsen ? kbd(t) : "");
  const velden = [...VELDEN, ...(o.lang ? EXTRA : [])]
    .map(([v, l, start]) => `<p class="${N}veld"><label for="${pre}-${v}">${l}</label><input class="input" id="${pre}-${v}" data-cb-veld="${v}" data-label="${l}" data-start="${start}" value="${waarde(v, start, o.stappen, o.pos)}" autocomplete="off"></p>`)
    .join("");
  const formdeel = o.form ? "" : " hidden";
  const inhoud = `<p class="${N}titel"><b>${o.form ? o.titel : "Dashboard"}</b>${o.form ? "" : "<small>Geen formulier op dit scherm</small>"}</p><div class="${N}velden" data-cb-formdeel${formdeel}>${velden}</div><div class="${N}leeg" data-cb-geenformdeel${o.form ? " hidden" : ""} aria-hidden="true"><i></i><i></i><i></i></div>${o.extra ?? ""}<p class="${N}melding" role="status" aria-live="polite" data-cb-live></p>`;
  const scroll = o.scroll ? ` data-cb-scroll tabindex="0" role="region" aria-label="Formulier Bedrijfsgegevens (scrolt)"` : "";
  return `<div class="${N}app ${o.tel ? N + "tel " : ""}${o.klasse}" data-cb data-cb-stappen='${JSON.stringify(o.stappen)}' data-cb-pos="${o.pos}" style="--cb-y: ${Math.max(0, o.pos - 1) * 56 + 20}px">
<div class="${N}kop" aria-hidden="true"><span class="${N}logo"></span><b>Boekhouder</b><span class="${N}kopr"><i></i><i></i></span></div>
<div class="${N}balk" role="toolbar" aria-label="Commandobalk" data-cb-balk>
<span class="${N}bw"><button type="button" class="${N}k ${N}bk" data-cb-tb data-cb-menuknop aria-haspopup="menu" aria-expanded="${!!o.menuOpen}" aria-controls="${pre}-menu" aria-label="Bestand">${ic("map", ` ${N}mapi`)}<span class="${N}lbl">Bestand</span>${ic("pijl", ` ${N}pijl`)}</button>${o.ok ? `<span class="${X}ok" aria-hidden="true">${ic("vink")}<span data-cb-oktijd>Opgeslagen</span></span>` : ""}${bestandMenu(pre, o)}</span>
<span class="${N}sep" aria-hidden="true"></span>
<span class="${N}form" role="group" aria-label="Formulier: Bedrijfsgegevens" data-cb-formdeel${formdeel}>
<button type="button" class="${N}k ${N}ik" data-cb-tb data-cb-undo aria-keyshortcuts="Control+Z" aria-label="Ongedaan maken: ${su ? su[1] : "niets"}" title="Ongedaan maken"${su ? "" : " disabled"}>${ic("undo")}${toets("Ctrl+Z")}</button>${o.wat ? `<span class="${X}wat" aria-hidden="true" data-cb-wat>Ongedaan maken: ${su ? su[1] : "niets"}</span>` : ""}<button type="button" class="${N}k ${N}ik" data-cb-tb data-cb-redo aria-keyshortcuts="Control+Y" aria-label="Opnieuw: ${sr ? sr[1] : "niets"}" title="Opnieuw"${sr ? "" : " disabled"}>${ic("redo")}${toets("Ctrl+Y")}</button><button type="button" class="${N}k ${N}gk" data-cb-tb data-cb-ges aria-expanded="${!!o.gesOpen}" aria-controls="${pre}-ges" aria-label="Geschiedenis" title="Geschiedenis">${ic("klok")}<span class="${N}lbl">Geschiedenis</span></button>
</span>
<span class="${N}rechts"><button type="button" class="${N}k ${N}ik ${N}rand ${N}breed" data-cb-tb data-cb-actie="uitleg" aria-label="Uitleg over ${o.form ? o.titel : "Dashboard"}" title="Uitleg">${ic("hulp")}</button><button type="button" class="${N}k ${N}breed ${N}pk" data-cb-tb data-cb-actie="afdrukken" aria-label="Afdrukken" title="Afdrukken">${ic("print")}<span class="${N}plbl">Afdrukken</span></button><a class="${N}k ${N}breed ${N}hl" href="#/hulp/begrippen" data-cb-tb data-cb-actie="hulp">Hulp</a><span class="${N}mw"><button type="button" class="${N}k ${N}ik ${N}mk" data-cb-tb data-cb-menuknop aria-haspopup="menu" aria-expanded="${!!o.meerOpen}" aria-controls="${pre}-meer" aria-label="Meer acties" title="Meer acties">${ic("meer")}</button>${meerMenu(pre, o)}</span></span>
</div>
${gesPaneel(pre, o)}
<div class="${N}inhoud"${scroll}>${inhoud}</div>
</div>`;
};

const vol = (html) => `<div class="${N}vol">${html}</div>`;

export const css = `
.states > .state:has(.${N}vol), .im-grid > .im-state:has(.${N}vol) { grid-column: 1 / -1; }
.${N}vol { width: 100%; min-width: 0; display: grid; gap: 14px; justify-items: center; }
.${N}i, .${N}pijl { width: 18px; height: 18px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.${N}app { container: nw-commandobalk / inline-size; position: relative; width: 100%; min-width: 0; height: 440px; border: 1px solid var(--outline-variant); border-radius: 10px; overflow: hidden; background: var(--surface); text-align: left; display: flex; flex-direction: column; }
.${N}tel { max-width: 360px; height: 480px; border-radius: 18px; }
.${N}app [hidden] { display: none !important; }
.${N}kop { flex: none; display: flex; align-items: center; gap: 8px; height: 44px; padding: 0 12px; background: var(--surface-lowest); border-bottom: 1px solid var(--outline-variant); color: var(--on-surface-variant); font-size: .85rem; }
.${N}logo { width: 22px; height: 22px; border-radius: 6px; background: var(--primary-container); }
.${N}kopr { margin-left: auto; display: flex; gap: 6px; }
.${N}kopr i { width: 26px; height: 26px; border-radius: 50%; background: var(--surface-container); }
.${N}balk { position: relative; z-index: 3; flex: none; display: flex; flex-wrap: nowrap; align-items: center; gap: 4px; min-height: 52px; padding: 4px 8px; background: var(--surface-lowest); border-bottom: 1px solid var(--outline-variant); }
.${N}bw, .${N}mw { position: relative; display: inline-flex; }
.${N}k { position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-height: 44px; min-width: 44px; padding: 0 8px; border: 1px solid transparent; border-radius: 6px; background: transparent; color: var(--on-surface-variant); font: inherit; font-size: .86rem; font-weight: 600; text-decoration: none; cursor: pointer; white-space: nowrap; }
.${N}k:hover:not(:disabled) { background: var(--surface-low); color: var(--on-surface); }
.${N}k:active:not(:disabled) { transform: scale(.97); }
.${N}k:disabled { color: var(--on-disabled); opacity: .55; cursor: not-allowed; }
.${N}app :focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${N}bk { padding: 0 10px; border-color: var(--outline); background: var(--surface-lowest); }
.${N}bk .${N}mapi { display: none; }
.${N}rand { border-color: var(--outline-variant); }
.${N}k[aria-expanded="true"] { background: var(--surface-container); color: var(--on-surface); }
.${N}pijl { width: 16px; height: 16px; transition: transform .2s cubic-bezier(.2,.8,.2,1); }
.${N}bk[aria-expanded="true"] .${N}pijl { transform: rotate(180deg); }
.${N}sep { width: 1px; height: 24px; margin: 0 4px; background: var(--outline-variant); flex: none; }
.${N}form { display: inline-flex; align-items: center; gap: 2px; min-width: 0; }
.${N}rechts { margin-left: auto; display: inline-flex; align-items: center; gap: 6px; }
.${N}mk { display: none; }
.${N}pop { position: absolute; z-index: 6; top: calc(100% + 6px); display: grid; padding: 4px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); box-shadow: 0 10px 28px rgba(11,28,48,.12); }
.${N}pop [role="menu"] { display: grid; gap: 2px; }
.${N}menu { left: 0; width: min(18rem, calc(100cqw - 16px)); }
.${N}meer { right: 0; width: min(16rem, calc(100cqw - 16px)); }
.${N}mi { display: flex; align-items: center; gap: 10px; min-height: 44px; padding: 6px 10px; border: 0; border-radius: 6px; background: transparent; color: var(--on-surface); font: inherit; font-size: .9rem; text-align: left; cursor: pointer; }
.${N}mi span { flex: 1; min-width: 0; overflow-wrap: anywhere; }
.${N}mi:hover, .${N}mi:focus-visible { background: var(--surface-low); outline-offset: -2px; }
.${N}mi[aria-disabled="true"] { color: var(--on-disabled); cursor: not-allowed; }
.${N}mi kbd { font-family: var(--mono); font-size: .78rem; color: var(--on-surface-variant); white-space: nowrap; }
.${N}primair { color: var(--primary); }
.${N}lijn { height: 1px; margin: 4px 0; background: var(--outline-variant); }
.${N}voet { margin: 4px 0 0; padding: 8px 10px 6px; border-top: 1px solid var(--outline-variant); color: var(--on-surface-variant); font-size: .78rem; line-height: 1.4; overflow-wrap: anywhere; }
.${N}o-ges { display: none !important; }
.${N}ges { top: 100px; left: 8px; right: 8px; max-height: calc(100% - 110px); overflow: auto; padding: 10px 14px 12px; overscroll-behavior: contain; }
.${N}geskop { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.${N}geskop b { font-size: 1rem; }
.${N}gesl { margin: 8px 0 0; font-weight: 700; font-size: .86rem; }
.${N}uitleg { margin: 2px 0 6px; color: var(--on-surface-variant); font-size: .8rem; line-height: 1.4; }
.${N}lw { position: relative; }
.${N}stappen { list-style: none; margin: 0; padding: 0; display: grid; position: relative; border: 1px solid var(--outline-variant); border-radius: 8px; }
.${N}stappen:has(.${N}leegstap) { border: 0; }
.${N}stap { display: flex; flex-wrap: wrap; align-items: center; gap: 0 12px; min-height: 52px; padding: 2px 4px 2px 12px; }
.${N}stap + .${N}stap { border-top: 1px solid var(--outline-variant); }
.${N}kies { flex: 0 1 auto; min-width: 0; display: flex; align-items: center; gap: 8px; min-height: 44px; cursor: pointer; }
.${N}kies input { flex: none; width: 16px; height: 16px; margin: 0; accent-color: var(--primary); }
.${N}sl { font-size: .88rem; overflow-wrap: break-word; min-width: 0; }
.${N}weg .${N}sl { color: var(--on-surface-variant); text-decoration: line-through; }
.${N}tijd { color: var(--on-surface-variant); font-size: .78rem; white-space: nowrap; }
.${N}naar { flex: none; margin-left: auto; display: inline-flex; align-items: center; gap: 6px; min-height: 44px; font-size: .82rem; }
.${N}naar .${N}i, .${N}bulk .${N}i { width: 16px; height: 16px; }
.${N}bulk { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 10px; }
.${N}bulk .btn { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; }
.${N}bulku { flex: 1 1 12rem; color: var(--on-surface-variant); font-size: .78rem; line-height: 1.4; }
.${N}gesmeld { margin: 6px 0 0; min-height: 1.2em; color: var(--succes-tekst); font-size: .8rem; }
.${N}leegstap { color: var(--on-surface-variant); font-size: .85rem; padding: 6px 0; }
.${N}inhoud { flex: 1; min-height: 0; overflow: auto; padding: 14px 16px; }
.${N}titel { margin: 0 0 10px; display: grid; }
.${N}titel b { font-size: 1.05rem; }
.${N}titel small { color: var(--on-surface-variant); font-size: .8rem; }
.${N}velden { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); gap: 10px 14px; }
.${N}veld { margin: 0; display: grid; gap: 4px; min-width: 0; }
.${N}veld label { font-size: .8rem; font-weight: 600; color: var(--on-surface-variant); }
.${N}leeg { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(140px, 100%), 1fr)); gap: 10px; }
.${N}leeg i { height: 64px; border-radius: 8px; border: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.${N}melding { margin: 10px 0 0; min-height: 1.3em; color: var(--on-surface-variant); font-size: .82rem; overflow-wrap: anywhere; }
.${N}rij { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
@container nw-commandobalk (max-width: 759px) { .${N}plbl { display: none; } }
@container nw-commandobalk (max-width: 479px) {
  .${N}balk { gap: 2px; padding: 4px 6px; }
  .${N}lbl, .${N}breed, .${N}sep { display: none; }
  .${N}bk { padding: 0 6px; gap: 2px; }
  .${N}bk .${N}mapi { display: block; }
  .${N}mk { display: inline-flex; }
  .${N}rechts { gap: 2px; }
  .${N}ges { top: 100px; }
}
@container nw-commandobalk (max-width: 299px) {
  .${N}gk { display: none; }
  .${N}o-ges { display: flex !important; }
}
@container nw-commandobalk (min-width: 600px) { .${N}ges { left: auto; width: min(36rem, calc(100% - 16px)); } }

/* 1. Overlays uit hun knop (standaard) */
@keyframes ${X}uit { from { opacity: 0; transform: translateY(-4px) scale(.96); } }
.${X}v1 .${N}menu:not([hidden]) { transform-origin: top left; animation: ${X}uit .2s cubic-bezier(.2,.8,.2,1) both; }
.${X}v1 .${N}meer:not([hidden]) { transform-origin: top right; animation: ${X}uit .2s cubic-bezier(.2,.8,.2,1) both; }
.${X}v1 .${N}ges:not([hidden]) { transform-origin: top right; animation: ${X}uit .24s cubic-bezier(.2,.8,.2,1) both; }

/* 2. Ongedaan maken vloeit aan */
.${X}v2 .${N}form .${N}ik { transition: color .2s ease, background-color .2s ease; }
.${X}v2 .${N}form .${N}ik:not(:disabled) { color: var(--primary); }
.${X}wat { display: inline-block; max-width: 15rem; margin: 0 4px; padding: 3px 10px; border: 1px solid var(--info-rand); border-radius: 999px; background: var(--info-vlak); color: var(--info-tekst); font-size: .78rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; transition: opacity .2s ease, color .2s ease, background-color .2s ease, border-color .2s ease; }
.${X}wat.${X}niets { background: transparent; border-color: var(--outline-variant); color: var(--on-surface-variant); }
@keyframes ${X}vers { from { opacity: 0; transform: translateY(3px); } }
.${X}wat.${X}nieuw { animation: ${X}vers .18s ease-out; }
@container nw-commandobalk (max-width: 819px) { .${X}wat { display: none; } }

/* 3. Formulierknoppen schuiven in met lichtlijn (decoratief) */
@keyframes ${X}in { from { opacity: 0; transform: translateX(-6px); } }
@keyframes ${X}sep { from { transform: scaleY(0); } }
@keyframes ${X}lijn { 0% { opacity: 0; transform: translateX(-100%); } 25% { opacity: 1; } 100% { opacity: 0; transform: translateX(260%); } }
.${X}v3 .${N}sep:not([hidden]) { animation: ${X}sep .22s cubic-bezier(.2,.8,.2,1) both; }
.${X}v3 .${N}form:not([hidden]) > * { animation: ${X}in .22s cubic-bezier(.2,.8,.2,1) both; }
.${X}v3 .${N}form:not([hidden]) > :nth-child(2) { animation-delay: 40ms; }
.${X}v3 .${N}form:not([hidden]) > :nth-child(3) { animation-delay: 80ms; }
.${X}v3 .${N}balk { overflow: hidden; }
.${X}v3 .${N}balk::after { content: ""; position: absolute; left: 0; bottom: -1px; width: 40%; height: 2px; background: linear-gradient(90deg, transparent, #316bf3 45%, color-mix(in srgb, #7c3aed 45%, #316bf3) 60%, transparent); opacity: 0; pointer-events: none; }
.${X}v3 .${N}balk:has(.${N}form:not([hidden]))::after { animation: ${X}lijn .6s cubic-bezier(.2,.8,.2,1) 1 both; }
.${X}v3:has(.${N}pop:not([hidden])) .${N}balk { overflow: visible; }

/* 4. Balk komt los bij scrollen */
.${X}v4 .${N}balk::after { content: ""; position: absolute; left: 0; right: 0; top: 100%; height: 12px; background: linear-gradient(rgba(15,42,92,.14), rgba(15,42,92,0)); opacity: 0; transition: opacity .2s ease; pointer-events: none; }
.${X}v4 .${N}balk { transition: background-color .2s ease; }
.${X}los .${N}balk { background: color-mix(in srgb, var(--surface-lowest) 92%, var(--primary) 8%); }
.${X}los .${N}balk::after { opacity: 1; }

/* 5. Bewaren wordt een vinkje */
.${X}ok { position: absolute; inset: 0 auto 0 0; z-index: 1; display: inline-flex; align-items: center; gap: 6px; min-width: 100%; padding: 0 10px; border: 1px solid var(--succes-rand); border-radius: 6px; background: var(--succes-vlak); color: var(--succes-tekst); font-size: .82rem; font-weight: 600; white-space: nowrap; pointer-events: none; opacity: 0; transform: scale(.98); transition: opacity .18s ease, transform .18s ease; }
.${X}ok path { stroke-dasharray: 24; stroke-dashoffset: 24; }
.${X}bewaard .${X}ok { opacity: 1; transform: none; }
.${X}bewaard .${X}ok path { stroke-dashoffset: 0; transition: stroke-dashoffset .2s ease .08s; }
@container nw-commandobalk (max-width: 479px) { .${X}ok span { display: none; } .${X}ok { padding: 0; justify-content: center; } }

/* 6. Telefoon: overloopblad van onderen */
.${X}v6 .${N}mw { position: static; }
.${X}blad { position: absolute; top: auto; left: 0; right: 0; bottom: 0; width: auto; padding: 6px 10px 14px; border-radius: 16px 16px 0 0; border-width: 1px 0 0; box-shadow: 0 -8px 24px rgba(11,28,48,.12); }
.${X}v6 .${N}balk { position: static; }
.${X}greep { justify-self: center; width: 36px; height: 4px; margin: 2px 0 8px; border-radius: 2px; background: var(--outline-variant); }
@keyframes ${X}op { from { transform: translateY(100%); } }
.${X}blad:not([hidden]) { animation: ${X}op .26s cubic-bezier(.2,.8,.2,1) both; }

/* 7. Telefoon: geschiedenis als stappenlijn */
.${X}v7 .${N}ges { top: 100px; bottom: 0; left: 0; right: 0; width: auto; max-height: none; border-radius: 0; border-width: 1px 0 0; box-shadow: none; }
.${X}v7 .${N}lw { padding-left: 18px; }
.${X}v7 .${N}lw::before { content: ""; position: absolute; left: 6px; top: 10px; bottom: 10px; width: 2px; border-radius: 1px; background: var(--outline-variant); }
.${X}markering { position: absolute; left: 1px; top: 0; width: 12px; height: 12px; border-radius: 50%; border: 2px solid var(--surface-lowest); background: var(--primary); box-shadow: 0 0 0 1px var(--primary); transform: translateY(var(--cb-y, 0px)); transition: transform .24s cubic-bezier(.2,.8,.2,1), opacity .2s ease; }
.${X}v7[data-cb-pos="0"] .${X}markering { opacity: 0; }

/* 8. Sneltoetsen in beeld */
.${X}kbd { position: absolute; left: 50%; top: calc(100% - 2px); z-index: 2; transform: translateX(-50%); padding: 1px 5px; border: 1px solid var(--outline); border-radius: 4px; background: var(--surface-lowest); color: var(--on-surface); font-family: var(--mono); font-size: .68rem; font-weight: 600; line-height: 1.3; white-space: nowrap; visibility: hidden; }
.${X}v8 .${N}balk { padding-bottom: 14px; }
.${X}toon .${X}kbd { visibility: visible; }
@container nw-commandobalk (max-width: 479px) { .${X}kbd { padding: 0 2px; font-size: .58rem; letter-spacing: -.02em; } }
`;

export const js = `(() => {
  const N = "${N}", X = "${X}";
  const IU = ${JSON.stringify(ic("undo"))}, IR = ${JSON.stringify(ic("redo"))};
  const staten = new WeakMap();
  const metOpen = new Set(), metToon = new Set();
  let markApps = null;
  const tijd = () => new Date().toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit" });
  const stempel = () => { const d = new Date(), t = (n) => String(n).padStart(2, "0"); return t(d.getDate()) + "-" + t(d.getMonth() + 1) + "-" + d.getFullYear() + " " + tijd(); };
  const lees = (a) => {
    if (!staten.has(a)) staten.set(a, { s: JSON.parse(a.dataset.cbStappen || "[]"), p: Number(a.dataset.cbPos || 0), k: new Set() });
    return staten.get(a);
  };
  const zicht = (e) => !!e && e.offsetParent !== null;
  const meld = (a, t) => { const l = a.querySelector("[data-cb-live]"); if (l) { l.textContent = ""; setTimeout(() => { l.textContent = t; }, 30); } };
  const rij = (s, i, p, k) => {
    const aan = i < p, t = aan ? "Terug naar hier" : "Toepassen";
    return '<li class="' + N + 'stap' + (aan ? "" : " " + N + "weg") + '"><label class="' + N + 'kies"><input type="checkbox" data-cb-kies="' + i + '" aria-label="Kies stap ' + s[1] + " van " + s[4] + '"' + (k ? " checked" : "") + '><span class="' + N + 'sl">' + s[1] + '</span></label><span class="' + N + 'tijd">' + s[4] + '</span><button type="button" class="btn btn-text ' + N + 'naar" data-cb-naar="' + i + '" aria-label="' + t + ": " + s[1] + '">' + (aan ? IU : IR) + t + "</button></li>";
  };
  const bulk = (a) => {
    const st = lees(a), g = [...st.k];
    const u = a.querySelector("[data-cb-bulk=undo]"), r = a.querySelector("[data-cb-bulk=redo]");
    if (u) u.disabled = !g.some((i) => i < st.p);
    if (r) r.disabled = !g.some((i) => i >= st.p);
    const d = a.querySelector("[data-cb-bulkdeel]"); if (d) d.hidden = !st.s.length;
  };
  const teken = (a, nieuwLabel) => {
    const st = lees(a), su = st.s[st.p - 1], sr = st.s[st.p];
    const u = a.querySelector("[data-cb-undo]"), r = a.querySelector("[data-cb-redo]");
    if (u) { u.disabled = !su; u.setAttribute("aria-label", "Ongedaan maken: " + (su ? su[1] : "niets")); }
    if (r) { r.disabled = !sr; r.setAttribute("aria-label", "Opnieuw: " + (sr ? sr[1] : "niets")); }
    const w = a.querySelector("[data-cb-wat]");
    if (w) {
      const t = "Ongedaan maken: " + (su ? su[1] : "niets");
      if (w.textContent !== t || nieuwLabel) { w.textContent = t; w.classList.remove(X + "nieuw"); void w.offsetWidth; w.classList.add(X + "nieuw"); }
      w.classList.toggle(X + "niets", !su);
    }
    a.querySelectorAll("[data-cb-veld]").forEach((v) => {
      let x = v.dataset.start;
      st.s.slice(0, st.p).forEach((s) => { if (s[0] === v.dataset.cbVeld) x = s[3]; });
      if (document.activeElement !== v) v.value = x;
    });
    const l = a.querySelector("[data-cb-lijst]");
    if (l) {
      // De focus blijft op dezelfde bediening van dezelfde stap, ook al tekent de lijst opnieuw.
      const f = document.activeElement, terug = l.contains(f) ? (f.dataset.cbNaar != null ? "naar=" + JSON.stringify(f.dataset.cbNaar) : f.dataset.cbKies != null ? "kies=" + JSON.stringify(f.dataset.cbKies) : "") : "";
      l.innerHTML = st.s.length ? st.s.map((s, i) => rij(s, i, st.p, st.k.has(i))).join("") : '<li class="' + N + 'leegstap">Nog geen wijzigingen in dit formulier.</li>';
      const n = terug && l.querySelector("[data-cb-" + terug + "]");
      if (n) n.focus({ preventScroll: true });
    }
    bulk(a);
    a.dataset.cbPos = String(st.p);
    plaats(a);
  };
  const plaats = (a) => {
    const m = a.querySelector("." + X + "markering"), l = a.querySelector("[data-cb-lijst]");
    if (!m || !l) return;
    const li = l.children[Math.max(0, lees(a).p - 1)];
    if (li && li.offsetHeight) a.style.setProperty("--cb-y", (li.offsetTop + li.offsetHeight / 2 - 6) + "px");
  };
  const marks = () => markApps || (markApps = [...document.querySelectorAll("." + X + "markering")].map((m) => m.closest("[data-cb]")));
  requestAnimationFrame(() => marks().forEach(plaats));
  addEventListener("resize", () => marks().forEach(plaats));
  const naar = (a, p) => {
    const st = lees(a);
    if (p < 0 || p > st.s.length || p === st.p) return;
    const terug = p < st.p, s = terug ? st.s[p] : st.s[p - 1];
    st.p = p; teken(a, true);
    meld(a, terug ? "Terug naar de stap: " + s[1] : "Stap opnieuw toepassen: " + s[1]);
  };
  const knopVan = (pop) => pop.closest("[data-cb]").querySelector("[aria-controls='" + pop.id + "']");
  // Bij sluiten gaat de focus naar de echte opener; is die verborgen (Geschiedenis in Meer acties op een smalle
  // balk), dan naar de knop van het menu waar hij in stond, en anders naar Meer acties.
  const terugNaar = (pop) => {
    const a = pop.closest("[data-cb]"), o = pop._cbOpener, k = knopVan(pop);
    if (zicht(o)) return o;
    const m = o && o.closest("[data-cb-pop]");
    if (m && zicht(knopVan(m))) return knopVan(m);
    if (zicht(k)) return k;
    const mk = a.querySelector("." + N + "mk");
    return zicht(mk) ? mk : null;
  };
  const sluit = (pop, focus) => {
    if (!pop || pop.hidden) return;
    pop.hidden = true;
    const a = pop.closest("[data-cb]"), k = knopVan(pop), o = pop._cbOpener;
    if (k) k.setAttribute("aria-expanded", "false");
    if (o && o !== k && o.hasAttribute("aria-expanded")) o.setAttribute("aria-expanded", "false");
    if (focus) { const d = terugNaar(pop); if (d) d.focus(); }
    pop._cbOpener = null;
    if (!a.querySelector("[data-cb-pop]:not([hidden])")) metOpen.delete(a);
  };
  const items = (pop) => [...pop.querySelectorAll("[role=menuitem]")].filter((m) => m.getAttribute("aria-disabled") !== "true" && m.offsetParent !== null);
  const open = (pop, focus, opener) => {
    const a = pop.closest("[data-cb]");
    a.querySelectorAll("[data-cb-pop]").forEach((p) => { if (p !== pop) sluit(p); });
    pop.hidden = false;
    metOpen.add(a);
    plaats(a);
    const k = knopVan(pop);
    pop._cbOpener = opener || k;
    if (k) k.setAttribute("aria-expanded", "true");
    if (opener && opener !== k && opener.hasAttribute("aria-expanded")) opener.setAttribute("aria-expanded", "true");
    if (focus) { const eerste = pop.getAttribute("role") === "dialog" ? pop : items(pop)[0]; if (eerste) eerste.focus(); }
  };
  const bewaard = (a) => {
    a.querySelectorAll("[data-cb-oktijd]").forEach((s) => { s.textContent = "Opgeslagen om " + tijd(); });
    a.classList.add(X + "bewaard");
    clearTimeout(a._cbOk);
    a._cbOk = setTimeout(() => a.classList.remove(X + "bewaard"), 3000);
  };
  const vormWissel = (a, k) => {
    const nu = !a.querySelector("[data-cb-formdeel]").hidden;
    a.querySelectorAll("[data-cb-formdeel]").forEach((e) => { e.hidden = nu; });
    a.querySelectorAll("[data-cb-geenformdeel]").forEach((e) => { e.hidden = !nu; });
    const b = a.querySelector("[data-cb-bewaar]");
    if (b) { if (nu) b.setAttribute("aria-disabled", "true"); else b.removeAttribute("aria-disabled"); }
    const v = a.querySelector("[data-cb-voet]");
    if (v) v.textContent = (nu ? "Er is geen formulier open dat u kunt bewaren." : "Actief formulier: Bedrijfsgegevens") + " · Exporteer het document of de administratie als bestand.";
    const t = a.querySelector("." + N + "titel b");
    if (t) t.textContent = nu ? "Dashboard" : "Bedrijfsgegevens";
    if (k) { k.textContent = nu ? "Formulier openen" : "Formulier sluiten"; k.setAttribute("aria-pressed", String(!nu)); }
    meld(a, nu ? "Geen formulier: alleen Bestand, Uitleg, Afdrukken en Hulp blijven in de balk." : "Formulier Bedrijfsgegevens geopend: ongedaan maken, opnieuw en geschiedenis staan in de balk.");
  };
  const actie = (a, w, bron) => {
    const geen = a.querySelector("[data-cb-formdeel]").hidden;
    const t = {
      bewaren: geen ? "Er is geen formulier open dat u kunt bewaren." : "Opgeslagen om " + tijd() + ".",
      bewarenals: "Voorbeeld: Bewaren als… exporteert het document of de administratie als bestand.",
      openen: "Voorbeeld: Openen… gaat naar het importeren van gegevens.",
      nieuw: "Voorbeeld: hier start Nieuwe administratie.",
      afdrukken: "Voorbeeld: Afdrukken opent het afdrukvenster van de browser; er wordt niets verzonden.",
      uitleg: "Voorbeeld: hier opent het hulppaneel met uitleg over deze pagina.",
      hulp: "Voorbeeld: deze link opent Hulp met de begrippen.",
    }[w];
    if (w === "geschiedenis") { const g = a.querySelector("." + N + "ges"); if (g) open(g, true, bron); return; }
    if (w === "bewaren" && !geen) bewaard(a);
    if (t) meld(a, t);
  };
  const reset = (a) => {
    staten.delete(a);
    a.querySelectorAll("[data-cb-pop]").forEach((p) => {
      p.hidden = !p.hasAttribute("data-cb-rust");
      p._cbOpener = null;
      const k = knopVan(p); if (k) k.setAttribute("aria-expanded", String(!p.hidden));
      if (!p.hidden) metOpen.add(a);
    });
    const gm = a.querySelector("[data-cb-gesmeld]"); if (gm) gm.textContent = "";
    if (a.querySelector("[data-cb-formdeel]").hidden) vormWissel(a, a.querySelector("[data-cb-formwissel]"));
    teken(a, true);
  };
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-cb]");
    if (!a) return;
    const mk = e.target.closest("[data-cb-menuknop]");
    if (mk) { const p = document.getElementById(mk.getAttribute("aria-controls")); if (p) (p.hidden ? open(p, true, mk) : sluit(p)); return; }
    const g = e.target.closest("[data-cb-ges]");
    if (g) { const p = document.getElementById(g.getAttribute("aria-controls")); if (p) (p.hidden ? open(p, true, g) : sluit(p)); return; }
    const sl = e.target.closest("[data-cb-sluit]");
    if (sl) { sluit(sl.closest("[data-cb-pop]"), true); return; }
    const u = e.target.closest("[data-cb-undo]"); if (u) { naar(a, lees(a).p - 1); return; }
    const r = e.target.closest("[data-cb-redo]"); if (r) { naar(a, lees(a).p + 1); return; }
    const n = e.target.closest("[data-cb-naar]");
    if (n) { const i = Number(n.dataset.cbNaar); const gm = a.querySelector("[data-cb-gesmeld]"); if (gm) gm.textContent = ""; naar(a, i < lees(a).p ? i : i + 1); return; }
    const bk = e.target.closest("[data-cb-bulk]");
    if (bk && !bk.disabled) {
      // Zoals maakOngedaan en maakOpnieuw in GeschiedenisPaneel.tsx: de geschiedenis is één lijn.
      const st = lees(a), g = [...st.k], terug = bk.dataset.cbBulk === "undo";
      const doel = terug ? Math.min(...g.filter((i) => i < st.p)) : Math.max(...g.filter((i) => i >= st.p)) + 1;
      st.k = new Set();
      naar(a, doel);
      teken(a);
      const gm = a.querySelector("[data-cb-gesmeld]");
      if (gm) gm.textContent = terug ? "De geselecteerde stappen zijn ongedaan gemaakt." : "De geselecteerde stappen zijn opnieuw toegepast.";
      const pop = bk.closest("[data-cb-pop]"); if (pop) pop.focus({ preventScroll: true });
      return;
    }
    const fw = e.target.closest("[data-cb-formwissel]"); if (fw) { vormWissel(a, fw); return; }
    const tt = e.target.closest("[data-cb-toetsen]");
    if (tt) { const aan = tt.getAttribute("aria-pressed") !== "true"; tt.setAttribute("aria-pressed", String(aan)); a.classList.toggle(X + "toon", aan); if (!aan) metToon.delete(a); return; }
    const ac = e.target.closest("[data-cb-actie]");
    if (ac) {
      e.preventDefault();
      if (ac.getAttribute("aria-disabled") === "true") return;
      const pop = ac.closest("[data-cb-pop]");
      if (pop && ac.dataset.cbActie !== "geschiedenis") sluit(pop, true);
      else if (pop) sluit(pop);
      actie(a, ac.dataset.cbActie, ac);
    }
  });
  document.addEventListener("pointerdown", (e) => {
    if (!metOpen.size) return;
    [...metOpen].forEach((a) => a.querySelectorAll("[data-cb-pop]:not([hidden])").forEach((p) => {
      const k = knopVan(p), o = p._cbOpener;
      if (p.contains(e.target) || (k && k.contains(e.target)) || (o && o.contains(e.target))) return;
      sluit(p);
    }));
  });
  document.addEventListener("focusout", (e) => {
    const pop = e.target.closest && e.target.closest("[data-cb-pop]");
    const naarEl = e.relatedTarget;
    if (!pop || pop.hidden || !pop.querySelector("[role=menu]") || !naarEl) return;
    const k = knopVan(pop);
    if (pop.contains(naarEl) || (k && k.contains(naarEl))) return;
    sluit(pop);
  });
  document.addEventListener("change", (e) => {
    const kv = e.target.closest("[data-cb-kies]");
    if (kv) { const a = kv.closest("[data-cb]"), st = lees(a), i = Number(kv.dataset.cbKies); if (kv.checked) st.k.add(i); else st.k.delete(i); bulk(a); return; }
    const v = e.target.closest("[data-cb-veld]");
    if (!v) return;
    const a = v.closest("[data-cb]"), st = lees(a);
    let oud = v.dataset.start;
    st.s.slice(0, st.p).forEach((s) => { if (s[0] === v.dataset.cbVeld) oud = s[3]; });
    if (oud === v.value) return;
    st.s = st.s.slice(0, st.p);
    st.k = new Set();
    st.s.push([v.dataset.cbVeld, v.dataset.label, oud, v.value, stempel()]);
    st.p = st.s.length;
    teken(a, true);
  });
  document.addEventListener("keydown", (e) => {
    const a = e.target.closest && e.target.closest("[data-cb]");
    if (!a) return;
    if (e.key === "Control" && a.querySelector("." + X + "kbd")) { a.classList.add(X + "toon"); metToon.add(a); }
    const pop = e.target.closest("[data-cb-pop]");
    const mkn = e.target.closest("[data-cb-menuknop]");
    if (mkn && e.key === "ArrowDown") { e.preventDefault(); const p = document.getElementById(mkn.getAttribute("aria-controls")); if (p) open(p, true, mkn); return; }
    // Zoals Radix DropdownMenu (modaal): Tab blijft in het menu; Escape of een keuze sluit het.
    if (pop && !pop.hidden && pop.querySelector("[role=menu]") && e.key === "Tab") { e.preventDefault(); return; }
    if (e.key === "Escape") {
      const open = pop && !pop.hidden ? pop : a.querySelector("[data-cb-pop]:not([hidden])");
      if (open) { e.preventDefault(); sluit(open, true); }
      return;
    }
    if (pop && pop.querySelector("[role=menu]") && /^(ArrowDown|ArrowUp|Home|End)$/.test(e.key)) {
      e.preventDefault();
      const l = items(pop), i = l.indexOf(document.activeElement);
      const j = e.key === "Home" ? 0 : e.key === "End" ? l.length - 1 : e.key === "ArrowDown" ? (i + 1) % l.length : (i - 1 + l.length) % l.length;
      if (l[j]) l[j].focus();
      return;
    }
    if (!pop && e.target.closest("[data-cb-balk]") && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
      const l = [...a.querySelectorAll("[data-cb-tb]")].filter((k) => !k.disabled && k.offsetParent !== null);
      const i = l.indexOf(document.activeElement);
      if (i < 0) return;
      e.preventDefault();
      l[(i + (e.key === "ArrowRight" ? 1 : l.length - 1)) % l.length].focus();
      return;
    }
    if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
    const t = e.key.toLowerCase();
    const inVeld = e.target.closest("input, textarea, select");
    if (t === "s") { e.preventDefault(); actie(a, e.shiftKey ? "bewarenals" : "bewaren"); }
    else if (t === "o") { e.preventDefault(); actie(a, "openen"); }
    else if (!inVeld && t === "z") { e.preventDefault(); naar(a, lees(a).p + (e.shiftKey ? 1 : -1)); }
    else if (!inVeld && t === "y") { e.preventDefault(); naar(a, lees(a).p + 1); }
  });
  document.addEventListener("keyup", (e) => {
    if (e.key !== "Control") return;
    metToon.forEach((a) => {
      const k = a.querySelector("[data-cb-toetsen]");
      if (!k || k.getAttribute("aria-pressed") !== "true") { a.classList.remove(X + "toon"); metToon.delete(a); }
    });
  });
  document.addEventListener("scroll", (e) => {
    const s = e.target;
    if (!s.matches || !s.matches("[data-cb-scroll]")) return;
    s.closest("[data-cb]").classList.toggle(X + "los", s.scrollTop > 4);
  }, true);
  document.addEventListener("im-herspeel", (e) => {
    const fig = e.target.closest ? e.target.closest("figure") || e.target : e.target;
    const a = fig.querySelector && fig.querySelector("[data-cb]");
    if (!a) return;
    reset(a);
    if (a.classList.contains(X + "v5")) setTimeout(() => bewaard(a), 250);
    const s = a.querySelector("[data-cb-scroll]");
    if (s) { s.scrollTop = 0; setTimeout(() => s.scrollTo({ top: 140, behavior: "smooth" }), 300); }
  });
})();`;

const st3 = [S_NAAM, S_PLAATS];
const st5 = [S_NAAM, S_PLAATS, S_POST];

export const sectie = {
  titel: "Commandobalk",
  kandidaat: false,
  bronbestand: "apps/web/src/app/Frame.tsx",
  exports: ["BestandMenu", "FormulierWerkbalk"],
  doel: "De balk direct onder de bovenbalk met het menu *Bestand* (Bewaren, Bewaren als…, Openen…, Nieuwe administratie, Afdrukken, met sneltoetsen), ongedaan maken, opnieuw en de geschiedenis van het open formulier, en rechts de link Hulp; de compacte uitlegknop en de globale afdrukknop staan sinds 26-11-2026 in de bovenbalk (BOVENBALK-KNOPPEN-1, ontwerp 252). De balk staat op elk scherm, zodat Bestand nooit zoek is; de formulierknoppen verschijnen alleen als een formulier ze met `useFormulierWerkbalk` registreert, en de balk is `inert` zolang het navigatiemenu open is. Ongedaan maken geldt voor het formulier, nooit voor een geboekte post: correcties lopen als wijzigingsboeking (I4). Afdrukken in het menu is `window.print()`, geen verzenden. Gebruik het voor acties op het hele scherm; de bovenbalk (merk, administratie, zoeken, meldingen, schermknoppen), de tabelhulp (`TabelWerkbalk` voor één tabel) en de knoppengroep zijn andere onderdelen. Het bestaat maar één keer en staat niet in packages/ui: de balk zelf staat in apps/web/src/app/Frame.tsx rond regel 816 (`data-weergave=\"commandobalk\"`), het menu in apps/web/src/app/BestandMenu.tsx en de formulierknoppen in apps/web/src/app/formulierWerkbalk.tsx (eigen telling met grep: 1 bestand plaatst de balk, 2 formulieren registreren knoppen: apps/web/src/paginas/BedrijfsgegevensKaart.tsx en apps/web/src/paginas/RelatiesPagina.tsx). Het pictogram `Undo2` staat daarnaast in 18 andere bestanden (eigen telling: 19 met formulierWerkbalk.tsx zelf), onder meer voor crediteren in apps/web/src/paginas/FactuurPagina.tsx en een tegenboeking in apps/web/src/paginas/JournaalPagina.tsx; dat is geen ongedaan maken in een formulier.",
  props: [
    ["onNieuweAdministratie", "() => void (optioneel)", "Prop van `BestandMenu`. Zonder deze prop ontbreekt het item *Nieuwe administratie* in het menu."],
    ["(geen props)", "—", "`FormulierWerkbalk` heeft geen props: hij leest de stand van het actieve formulier met `useActieveFormulierWerkbalk()` en tekent niets als er geen formulier is."],
    ["id", "string", "Veld van `FormulierWerkbalkStand` (via `useFormulierWerkbalk`): stabiele naam; het laatst geregistreerde formulier is het actieve."],
    ["undo, redo", "() => void", "Ongedaan maken en opnieuw van het formulier; de knoppen roepen ze aan."],
    ["kanUndo, kanRedo", "boolean", "Of de knoppen aan staan; anders `disabled`."],
    ["undoLabel, redoLabel", "string | null (optioneel)", "Naam van de stap (het veldlabel); de knop heet dan 'Ongedaan maken: Plaats'. Zonder stap: 'Ongedaan maken: niets'."],
    ["geschiedenis", "() => ReactNode", "Inhoud van het geschiedenispaneel; wordt pas aangeroepen als de gebruiker het opent (nu `GeschiedenisPaneel`)."],
    ["geschiedenisSleutel", "string", "Verandert mee met de geschiedenis, zodat de balk opnieuw tekent; alleen een echte wijziging meldt zich."],
    ["inert (Frame)", "boolean", "Geen prop maar de stand `navOpen` van `Frame`: de hele balk is onbereikbaar zolang het navigatiemenu open is."],
  ],
  staten: [
    staat(
      "Geen formulier (desktop en telefoon)",
      vol(`${app("nw-commandobalk-s1", { form: false })}${app("nw-commandobalk-s1t", { form: false, tel: true })}`),
      "Op een scherm zonder formulier staan alleen *Bestand* en de link *Hulp*; *Uitleg* en *Scherm afdrukken* staan sinds 26-11-2026 in de bovenbalk (BOVENBALK-KNOPPEN-1). De scheidingslijn na Bestand blijft staan, zoals in Frame.tsx (daar vanaf `sm`). In het menu is *Bewaren* uit en de voet zegt dat er geen formulier open is. Onder: de telefoonvorm, met pictogramknoppen van 44 px en de minder belangrijke acties achter *Meer acties* (voorstel; de huidige balk verbergt op smalle schermen alleen labels en loopt dan door op een tweede regel).",
    ),
    staat(
      "Formulier zonder wijzigingen",
      vol(app("nw-commandobalk-s2")),
      "Een formulier heeft zich geregistreerd: ongedaan maken, opnieuw en *Geschiedenis* verschijnen na een scheidingslijn. Zonder wijziging zijn ongedaan maken en opnieuw uit (`disabled`, naam 'Ongedaan maken: niets'). Wijzig een veld en verlaat het: de knop gaat aan. Voorstel: een uitgezette knop is hier ook half doorzichtig, omdat `--on-disabled` in de tokens gelijk is aan `--on-surface-variant` (#444653) en uit en aan anders dezelfde kleur hebben; het product heeft dat tweede signaal nog niet.",
    ),
    staat(
      "Na een wijziging",
      vol(app("nw-commandobalk-s3", { stappen: st3, pos: 2 })),
      "Ongedaan maken staat aan en heet naar de laatste stap ('Ongedaan maken: Plaats'); opnieuw staat aan zodra er een stap is teruggedraaid. Werkt met de knoppen en met Ctrl+Z en Ctrl+Y buiten een tekstveld. Het geldt alleen voor het formulier; een geboekte post corrigeert u met een wijzigingsboeking (I4).",
    ),
    staat(
      "Bestand-menu open",
      vol(app("nw-commandobalk-s4", { stappen: st3, pos: 2, menuOpen: true })),
      "Het menu met de sneltoetsen in `kbd`: Bewaren (Ctrl+S), Bewaren als… (Ctrl+Shift+S), Openen… (Ctrl+O), Nieuwe administratie en Afdrukken; onderaan het actieve formulier. Pijl omlaag, Enter of spatie op *Bestand* opent het menu op het eerste item; pijltoetsen lopen door de items; Tab blijft in het menu, zoals het modale `DropdownMenu` van Radix; Escape sluit en zet de focus terug op *Bestand*. Klik op een item: het voorbeeld meldt alleen wat er zou gebeuren.",
    ),
    staat(
      "Geschiedenispaneel open",
      vol(app("nw-commandobalk-s5", { stappen: st5, pos: 2, gesOpen: true })),
      "Het paneel (`role=dialog`) opent onder de balk aan de rechterkant met de stappen van deze sessie en de bewaarde versies, opgebouwd zoals `GeschiedenisPaneel`: per stap een selectievakje met het label, de tijd en een knop. Een teruggedraaide stap is doorgestreept; *Toepassen* zet hem terug, *Terug naar hier* draait deze stap en alle latere stappen terug. Kies stappen en gebruik *Geselecteerde ongedaan maken* of *Geselecteerde opnieuw toepassen*; de geschiedenis is één lijn. Escape of *Sluiten* zet de focus terug op de knop waarmee het paneel openging (op een smalle balk: *Meer acties*).",
    ),
  ],
  verbeterpunten: [
    "Voorstel: de balk naar packages/ui als `Commandobalk` met de vakken *bestand*, *formulier* en *acties*, zodat de schil van de desktop en van een toekomstige cloudweergave dezelfde balk tonen in plaats van markup in Frame.tsx.",
    "Voorstel: op smalle schermen een overloopmenu *Meer acties* in plaats van een tweede regel (de balk heeft nu `flex-wrap`), en `role=\"toolbar\"` met pijltoetsen tussen de knoppen; nu is het een losse `div` zonder naam.",
    "Voorstel: *Opgeslagen om …* op de plek van Bestand bevestigen (familie geslaagd) in plaats van de losse mededeling rechtsonder, en het geschiedenispaneel aan zijn knop verankeren in plaats van vast op `top-28`.",
  ],
};

export const varianten = [
  variant(
    "Overlays uit hun knop",
    vol(app("im-x-commandobalk-1", { klasse: X + "v1", stappen: st3, pos: 2, menuOpen: true })),
    "Het menu Bestand groeit in 200 ms uit de hoek van zijn knop (vervagen en 4% schaal), *Meer acties* uit de rechterhoek en het geschiedenispaneel in 240 ms uit de kant van zijn knop. Sluiten is direct. Eén principe voor alle overlays van de balk, rustig genoeg voor een balk die men de hele dag gebruikt.",
  ),
  variant(
    "Ongedaan maken vloeit aan",
    vol(app("im-x-commandobalk-2", { klasse: X + "v2", stappen: [S_PLAATS], pos: 1, wat: true })),
    "Ongedaan maken en opnieuw vloeien in 200 ms van grijs naar blauw zodra er iets te doen is, en naast de knop staat welke stap hij terugdraait ('Ongedaan maken: Plaats'); bij een nieuwe stap vloeit de tekst op dezelfde plek over. Op smallere balken verdwijnt de tekst en blijft hij de naam van de knop. Probeer de knoppen of wijzig een veld.",
  ),
  variant(
    "Formulierknoppen schuiven in met lichtlijn",
    vol(app("im-x-commandobalk-3", { klasse: X + "v3", stappen: st3, pos: 2, extra: `<div class="${N}rij"><button type="button" class="btn btn-secondary" data-cb-formwissel aria-pressed="true">Formulier sluiten</button></div>` })),
    "Decoratief accent: als een formulier zich registreert, tekent de scheidingslijn zich en schuiven de drie formulierknoppen getrapt in (samen 300 ms), terwijl één zachte blauwe lichtlijn eenmaal langs de onderrand gaat. Bij sluiten verdwijnen ze direct. Alleen op een rijke plek en hoogstens één keer per scherm (budgetregel 3).",
  ),
  variant(
    "Balk komt los bij scrollen",
    vol(app("im-x-commandobalk-4", { klasse: X + "v4", stappen: st3, pos: 2, scroll: true, lang: true, extra: `<div class="${N}leeg" aria-hidden="true" style="margin-top:14px"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>` })),
    "In rust ligt de balk vlak op de pagina. Scrolt de inhoud eronder, dan krijgt de balk in 200 ms een zachte schaduw en een vleug blauw, zodat zichtbaar is dat hij blijft staan; terug bovenaan is hij weer vlak. *Opnieuw afspelen* scrolt het voorbeeld een stukje.",
  ),
  variant(
    "Bewaren wordt een vinkje",
    vol(app("im-x-commandobalk-5", { klasse: X + "v5", stappen: st3, pos: 2, ok: true })),
    "Bewaren (via Bestand of Ctrl+S) bevestigt op de plek van Bestand: een vinkje tekent zich met 'Opgeslagen om 14:32' en na drie seconden staat Bestand er weer. De live-regio zegt hetzelfde. Op de telefoon blijft alleen het vinkje over. Er wordt alleen bewaard, niets verzonden of geboekt.",
  ),
  variant(
    "Telefoon: overloopblad van onderen",
    vol(app("im-x-commandobalk-6", { klasse: X + "v6", tel: true, stappen: st3, pos: 2, meerOpen: true, sheet: true })),
    "Op de telefoon (kader tot 360 px breed) blijven Bestand, ongedaan maken, opnieuw en Geschiedenis als knoppen van 44 px; onder 300 px breed verhuist ook Geschiedenis naar het blad. *Meer acties* schuift in 260 ms als blad met handgreep van onderen in, met Uitleg, Afdrukken en Hulp op duimhoogte. Escape of een tik buiten het blad sluit het.",
  ),
  variant(
    "Telefoon: geschiedenis als stappenlijn",
    vol(app("im-x-commandobalk-7", { klasse: X + "v7", tel: true, stappen: st5, pos: 2, gesOpen: true, markering: true })),
    "De geschiedenis vult op de telefoon het scherm onder de balk als een lijn met stappen. De stip staat bij de huidige stap en glijdt in 240 ms mee bij ongedaan maken, opnieuw, *Terug naar hier* of *Toepassen*, zodat zichtbaar is waar u bent. Teruggedraaide stappen zijn doorgestreept, zoals in het product.",
  ),
  variant(
    "Sneltoetsen in beeld",
    vol(app("im-x-commandobalk-8", { klasse: `${X}v8 ${X}toon`, stappen: st3, pos: 2, toetsen: true, extra: `<div class="${N}rij"><button type="button" class="btn btn-secondary" data-cb-toetsen aria-pressed="true">Sneltoetsen tonen</button></div>` })),
    "Houd Ctrl ingedrukt met de focus in de balk, of zet *Sneltoetsen tonen* aan voor aanraakschermen: onder ongedaan maken en opnieuw verschijnen Ctrl+Z en Ctrl+Y zonder beweging. Die knoppen dragen dezelfde toetsen in `aria-keyshortcuts`, zodat ook een schermlezer ze noemt. Ctrl+S bewaart en opent Bestand niet; die toets staat daarom in het menu bij *Bewaren*.",
  ),
];
