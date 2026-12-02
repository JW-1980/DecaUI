// Kandidaat-component Keuzerondjes (radiogroep). Ontwerp, geen implementatie in packages/ui (CLAUDE.md §2.1).
// Echte <fieldset>, <legend> en <input type="radio"> met label: pijltoetsen, Tab en schermlezer werken native.
import { variant, staat } from "../runtime.mjs";

const N = "nw-keuzerondjes-";
const X = "im-x-keuzerondjes-";
let teller = 0;

// Eén groep. opties: [waarde, label, beschrijving?, uitgeschakeld?]. `gekozen` is de waarde van de gekozen optie.
const kr = (legenda, opties, o = {}) => {
  const { gekozen = null, fout = "", cls = "", pre = N, hor = false, lab = "", voor = "", na = "", leg = "" } = o;
  const g = `${pre}g${++teller}`;
  const fid = fout ? `${g}-f` : "";
  const items = opties.map(([w, l, b, uit], i) => {
    const id = `${g}-${i + 1}`;
    return `<label class="${N}o ${uit ? N + "uit " : ""}${lab}" for="${id}"><input type="radio" id="${id}" name="${g}" value="${w}"${gekozen === w ? " checked" : ""}${uit ? " disabled" : ""}${b ? ` aria-describedby="${id}-b"` : ""}><span class="${N}cirkel" aria-hidden="true"><span class="${N}punt"></span></span><span class="${N}t"><span class="${N}l">${l}</span>${b ? `<span class="${N}uitklap"><small class="${N}b" id="${id}-b">${b}</small></span>` : ""}</span></label>`;
  }).join("");
  return `<fieldset class="${N}groep ${hor ? N + "hor " : ""}${cls}"${fid ? ` aria-describedby="${fid}"` : ""}><legend class="${leg}">${legenda}</legend>${voor}<div class="${N}lijst">${items}</div>${na}${fout ? `<p class="${N}fout" id="${fid}">${fout}</p>` : ""}</fieldset>`;
};

export const css = `
.${N}groep { min-width: 0; margin: 0; padding: 0; border: 0; }
.${N}groep legend { padding: 0; margin-bottom: 4px; font-size: .78rem; font-weight: 700; color: var(--on-surface-variant); text-transform: uppercase; letter-spacing: .04em; }
.${N}o { position: relative; display: flex; align-items: flex-start; gap: 12px; min-height: 44px; padding: 10px 6px; border-radius: 8px; color: var(--on-surface); cursor: pointer; overflow-wrap: anywhere; }
.${N}o input { position: absolute; left: 6px; top: 10px; width: 24px; height: 24px; margin: 0; opacity: 0; cursor: inherit; }
.${N}cirkel { position: relative; flex: none; display: grid; place-items: center; width: 24px; height: 24px; border: 2px solid var(--outline); border-radius: 50%; background: var(--surface-lowest); transition: border-color .18s, background-color .18s; }
.${N}punt { width: 12px; height: 12px; border-radius: 50%; background: var(--primary); transform: scale(0); transition: transform .2s cubic-bezier(.2,.8,.2,1); }
.${N}t { min-width: 0; flex: 1; display: block; padding-top: 1px; font-size: .95rem; line-height: 1.35; }
.${N}l { display: block; }
.${N}uitklap { display: block; }
.${N}b { display: block; margin-top: 2px; color: var(--on-surface-variant); font-size: .8rem; line-height: 1.35; }
.${N}o:hover input:not(:disabled) + .${N}cirkel { border-color: var(--primary); }
.${N}o input:checked + .${N}cirkel { border-color: var(--primary); }
.${N}o input:checked + .${N}cirkel .${N}punt { transform: scale(1); }
.${N}o input:focus-visible + .${N}cirkel, .${N}focus .${N}cirkel { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${N}uit { color: var(--on-disabled); cursor: not-allowed; }
.${N}uit .${N}cirkel { background: var(--disabled); border-color: var(--outline-variant); }
.${N}uit input:checked + .${N}cirkel .${N}punt { background: var(--outline); }
.${N}fout { margin: 4px 6px 0; color: var(--kritiek-tekst); font-size: .78rem; }
.${N}fout::before { content: "Let op: "; font-weight: 700; }
.${N}fouten .${N}cirkel { border-color: var(--error); background: var(--kritiek-vlak); }
.${N}hor .${N}lijst { display: flex; flex-wrap: wrap; column-gap: 20px; }
.${N}smal { max-width: 300px; padding: 6px; border: 1px dashed var(--outline-variant); border-radius: 8px; }
.${N}kader { max-width: 100%; border: 1px solid var(--outline-variant); border-radius: 10px; overflow: hidden; }
@media (prefers-reduced-motion: reduce) { .${N}cirkel, .${N}punt { transition: none; } }

/* ---- Varianten ---- */
.${X}vol { width: 100%; min-width: 0; }
.${X}vol .${N}groep { width: 100%; }
/* 1 glijdende markering */
.${X}glij .${N}lijst { position: relative; }
.${X}glij .${N}o { height: 48px; min-height: 48px; padding: 0 10px; align-items: center; position: relative; z-index: 1; }
.${X}glij .${N}o input { top: 12px; left: 10px; }
.${X}glij .${N}t { padding-top: 0; }
.${X}mark { position: absolute; left: 0; right: 0; top: 0; height: 48px; border-radius: 10px; background: linear-gradient(90deg, #dfe8ff, #eef3ff); border: 1px solid #b4c8f6; opacity: 0; transition: transform .38s cubic-bezier(.2,.8,.2,1), opacity .2s; }
.${X}glij:has(input:checked) .${X}mark { opacity: 1; }
.${X}glij:has(.${N}o:nth-of-type(2) input:checked) .${X}mark { transform: translateY(48px); }
.${X}glij:has(.${N}o:nth-of-type(3) input:checked) .${X}mark { transform: translateY(96px); }
.${X}glij:has(.${N}o:nth-of-type(4) input:checked) .${X}mark { transform: translateY(144px); }
/* 2 segmentbalk */
.${X}seg .${N}lijst { position: relative; display: grid; grid-template-columns: repeat(3, 1fr); padding: 4px; border-radius: 12px; background: var(--surface-container); }
.${X}seg .${N}o { position: relative; z-index: 1; justify-content: center; min-height: 44px; padding: 8px 4px; text-align: center; border-radius: 9px; font-weight: 600; color: var(--on-surface-variant); transition: color .25s; }
.${X}seg .${N}o input { inset: 0; left: 0; top: 0; width: 100%; height: 100%; }
.${X}seg .${N}cirkel { display: none; }
.${X}seg .${N}t { flex: none; padding: 0; }
.${X}seg .${N}o:has(input:checked) { color: var(--primary); }
.${X}seg .${N}o:has(input:focus-visible) { outline: 3px solid var(--secondary); outline-offset: 0; }
.${X}dim { position: absolute; z-index: 0; top: 4px; bottom: 4px; left: 4px; width: calc((100% - 8px) / 3); border-radius: 9px; background: var(--surface-lowest); box-shadow: 0 1px 3px rgba(0,40,142,.18); opacity: 0; transition: transform .35s cubic-bezier(.2,.8,.2,1), opacity .2s; }
.${X}seg:has(input:checked) .${X}dim { opacity: 1; }
.${X}seg:has(.${N}o:nth-of-type(2) input:checked) .${X}dim { transform: translateX(100%); }
.${X}seg:has(.${N}o:nth-of-type(3) input:checked) .${X}dim { transform: translateX(200%); }
/* 3 rimpel */
.${X}rim .${N}cirkel::after { content: ""; position: absolute; inset: -2px; border-radius: 50%; border: 2px solid #7fa3f5; opacity: 0; pointer-events: none; }
.${X}rim input:checked + .${N}cirkel::after { animation: ${X}rim .8s cubic-bezier(.25,.6,.35,1) both; }
.${X}rim input:checked + .${N}cirkel::before { content: ""; position: absolute; inset: -2px; border-radius: 50%; border: 2px solid #7fa3f5; opacity: 0; animation: ${X}rim .8s cubic-bezier(.25,.6,.35,1) .18s both; }
@keyframes ${X}rim { 0% { opacity: .85; transform: scale(1); } 100% { opacity: 0; transform: scale(2.3); } }
/* 4 kaartkeuze met glans */
.${X}kaarten .${N}lijst { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr)); gap: 8px; }
.${X}kaarten .${N}o { position: relative; overflow: hidden; isolation: isolate; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface-lowest); transition: border-color .25s; }
.${X}kaarten .${N}o::before { content: ""; position: absolute; inset: 0; z-index: -1; background: linear-gradient(135deg, #dfe8ff, #f3f6ff); opacity: 0; transition: opacity .35s; }
.${X}kaarten .${N}o::after { content: ""; position: absolute; inset: 0; z-index: -1; background: radial-gradient(circle 80px at var(--mx) var(--my), rgba(49,107,243,.14), transparent); opacity: 0; transition: opacity .25s; }
.${X}kaarten .${N}o:hover::after { opacity: 1; }
.${X}kaarten .${N}o:has(input:checked) { border-color: #6f93ec; }
.${X}kaarten .${N}o:has(input:checked)::before { opacity: 1; }
.${X}kaarten .${N}o:has(input:focus-visible) { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${X}kaarten .${N}l { font-weight: 700; }
.${X}kaarten .${N}o input { top: 12px; left: 12px; }
/* 5 schaal met vullijn */
.${X}schaal .${N}lijst { position: relative; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); padding-top: 4px; }
.${X}schaal .${N}o { flex-direction: column; align-items: center; gap: 8px; padding: 0 2px 8px; text-align: center; font-size: .8rem; min-height: 64px; }
.${X}schaal .${N}o input { left: 50%; margin-left: -12px; top: 0; }
.${X}schaal .${N}cirkel { position: relative; z-index: 1; }
.${X}schaal .${N}t { flex: none; font-size: .8rem; }
.${X}schaal .${N}o:has(input:checked) { color: var(--primary); font-weight: 700; }
.${X}spoor, .${X}vullijn { position: absolute; left: 12.5%; width: 75%; top: 15px; height: 2px; border-radius: 2px; }
.${X}spoor { background: var(--outline-variant); }
.${X}vullijn { background: var(--primary); transform: scaleX(0); transform-origin: left; transition: transform .4s cubic-bezier(.2,.8,.2,1); }
.${X}schaal:has(.${N}o:nth-of-type(2) input:checked) .${X}vullijn { transform: scaleX(.3333); }
.${X}schaal:has(.${N}o:nth-of-type(3) input:checked) .${X}vullijn { transform: scaleX(.6667); }
.${X}schaal:has(.${N}o:nth-of-type(4) input:checked) .${X}vullijn { transform: scaleX(1); }
.${X}schaal .${N}o:has(input:checked) .${N}cirkel { background: #eef3ff; }
/* 6 uitklappende toelichting */
.${X}uit .${N}uitklap { display: grid; grid-template-rows: 0fr; opacity: 0; transition: grid-template-rows .35s cubic-bezier(.2,.8,.2,1), opacity .25s; }
.${X}uit .${N}uitklap > small { overflow: hidden; min-height: 0; }
.${X}uit .${N}o:has(input:checked) .${N}uitklap, .${X}uit .${N}o:has(input:focus-visible) .${N}uitklap { grid-template-rows: 1fr; opacity: 1; }
.${X}uit .${N}o { border-radius: 10px; }
.${X}uit .${N}o:has(input:checked) { background: var(--surface-low); }
.${X}uit .${N}l { font-weight: 600; }
/* 7 live voorbeeld */
.${X}pan { display: none; margin-top: 10px; padding: 12px; border: 1px solid var(--info-rand); border-radius: 10px; background: var(--info-vlak); color: var(--info-tekst); font-size: .86rem; }
.${X}pan p { margin: 0 0 4px; }
.${X}pan strong { font-variant-numeric: tabular-nums; white-space: nowrap; }
.${X}live:has(.${N}o:nth-of-type(1) input:checked) .${X}pan-a, .${X}live:has(.${N}o:nth-of-type(2) input:checked) .${X}pan-b { display: block; animation: ${X}in .4s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
/* 8 tegels */
.${X}tegels .${N}lijst { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.${X}tegels .${N}o { position: relative; flex-direction: column; align-items: flex-start; gap: 6px; min-height: 84px; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface-lowest); transition: border-color .25s; }
.${X}tegels .${N}o input { inset: 0; left: 0; top: 0; width: 100%; height: 100%; }
.${X}tegels .${N}cirkel { position: absolute; top: 8px; right: 8px; width: 22px; height: 22px; border-radius: 50%; }
.${X}tegels .${N}punt { width: 10px; height: 10px; transition: transform .35s cubic-bezier(.3,1.6,.5,1); }
.${X}tegels .${N}o:has(input:checked) { border-color: var(--primary); background: linear-gradient(135deg, #eef3ff, #fff); }
.${X}tegels .${N}o:has(input:focus-visible) { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${X}tegels .${N}t { padding-right: 0; }
.${X}tegels .${N}o { overflow-wrap: normal; hyphens: manual; }
.${X}tegels .${N}l { font-size: .9rem; }
.${X}tegels .${N}l { font-weight: 700; }
.${X}ico { margin-bottom: 6px; display: grid; place-items: center; width: 32px; height: 32px; border-radius: 8px; background: var(--surface-container); color: var(--primary); font-weight: 700; font-size: .85rem; }
@media (prefers-reduced-motion: reduce) { .${X}mark, .${X}dim, .${X}vullijn, .${X}uit .${N}uitklap, .${X}kaarten .${N}o::before { transition: none; } .${X}pan { animation: none !important; } }
`;

const btwOpties = [["regel", "Btw per factuurregel afronden", "Elke regel wordt op hele centen afgerond (half naar boven), daarna opgeteld. Dit is de standaard."], ["totaal", "Btw op het factuurtotaal per tarief afronden", "Het totaal per tarief wordt één keer afgerond."]];

export const sectie = {
  titel: "Keuzerondjes",
  doel: "Een enkelvoudige keuze uit een kleine, vaste lijst met een echte radiogroep (`<fieldset>`, `<legend>`, `<input type=\"radio\">`). Nog geen component in packages/ui; nu los gebouwd in 53 bestanden (o.a. apps/web/src/paginas/SalarisAutoKaart.tsx, apps/mobiel/src/HubActies.tsx); `Keuzekaarten` dekt alleen de kaartvorm.",
  props: [
    ["legenda", "ReactNode", "Verplichte groepsnaam in `<legend>`; zonder legenda faalt het component in de ontwikkelmodus."],
    ["naam", "string", "Naam van de radiogroep; alle opties delen hem, zodat de pijltoetsen binnen de groep lopen."],
    ["opties", "{ waarde; label; beschrijving?; uitgeschakeld? }[]", "De keuzes; een beschrijving wordt met `aria-describedby` aan de optie gekoppeld."],
    ["waarde", "string | null", "Gekozen waarde (beheerd); `null` betekent: nog geen keuze."],
    ["onChange", "(waarde: string) => void", "Wordt aangeroepen bij klik, spatie of pijltoets."],
    ["richting", "'verticaal' | 'horizontaal'", "Standaard verticaal; horizontaal alleen bij korte labels en vanaf de `sm`-breedte, op een telefoon altijd onder elkaar."],
    ["fout", "string", "Foutmelding (*kies een optie*), gekoppeld aan de fieldset met `aria-describedby`."],
    ["Toetsenbord", "Tab, pijltoetsen, spatie", "Tab gaat de groep in en uit; pijlen verplaatsen keuze en focus; uitgeschakelde opties worden overgeslagen."],
  ],
  staten: [
    staat("Geen keuze", kr("Boekingsmethode", [["a", "Vier stappen"], ["b", "Netto op 2310"], ["c", "Zelf boeken"]]), "Alle rondjes leeg; de groep krijgt pas een stand na de eerste keuze. Tab zet de focus op de eerste optie."),
    staat("Gekozen", kr("Boekingsmethode", [["a", "Vier stappen"], ["b", "Netto op 2310"], ["c", "Zelf boeken"]], { gekozen: "b" }), "Gekozen: primaire rand en stip. De stand is ook aan de vorm te zien, niet alleen aan de kleur."),
    staat("Focus (toetsenbord)", kr("Boekingsmethode", [["a", "Vier stappen"], ["b", "Netto op 2310"]], { gekozen: "a", lab: "" }).replace(`class="${N}o `, `class="${N}o ${N}focus `), "Zichtbare ring van 3px rond het rondje; de focus zit op de echte input."),
    staat("Eén optie uitgeschakeld", kr("Betaalmethode", [["i", "iDEAL"], ["s", "SEPA-incasso", "", false], ["c", "Creditcard (niet beschikbaar)", "", true]], { gekozen: "i" }), "Uitgeschakelde optie is gedempt en wordt overgeslagen met de pijltoetsen; leg in het label uit waarom."),
    staat("Met fout", kr("Btw-regeling", [["n", "Normaal tarief"], ["k", "KOR-regeling"]], { fout: "Kies een btw-regeling om door te gaan; zonder keuze wordt de factuur niet opgemaakt.", cls: N + "fouten" }), "Rode rand plus tekst; de melding hangt aan de groep via `aria-describedby`."),
    staat("Met beschrijvingen", kr("Btw-afronding", btwOpties, { gekozen: "regel" }), "Elke optie heeft een korte uitleg die schermlezers voorlezen; de beschrijving wijzigt niet met de stand."),
    staat("Horizontaal (korte labels)", kr("Periode", [["m", "Maand"], ["k", "Kwartaal"], ["j", "Jaar"]], { gekozen: "k", hor: true }), "Naast elkaar en omlopend; op een telefoon worden de opties vanzelf onder elkaar gezet als ze niet passen."),
    staat("Smal scherm (320px)", `<div class="${N}smal">${kr("Aanslag over welk tijdvak", [["a", "Het hele boekjaar tot en met 31 december"], ["b", "Alleen het lopende kwartaal"]], { gekozen: "a" })}</div>`, "Lange labels breken af naast het rondje; de raakzone blijft minstens 44px hoog."),
  ],
  verbeterpunten: [
    "Eén component vervangt 53 losse bouwsels en bouwt op `veldgroep` voor legenda en foutkoppeling; `Keuzekaarten` kan erop terugvallen.",
    "Raakzone van 44px, zichtbare focus en pijltoetsgedrag zitten standaard in het component, niet per scherm.",
    "De toestand *geen keuze* en de foutmelding zijn expliciet ontworpen, zodat een verplichte keuze nooit stilzwijgend een standaardwaarde krijgt.",
  ],
};

const jv = (v) => `<div class="${X}vol">${v}</div>`;

export const varianten = [
  variant("Glijdende markering", jv(kr("Boekjaar", [["25", "2025"], ["26", "2026"], ["27", "2027"], ["28", "Eerder"]], { gekozen: "26", pre: X, cls: X + "glij", voor: "", na: "" }).replace(`<div class="${N}lijst">`, `<div class="${N}lijst"><span class="${X}mark" aria-hidden="true"></span>`)), "Een zachte blauwe markering glijdt van keuze naar keuze; zonder keuze is zij onzichtbaar en de rondjes blijven de bron van waarheid."),
  variant("Segmentbalk", jv(kr("Weergave", [["m", "Maand"], ["k", "Kwartaal"], ["j", "Jaar"]], { gekozen: "k", pre: X, cls: X + "seg" }).replace(`<div class="${N}lijst">`, `<div class="${N}lijst"><span class="${X}dim" aria-hidden="true"></span>`)), "Dezelfde radiogroep als gesegmenteerde balk; een witte pil schuift onder de gekozen optie en de pijltoetsen werken zoals bij gewone keuzerondjes."),
  variant("Rimpel", jv(kr("Aangiftetijdvak", [["m", "Per maand"], ["k", "Per kwartaal"], ["j", "Per jaar"]], { pre: X, cls: X + "rim" })), "Bij een keuze dijen twee dunne ringen uit het rondje en verdwijnen; er blijft geen beweging achter."),
  variant("Kaartkeuze met glans", jv(kr("Betaaltermijn", [["14", "14 dagen", "Vervalt 9 december 2026"], ["30", "30 dagen", "Vervalt 25 december 2026"], ["60", "60 dagen", "Vervalt 24 januari 2027"]], { gekozen: "30", pre: X, cls: X + "kaarten" }).replaceAll(`class="${N}o `, `data-im-spot class="${N}o `)), "Kaarten met een blauwe wasbeurt bij de keuze en een lichtvlek die de aanwijzer volgt; vanaf 320px staan de kaarten onder elkaar."),
  variant("Schaal met vullijn", jv(kr("Herinneringen", [["0", "Nooit"], ["1", "Week"], ["2", "14 dagen"], ["3", "Maand"]], { gekozen: "2", pre: X, cls: X + "schaal" }).replace(`<div class="${N}lijst">`, `<div class="${N}lijst"><span class="${X}spoor" aria-hidden="true"></span><span class="${X}vullijn" aria-hidden="true"></span>`)), "Een geordende reeks: de lijn vult tot de gekozen stap. Alleen voor opties met een volgorde."),
  variant("Uitklappende toelichting", jv(kr("Afschrijvingsmethode", [["l", "Lineair", "Elk jaar hetzelfde bedrag: aanschafwaarde min restwaarde, gedeeld door de looptijd."], ["d", "Degressief", "Hoger in de eerste jaren, lager daarna; de gebruiker legt het percentage vast."], ["g", "Geen afschrijving", "Alleen voor bijvoorbeeld grond; de boeking blijft een voorstel dat u bevestigt."]], { gekozen: "l", pre: X, cls: X + "uit" })), "Alleen de uitleg van de gekozen optie is uitgeklapt, ook bij focus; de uitleg blijft voor schermlezers gekoppeld."),
  variant("Live voorbeeld", jv(kr("Btw-afronding", btwOpties, { gekozen: "regel", pre: X, cls: X + "live", na: `<div class="${X}pan ${X}pan-a" aria-live="polite"><p>Voorbeeld: drie regels van €&nbsp;10,03 met 21% btw.</p><p>Per regel: 3 × €&nbsp;2,11 = <strong>€&nbsp;6,33</strong></p></div><div class="${X}pan ${X}pan-b" aria-live="polite"><p>Voorbeeld: drie regels van €&nbsp;10,03 met 21% btw.</p><p>Op het totaal: €&nbsp;30,09 × 21% = <strong>€&nbsp;6,32</strong></p></div>` })), "Onder de groep verschijnt een rekenvoorbeeld van de gekozen methode; de rekenkern bepaalt de cijfers en de keuze geldt per administratie."),
  variant("Tegels met vinkpunt", jv(kr("Rekeningtype", [["b", `<span class="${X}ico" aria-hidden="true">B</span>Bank`], ["k", `<span class="${X}ico" aria-hidden="true">K</span>Kas`], ["c", `<span class="${X}ico" aria-hidden="true">C</span>Creditcard`], ["s", `<span class="${X}ico" aria-hidden="true">S</span>Sparen`]], { gekozen: "b", pre: X, cls: X + "tegels" })), "Twee kolommen, ook op 320px: de gekozen tegel krijgt een primaire rand en het punt springt licht in; de hele tegel is het rondje."),
];
