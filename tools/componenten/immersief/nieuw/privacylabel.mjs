// Bestaand component Privacylabel (apps/web/src/paginas/winkel/Privacylabel.tsx): het door de host gegenereerde label
// van een uitbreiding (PLATFORM-FO §9.2) in vier blokken plus rechten. Ontwerpverkenning voor de catalogus (status
// ONTWERP, CLAUDE.md §2.1 en §4.12); de teksten volgen apps/web/src/i18n/nl-winkel.ts. Voorbeeldgegevens zijn verzonnen.
import { variant, staat } from "../runtime.mjs";

const N = "nw-privacylabel-";
const X = "im-x-privacylabel-";
let teller = 0;
const nr = () => ++teller;
// Een adres mag na een punt afbreken (zachte afbreekplek), zodat het niet midden in een woord breekt.
const wb = (t) => String(t).replace(/([a-z])\.([a-z])/g, "$1.<wbr>$2");

const PAD = {
  oog: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  bliksem: "M13 2 4 14h7l-1 8 9-12h-7z",
  wereld: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  persoon: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM16 11l2 2 4-4",
  chev: "M6 9l6 6 6-6",
  driehoek: "M12 3 2 20h20zM12 10v5M12 17.3v.1",
  achthoek: "M8 3h8l5 5v8l-5 5H8l-5-5V8zM12 8v5M12 16.3v.1",
  info: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 7.8v.1",
  cirkel: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z",
  slot: "M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3",
};
const ico = (d, k = "") => `<svg class="${N}i${k ? " " + k : ""}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${d}"/></svg>`;
const KLT = { laag: "Laag", middel: "Middel", hoog: "Hoog" };
const TOON = { laag: "neutraal", middel: "info", hoog: "aandacht" };
const KPAD = { laag: PAD.cirkel, middel: PAD.info, hoog: PAD.driehoek };
const kl = (k, voor = "") => `<span class="badge badge-${TOON[k]} ${N}kl">${ico(KPAD[k], N + "ik")}<span>${voor}${KLT[k]}</span></span>`;

// ---- Voorbeeldgegevens (verzonnen), in de vorm van UitbreidingPrivacylabel ----
const R = (om, reden, k, o = {}) => ({ om, reden, k, opt: !!o.opt, redenen: o.redenen || [], apart: !!o.apart, afg: o.afg !== false });
const B = (host, partij, land, eer, k, zinnen, bulk = "") => ({ host, partij, land, eer, k, zinnen, bulk });

// Letterlijk uit crates/boekhoud-plugin/src/toestemming.rs (WAARSCHUWING_GECONTROLEERD); de host levert deze tekst aan.
const WAARSCHUWING_GECONTROLEERD = "Deze uitbreiding is alleen automatisch gecontroleerd. Haar code en gegevensstromen zijn niet met de hand beoordeeld. Alleen de eigenaar van de administratie kan haar installeren.";

const S1 = {
  klasse: "laag", kenmerk: "Gegevens blijven in Boekhouder", markering: null, niveauwaarschuwing: null, alleenEigenaar: false, allesLezen: false,
  zien: ["Btw-codes en verkoopfacturen van de administratie."],
  doen: ["Een btw-overzicht tonen in een eigen scherm.", "Niets wijzigen en niets boeken."],
  best: [],
  verantw: ["Boekhouder Voorbeeld B.V. is verantwoordelijk voor de uitbreiding."],
  verwerkersrol: "Geen verwerking buiten uw computer.",
  rechten: [R("Verkoopfacturen lezen", "Voor het btw-overzicht.", "laag"), R("Btw-codes lezen", "Om de facturen per code te groeperen.", "laag")],
};
const S2 = {
  klasse: "middel", kenmerk: "Stuurt gegevens naar buiten: api.herinner.example", markering: null, niveauwaarschuwing: null, alleenEigenaar: false, allesLezen: false,
  zien: ["Openstaande verkoopfacturen.", "Namen en e-mailadressen van debiteuren."],
  doen: ["Herinneringen als concept klaarzetten."],
  best: [B("api.herinner.example", "Herinner B.V.", "Nederland", true, "middel", ["Verstuurt factuurnummer, vervaldatum en e-mailadres voor de herinnering."], "Hoogstens 100 herinneringen per dag")],
  verantw: ["Herinner B.V. is verantwoordelijk voor de uitbreiding.", "U bepaalt als eigenaar welke rechten aan staan."],
  verwerkersrol: "Verwerker in uw opdracht.",
  rechten: [
    R("Openstaande facturen lezen", "Om te zien welke herinneringen nodig zijn.", "laag"),
    R("Gegevens sturen naar api.herinner.example", "Om de herinnering te laten bezorgen.", "middel", { redenen: ["De gegevens verlaten uw computer."] }),
    R("Herinneringen als concept klaarzetten", "Een mens keurt elk concept goed.", "middel", { opt: true }),
  ],
};
const S3 = {
  klasse: "hoog", kenmerk: "Stuurt gegevens naar buiten: api.kassanoord.example, opslag.noordhosting.example, analyse.voorbeeldcloud.example", markering: "Let op", niveauwaarschuwing: null, alleenEigenaar: false, allesLezen: false,
  zien: ["Verkoopfacturen en relaties van de administratie.", "Naam, adres en e-mailadres van klanten."],
  doen: ["Boekingen voorstellen als concept.", "Gegevens versturen naar de diensten hieronder."],
  best: [
    B("api.kassanoord.example", "Kassa Noord B.V.", "Nederland", true, "middel", ["Verstuurt factuurnummers, datums en bedragen."], "Hoogstens 500 facturen per uur"),
    B("opslag.noordhosting.example", "Noordhosting GmbH", "Duitsland", true, "laag", ["Bewaart de koppelinstellingen."]),
    B("analyse.voorbeeldcloud.example", "Voorbeeldcloud Inc.", "Verenigde Staten", false, "hoog", ["Verstuurt naam en e-mailadres van klanten voor de verkoopanalyse."]),
  ],
  verantw: ["Kassa Noord B.V. is verantwoordelijk voor de uitbreiding.", "U bepaalt als eigenaar welke rechten aan staan."],
  verwerkersrol: "Verwerker in uw opdracht.",
  rechten: [
    R("Verkoopfacturen lezen", "Om facturen naar de kassa te sturen.", "laag"),
    R("Gegevens sturen naar analyse.voorbeeldcloud.example", "Voor de verkoopanalyse.", "hoog", { apart: true, redenen: ["De gegevens verlaten de EER.", "Het recht geeft toegang tot persoonsgegevens."] }),
    R("Persoonsgegevens letterlijk zien (naam, adres, e-mail)", "Om klanten aan facturen te koppelen.", "hoog", { apart: true, redenen: ["De uitbreiding ziet persoonsgegevens zonder maskering."] }),
    R("Boekingen voorstellen als concept", "Een mens keurt elk concept goed.", "middel", { opt: true }),
    R("Relaties lezen", "Om nieuwe klanten te herkennen.", "laag", { opt: true }),
  ],
};
const S4 = {
  klasse: "hoog", kenmerk: "Stuurt gegevens naar buiten: api.assistent.example", markering: "Let op", niveauwaarschuwing: WAARSCHUWING_GECONTROLEERD, alleenEigenaar: true, allesLezen: true,
  zien: ["Alle gegevens van de administratie."],
  doen: ["Vragen beantwoorden.", "Boekingen voorstellen als concept."],
  best: [B("api.assistent.example", "Assistent Labs B.V.", "Nederland", true, "hoog", ["Verstuurt de vraag met de gegevens die nodig zijn voor het antwoord."], "Hoogstens 50 vragen per uur")],
  verantw: ["Assistent Labs B.V. is verantwoordelijk voor de uitbreiding."],
  verwerkersrol: "Verwerker in uw opdracht.",
  rechten: [
    R("Alle gegevens van de administratie lezen", "Voor de vragen aan de assistent.", "hoog", { apart: true, redenen: ["Het recht geeft toegang tot alle gegevens van de administratie."] }),
    R("Het netwerk gebruiken", "Om antwoorden op te halen.", "hoog", { apart: true, redenen: ["De uitbreiding kan gegevens naar buiten sturen."], afg: false }),
    R("Boekingen voorstellen als concept", "Een mens keurt elk concept goed.", "middel", { opt: true }),
  ],
};

// ---- Bouwstenen van het label ----
const alert = (toon, pad, label, tekst, extra = "") =>
  `<div class="alert alert-${toon} ${N}meld">${ico(pad, N + "mi" + extra)}<div>${label ? `<strong>${label}</strong>` : ""}<p>${tekst}</p></div></div>`;

const kop = (s, id, o = {}) =>
  `<header class="${N}kop"><h4 id="${id}">Privacylabel</h4>${kl(s.klasse, "Gevarenklasse ")}<span class="${N}kenmerk">${wb(s.kenmerk)}</span></header>`;

const meldingen = (s, o = {}) => {
  const ring = o.ring ? " " + X + "ringico" : "";
  let h = "";
  if (s.markering) h += alert("aandacht", PAD.driehoek, "Let op", s.markering, ring);
  if (s.niveauwaarschuwing) h += alert("aandacht", PAD.driehoek, "", s.niveauwaarschuwing, ring);
  if (s.alleenEigenaar) h += `<p class="${N}gedempt">Alleen de eigenaar van de administratie kan deze uitbreiding installeren.</p>`;
  if (s.allesLezen) h += alert("kritiek", PAD.achthoek, "", "Let op: deze uitbreiding kan alles lezen en heeft toegang tot het netwerk.", ring);
  return h ? `<div class="${N}meldingen">${h}</div>` : "";
};

const zin = (z) => (z.length ? `<ul class="${N}zin">${z.map((x) => `<li>${x}</li>`).join("")}</ul>` : "");

/** Een blok (Kaart niveau 3). Met o.uitklap wordt de kop een knop met aria-expanded en een paneel dat zacht open of dicht gaat. */
const blok = (o, key, titel, pad, inhoud, aantal) => {
  const id = `${o.pre || N}${key}-${nr()}`;
  if (!o.uitklap) {
    return `<section class="${N}kaart" aria-labelledby="${id}-k"><h5 class="${N}bk" id="${id}-k">${ico(pad)}<span>${titel}</span></h5><div>${inhoud}</div></section>`;
  }
  const open = !(o.dicht || []).includes(key);
  return `<section class="${N}kaart"><h5 class="${N}bk"><button type="button" class="${X}tog" aria-expanded="${open}" aria-controls="${id}-p" data-pl-tog>${ico(pad)}<span class="${X}tt">${titel}</span><span class="${X}aantal"> ${aantal}</span>${ico(PAD.chev, X + "chev")}</button></h5><div class="${X}pan" id="${id}-p"${open ? " data-open" : ""} data-start="${open ? "open" : "dicht"}"><div class="${X}pin"${open ? "" : " inert"}><div class="${X}pi">${inhoud}</div></div></div></section>`;
};

const bestItem = (b, o = {}) =>
  `<li class="${N}best" data-eer="${b.eer ? "ja" : "nee"}"><dl class="${N}dl"><div><dt>Adres van de dienst</dt><dd class="${N}host">${wb(b.host)}</dd></div><div><dt>Partij</dt><dd>${b.partij}</dd></div><div><dt>Land</dt><dd>${b.land} (${b.eer ? "Binnen de EER" : "Buiten de EER"})</dd></div><div><dt>Gevarenklasse</dt><dd>${kl(b.k)}</dd></div></dl>${b.zinnen ? zin(b.zinnen) : ""}${b.bulk ? `<p class="${N}gedempt ${N}bulk">Bulkgrens: ${b.bulk}</p>` : ""}</li>`;

const bestInhoud = (s) =>
  s.best.length === 0 ? `<p>Er gaan geen gegevens naar buiten.</p>` : `<ul class="${N}bl">${s.best.map((b) => bestItem({ ...b, zinnen: b.zinnen })).join("")}</ul>`;

const verantwInhoud = (s) => `${zin(s.verantw)}${s.verwerkersrol ? `<p class="${N}gedempt">Rol bij de verwerking: ${s.verwerkersrol}</p>` : ""}`;

/** De rechtentabel. o.pop: de klasse is een knop met uitleg; o.flip: filter met glijdende rijen. */
const rechtRij = (r, o) => {
  let klasse;
  if (o.pop && r.redenen.length) {
    const id = `${X}pop-${nr()}`;
    klasse = `<div class="${X}popw" data-pl-popw><button type="button" class="${X}klbtn" aria-expanded="false" aria-controls="${id}" data-pl-pop>${kl(r.k)}<span class="${X}klv">${ico(PAD.chev, X + "klvi")}<span class="${N}sr">Waarom deze klasse</span></span></button><div class="${X}pop" id="${id}" role="group" aria-label="Waarom deze klasse"><strong>Waarom deze klasse</strong><ul>${r.redenen.map((x) => `<li>${x}</li>`).join("")}</ul></div></div>`;
  } else {
    klasse = `${kl(r.k)}${r.apart ? `<p class="${N}gedempt">Apart bevestigen</p>` : ""}${r.redenen.length ? `<p class="${N}gedempt">${r.redenen.join(" ")}</p>` : ""}`;
  }
  if (o.pop && r.apart && r.redenen.length) klasse += `<p class="${N}gedempt">Apart bevestigen</p>`;
  return `<tr data-klasse="${r.k}"><td>${r.om}<span class="${N}vo">${r.opt ? "Optioneel" : "Verplicht"}</span>${r.afg ? "" : `<p class="${N}nietafg">Niet op de rechtenmatrix afgebeeld: de uitbreiding kan dit recht niet gebruiken.</p>`}</td><td>${r.reden}</td><td>${klasse}</td></tr>`;
};
const tabel = (s, o = {}) =>
  `<div class="${N}rechten${o.flip ? " " + X + "flip" : ""}"><table class="${N}tab"><caption class="${N}sr">Rechten</caption><thead><tr><th scope="col">Recht</th><th scope="col">Reden</th><th scope="col">Gevarenklasse</th></tr></thead><tbody>${s.rechten.map((r) => rechtRij(r, o)).join("")}</tbody></table></div>`;
const rechtenKaart = (s, o = {}) => {
  const id = `${N}r-${nr()}`;
  return `<section class="${N}kaart ${N}vlak" aria-labelledby="${id}"><h5 class="${N}bk ${N}rbk" id="${id}">${ico(PAD.slot)}<span>Rechten</span></h5>${o.voor || ""}${tabel(s, o)}</section>`;
};

/**
 * Het label. o.delen: welke onderdelen (kop, melding, zd, best, verant, recht); o.breed: volle rasterbreedte;
 * o.uitklap, o.dicht, o.ring, o.pop, o.flip: eigenschappen van een variant.
 */
const pnt = (n) => n + (n === 1 ? " punt" : " punten");
const label = (s, o = {}) => {
  const delen = o.delen || ["kop", "melding", "zd", "best", "verant", "recht"];
  const id = `${N}k-${nr()}`;
  const heeft = (d) => delen.includes(d);
  return `<section class="${N}blok${o.breed ? " " + N + "breed" : ""}${o.cls ? " " + o.cls : ""}" aria-labelledby="${id}"${o.attr || ""}>
${heeft("kop") ? kop(s, id) : `<h4 class="${N}sr" id="${id}">Privacylabel</h4>`}
${heeft("melding") ? meldingen(s, o) : ""}
${heeft("zd") ? `<div class="${N}twee">${blok(o, "zien", "Wat de uitbreiding mag zien", PAD.oog, zin(s.zien), pnt(s.zien.length))}${blok(o, "doen", "Wat zij mag doen", PAD.bliksem, zin(s.doen), pnt(s.doen.length))}</div>` : ""}
${heeft("best") ? blok(o, "best", "Waar gegevens naartoe gaan", PAD.wereld, bestInhoud(s), s.best.length === 0 ? "geen" : s.best.length + (s.best.length === 1 ? " dienst" : " diensten")) : ""}
${heeft("verant") ? blok(o, "verant", "Wie verantwoordelijk is", PAD.persoon, verantwInhoud(s), "") : ""}
${heeft("recht") ? rechtenKaart(s, o) : ""}
</section>`;
};

const ontbreekt = () => {
  const id = `${N}o-${nr()}`;
  return `<section class="${N}blok ${N}breed" aria-label="Installeren">
<div class="${N}acties"><button type="button" class="btn btn-primary" disabled aria-describedby="${id}-r">${ico(PAD.slot)}Installeren in Boekhouding De Vries</button></div>
<div class="alert alert-aandacht ${N}meld" role="alert" id="${id}-r">${ico(PAD.driehoek, N + "mi")}<div><strong>Installeren is niet mogelijk</strong><ul class="${N}lijstje"><li>Het privacylabel is nog niet beschikbaar</li></ul></div></div>
<div class="alert alert-aandacht ${N}meld" role="alert">${ico(PAD.driehoek, N + "mi")}<div><strong>Het privacylabel is nog niet beschikbaar</strong><p>Zonder privacylabel kunt u niet zien wat de uitbreiding mag zien en doen. Installeren is daarom niet mogelijk.</p></div></div></section>`;
};

const tel = (inhoud, tekst = "Telefoonbreedte") => `<div class="${N}tel"><p class="${N}tellabel">${tekst}</p>${inhoud}</div>`;

// ---- Varianten: eigen opbouw ----
const wissel = () => {
  const id = `${X}w-${nr()}`;
  const knoppen = ["laag", "middel", "hoog"].map((k) => `<button type="button" class="${X}kies" aria-pressed="${k === "hoog"}" data-pl-w="${k}">${KLT[k]}</button>`).join("");
  const iconen = ["laag", "middel", "hoog"].map((k) => ico(KPAD[k], `${X}ic-${k}`)).join("");
  return `<section class="${N}blok ${X}wissel" data-klasse="hoog" data-start="hoog" data-pl-wissel aria-labelledby="${id}">
<div class="${X}keuzes" role="group" aria-label="Voorbeeldlabel bekijken"><span class="${X}voorb">Voorbeeld:</span>${knoppen}</div>
<header class="${N}kop"><h4 id="${id}">Privacylabel</h4><span class="${X}kl"><span class="${X}ic" aria-hidden="true">${iconen}</span><span class="${X}kt">Gevarenklasse Hoog</span></span><span class="${N}kenmerk ${X}km" aria-live="polite">${wb(S3.kenmerk)}</span></header>
<div class="${X}mw" data-pl-mw><div class="${X}mi">${alert("aandacht", PAD.driehoek, "Let op", S3.markering, "")}</div></div>
</section>`;
};

const banen = () => {
  const id = `${X}b-${nr()}`;
  const baan = (eer) => {
    const lijst = S3.best.filter((b) => b.eer === eer);
    const kopje = eer ? "Binnen de EER" : "Buiten de EER";
    return `<section class="${X}baan" data-eer="${eer ? "ja" : "nee"}" aria-labelledby="${id}-${eer ? "i" : "u"}"><h6 id="${id}-${eer ? "i" : "u"}">${kopje}<span class="${X}n">${lijst.length}</span></h6>${lijst.length ? `<ul class="${N}bl">${lijst.map((b) => `<li class="${X}kaartje"><span class="${N}host">${wb(b.host)}</span><span>${b.partij}, ${b.land}</span><span class="${X}kl2">${kl(b.k)}</span></li>`).join("")}</ul>` : `<p class="${N}gedempt">Geen bestemming ${eer ? "binnen" : "buiten"} de EER.</p>`}</section>`;
  };
  return `<section class="${N}blok ${N}breed ${X}banen" aria-labelledby="${id}"><header class="${N}kop"><h4 id="${id}">Waar gegevens naartoe gaan</h4><span class="${N}kenmerk">${S3.best.length} diensten</span></header><div class="${X}tweebanen">${baan(true)}${baan(false)}</div></section>`;
};

const stroom = () => {
  const id = `${X}s-${nr()}`;
  const tak = (b, i) => `<li class="${X}tak" data-eer="${b.eer ? "ja" : "nee"}" style="--i:${i}"><span class="${X}lijn" aria-hidden="true"></span><div class="${X}doel"><span class="${N}host">${wb(b.host)}</span><span>${b.partij}</span><span>${b.land} (${b.eer ? "Binnen de EER" : "Buiten de EER"})</span><span class="${X}kl3"><span class="${N}gedempt">Gevarenklasse</span>${kl(b.k)}</span></div></li>`;
  return `<section class="${N}blok ${X}stroom" aria-labelledby="${id}"><header class="${N}kop"><h4 id="${id}">Waar gegevens naartoe gaan</h4></header><div class="${X}boom"><p class="${X}wortel"><span class="${X}punt" aria-hidden="true"></span><strong>Uw administratie</strong></p><ul class="${X}takken">${S3.best.map(tak).join("")}</ul></div></section>`;
};

const chips = () => {
  const aantal = (k) => S3.rechten.filter((r) => k === "alle" || r.k === k).length;
  const knop = (k, t) => `<button type="button" class="${X}chip" aria-pressed="${k === "alle"}" data-pl-f="${k}">${t}<span class="${X}cn">${aantal(k)}</span></button>`;
  return `<div class="${X}chips" role="group" aria-label="Filter op gevarenklasse">${knop("alle", "Alle")}${knop("hoog", "Hoog")}${knop("middel", "Middel")}${knop("laag", "Laag")}</div><p class="${N}gedempt ${X}teltxt" aria-live="polite" data-pl-teltxt>${aantal("alle")} van ${aantal("alle")} rechten getoond</p>`;
};

const etiket = () => {
  const id = `${X}e-${nr()}`;
  return `<section class="${N}blok ${X}etiket" aria-labelledby="${id}"><header class="${X}band"><div class="${X}bandkop"><h4 id="${id}">Privacylabel</h4>${kl(S3.klasse, "Gevarenklasse ")}<span class="${N}kenmerk">${wb(S3.kenmerk)}</span></div><p class="${X}stempel">${ico(PAD.oog, X + "si")}<span>Opgesteld door de host, niet door de uitgever</span></p></header>${meldingen(S3)}<div class="${N}twee">${blok({}, "zien", "Wat de uitbreiding mag zien", PAD.oog, zin(S3.zien), 0)}${blok({}, "doen", "Wat zij mag doen", PAD.bliksem, zin(S3.doen), 0)}</div></section>`;
};

// ---- CSS ----
export const css = `
.${N}blok { --e: cubic-bezier(.2,.8,.2,1); container-type: inline-size; min-width: 0; width: 100%; display: grid; gap: 12px; color: var(--on-surface); overflow-wrap: break-word; text-align: left; font-size: .92rem; line-height: 1.4; }
.${N}blok [hidden] { display: none !important; }
.${N}blok p, .${N}blok h4, .${N}blok h5, .${N}blok h6, .${N}blok ul, .${N}blok dl, .${N}blok dd { margin: 0; }
.${N}blok ul { padding: 0; list-style: none; }
.states > .state:has(.${N}breed), .im-grid > .im-state:has(.${N}breed) { grid-column: 1 / -1; }
.${N}sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.${N}i { flex: none; width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.${N}ik { width: 12px; height: 12px; stroke-width: 2.4; }
.${N}kl { gap: 5px; }
.${N}kop { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; min-width: 0; }
.${N}kop h4 { font-size: 1.12rem; }
.${N}kenmerk { color: var(--on-surface-variant); font-size: .9rem; }
.${N}gedempt { color: var(--on-surface-variant); font-size: .86rem; }
.${N}meldingen { display: grid; gap: 8px; }
.${N}meld { display: flex; align-items: flex-start; gap: 10px; min-width: 0; }
.${N}meld > div { min-width: 0; }
.${N}mi { margin-top: 1px; }
.${N}twee { display: grid; gap: 12px; grid-template-columns: minmax(0, 1fr); }
.${N}kaart { min-width: 0; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); padding: 14px; }
.${N}vlak { padding: 0; }
.${N}bk { display: flex; align-items: center; gap: 8px; margin: 0 0 8px; font-size: .95rem; font-weight: 700; }
.${N}bk .${N}i { color: var(--primary); }
.${N}rbk { padding: 14px 14px 0; margin-bottom: 4px; }
.${N}zin { display: grid; gap: 4px; }
.${N}bl { display: grid; gap: 10px; }
.${N}best { min-width: 0; border: 1px solid var(--outline-variant); border-radius: 8px; padding: 10px; display: grid; gap: 8px; }
.${N}dl { display: grid; gap: 8px 12px; grid-template-columns: minmax(0, 1fr); }
.${N}dl > div { min-width: 0; }
.${N}dl dt { color: var(--on-surface-variant); font-size: .78rem; font-weight: 600; }
.${N}host { font-family: ui-monospace, Consolas, monospace; font-size: .84rem; overflow-wrap: anywhere; }
.${N}rechten { min-width: 0; max-width: 100%; overflow-x: auto; border-radius: 0 0 10px 10px; background: linear-gradient(to right, var(--surface-lowest) 30%, transparent) left / 24px 100% no-repeat local, linear-gradient(to left, var(--surface-lowest) 30%, transparent) right / 24px 100% no-repeat local, linear-gradient(to right, rgba(15,42,92,.18), transparent) left / 10px 100% no-repeat scroll, linear-gradient(to left, rgba(15,42,92,.18), transparent) right / 10px 100% no-repeat scroll; }
.${N}tab { width: 100%; border-collapse: collapse; }
.${N}tab th, .${N}tab td { padding: 8px 12px; border-bottom: 1px solid var(--outline-variant); text-align: left; vertical-align: top; }
.${N}tab th { color: var(--on-surface-variant); font-size: .78rem; font-weight: 600; }
.${N}tab tbody tr:last-child td { border-bottom: 0; }
.${N}vo { white-space: nowrap; margin-left: 8px; color: var(--on-surface-variant); font-size: .8rem; }
.${N}nietafg { color: var(--aandacht-tekst); font-size: .82rem; }
.${N}acties { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }
.${N}acties .btn { display: inline-flex; align-items: center; gap: 8px; max-width: 100%; white-space: normal; }
.${N}lijstje { margin-top: 4px; padding-left: 18px !important; list-style: disc !important; }
.${N}tel { max-width: 340px; width: 100%; margin-inline: auto; padding: 10px; border: 1px solid var(--outline-variant); border-radius: 18px; background: var(--surface-low); min-width: 0; }
.${N}tellabel { margin: 0 0 8px; text-align: center; color: var(--on-surface-variant); font-size: .72rem; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; }
.${N}tel .${N}blok { background: var(--surface-lowest); padding: 10px; border-radius: 10px; width: auto; }
@container (min-width: 440px) { .${N}dl { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@container (min-width: 620px) { .${N}twee { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@container (min-width: 780px) { .${N}dl { grid-template-columns: repeat(4, minmax(0, 1fr)); } }

/* ---- Variant 1: blokken klappen zacht uit (uitklappen) ---- */
.${X}tog { display: flex; align-items: center; gap: 8px; width: 100%; min-height: 44px; margin: -8px 0; padding: 0; border: 0; background: none; color: inherit; font: inherit; font-weight: 700; text-align: left; cursor: pointer; border-radius: 6px; }
.${X}tog:focus-visible, .${X}chip:focus-visible, .${X}kies:focus-visible, .${X}klbtn:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${X}tt { min-width: 0; }
.${X}aantal { margin-left: auto; color: var(--on-surface-variant); font-size: .82rem; font-weight: 400; white-space: nowrap; }
.${X}chev { transition: transform .24s var(--e); }
.${X}tog[aria-expanded="true"] .${X}chev { transform: rotate(180deg); }
.${X}pan { display: grid; grid-template-rows: 0fr; opacity: 0; visibility: hidden; transition: grid-template-rows .26s var(--e), opacity .2s ease, visibility 0s .26s; }
.${X}pan[data-open] { grid-template-rows: 1fr; opacity: 1; visibility: visible; transition: grid-template-rows .26s var(--e), opacity .22s ease .04s, visibility 0s; }
.${X}pin { min-height: 0; overflow: hidden; }
.${X}pi { padding: 14px 2px 2px; }

/* ---- Variant 2: klasse wisselt op dezelfde plek (toestand) ---- */
.${X}keuzes { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
.${X}voorb { color: var(--on-surface-variant); font-size: .82rem; margin-right: 2px; }
.${X}kies, .${X}chip { min-width: 44px; min-height: 44px; padding: 0 14px; border: 1px solid var(--outline); border-radius: 8px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-weight: 600; cursor: pointer; transition: background-color .15s, border-color .15s, color .15s; }
.${X}kies:hover, .${X}chip:hover { background: var(--surface-low); }
.${X}kies[aria-pressed="true"], .${X}chip[aria-pressed="true"] { background: var(--info-vlak); border-color: var(--primary); color: var(--primary); }
.${X}kl { display: inline-flex; align-items: center; gap: 5px; padding: 2px 8px; border: 1px solid; border-radius: 6px; font-size: .72rem; font-weight: 600; white-space: nowrap; transition: color .2s ease, background-color .2s ease, border-color .2s ease; }
.${X}wissel[data-klasse="laag"] .${X}kl { color: var(--on-surface-variant); background: var(--surface-low); border-color: var(--outline-variant); }
.${X}wissel[data-klasse="middel"] .${X}kl { color: var(--info-tekst); background: var(--info-vlak); border-color: var(--info-rand); }
.${X}wissel[data-klasse="hoog"] .${X}kl { color: var(--aandacht-tekst); background: var(--aandacht-vlak); border-color: var(--aandacht-rand); }
.${X}ic { display: grid; width: 12px; height: 12px; }
.${X}ic svg { grid-area: 1 / 1; width: 12px; height: 12px; fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; opacity: 0; transition: opacity .2s ease; }
.${X}wissel[data-klasse="laag"] .${X}ic-laag, .${X}wissel[data-klasse="middel"] .${X}ic-middel, .${X}wissel[data-klasse="hoog"] .${X}ic-hoog { opacity: 1; }
.${X}wis { animation: ${X}wis .2s var(--e); }
.${X}mw { display: grid; grid-template-rows: 0fr; opacity: 0; transition: grid-template-rows .26s var(--e), opacity .2s ease; }
.${X}wissel[data-klasse="hoog"] .${X}mw { grid-template-rows: 1fr; opacity: 1; }
.${X}mi { min-height: 0; overflow: hidden; }
.${X}km { transition: opacity .2s ease; }
@keyframes ${X}wis { from { opacity: 0; transform: translateY(3px); } to { opacity: 1; transform: none; } }

/* ---- Variant 3: binnen en buiten de EER in twee banen (optillen: tonale hoogte, in rust stil) ---- */
.${X}tweebanen { display: grid; gap: 12px; grid-template-columns: minmax(0, 1fr); }
@container (min-width: 520px) { .${X}tweebanen { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.${X}baan { min-width: 0; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 10px; display: grid; gap: 8px; align-content: start; }
.${X}baan[data-eer="ja"] { background: color-mix(in srgb, var(--info-vlak) 55%, var(--surface-lowest)); border-color: var(--info-rand); }
.${X}baan[data-eer="nee"] { background: color-mix(in srgb, var(--aandacht-vlak) 55%, var(--surface-lowest)); border-color: var(--aandacht-rand); }
.${X}baan h6 { display: flex; align-items: center; gap: 8px; font-size: .92rem; }
.${X}n { display: inline-grid; place-items: center; min-width: 22px; height: 22px; padding: 0 6px; border-radius: 999px; background: var(--surface-lowest); border: 1px solid var(--outline-variant); font-size: .78rem; font-weight: 600; }
.${X}kaartje { display: grid; gap: 4px; min-width: 0; padding: 10px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); }
.${X}kl2 { justify-self: start; }

/* ---- Variant 4: let op met een rustige ring (aandacht, hoogstens twee cycli) ---- */
.${N}meld { position: relative; }
.${N}meld::after { content: ""; position: absolute; left: 15px; top: 14px; width: 18px; height: 18px; border: 2px solid currentColor; border-radius: 50%; opacity: 0; pointer-events: none; }
.${X}ring .${N}meld::after { animation: ${X}ring 1.3s var(--e) 2; }
@keyframes ${X}ring { 0% { transform: scale(.7); opacity: .5; } 100% { transform: scale(2.1); opacity: 0; } }

/* ---- Variant 5: gegevensstroom (inhoud verschijnt, eenmaal) ---- */
.${X}boom { display: grid; gap: 8px; }
.${X}wortel { display: flex; align-items: center; gap: 8px; }
.${X}punt { width: 12px; height: 12px; border-radius: 50%; background: var(--primary); box-shadow: 0 0 0 3px var(--info-vlak); flex: none; }
.${N}blok .${X}takken { position: relative; display: grid; gap: 10px; margin-left: 0; padding-left: 28px; }
.${X}takken::before { content: ""; position: absolute; left: 5px; top: -8px; bottom: 28px; width: 2px; background: var(--info-rand); transform-origin: top; animation: ${X}romp .22s var(--e) backwards; }
.${X}tak { position: relative; min-width: 0; }
.${X}lijn { position: absolute; left: -23px; top: 22px; width: 23px; border-top: 2px solid var(--info-rand); transform-origin: left; animation: ${X}tak .2s var(--e) backwards; animation-delay: calc(.1s + var(--i) * .1s); }
.${X}tak[data-eer="nee"] .${X}lijn { border-top-style: dashed; border-top-color: var(--aandacht-rand); }
.${X}doel { display: grid; gap: 3px; min-width: 0; padding: 10px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); animation: ${X}in .22s var(--e) backwards; animation-delay: calc(.14s + var(--i) * .1s); }
.${X}tak[data-eer="nee"] .${X}doel { border-color: var(--aandacht-rand); }
.${X}kl3 { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 2px; }
@keyframes ${X}romp { from { transform: scaleY(0); } }
@keyframes ${X}tak { from { transform: scaleX(0); } }
@keyframes ${X}in { from { opacity: 0; transform: translateX(-6px); } }

/* ---- Variant 6: waarom deze klasse (overlay uit de klasse) ---- */
.${X}popw { position: relative; display: inline-block; max-width: 100%; }
.${X}klbtn { display: inline-flex; align-items: center; gap: 4px; min-height: 44px; margin: -10px 0; padding: 0 6px 0 0; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; border-radius: 6px; }
.${X}klv { display: inline-grid; place-items: center; width: 20px; height: 20px; color: var(--on-surface-variant); }
.${X}klvi { width: 14px; height: 14px; transition: transform .2s var(--e); }
.${X}klbtn[aria-expanded="true"] .${X}klvi { transform: rotate(180deg); }
.${X}pop { position: absolute; z-index: 3; top: calc(100% + 2px); left: 0; width: min(260px, calc(100cqw - 32px)); max-width: none; padding: 10px 12px; border: 1px solid var(--outline); border-radius: 10px; background: var(--surface-lowest); box-shadow: 0 6px 20px rgba(15,42,92,.14); display: grid; gap: 4px; font-size: .86rem; opacity: 0; visibility: hidden; transform: translateY(-4px) scale(.97); transform-origin: top left; transition: opacity .2s ease, transform .22s var(--e), visibility 0s .22s; }
.${X}pop ul { display: grid; gap: 2px; }
.${X}popw[data-open] .${X}pop { opacity: 1; visibility: visible; transform: none; transition: opacity .2s ease, transform .22s var(--e), visibility 0s; }
@container (max-width: 619px) { .${X}pop { right: auto; } }
@container (min-width: 620px) { .${X}pop { left: auto; right: 0; transform-origin: top right; } }

/* ---- Variant 7: rechten filteren op klasse (ordenen) ---- */
.${X}chips { display: flex; flex-wrap: wrap; gap: 6px; padding: 8px 14px 0; }
.${X}teltxt { padding: 6px 14px 0; }
.${X}cn { margin-left: 6px; color: var(--on-surface-variant); font-weight: 400; }
.${X}flip tbody tr { transition: transform .22s var(--e), opacity .15s ease; }
.${X}flip tbody tr[data-weg] { opacity: 0; }
.${X}flip tbody tr[data-in] { animation: ${X}rij .2s var(--e) backwards; }
@keyframes ${X}rij { from { opacity: 0; transform: translateY(-4px); } }

/* ---- Variant 8: herkomststempel met eenmalige glans (sfeer) ---- */
.${X}etiket { border: 1px solid var(--outline-variant); border-radius: 12px; padding: 12px; background: var(--surface-lowest); }
.${X}band { position: relative; overflow: hidden; display: grid; gap: 8px; padding: 12px; border-radius: 8px; background: color-mix(in srgb, var(--info-vlak) 70%, var(--surface-lowest)); border: 1px solid var(--info-rand); isolation: isolate; }
.${X}band::after { content: ""; position: absolute; inset: 0; z-index: -1; background: linear-gradient(105deg, transparent 35%, color-mix(in srgb, #316bf3 14%, var(--im-wit, #fff)) 50%, transparent 65%); transform: translateX(-120%); animation: ${X}glans 1.1s var(--e) .25s 1; }
.${X}bandkop { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; min-width: 0; }
.${X}stempel { display: inline-flex; align-items: center; gap: 6px; justify-self: start; max-width: 100%; padding: 4px 10px; border: 1.5px dashed var(--primary); border-radius: 8px; color: var(--primary); font-size: .78rem; font-weight: 700; }
.${X}si { width: 14px; height: 14px; }
@keyframes ${X}glans { to { transform: translateX(120%); } }
`;

// ---- Gedrag ----
export const js = `(() => {
  const KT = { laag: "Gevarenklasse Laag", middel: "Gevarenklasse Middel", hoog: "Gevarenklasse Hoog" };
  const KM = ${JSON.stringify({ laag: wb(S1.kenmerk), middel: wb(S2.kenmerk), hoog: wb(S3.kenmerk) })};
  let openPop = null;
  const sluitPop = () => {
    if (!openPop) return;
    openPop.removeAttribute("data-open");
    const b = openPop.querySelector("[data-pl-pop]");
    if (b) b.setAttribute("aria-expanded", "false");
    openPop = null;
  };
  const zetPaneel = (pan, open) => {
    pan.toggleAttribute("data-open", open);
    const knop = pan.parentElement.querySelector('[aria-controls="' + pan.id + '"]');
    if (knop) knop.setAttribute("aria-expanded", String(open));
    const pin = pan.firstElementChild;
    if (pin) pin.toggleAttribute("inert", !open);
  };
  const animeer = (el) => { el.classList.remove("${X}wis"); void el.offsetWidth; el.classList.add("${X}wis"); };
  const zetKlasse = (sec, k) => {
    sec.dataset.klasse = k;
    sec.querySelectorAll("[data-pl-w]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.plW === k)));
    const kt = sec.querySelector(".${X}kt");
    if (kt) { kt.textContent = KT[k]; animeer(kt); }
    const km = sec.querySelector(".${X}km");
    if (km) { km.innerHTML = KM[k]; animeer(km); }
    const mw = sec.querySelector("[data-pl-mw]");
    if (mw) mw.setAttribute("aria-hidden", String(k !== "hoog"));
  };
  const pasFilter = (wrap, k) => {
    wrap.querySelectorAll("[data-pl-f]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.plF === k)));
    const rijen = [...wrap.querySelectorAll("tbody tr")];
    const toon = (r) => k === "alle" || r.dataset.klasse === k;
    const weg = rijen.filter((r) => !r.hidden && !toon(r));
    weg.forEach((r) => r.setAttribute("data-weg", ""));
    const tekst = wrap.querySelector("[data-pl-teltxt]");
    if (tekst) tekst.textContent = rijen.filter(toon).length + " van " + rijen.length + " rechten getoond";
    const klaar = () => {
      const eerst = new Map();
      rijen.forEach((r) => { if (!r.hidden) eerst.set(r, r.getBoundingClientRect().top); });
      rijen.forEach((r) => {
        const was = !r.hidden;
        r.hidden = !toon(r);
        r.removeAttribute("data-weg");
        if (!r.hidden && !was) r.setAttribute("data-in", ""); else r.removeAttribute("data-in");
      });
      // Eerst alle nieuwe plekken meten, dan alle verschuivingen schrijven, één reflow, dan alle overgangen terugzetten.
      const sprong = [];
      rijen.forEach((r) => {
        if (r.hidden || !eerst.has(r)) return;
        const dy = eerst.get(r) - r.getBoundingClientRect().top;
        if (Math.abs(dy) >= 1) sprong.push([r, dy]);
      });
      if (!sprong.length) return;
      sprong.forEach(([r, dy]) => { r.style.transition = "none"; r.style.transform = "translateY(" + dy + "px)"; });
      void wrap.offsetWidth;
      sprong.forEach(([r]) => { r.style.transition = ""; r.style.transform = ""; });
    };
    if (weg.length) setTimeout(klaar, 160); else klaar();
  };
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-pl-tog]");
    if (t) { const pan = document.getElementById(t.getAttribute("aria-controls")); if (pan) zetPaneel(pan, t.getAttribute("aria-expanded") !== "true"); return; }
    const w = e.target.closest("[data-pl-w]");
    if (w) { zetKlasse(w.closest("[data-pl-wissel]"), w.dataset.plW); return; }
    const f = e.target.closest("[data-pl-f]");
    if (f) { pasFilter(f.closest("[data-pl-filter]"), f.dataset.plF); return; }
    const p = e.target.closest("[data-pl-pop]");
    if (p) {
      const wrap = p.closest("[data-pl-popw]");
      const open = wrap !== openPop;
      sluitPop();
      if (open) { wrap.setAttribute("data-open", ""); p.setAttribute("aria-expanded", "true"); openPop = wrap; }
      return;
    }
    if (openPop && !e.target.closest(".${X}pop")) sluitPop();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !openPop) return;
    const b = openPop.querySelector("[data-pl-pop]");
    sluitPop();
    if (b) b.focus();
  });
  document.addEventListener("im-herspeel", (e) => {
    const f = e.target;
    if (openPop && f.contains(openPop)) sluitPop();
    f.querySelectorAll("[data-pl-wissel]").forEach((x) => zetKlasse(x, x.dataset.start));
    f.querySelectorAll("[data-pl-filter]").forEach((x) => pasFilter(x, "alle"));
    f.querySelectorAll(".${X}pan[data-start]").forEach((x) => zetPaneel(x, x.dataset.start === "open"));
  });
})();`;

// ---- Sectie ----
export const sectie = {
  titel: "Privacylabel van een uitbreiding",
  doel: "Het door de host gegenereerde label van een uitbreiding (PLATFORM-FO §9.2) in blokken: wat de uitbreiding mag zien, wat zij mag doen, waar gegevens naartoe gaan (adres, partij, land met binnen of buiten de EER, gevarenklasse), wie verantwoordelijk is en de rechten, met de hoogste klasse en het kenmerk in de kop. Alleen weergave: het label komt van de host, niet van de uitgever, en de klasse staat altijd als tekst én pictogram. Bestaand component in de app (apps/web/src/paginas/winkel/Privacylabel.tsx, 146 regels, export Privacylabel), nog niet in packages/ui en tot nu zonder catalogussectie. Het wordt gebruikt in 3 bestanden (apps/web/src/paginas/winkel/WinkelDetail.tsx, Toestemming.tsx en GeinstalleerdLijst.tsx). Het onderscheidt zich van de Gegevenslijst (generiek: term en waarde) en het Toestemmingsblok (waar de gebruiker rechten aanvinkt; het label zelf is alleen lezen).",
  kandidaat: false,
  bronbestand: "apps/web/src/paginas/winkel/Privacylabel.tsx",
  exports: ["Privacylabel"],
  props: [
    ["label", "UitbreidingPrivacylabel", "Verplicht. Het label zoals de host het aanlevert: `hoogsteKlasse`, `kenmerk`, `markering`, `niveauwaarschuwing`, `alleenEigenaar`, `allesLezenMetNetwerk`, de blokken `zien`, `doen`, `bestemmingen`, `verantwoordelijk` met `verwerkersrol`, en de `rechten`. Er wordt niets bijgevonden: geen eigen veiligheidsclaims."],
    ["bestemmingen[]", "{ host, partij, land, binnenEer, klasse, zinnen, bulkgrens }", "Eén item per host: adres in mono en afbreekbaar, partij, land met *Binnen de EER* of *Buiten de EER*, gevarenklasse als label, eventuele zinnen en de bulkgrens. Zonder bestemmingen staat er *Er gaan geen gegevens naar buiten.*"],
    ["rechten[]", "{ recht, omschrijving, reden, optioneel, klasse, klasseRedenen, apartAanvinken, afgebeeld }", "Eén rij per recht met *Optioneel* of *Verplicht*, de reden, de klasse, *Apart bevestigen* bij klasse Hoog en de melding *Niet op de rechtenmatrix afgebeeld* als het recht niet gebruikt kan worden."],
    ["Meldingen", "markering · niveauwaarschuwing · allesLezenMetNetwerk", "Aandachtsmelding *Let op* bij een markering, aandachtsmelding bij een niveauwaarschuwing, kritieke melding bij *alles lezen met netwerk*; `alleenEigenaar` geeft een gedempte zin."],
    ["Responsief", "geen props", "Op 320 px staan de blokken onder elkaar en is een bestemming een gegevenslijst in één kolom; vanaf sm twee kolommen, vanaf lg vier. In deze catalogus volgt de indeling de breedte van het label (containerquery), zodat het ook in een smalle kolom klopt. De rechtentabel staat in een container die horizontaal scrolt als zij niet past."],
  ],
  staten: [
    staat("Geen bestemmingen: alleen lokaal", label(S1, { breed: true }), "Klasse Laag, geen melding en één eigen zin voor de bestemmingen: *Er gaan geen gegevens naar buiten.* De rechten staan in een tabel met kop; de klasse is tekst met pictogram, nooit alleen kleur."),
    staat("Bestemming binnen de EER (telefoonbreedte)", tel(label(S2)), "Klasse Middel met één bestemming in Nederland. Hier op telefoonbreedte: de blokken staan onder elkaar, de bestemming is een lijst van vier velden in één kolom en de rechtentabel scrolt horizontaal in zijn eigen container (met een vervaagde rand). Het adres breekt alleen af als het niet past."),
    staat("Bestemming buiten de EER, klasse Hoog", label(S3, { breed: true }), "De melding *Let op* uit de markering, drie bestemmingen waarvan één buiten de EER, en twee rechten met *Apart bevestigen* en de redenen van de klasse. Vanaf een brede kolom staat elke bestemming als vier velden naast elkaar."),
    staat("Alles lezen met netwerk (kritiek)", label(S4, { breed: true }), "De kritieke melding *Let op: deze uitbreiding kan alles lezen en heeft toegang tot het netwerk*, de niveauwaarschuwing, de zin voor alleen de eigenaar en een recht dat niet op de rechtenmatrix is afgebeeld."),
    staat("Label ontbreekt: installeren geblokkeerd", ontbreekt(), "Geen label van de host: de uitgeschakelde knop *Installeren in {administratie}* met slotpictogram, de melding *Installeren is niet mogelijk* met de reden en de aandachtsmelding *Het privacylabel is nog niet beschikbaar*. Zonder label ziet de gebruiker niet wat de uitbreiding mag zien en doen; er wordt niets verzonnen."),
  ],
  verbeterpunten: [
    "Voorstel: één gedeeld component `Privacylabel` in packages/ui met de vier blokken en de rechtentabel, zodat WinkelDetail, Toestemming en GeinstalleerdLijst hetzelfde label tonen met dezelfde meldingen en dezelfde volgorde.",
    "Voorstel: het adres van de dienst als vaste mono-regel die alleen afbreekt waar het moet (nu `break-all`, dus midden in een woord), zodat het label op 320 px niet scheef staat.",
    "Voorstel: de rechtentabel op een telefoon als gestapelde rijen met koppen per veld in plaats van een tabel die horizontaal scrolt; de tabelsemantiek blijft behouden met expliciete rollen.",
  ],
};

export const varianten = [
  variant("Blokken klappen zacht uit", label(S3, { breed: true, uitklap: true, delen: ["kop", "melding", "zd", "best", "verant", "recht"] }), "De standaard (familie *uitklappen*). Elk blok heeft een kopknop met `aria-expanded` en het aantal punten; hoogte en doorzichtigheid veranderen in 260 ms, de pijl draait mee en ingeklapte inhoud is niet bereikbaar met het toetsenbord. In rust staan alle blokken open, zoals het product ze nu toont; inklappen gebeurt alleen op verzoek van de gebruiker en is in het product nog niet besloten."),
  variant("Label wisselt op dezelfde plek", tel(wissel(), "Telefoonbreedte"), "Een ander voorbeeldlabel vloeit over op dezelfde plek: kleur, pictogram en tekst van de klasse en het kenmerk van de host wisselen in 200 ms en de melding *Let op* schuift open of dicht (alleen bij Hoog, zoals de host het aanlevert). De drie knoppen zijn alleen voor het voorbeeld; in het product volgt alles uit het label van de host."),
  variant("Binnen en buiten de EER in twee banen", banen(), "De bestemmingen staan gegroepeerd in een baan *Binnen de EER* en een baan *Buiten de EER*, elk met tellertje, in een lichte blauwe en aandachtstint. Geen beweging: de indeling is de boodschap, en het land met de EER staat ook als tekst. Naast elkaar vanaf een brede kolom, anders onder elkaar."),
  variant("Let op met rustige ring", label(S4, { ring: true, cls: X + "ring", delen: ["kop", "melding", "best"] }), "Bij het verschijnen van de meldingen trekt één zachte ring (twee cycli van 1,3 s, daarna stil) om het pictogram; de familie *aandacht*. Alleen `transform` en `opacity`. De tekst staat er ook zonder beweging en met *Alle animaties uit* is de ring weg."),
  variant("Gegevensstroom naar de bestemming", tel(stroom(), "Telefoonbreedte"), "Het accent. Vanuit *Uw administratie* groeien eenmaal lijnen naar elke bestemming (samen hoogstens 560 ms): doorgetrokken binnen de EER, gestippeld daarbuiten. Adres, partij, land met EER en klasse staan als tekst bij elke bestemming; de lijn vertelt de richting maar niets dat alleen uit beweging blijkt."),
  variant("Waarom deze klasse", label(S3, { breed: true, pop: true, delen: ["kop", "recht"] }), "De klasse van een recht is een knop met `aria-expanded`; de uitleg *Waarom deze klasse* komt in 220 ms uit het label (vervagen en een kleine verschuiving) en sluit met Escape of een klik elders. Rechten zonder redenen houden een gewoon label. Probeer het bij de rechten met klasse Hoog."),
  variant("Rechten filteren op klasse", label(S3, { breed: true, flip: true, delen: ["kop", "recht"], attr: " data-pl-filter" }).replace(`<table class="${N}tab"`, `${chips()}<table class="${N}tab"`), "Knoppen *Alle*, *Hoog*, *Middel* en *Laag* met aantal. Een rij die afvalt vervaagt in 150 ms en de overige rijen glijden in 220 ms naar hun nieuwe plek (alleen na een eigen handeling); het aantal getoonde rechten wordt voorgelezen."),
  variant("Herkomststempel met eenmalige glans", etiket(), "Decoratief en bewust klein. De kop staat in een blauwe band met het stempel *Opgesteld door de host, niet door de uitgever*; bij het eerste tonen glijdt één zachte glans over de band (1,1 s, eenmaal). Geen woord als *veilig* of *gecontroleerd*: het stempel zegt alleen waar het label vandaan komt."),
];
