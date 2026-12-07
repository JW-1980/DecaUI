// Genereert docs/IMMERSIEF-HANDLEIDING.md: hoe je een immersieve variant uit de componentcatalogus in het product
// krijgt, met per component de bron in packages/ui, het gebruik in het product en de acht varianten.
// Alles in het gegenereerde deel komt uit de bronnen; wat niet af te leiden is, heet "niet gevonden" of "onbekend".
//
// Gebruik:
//   node tools/componenten/genereer-handleiding.mjs               schrijft docs/IMMERSIEF-HANDLEIDING.md
//   node tools/componenten/genereer-handleiding.mjs --controleer  exitcode 1 als het bestand op schijf afwijkt
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { bronnenVan } from "./component-koppeling.mjs";
import { laadRegels, tel } from "./controleer-gebruik.mjs";
import { leesKeuze, soortVan, variantCode } from "./keuze.mjs";

const hier = dirname(fileURLToPath(import.meta.url));
export const wortel = resolve(hier, "..", "..");
export const doelPad = resolve(wortel, "docs", "IMMERSIEF-HANDLEIDING.md");
const lees = (pad) => readFileSync(resolve(wortel, pad), "utf8");

/** Haken uit immersief/runtime.mjs die een variant zonder eigen script kan gebruiken. */
export const HAKEN = ["data-im-spot", "data-im-tilt", "data-im-magneet", "data-im-tel", "data-im-rimpel", "data-im-wissel"];
const HAAK_HULP = new Set(["data-im-prefix", "data-im-suffix", "data-im-decimalen"]);
/** Klassen die runtime.mjs of de catalogus zelf zet; die zeggen niets over een eigen script. */
const RUNTIME_KLASSEN = new Set(["im-state", "im-podium", "im-actief", "im-aan", "im-rimpel"]);

// ---------- 1. De catalogus: welke componenten, in welke volgorde, met welke varianten ----------

async function laadModule(relatief) {
  try {
    return { module: await import(pathToFileURL(resolve(hier, relatief)).href), fout: null };
  } catch (fout) {
    return { module: {}, fout: `${relatief} laadt niet: ${fout.message.split("\n")[0].replaceAll(wortel, "")}` };
  }
}

const mapNamen = (map) => {
  try {
    return readdirSync(resolve(hier, "immersief", map)).filter((n) => n.endsWith(".mjs")).sort();
  } catch {
    return [];
  }
};

/** Bestaande componenten in de volgorde van de catalogusgenerator (sectie({ id, titel })). */
export function bestaandeSecties() {
  const bron = readFileSync(resolve(hier, "genereer-catalogus.mjs"), "utf8");
  return [...bron.matchAll(/sectie\(\{\s*id:\s*"([^"]+)",\s*titel:\s*"([^"]+)"/g)].map((m) => ({ id: m[1], titel: m[2] }));
}

/**
 * Laadt de catalogus zoals genereer-catalogus.mjs hem samenstelt: eerst deel-a/b/c en nieuw.mjs, daarna
 * extra/<id>.mjs en nieuw/<id>.mjs. Geeft de componenten met per variant de HTML, het bronbestand en het script
 * van die module.
 */
export async function laadCatalogus() {
  const laadfouten = [];
  const varianten = {};
  const voeg = (id, lijst, bron, js) => {
    if (!Array.isArray(lijst)) return;
    for (const html of lijst) (varianten[id] ??= []).push({ html: String(html), bron, js: typeof js === "string" ? js : "" });
  };
  const delen = [];
  for (const naam of ["deel-a", "deel-b", "deel-c", "nieuw"]) {
    const rel = `immersief/${naam}.mjs`;
    const { module, fout } = await laadModule(`./${rel}`);
    if (fout) laadfouten.push(fout);
    delen.push({ rel, module });
    for (const [id, lijst] of Object.entries(module.varianten ?? {})) voeg(id, lijst, `tools/componenten/${rel}`, module.js);
  }
  // Een bestaand component dat later een sectie kreeg, zegt zelf waar het in packages/ui staat.
  const eigenBronVan = (s) =>
    s?.kandidaat === false && s.bronbestand?.startsWith("packages/ui/") ? { bronnen: [{ bestand: s.bronbestand, exports: s.exports ?? [] }], noot: "" } : null;
  const kandidaatSecties = (delen[3].module.nieuweSecties ?? []).map((s) => ({ id: s.id, titel: s.titel, bron: "tools/componenten/immersief/nieuw.mjs", eigenBron: eigenBronVan(s) }));
  for (const map of ["extra", "nieuw"]) {
    for (const naam of mapNamen(map)) {
      const id = naam.slice(0, -4);
      const rel = `immersief/${map}/${naam}`;
      const { module, fout } = await laadModule(`./${rel}`);
      if (fout) laadfouten.push(fout);
      voeg(id, module.varianten, `tools/componenten/${rel}`, module.js);
      if (map === "nieuw") {
        const eigenBron = eigenBronVan(module.sectie);
        kandidaatSecties.push({ id, titel: module.sectie?.titel ?? null, bron: `tools/componenten/${rel}`, laadt: !fout && Boolean(module.sectie), eigenBron });
      }
    }
  }
  // Varianten met diepte (immersief/diepte/<id>.mjs) staan apart, zodat de acht gewone varianten hun nummering houden.
  const diepte = {};
  for (const naam of mapNamen("diepte")) {
    const id = naam.slice(0, -4);
    const rel = `immersief/diepte/${naam}`;
    const { module, fout } = await laadModule(`./${rel}`);
    if (fout) laadfouten.push(fout);
    if (Array.isArray(module.varianten)) diepte[id] = module.varianten.map((html) => ({ html: String(html), bron: `tools/componenten/${rel}`, js: typeof module.js === "string" ? module.js : "" }));
  }
  const componenten = [
    ...bestaandeSecties().map((s) => ({ ...s, soort: "bestaand" })),
    ...kandidaatSecties.map((s) => ({ id: s.id, titel: s.titel ?? `${s.id} (titel onbekend: module laadt niet of heeft geen sectie)`, soort: s.eigenBron ? "bestaand" : "kandidaat", sectieBron: s.bron, eigenBron: s.eigenBron ?? null })),
  ];
  return { componenten, varianten, diepte, laadfouten };
}

// ---------- 2. Afleidingen per variant ----------

const ontsnap = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const ENTITEITEN = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'", "&nbsp;": " " };
export const platteTekst = (html) =>
  String(html)
    .replace(/<[^>]*>/g, "")
    .replace(/&(amp|lt|gt|quot|#39|nbsp);/g, (m) => ENTITEITEN[m])
    .replace(/\s+/g, " ")
    .trim();
/** Tekst voor een Markdown-tabelcel. */
const cel = (s) => String(s).replace(/\|/g, "\\|").replace(/\s+/g, " ").trim();

export function titelVan(html) {
  const m = /<figcaption>([\s\S]*?)<\/figcaption>/.exec(html);
  return m ? platteTekst(m[1]) : null;
}

/** De noot onder de variant (laatste <p class="note"> direct in de figuur). */
export function nootVan(html) {
  // De laatste noot telt: een variant kan zelf ook een <p class="note"> in zijn podium hebben.
  const eind = /<\/p><\/figure>\s*$/.exec(html);
  const begin = html.lastIndexOf('<p class="note">');
  return eind && begin >= 0 ? platteTekst(html.slice(begin + 16, eind.index)) : "";
}

/**
 * Wat overnemen vraagt. Heuristiek op de bron: haken = de data-im-*-attributen in de variant; een eigen script is
 * nodig als de module een `js` heeft en die tekst een klasse (im-…/nw-…), een id of een eigen data-attribuut van de
 * variant noemt, of een attribuutselector (`[role=menu]`) bevat die op een element van de variant past. Klassen die
 * het script pas tijdens het draaien samenstelt en selectoren op alleen een elementnaam ziet deze heuristiek niet;
 * daarom staat op componentniveau ook welke modules een eigen script hebben.
 */
export function overnemen(variant) {
  const html = variant.html;
  const haken = HAKEN.filter((h) => new RegExp(`\\s${ontsnap(h)}(?=[\\s=>])`).test(html));
  const tokens = new Set();
  for (const m of html.matchAll(/\sclass="([^"]*)"/g)) for (const k of m[1].split(/\s+/)) if (/^(im|nw)-/.test(k) && !RUNTIME_KLASSEN.has(k)) tokens.add(k);
  for (const m of html.matchAll(/\sid="([^"]+)"/g)) tokens.add(m[1]);
  for (const m of html.matchAll(/\s(data-[a-z0-9-]+)/g)) if (!HAKEN.includes(m[1]) && !HAAK_HULP.has(m[1])) tokens.add(m[1]);
  const script = variant.js ? [...tokens].filter((t) => new RegExp(`(?<![\\w-])${ontsnap(t)}(?![\\w-])`).test(variant.js)) : [];
  if (variant.js) {
    const attrs = [...html.matchAll(/<[a-z][a-z0-9-]*((?:\s+[a-z][a-z0-9-]*(?:="[^"]*")?)*)\s*\/?>/g)].flatMap((tag) =>
      [...tag[1].matchAll(/\s([a-z][a-z0-9-]*)(?:="([^"]*)")?/g)].map((m) => [m[1], m[2] ?? ""]),
    );
    for (const m of variant.js.matchAll(/\[([a-z][a-z0-9-]*)(?:\s*([~|^$*]?=)\s*["']?([^"'\]]*)["']?)?\]/g)) {
      const [selector, naam, op, waarde = ""] = m;
      if (HAKEN.includes(naam) || HAAK_HULP.has(naam) || script.includes(naam)) continue;
      const past = attrs.some(([a, w]) => {
        if (a !== naam) return false;
        if (!op) return true;
        if (op === "=") return w === waarde;
        if (op === "^=") return w.startsWith(waarde);
        if (op === "$=") return w.endsWith(waarde);
        if (op === "*=") return w.includes(waarde);
        return w.split(/\s+/).includes(waarde);
      });
      if (past && !script.includes(selector)) script.push(selector);
    }
  }
  script.sort();
  let soort;
  if (script.length > 0) soort = "eigen script";
  else if (haken.length > 0) soort = "CSS + gedeelde haak";
  else soort = "alleen CSS";
  return { soort, haken, script };
}

// ---------- 3. Bronnen in packages/ui ----------

const indexBron = () => lees("packages/ui/src/index.ts");

/** Controleert een koppeling echt: bestand bestaat, exportnaam staat erin, het bestand wordt via index.ts uitgevoerd. */
export function controleerBron({ bestand, exports }) {
  const pad = resolve(wortel, bestand);
  if (!existsSync(pad)) return { bestand, bestaat: false, exports: exports.map((naam) => ({ naam, gevonden: false })), viaIndex: false };
  const bron = readFileSync(pad, "utf8");
  const modulePad = `./${relative(resolve(wortel, "packages/ui/src"), pad).split(sep).join("/").replace(/\.tsx?$/, "")}`;
  const viaIndex = new RegExp(`export \\* from "${ontsnap(modulePad)}";`).test(indexBron());
  return {
    bestand,
    bestaat: true,
    viaIndex,
    exports: exports.map((naam) => ({ naam, gevonden: new RegExp(`export (?:default )?(?:function|const|class) ${ontsnap(naam)}\\b`).test(bron) })),
  };
}

// ---------- 4. Gebruik in het product ----------

const GEBRUIK_MAPPEN = () => [
  "apps/web/src",
  "apps/mobiel/src",
  ...readdirSync(resolve(wortel, "packages"))
    .filter((p) => p !== "ui" && existsSync(resolve(wortel, "packages", p, "src")))
    .sort()
    .map((p) => `packages/${p}/src`),
];
const isTest = (naam) => /\.(test|spec|stories)\.tsx?$/.test(naam) || naam.endsWith(".d.ts");

function bestandenIn(map) {
  const uit = [];
  const loop = (pad) => {
    let namen;
    try {
      namen = readdirSync(pad);
    } catch {
      return;
    }
    for (const naam of namen.sort()) {
      if (["node_modules", "dist", "test", "__tests__"].includes(naam)) continue;
      const vol = join(pad, naam);
      if (statSync(vol).isDirectory()) loop(vol);
      else if (/\.tsx?$/.test(naam) && !isTest(naam)) uit.push(relative(wortel, vol).split(sep).join("/"));
    }
  };
  loop(resolve(wortel, map));
  return uit;
}

/** Namen uit een `{ … }`-lijst van een import of export, als Map naam -> lokale naam; type-imports vallen weg. */
function specificaties(lijst) {
  const uit = new Map();
  for (const deel of lijst.split(",")) {
    const s = deel.replace(/\/\/.*$/gm, "").trim();
    if (!s || s.startsWith("type ")) continue;
    const [naam, alias] = s.split(/\s+as\s+/).map((x) => x.trim());
    uit.set(naam, alias || naam);
  }
  return uit;
}

/** Waarde-imports per bron (`from "<bron>"`): Map bron -> Map naam -> lokale naam. */
export function importsVan(bron) {
  const uit = new Map();
  for (const m of bron.matchAll(/import\s+(type\s+)?\{([^}]*)\}\s*from\s*["']([^"']+)["']/g)) {
    if (m[1]) continue;
    const doel = uit.get(m[3]) ?? new Map();
    for (const [naam, lokaal] of specificaties(m[2])) doel.set(naam, lokaal);
    uit.set(m[3], doel);
  }
  return uit;
}

/** Waarde-imports uit @boekhouder/ui: Map naam -> lokale naam. */
export const importsUitUi = (bron) => importsVan(bron).get("@boekhouder/ui") ?? new Map();

const treffers = (bron, lokaal) =>
  (bron.match(new RegExp(`<${ontsnap(lokaal)}(?=[\\s/>])`, "g")) ?? []).length +
  (bron.match(new RegExp(`(?<![\\w.])${ontsnap(lokaal)}\\(`, "g")) ?? []).length;

/**
 * Telt het gebruik van exportnamen van @boekhouder/ui in het product.
 * - `direct`: naam -> Map(bestand -> treffers): bestanden die de naam uit @boekhouder/ui halen, of uit een
 *   doorgeefbestand in de app (`export { Naam } from "@boekhouder/ui"`).
 * - `omhulsels`: naam -> Map(omhulselbestand -> gesorteerde lijst bestanden die het omhulsel importeren). Een
 *   omhulsel importeert de naam onder een alias en voert zelf een functie of constante met dezelfde naam uit.
 */
export function telGebruik() {
  const bestanden = GEBRUIK_MAPPEN().flatMap(bestandenIn);
  const bekend = new Set(bestanden);
  const bronnen = new Map(bestanden.map((p) => [p, lees(p)]));
  const doorgifte = new Map();
  const omhulsel = new Map();
  for (const [pad, bron] of bronnen) {
    for (const m of bron.matchAll(/export\s*\{([^}]*)\}\s*from\s*["']@boekhouder\/ui["']/g)) {
      const set = doorgifte.get(pad) ?? new Set();
      for (const [naam, buiten] of specificaties(m[1])) if (naam === buiten) set.add(naam);
      doorgifte.set(pad, set);
    }
    for (const [naam, lokaal] of importsUitUi(bron)) {
      if (lokaal !== naam && new RegExp(`export\\s+(?:function|const)\\s+${ontsnap(naam)}\\b`).test(bron)) {
        (omhulsel.get(pad) ?? omhulsel.set(pad, new Set()).get(pad)).add(naam);
      }
    }
  }
  const zoekBestand = (van, spec) => {
    if (!spec.startsWith(".")) return null;
    const basis = relative(wortel, resolve(wortel, dirname(van), spec)).split(sep).join("/");
    return [basis, `${basis}.ts`, `${basis}.tsx`, `${basis}/index.ts`, `${basis}/index.tsx`].find((p) => bekend.has(p)) ?? null;
  };
  const direct = new Map();
  const omhulsels = new Map();
  const zet = (naam, pad, n) => {
    if (!direct.has(naam)) direct.set(naam, new Map());
    direct.get(naam).set(pad, (direct.get(naam).get(pad) ?? 0) + n);
  };
  for (const [pad, bron] of bronnen) {
    for (const [spec, namen] of importsVan(bron)) {
      if (spec === "@boekhouder/ui") {
        for (const [naam, lokaal] of namen) if (!omhulsel.get(pad)?.has(naam)) zet(naam, pad, treffers(bron, lokaal));
        continue;
      }
      const doel = zoekBestand(pad, spec);
      if (!doel) continue;
      for (const [naam, lokaal] of namen) {
        if (doorgifte.get(doel)?.has(naam)) zet(naam, pad, treffers(bron, lokaal));
        if (omhulsel.get(doel)?.has(naam)) {
          if (!omhulsels.has(naam)) omhulsels.set(naam, new Map());
          const lijst = omhulsels.get(naam).get(doel) ?? [];
          lijst.push(pad);
          omhulsels.get(naam).set(doel, lijst.sort());
        }
      }
    }
  }
  return { direct, omhulsels };
}

function gebruikVan(exports, { direct }) {
  const bestanden = new Map();
  for (const naam of exports) for (const [pad, n] of direct.get(naam) ?? []) bestanden.set(pad, (bestanden.get(pad) ?? 0) + n);
  const lijst = [...bestanden].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));
  return { aantal: lijst.length, top: lijst.slice(0, 5) };
}

function omhulselsVan(exports, { omhulsels }) {
  const uit = [];
  for (const naam of exports) for (const [pad, lijst] of omhulsels.get(naam) ?? []) uit.push({ naam, pad, aantal: lijst.length });
  return uit.sort((a, b) => (a.pad < b.pad ? -1 : a.pad > b.pad ? 1 : a.naam < b.naam ? -1 : 1));
}

// ---------- 5. Inventaris van kandidaten ----------

function inventaris() {
  const lijst = JSON.parse(lees("tools/componenten/standaardisatie-kandidaten.json"));
  return new Map(lijst.map((k) => [k.id, k]));
}

function paragraafInInventaris(id) {
  const m = new RegExp(`^### (5\\.\\d+) \`${ontsnap(id)}\``, "m").exec(lees("docs/COMPONENTEN-STANDAARDISATIE.md"));
  return m ? m[1] : null;
}

// ---------- 6. Opbouw van het document ----------

/** Relatieve Markdown-link vanaf docs/ naar een pad vanaf de wortel. */
const link = (pad, tekst = pad) => `[\`${tekst}\`](../${pad})`;

function vasteTekst() {
  return lees("tools/componenten/handleiding-tekst.md").replace(/^﻿?<!--[\s\S]*?-->\s*/, "");
}

export async function bouwHandleiding() {
  const { componenten, varianten, diepte, laadfouten } = await laadCatalogus();
  const perNaam = telGebruik();
  const kand = inventaris();
  const regels = laadRegels(wortel);
  const telling = tel(regels, wortel);
  const regelVan = new Map(regels.map((r) => [r.id, r]));
  const basislijn = JSON.parse(lees("tools/componenten/gebruik-basislijn.json"));
  // Keuzehulp (docs/IMMERSIEF-BEELDTAAL.md): zonder immersief/keuze.json blijven de kolommen leeg.
  const keuze = leesKeuze();
  const heeftKeuze = Object.keys(keuze.componenten).length > 0;
  const merk = (id, titel) => {
    const soort = soortVan(keuze, id, titel);
    return soort ? ` **(${soort})**` : "";
  };

  const rijen = [];
  const paragrafen = [];
  const zonderBron = [];
  let totaalVarianten = 0;

  for (const comp of componenten) {
    const lijst = varianten[comp.id] ?? [];
    totaalVarianten += lijst.length;
    const p = [];
    p.push(`<a id="${comp.id}"></a>`, "", `### ${comp.titel} (\`${comp.id}\`)`, "");
    p.push(`- **Soort:** ${comp.soort === "bestaand" ? "bestaand component in `packages/ui`" : "kandidaat-component, bestaat nog niet in `packages/ui`"}.`);
    p.push(`- **Catalogus:** [\`componenten.html#${comp.id}\`](componenten.html#${comp.id}).`);

    let bronCel = "bestaat nog niet in packages/ui";
    let gebruikCel = "n.v.t.";
    if (comp.soort === "bestaand") {
      const k = bronnenVan(comp.id) ?? comp.eigenBron ?? null;
      if (!k) {
        zonderBron.push(comp.id);
        bronCel = "niet gevonden";
        p.push("- **Bron in `packages/ui`:** niet gevonden (geen koppeling in `tools/componenten/component-koppeling.mjs`).");
        p.push("- **Gebruik in het product:** onbekend (zonder exportnaam niet te tellen).");
      } else {
        const gecontroleerd = k.bronnen.map(controleerBron);
        const fout = gecontroleerd.some((b) => !b.bestaat || !b.viaIndex || b.exports.some((e) => !e.gevonden));
        if (fout) zonderBron.push(comp.id);
        bronCel = gecontroleerd.map((b) => (b.bestaat ? link(b.bestand, b.bestand.replace("packages/ui/src/", "")) : `niet gevonden (\`${b.bestand}\`)`)).join(", ");
        p.push("- **Bron in `packages/ui`:**");
        for (const b of gecontroleerd) {
          if (!b.bestaat) {
            p.push(`  - \`${b.bestand}\`: niet gevonden.`);
            continue;
          }
          const namen = b.exports.map((e) => (e.gevonden ? `\`${e.naam}\`` : `\`${e.naam}\` (niet gevonden)`)).join(", ");
          p.push(`  - ${link(b.bestand)}: ${namen}${b.viaIndex ? "; uitgevoerd via `packages/ui/src/index.ts`" : "; **niet** uitgevoerd via `packages/ui/src/index.ts`"}.`);
        }
        if (k.noot) p.push(`  - ${k.noot}`);
        const namen = gecontroleerd.flatMap((b) => b.exports.filter((e) => e.gevonden).map((e) => e.naam));
        const g = gebruikVan(namen, perNaam);
        const via = omhulselsVan(namen, perNaam).reduce((a, o) => a + o.aantal, 0);
        gebruikCel = via > 0 ? `${g.aantal} (+${via} via omhulsel)` : String(g.aantal);
        if (g.aantal === 0) {
          p.push(`- **Gebruik in het product:** 0 bestanden importeren ${namen.map((n) => `\`${n}\``).join(", ") || "deze namen"} uit \`@boekhouder/ui\`.`);
        } else {
          p.push(`- **Gebruik in het product:** ${g.aantal} ${g.aantal === 1 ? "bestand importeert" : "bestanden importeren"} het uit \`@boekhouder/ui\`. Meeste treffers:`);
          for (const [pad, n] of g.top) p.push(`  - ${link(pad)} (${n} ${n === 1 ? "treffer" : "treffers"})`);
        }
        for (const o of omhulselsVan(namen, perNaam)) {
          p.push(`- **Omhulsel in de app:** ${link(o.pad)} voert een eigen \`${o.naam}\` uit rond die van \`@boekhouder/ui\`; ${o.aantal} ${o.aantal === 1 ? "bestand gebruikt" : "bestanden gebruiken"} dat omhulsel (niet meegeteld hierboven).`);
        }
      }
    } else {
      const k = kand.get(comp.id);
      p.push("- **Bron in `packages/ui`:** bestaat nog niet in `packages/ui`.");
      if (!k) {
        p.push("- **Inventaris:** geen regel in `tools/componenten/standaardisatie-kandidaten.json`; aantal losse bouwsels onbekend.");
      } else {
        const par = paragraafInInventaris(comp.id);
        p.push(`- **Inventaris:** [\`COMPONENTEN-STANDAARDISATIE.md\`](COMPONENTEN-STANDAARDISATIE.md)${par ? ` §${par}` : " (geen eigen paragraaf)"}, prioriteit ${k.prioriteit}.`);
        p.push(`- **Bestaand bouwsel:** ${k.bestaatEenmalig ? link(k.bestaatEenmalig) : "geen eenmalig bouwsel (het element is overal los gebouwd)"}.`);
        p.push(`- **Losse bouwsels (inventaris):** ${k.aantalBestanden === null ? "niet geteld (geen zoekpatroon)" : `${k.aantalBestanden} bestanden`}.`);
        const regel = regelVan.get(comp.id);
        if (regel) {
          // Telling en basislijn zijn per regel een object { pad: aantal voorkomens }.
          const nu = Object.keys(telling[comp.id] ?? {}).length;
          const basis = Object.keys(basislijn[comp.id] ?? {}).length;
          p.push(`- **Gebruikscontrole:** niveau *${regel.niveau}*; nu ${nu} bestanden met het patroon \`${cel(regel.patroon)}\`, basislijn ${basis}.`);
        } else {
          p.push("- **Gebruikscontrole:** geen regel (geen zoekpatroon in de inventaris).");
        }
        const eerst = [k.bestaatEenmalig, ...k.voorbeelden].filter((x, i, a) => x && a.indexOf(x) === i).slice(0, 3);
        if (eerst.length > 0) {
          p.push("- **Eerst vervangen:**");
          eerst.forEach((pad, i) => p.push(`  ${i + 1}. ${link(pad)}`));
        }
      }
    }

    const scriptModules = [...new Set(lijst.filter((v) => v.js).map((v) => v.bron))];
    p.push(`- **Modules met eigen script:** ${scriptModules.length ? scriptModules.map((b) => `\`${b}\``).join(", ") : "geen"}.`);
    const gekozen = keuze.componenten[comp.id];
    if (gekozen?.standaard) {
      p.push(`- **Keuze (voorstel, [beeldtaal](IMMERSIEF-BEELDTAAL.md)):** standaard *${cel(gekozen.standaard)}*${gekozen.accent ? `; accent *${cel(gekozen.accent)}*` : "; geen accent"}.${gekozen.reden ? ` ${cel(gekozen.reden)}` : ""}${gekozen.gelijktrekken ? ` Nog gelijk te trekken: ${cel(gekozen.gelijktrekken)}` : ""}`);
    } else if (heeftKeuze) {
      p.push("- **Keuze:** nog niet bepaald (geen regel in `tools/componenten/immersief/keuze.json`).");
    }
    p.push("", `**Varianten (${lijst.length}).**`, "");
    if (lijst.length === 0) {
      p.push("Geen varianten gevonden.");
    } else {
      p.push("| Code | Variant | Overnemen vraagt | Bron | Wat het doet |", "|---|---|---|---|---|");
      lijst.forEach((v, i) => {
        const o = overnemen(v);
        const vraagt =
          o.soort === "eigen script"
            ? `eigen script (noemt ${o.script.map((t) => `\`${t}\``).join(", ")})${o.haken.length ? `; haken ${o.haken.map((h) => `\`${h}\``).join(", ")}` : ""}`
            : o.soort === "CSS + gedeelde haak"
              ? `CSS + gedeelde haak ${o.haken.map((h) => `\`${h}\``).join(", ")}`
              : "alleen CSS";
        p.push(`| \`${variantCode(comp.id, i)}\` | ${cel(titelVan(v.html) ?? "titel onbekend")}${merk(comp.id, titelVan(v.html))} | ${vraagt} | \`${v.bron.replace("tools/componenten/", "")}\` | ${cel(nootVan(v.html) || "onbekend")} |`);
      });
    }
    const metDiepte = diepte[comp.id] ?? [];
    if (metDiepte.length > 0) {
      p.push("", `**Met diepte (${metDiepte.length}).** Lagen, schaduw en hoogte; dezelfde inhoud en bediening als hierboven.`, "");
      p.push("| Code | Variant | Bron | Wat het doet |", "|---|---|---|---|");
      metDiepte.forEach((v, i) => {
        p.push(`| \`${variantCode(comp.id, i, true)}\` | ${cel(titelVan(v.html) ?? "titel onbekend")}${merk(comp.id, titelVan(v.html))} | \`${v.bron.replace("tools/componenten/", "")}\` | ${cel(nootVan(v.html) || "onbekend")} |`);
      });
    }
    p.push("");
    paragrafen.push(p.join("\n"));
    rijen.push(`| [\`${comp.id}\`](#${comp.id}) | ${cel(comp.titel)} | ${comp.soort} | ${bronCel} | ${gebruikCel} | ${lijst.length} |${heeftKeuze ? ` ${gekozen?.standaard ? cel(gekozen.standaard) : "nog niet bepaald"} | ${gekozen?.accent ? cel(gekozen.accent) : "geen"} |` : ""}`);
  }

  const bestaand = componenten.filter((c) => c.soort === "bestaand").length;
  const kopregels = [
    "# Immersieve varianten: van catalogus naar product",
    "",
    "> **Gegenereerd** door `tools/componenten/genereer-handleiding.mjs` uit de catalogusbronnen,",
    "> `tools/componenten/handleiding-tekst.md`, `tools/componenten/component-koppeling.mjs`,",
    "> `tools/componenten/standaardisatie-kandidaten.json` en de broncode. Niet met de hand wijzigen.",
    "> Status van de varianten: `ONTWERP`.",
    "",
  ];
  const meta = [
    "## 7. Per component: waar het staat, waar het wordt gebruikt en wat overnemen vraagt",
    "",
    `De catalogus telt ${componenten.length} componenten (${bestaand} bestaand, ${componenten.length - bestaand} kandidaat) en ${totaalVarianten} immersieve varianten.`,
    "",
    "**Hoe dit deel is afgeleid.**",
    "",
    "- *Componenten en volgorde*: de `sectie({ id, titel })`-aanroepen in `tools/componenten/genereer-catalogus.mjs` (bestaand), daarna `immersief/nieuw.mjs` en `immersief/nieuw/<id>.mjs` (kandidaat).",
    "- *Varianten*: in dezelfde volgorde als de catalogus (eerst `deel-a`, `deel-b`, `deel-c`, `nieuw.mjs`, daarna `extra/<id>.mjs` of `nieuw/<id>.mjs`); de titel komt uit de `<figcaption>`, de uitleg uit de noot onder de variant.",
    "- *Bron*: de koppeling in `tools/componenten/component-koppeling.mjs`, bij elke generatie gecontroleerd op het bestand, de exportnaam en de heruitvoer in `packages/ui/src/index.ts`.",
    "- *Gebruik*: niet-testbestanden (`.ts`, `.tsx`) in `apps/web/src`, `apps/mobiel/src` en `packages/*/src` (zonder `packages/ui`) die de exportnaam met een waarde-import uit `@boekhouder/ui` halen. Een doorgeefbestand in de app (`export { Naam } from \"@boekhouder/ui\"`) telt mee: wie de naam daaruit importeert, gebruikt het component. *Treffers* = JSX-tags plus aanroepen van die naam in het bestand. Een eigen omhulsel (de app importeert de naam onder een alias en voert zelf dezelfde naam uit) staat apart vermeld en telt niet mee.",
    "- *Overnemen vraagt* (heuristiek): *alleen CSS* als de variant geen gedeelde haak en geen eigen script gebruikt; *CSS + gedeelde haak* als hij een `data-im-*`-haak uit `immersief/runtime.mjs` gebruikt; *eigen script* als het script van zijn module een klasse (`im-…`, `nw-…`), een id of een eigen data-attribuut van de variant noemt. Een script dat op rol of element selecteert, ziet de heuristiek niet; controleer daarom altijd de module.",
    "",
  ];
  if (laadfouten.length > 0) meta.push("**Modules die niet laden** (varianten daaruit ontbreken hieronder):", "", ...laadfouten.map((f) => `- ${f}`), "");
  const tabel = [
    "### Overzicht",
    "",
    `| Id | Naam | Soort | Bron | Gebruikende bestanden | Varianten |${heeftKeuze ? " Standaard (voorstel) | Accent (voorstel) |" : ""}`,
    `|---|---|---|---|---|---|${heeftKeuze ? "---|---|" : ""}`,
    ...rijen,
    "",
  ];

  const tekst = [...kopregels, vasteTekst().trimEnd(), "", ...meta, ...tabel, ...paragrafen].join("\n").replace(/\n{3,}/g, "\n\n").trimEnd() + "\n";
  return { tekst, componenten, varianten, zonderBron, laadfouten, totaalVarianten };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const ontbreekt = ["apps/web/src", "apps/mobiel/src"].filter((m) => !existsSync(resolve(wortel, m)));
  if (ontbreekt.length > 0) {
    console.error(
      `Handleiding niet gegenereerd of gecontroleerd: ${ontbreekt.join(", ")} bestaat niet in deze kopie (DecaUI bevat alleen de componenten). ` +
        "De gebruikstellingen zouden leeg en dus onjuist zijn. Draai deze generator in de bronrepository boekhouderv3.",
    );
    process.exit(2);
  }
  const { tekst, componenten, zonderBron, laadfouten, totaalVarianten } = await bouwHandleiding();
  for (const f of laadfouten) console.warn(`Waarschuwing: ${f}`);
  if (zonderBron.length > 0) console.warn(`Geen (volledige) bron in packages/ui gevonden voor: ${zonderBron.join(", ")}`);
  if (process.argv.includes("--controleer")) {
    const bestaand = existsSync(doelPad) ? readFileSync(doelPad, "utf8") : null;
    if (bestaand !== tekst) {
      console.error("docs/IMMERSIEF-HANDLEIDING.md is verouderd; draai node tools/componenten/genereer-handleiding.mjs.");
      process.exit(1);
    }
    console.log(`Handleiding is actueel (${componenten.length} componenten, ${totaalVarianten} varianten).`);
  } else {
    writeFileSync(doelPad, tekst, "utf8");
    console.log(`Geschreven: ${doelPad} (${componenten.length} componenten, ${totaalVarianten} varianten).`);
  }
}
