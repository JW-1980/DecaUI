// Bewijst dat de gebruikscontrole een nieuw los bouwsel echt afkeurt, een bestaand bestand uit de basislijn
// doorlaat en de basislijn nooit laat groeien. Draait op een tijdelijke map:
// node --test tools/componenten/controleer-gebruik.test.mjs
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import assert from "node:assert/strict";
import { BLOKKERENDE_REGELS, bestaandComponent, bronbestanden, gekrompen, laadRegels, tel, vergelijk, zonderCommentaar } from "./controleer-gebruik.mjs";

function proefmap(bestanden) {
  const map = mkdtempSync(join(tmpdir(), "gebruik-"));
  for (const [pad, inhoud] of Object.entries(bestanden)) {
    mkdirSync(join(map, pad, ".."), { recursive: true });
    writeFileSync(join(map, pad), inhoud, "utf8");
  }
  return map;
}

const regels = BLOKKERENDE_REGELS.map((r) => ({ ...r, niveau: "blokkeert" })).concat([
  { id: "schakelaar", titel: "Schakelaar", patroon: 'role="switch"', component: null, mappen: ["apps/web/src"], niveau: "meldt" },
]);

test("een nieuw bestand met een losse tabel blokkeert, een bestand uit de basislijn niet", () => {
  const map = proefmap({
    "apps/web/src/Oud.tsx": "export const Oud = () => <table><tbody /></table>;",
    "apps/web/src/Nieuw.tsx": "export const Nieuw = () => <table className=\"x\"><tbody /></table>;",
    "apps/web/src/Goed.tsx": "import { Tabel } from '@boekhouder/ui'; export const Goed = () => <Tabel />;",
  });
  try {
    const telling = tel(regels, map);
    assert.deepEqual(telling.tabel, { "apps/web/src/Nieuw.tsx": 1, "apps/web/src/Oud.tsx": 1 });
    const { fouten } = vergelijk(regels, telling, { tabel: { "apps/web/src/Oud.tsx": 1 } });
    assert.equal(fouten.length, 1);
    assert.match(fouten[0], /Nieuw\.tsx/);
    assert.match(fouten[0], /Tabel of DataTabel/);
  } finally {
    rmSync(map, { recursive: true, force: true });
  }
});

test("een extra tabel in een bestand uit de basislijn blokkeert ook", () => {
  const map = proefmap({ "apps/web/src/Oud.tsx": "<table /> <table /> <table />" });
  try {
    const telling = tel(regels, map);
    assert.equal(telling.tabel["apps/web/src/Oud.tsx"], 3);
    assert.equal(vergelijk(regels, telling, { tabel: { "apps/web/src/Oud.tsx": 3 } }).fouten.length, 0);
    const { fouten } = vergelijk(regels, telling, { tabel: { "apps/web/src/Oud.tsx": 2 } });
    assert.equal(fouten.length, 1);
    assert.match(fouten[0], /1 keer extra/);
  } finally {
    rmSync(map, { recursive: true, force: true });
  }
});

test("een uitzondering telt alleen met een reden", () => {
  const map = proefmap({ "apps/web/src/Afdruk.tsx": "const html = `<table><tr><td>x</td></tr></table>`;" });
  try {
    const telling = tel(regels, map);
    const metReden = [{ regel: "tabel", pad: "apps/web/src/Afdruk.tsx", aantal: 1, reden: "HTML voor de afdruk; daar bestaat geen React-component." }];
    assert.equal(vergelijk(regels, telling, {}, metReden).fouten.length, 0);
    assert.equal(vergelijk(regels, telling, {}, [{ ...metReden[0], reden: " " }]).fouten.length, 1);
    assert.equal(vergelijk(regels, telling, {}, [{ ...metReden[0], regel: "keuzelijst" }]).fouten.length, 1);
  } finally {
    rmSync(map, { recursive: true, force: true });
  }
});

test("een element in commentaar telt niet mee, een adres in een tekenreeks blijft heel", () => {
  assert.doesNotMatch(zonderCommentaar("// vroeger een <table>\nconst a = 1; /* <select> */ {/* <textarea> */}"), /<table|<select|<textarea/);
  assert.match(zonderCommentaar('const u = "https://voorbeeld.example/pad"; <table />'), /https:\/\/voorbeeld\.example\/pad/);
  const map = proefmap({ "apps/web/src/C.tsx": "// <table>\n/* <select> */\nexport const C = () => null;" });
  try {
    const telling = tel(regels, map);
    assert.deepEqual(telling.tabel, {});
    assert.deepEqual(telling.keuzelijst, {});
  } finally {
    rmSync(map, { recursive: true, force: true });
  }
});

test("select, textarea en input worden elk herkend en blokkeren (uitbreiding 28-11-2026)", () => {
  const map = proefmap({
    "apps/web/src/A.tsx": "<select name=\"a\" />",
    "apps/web/src/B.tsx": "<textarea rows={3} />",
    "apps/web/src/C.tsx": "<input type=\"date\" />",
    "apps/web/src/E.tsx": "<input type=\"text\" />",
  });
  try {
    const telling = tel(regels, map);
    assert.deepEqual(Object.keys(telling.keuzelijst), ["apps/web/src/A.tsx"]);
    assert.deepEqual(Object.keys(telling.tekstvak), ["apps/web/src/B.tsx"]);
    assert.deepEqual(Object.keys(telling.invoer), ["apps/web/src/C.tsx", "apps/web/src/E.tsx"]);
    assert.equal(vergelijk(regels, telling, {}).fouten.length, 4);
  } finally {
    rmSync(map, { recursive: true, force: true });
  }
});

test("een kandidaat-component meldt en blokkeert niet", () => {
  const map = proefmap({ "apps/web/src/S.tsx": "<div role=\"switch\" aria-checked={aan} />" });
  try {
    const { fouten, meldingen } = vergelijk(regels, tel(regels, map), {});
    assert.equal(fouten.length, 0);
    assert.equal(meldingen.length, 1);
    assert.match(meldingen[0], /Schakelaar/);
  } finally {
    rmSync(map, { recursive: true, force: true });
  }
});

test("de basislijn krimpt en groeit nooit; een nieuwe regel komt er heel in", () => {
  const telling = { tabel: { "a.tsx": 1, "nieuw.tsx": 2 }, keuzelijst: { "k.tsx": 1 } };
  const oud = { tabel: { "a.tsx": 3, "weg.tsx": 1 } };
  const twee = regels.filter((r) => r.id === "tabel" || r.id === "keuzelijst");
  assert.deepEqual(gekrompen(twee, telling, oud), { tabel: { "a.tsx": 1 }, keuzelijst: { "k.tsx": 1 } });
  const { opgeruimd } = vergelijk(twee, telling, oud);
  assert.equal(opgeruimd.length, 1);
});

test("de mobiele app valt eronder: ruwe knop en oude klasse blokkeren", () => {
  const map = proefmap({
    "apps/mobiel/src/M.tsx": "<button className=\"knop vlak\" onClick={x}>Sluiten</button>",
    "apps/mobiel/src/N.tsx": "<Knop variant=\"tekst\">Sluiten</Knop>",
  });
  try {
    const telling = tel(regels, map);
    assert.deepEqual(Object.keys(telling.knop), ["apps/mobiel/src/M.tsx"]);
    assert.deepEqual(Object.keys(telling["mobiele-klasse"]), ["apps/mobiel/src/M.tsx"]);
    assert.equal(vergelijk(regels, telling, {}).fouten.length, 2);
  } finally {
    rmSync(map, { recursive: true, force: true });
  }
});

test("tests en node_modules tellen niet mee", () => {
  const map = proefmap({
    "apps/web/src/X.test.tsx": "<table />",
    "apps/web/src/node_modules/y/Y.tsx": "<table />",
    "apps/web/src/dist/Z.tsx": "<table />",
    "apps/web/src/test/Echt.tsx": "<table />",
  });
  try {
    assert.deepEqual(bronbestanden("apps/web/src", map), ["apps/web/src/test/Echt.tsx"]);
  } finally {
    rmSync(map, { recursive: true, force: true });
  }
});

test("de regels uit de inventaris laden en elk patroon is een geldige regex", () => {
  const alle = laadRegels();
  assert.ok(alle.length >= BLOKKERENDE_REGELS.length + 10, `te weinig regels: ${alle.length}`);
  for (const regel of alle) assert.doesNotThrow(() => new RegExp(regel.patroon), regel.id);
  assert.equal(new Set(alle.map((r) => r.id)).size, alle.length, "dubbele regel-id");
  assert.equal(alle.find((r) => r.id === "kop").niveau, "telt");
  assert.equal(alle.find((r) => r.id === "binnenvak").niveau, "telt", "de vlag ruis uit de inventaris hoort tot 'telt' te leiden");
  assert.equal(alle.find((r) => r.id === "datumveld").niveau, "meldt");
  assert.equal(alle.find((r) => r.id === "tabel").niveau, "blokkeert");
});

test("een kandidaat die nu in packages/ui bestaat, noemt het bestaande component in de melding", () => {
  const met = [{ id: "gegevenslijst", titel: "Gegevenslijst (sleutel-waarde) (bestaand, adoptie)", patroon: "<dl\\b", component: "Gegevenslijst", mappen: ["apps/web/src"], niveau: "meldt" }];
  const map = proefmap({ "apps/web/src/D.tsx": "export const D = () => <dl><dt>a</dt><dd>b</dd></dl>;" });
  try {
    const { fouten, meldingen } = vergelijk(met, tel(met, map), {});
    assert.equal(fouten.length, 0);
    assert.equal(meldingen.length, 1);
    assert.match(meldingen[0], /bestaande component Gegevenslijst uit @boekhouder\/ui/);
    assert.doesNotMatch(meldingen[0], /kandidaat-component/);
  } finally {
    rmSync(map, { recursive: true, force: true });
  }
});

test("bestaandComponent leest de inventaris: tien nieuwe componenten en Datumveld uit Invoer.tsx", () => {
  const alle = laadRegels();
  const naam = (id) => alle.find((r) => r.id === id)?.component;
  for (const [id, comp] of [
    ["gegevenslijst", "Gegevenslijst"],
    ["knoppengroep", "Knoppengroep"],
    ["veldgroep", "Veldgroep"],
    ["laadindicator", "Laadindicator"],
    ["tijdveld", "Tijdveld"],
    ["afbeelding", "Afbeelding"],
    ["maskerveld", "Maskerveld"],
    ["periodekiezer", "Periodekiezer"],
    ["datumbereik", "Datumbereik"],
    ["adresveld", "Adresveld"],
    ["datumveld", "Datumveld"],
  ]) assert.equal(naam(id), comp, id);
  assert.equal(bestaandComponent({ bestaatEenmalig: "apps/web/src/X.tsx", titel: "X" }), null);
  assert.equal(bestaandComponent({ bestaatEenmalig: null, titel: "X" }), null);
});
