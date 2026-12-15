// Kandidaat-component Expertprofiel (detail van een vermelding in de gids van de Hub).
// Bron: VermeldingPage in apps/web/src/gemeenschap/experthulp/GidsPage.tsx. Alle teksten komen uit de
// tekstbestanden van experthulp (teksten.ts, tekstenProfiel.ts, tekstenSessie.ts, gidsTeksten.ts); de
// gegevens (namen, nummers, bedragen) zijn verzonnen. Bedragen komen in het product van de server; hier
// staan ze als vaste tekst en wordt niets gerekend.
import { variant, staat } from "../runtime.mjs";

const N = "nw-expertprofiel-";
const X = "im-x-expertprofiel-";

// Kleine pictogrammen (lucide-vormen), altijd aria-hidden.
const svg = (pad, maat = 16) =>
  `<svg class="${N}ico" width="${maat}" height="${maat}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${pad}</svg>`;
const icoTerug = svg(`<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>`);
const icoSchild = svg(`<path d="M20 13c0 5-3.5 7.5-7.7 9a1 1 0 0 1-.6 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.2-2.7a1.2 1.2 0 0 1 1.6 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>`, 14);
const icoPin = svg(`<path d="M20 10c0 5-5.5 10.2-7.4 11.8a1 1 0 0 1-1.2 0C9.5 20.2 4 15 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>`);
const icoWereld = svg(`<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>`);
const icoBericht = svg(`<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>`);
const icoPersoon = (m) => svg(`<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>`, m);
const icoLabel = svg(`<path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z"/><circle cx="7.5" cy="7.5" r=".5"/>`, 14);
const icoHeadset = svg(`<path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z"/>`);
const icoExtern = svg(`<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>`);
const icoPijl = svg(`<path d="m6 9 6 6 6-6"/>`);
const icoMic = svg(`<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>`, 14);
const icoSluit = svg(`<path d="M18 6 6 18"/><path d="m6 6 12 12"/>`);

const badge = (toon, tekst, ico = "") => `<span class="badge badge-${toon} ${N}badge">${ico}${tekst}</span>`;

// ---------- Gegevens (verzonnen) ----------
const ORG = { naam: "Kantoor Vechtzicht", kort: "Administratie, btw en jaarrekening voor zzp en mkb" };
const LABELS = [
  badge("succes", "KvK gecontroleerd op 12-10-2026", icoSchild),
  badge("succes", "Zeggenschap gecontroleerd via e-mail op het domein", icoSchild),
  badge("succes", "Btw-id gecontroleerd", icoSchild),
  badge("info", "Biedt Experthulp"),
];
const OVER = "Wij helpen ondernemers in de regio Utrecht met hun administratie, de btw-aangifte en de jaarrekening.";

const EXPERTS = {
  fenna: {
    naam: "Fenna de Wit",
    kop: "Btw-vragen helder beantwoord",
    score: "4,7",
    aantal: "23 beoordelingen",
    korting: true,
    diensten: ["Btw-aangifte nakijken", "Kleineondernemersregeling", "Inrichting"],
    pitch: "Ik help zzp'ers en kleine bv's met de btw-aangifte en de kleineondernemersregeling.",
    status: ["succes", "Nu beschikbaar"],
    beroep: "Belastingadviseur · NOB",
    beroepOk: true,
    kanalen: "Chat · Video — Reservering op de kaart",
    prijs: "€&nbsp;32,67",
    excl: "€&nbsp;27,00",
    vb: ["€&nbsp;32,67", "€&nbsp;65,34", "€&nbsp;130,68"],
    sessies: "41 afgeronde sessies",
    beo: [
      [5, "november 2026", "Heel duidelijk uitgelegd."],
      [4, "oktober 2026", "Snel geholpen met mijn suppletie, fijne uitleg over de stappen."],
    ],
  },
  joris: {
    naam: "Joris Bakker",
    kop: "Jaarrekening en inrichting",
    score: null,
    korting: false,
    diensten: ["Jaarrekening", "Rekeningschema en inrichting"],
    pitch: "Voor de eerste jaarrekening van je bv of een nieuw rekeningschema.",
    status: ["aandacht", "Bezet"],
    beroep: "Boekhouder · NOAB",
    beroepOk: false,
    kanalen: "Chat · Spraak — Achteraf met betaallink",
    prijs: "€&nbsp;24,20",
    excl: "€&nbsp;20,00",
    vb: ["€&nbsp;24,20", "€&nbsp;48,40", "€&nbsp;96,80"],
    sessies: "8 afgeronde sessies",
    beo: [],
  },
};

const sterren = (n) =>
  `<span class="${N}sterren" role="img" aria-label="${n} van 5 sterren">${[1, 2, 3, 4, 5].map((i) => `<span aria-hidden="true" class="${i <= n ? N + "vol" : ""}">★</span>`).join("")}</span>`;

const beoRegel = (e) =>
  e.score
    ? `<span class="${N}beoregel"><span aria-hidden="true" class="${N}ster">★</span><strong>${e.score}</strong> <span class="${N}zacht">(${e.aantal})</span></span>`
    : `<span class="${N}zacht ${N}klein">Nog geen beoordelingen</span>`;

// ExpertProfielKop: afbeelding (hier de terugval met pictogram), kop, naam, beoordeling, korting, diensten.
const profielKop = (e, compact = false) => `<div class="${N}pkop">
  <span class="${N}afb${compact ? " " + N + "afb-k" : ""}" aria-hidden="true">${icoPersoon(compact ? 24 : 32)}</span>
  <div class="${N}pkop-t">
    <p class="${N}titel">${e.kop}</p>
    <p class="${N}zacht ${N}klein">${e.naam}</p>
    ${beoRegel(e)}
    ${
      e.korting && !compact
        ? `<div>${badge("succes", "10\u00a0% korting tot 31-12-2026", icoLabel)}<p class="${N}zacht ${N}klein">Zonder korting: <del>€&nbsp;36,30</del> · <del>€&nbsp;72,60</del> · <del>€&nbsp;145,20</del> (15, 30 en 60 minuten)</p></div>`
        : ""
    }
    <ul class="${N}diensten" aria-label="Diensten">${e.diensten.slice(0, compact ? 2 : 10).map((d) => `<li>${d}</li>`).join("")}</ul>
  </div>
</div>`;

// Aanbodkaart met Prijsopgave.
const aanbod = (e) => `<article class="${N}aanbod" aria-label="${e.naam}">
  <div class="${N}aanbod-k"><h4>${e.naam}</h4>${badge(e.status[0], e.status[1])}</div>
  <p class="${N}tekst">${e.beroep}</p>
  ${e.beroepOk ? badge("succes", "Beroepsorganisatie gecontroleerd", icoSchild) : badge("neutraal", "Beroepsorganisatie opgegeven door de expert")}
  <p class="${N}zacht ${N}klein">${e.kanalen}</p>
  <div class="${N}prijs">
    <p class="${N}titel"><span class="${N}geld">${e.prijs}</span> per 15 minuten <span class="${N}zacht ${N}klein">(incl. btw)</span></p>
    <p class="${N}zacht"><span class="${N}geld">${e.excl}</span> per 15 minuten excl. btw, per begonnen eenheid</p>
    <p class="${N}zacht">15 min <span class="${N}geld">${e.vb[0]}</span> · 30 min <span class="${N}geld">${e.vb[1]}</span> · 60 min <span class="${N}geld">${e.vb[2]}</span> (incl. btw)</p>
  </div>
  ${e.kanalen.split(" — ")[0] !== "Chat" ? `<div>${badge("info", "Dit gesprek wordt uitgeschreven", icoMic)}</div>` : ""}
  <p class="${N}zacht ${N}klein">${e.sessies}</p>
  ${
    e.status[1] === "Nu beschikbaar"
      ? `<a class="btn btn-primary ${N}knop" href="#nw-expertprofiel-voorbeeld" data-ep-link>${icoHeadset}Hulp vragen</a>`
      : `<p class="${N}zacht ${N}klein">Nu niet beschikbaar voor Experthulp</p>`
  }
</article>`;

const beoLijst = (e) =>
  e.beo.length
    ? `<ul class="${N}beolijst">${e.beo.map(([s, m, t]) => `<li><p class="${N}zacht ${N}klein ${N}beokop">${sterren(s)}<span>Hulpvrager · ${m}</span></p><p class="${N}tekst">${t}</p></li>`).join("")}</ul>`
    : "";

const beoSectie = (e, idp) =>
  e.beo.length
    ? `<section class="${N}beo" aria-labelledby="${idp}-beo"><h5 id="${idp}-beo">Beoordelingen van hulpvragers</h5>${beoLijst(e)}</section>`
    : "";

const expert = (e, idp, metPitch = true) => `<div class="${N}expert">
  ${profielKop(e)}
  ${metPitch ? `<p class="${N}tekst">${e.pitch}</p>` : ""}
  ${aanbod(e)}
  ${beoSectie(e, idp)}
</div>`;

const vestiging = ({ naam, hoofd, adres, alleenPlaats, tel, nummer, ok }) => `<li class="${N}vest">
  <p class="${N}titel ${N}rij">${icoPin}<span>${naam}</span>${hoofd ? `<span class="${N}zacht ${N}klein">· Hoofdvestiging</span>` : ""}</p>
  <p class="${N}tekst">${adres}</p>
  ${alleenPlaats ? `<p class="${N}zacht ${N}klein">De organisatie toont hier alleen de plaats.</p>` : ""}
  ${tel ? `<p class="${N}klein">${tel}</p>` : ""}
  ${nummer ? `<p class="${N}zacht ${N}klein">Vestigingsnummer ${nummer}</p>` : ""}
  ${ok ? badge("succes", `Vestiging gecontroleerd op ${ok}`, icoSchild) : badge("neutraal", "Adres opgegeven door de organisatie")}
</li>`;

const V_UTRECHT = { naam: "Utrecht", hoofd: true, adres: "Oudegracht 120, 3511 AX Utrecht", tel: "030 123 45 67", nummer: "000012345678", ok: "12-10-2026" };
const V_AMERSFOORT = { naam: "Amersfoort", adres: "Langestraat 8, 3811 AD Amersfoort", ok: null };
const V_ZEIST = { naam: "Zeist", adres: "Zeist", alleenPlaats: true, ok: null };

const dl = (rijen) =>
  `<dl class="${N}dl">${rijen.map(([k, w]) => `<div><dt>${k}</dt><dd>${w}</dd></div>`).join("")}</dl>`;

const RIJEN_VOL = [
  ["KvK-nummer", "12345678"],
  ["Rechtsvorm", "Bv"],
  ["Adres", "Oudegracht 120, 3511 AX Utrecht"],
  ["Plaats", "Utrecht"],
  ["Btw-id", "NL001234567B01"],
  ["Specialismen", "Btw-aangifte, Jaarrekening, Starters en zzp"],
  ["Talen", "Nederlands, Engels"],
  ["Werkgebied", "Utrecht, Gelderland"],
  ["Telefoon", "030 123 45 67"],
];
const RIJEN_PLAATS = RIJEN_VOL.filter(([k]) => k !== "Adres" && k !== "Telefoon");

const terug = `<a class="${N}terug" href="#nw-expertprofiel-voorbeeld" data-ep-link>${icoTerug}Gids</a>`;
const paginakop = (kort = true) => `<header class="${N}kop"><h3>${ORG.naam}</h3>${kort ? `<p class="${N}zacht">${ORG.kort}</p>` : ""}</header>`;
const acties = `<div class="${N}acties"><a class="${N}link" href="#nw-expertprofiel-voorbeeld" data-ep-link>${icoWereld}Website</a><button type="button" class="btn btn-secondary ${N}knop" data-ep-link>${icoBericht}Bericht sturen</button></div>`;
const labelsRij = (extra = "") => `<div class="${N}labels${extra}">${LABELS.join("")}</div>`;

const vestSectie = (lijst, idp) =>
  `<section class="${N}sectie" aria-labelledby="${idp}-vest"><h4 id="${idp}-vest" class="${N}h">Vestigingen</h4><ul class="${N}vlijst">${lijst.map(vestiging).join("")}</ul></section>`;

const expertSectie = (groepen, idp) =>
  `<section class="${N}sectie" aria-labelledby="${idp}-exp"><h4 id="${idp}-exp" class="${N}h">Experts van deze organisatie</h4>${groepen
    .map(([kop, lijst], i) => `<div class="${N}groep">${kop ? `<h5 class="${N}titel">${kop}</h5>` : ""}<div class="${N}elijst">${lijst.map((e, j) => expert(e, `${idp}-${i}-${j}`)).join("")}</div></div>`)
    .join("")}</section>`;

const profiel = ({ idp, rijen = RIJEN_VOL, vest = [V_UTRECHT], groepen = [["", [EXPERTS.fenna, EXPERTS.joris]]] }) => `<div class="${N}p">
  ${terug}
  ${paginakop()}
  ${labelsRij()}
  <p class="${N}over">${OVER}</p>
  ${dl(rijen)}
  ${acties}
  ${vestSectie(vest, idp)}
  ${expertSectie(groepen, idp)}
</div>`;

// Kleine vorm voor de varianten: kop, labels, één vestiging en één expert.
const klein = (inhoud) => `<div class="${N}p ${N}p-klein">${inhoud}</div>`;

// ---------- CSS ----------
export const css = `
.states > .state:has(.${N}vol), .im-grid > .im-state:has(.${N}vol) { grid-column: 1 / -1; }
.${N}p { container-type: inline-size; width: 100%; min-width: 0; display: flex; flex-direction: column; gap: 14px; text-align: left; color: var(--on-surface); font-size: .9rem; }
.${N}p p, .${N}p h3, .${N}p h4, .${N}p h5, .${N}p ul, .${N}p dl, .${N}p dd { margin: 0; }
.${N}p ul { padding: 0; list-style: none; }
.${N}ico { flex: none; }
.${N}zacht { color: var(--on-surface-variant); }
.${N}klein { font-size: .8rem; }
.${N}tekst { font-size: .9rem; }
.${N}titel { font-size: .95rem; font-weight: 600; }
.${N}geld { white-space: nowrap; font-variant-numeric: tabular-nums; }
.${N}rij { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.${N}badge { white-space: normal; max-width: 100%; }
.${N}badge .${N}ico { margin-right: 2px; }
.${N}terug, .${N}link { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; color: var(--primary); text-decoration: none; align-self: flex-start; }
.${N}terug:hover, .${N}link:hover { text-decoration: underline; }
.${N}kop h3 { font-size: 1.25rem; line-height: 1.25; }
.${N}kop p { margin-top: 2px; }
.${N}labels { display: flex; flex-wrap: wrap; gap: 8px; }
.${N}over { max-width: 48rem; font-size: 1rem; }
.${N}dl { display: grid; gap: 4px 24px; max-width: 48rem; }
.${N}dl > div { display: contents; }
.${N}dl dt { font-size: .8rem; font-weight: 600; color: var(--on-surface-variant); }
.${N}dl dd { margin-bottom: 6px; overflow-wrap: break-word; }
@container (min-width: 520px) { .${N}dl { grid-template-columns: 12rem 1fr; } .${N}dl dd { margin-bottom: 0; } }
.${N}acties { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
.${N}knop { min-height: 44px; text-decoration: none; }
.${N}sectie { display: flex; flex-direction: column; gap: 10px; }
.${N}h { font-size: 1.1rem; }
.${N}vlijst, .${N}elijst { display: grid; gap: 12px; }
@container (min-width: 760px) { .${N}vlijst, .${N}elijst { grid-template-columns: 1fr 1fr; align-items: start; } }
.${N}vest { display: flex; flex-direction: column; gap: 4px; align-items: flex-start; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 8px; }
.${N}groep { display: flex; flex-direction: column; gap: 8px; }
.${N}expert { display: flex; flex-direction: column; gap: 12px; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 8px; min-width: 0; }
.${N}pkop { display: flex; gap: 12px; min-width: 0; }
.${N}pkop-t { min-width: 0; flex: 1; display: flex; flex-direction: column; gap: 4px; }
.${N}afb { flex: none; width: 64px; height: 64px; display: inline-flex; align-items: center; justify-content: center; border-radius: 8px; background: var(--surface-container, var(--surface-low)); color: var(--on-surface-variant); }
.${N}afb-k { width: 48px; height: 48px; }
.${N}beoregel { display: inline-flex; align-items: center; gap: 4px; font-size: .8rem; }
.${N}ster, .${N}sterren .${N}vol { color: var(--primary); }
.${N}sterren { display: inline-flex; gap: 1px; color: var(--outline); letter-spacing: 0; }
.${N}diensten { display: flex; flex-wrap: wrap; gap: 4px; }
.${N}diensten li { padding: 2px 8px; border-radius: 6px; background: var(--surface-low); font-size: .8rem; }
.${N}aanbod { display: flex; flex-direction: column; gap: 10px; align-items: flex-start; padding: 14px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); }
.${N}aanbod-k { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; width: 100%; }
.${N}aanbod-k h4 { flex: 1; font-size: 1.05rem; min-width: 8rem; }
.${N}prijs { display: flex; flex-direction: column; gap: 2px; }
.${N}beo { display: flex; flex-direction: column; gap: 8px; }
.${N}beo h5 { font-size: .95rem; }
.${N}beolijst { display: flex; flex-direction: column; gap: 8px; }
.${N}beolijst li { padding: 10px 12px; border-radius: 6px; background: var(--surface-low); }
.${N}beokop { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 4px !important; }
.${N}laden { display: flex; flex-direction: column; gap: 8px; }
.${N}sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
.${N}laden-blok { height: 160px; border-radius: 8px; background: var(--surface-low); }
.${N}p [hidden] { display: none !important; }
.${N}p-klein { gap: 12px; }
.${N}voorstel { border-top: 1px dashed var(--outline-variant); padding-top: 10px; display: flex; flex-direction: column; gap: 8px; align-items: flex-start; }

/* ===== Varianten ===== */
.${X}sk { display: grid; }
.${X}sk > * { grid-area: 1 / 1; min-width: 0; transition: opacity .2s ease; }
.${X}sk[aria-busy="true"] .${X}inhoud { opacity: 0; visibility: hidden; }
.${X}sk:not([aria-busy="true"]) .${X}skelet { opacity: 0; visibility: hidden; }
.${X}skelet { display: flex; flex-direction: column; gap: 10px; }
.${X}skelet i { display: block; height: 14px; border-radius: 6px; background: var(--surface-high, #e3e8f4); }
.${X}sk[aria-busy="true"] .${X}skelet i { animation: ${X}puls 1.2s ease-in-out infinite; }
.${X}skelet .${X}s-kop { height: 22px; width: 60%; }
.${X}skelet .${X}s-labels { display: flex; gap: 6px; height: auto; background: none; animation: none !important; }
.${X}skelet .${X}s-labels i { width: 30%; height: 20px; }
.${X}skelet .${X}s-kaart { height: 96px; border-radius: 8px; }
.${X}skelet .${X}s-kort { width: 75%; }
@keyframes ${X}puls { 50% { opacity: .55; } }
.${X}bediening { display: flex; flex-wrap: wrap; gap: 8px; }

.${X}uk-knop { display: flex; align-items: center; justify-content: space-between; gap: 8px; width: 100%; min-height: 44px; padding: 0 12px; border: 1px solid var(--outline-variant); border-radius: 6px; background: var(--surface-lowest); color: var(--on-surface); font: inherit; font-weight: 600; cursor: pointer; text-align: left; }
.${X}uk-knop:hover { background: var(--surface-low); }
.${X}uk-knop .${N}ico { transition: transform .25s cubic-bezier(.2,.8,.2,1); }
.${X}uk-knop[aria-expanded="true"] .${N}ico { transform: rotate(180deg); }
.${X}uk { display: grid; grid-template-rows: 0fr; opacity: 0; transition: grid-template-rows .25s cubic-bezier(.2,.8,.2,1), opacity .25s ease; }
.${X}uk > div { overflow: hidden; min-height: 0; }
.${X}uk.${X}open { grid-template-rows: 1fr; opacity: 1; }
.${X}uk:not(.${X}open) { visibility: hidden; transition: grid-template-rows .25s cubic-bezier(.2,.8,.2,1), opacity .25s ease, visibility 0s .25s; }

.${X}tabs { position: relative; display: flex; gap: 2px; padding: 3px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); overflow-x: auto; scrollbar-width: none; }
.${X}tab { position: relative; z-index: 1; flex: 1 0 auto; min-height: 44px; padding: 0 12px; border: 0; border-radius: 6px; background: transparent; color: var(--on-surface-variant); font: inherit; font-size: .85rem; font-weight: 600; cursor: pointer; white-space: nowrap; }
.${X}tab[aria-selected="true"] { color: var(--primary); }
.${X}markering { position: absolute; z-index: 0; top: 3px; bottom: 3px; left: 0; width: var(--w, 0px); transform: translateX(var(--x, 3px)); border-radius: 6px; background: var(--surface-lowest); border: 1px solid var(--outline-variant); transition: transform .2s cubic-bezier(.2,.8,.2,1), width .2s cubic-bezier(.2,.8,.2,1); }
.${X}paneel { display: flex; flex-direction: column; gap: 10px; }

.${X}tel { width: 100%; max-width: 340px; margin: 0 auto; border: 1px solid var(--outline); border-radius: 22px; padding: 8px; background: var(--surface-low); }
.${X}scherm { display: flex; flex-direction: column; position: relative; height: 430px; overflow: hidden; border-radius: 16px; background: var(--surface-lowest); border: 1px solid var(--outline-variant); }
.${X}rol { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; }
.${X}rol .${N}p { padding: 0 12px 16px; }
.${X}vast { position: sticky; top: 0; z-index: 2; display: flex; align-items: center; gap: 6px; min-height: 52px; padding: 4px 8px 4px 4px; background: var(--surface-lowest); border-bottom: 1px solid transparent; transition: border-color .2s ease; }
.${X}vast::after { content: ""; position: absolute; inset: auto 0 -8px; height: 8px; background: linear-gradient(rgba(15,42,92,.10), transparent); opacity: 0; transition: opacity .2s ease; pointer-events: none; }
.${X}vast .${X}vt { min-width: 0; flex: 1; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; opacity: 0; transform: translateY(4px); transition: opacity .2s ease, transform .2s cubic-bezier(.2,.8,.2,1); }
.${X}los .${X}vast { border-bottom-color: var(--outline-variant); }
.${X}los .${X}vast::after { opacity: 1; }
.${X}los .${X}vast .${X}vt { opacity: 1; transform: none; }
.${X}icoknop { flex: none; width: 44px; height: 44px; display: inline-flex; align-items: center; justify-content: center; border: 0; border-radius: 50%; background: transparent; color: var(--primary); cursor: pointer; }
.${X}icoknop:hover { background: var(--surface-low); }
.${X}onder { position: sticky; bottom: 0; z-index: 2; display: flex; gap: 8px; padding: 8px 12px; background: var(--surface-lowest); border-top: 1px solid var(--outline-variant); }
.${X}onder .btn { flex: 1; }

.${X}ekaart { display: flex; width: 100%; align-items: center; gap: 10px; min-height: 64px; padding: 10px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); color: inherit; font: inherit; text-align: left; cursor: pointer; }
.${X}ekaart:hover { background: var(--surface-low); }
.${X}ekaart .${N}pkop { flex: 1; }
.${X}sluier { position: absolute; inset: 0; z-index: 3; background: rgba(15,42,92,.28); opacity: 0; visibility: hidden; transition: opacity .25s ease, visibility 0s .25s; }
.${X}blad { position: absolute; left: 0; right: 0; bottom: 0; z-index: 4; max-height: 88%; display: flex; flex-direction: column; border-radius: 16px 16px 0 0; background: var(--surface-lowest); border-top: 1px solid var(--outline-variant); transform: translateY(104%); visibility: hidden; transition: transform .28s cubic-bezier(.2,.8,.2,1), visibility 0s .28s; }
.${X}blad-k { display: flex; align-items: center; gap: 8px; padding: 6px 6px 6px 14px; border-bottom: 1px solid var(--outline-variant); }
.${X}blad-k h4 { flex: 1; min-width: 0; font-size: 1rem; }
.${X}blad-r { overflow-y: auto; padding: 12px; display: flex; flex-direction: column; gap: 12px; }
.${X}open-blad .${X}sluier { opacity: 1; visibility: visible; transition: opacity .25s ease; }
.${X}open-blad .${X}blad { transform: none; visibility: visible; transition: transform .28s cubic-bezier(.2,.8,.2,1); }

.${N}p .${X}route { position: relative; display: flex; flex-direction: column; gap: 12px; padding-left: 24px; }
.${X}route::before { content: ""; position: absolute; left: 8px; top: 18px; bottom: 18px; width: 2px; border-radius: 2px; background: linear-gradient(#316bf3, #00288e); transform-origin: top; }
.${X}route > li { position: relative; }
.${X}route > li::before { content: ""; position: absolute; left: -21px; top: 16px; width: 10px; height: 10px; border-radius: 50%; background: var(--surface-lowest); border: 2px solid #316bf3; }
.${X}route > li:first-child::before { background: #316bf3; }
.${X}gespeeld.${X}route::before { animation: ${X}lijn .5s cubic-bezier(.2,.8,.2,1) both; }
.${X}gespeeld.${X}route > li { animation: ${X}punt .3s cubic-bezier(.2,.8,.2,1) both; }
.${X}gespeeld.${X}route > li:nth-child(2) { animation-delay: .12s; }
.${X}gespeeld.${X}route > li:nth-child(3) { animation-delay: .24s; }
@keyframes ${X}lijn { from { transform: scaleY(0); } }
@keyframes ${X}punt { from { opacity: 0; transform: translateY(6px); } }

.${X}glans { position: relative; overflow: hidden; border-radius: 8px; padding: 10px; border: 1px solid var(--outline-variant); background: linear-gradient(135deg, #f5f8ff, #f8f6ff); }
.${X}glans::after { content: ""; position: absolute; inset: 0; background: linear-gradient(105deg, transparent 35%, rgba(255,255,255,.75) 50%, transparent 65%); transform: translateX(-110%); pointer-events: none; }
.${X}gespeeld.${X}glans::after { animation: ${X}veeg .6s .1s cubic-bezier(.2,.8,.2,1) 1 both; }
@keyframes ${X}veeg { to { transform: translateX(110%); } }
.${X}glans .${N}labels { position: relative; z-index: 1; }

.${X}tip { display: flex; flex-direction: column; gap: 8px; align-items: flex-start; }
.${X}tip .btn { position: relative; }
.${X}ring { width: 16px; height: 16px; border-radius: 50%; border: 2px solid currentColor; border-right-color: transparent; display: none; }
.${X}bezig .${X}ring { display: inline-block; animation: ${X}draai .7s linear infinite; }
.${X}bezig .${X}tip-ico { display: none; }
@keyframes ${X}draai { to { transform: rotate(360deg); } }
.${X}fout { color: var(--kritiek-tekst, #a1271e); font-size: .8rem; font-weight: 600; }
.${X}fout:not(:empty) { animation: ${X}in .2s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}in { from { opacity: 0; transform: translateY(-4px); } }

@media (prefers-reduced-motion: reduce) {
  .${X}uk, .${X}markering, .${X}blad, .${X}sluier, .${X}vast, .${X}vast .${X}vt, .${X}sk > * { transition: none !important; }
  .${X}route::before, .${X}route > li, .${X}glans::after, .${X}fout { animation: none !important; }
}
`;

// ---------- JS ----------
export const js = `(() => {
  const X = "${X}";
  const fig = (el) => el.closest("figure");
  const laad = (sk) => {
    if (!sk || sk.dataset.bezig) return;
    sk.dataset.bezig = "1";
    sk.setAttribute("aria-busy", "true");
    const st = fig(sk).querySelector("[data-ep-status]");
    if (st) st.textContent = "Bezig met laden…";
    setTimeout(() => {
      sk.removeAttribute("aria-busy");
      delete sk.dataset.bezig;
      if (st) st.textContent = "Profiel geladen.";
    }, 1200);
  };
  const zetMarkering = (lijst) => {
    const sel = lijst.querySelector("[aria-selected='true']");
    const m = lijst.querySelector("." + X + "markering");
    if (!sel || !m) return;
    const x = sel.offsetLeft, w = sel.offsetWidth;
    m.style.setProperty("--x", x + "px");
    m.style.setProperty("--w", w + "px");
  };
  const kies = (tab, focus) => {
    const lijst = tab.closest("[role=tablist]");
    const f = fig(tab);
    lijst.querySelectorAll("[role=tab]").forEach((t) => {
      const aan = t === tab;
      t.setAttribute("aria-selected", aan ? "true" : "false");
      t.tabIndex = aan ? 0 : -1;
      const p = f.querySelector("#" + t.getAttribute("aria-controls"));
      if (p) p.hidden = !aan;
    });
    zetMarkering(lijst);
    if (focus) tab.focus({ preventScroll: true });
  };
  const openBlad = (knop) => {
    const s = knop.closest("." + X + "scherm");
    const blad = s.querySelector("." + X + "blad");
    const h = blad.querySelector("h4");
    const bron = s.querySelector("#" + knop.dataset.epBlad);
    blad.querySelector("." + X + "blad-r").innerHTML = bron.innerHTML;
    h.textContent = knop.dataset.epNaam;
    blad._opener = knop;
    knop.setAttribute("aria-expanded", "true");
    s.classList.add(X + "open-blad");
    blad.removeAttribute("inert");
    const rol = s.querySelector("." + X + "rol");
    if (rol) rol.setAttribute("inert", "");
    setTimeout(() => blad.querySelector("[data-ep-sluit]").focus({ preventScroll: true }), 30);
  };
  const sluitBlad = (s) => {
    const blad = s.querySelector("." + X + "blad");
    if (!s.classList.contains(X + "open-blad")) return;
    s.classList.remove(X + "open-blad");
    blad.setAttribute("inert", "");
    const rol = s.querySelector("." + X + "rol");
    if (rol) rol.removeAttribute("inert");
    if (blad._opener) { blad._opener.setAttribute("aria-expanded", "false"); blad._opener.focus({ preventScroll: true }); }
  };
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;
    const link = t.closest("[data-ep-link]");
    if (link && link.closest("[data-immersief], .state")) { e.preventDefault(); }
    const l = t.closest("[data-ep-laad]");
    if (l) { laad(fig(l).querySelector("." + X + "sk")); return; }
    const uk = t.closest("[data-ep-uk]");
    if (uk) {
      const p = fig(uk).querySelector("#" + uk.getAttribute("aria-controls"));
      const open = uk.getAttribute("aria-expanded") !== "true";
      uk.setAttribute("aria-expanded", open ? "true" : "false");
      p.classList.toggle(X + "open", open);
      return;
    }
    const tab = t.closest("." + X + "tab");
    if (tab) { kies(tab, false); return; }
    const b = t.closest("[data-ep-blad]");
    if (b) { openBlad(b); return; }
    const sl = t.closest("[data-ep-sluit]");
    if (sl) { sluitBlad(sl.closest("." + X + "scherm")); return; }
    if (t.classList.contains(X + "sluier")) { sluitBlad(t.closest("." + X + "scherm")); return; }
    const tip = t.closest("[data-ep-tip]");
    if (tip) {
      if (tip.classList.contains(X + "bezig")) return;
      const f = fig(tip).querySelector("[data-ep-fout]");
      f.textContent = "";
      tip.classList.add(X + "bezig");
      tip.setAttribute("aria-busy", "true");
      setTimeout(() => {
        tip.classList.remove(X + "bezig");
        tip.removeAttribute("aria-busy");
        f.textContent = "De website kon niet worden geopend.";
      }, 700);
    }
  });
  document.addEventListener("keydown", (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;
    const open = t.closest("." + X + "scherm." + X + "open-blad") ||
      (t === document.body || t === document.documentElement ? document.querySelector("." + X + "scherm." + X + "open-blad") : null);
    if (e.key === "Escape") {
      if (open) { e.preventDefault(); sluitBlad(open); }
      return;
    }
    if (e.key === "Tab" && open) {
      // Focusval: Tab en Shift+Tab blijven binnen het open blad.
      const blad = open.querySelector("." + X + "blad");
      const f = [...blad.querySelectorAll("a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex='-1'])")].filter((el) => el.getClientRects().length);
      if (!f.length) return;
      const eerste = f[0], laatste = f[f.length - 1];
      if (!blad.contains(t)) { e.preventDefault(); eerste.focus({ preventScroll: true }); }
      else if (e.shiftKey && t === eerste) { e.preventDefault(); laatste.focus({ preventScroll: true }); }
      else if (!e.shiftKey && t === laatste) { e.preventDefault(); eerste.focus({ preventScroll: true }); }
      return;
    }
    if (!t.classList.contains(X + "tab")) return;
    const tabs = [...t.closest("[role=tablist]").querySelectorAll("[role=tab]")];
    let i = tabs.indexOf(t);
    if (e.key === "ArrowRight") i = (i + 1) % tabs.length;
    else if (e.key === "ArrowLeft") i = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") i = 0;
    else if (e.key === "End") i = tabs.length - 1;
    else return;
    e.preventDefault();
    kies(tabs[i], true);
  });
  document.addEventListener("scroll", (e) => {
    const r = e.target;
    if (!(r instanceof Element) || !r.classList.contains(X + "rol")) return;
    r.parentElement.classList.toggle(X + "los", r.scrollTop > 8);
  }, { capture: true, passive: true });
  // Route en lichtstreep spelen eenmaal per paginabezoek, bij het eerste tonen; Opnieuw afspelen start ze opnieuw.
  const eenmaal = document.querySelectorAll("." + X + "route, ." + X + "glans");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((items) => items.forEach((it) => {
      if (!it.isIntersecting) return;
      it.target.classList.add(X + "gespeeld");
      io.unobserve(it.target);
    }));
    eenmaal.forEach((el) => io.observe(el));
  }
  const startTabs = () => document.querySelectorAll("." + X + "tabs").forEach(zetMarkering);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", startTabs); else startTabs();
  window.addEventListener("resize", startTabs, { passive: true });
  document.addEventListener("im-herspeel", (e) => {
    const f = e.target instanceof Element ? e.target.closest("figure") || e.target : null;
    if (!f) return;
    const sk = f.querySelector("." + X + "sk");
    if (sk) laad(sk);
    f.querySelectorAll("." + X + "route, ." + X + "glans").forEach((el) => el.classList.add(X + "gespeeld"));
    f.querySelectorAll("." + X + "tabs").forEach(zetMarkering);
  });
})();`;

// ---------- Toestanden ----------
const staten = [
  staat(
    "Volledig",
    `<div class="${N}vol">${profiel({ idp: "nw-expertprofiel-a" })}</div>`,
    "De vermelding zoals `VermeldingPage` haar opbouwt: terug naar de gids, controlelabels, de toelichting, de gegevens (`dl`), Website en Bericht sturen, de vestigingen en per expert de profielkop, de verkooptekst, de aanbodkaart (met de chip *Dit gesprek wordt uitgeschreven* bij een ander kanaal dan chat) en de nieuwste beoordelingen. In het product staan naam en korte tekst in de kop van de Hub (`ChatShell`); hier staan ze in het profiel. De beoordelingen tonen geen naam (*Hulpvrager · november 2026*). Op een breed scherm staan de experts naast elkaar (`xl:grid-cols-2`), smal onder elkaar.",
  ),
  staat(
    "Alleen plaats (adres verborgen)",
    klein(`${terug}${paginakop(false)}${labelsRij()}${dl(RIJEN_PLAATS.slice(0, 4))}${vestSectie([V_ZEIST], "nw-expertprofiel-b")}`),
    "Kiest de organisatie *alleen plaats tonen* (GS-B13), dan ontbreekt de rij Adres en toont de vestiging alleen de plaats met de zin *De organisatie toont hier alleen de plaats.* Zonder controle staat er eerlijk *Adres opgegeven door de organisatie*.",
  ),
  staat(
    "Meerdere vestigingen",
    klein(
      `${paginakop(false)}${vestSectie([V_UTRECHT, V_AMERSFOORT], "nw-expertprofiel-c")}<section class="${N}sectie" aria-labelledby="nw-expertprofiel-c-exp"><h4 id="nw-expertprofiel-c-exp" class="${N}h">Experts van deze organisatie</h4><div class="${N}groep"><h5 class="${N}titel">Utrecht</h5><div class="${N}expert">${profielKop(EXPERTS.fenna, true)}</div></div><div class="${N}groep"><h5 class="${N}titel">Op afstand of vanuit de hele organisatie</h5><div class="${N}expert">${profielKop(EXPERTS.joris, true)}</div></div></section>`,
    ),
    "Met meer dan één vestiging groepeert `expertGroepen` de experts per vestiging, met *Op afstand of vanuit de hele organisatie* als laatste groep. Elke vestiging heeft haar eigen controlelabel. De expertkaarten zijn hier ingekort tot de kop.",
  ),
  staat(
    "Laden",
    klein(`${terug}<div class="${N}laden" role="status" aria-live="polite" aria-busy="true"><span class="${N}sr">Bezig met laden…</span><div class="${N}laden-blok" aria-hidden="true"></div></div>`),
    "Zolang `directoryEntry` laadt toont het product `Laden`: zichtbaar is alleen één leeg vlak van 160 px; de tekst *Bezig met laden…* staat er alleen voor schermlezers (`sr-only`, in een `role=status` met `aria-busy`). Het vlak heeft niet de vorm van het profiel; zie verbeterpunten en de variant *Skelet in de vorm van het profiel*.",
  ),
  staat(
    "Niet gevonden of fout",
    klein(
      `${terug}<div class="alert alert-aandacht" role="alert"><strong>Deze organisatie staat niet (meer) in de gids.</strong></div><div class="${N}voorstel"><span class="${N}zacht ${N}klein">Voorstel, nog niet gebouwd:</span><button type="button" class="btn btn-secondary ${N}knop" data-ep-link>Opnieuw proberen</button></div>`,
    ),
    "Elke fout van `directoryEntry` wordt nu dezelfde aandachtsmelding *Deze organisatie staat niet (meer) in de gids.*, ook een netwerkfout; er is alleen de link terug naar de gids. De knop *Opnieuw proberen* onder de streep bestaat in het product *niet*: dat is een voorstel.",
  ),
];

// ---------- Varianten ----------
const kleinProfiel = (idp, extra = "") =>
  `${paginakop(false)}${labelsRij()}${vestSectie([V_UTRECHT], idp)}${extra}`;

const v1 = variant(
  "Skelet in de vorm van het profiel",
  klein(`<div class="${X}sk">
    <div class="${X}skelet" aria-hidden="true"><i class="${X}s-kop"></i><span class="${X}s-labels"><i></i><i></i><i></i></span><i></i><i class="${X}s-kort"></i><i class="${X}s-kaart"></i><i class="${X}s-kaart"></i></div>
    <div class="${X}inhoud ${N}p-klein ${N}p">${paginakop(false)}${labelsRij()}<p class="${N}over">${OVER}</p><div class="${N}expert">${profielKop(EXPERTS.fenna, true)}</div></div>
  </div>
  <p class="${N}zacht ${N}klein" role="status" data-ep-status></p>
  <div class="${X}bediening"><button type="button" class="btn btn-secondary ${N}knop" data-ep-laad>Opnieuw laden</button></div>`),
  "Tijdens het laden staat een skelet met de maat van kop, labels, tekst en expertkaarten op de plek van het profiel; de puls loopt alleen zolang er geladen wordt en de inhoud vloeit in 200 ms over. Zo verspringt de pagina niet. Klik *Opnieuw laden* om het te zien.",
);

const v2id = `${X}uk-p`;
const v2 = variant(
  "Beoordelingen die uitklappen",
  klein(`<div class="${N}expert">${profielKop(EXPERTS.fenna, true)}
    <button type="button" class="${X}uk-knop" aria-expanded="false" aria-controls="${v2id}" data-ep-uk><span>Beoordelingen van hulpvragers (2)</span>${icoPijl}</button>
    <div class="${X}uk" id="${v2id}"><div>${beoLijst(EXPERTS.fenna)}</div></div>
  </div><div class="${N}expert">${profielKop(EXPERTS.joris, true)}</div>`),
  "De nieuwste beoordelingen per expert zitten achter een knop met `aria-expanded`; hoogte en doorzichtigheid veranderen samen in 250 ms en de pijl draait mee. Op een telefoon blijft de lijst van experts zo kort. Een voorstel: het product toont de beoordelingen nu altijd open.",
);

const tab = (i, naam, sel) =>
  `<button type="button" role="tab" class="${X}tab" id="${X}tab-${i}" aria-controls="${X}pan-${i}" aria-selected="${sel}" tabindex="${sel ? 0 : -1}">${naam}</button>`;
const v3 = variant(
  "Vestiging kiezen, experts volgen",
  klein(`${paginakop(false)}
    <div class="${X}tabs" role="tablist" aria-label="Experts per vestiging"><span class="${X}markering" aria-hidden="true"></span>${tab(0, "Utrecht", true)}${tab(1, "Amersfoort", false)}${tab(2, "Op afstand", false)}</div>
    <div class="${X}paneel" role="tabpanel" id="${X}pan-0" aria-labelledby="${X}tab-0"><ul class="${N}vlijst">${vestiging(V_UTRECHT)}</ul><div class="${N}expert">${profielKop(EXPERTS.fenna, true)}</div></div>
    <div class="${X}paneel" role="tabpanel" id="${X}pan-1" aria-labelledby="${X}tab-1" hidden><ul class="${N}vlijst">${vestiging(V_AMERSFOORT)}</ul><p class="${N}zacht">Bij deze vestiging is nu geen expert aangemeld.</p></div>
    <div class="${X}paneel" role="tabpanel" id="${X}pan-2" aria-labelledby="${X}tab-2" hidden><p class="${N}zacht ${N}klein">Op afstand of vanuit de hele organisatie</p><div class="${N}expert">${profielKop(EXPERTS.joris, true)}</div></div>`),
  "Met meerdere vestigingen kiest men bovenaan een vestiging; de markering glijdt in 200 ms naar het gekozen tabblad en daaronder staan alleen die vestiging en haar experts. Pijltjestoetsen, Home en End werken. Een voorstel: het product toont alle groepen onder elkaar; de zin over Amersfoort is voorbeeldtekst.",
);

const v4 = variant(
  "Telefoon: kop die bij scrollen loskomt",
  `<div class="${X}tel"><div class="${X}scherm">
    <div class="${X}vast"><a class="${X}icoknop" href="#nw-expertprofiel-voorbeeld" aria-label="Terug naar de gids" data-ep-link>${icoTerug}</a><span class="${X}vt" aria-hidden="true">${ORG.naam}</span></div>
    <div class="${X}rol" tabindex="0" aria-label="Profiel van ${ORG.naam}, scrollbaar"><div class="${N}p">${paginakop()}${labelsRij()}<p class="${N}over">${OVER}</p>${dl(RIJEN_VOL.slice(0, 5))}${vestSectie([V_UTRECHT], X + "t4")}<section class="${N}sectie" aria-labelledby="${X}t4-exp"><h4 id="${X}t4-exp" class="${N}h">Experts van deze organisatie</h4>${expert(EXPERTS.fenna, X + "t4-e")}</section></div>
    <div class="${X}onder"><button type="button" class="btn btn-secondary" data-ep-link>${icoBericht}Bericht sturen</button></div></div>
  </div></div>`,
  "Op een telefoon staat alles onder elkaar. Scroll in het scherm: zodra de naam uit beeld gaat, krijgt de vaste balk in 200 ms een lijn en een zachte schaduw en schuift de naam erin. *Bericht sturen* staat onderaan binnen duimbereik; die knop bestaat in het product alleen als de organisatie een contactpersoon heeft. Een voorstel: het product heeft geen vaste kop of onderbalk; de knop staat daar in de gewone volgorde onder de gegevens.",
);

const v5 = variant(
  "Telefoon: expert als blad",
  `<div class="${X}tel"><div class="${X}scherm">
    <div class="${X}rol"><div class="${N}p" style="padding-top:12px">${paginakop()}${labelsRij()}
      <section class="${N}sectie" aria-labelledby="${X}t5-exp"><h4 id="${X}t5-exp" class="${N}h">Experts van deze organisatie</h4>
      <button type="button" class="${X}ekaart" aria-haspopup="dialog" aria-expanded="false" data-ep-blad="${X}b-fenna" data-ep-naam="${EXPERTS.fenna.naam}">${profielKop(EXPERTS.fenna, true)}</button>
      <button type="button" class="${X}ekaart" aria-haspopup="dialog" aria-expanded="false" data-ep-blad="${X}b-joris" data-ep-naam="${EXPERTS.joris.naam}">${profielKop(EXPERTS.joris, true)}</button>
      </section></div>
      <template id="${X}b-fenna">${aanbod(EXPERTS.fenna)}${beoSectie(EXPERTS.fenna, X + "bf")}</template>
      <template id="${X}b-joris">${aanbod(EXPERTS.joris)}</template>
    </div>
    <div class="${X}sluier" aria-hidden="true"></div>
    <div class="${X}blad" role="dialog" aria-modal="true" aria-labelledby="${X}blad-t" inert><div class="${X}blad-k"><h4 id="${X}blad-t">Expert</h4><button type="button" class="${X}icoknop" aria-label="Sluiten" data-ep-sluit>${icoSluit}</button></div><div class="${X}blad-r ${N}p"></div></div>
  </div></div>`,
  "Op een telefoon staan de experts als korte, gestapelde kaarten; een tik opent de volledige aanbodkaart met de beoordelingen als blad van onderen (280 ms, met sluier). Zolang het blad open is, blijft de focus erin (Tab en Shift+Tab gaan rond, de lijst erachter is `inert`); Escape, de sluitknop of een tik op de sluier sluit het blad en de focus gaat terug naar de kaart. Een voorstel; het product toont de volledige kaart direct.",
);

const v6 = variant(
  "Vestigingen als route",
  klein(`${paginakop(false)}<section class="${N}sectie" aria-labelledby="${X}t6-vest"><h4 id="${X}t6-vest" class="${N}h">Vestigingen</h4><ul class="${X}route">${[V_UTRECHT, V_AMERSFOORT, V_ZEIST].map(vestiging).join("")}</ul></section>`),
  "De vestigingen hangen aan één lijn vanaf de hoofdvestiging (gevulde punt). Bij het eerste tonen tekent de lijn zich eenmaal in 500 ms en vallen de vestigingen kort na elkaar in; daarna staat alles stil, ook als men weg- en terugscrolt; alleen *Opnieuw afspelen* start het opnieuw. De volgorde en de controlelabels blijven die van de lijst.",
);

const v7 = variant(
  "Lichtstreep over de controlelabels",
  klein(`${paginakop(false)}<div class="${X}glans">${labelsRij()}</div><p class="${N}over">${OVER}</p><div class="${N}expert">${profielKop(EXPERTS.fenna, true)}</div>`),
  "Decoratief accent: bij het eerste tonen gaat één keer een zachte lichtstreep (600 ms) over het blok met de controlelabels, als teken dat er iets is nagekeken. De streep speelt eenmaal per paginabezoek en niet opnieuw bij weg- en terugscrollen en zegt niets dat de labels zelf niet zeggen. Alleen voor een plek met het niveau Rijk.",
);

const v8 = variant(
  "Via een tip: rustige foutmelding",
  klein(`${paginakop(false)}<div class="alert alert-info ${X}tip"><strong>Je komt hier via een partnertip.</strong><p class="${N}klein">De Hub ziet dat je deze vermelding opende, omdat je bent aangemeld, maar niet via welke tip je hier kwam.</p>
    <button type="button" class="btn btn-primary ${N}knop" data-ep-tip><span class="${X}ring" aria-hidden="true"></span><span class="${X}tip-ico">${icoExtern}</span>Naar boekhoudpartner.example</button>
    <p class="${X}fout" role="status" data-ep-fout></p></div>${labelsRij()}`),
  "De melding *Je komt hier via een partnertip.* (`VanTip`, alleen in de desktop) met de knop naar de website van de tip. Bezig staat als ring in de knop; mislukt het openen, dan valt *De website kon niet worden geopend.* in 200 ms zacht in onder de knop. In dit voorbeeld mislukt het openen altijd. De uitlegtekst is ingekort.",
);

export const varianten = [v1, v2, v3, v4, v5, v6, v7, v8];

export const sectie = {
  titel: "Expertprofiel (detail van een vermelding)",
  kandidaat: false,
  bronbestand: "apps/web/src/gemeenschap/experthulp/GidsPage.tsx",
  exports: ["VermeldingPage"],
  doel: "De detailpagina van een praktijk in de gids van de Hub: terug naar de gids, de controlelabels (KvK, zeggenschap, btw-id, Biedt Experthulp), de toelichting, de gegevens als lijst, Website en Bericht sturen, de tip *Je komt hier via een partnertip.* (`VanTip`, alleen in de desktop), de vestigingen met hun controlelabel (`VestigingenLijst`) en per expert de profielkop (`ExpertProfielKop`), de verkooptekst, de volledige `Aanbodkaart` en de nieuwste beoordelingen zonder naam (`BeoordelingLijst`). Gebruik het voor de volledige pagina van één vermelding; de tegel in de lijst is `gidsvermelding`, de kaart van één expert `expertkaart`, het algemene patroon met lijst en detail naast elkaar `lijst-detail` en de losse lijst van gegevens `gegevenslijst`. Bestaat als `VermeldingPage` in apps/web/src/gemeenschap/experthulp/GidsPage.tsx (regel 434), maar niet in packages/ui: eigen telling met grep, één bestand bouwt het en één bestand gebruikt het (apps/web/src/gemeenschap/ChatApp.tsx); de tests staan in apps/web/src/gemeenschap/experthulp/gidsprofiel.test.tsx, experthulp.test.tsx en apps/web/src/gemeenschap/gids.test.tsx. Het formulier voor de eigen gegevens van de hulpvrager (apps/web/src/gemeenschap/experthulp/Hulpvragerprofiel.tsx, 303 regels) is een ander onderdeel en staat hier niet.",
  props: [
    ["slug", "string", "De enige prop van `VermeldingPage`: de sleutel van de vermelding. De pagina haalt zelf `api.directoryEntry(slug)` op via `useChat()`."],
    ["vermelding (opgehaald)", "Gidsvermelding | null", "Naam, `short_text` (kop van de Hub), `about`, `labels` (kvk_verified_at, control_verified_at met control_method, vat_verified_at), `offers_experthulp`, kvk_number, legal_form, address, city, vat_id, specialisms, languages, regions, phone, website, contact_username, `branches`, `experts`, `partner_slug`."],
    ["laden (toestand)", "boolean (begint op true)", "Toont `Laden` met één leeg vlak van 160 px tot het verzoek klaar is."],
    ["fout (toestand)", "string | null", "Bij elke fout van het ophalen *Deze organisatie staat niet (meer) in de gids.* als aandachtsmelding; geen opnieuw proberen."],
    ["berichtFout (toestand)", "string | null", "De fout van *Bericht sturen* (`startConversation`), als aandachtsmelding onder de knoppen."],
    ["branches", "GidsVestiging[]", "Per vestiging name, is_main, address, city_only (alleen plaats, GS-B13), phone, branch_number en verified_at; zonder vestigingen geen sectie."],
    ["experts", "ExpertAanbod[]", "Gegroepeerd met `expertGroepen` per vestiging, *Op afstand of vanuit de hele organisatie* als laatste; een groepskop alleen bij meer dan één vestiging."],
    ["PoortContext", "DataPort | null", "Alleen in de desktop: telt het openen en de klik op Website anoniem (RESTB-1) en maakt `VanTip` mogelijk; in de browser is er geen tip."],
  ],
  staten,
  verbeterpunten: [
    "Voorstel: maak de pagina een gedeeld component met een eigen laadtoestand in de vorm van het profiel, zodat de pagina niet verspringt als het lege vlak van 160 px door de echte inhoud wordt vervangen.",
    "Voorstel: onderscheid *niet gevonden* van een netwerk- of serverfout en geef bij een fout een knop *Opnieuw proberen*; nu wordt elke fout de melding *Deze organisatie staat niet (meer) in de gids.*",
    "Bevinding: de tekst `gids.vanTipUitleg` in apps/web/src/gemeenschap/gidsTeksten.ts bevat *De De De De Hub*; in variant 8 staat de tekst zonder die herhaling. Verder hoort de profielkop met de aanbodkaart in `expertkaart` thuis, zodat gids, aanbodstap en dit profiel dezelfde kaart gebruiken.",
  ],
};
