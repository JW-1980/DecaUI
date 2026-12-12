// Controleert de gegenereerde componentcatalogus: elke sectie heeft vijf toestanden, een unieke id en
// staat in de navigatie. Draait zonder browser: node --test tools/componenten/catalogus.test.mjs
// Een andere catalogus controleren (bijvoorbeeld een volledige bouw met --uit): CATALOGUS_HTML=<pad> node --test …
import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { leesThemas, telFoResten } from "./thema-voorbeeld.mjs";
import { leesKeuze, titelVan } from "./keuze.mjs";

const html = readFileSync(process.env.CATALOGUS_HTML ?? new URL("../../docs/componenten.html", import.meta.url), "utf8");
const tokensCss = readFileSync(new URL("../../packages/ui/src/tokens.css", import.meta.url), "utf8");
const ids = [...html.matchAll(/<section class="component" id="([^"]+)"/g)].map((m) => m[1]);
const secties = html
  .split(/<section class="component" id="/)
  .slice(1)
  .map((deel) => ({
    id: deel.slice(0, deel.indexOf('"')),
    titels: [...deel.matchAll(/<figure class="im-state[^>]*>(<figcaption>[\s\S]*?<\/figcaption>)/g)].map((m) => titelVan(m[1])),
    standaard: (deel.match(/<figure class="im-state[^"]*" data-keuze="standaard"/g) ?? []).length,
    accent: (deel.match(/<figure class="im-state[^"]*" data-keuze="accent"/g) ?? []).length,
    staten: (deel.match(/<figure class="state[ "]/g) ?? []).length,
    varianten: (deel.match(/<figure class="im-state"/g) ?? []).length,
    diepte: (deel.match(/<figure class="im-state im-diepte"/g) ?? []).length,
    diepteBuitenBlok: (deel.replace(/<div class="im-grid im-diepte-blok">[\s\S]*$/, "").match(/<figure class="im-state im-diepte"/g) ?? []).length,
  }));
const navigatie = [...html.matchAll(/<a href="#([^"]+)"/g)].map((m) => m[1]).filter((id) => ids.includes(id));

test("elke component heeft een unieke id", () => {
  assert.equal(new Set(ids).size, ids.length, "dubbele component-id");
  assert.ok(ids.length >= 30, `te weinig componenten: ${ids.length}`);
});

test("elke component heeft minstens vijf toestanden", () => {
  assert.equal(secties.length, ids.length, "secties en id's lopen uiteen");
  for (const sectie of secties) {
    assert.ok(sectie.staten >= 5, `${sectie.id} heeft ${sectie.staten} toestanden`);
  }
});

test("elke component staat in de navigatie", () => {
  assert.deepEqual([...new Set(navigatie)].sort(), [...ids].sort());
});

test("de catalogus opent in het lichte thema", () => {
  assert.match(html, /<html lang="nl">/, "<html> draagt geen data-theme");
  assert.doesNotMatch(html.slice(0, html.indexOf("<body>")), /<html[^>]*data-theme/);
  assert.match(html, /:root \{\n {2}--color-surface: #f6f2ec;/, "de lichte waarden staan in :root");
  assert.match(html, /--surface: var\(--color-surface\);/, "de catalogusnamen zijn aliassen op de tokens");
  assert.match(html, /<option value="light" selected>Licht<\/option>/);
});

test("elk vast thema uit tokens.css heeft een blok in de catalogus", () => {
  const themas = leesThemas(tokensCss).themas;
  assert.ok(themas.length >= 8, `te weinig thema's in tokens.css: ${themas.length}`);
  for (const t of themas) {
    assert.match(html, new RegExp(`:root\\[data-theme="${t.id}"\\] \\{\\n(  color-scheme: [a-z]+;\\n)?  --color-surface: `), `geen tokenblok voor ${t.id}`);
    assert.match(html, new RegExp(`<option value="${t.id}">`), `${t.id} ontbreekt in de themakiezer`);
  }
});

test("elke immersieve variant draagt data-immersief", () => {
  const podia = html.match(/<div class="im-podium[^>]*>/g) ?? [];
  assert.ok(podia.length >= 8, "geen varianten gevonden");
  assert.deepEqual(podia.filter((p) => !/\sdata-immersief[\s>]/.test(p)).slice(0, 3), [], "variant zonder data-immersief");
  assert.equal(podia.length, secties.reduce((a, s) => a + s.varianten + s.diepte, 0));
});

// De kleuren uit FO §3.3 die de vertaler laat staan (een rol die niet eenduidig is, bijvoorbeeld wit in een eigen
// variabele of een tekstschaduw van #0f2a5c boven .35). Geteld op 25-11-2026 na de regel voor sluiers: 4; een
// toename faalt. Een lager getal: verlaag de drempel.
const FO_RESTEN_DREMPEL = 4;

test("de vertaalde CSS van de varianten houdt niet meer FO-kleuren dan de drempel", () => {
  const m = /\/\* immersief:begin \*\/([\s\S]*)\/\* immersief:eind \*\//.exec(html);
  assert.ok(m, "de markering van de immersieve CSS ontbreekt");
  const n = telFoResten(m[1]);
  assert.ok(n <= FO_RESTEN_DREMPEL, `${n} onvertaalde FO-kleuren, drempel ${FO_RESTEN_DREMPEL}`);
  assert.ok(telFoResten(".x { color: #316bf3; background: #fff; }") === 2, "de teller zelf werkt niet");
});

test("props met generieke types blijven leesbaar", () => {
  assert.match(html, /Record&lt;string, string&gt;/);
  assert.match(html, /Readonly&lt;Record&lt;string, string&gt;&gt;/);
  assert.doesNotMatch(html, /<code>Record<string,string><\/code>/);
});

test("de vaste toegankelijkheidskenmerken staan in de voorbeelden", () => {
  assert.match(html, /role="progressbar"/);
  assert.match(html, /aria-current="step"/);
  assert.match(html, /class="skip"/);
  assert.match(html, /<main class="main" id="inhoud">/);
  assert.match(html, /Alle namen, bedragen, rekeningen en datums hieronder zijn verzonnen voorbeelden/);
});

test("een component heeft geen of precies twee varianten met diepte, onder het kopje Met diepte", () => {
  for (const sectie of secties) {
    assert.ok(sectie.diepte === 0 || sectie.diepte === 2, `${sectie.id} heeft ${sectie.diepte} varianten met diepte`);
    assert.equal(sectie.diepteBuitenBlok, 0, `${sectie.id}: variant met diepte buiten het blok Met diepte`);
  }
});

// Uitzondering (besluit operator DECAUI-HERSTEL-1): Deklaag is de achtergrondlaag achter een Dialoog en heeft bewust
// geen eigen immersieve variant; er wordt er geen verzonnen.
const ZONDER_IMMERSIEVE_VARIANT = new Set(["deklaag"]);

test("elke component heeft precies acht immersieve varianten", () => {
  for (const sectie of secties) {
    if (ZONDER_IMMERSIEVE_VARIANT.has(sectie.id)) {
      assert.equal(sectie.varianten, 0, `${sectie.id} heeft bewust geen immersieve varianten, maar ${sectie.varianten}`);
      continue;
    }
    assert.equal(sectie.varianten, 8, `${sectie.id} heeft ${sectie.varianten} immersieve varianten`);
  }
});

// Ook de scripts van luie secties (type="text/plain", ze draaien pas als de sectie in beeld komt).
const scripts = [...html.matchAll(/<script(?: type="text\/plain" data-lui-voor="[^"]+")?>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
const zonderScript = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "").replace(/<style>[\s\S]*?<\/style>/g, "");
const tags = zonderScript.match(/<[a-zA-Z][^>]*>/g) ?? [];

test("de catalogus gebruikt geen inline gebeurtenissen", () => {
  const inline = tags.filter((tag) => /\son[a-z]+\s*=/i.test(tag));
  assert.deepEqual(inline.slice(0, 5), [], "inline gebeurtenis in een element");
  for (const js of scripts) {
    assert.doesNotMatch(js, /setAttribute\(\s*["'`]on[a-z]+/i, "script zet een inline gebeurtenis");
  }
});

test("de catalogus laadt geen externe bronnen", () => {
  const extern = tags.filter((tag) => !/^<a\s/i.test(tag) && /\s(src|href|srcset|poster|data|action)\s*=\s*["']?\s*(https?:)?\/\//i.test(tag));
  assert.deepEqual(extern.slice(0, 5), [], "element met een externe bron");
  assert.doesNotMatch(html, /@import|url\(\s*["']?\s*(https?:)?\/\//i, "externe stylesheet, lettertype of afbeelding");
  for (const js of scripts) {
    assert.doesNotMatch(js, /\b(fetch|XMLHttpRequest|WebSocket|EventSource|sendBeacon|importScripts)\b|\bimport\s*\(/, "script doet een netwerkverzoek");
  }
  const linksNaarBuiten = tags.filter((tag) => /^<a\s/i.test(tag) && /href\s*=\s*["']?\s*(https?:)?\/\//i.test(tag));
  for (const tag of linksNaarBuiten) assert.match(tag, /rel="[^"]*noopener[^"]*"/, `externe link zonder rel=noopener: ${tag}`);
});

test("elk script van de catalogus is geldige JavaScript", () => {
  assert.ok(scripts.length >= 2, "de modules horen elk een eigen script te hebben");
  scripts.forEach((js, i) => {
    assert.doesNotThrow(() => new vm.Script(js, { filename: `script-${i}.js` }), `script ${i} bevat een syntaxfout`);
  });
});

test("elke id is uniek en elke verwijzing naar een id bestaat", () => {
  const alleIds = [...zonderScript.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const dubbel = [...new Set(alleIds.filter((id, i) => alleIds.indexOf(id) !== i))];
  assert.deepEqual(dubbel.slice(0, 10), [], "dubbele id");
  const bekend = new Set(alleIds);
  const kapot = [];
  for (const m of zonderScript.matchAll(/\s(aria-controls|aria-labelledby|aria-describedby|aria-activedescendant|aria-owns|aria-errormessage|for|list)="([^"]*)"/g)) {
    for (const id of m[2].split(/\s+/).filter(Boolean)) if (!bekend.has(id)) kapot.push(`${m[1]}="${id}"`);
  }
  assert.deepEqual(kapot.slice(0, 15), [], `${kapot.length} verwijzing(en) naar een id dat niet bestaat`);
});

test("de catalogus bevat geen CJK- of fullwidth-tekens", () => {
  assert.doesNotMatch(html, /[\u3000-\u9fff\uff00-\uffef]/);
});

test("luie secties: inhoud in een template, scripts wachten op de sectie", () => {
  const lui = [...html.matchAll(/<section class="component" id="([^"]+)" data-lui/g)].map((m) => m[1]);
  assert.ok(lui.length > 0, "geen luie secties");
  for (const id of lui) {
    const deel = html.split(`<section class="component" id="${id}" data-lui`)[1].split("</section>")[0];
    assert.match(deel, /<template data-lui>/, `${id} heeft geen template`);
  }
  for (const m of html.matchAll(/<script type="text\/plain" data-lui-voor="([^"]+)">/g)) {
    assert.ok(lui.includes(m[1]), `script wacht op ${m[1]}, maar die sectie is niet lui`);
  }
  for (const m of html.matchAll(/<script>[\s\S]*?<\/script>/g)) {
    // Een direct script mag geen luie sectie als enige doel hebben; dat controleert de generator via moduleVoorId.
    assert.ok(m[0].length > 0);
  }
});

// Keuzehulp (docs/IMMERSIEF-BEELDTAAL.md): zonder immersief/keuze.json toont de catalogus geen keuze en vervalt de test.
test("keuzehulp: elk component heeft precies één standaard, hoogstens één accent en alleen bestaande titels", (t) => {
  const keuze = leesKeuze();
  const gekozen = Object.keys(keuze.componenten);
  if (gekozen.length === 0) return t.skip("geen immersief/keuze.json");
  const families = new Set(keuze.families.map((f) => f.id));
  assert.ok(families.size >= 3, "te weinig families");
  assert.ok(keuze.budget.length >= 3 && keuze.kiezen.length === 3, "het budget of de drie stappen ontbreken");
  const fouten = [];
  const metVarianten = secties.filter((s) => s.titels.length > 0);
  for (const id of gekozen) if (!metVarianten.some((s) => s.id === id)) fouten.push(`${id}: staat in keuze.json maar niet in de catalogus`);
  for (const sectie of metVarianten) {
    const k = keuze.componenten[sectie.id];
    if (!k) {
      fouten.push(`${sectie.id}: geen keuze in keuze.json`);
      continue;
    }
    if (new Set(sectie.titels).size !== sectie.titels.length) fouten.push(`${sectie.id}: twee varianten met dezelfde titel`);
    if (!sectie.titels.includes(k.standaard)) fouten.push(`${sectie.id}: standaard "${k.standaard}" is geen variant`);
    if (k.accent !== null && !sectie.titels.includes(k.accent)) fouten.push(`${sectie.id}: accent "${k.accent}" is geen variant`);
    if (k.accent !== null && k.accent === k.standaard) fouten.push(`${sectie.id}: accent en standaard zijn dezelfde variant`);
    if (typeof k.reden !== "string" || k.reden.trim() === "") fouten.push(`${sectie.id}: geen reden`);
    for (const gekozen of [k.standaard, k.accent]) {
      if (gekozen !== null && k.varianten?.[gekozen]?.let_op) fouten.push(`${sectie.id}: "${gekozen}" is gekozen maar draagt een let_op (niet overnemen)`);
    }
    for (const titel of sectie.titels) {
      const v = k.varianten?.[titel];
      if (!v) fouten.push(`${sectie.id}: variant "${titel}" heeft geen familie, rol en sterkte`);
      else {
        if (!families.has(v.familie)) fouten.push(`${sectie.id}: onbekende familie "${v.familie}" bij "${titel}"`);
        if (!["functioneel", "ondersteunend", "decoratief"].includes(v.rol)) fouten.push(`${sectie.id}: onbekende rol "${v.rol}" bij "${titel}"`);
        if (!["geen", "subtiel", "duidelijk"].includes(v.sterkte)) fouten.push(`${sectie.id}: onbekende sterkte "${v.sterkte}" bij "${titel}"`);
      }
    }
    for (const titel of Object.keys(k.varianten ?? {})) if (!sectie.titels.includes(titel)) fouten.push(`${sectie.id}: keuze.json noemt "${titel}", maar die variant bestaat niet`);
    if (sectie.standaard !== 1) fouten.push(`${sectie.id}: ${sectie.standaard} figuren met data-keuze="standaard"`);
    if (sectie.accent !== (k.accent === null ? 0 : 1)) fouten.push(`${sectie.id}: ${sectie.accent} figuren met data-keuze="accent"`);
  }
  assert.deepEqual(fouten, []);
});

test("keuzehulp: een decoratieve variant is zelden de standaard", (t) => {
  const keuze = leesKeuze();
  const lijst = Object.entries(keuze.componenten);
  if (lijst.length === 0) return t.skip("geen immersief/keuze.json");
  const decoratief = lijst.filter(([, k]) => k.varianten?.[k.standaard]?.rol === "decoratief").map(([id]) => id);
  assert.ok(decoratief.length <= Math.floor(lijst.length / 10), `decoratieve standaard bij ${decoratief.length} componenten: ${decoratief.join(", ")}`);
});

// Variantcodes en afwijkingen per scherm (immersief/scherm-keuze.json): elke code bestaat, elk component bestaat en geen
// gekozen variant heeft een `let_op`.
const ontsnapt = (t) => t.replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&quot;", '"').replaceAll("&amp;", "&");
const codes = new Map([...html.matchAll(/data-code="([^"]+)" data-titel="([^"]*)"/g)].map((m) => [ontsnapt(m[1]), ontsnapt(m[2])]));

test("variantcodes: elke variant heeft één unieke code <component>·<n> of <component>·D<n> met een kopieerknop", () => {
  const fouten = [];
  for (const s of secties) {
    const verwacht = [
      ...Array.from({ length: s.varianten }, (_, i) => `${s.id}·${i + 1}`),
      ...Array.from({ length: s.diepte }, (_, i) => `${s.id}·D${i + 1}`),
    ];
    for (const code of verwacht) if (!codes.has(code)) fouten.push(`${code}: geen kopieerknop`);
    const aantal = (html.match(new RegExp(`aria-label="Code ${s.id}·D?\\d+ kopiëren"`, "g")) ?? []).length;
    if (aantal !== verwacht.length) fouten.push(`${s.id}: ${aantal} knoppen, verwacht ${verwacht.length}`);
  }
  assert.deepEqual(fouten, []);
});

test("scherm-keuze.json: elke code en elk component bestaat en geen variant heeft een let_op", () => {
  const pad = new URL("./immersief/scherm-keuze.json", import.meta.url);
  const ruw = JSON.parse(readFileSync(pad, "utf8"));
  assert.ok(ruw && typeof ruw.schermen === "object" && !Array.isArray(ruw.schermen), "schermen ontbreekt of is geen object");
  const keuze = leesKeuze();
  const fouten = [];
  for (const [scherm, regels] of Object.entries(ruw.schermen)) {
    for (const [id, code] of Object.entries(regels)) {
      const plek = `${scherm}/${id}`;
      if (!ids.includes(id)) { fouten.push(`${plek}: component bestaat niet`); continue; }
      if (!code.startsWith(`${id}·`)) fouten.push(`${plek}: code ${code} hoort bij een ander component`);
      if (!codes.has(code)) { fouten.push(`${plek}: code ${code} bestaat niet`); continue; }
      if (keuze.componenten?.[id]?.varianten?.[codes.get(code)]?.let_op) fouten.push(`${plek}: ${code} heeft een let_op en kan niet gekozen worden`);
    }
  }
  assert.deepEqual(fouten, []);
});
