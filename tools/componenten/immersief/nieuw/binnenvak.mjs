// Kandidaat-component Binnenvak (omlijnd blok binnen een kaart of formulier). Ontwerp, geen implementatie in packages/ui (CLAUDE.md §2.1).
import { variant, staat } from "../runtime.mjs";

const N = "nw-binnenvak-";
const X = "im-x-binnenvak-";

const ico = (p) => `<svg class="${N}ico" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${p}</svg>`;
const I = {
  doc: ico('<path d="M14 3H6v18h12V7zM14 3v4h4"/>'),
  bank: ico('<path d="M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>'),
  post: ico('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'),
  spark: ico('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>'),
};
const pijl = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 9l6 6 6-6"/></svg>`;

// Het binnenvak zelf. o: toon (omlijnd | licht | wit, wit alleen compact), compact, as (div | section | li), label (zet role=group), cls, extra
const vak = (inhoud, o = {}) => {
  const { toon = "omlijnd", compact = false, as = "div", label = "", cls = "", extra = "" } = o;
  const smal = compact || toon === "wit"; // wit is alleen toegestaan met compacte opvulling (12px); een breder wit vlak is Kaart compact
  const klassen = `${N}v ${N}${toon}${smal ? ` ${N}compact` : ""}${cls ? " " + cls : ""}`;
  const attr = ` lang="nl"${label ? ` role="group" aria-label="${label}"` : ""}${extra ? " " + extra : ""}`;
  return `<${as} class="${klassen}"${attr}>${inhoud}</${as}>`;
};
const kop = (titel, ic = "") => `<div class="${N}kop">${ic}<h4 class="${N}titel">${titel}</h4></div>`;

export const css = `
.${N}v { box-sizing: border-box; min-width: 0; max-width: 100%; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 8px; color: var(--on-surface); font-size: .9rem; line-height: 1.45; overflow-wrap: break-word; }
.${N}v > :first-child { margin-top: 0; }
.${N}v > :last-child { margin-bottom: 0; }
.${N}omlijnd { background: transparent; }
.${N}licht { background: var(--surface-low); }
.${N}wit { background: var(--surface-lowest); }
.${N}compact { padding: 12px; }
@media (min-width: 640px) { .${N}v:not(.${N}compact) { padding: 16px; } }
.${N}tel .${N}v:not(.${N}compact) { padding: 12px; }
.${N}kop { display: flex; align-items: flex-start; gap: 8px; min-width: 0; margin: 0 0 6px; }
.${N}ico { flex: none; margin-top: 1px; color: var(--primary); }
.${N}titel { margin: 0; min-width: 0; font-size: .95rem; font-weight: 700; line-height: 1.35; color: var(--on-surface); }
.${N}p { margin: 6px 0 0; }
.${N}muted { color: var(--on-surface-variant); }
.${N}rij { display: grid; gap: 10px; margin: 0; padding: 0; list-style: none; }

.${N}kader { display: grid; gap: 12px; min-width: 0; padding: 14px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
.${N}kader > .${N}titel { font-size: 1rem; }
.${N}twee { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); gap: 10px; }
.${N}tel { width: 100%; max-width: 320px; }
.${N}leeg { text-align: center; color: var(--on-surface-variant); padding-block: 18px; }
.${N}veld { display: flex; align-items: center; gap: 10px; min-height: 44px; margin: 0; cursor: pointer; }
.${N}veld input { flex: none; width: 20px; height: 20px; margin: 0; accent-color: var(--primary); }
.${N}veld input:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${N}bedrag { white-space: nowrap; font-variant-numeric: tabular-nums; font-weight: 600; }
.${N}rand { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 10px; }
.${N}btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-height: 44px; padding: 0 14px; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-weight: 600; cursor: pointer; transition: background-color .18s, border-color .18s; }
.${N}btn:hover { background: var(--surface-low); }
.${N}btn:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }

/* ---- Varianten ---- */
.${X}vol { width: 100%; min-width: 0; }
.${X}btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-height: 44px; padding: 0 14px; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-weight: 600; cursor: pointer; transition: background-color .2s, border-color .2s, color .2s; position: relative; }
.${X}btn:hover { background: var(--surface-low); }
.${X}btn:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }

/* 1 hoekmarkeringen die meegroeien bij markeren */
.${X}hoek .${N}v { --k: #6f93ec; --kl: 10px; position: relative; border-color: var(--outline-variant); background:
  linear-gradient(var(--k), var(--k)) top left / var(--kl) 2px no-repeat,
  linear-gradient(var(--k), var(--k)) top left / 2px var(--kl) no-repeat,
  linear-gradient(var(--k), var(--k)) top right / var(--kl) 2px no-repeat,
  linear-gradient(var(--k), var(--k)) top right / 2px var(--kl) no-repeat,
  linear-gradient(var(--k), var(--k)) bottom left / var(--kl) 2px no-repeat,
  linear-gradient(var(--k), var(--k)) bottom left / 2px var(--kl) no-repeat,
  linear-gradient(var(--k), var(--k)) bottom right / var(--kl) 2px no-repeat,
  linear-gradient(var(--k), var(--k)) bottom right / 2px var(--kl) no-repeat,
  var(--surface-lowest); transition: background-size .35s cubic-bezier(.2,.8,.2,1), border-color .25s; }
.${X}hoek .${N}v:has(button[aria-pressed="true"]) { --kl: 22px; --k: #316bf3; border-color: #9db8fa; background-color: #f5f8ff; }
.${X}hoek .${X}btn[aria-pressed="true"] { background: var(--surface-container); border-color: #6f93ec; }
.${X}hoek .${X}btn[aria-pressed="true"]::before { content: "\\2713"; font-weight: 700; }

/* 2 lichtrand die bij focus van kleur wisselt */
@property --im-x-binnenvak-c1 { syntax: "<color>"; inherits: false; initial-value: #d3def9; }
@property --im-x-binnenvak-c2 { syntax: "<color>"; inherits: false; initial-value: #eef3ff; }
.${X}rand .${N}v { border: 1.5px solid transparent; background: linear-gradient(var(--surface-lowest), var(--surface-lowest)) padding-box, linear-gradient(135deg, var(--im-x-binnenvak-c1), var(--im-x-binnenvak-c2) 55%, var(--im-x-binnenvak-c1)) border-box; transition: --im-x-binnenvak-c1 .45s, --im-x-binnenvak-c2 .45s; }
.${X}rand .${N}v:focus-within { --im-x-binnenvak-c1: #316bf3; --im-x-binnenvak-c2: #a9c0fb; }
.${X}rand label { display: block; margin: 0 0 6px; font-weight: 600; }
.${X}rand textarea { display: block; box-sizing: border-box; width: 100%; max-width: 100%; min-height: 72px; padding: 8px 10px; border: 1px solid var(--outline-variant); border-radius: 6px; background: var(--surface-lowest); color: var(--on-surface); font: inherit; resize: vertical; }
.${X}rand textarea:focus-visible { outline: 3px solid var(--secondary); outline-offset: 1px; }

/* 3 titel op de rand */
.${X}tr .${N}v { position: relative; margin-top: 12px; padding-top: 20px; background: var(--surface-lowest); border-color: var(--outline-variant); transition: border-color .3s; }
.${X}tr .${X}tr-titel { position: absolute; top: -13px; left: 10px; max-width: calc(100% - 20px); margin: 0; padding: 2px 10px; font-family: inherit; border: 1px solid var(--outline-variant); border-radius: 999px; background: var(--surface-lowest); color: var(--on-surface-variant); font-size: .8rem; font-weight: 700; line-height: 1.4; transition: color .3s, border-color .3s, background-color .3s; }
.${X}tr .${N}v:focus-within { border-color: #9db8fa; }
.${X}tr .${N}v:focus-within .${X}tr-titel { color: var(--primary); border-color: #9db8fa; background: #f5f8ff; }
.${X}tr label { display: block; margin: 0 0 4px; font-weight: 600; }
.${X}tr input { display: block; box-sizing: border-box; width: 100%; max-width: 100%; min-height: 44px; padding: 8px 10px; border: 1px solid var(--outline-variant); border-radius: 6px; background: var(--surface-lowest); color: var(--on-surface); font: inherit; }
.${X}tr input:focus-visible { outline: 3px solid var(--secondary); outline-offset: 1px; }

/* 4 lichtvlek die de aanwijzer volgt */
.${X}spot .${N}v { position: relative; overflow: hidden; isolation: isolate; background: var(--surface-lowest); transition: border-color .25s; }
.${X}spot .${N}v::before { content: ""; position: absolute; inset: 0 0 auto; height: 2px; background: linear-gradient(90deg, #6f93ec, #c9d6fb); }
.${X}spot .${N}v::after { content: ""; position: absolute; inset: 0; z-index: -1; opacity: 0; pointer-events: none; background: radial-gradient(180px circle at var(--mx) var(--my), rgba(49,107,243,.12), transparent 70%); transition: opacity .3s; }
.${X}spot .${N}v:hover, .${X}spot .${N}v:focus-within { border-color: #9db8fa; }
.${X}spot .${N}v:hover::after, .${X}spot .${N}v:focus-within::after { opacity: 1; }

/* 5 voorstel van de assistent: stippellijn wordt effen na akkoord */
.${X}ai .${N}v { border-style: dashed; border-color: #9db8fa; background: #f7f9ff; transition: border-color .3s, background-color .3s; }
.${X}ai .${N}v:has(button[aria-pressed="true"]) { border-style: solid; border-color: #6f93ec; background: var(--surface-low); }
.${X}label { display: inline-flex; align-items: center; gap: 6px; margin: 0 0 6px; padding: 2px 10px 2px 8px; border-radius: 999px; background: var(--surface-container); color: var(--primary); font-size: .78rem; font-weight: 700; }
.${X}status { margin: 8px 0 0; font-size: .85rem; color: var(--on-surface-variant); }
.${X}ai button[aria-pressed="true"] { background: var(--surface-container); border-color: #6f93ec; }
.${X}ai button[aria-pressed="true"]::before { content: "\\2713"; font-weight: 700; }
.${X}ai .${X}uit-aan { display: none; }
.${X}ai .${N}v:has(button[aria-pressed="true"]) .${X}uit-aan { display: inline; }
.${X}ai .${N}v:has(button[aria-pressed="true"]) .${X}uit-uit { display: none; }

/* 6 voortgangsrand bij een controlelijst */
.${X}vg .${N}v { position: relative; overflow: hidden; padding-top: 16px; }
.${X}balk { position: absolute; inset: 0 0 auto; height: 4px; background: var(--surface-container); }
.${X}balk::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, #0051d5, #6f93ec); transform-origin: left center; transform: scaleX(var(--p, 0)); transition: transform .45s cubic-bezier(.2,.8,.2,1); }
.${X}vg .${N}veld { min-height: 44px; }
.${X}tel-regel { margin: 4px 0 0; font-size: .85rem; color: var(--on-surface-variant); font-variant-numeric: tabular-nums; }

/* 7 stapel van binnenvakken die uitwaaiert */
.${X}stapel { position: relative; isolation: isolate; padding-bottom: 14px; }
.${X}stapel .${N}v { position: relative; z-index: 1; background: var(--surface-lowest); }
.${X}stapel::before, .${X}stapel::after { content: ""; position: absolute; inset: 0 0 14px; z-index: 0; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); transition: transform .4s cubic-bezier(.2,.8,.2,1); }
.${X}stapel::before { transform: translateY(6px) scale(.97); }
.${X}stapel::after { transform: translateY(12px) scale(.94); background: var(--surface-container); }
.${X}stapel:hover::before, .${X}stapel:focus-within::before { transform: translateY(9px) scale(.98) rotate(-.6deg); }
.${X}stapel:hover::after, .${X}stapel:focus-within::after { transform: translateY(17px) scale(.96) rotate(.6deg); }

/* 8 zijstreep bij markeren */
.${X}zs { display: grid; gap: 10px; margin: 0; padding: 0; list-style: none; }
.${X}zs .${N}v { position: relative; overflow: hidden; padding-left: 16px; background: var(--surface-lowest); transition: background-color .3s, border-color .3s; }
.${X}zs .${N}v::before { content: ""; position: absolute; inset: 0 auto 0 0; width: 4px; background: linear-gradient(180deg, #0051d5, #6f93ec); transform: scaleY(0); transform-origin: top center; transition: transform .4s cubic-bezier(.2,.8,.2,1); }
.${X}zs .${N}v:has(button[aria-pressed="true"]) { background: #f5f8ff; border-color: #9db8fa; }
.${X}zs .${N}v:has(button[aria-pressed="true"])::before { transform: scaleY(1); }
.${X}zs button[aria-pressed="true"] { background: var(--surface-container); border-color: #6f93ec; }
.${X}zs button[aria-pressed="true"]::before { content: "\\2713"; font-weight: 700; }

@media (prefers-reduced-motion: reduce) {
  .${X}hoek .${N}v, .${X}rand .${N}v, .${X}tr .${N}v, .${X}tr .${X}tr-titel, .${X}balk::after, .${X}stapel::before, .${X}stapel::after, .${X}zs .${N}v, .${X}zs .${N}v::before, .${X}ai .${N}v { transition: none; }
}
`;

export const js = `(() => {
  const tel = (e) => {
    const vak = e.target.closest && e.target.closest(".${X}vg");
    if (!vak || e.target.type !== "checkbox") return;
    const alle = vak.querySelectorAll('input[type="checkbox"]');
    const klaar = vak.querySelectorAll('input[type="checkbox"]:checked').length;
    const balk = vak.querySelector(".${X}balk");
    if (balk) balk.style.setProperty("--p", String(klaar / alle.length));
    const regel = vak.querySelector(".${X}tel-regel");
    if (regel) regel.textContent = klaar + " van " + alle.length + " punten gecontroleerd";
  };
  document.addEventListener("change", tel);
})();`;

const adres = `<p class="${N}p" style="margin-top:0">Voorbeeld Bouw B.V.<br>Kerkstraat 12<br>1234 AB Voorbeeldstad</p>`;
const lijstItem = (naam, datum, bedrag) => vak(`<div class="${N}rij-in ${N}rand"><strong>${naam}</strong><span class="${N}bedrag">${bedrag}</span></div><p class="${N}p ${N}muted">${datum}</p>`, { as: "li" });

export const sectie = {
  titel: "Binnenvak",
  doel: "Een omlijnd blok binnen een kaart of formulier om bij elkaar horende gegevens te groeperen, zonder statuskleur en zonder eigen positie. Nog geen component in packages/ui; nu bouwen 218 bestanden (440 plekken) het met losse klassen na, in zeven combinaties van rand, afronding en opvulling (o.a. apps/web/src/paginas/AccountPagina.tsx, IncassoKaarten.tsx, BankFactuurKoppeling.tsx). Het witte vlak met opvulling p-4 en afronding lg (59 plekken) is al `Kaart` met `padding=\"compact\"` en hoort daar te blijven; het binnenvak biedt wit daarom alleen compact (12px) aan.",
  props: [
    ["toon", "'omlijnd' | 'licht' | 'wit'", "Vulling van het vak: alleen een rand, een zachte vulling of een wit vlak. Standaard `omlijnd`. `wit` hoort alleen bij `opvulling=\"compact\"` (12px) en wordt anders geweigerd: een wit vlak met ruime opvulling is `Kaart` met `padding=\"compact\"`."],
    ["opvulling", "'compact' | 'standaard'", "Compact is altijd 12px; standaard is 12px op een smalle telefoon en 16px vanaf 640px (niet te combineren met `toon=\"wit\"`)."],
    ["titel", "ReactNode", "Optionele kop (`h4`) bovenin; het vak wordt dan een eigen onderdeel met kop."],
    ["icoon", "ReactNode", "Optioneel pictogram voor de titel, `aria-hidden`."],
    ["as", "'div' | 'section' | 'li'", "Het HTML-element. Gebruik `li` binnen een lijst en `section` alleen met een titel."],
    ["label", "string", "Zet `role=\"group\"` en `aria-label` voor een vak met bij elkaar horende velden zonder zichtbare titel."],
    ["children", "ReactNode", "De inhoud; lange woorden breken af en een bedrag blijft bij het euroteken samen."],
  ],
  staten: [
    staat("Omlijnd zonder vulling", vak(adres, { cls: "" }), "De eenvoudigste vorm: alleen de rand van 1px in de neutrale kleur; de kaart eromheen blijft de achtergrond bepalen."),
    staat("Licht gevuld", vak(`<p class="${N}p" style="margin-top:0">Betaalde facturen worden gekoppeld aan banktransacties. Controleer de voorstellen voordat u boekt.</p>`, { toon: "licht" }), "Een zachte vulling in de blauwe familie, voor uitleg of een bijzaak binnen een formulier; het vak krijgt geen statuskleur."),
    staat("Met titel en pictogram", vak(`${kop("Bijlage", I.doc)}<p class="${N}p ${N}muted" style="margin-top:0">factuur-2026-0142.pdf · 182 kB</p>`, { as: "section", toon: "wit" }), "Titel als `h4` met een pictogram dat alleen versiering is; de `section` krijgt zo zijn eigen kopniveau."),
    staat("Als groep met aria-label", vak(`<label class="${N}veld" for="nw-binnenvak-auto"><input type="checkbox" id="nw-binnenvak-auto" checked><span>Afschriften automatisch ophalen</span></label><p class="${N}p ${N}muted">Laatste import: 12 november 2026</p>`, { label: "Instellingen bankkoppeling" }), "Zonder zichtbare titel geeft `role=\"group\"` met `aria-label` aan welke velden bij elkaar horen; een schermlezer leest de naam voor bij het eerste veld."),
    staat("Leeg met korte tekst", vak(`<p class="${N}p ${N}leeg" style="margin:0">Nog geen bijlagen bij deze factuur.</p>`, { toon: "licht", cls: "" }), "Een leeg vak zegt kort wat er ontbreekt, in plaats van een leeg kader te tonen."),
    staat("Als lijstitem", `<ul class="${N}rij" aria-label="Aanmaningen">${lijstItem("Aanmaning 1 · Voorbeeld Bouw B.V.", "Verzonden op 3 november 2026", `€&nbsp;1.210,00`)}${lijstItem("Aanmaning 1 · Voorbeeld Groep", "Concept, nog niet verzonden", `€&nbsp;980,50`)}</ul>`, "Binnen een lijst is elk vak een `li` van een echte `ul`; het bedrag breekt niet af van het euroteken."),
    staat("Telefoonvorm (320px)", `<div class="${N}tel ${N}kader"><h4 class="${N}titel">Voorwaarden</h4>${vak(`${kop("Servicecontract", I.doc)}<p class="${N}p ${N}muted" style="margin-top:0">Jaarbedrag <span class="${N}bedrag">€&nbsp;1.210,00</span>, het bedrag blijft bij het euroteken.</p>`, { as: "section", toon: "licht" })}${vak(`<p class="${N}p" style="margin-top:0">Titel en inhoud stapelen onder elkaar; de opvulling is 12px.</p>`, {})}</div>`, "Op 320px is de opvulling 12px, titel en inhoud staan onder elkaar en de pagina scrolt niet opzij."),
  ],
  verbeterpunten: [
    "Eén component vervangt zeven klassencombinaties voor hetzelfde doel (rand, afronding, opvulling) in 218 bestanden en houdt de afronding en opvulling overal gelijk.",
    "`as`, `titel` en `label` leggen vast wanneer het vak een `li`, een `section` met kop of een `role=\"group\"` is, zodat de semantiek niet per scherm wordt bedacht.",
    "De grens met `Kaart` en `Melding` wordt vastgelegd: een wit vlak met opvulling p-4 is gewoon `Kaart` compact (het binnenvak kent wit alleen met 12px), en een vak met statuskleur is een melding. Keuze uit vakken loopt via `Keuzekaarten` en inklappen via de kandidaat `Uitklapper`; het binnenvak is alleen de laag eromheen.",
    "Voorstel: de lichte vulling gebruikt in dit voorbeeld de rand `outline-variant`, zoals het product nu (57 + 39 plekken), met een vaste afronding van 8px. De meest gebruikte vorm in het product is `rounded-md` (6px) met p-3 (125 plekken); die gaat met standaardiseren naar 8px, een bewuste keuze die de operator moet bevestigen.",
  ],
};

const kaderVoor = (inhoud) => `<div class="${X}vol">${inhoud}</div>`;

export const varianten = [
  variant(
    "Hoekmarkeringen",
    kaderVoor(`<div class="${X}hoek">${vak(`${kop("Rekening voor incasso", I.bank)}<p class="${N}p ${N}muted" style="margin-top:0">Het vak krijgt kleine hoekmarkeringen; bij markeren groeien ze.</p><p style="margin:10px 0 0"><button type="button" class="${X}btn" aria-pressed="false" data-im-wissel>Markeer voor controle</button></p>`, { as: "section", toon: "wit" })}</div>`),
    "De hoeken geven het vak een rustige, technische afwerking. Markeren laat de hoeken groeien en de vulling lichter blauw worden; de stand blijkt ook uit `aria-pressed` en het vinkje.",
  ),
  variant(
    "Lichtrand bij focus",
    kaderVoor(`<div class="${X}rand">${vak(`<label for="im-x-binnenvak-opm">Opmerking bij de boeking</label><textarea id="im-x-binnenvak-opm" rows="3">Gecontroleerd met de bankmutatie.</textarea>`, { toon: "wit" })}</div>`),
    "Een zachte verloopkleur op de rand in rust; zodra een veld in het vak focus krijgt, gaat de rand vloeiend naar een sterker blauw. Werkt met toetsenbord en tik.",
  ),
  variant(
    "Titel op de rand",
    kaderVoor(`<div class="${X}tr">${vak(`<h4 class="${X}tr-titel">Contactgegevens</h4><label for="im-x-binnenvak-cp">Contactpersoon</label><input type="text" id="im-x-binnenvak-cp" value="Voorbeeld Bouw B.V." autocomplete="off">`, { as: "section", toon: "wit" })}</div>`),
    "De titel zit als een label op de rand van het vak, zoals een `fieldset` met `legend` dat doet, en kleurt zacht blauw zodra een veld erin focus krijgt. Het vak blijft verder het gewone binnenvak; inklappen hoort bij de kandidaat `Uitklapper`.",
  ),
  variant(
    "Lichtvlek volgt de aanwijzer",
    kaderVoor(`<div class="${X}spot">${vak(`${kop("Openstaande factuur", I.doc)}<p class="${N}p ${N}muted" style="margin-top:0">Beweeg over het vak of tab naar de knop.</p><p style="margin:10px 0 0"><button type="button" class="${X}btn">Open factuur</button></p>`, { as: "section", extra: "data-im-spot" })}</div>`),
    "In rust een dun accent bovenaan; een zachte lichtvlek volgt de aanwijzer en verschijnt ook bij focus binnen het vak, zodat het ook zonder muis werkt. De knop is alleen een voorbeeld om focus te tonen en doet in de catalogus niets.",
  ),
  variant(
    "Voorstel van de assistent",
    kaderVoor(`<div class="${X}ai">${vak(`<span class="${X}label">${I.spark}Voorstel van de assistent</span><p class="${N}p" style="margin-top:0">Deze banktransactie lijkt bij de factuur van Voorbeeld Bouw B.V. te horen. De rekenkern bepaalt de bedragen.</p><p class="${X}status" role="status"><span class="${X}uit-uit">Stippellijn: nog niets vastgelegd.</span><span class="${X}uit-aan">U heeft akkoord gegeven. De demo boekt niets.</span></p><p style="margin:10px 0 0"><button type="button" class="${X}btn" aria-pressed="false" data-im-wissel>Akkoord</button></p>`, { as: "section" })}</div>`),
    "Een gestippeld vak betekent *voorstel*; na uw akkoord wordt de rand effen. De assistent stelt alleen voor en boekt nooit zelf; de demo legt niets vast.",
  ),
  variant(
    "Voortgangsrand",
    kaderVoor(`<div class="${X}vg">${vak(`<span class="${X}balk" style="--p:.5" aria-hidden="true"></span>${kop("Controle voor het versturen")}<label class="${N}veld" for="im-x-binnenvak-c1"><input type="checkbox" id="im-x-binnenvak-c1" checked><span>Adres klopt</span></label><label class="${N}veld" for="im-x-binnenvak-c2"><input type="checkbox" id="im-x-binnenvak-c2" checked><span>Factuurregels nagekeken</span></label><label class="${N}veld" for="im-x-binnenvak-c3"><input type="checkbox" id="im-x-binnenvak-c3"><span>Bijlage toegevoegd</span></label><label class="${N}veld" for="im-x-binnenvak-c4"><input type="checkbox" id="im-x-binnenvak-c4"><span>Verzendwijze gekozen</span></label><p class="${X}tel-regel" role="status">2 van 4 punten gecontroleerd</p>`, { as: "section", toon: "wit" })}</div>`),
    "De rand bovenaan vult mee met de afgevinkte punten; de voortgang staat ook als tekst en wordt aangekondigd.",
  ),
  variant(
    "Stapel met bijlagen",
    kaderVoor(`<div class="${X}stapel">${vak(`${kop("Bijlagen", I.doc)}<p class="${N}p ${N}muted" style="margin-top:0">3 documenten bij deze factuur</p><p style="margin:10px 0 0"><button type="button" class="${X}btn">Alle bijlagen bekijken</button></p>`, { as: "section", extra: 'data-im-tilt="3"' })}</div>`),
    "Twee laagjes achter het vak tonen dat er meer onder ligt; bij aanwijzen of focus waaiert de stapel zacht uit. De kanteling is hooguit 3 graden. De knop toont alleen focus en doet in de catalogus niets.",
  ),
  variant(
    "Zijstreep bij markeren",
    kaderVoor(`<ul class="${X}zs" aria-label="Facturen om na te kijken">${vak(`<div class="${N}rand"><strong>Factuur 2026-0142</strong><span class="${N}bedrag">€&nbsp;1.210,00</span></div><p style="margin:10px 0 0"><button type="button" class="${X}btn" aria-pressed="true" data-im-wissel>Markeer voor controle</button></p>`, { as: "li", toon: "wit" })}${vak(`<div class="${N}rand"><strong>Factuur 2026-0143</strong><span class="${N}bedrag">€&nbsp;980,50</span></div><p style="margin:10px 0 0"><button type="button" class="${X}btn" aria-pressed="false" data-im-wissel>Markeer voor controle</button></p>`, { as: "li", toon: "wit" })}</ul>`),
    "Een gemarkeerd vak krijgt een blauwe streep aan de linkerkant die van boven naar beneden groeit, een lichte vulling en een vinkje in de knop; de stand staat ook in `aria-pressed`. De eerste factuur is al gemarkeerd.",
  ),
];
