// Bewaakt dat schermen de gedeelde componenten van packages/ui gebruiken (CLAUDE.md §4.13).
//
// Drie soorten regels:
//   - "blokkeert": er bestaat een gedeeld component (Tabel, Keuzelijst, Tekstvak). Een NIEUW los bouwsel in de
//     webclient laat de controle falen: een nieuw bestand, of een extra voorkomen in een bestand dat al in de
//     basislijn staat. De basislijn (aantal voorkomens per bestand) mag alleen krimpen. Een terechte uitzondering
//     (bijvoorbeeld een afdruksjabloon) staat met een reden in gebruik-uitzonderingen.json, zichtbaar in review.
//     Sinds MOB-UI-1b (25-11-2026) valt ook de mobiele app eronder.
//   - "meldt": het component bestaat nog niet (kandidaat uit standaardisatie-kandidaten.json), of heeft nog geen
//     gebruikers (Datumveld). Een nieuw bestand met een los bouwsel wordt gemeld, niet geblokkeerd: bouw eerst het
//     component (met een geaccepteerd ontwerp, §4.12). Wijst `bestaatEenmalig` naar packages/ui, dan noemt de
//     melding dat bestaande component (bestaandComponent), zodat de bouwer het gebruikt in plaats van na te bouwen.
//   - "telt": kandidaten met een te breed patroon (koppen, lijsten, rasters); alleen zichtbaar in --overzicht.
//
// Grenzen (eerlijk): de controle leest alleen .tsx-bestanden en zoekt met een regex in de broncode zonder
// commentaar. Een tabel die met document.createElement of in een .ts-bestand wordt gebouwd, ziet zij niet; een
// tabel in een tekenreeks (HTML voor afdruk of e-mail) telt wel mee en hoort dan in de uitzonderingen.
//
// Gebruik:
//   node tools/componenten/controleer-gebruik.mjs              controle tegen de basislijn
//   node tools/componenten/controleer-gebruik.mjs --overzicht  telling per regel
//   node tools/componenten/controleer-gebruik.mjs --bijwerken  laat de basislijn krimpen en neemt nieuwe regels op;
//                                                              laat haar nooit groeien
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const hier = dirname(fileURLToPath(import.meta.url));
const wortel = resolve(hier, "..", "..");

/** Elementen waarvoor al een gedeeld component bestaat; een nieuw los bouwsel blokkeert. */
const APPS = ["apps/web/src", "apps/mobiel/src"];
export const BLOKKERENDE_REGELS = [
  { id: "tabel", titel: "Tabel", patroon: "<table\\b", component: "Tabel of DataTabel", mappen: APPS },
  { id: "keuzelijst", titel: "Keuzelijst", patroon: "<select\\b", component: "Keuzelijst", mappen: APPS },
  { id: "tekstvak", titel: "Tekstvak", patroon: "<textarea\\b", component: "Tekstvak", mappen: APPS },
  // Uitbreiding 28-11-2026 (opdracht operator): ook knoppen, invoer, meldingen, dialogen en voortgang, en de
  // mobiele app, die sinds MOB-UI-1b de componenten van @boekhouder/ui gebruikt.
  { id: "knop", titel: "Knop", patroon: "<button\\b", component: "Knop (ook link, alleenIcoon, gedrukt, rij)", mappen: APPS },
  { id: "invoer", titel: "Invoer", patroon: "<input\\b", component: "Invoerveld, Datumveld, Bedragveld, Getalveld, Selectievakje, Keuzerondje of Schakelaar", mappen: APPS },
  { id: "melding", titel: "Melding", patroon: "role=\"alert\"", component: "Melding (ook compact) of VeldFout", mappen: APPS },
  { id: "dialoog", titel: "Dialoog", patroon: "role=\"dialog\"", component: "Dialoog (venster, zijpaneel of lade)", mappen: APPS },
  { id: "voortgang", titel: "Voortgangsbalk", patroon: "<progress\\b", component: "Voortgangsbalk", mappen: APPS },
  { id: "mobiele-klasse", titel: "Oude mobiele klasse", patroon: "className=[\"{`]+(?:knop|melding|status)\\b", component: "Knop, Melding of Statuslabel", mappen: ["apps/mobiel/src"] },
  // COMPONENT-STANDAARD-1 (30-11-2026): alleen patronen die zonder ruis een eigen bouwsel aanwijzen. De andere
  // kandidaten die nu in packages/ui staan (IbanVeld, MeerUitleg, Sectiekop, Uitklapper, Actiedialoog) hebben een
  // te breed patroon om te blokkeren; zij worden niet meer als kandidaat gemeld (zie laadRegels).
  { id: "toets", titel: "Toetsaanduiding", patroon: "<kbd\\b", component: "Kbd", mappen: APPS },
  { id: "qr-code", titel: "QR-code", patroon: "from [\"']qrcode-generator[\"']", component: "QrCode", mappen: APPS },
];

/** Een kandidaat die als component in packages/ui staat, is geen kandidaat meer en wordt niet gemeld. */
export const bestaatInUi = (kandidaat) => kandidaat.soort === "bestaat-in-packages-ui";

/** Kandidaten waarvan het patroon te breed is om per nieuw bestand te melden (naast de vlag `ruis` in de inventaris). */
export const RUIS = new Set(["kop", "lijst", "raster", "toast", "koppeling", "chip", "bestandstegel", "codetekst", "tekstvak"]);

const overslaan = (naam) => /\.(test|spec|stories)\.tsx$/.test(naam);

/** Verwijdert blok- en regelcommentaar, zodat een element in commentaar niet meetelt. */
export function zonderCommentaar(bron) {
  return bron.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:"'`\\])\/\/[^\n]*/g, "$1");
}

export function bronbestanden(map, basis = wortel) {
  const uit = [];
  const loop = (pad) => {
    let namen;
    try {
      namen = readdirSync(pad);
    } catch {
      return;
    }
    for (const naam of namen) {
      if (naam === "node_modules" || naam === "dist" || naam === "__tests__") continue;
      const vol = join(pad, naam);
      if (statSync(vol).isDirectory()) loop(vol);
      else if (naam.endsWith(".tsx") && !overslaan(naam)) uit.push(relative(basis, vol).split(sep).join("/"));
    }
  };
  loop(resolve(basis, map));
  return uit.sort();
}

/**
 * Het bestaande component van een kandidaat (bestaatEenmalig in packages/ui), of null. De naam komt uit `component`
 * of anders uit de bestandsnaam; bij Invoer.tsx (Datumveld, Tekstvak) uit de titel vóór " (bestaand".
 */
export function bestaandComponent(k) {
  if (typeof k.bestaatEenmalig !== "string" || !k.bestaatEenmalig.startsWith("packages/ui/")) return null;
  if (typeof k.component === "string" && k.component) return k.component;
  const bestand = k.bestaatEenmalig.split("/").pop().replace(/\.tsx?$/, "");
  return bestand === "Invoer" ? k.titel.replace(/\s*\(.*$/, "") : bestand;
}

export function laadRegels(basis = wortel) {
  const kandidaten = JSON.parse(readFileSync(resolve(basis, "tools/componenten/standaardisatie-kandidaten.json"), "utf8"));
  const blokkerend = new Set(BLOKKERENDE_REGELS.map((r) => r.id));
  const overige = kandidaten
    .filter((k) => k.patroon && !blokkerend.has(k.id))
    .map((k) => ({ id: k.id, titel: k.titel, patroon: k.patroon, component: bestaandComponent(k), mappen: k.mappen, niveau: RUIS.has(k.id) || k.ruis === true ? "telt" : "meldt" }));
  return [...BLOKKERENDE_REGELS.map((r) => ({ ...r, niveau: "blokkeert" })), ...overige];
}

/** Geeft per regel een object { pad: aantal voorkomens } voor elk bestand dat het patroon bevat. */
export function tel(regels, basis = wortel) {
  const inhoud = new Map();
  const lees = (pad) => {
    if (!inhoud.has(pad)) inhoud.set(pad, zonderCommentaar(readFileSync(resolve(basis, pad), "utf8")));
    return inhoud.get(pad);
  };
  const perMap = new Map();
  const uit = {};
  for (const regel of regels) {
    const re = new RegExp(regel.patroon, "g");
    const treffers = {};
    for (const map of [...regel.mappen].sort()) {
      if (!perMap.has(map)) perMap.set(map, bronbestanden(map, basis));
      for (const pad of perMap.get(map)) {
        const aantal = (lees(pad).match(re) ?? []).length;
        if (aantal > 0) treffers[pad] = aantal;
      }
    }
    uit[regel.id] = Object.fromEntries(Object.entries(treffers).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)));
  }
  return uit;
}

/**
 * Vergelijkt de telling met de basislijn en de uitzonderingen. `fouten` blokkeren, `meldingen` niet.
 * Een uitzondering is { regel, pad, aantal, reden }; zonder reden telt zij niet.
 */
export function vergelijk(regels, telling, basislijn, uitzonderingen = []) {
  const fouten = [];
  const meldingen = [];
  const opgeruimd = [];
  const toegestaan = (regelId, pad) => {
    const uitzondering = uitzonderingen.find((u) => u.regel === regelId && u.pad === pad && typeof u.reden === "string" && u.reden.trim() !== "");
    return Math.max(basislijn[regelId]?.[pad] ?? 0, uitzondering?.aantal ?? 0);
  };
  for (const regel of regels) {
    const bekend = basislijn[regel.id] ?? {};
    const nu = telling[regel.id] ?? {};
    for (const [pad, aantal] of Object.entries(nu)) {
      const grens = toegestaan(regel.id, pad);
      if (regel.niveau === "blokkeert" && aantal > grens) {
        const wat = grens === 0 ? "bouwt zelf" : `bouwt ${aantal - grens} keer extra zelf`;
        fouten.push(`${pad}: ${wat} een ${regel.titel.toLowerCase()} (${regel.patroon}); gebruik ${regel.component} uit @boekhouder/ui, of leg een uitzondering met reden vast in tools/componenten/gebruik-uitzonderingen.json.`);
      } else if (regel.niveau === "meldt" && grens === 0) {
        meldingen.push(
          regel.component
            ? `${pad}: nieuw los bouwsel van ${regel.titel} (${regel.id}); gebruik het bestaande component ${regel.component} uit @boekhouder/ui (docs/COMPONENTEN.md).`
            : `${pad}: nieuw los bouwsel van kandidaat-component ${regel.titel} (${regel.id}); zie docs/COMPONENTEN-STANDAARDISATIE.md.`,
        );
      }
    }
    const minder = Object.entries(bekend).filter(([pad, aantal]) => (nu[pad] ?? 0) < aantal).length;
    if (minder > 0) opgeruimd.push(`${regel.id}: ${minder} bestand(en) met minder losse bouwsels dan in de basislijn; draai --bijwerken om de basislijn te laten krimpen.`);
  }
  return { fouten, meldingen, opgeruimd };
}

/** De nieuwe basislijn: per bestaande regel het minimum van oud en nu; een regel die nog niet bestond komt er heel in. */
export function gekrompen(regels, telling, basislijn) {
  const uit = {};
  for (const regel of regels) {
    const nu = telling[regel.id] ?? {};
    const oud = basislijn[regel.id];
    if (oud === undefined) {
      uit[regel.id] = nu;
      continue;
    }
    uit[regel.id] = Object.fromEntries(Object.entries(oud).flatMap(([pad, aantal]) => (nu[pad] ? [[pad, Math.min(aantal, nu[pad])]] : [])));
  }
  return uit;
}

const basislijnPad = resolve(hier, "gebruik-basislijn.json");
const uitzonderingenPad = resolve(hier, "gebruik-uitzonderingen.json");
const leesJson = (pad, leeg) => (existsSync(pad) ? JSON.parse(readFileSync(pad, "utf8")) : leeg);

/** De app-mappen waarin de controle zoekt. Ontbreekt er één, dan is een uitkomst waardeloos (nul treffers is dan geen groen). */
export const ontbrekendeAppMappen = (basis = wortel) => APPS.filter((m) => !existsSync(resolve(basis, m)));

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const ontbreekt = ontbrekendeAppMappen();
  if (ontbreekt.length > 0) {
    console.error(
      `Gebruikscontrole geweigerd: ${ontbreekt.join(", ")} bestaat niet in deze kopie (DecaUI bevat alleen de componenten). ` +
        "Een lege telling is geen geslaagde controle en --bijwerken zou de basislijn leegmaken. Draai deze controle in de bronrepository boekhouderv3.",
    );
    process.exit(2);
  }
  const regels = laadRegels();
  const telling = tel(regels);
  const basislijn = leesJson(basislijnPad, {});
  const uitzonderingen = leesJson(uitzonderingenPad, []);
  if (process.argv.includes("--bijwerken")) {
    writeFileSync(basislijnPad, `${JSON.stringify(gekrompen(regels, telling, basislijn), null, 1)}\n`, "utf8");
    console.log(`Basislijn bijgewerkt (${regels.length} regels); zij kan hierdoor alleen gekrompen zijn of een nieuwe regel hebben gekregen.`);
  } else if (process.argv.includes("--overzicht")) {
    for (const regel of regels) {
      const nu = telling[regel.id];
      const voorkomens = Object.values(nu).reduce((a, n) => a + n, 0);
      console.log(`${regel.niveau.padEnd(9)} ${String(Object.keys(nu).length).padStart(4)} bestanden ${String(voorkomens).padStart(5)} keer  ${regel.id}${regel.component ? `  -> ${regel.component}` : ""}`);
    }
  } else {
    const { fouten, meldingen, opgeruimd } = vergelijk(regels, telling, basislijn, uitzonderingen);
    for (const regel of opgeruimd) console.log(`Opgeruimd: ${regel}`);
    for (const regel of meldingen) console.warn(`Melding: ${regel}`);
    for (const regel of fouten) console.error(`Fout: ${regel}`);
    if (fouten.length > 0) {
      console.error(`${fouten.length} nieuw(e) los(se) bouwsel(s) van een component dat al in packages/ui bestaat (CLAUDE.md §4.13).`);
      process.exit(1);
    }
    console.log(`Componentgebruik in orde: geen nieuwe losse bouwsels van bestaande componenten (${meldingen.length} melding(en) over kandidaten, ${uitzonderingen.length} uitzondering(en)).`);
  }
}
