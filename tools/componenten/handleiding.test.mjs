// Controleert docs/IMMERSIEF-HANDLEIDING.md: elke component uit de catalogus heeft een paragraaf met acht
// varianten, elke lokale link wijst naar een bestaand bestand en elke koppeling naar packages/ui klopt.
// Draait zonder browser: node --test tools/componenten/handleiding.test.mjs
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { test } from "node:test";
import assert from "node:assert/strict";
import { koppeling } from "./component-koppeling.mjs";
import { bestaandeSecties, controleerBron, doelPad, laadCatalogus, wortel } from "./genereer-handleiding.mjs";

const md = readFileSync(doelPad, "utf8");
const { componenten } = await laadCatalogus();

/** Paragrafen van het gegenereerde deel: tekst vanaf `<a id="…"></a>` tot de volgende. */
const paragrafen = new Map(
  md
    .split(/^<a id="/m)
    .slice(1)
    .map((deel) => [deel.slice(0, deel.indexOf('"')), deel]),
);

test("de catalogus bevat componenten en de bron is leesbaar", () => {
  assert.ok(bestaandeSecties().length >= 30, `te weinig bestaande componenten in genereer-catalogus.mjs: ${bestaandeSecties().length}`);
  assert.ok(componenten.length > bestaandeSecties().length, "geen kandidaat-componenten gevonden");
});

test("elke component-id uit de catalogus heeft een paragraaf", () => {
  const ids = componenten.map((c) => c.id);
  assert.equal(new Set(ids).size, ids.length, "dubbele component-id in de catalogusbronnen");
  // Ook de id's in de gegenereerde HTML, als die er is (de regisseur genereert hem).
  const html = resolve(wortel, "docs/componenten.html");
  if (existsSync(html)) for (const m of readFileSync(html, "utf8").matchAll(/<section class="component" id="([^"]+)"/g)) ids.push(m[1]);
  for (const id of new Set(ids)) {
    assert.ok(paragrafen.has(id), `geen paragraaf voor ${id}`);
    assert.match(md, new RegExp(`\\| \\[\`${id}\`\\]\\(#${id}\\) \\|`), `${id} staat niet in de overzichtstabel`);
  }
});

// Uitzondering (besluit operator DECAUI-HERSTEL-1), zoals in catalogus.test.mjs: Deklaag heeft bewust geen immersieve
// variant.
const ZONDER_IMMERSIEVE_VARIANT = new Set(["deklaag"]);

test("elke paragraaf noemt acht varianten met titel", () => {
  assert.ok(paragrafen.size > 0);
  for (const [id, tekst] of paragrafen) {
    if (ZONDER_IMMERSIEVE_VARIANT.has(id)) {
      assert.match(tekst, /\*\*Varianten \(0\)\.\*\*/, `${id} heeft bewust geen varianten`);
      continue;
    }
    assert.match(tekst, /\*\*Varianten \(8\)\.\*\*/, `${id} noemt niet acht varianten`);
    const rijen = tekst.split("\n").filter((r) => /^\| `?[a-z0-9-]+·\d+`? \| /.test(r));
    assert.equal(rijen.length, 8, `${id} heeft ${rijen.length} variantrijen`);
    for (const rij of rijen) {
      const titel = rij.split(" | ")[1];
      assert.ok(titel && titel !== "titel onbekend", `${id}: variant zonder titel: ${rij}`);
    }
  }
});

test("elke lokale link wijst naar een bestaand bestand", () => {
  // Tekst tussen backticks (bijvoorbeeld een zoekpatroon met haakjes) is geen link.
  const zonderCode = md.replace(/`[^`\n]*`/g, "``");
  const links = [...zonderCode.matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1]).filter((l) => !/^(https?:|mailto:|#)/.test(l));
  assert.ok(links.length > 0);
  const kapot = links.filter((l) => !existsSync(resolve(dirname(doelPad), l.split("#")[0])));
  assert.deepEqual([...new Set(kapot)], [], "kapotte links");
  // Ankers binnen het document.
  const ankers = new Set([...md.matchAll(/<a id="([^"]+)"><\/a>/g)].map((m) => m[1]));
  const binnen = [...md.matchAll(/\]\(#([^)]+)\)/g)].map((m) => m[1]).filter((a) => !ankers.has(a));
  assert.deepEqual(binnen, [], "ankers die niet bestaan");
});

test("elk pad en elke exportnaam in component-koppeling.mjs bestaat", () => {
  for (const [id, waarde] of Object.entries(koppeling)) {
    const bronnen = Array.isArray(waarde) ? waarde : waarde.bronnen;
    assert.ok(bronnen.length > 0, `${id} heeft geen bronnen`);
    for (const bron of bronnen) {
      const uit = controleerBron(bron);
      assert.ok(uit.bestaat, `${id}: ${bron.bestand} bestaat niet`);
      assert.ok(uit.viaIndex, `${id}: ${bron.bestand} wordt niet uitgevoerd via packages/ui/src/index.ts`);
      for (const e of uit.exports) assert.ok(e.gevonden, `${id}: export ${e.naam} niet gevonden in ${bron.bestand}`);
    }
  }
});

test("elke bestaande component heeft een koppeling en elke koppeling hoort bij een component", () => {
  const bestaand = bestaandeSecties().map((s) => s.id);
  assert.deepEqual(bestaand.filter((id) => !(id in koppeling)), [], "bestaande component zonder koppeling");
  assert.deepEqual(Object.keys(koppeling).filter((id) => !bestaand.includes(id)), [], "koppeling zonder bestaande component");
});

test("de handleiding bevat geen CJK- of fullwidth-tekens", () => {
  assert.doesNotMatch(md, /[\u3000-\u9fff\uff00-\uffef]/);
});

test("docs/COMPONENTEN.md noemt elke component die alleen in de catalogusmap immersief/nieuw staat", () => {
  const index = readFileSync(new URL("../../docs/COMPONENTEN.md", import.meta.url), "utf8");
  const bestaand = new Set(bestaandeSecties().map((s) => s.id));
  const ontbreekt = componenten.filter((c) => !bestaand.has(c.id) && !index.includes(`| \`${c.id}\` |`)).map((c) => c.id);
  assert.deepEqual(ontbreekt, [], "componenten zonder regel in de tabel van docs/COMPONENTEN.md §12c");
});
