import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { controleer, iban97 } from "./controleer-testgegevens.mjs";

function map(bestanden, toegestaan) {
  const d = mkdtempSync(join(tmpdir(), "testgegevens-"));
  for (const [naam, inhoud] of Object.entries(bestanden)) {
    mkdirSync(join(d, naam, ".."), { recursive: true });
    writeFileSync(join(d, naam), inhoud);
  }
  if (toegestaan) {
    mkdirSync(join(d, "tools"), { recursive: true });
    writeFileSync(join(d, "tools", "testgegevens-toegestaan.json"), JSON.stringify(toegestaan));
  }
  return d;
}
const run = (b, t) => { const d = map(b, t); try { return controleer(d); } finally { rmSync(d, { recursive: true, force: true }); } };

test("mod-97", () => {
  assert.equal(iban97("NL91ABNA0417164300"), true);
  assert.equal(iban97("NL92ABNA0417164300"), false);
});
test("e-mail: .example toegestaan, andere TLD faalt", () => {
  assert.deepEqual(run({ "a.md": "info@bedrijf.example" }), []);
  const f = run({ "a.md": "x\ninfo@bedrijf.nl" });
  assert.equal(f.length, 1);
  assert.match(f[0], /^a\.md:2:/);
});
test("IBAN: geldig niet in allowlist faalt, in allowlist ok, ongeldig genegeerd", () => {
  assert.equal(run({ "a.md": "NL91ABNA0417164300" }).length, 1);
  assert.deepEqual(run({ "a.md": "NL91ABNA0417164300" }, { iban: [{ waarde: "NL91ABNA0417164300", reden: "t" }] }), []);
  assert.deepEqual(run({ "a.md": "NL92ABNA0417164300 en DEADBEEF1234567890123" }), []);
});
test("BTW-id, KvK, BSN, telefoon worden gevonden", () => {
  assert.equal(run({ "a.md": "NL853456789B01" }).length, 1);
  assert.equal(run({ "a.md": "KvK-nummer: 87654321" }).length, 1);
  assert.equal(run({ "a.md": "BSN: 123456782" }).length, 1);
  assert.equal(run({ "a.md": "bel 06-12345678 of +31 6 12345678" }).length, 2);
});
test("allowlist-item zonder reden is een fout", () => {
  assert.throws(() => run({ "a.md": "x" }, { kvk: [{ waarde: "1" }] }));
});
test("geen valse positieven: datum, kleurhex, versie, hash, genegeerde bestanden", () => {
  assert.deepEqual(run({
    "a.md": "06-11-2026 #ff0638 0.0638541728 v1.2.3 0.0638541728 sha256 3f2a9c1b7d",
    "THIRD-PARTY-NOTICES.md": "mail@echt.nl",
    "logo.svg": "mail@echt.nl",
  }), []);
});
