// Sectie AI-taakregel (bestaand onderdeel zonder eigen sectie): één afgerond AI-voorstel in de AI-geschiedenis, met
// StatusVoorstel, Detailpaneel en herkomstDetail uit apps/web/src/paginas/AiGeschiedenisPagina.tsx (design/REVIEW.md §153).
// De teksten komen uit apps/web/src/i18n/nl.ts en nl-s2.ts (sleutels aiGeschiedenis.*). De AI stelt alleen voor: de bedragen
// komen uit de rekenkern (kolom Bron), het voorstel noemt zelf geen bedrag, en niets boekt zonder klik en bevestiging van
// een mens (CLAUDE.md §0.6 I5, I6). Alle voorbeeldgegevens (relaties, rekeningen, nummers, tijden) zijn verzonnen.
import { variant, staat } from "../runtime.mjs";

const N = "nw-ai-taakregel-";
const X = "im-x-ai-taakregel-";
let teller = 0;
const uid = (p) => `${p}${++teller}`;

// Pictogrammen in de vorm van lucide (Pencil, CheckCircle2, Ban, Undo2, Unplug, History, Sparkles, ChevronDown, ArrowLeft).
const P = {
  pen: '<path d="M21.17 6.81a1 1 0 0 0-3.98-3.98L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z"/><path d="m15 5 4 4"/>',
  ok: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  ban: '<circle cx="12" cy="12" r="10"/><path d="M4.93 4.93 19.07 19.07"/>',
  undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
  unplug: '<path d="m19 5 3-3M2 22l3-3"/><path d="M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z"/><path d="M7.5 13.5 10 11M10.5 16.5 13 14"/><path d="m12 6 6 6 2.3-2.3a2.4 2.4 0 0 0 0-3.4l-2.6-2.6a2.4 2.4 0 0 0-3.4 0Z"/>',
  hist: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
  ai: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 16v4M17 18h4"/>',
  chev: '<path d="m6 9 6 6 6-6"/>',
  terug: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
};
const ic = (k, c = "") =>
  `<svg class="${N}ic ${c}" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${P[k]}</svg>`;

// Status altijd met pictogram én tekst, nooit kleur alleen (StatusVoorstel).
const STATUS = {
  concept: ["Concept", "neutraal", "pen"],
  toegepast: ["Toegepast", "succes", "ok"],
  verworpen: ["Verworpen", "neutraal", "ban"],
  teruggedraaid: ["Teruggedraaid", "aandacht", "undo"],
};
const badge = (s) => `<span class="badge badge-${STATUS[s][1]} ${N}status">${ic(STATUS[s][2])}${STATUS[s][0]}</span>`;

// Verzonnen voorstellen. Tijden als dd-mm-jjjj uu:mm, zoals datumTijdNl() ze toont.
const V = {
  a: {
    tijd: "25-11-2026 09:14", soort: "Grootboek", status: "concept", herkomst: "Lokaal model",
    sam: "Factuur van Drukkerij Veldhuis toewijzen aan 4500 Drukwerk",
    prov: "Lokaal model", model: "gemma3", prompt: "v3", tokens: "1.240",
    regels: [
      ["Folders voorjaarsactie", "4500 Drukwerk", "€ 412,00", "Hoog"],
      ["Visitekaartjes", "4500 Drukwerk", "€ 96,50", "Midden"],
    ],
  },
  b: {
    tijd: "24-11-2026 16:02", soort: "Import", status: "toegepast", herkomst: "Extern model",
    sam: "Bankmutaties van 24-11 koppelen aan vier verkoopfacturen",
    prov: "Eigen adres (OpenAI-compatibel)", model: "llama3.1-70b", prompt: "v2", tokens: "3.915",
    jp: "1042", op: "24-11-2026 16:20", aantal: 4,
  },
  c: {
    tijd: "22-11-2026 10:48", soort: "Herinnering", status: "verworpen", herkomst: "Lokaal model",
    sam: "Herinneringstekst voor Bakkerij De Korenschoof", prov: "Lokaal model", model: "gemma3", prompt: "v1", tokens: "610",
    aantal: 1,
  },
  d: {
    tijd: "20-11-2026 14:30", soort: "Grootboek", status: "teruggedraaid", herkomst: "Lokaal model",
    sam: "Softwareabonnement boeken op 4610 Automatiseringskosten", prov: "Lokaal model", model: "gemma3", prompt: "v3", tokens: "880",
    jp: "1031", op: "21-11-2026 08:47", aantal: 1,
  },
};
const aantal = (v) => (v.regels ? v.regels.length : v.aantal);
const regelsTekst = (n) => (n === 1 ? "1 regel" : `${n} regels`);

// Teksten van de pagina (statusRegel, Toepassing, toepasReden, terugdraaiReden).
const statusRegel = (v) =>
  ({ concept: `Concept van ${v.tijd}.`, toegepast: `Toegepast op ${v.op}.`, verworpen: v.op ? `Verworpen op ${v.op}.` : "Verworpen.", teruggedraaid: `Teruggedraaid op ${v.op}.` })[v.status];
const toepassing = (v) =>
  ({
    concept: "Nog niet toegepast; er is nog geen boeking gemaakt.",
    verworpen: "Verworpen; er is geen boeking gemaakt.",
    toegepast: `Journaalpost <span class="mono">${v.jp}</span>`,
    teruggedraaid: `Journaalpost <span class="mono">${v.jp}</span><br><span class="${N}stil">De boeking bij journaalpost ${v.jp} is teruggedraaid; de oorspronkelijke boeking blijft staan.</span>`,
  })[v.status];
const REDEN_GEEN_OPDRACHT = "Toepassen kan nog niet: deze versie heeft de opdracht om een voorstel toe te passen nog niet.";
const REDEN_GEEN_TERUG = "Terugdraaien kan nog niet: deze versie heeft de opdracht om een boeking terug te draaien nog niet.";
const toepasReden = (v, verbonden) =>
  ({
    toegepast: `Al toegepast op ${v.op}; dit voorstel kan niet nog eens worden toegepast.`,
    teruggedraaid: "Dit voorstel is teruggedraaid en kan niet opnieuw worden toegepast.",
    verworpen: "Dit voorstel is verworpen en kan niet worden toegepast.",
    concept: verbonden ? "" : REDEN_GEEN_OPDRACHT,
  })[v.status];
const terugReden = (v, verbonden) =>
  v.status !== "toegepast" ? "Terugdraaien kan alleen bij een toegepast voorstel." : verbonden ? "" : REDEN_GEEN_TERUG;

// Eén taakregel in de lijst: tijd, soort, samenvatting, aantal regels, status en herkomst.
const regel = (v, o = {}) => {
  const id = uid(o.p || N);
  const tag = o.inKnop ? "span" : o.tag || "article";
  const sam = o.knop
    ? `<button type="button" class="${N}sam ${N}samknop" data-atr-kies="${o.knop}" aria-expanded="${o.gekozen ? "true" : "false"}" aria-controls="${o.controls}" aria-label="Bekijk voorstel: ${v.sam}">${v.sam}</button>`
    : o.inKnop ? `<span class="${N}sam">${v.sam}</span>` : `<p class="${N}sam" id="${id}">${v.sam}</p>`;
  return `<${tag} class="${N}regel ${o.klasse || ""}"${o.knop || o.inKnop ? "" : ` aria-labelledby="${id}"`}${o.rij ? ` data-atr-rij="${o.rij}"` : ""}${o.vast ? " data-atr-vast" : ""} data-status="${v.status}"${o.gekozen ? ' data-gekozen=""' : ""}>
<span class="${N}tijd"><time>${v.tijd}</time></span><span class="${N}soort">${v.soort}</span>${sam}
<span class="${N}aantal">${regelsTekst(aantal(v))}</span><span class="${N}st" data-atr-badge>${badge(v.status)}</span><span class="${N}hk">${v.herkomst}</span>${o.extra || ""}</${tag}>`;
};

// Herkomst & Model zoals vastgelegd (herkomstDetail: provider, model, promptversie, tokens, tijdstip). De pagina legt geen land
// van de aanbieder vast; "Locatie onbekend" verschijnt alleen in varianten die dat als voorstel tonen.
const herkomst = (v, kop = true, hid = uid(N + "hk-"), locatie = "") => `<section class="${N}blok" aria-labelledby="${hid}">
${kop ? `<h5 id="${hid}">Herkomst &amp; Model</h5>` : `<h5 id="${hid}" class="${N}vk">Herkomst &amp; Model</h5>`}
<dl class="${N}dl"><dt>Provider</dt><dd>${v.prov}${locatie ? ` <span class="${N}loc">${locatie}</span>` : ""}</dd><dt>Model</dt><dd>${v.model}</dd>
<dt>Promptversie</dt><dd class="mono">${v.prompt}</dd><dt>Tokens</dt><dd>${v.tokens}</dd><dt>Tijdstip</dt><dd>${v.tijd}</dd></dl></section>`;

const regelsTabel = (v) => `<section class="${N}blok" aria-labelledby="${uid(N + "rt-")}"><h5 id="${N}rt-${teller}">Voorgestelde regels</h5>
<div class="table-scroll"><table class="table ${N}tabel"><caption class="${N}vk">Voorgestelde regels</caption><thead><tr><th scope="col">Omschrijving</th><th scope="col">Rekening</th><th scope="col" class="amount">Bedrag</th><th scope="col">Zekerheid</th><th scope="col">Bron</th></tr></thead>
<tbody>${v.regels.map((r) => `<tr><td data-l="Omschrijving">${r[0]}</td><td data-l="Rekening">${r[1]}</td><td data-l="Bedrag" class="amount ${N}geld">${r[2]}</td><td data-l="Zekerheid">${r[3]}</td><td data-l="Bron">Rekenkern</td></tr>`).join("")}</tbody></table></div></section>`;

// Detailpaneel met de handelingen. `verbonden` = er zijn acties (schrijfrecht en een opdracht); anders staat alles uit met reden.
const detail = (v, o = {}) => {
  const verbonden = o.verbonden !== false;
  const t = uid(N + "d-");
  const tr = toepasReden(v, verbonden), rr = terugReden(v, verbonden);
  const magToepassen = verbonden && v.status === "concept", magTerug = verbonden && v.status === "toegepast";
  return `<section class="${N}detail ${o.klasse || ""}" aria-labelledby="${t}-k"${o.id ? ` id="${o.id}"` : ""}${o.hidden ? " hidden" : ""} data-atr-detail>
${o.terug ? `<button type="button" class="btn btn-text ${N}terugknop" data-atr-terug>${ic("terug")}Voorstellen</button>` : ""}
<h4 id="${t}-k" class="${N}dkop">${o.titel || "Detail van het voorstel"}</h4>
${o.strook ? "" : `<p class="${N}dsam">${v.sam}</p><p class="${N}stil" data-atr-statusregel>${statusRegel(v)}</p>`}${o.strook || ""}${o.boven || ""}
${o.regels && v.regels ? regelsTabel(v) : ""}${o.herkomst === false ? "" : herkomst(v)}
<section class="${N}blok" aria-labelledby="${t}-t"><h5 id="${t}-t">Toepassing in de administratie</h5>${o.naToepassing ? "" : `<p class="${N}toep" data-atr-toepassing>${toepassing(v)}</p>`}${o.naToepassing || ""}</section>
<p class="${N}melding" role="status" data-atr-melding></p>
<div class="${N}bevestig ${o.bevKlasse || ""}" role="group" aria-label="Bevestiging" data-atr-groep hidden><p data-atr-vraag></p>${o.bevExtra || ""}
<div class="${N}rij"><button type="button" class="btn btn-primary" data-atr-ja>Ja, doorgaan</button><button type="button" class="btn btn-secondary" data-atr-nee>Nee, annuleren</button></div></div>
<div class="${N}acties">
<div><button type="button" class="btn btn-primary ${N}breed" data-atr-knop="toepassen"${magToepassen ? "" : ` disabled aria-describedby="${t}-r1"`}>Toepassen</button><p class="${N}reden" id="${t}-r1" data-atr-reden="toepassen"${magToepassen ? " hidden" : ""}>${tr}</p></div>
<div><button type="button" class="btn btn-secondary ${N}breed" data-atr-knop="terugdraaien"${magTerug ? "" : ` disabled aria-describedby="${t}-r2"`}>Terugdraaien</button><p class="${N}reden" id="${t}-r2" data-atr-reden="terugdraaien"${magTerug ? " hidden" : ""}>${rr}</p></div>
<div class="${N}heel" data-atr-verwerp${magToepassen ? "" : " hidden"}><button type="button" class="btn btn-text" data-atr-knop="verwerpen">Voorstel verwerpen</button></div>
</div></section>`;
};

// Wortel van één demo: houdt de status bij, zodat lijst en detail samen omschakelen.
const wortel = (v, html, klasse = "", attr = "") =>
  `<div class="${N}w ${klasse}" data-atr-w data-status="${v.status}" data-begin="${v.status}" data-tijd="${v.tijd || ""}" data-jp="${v.jp || ""}" data-jpb="${v.jp || ""}" data-op="${v.op || ""}" data-opb="${v.op || ""}"${attr}>${html}</div>`;

// De lijst zoals de pagina hem toont: een tabel met zes kolommen in een horizontaal scrollend vak (Tabel in overflow-x-auto).
// `kies` maakt van de samenvatting de knop die het detail kiest (aria-expanded, aria-controls), zoals op de pagina.
const tabelRij = (v, o = {}) => {
  const sam = o.kies
    ? `<button type="button" class="${N}samknop" data-atr-kies="${o.kies}" aria-expanded="${o.gekozen ? "true" : "false"}" aria-controls="${o.kies}" aria-label="Bekijk voorstel: ${v.sam}">${v.sam}</button>`
    : `<span class="${N}samtekst">${v.sam}</span>`;
  return `<tr${o.kies ? ` data-atr-rij="${o.kies}"` : ""} data-status="${v.status}"${o.gekozen ? ' data-gekozen=""' : ""}><td class="${N}nw"><time>${v.tijd}</time></td><td>${v.soort}</td><td class="${N}samcel">${sam}</td><td class="${N}nw">${regelsTekst(aantal(v))}</td><td class="${N}nw" data-atr-badge>${badge(v.status)}</td><td class="${N}nw">${v.herkomst}</td></tr>`;
};
const lijstTabel = (rijen) => `<div class="table-scroll ${N}tscroll" tabindex="0" role="region" aria-label="Voorstellen (scrollt horizontaal)"><table class="table ${N}ltabel"><caption class="${N}vk">AI-voorstellen</caption><thead><tr><th scope="col">Tijd</th><th scope="col">Soort</th><th scope="col">Samenvatting</th><th scope="col">Regels</th><th scope="col">Status</th><th scope="col">Herkomst</th></tr></thead><tbody>${rijen}</tbody></table></div>`;

// Lijst met detailpaneel: elke regel opent zijn eigen paneel (eigen wortel, eigen status); `markering` voegt de glijdende streep toe.
const lijstDetail = (items, o = {}) => {
  const ids = items.map(() => uid((o.p || N) + "p-"));
  const rijen = o.tabel
    ? items.map((v, i) => tabelRij(v, { kies: ids[i], gekozen: i === 0 })).join("")
    : items.map((v, i) => `<li>${regel(v, { tag: "div", knop: ids[i], controls: ids[i], gekozen: i === 0, rij: ids[i], klasse: o.rijKlasse })}</li>`).join("");
  const panelen = items
    .map((v, i) => wortel(v, detail(v, { regels: o.regels && i === 0 }), `${N}paneel`, ` data-atr-paneel="${ids[i]}" data-sleutel="${ids[i]}" id="${ids[i]}"${i === 0 ? "" : " hidden"}`))
    .join("");
  return `<div class="${N}w"><div class="${N}ld ${o.klasse || ""}" data-lijstdetail><div class="${N}lijstkader ${o.markering ? X + "lijst" : ""}" data-atr-lijst>${o.markering ? `<span class="${X}markering" aria-hidden="true"></span>` : ""}${o.tabel ? lijstTabel(rijen) : `<ul class="${N}lijst" aria-label="Voorstellen">${rijen}</ul>`}</div><div class="${N}panelen">${panelen}</div></div></div>`;
};

export const css = `
.${N}w { container-type: inline-size; display: grid; gap: 12px; align-content: start; min-width: 0; width: 100%; font-size: .9rem; color: var(--on-surface); }
.${N}w[hidden], .${N}w [hidden] { display: none !important; }
.${N}lijstkader { position: relative; min-width: 0; container: atrlijst / inline-size; }
.${N}panelen { min-width: 0; }
.state:has(.${N}breed-fig) { grid-column: 1 / -1; }
.${N}ic { width: 14px; height: 14px; flex: none; }
.${N}status { gap: 5px; }
.${N}vk { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.${N}stil { margin: 2px 0 0; color: var(--on-surface-variant); font-size: .82rem; overflow-wrap: break-word; }
.${N}lijst { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; min-width: 0; }
.${N}regel { display: grid; grid-template-columns: auto minmax(0, 1fr); grid-template-areas: "tijd soort" "sam sam" "aantal hk" "st st"; gap: 4px 10px; align-items: center; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); min-width: 0; }
.${N}regel[data-gekozen] { background: var(--surface-low); border-color: var(--outline); }
.${N}tijd { grid-area: tijd; color: var(--on-surface-variant); font-size: .78rem; font-variant-numeric: tabular-nums; white-space: nowrap; }
.${N}soort { grid-area: soort; justify-self: end; color: var(--on-surface-variant); font-size: .78rem; }
.${N}sam { grid-area: sam; margin: 2px 0; font-weight: 600; overflow-wrap: break-word; min-width: 0; }
.${N}samknop { display: block; width: 100%; min-height: 44px; padding: 4px 0; border: 0; background: none; font: inherit; font-weight: 600; color: var(--primary); text-align: left; cursor: pointer; }
.${N}samknop:hover { text-decoration: underline; text-underline-offset: 2px; }
.${N}samknop:focus-visible, .${N}w button:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; border-radius: 4px; }
.${N}aantal { grid-area: aantal; }
.${N}hk { grid-area: hk; white-space: nowrap; }
.${N}aantal, .${N}hk { color: var(--on-surface-variant); font-size: .8rem; }
.${N}hk { justify-self: end; text-align: right; }
.${N}st { grid-area: st; }
.${N}tscroll { min-width: 0; max-width: 100%; border: 1px solid var(--outline-variant); border-radius: 10px; }
.${N}tscroll:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${N}ltabel { min-width: 640px; font-size: .82rem; }
.${N}ltabel th, .${N}ltabel td { padding: 6px 10px; vertical-align: middle; }
.${N}ltabel tbody tr:last-child td { border-bottom: 0; }
.${N}ltabel tr[data-gekozen] { background: var(--surface-low); }
.${N}nw { white-space: nowrap; }
.${N}samcel { min-width: 14em; }
.${N}ltabel .${N}samknop { min-height: 44px; }
.${N}samtekst { font-weight: 600; }
.${N}ld { display: grid; gap: 16px; min-width: 0; }
@container (min-width: 1000px) { .${N}ld { grid-template-columns: minmax(0, 1fr) 24rem; align-items: start; } }
.${N}detail { display: grid; gap: 12px; min-width: 0; padding: 16px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
.${N}dkop { margin: 0; font-size: .74rem; text-transform: uppercase; letter-spacing: .05em; color: var(--on-surface-variant); }
.${N}dsam { margin: 0; font-size: 1.02rem; font-weight: 700; overflow-wrap: break-word; }
.${N}blok { min-width: 0; }
.${N}blok h5 { margin: 0 0 6px; font-size: .9rem; }
.${N}dl { display: grid; grid-template-columns: max-content minmax(0, 1fr); gap: 2px 14px; margin: 0; font-size: .85rem; }
.${N}dl dt { color: var(--on-surface-variant); }
.${N}dl dd { margin: 0; min-width: 0; overflow-wrap: break-word; }
.${N}loc { display: inline-block; margin-left: 2px; padding: 0 6px; border: 1px dashed var(--outline); border-radius: 6px; color: var(--on-surface-variant); font-size: .76rem; white-space: nowrap; }
.${N}tabel { font-size: .8rem; }
.${N}tabel th, .${N}tabel td { padding: 6px 8px; }
.${N}geld { white-space: nowrap; }
@container (max-width: 520px) {
  .${N}tabel thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  .${N}tabel tr { display: grid; grid-template-columns: max-content minmax(0, 1fr); gap: 0 12px; padding: 6px 0; border-bottom: 1px solid var(--outline-variant); }
  .${N}tabel td { display: contents; }
  .${N}tabel td::before { content: attr(data-l); color: var(--on-surface-variant); }
  .${N}tabel td.amount { text-align: left; }
}
.${N}toep { margin: 0; }
.${N}melding { margin: 0; color: var(--succes-tekst); font-weight: 600; }
.${N}melding:empty { display: none; }
.${N}bevestig { display: grid; gap: 8px; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); }
.${N}bevestig p { margin: 0; }
.${N}rij { display: flex; flex-wrap: wrap; gap: 8px; }
.${N}rij .btn { flex: 1 1 10em; }
.${N}acties { display: grid; gap: 12px; padding-top: 14px; border-top: 1px solid var(--outline-variant); }
@container (min-width: 420px) { .${N}acties { grid-template-columns: 1fr 1fr; } .${N}heel { grid-column: 1 / -1; } }
.${N}breed { width: 100%; }
.${N}reden { margin: 4px 0 0; color: var(--on-surface-variant); font-size: .8rem; overflow-wrap: break-word; }
.${N}terugknop { justify-self: start; padding-left: 4px; }
.${N}terugknop .${N}ic { width: 18px; height: 18px; }
.${N}tel { max-width: 360px; margin: 0 auto; width: 100%; border: 1px solid var(--outline); border-radius: 22px; padding: 10px; background: var(--surface-low); }
.${N}tel .${N}detail { border-radius: 14px; }
.${N}telbalk { display: flex; justify-content: space-between; padding: 0 8px 6px; color: var(--on-surface-variant); font-size: .72rem; font-variant-numeric: tabular-nums; }
.${N}filters { display: flex; flex-wrap: wrap; align-items: end; gap: 10px; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
.${N}filters label { display: grid; gap: 4px; flex: 1 1 8.5em; min-width: 0; font-size: .8rem; font-weight: 600; color: var(--on-surface-variant); }
.${N}filters label:nth-of-type(3) { flex-basis: 11em; }
.${N}filters p { flex-basis: 100%; margin: 0; }
.${N}leeg { display: grid; justify-items: center; gap: 6px; padding: 22px 16px; margin-top: 12px; text-align: center; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
.${N}leeg h4 { margin: 0; font-size: 1rem; }
.${N}leeg p { margin: 0; max-width: 46ch; color: var(--on-surface-variant); }
.${N}leegic { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; background: var(--surface-low); color: var(--on-surface-variant); }
.${N}leegic .${N}ic { width: 22px; height: 22px; }

/* 1 Herkomst in de regel: herkenbaar aan pictogram, herkomstlabel en rand, niet aan beweging. */
.${X}rand { border-left-width: 3px; }
.${X}rand[data-status="concept"] { border-left-style: dashed; border-left-color: #7c3aed; }
.${X}rand[data-status="toegepast"] { border-left-color: var(--primary); }
.${X}hkl { grid-column: 1 / -1; justify-self: start; display: inline-grid; grid-template-columns: auto minmax(0, 1fr); align-items: start; gap: 6px; padding: 3px 8px; border: 1px dashed #b9a6ef; border-radius: 6px; background: #f7f4ff; color: #4c2a9e; font-size: .76rem; overflow-wrap: anywhere; }
.${X}hkl .${N}ic { color: #6d28d9; margin-top: 2px; }

/* 2 Bevestigen van precies wat er gebeurt. */
.${X}wat { margin: 0; padding: 0; list-style: none; display: grid; gap: 4px; font-size: .84rem; }
.${X}wat li { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 2px 10px; padding: 6px 8px; border-radius: 6px; background: var(--surface-lowest); border: 1px solid var(--outline-variant); }
.${X}wat li > span:last-child { white-space: nowrap; font-variant-numeric: tabular-nums; }
.${X}voorproef { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 8px; margin: 0; padding: 10px 12px; border: 1px dashed var(--outline); border-radius: 8px; background: var(--surface-low); font-size: .84rem; overflow-wrap: break-word; }
.${X}voorproef .${N}ic { margin-top: 2px; color: var(--primary); }
.${X}bev[data-open] { animation: ${X}in .2s cubic-bezier(.2,.8,.2,1); }
@keyframes ${X}in { from { opacity: 0; transform: translateY(-4px); } }

/* 3 Lijst en detail: de markering glijdt naar de gekozen regel. */
.${X}markering { position: absolute; left: 0; top: 0; width: 3px; height: var(--h, 0px); border-radius: 3px; background: var(--primary); transform: translateY(var(--y, 0px)); transition: transform .2s cubic-bezier(.2,.8,.2,1), height .2s cubic-bezier(.2,.8,.2,1); pointer-events: none; z-index: 1; }
.${X}lijst .${N}regel { transition: background-color .15s ease-out; }
.${X}wissel { animation: ${X}vaag .18s ease-out; }
@keyframes ${X}vaag { from { opacity: .35; } }

/* 4 Herkomst die uitklapt (telefoonkaart). */
.${X}uk { display: flex; align-items: center; justify-content: space-between; gap: 8px; width: 100%; min-height: 44px; padding: 0 10px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-weight: 600; cursor: pointer; }
.${X}uk .${N}ic { width: 18px; height: 18px; transition: transform .25s cubic-bezier(.2,.8,.2,1); }
.${X}uk[aria-expanded="true"] .${N}ic { transform: rotate(180deg); }
.${X}ukvak { display: grid; grid-template-rows: 1fr; transition: grid-template-rows .25s cubic-bezier(.2,.8,.2,1), opacity .25s ease-out, visibility .25s; }
.${X}ukvak > div { overflow: hidden; min-height: 0; }
.${X}ukvak.${X}dicht { grid-template-rows: 0fr; opacity: 0; visibility: hidden; }

/* 5 Levensloop van het voorstel: een status gaat alleen vooruit. */
.${X}loop { list-style: none; margin: 0; padding: 0; display: grid; gap: 0; counter-reset: stap; }
.${X}loop li { position: relative; display: grid; grid-template-columns: 26px minmax(0, 1fr); gap: 0 10px; padding-bottom: 12px; }
.${X}loop li::before { content: ""; position: absolute; left: 12px; top: 24px; bottom: 0; width: 2px; background: var(--outline-variant); }
.${X}loop li:last-child::before { display: none; }
.${X}punt { display: grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; border: 2px solid var(--outline); background: var(--surface-lowest); color: var(--on-surface-variant); }
.${X}punt .${N}ic { width: 14px; height: 14px; }
.${X}loop li[data-klaar] .${X}punt { border-color: var(--primary); background: var(--primary); color: var(--on-primary); }
.${X}loop li[data-klaar="teruggedraaid"] .${X}punt { border-color: var(--aandacht-rand); background: var(--aandacht-vlak); color: var(--aandacht-tekst); }
.${X}loop li[data-klaar="verworpen"] .${X}punt { border-color: var(--outline); background: var(--surface-low); color: var(--on-surface-variant); }
.${X}loop b { display: block; font-size: .86rem; }
.${X}loop span { color: var(--on-surface-variant); font-size: .8rem; overflow-wrap: break-word; }
.${X}loop li:not([data-klaar]) b { color: var(--on-surface-variant); font-weight: 500; }

/* 6 Telefoon: detail als volgend scherm. */
.${X}scherm { min-width: 0; }
.${X}scherm.${X}komt { animation: ${X}schuif .25s cubic-bezier(.2,.8,.2,1); }
@keyframes ${X}schuif { from { opacity: 0; transform: translateX(18px); } }
.${X}terugin { animation: ${X}schuifterug .25s cubic-bezier(.2,.8,.2,1); }
@keyframes ${X}schuifterug { from { opacity: 0; transform: translateX(-18px); } }
.${X}kaartknop { all: unset; box-sizing: border-box; display: block; width: 100%; cursor: pointer; border-radius: 10px; }
.${X}kaartknop:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${X}kaartknop .${N}regel { pointer-events: none; }
.${X}kaartknop:hover .${N}regel { background: var(--surface-low); }
.${X}pijl { grid-column: 1 / -1; justify-self: end; color: var(--primary); font-size: .8rem; font-weight: 600; }

/* 7 Tegenboeking schuift erbij. */
.${X}boekingen { list-style: none; margin: 6px 0 0; padding: 0; display: grid; gap: 6px; }
.${X}boekingen li { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 2px 10px; padding: 8px 10px; border: 1px solid var(--outline-variant); border-radius: 8px; font-size: .84rem; }
.${X}boekingen li[data-tegen] { border-style: dashed; border-color: var(--aandacht-rand); background: var(--aandacht-vlak); color: var(--aandacht-tekst); }
.${X}boekingen li[data-tegen]:not([hidden]) { animation: ${X}erbij .22s cubic-bezier(.2,.8,.2,1); }
@keyframes ${X}erbij { from { opacity: 0; transform: translateY(-6px); } }

/* 8 Status vloeit over: het nieuwe label vloeit op dezelfde plek in. */
/* Alleen na een eigen handeling (data-gewisseld), nooit bij het laden. */
.${X}vloei[data-gewisseld] [data-atr-badge] > .badge { animation: ${X}vloeiin .18s ease-out; }
.${X}vloei [data-atr-toepassing] { transition: opacity .18s ease-out; }
@keyframes ${X}vloeiin { from { opacity: 0; transform: scale(.96); } }
.${X}strook { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; padding: 10px 12px; border: 1px solid var(--outline-variant); border-left-width: 4px; border-left-color: var(--outline); border-radius: 8px; background: var(--surface-lowest); transition: background-color .18s ease-out, border-color .18s ease-out; }
.${X}vloei[data-status="toegepast"] .${X}strook { background: var(--succes-vlak); border-color: var(--succes-rand); }
.${X}vloei[data-status="teruggedraaid"] .${X}strook { background: var(--aandacht-vlak); border-color: var(--aandacht-rand); }
.${X}strooklabel { font-size: .7rem; font-weight: 700; text-transform: uppercase; letter-spacing: .05em; color: var(--on-surface-variant); }
.${X}strooktekst { flex: 1 1 12em; min-width: 0; font-size: .84rem; color: var(--on-surface); overflow-wrap: break-word; }

`;

// Gedrag: één toestandsmachine per wortel ([data-atr-w]); alles binnen de figuur, via event delegation, zonder globals.
function gedrag(IC) {
  const LABEL = { concept: ["Concept", "neutraal", "pen"], toegepast: ["Toegepast", "succes", "ok"], verworpen: ["Verworpen", "neutraal", "ban"], teruggedraaid: ["Teruggedraaid", "aandacht", "undo"] };
  const VRAAG = {
    toepassen: "Het voorstel wordt als boeking vastgelegd. U beslist: de app boekt niets zonder uw bevestiging. Doorgaan?",
    verwerpen: "Het voorstel wordt naast u neergelegd en niet geboekt. Doorgaan?",
    terugdraaien: "De boeking blijft staan en wordt met een tegenboeking geneutraliseerd. Doorgaan?",
  };
  const NU = "25-11-2026 10:02";
  const badge = (s) => '<span class="badge badge-' + LABEL[s][1] + ' nw-ai-taakregel-status">' + IC[LABEL[s][2]] + LABEL[s][0] + "</span>";
  const reden = (w, s, knop) => {
    if (knop === "toepassen")
      return { toegepast: "Al toegepast op " + (w.dataset.op || NU) + "; dit voorstel kan niet nog eens worden toegepast.", teruggedraaid: "Dit voorstel is teruggedraaid en kan niet opnieuw worden toegepast.", verworpen: "Dit voorstel is verworpen en kan niet worden toegepast.", concept: "" }[s];
    return s === "toegepast" ? "" : "Terugdraaien kan alleen bij een toegepast voorstel.";
  };
  const zet = (w, s, melding) => {
    w.dataset.status = s;
    const jp = w.dataset.jp;
    // De regel in de lijst hoort bij deze wortel: binnen de wortel, of in de lijst-detail via data-atr-rij.
    const ld = w.closest("[data-lijstdetail]");
    const rijen = [...w.querySelectorAll("[data-status]:not([data-atr-vast])"), ...(ld && w.dataset.sleutel ? ld.querySelectorAll('[data-atr-rij="' + w.dataset.sleutel + '"]') : [])];
    rijen.forEach((r) => { r.dataset.status = s; r.querySelectorAll("[data-atr-badge]").forEach((b) => { b.innerHTML = badge(s); }); });
    w.querySelectorAll("[data-atr-badge]").forEach((el) => { if (!el.closest("[data-atr-vast]")) el.innerHTML = badge(s); });
    w.querySelectorAll("[data-atr-statusregel]").forEach((el) => {
      el.textContent = { concept: "Concept van " + w.dataset.tijd + ".", toegepast: "Toegepast op " + (w.dataset.op || NU) + ".", verworpen: "Verworpen.", teruggedraaid: "Teruggedraaid op " + (w.dataset.terugop || NU) + "." }[s];
    });
    w.querySelectorAll("[data-atr-toepassing]").forEach((el) => {
      el.innerHTML = s === "concept" ? "Nog niet toegepast; er is nog geen boeking gemaakt." : s === "verworpen" ? "Verworpen; er is geen boeking gemaakt."
        : 'Journaalpost <span class="mono">' + jp + "</span>" + (s === "teruggedraaid" ? '<br><span class="nw-ai-taakregel-stil">De boeking bij journaalpost ' + jp + " is teruggedraaid; de oorspronkelijke boeking blijft staan.</span>" : "");
    });
    for (const k of ["toepassen", "terugdraaien"]) {
      const mag = k === "toepassen" ? s === "concept" : s === "toegepast";
      w.querySelectorAll('[data-atr-knop="' + k + '"]').forEach((b) => {
        b.disabled = !mag;
        const r = b.parentElement.querySelector('[data-atr-reden="' + k + '"]');
        if (!r) return;
        r.hidden = mag;
        r.textContent = reden(w, s, k);
        if (mag) b.removeAttribute("aria-describedby"); else b.setAttribute("aria-describedby", r.id);
      });
    }
    w.querySelectorAll("[data-atr-verwerp]").forEach((el) => { el.hidden = s !== "concept"; });
    w.querySelectorAll("[data-atr-stap]").forEach((li) => {
      const st = li.dataset.atrStap;
      const klaar = st === "concept" || st === s || (st === "toegepast" && s === "teruggedraaid");
      if (klaar) li.dataset.klaar = st; else li.removeAttribute("data-klaar");
    });
    w.querySelectorAll("[data-atr-tegen]").forEach((el) => { el.hidden = s !== "teruggedraaid"; });
    w.querySelectorAll("[data-atr-melding]").forEach((el) => { el.textContent = melding || ""; });
  };
  const markeer = (lijst) => {
    const m = lijst.querySelector(".im-x-ai-taakregel-markering"), k = lijst.querySelector('[data-atr-kies][aria-expanded="true"]');
    if (!m || !k) return;
    const r = k.closest("[data-atr-rij]"), lr = lijst.getBoundingClientRect(), rr = r.getBoundingClientRect();
    m.style.setProperty("--y", (rr.top - lr.top) + "px");
    m.style.setProperty("--h", rr.height + "px");
  };
  const opnieuw = (el, klasse) => { el.classList.remove(klasse); void el.offsetWidth; el.classList.add(klasse); };
  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest("[data-atr-knop], [data-atr-ja], [data-atr-nee], [data-atr-kies], [data-atr-terug], [data-atr-uk], [data-atr-open]");
    if (!t) return;
    if (t.hasAttribute("data-atr-kies")) {
      // Lijst en detail: kies een regel, toon zijn detail; een markering (als die er is) glijdt mee.
      const ld = t.closest("[data-lijstdetail]"), lijst = t.closest("[data-atr-lijst]");
      if (!ld || !lijst) return;
      lijst.querySelectorAll("[data-atr-kies]").forEach((k) => {
        const aan = k === t;
        k.setAttribute("aria-expanded", String(aan));
        const r = k.closest("[data-atr-rij]");
        if (aan) r.setAttribute("data-gekozen", ""); else r.removeAttribute("data-gekozen");
      });
      ld.querySelectorAll("[data-atr-paneel]").forEach((p) => {
        const aan = p.dataset.atrPaneel === t.dataset.atrKies;
        if (aan && p.hidden) { p.hidden = false; opnieuw(p, "im-x-ai-taakregel-wissel"); }
        else if (!aan) p.hidden = true;
      });
      markeer(lijst);
      return;
    }
    const w = t.closest("[data-atr-w]");
    if (!w) return;
    const d = t.closest("[data-atr-detail]");
    const g = d && d.querySelector("[data-atr-groep]");
    if (t.hasAttribute("data-atr-knop") && g) {
      const h = t.dataset.atrKnop;
      g.dataset.handeling = h;
      g.querySelector("[data-atr-vraag]").textContent = VRAAG[h];
      g.querySelectorAll("[data-atr-alleen]").forEach((el) => { el.hidden = el.dataset.atrAlleen !== h; });
      g.hidden = false;
      g.removeAttribute("data-open"); void g.offsetWidth; g.setAttribute("data-open", "");
      d.querySelectorAll("[data-atr-melding]").forEach((el) => { el.textContent = ""; });
      g.querySelector("[data-atr-ja]").focus();
      return;
    }
    if (t.hasAttribute("data-atr-nee") && g) {
      g.hidden = true;
      const k = d.querySelector('[data-atr-knop="' + g.dataset.handeling + '"]');
      if (k && !k.disabled) k.focus();
      return;
    }
    if (t.hasAttribute("data-atr-ja") && g) {
      const h = g.dataset.handeling;
      g.hidden = true;
      w.dataset.gewisseld = "";
      if (h === "toepassen") { w.dataset.jp = w.dataset.jp || "1043"; w.dataset.op = NU; zet(w, "toegepast", "Het voorstel is toegepast in boeking " + w.dataset.jp + "."); }
      else if (h === "terugdraaien") { w.dataset.terugop = NU; zet(w, "teruggedraaid", "Het voorstel is teruggedraaid met tegenboeking 1044."); }
      else zet(w, "verworpen", "Het voorstel is verworpen.");
      const m = d.querySelector("[data-atr-melding]");
      if (m) { m.setAttribute("tabindex", "-1"); m.focus(); }
      return;
    }
    if (t.hasAttribute("data-atr-open")) {
      // Telefoon: het detail komt als volgend scherm.
      const lijst = w.querySelector("[data-atr-telijst]"), det = w.querySelector("[data-atr-teldetail]");
      if (!lijst || !det) return;
      lijst.hidden = true; det.hidden = false;
      opnieuw(det, "im-x-ai-taakregel-komt");
      det.querySelector("[data-atr-terug]").focus();
      return;
    }
    if (t.hasAttribute("data-atr-terug")) {
      const lijst = w.querySelector("[data-atr-telijst]"), det = w.querySelector("[data-atr-teldetail]");
      if (!lijst || !det) return;
      det.hidden = true; lijst.hidden = false;
      opnieuw(lijst, "im-x-ai-taakregel-terugin");
      lijst.querySelector("[data-atr-open]").focus();
      return;
    }
    if (t.hasAttribute("data-atr-uk")) {
      const vak = w.querySelector("#" + t.getAttribute("aria-controls"));
      const open = t.getAttribute("aria-expanded") !== "true";
      t.setAttribute("aria-expanded", String(open));
      vak.classList.toggle("im-x-ai-taakregel-dicht", !open);
    }
  });
  // De markering volgt de maat van de lijst (ook als de figuur pas later wordt gemaakt).
  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver((items) => items.forEach((it) => markeer(it.target)));
    const volg = () => document.querySelectorAll("[data-atr-lijst]").forEach((l) => { if (l.querySelector(".im-x-ai-taakregel-markering")) ro.observe(l); });
    volg();
    document.addEventListener("im-gemaakt", volg);
  }
  // Opnieuw afspelen: elke demo in de figuur terug naar zijn begintoestand.
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll("[data-atr-w]").forEach((w) => {
      w.querySelectorAll("[data-atr-groep]").forEach((g) => { g.hidden = true; });
      w.dataset.jp = w.dataset.jpb; w.dataset.op = w.dataset.opb; delete w.dataset.terugop; delete w.dataset.gewisseld;
      zet(w, w.dataset.begin, "");
      const lijst = w.querySelector("[data-atr-telijst]"), det = w.querySelector("[data-atr-teldetail]");
      if (lijst && det) { lijst.hidden = false; det.hidden = true; }
    });
    e.target.querySelectorAll("[data-atr-uk]").forEach((k) => {
      k.setAttribute("aria-expanded", "false");
      k.closest("[data-atr-w]").querySelector("#" + k.getAttribute("aria-controls")).classList.add("im-x-ai-taakregel-dicht");
    });
  });
}
const ICJS = Object.fromEntries(["pen", "ok", "ban", "undo"].map((k) => [k, ic(k)]));
export const js = `(() => { const IC = ${JSON.stringify(ICJS)}; (${gedrag.toString()})(IC); })();`;

// ---------- Toestanden ----------
const t1 = `<div class="${N}breed-fig"></div>` + lijstDetail([V.a, V.b, V.c], { tabel: true, regels: true });

// Toestanden 2 tot 4: de gekozen rij met het detail eronder, zoals de pagina het onder de xl-breedte stapelt.
const gestapeld = (v) => wortel(v, `${lijstTabel(tabelRij(v))}${detail(v)}`, `${N}gestapeld`);
const t2 = gestapeld(V.b);
const t3 = gestapeld(V.c);
const t4 = gestapeld(V.d);

const t5 = (() => {
  const s = uid(N + "f-");
  const sel = (lab, opt, i) => `<label for="${s}-${i}">${lab}<select class="input" id="${s}-${i}" disabled>${opt.map((o) => `<option>${o}</option>`).join("")}</select></label>`;
  return wortel({ status: "concept" }, `<section class="${N}filters" aria-label="Filters">${sel("Soort", ["Alle", "Grootboek", "Tekst", "Import", "Herinnering", "Aangifte"], 1)}${sel("Status", ["Alle", "Concept", "Toegepast", "Verworpen", "Teruggedraaid"], 2)}${sel("Periode", ["Laatste 30 dagen", "Laatste 7 dagen", "Dit jaar", "Alles"], 3)}
<button type="button" class="btn btn-secondary" disabled>Verversen</button><p class="${N}stil">De filters werken zodra de AI-geschiedenis is aangesloten.</p></section>
<div class="${N}leeg"><span class="${N}leegic">${ic("unplug")}</span><h4>Nog niet aangesloten</h4><p>De AI-geschiedenis wordt nog niet uit de administratie gelezen: de app heeft hiervoor nog geen opdracht. Er worden daarom geen voorstellen getoond.</p></div>`);
})();

// ---------- Varianten ----------
const hkl = (v) => `<span class="${X}hkl">${ic("ai")}${v.prov === "Lokaal model" ? "Lokaal model" : v.prov} · ${v.model} · prompt ${v.prompt}</span>`;

const v1 = wortel(V.a, `<ul class="${N}lijst" aria-label="Voorstellen">
<li>${regel(V.a, { klasse: `${X}rand`, extra: hkl(V.a) })}</li>
<li>${regel(V.b, { klasse: `${X}rand`, extra: hkl(V.b), vast: true })}</li></ul>
${detail(V.a, { herkomst: false })}`, `${N}gestapeld`);

const v2 = wortel(V.a, detail(V.a, {
  regels: false, bevKlasse: `${X}bev`,
  boven: `<p class="${X}voorproef" data-atr-verwerp>${ic("pen")}<span>Bij <b>Toepassen</b> ziet u eerst precies wat er wordt vastgelegd: één boeking met 2 regels op 4500 Drukwerk. Er boekt niets zonder uw bevestiging.</span></p>`,
  bevExtra: `<ul class="${X}wat" data-atr-alleen="toepassen" aria-label="Wat er wordt vastgelegd"><li><span>Eén boeking met 2 regels op 4500 Drukwerk</span><span>25-11-2026</span></li><li><span>Folders voorjaarsactie (bron: rekenkern)</span><span>€ 412,00</span></li><li><span>Visitekaartjes (bron: rekenkern)</span><span>€ 96,50</span></li></ul>`,
}));

const v3 = lijstDetail([V.a, V.b, V.d], { p: X, markering: true });

const v4 = (() => {
  const vak = uid(X + "uk-");
  return wortel(V.b, `<div class="${N}tel" role="group" aria-label="Voorbeeld op een telefoon"><div class="${N}telbalk" aria-hidden="true"><span>10:02</span><span>AI-geschiedenis</span></div>
<div class="${N}detail"><ul class="${N}lijst" aria-label="Voorstellen"><li>${regel(V.b)}</li></ul>
<button type="button" class="${X}uk" data-atr-uk aria-expanded="false" aria-controls="${vak}">Herkomst &amp; Model${ic("chev")}</button>
<div class="${X}ukvak ${X}dicht" id="${vak}"><div>${herkomst(V.b, false, undefined, "Locatie onbekend")}</div></div>
<p class="${N}toep">Journaalpost <span class="mono">${V.b.jp}</span></p></div></div>`);
})();

const v5 = wortel(V.b, `${regel(V.b)}
<section class="${N}detail" aria-label="Levensloop van het voorstel" data-atr-detail>
<ol class="${X}loop" aria-label="Levensloop">
<li data-atr-stap="concept" data-klaar="concept"><span class="${X}punt">${ic("pen")}</span><div><b>Voorgesteld</b><span>24-11-2026 16:02 · ${V.b.prov} · Locatie onbekend</span></div></li>
<li data-atr-stap="toegepast" data-klaar="toegepast"><span class="${X}punt">${ic("ok")}</span><div><b>Toegepast</b><span>24-11-2026 16:20 · journaalpost ${V.b.jp}</span></div></li>
<li data-atr-stap="teruggedraaid"><span class="${X}punt">${ic("undo")}</span><div><b>Teruggedraaid</b><span>Kan alleen na toepassen; de oorspronkelijke boeking blijft staan.</span></div></li>
</ol>
<p class="${N}melding" role="status" data-atr-melding></p>
<div class="${N}bevestig" role="group" aria-label="Bevestiging" data-atr-groep hidden><p data-atr-vraag></p><div class="${N}rij"><button type="button" class="btn btn-primary" data-atr-ja>Ja, doorgaan</button><button type="button" class="btn btn-secondary" data-atr-nee>Nee, annuleren</button></div></div>
<div class="${N}acties"><div><button type="button" class="btn btn-secondary ${N}breed" data-atr-knop="terugdraaien">Terugdraaien</button><p class="${N}reden" id="${uid(X + "r-")}" data-atr-reden="terugdraaien" hidden></p></div></div>
</section>`);

const v6 = (() => {
  const w = `<div class="${N}tel" role="group" aria-label="Voorbeeld op een telefoon"><div class="${N}telbalk" aria-hidden="true"><span>10:02</span><span>AI-geschiedenis</span></div>
<div class="${X}scherm" data-atr-telijst><ul class="${N}lijst" aria-label="Voorstellen">
<li><button type="button" class="${X}kaartknop" data-atr-open aria-label="Bekijk voorstel: ${V.a.sam}">${regel(V.a, { inKnop: true, extra: `<span class="${X}pijl" aria-hidden="true">Bekijken</span>` })}</button></li>
<li>${regel(V.c, { vast: true })}</li></ul></div>
<div class="${X}scherm" data-atr-teldetail hidden>${detail(V.a, { terug: true, regels: false })}</div></div>`;
  return wortel(V.a, w);
})();

const v7 = (() => {
  const w = wortel(V.b, detail(V.b, {
    herkomst: false,
    naToepassing: `<ul class="${X}boekingen" aria-label="Boekingen bij dit voorstel"><li><span>Journaalpost <span class="mono">${V.b.jp}</span></span><span>blijft staan</span></li><li data-tegen data-atr-tegen hidden><span>Tegenboeking <span class="mono">1044</span></span><span>neutraliseert ${V.b.jp}</span></li></ul>`,
  }));
  return w;
})();

const v8 = wortel(V.a, detail(V.a, {
  herkomst: false, titel: `${V.a.tijd} · ${V.a.soort} · ${regelsTekst(aantal(V.a))}`,
  strook: `<p class="${N}dsam">${V.a.sam}</p><div class="${X}strook"><span class="${X}strooklabel">Status</span><span data-atr-badge>${badge(V.a.status)}</span><span class="${X}strooktekst" data-atr-statusregel>${statusRegel(V.a)}</span></div>`,
}), `${X}vloei`);

export const sectie = {
  titel: "AI-taakregel",
  doel: "Eén afgerond AI-voorstel in de AI-geschiedenis: tijd, soort, samenvatting, aantal regels, status (concept, toegepast, verworpen, teruggedraaid, altijd met pictogram én tekst) en herkomst, met in het detail de voorgestelde regels (bedragen uit de rekenkern, kolom *Bron*), de herkomst zoals vastgelegd (provider, model, promptversie, tokens, tijdstip), de toepassing in de administratie (journaalpost) en de knoppen *Toepassen*, *Terugdraaien* en *Voorstel verwerpen*, elk met een bevestigingsgroep. De AI stelt alleen voor; niets boekt zonder klik en bevestiging van een mens (I5, I6). Bestaand: `StatusVoorstel`, `Detailpaneel` en de lijst in apps/web/src/paginas/AiGeschiedenisPagina.tsx (één bestand, export `AiGeschiedenisPagina` en `AiGeschiedenisVerbonden`; ontwerp design/REVIEW.md §153, ACCEPTED WITH NOTES), met de datalaag apps/web/src/paginas/AiGeschiedenisData.ts. Verwant en los gebouwd: apps/web/src/paginas/McpLeeslogboekKaart.tsx (wat een MCP-client las). Er is nog geen component in packages/ui. Gegevensvorm per voorstel (type `AiVoorstel`, geen prop): `tijd`, `soort` (grootboek, tekst, import, herinnering, aangifte), `samenvatting`, `status` (concept, toegepast, verworpen, teruggedraaid), `herkomst` (lokaal of extern), `regels` (omschrijving, rekening, bedrag als exacte decimale tekst uit de kern, zekerheid, bron), `herkomstDetail` (provider, model, promptversie, tokens, tijdstip; geen land), `toepassing` (journaalpost, toegepastOp, door), `verworpenOp` en `teruggedraaidOp`. Anders dan *AI-voorstel* (vóór de beslissing), *AI-label* (herkomst van één veld) en *AI-ronde* (een groep acties).",
  kandidaat: false,
  bronbestand: "apps/web/src/paginas/AiGeschiedenisPagina.tsx",
  exports: ["AiGeschiedenisPagina", "AiGeschiedenisVerbonden"],
  props: [
    ["laad", "() => Promise<AiGeschiedenisUitkomst> (laadAiGeschiedenis)", "Leest de historie. Standaard de datalaag, die eerlijk `{ soort: \"nietAangesloten\" }` teruggeeft zolang er geen poort is; de pagina verzint geen voorstellen."],
    ["acties", "AiVoorstelActies | undefined", "`toepassen(id)` en `terugdraaien(id)` geven het boekingsnummer, `verwerpen(id)`. Zonder deze prop staan *Toepassen* en *Terugdraaien* uit met de reden erbij; `AiGeschiedenisVerbonden` geeft ze alleen bij `magBoeken`."],
    ["vandaag", "string (lokale datum JJJJ-MM-DD)", "Voor de periodefilter (*Laatste 7 dagen*, *Laatste 30 dagen*, *Dit jaar*, *Alles*); standaard de lokale datum."],
    ["administratieId (AiGeschiedenisVerbonden)", "number", "De administratie waarvan `AiGeschiedenisVerbonden` de voorstellen via de poort leest en waarop het toepassen, verwerpen of terugdraaien gebeurt."],
    ["magBoeken (AiGeschiedenisVerbonden)", "boolean", "Alleen met schrijfrecht op het boeken geeft `AiGeschiedenisVerbonden` de `acties` door; zonder blijven *Toepassen* en *Terugdraaien* uit met de reden, en de kern weigert dan ook."],
  ],
  staten: [
    staat("Concept met Toepassen (lijst en detail)", t1, "Zoals de pagina: de lijst is op elke breedte een tabel met zes kolommen (Tijd, Soort, Samenvatting, Regels, Status, Herkomst) die op een smal scherm horizontaal scrolt; op een breed scherm (op de pagina vanaf `xl`) staat het detailpaneel ernaast, daaronder onder de tabel. De koppen zijn op de pagina sorteerbaar (`Sorteerbaar`); hier niet. Kies een andere regel om zijn detail te zien. *Toepassen* opent eerst de bevestigingsgroep (*Ja, doorgaan* of *Nee, annuleren*); pas daarna verschijnt *Het voorstel is toegepast in boeking 1043.* De bedragen hebben als bron de rekenkern, niet het model."),
    staat("Toegepast met journaalpost", t2, "Gestapeld zoals de pagina het onder de `xl`-breedte toont: de gekozen rij, met het detail eronder. Toegepast: de journaalpost staat erbij, *Toepassen* staat uit met de reden en *Terugdraaien* kan. De herkomst toont alleen wat de app vastlegt (provider, model, promptversie, tokens, tijdstip); een land van de aanbieder legt de pagina niet vast."),
    staat("Verworpen", t3, "Verworpen: de datalaag legt geen tijd van verwerpen vast, dus de pagina zegt alleen *Verworpen.*; geen boeking, *Toepassen* en *Terugdraaien* staan uit met elk hun reden in tekst (`aria-describedby`)."),
    staat("Teruggedraaid", t4, "Teruggedraaid: het label in de aandachtskleur met het pijltje terug, de journaalpost blijft zichtbaar en de tekst zegt dat de oorspronkelijke boeking blijft staan."),
    staat("Nog niet aangesloten", t5, "Zonder opdracht in de app meldt de datalaag eerlijk *nog niet aangesloten*: de filters en *Verversen* staan uit met de reden, en er worden geen voorstellen verzonnen."),
  ],
  verbeterpunten: [
    "Voorstel: `StatusVoorstel` en het detailpaneel worden een component `AiTaakregel` in packages/ui, zodat de AI-geschiedenis, de AI-ronde en het MCP-leeslogboek dezelfde status, herkomst en knoppen tonen.",
    "Voorstel: de herkomst krijgt het land of de regio van de aanbieder, met *Locatie onbekend* als het niet is vastgelegd (CLAUDE.md §0.4, rij AI-runtime); de pagina toont dat nu nog niet.",
    "Voorstel: de lijst wordt op een smal scherm een kaartenlijst met het detail als volgend scherm, in plaats van een tabel die horizontaal scrolt.",
  ],
};

export const varianten = [
  variant("Herkomst in de regel", v1, "Kandidaat-standaard. Elke regel draagt het vaste AI-pictogram en een herkomstlabel (provider, model, promptversie, zoals vastgelegd); een concept heeft een gestippelde paarse rand, een toegepast voorstel een doorgetrokken blauwe. Herkenbaar zonder beweging (familie AI-voorstel)."),
  variant("Bevestigen wat er wordt vastgelegd", v2, "In rust zegt een regel boven de knoppen al wat *Toepassen* zal vastleggen. *Toepassen* opent de bevestigingsgroep met precies wat er wordt vastgelegd: één boeking, de rekening, de datum en de bedragen met de rekenkern als bron. De groep valt in 200 ms in; *Nee, annuleren* zet de focus terug op de knop."),
  variant("Lijst en detail met glijdende markering", v3, "Kies een voorstel: een smalle markering glijdt in 200 ms naar de gekozen regel en het detail wisselt zonder te verspringen. Elke regel houdt zijn eigen status; op een smal scherm staat het detail onder de lijst."),
  variant("Herkomst die uitklapt", v4, "Telefoonvorm: de kaart toont de regel en de journaalpost; *Herkomst &amp; Model* klapt in 250 ms open met hoogte en doorzichtigheid, het pijltje draait mee. Dicht is het vak echt verborgen (`visibility: hidden`). Voorstel: de herkomst noemt *Locatie onbekend* als het land van de aanbieder niet is vastgelegd (de pagina legt dat nu niet vast)."),
  variant("Levensloop van het voorstel", v5, "De statussen als stappen: voorgesteld, toegepast, teruggedraaid. Een status gaat alleen vooruit; na *Terugdraaien* en bevestigen kleurt de laatste stap in de aandachtskleur. Geen beweging, alleen vorm en tekst. Voorstel: *Locatie onbekend* bij de aanbieder, zoals bij de vorige variant."),
  variant("Telefoon: detail als volgend scherm", v6, "Voorstel (de pagina stapelt het detail nu onder de lijst): op een telefoon tik je op de kaart; het detail schuift in 250 ms van rechts in, met *Voorstellen* als terugknop die de focus teruggeeft aan de kaart."),
  variant("Tegenboeking schuift erbij", v7, "Na *Terugdraaien* en bevestigen schuift de tegenboeking onder de journaalpost (220 ms); de oorspronkelijke boeking blijft zichtbaar staan, zodat duidelijk is dat er niets is verwijderd."),
  variant("Status vloeit over", v8, "Compact: tijd, soort en aantal regels in de kop en één statusstrook met label en statusregel. Na bevestigen vloeit de strook op dezelfde plek over naar *Toegepast* (180 ms): achtergrond en rand nemen de statuskleur aan, het label wisselt en de journaalpost verschijnt; niets verdwijnt en komt terug."),
];
