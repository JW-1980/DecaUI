// Test van de themalaag van de componentcatalogus (THEMA-IMMERSIEF-1, docs/THEMA-IMMERSIEF-FO.md §3.3).
// Draait zonder browser: node --test tools/componenten/thema-voorbeeld.test.mjs
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {
  CATALOGUS_ALIASSEN,
  beslis,
  immersieRegels,
  leesKleur,
  leesThemaNamen,
  leesThemas,
  lichtOntwerpCss,
  lichteKleurVan,
  ontleedCss,
  telFoResten,
  themaCss,
  themakiezer,
  vertaalKleuren,
  vindKleuren,
} from "./thema-voorbeeld.mjs";

const tokensCss = readFileSync(new URL("../../packages/ui/src/tokens.css", import.meta.url), "utf8");
const weergaveTs = readFileSync(new URL("../../packages/weergave/src/index.ts", import.meta.url), "utf8");
const lichtVan = lichteKleurVan(tokensCss);

test("de CSS-ontleder houdt posities, nesting, commentaar en tekenreeksen bij", () => {
  const css = `/* a { b: c } */ .x { color: #fff; content: "}{;"; } @media (min-width: 1px) { .y { background: url("a;b") #000 } } :root.z { .w { fill: red } }`;
  const boom = ontleedCss(css);
  assert.deepEqual(boom.kinderen.map((k) => k.prelude), [".x", "@media (min-width: 1px)", ":root.z"]);
  const x = boom.kinderen[0].kinderen;
  assert.deepEqual(x.map((d) => [d.eigenschap, d.waarde]), [["color", "#fff"], ["content", '"}{;"']]);
  assert.equal(css.slice(x[0].waardeStart, x[0].waardeEind), "#fff");
  assert.equal(boom.kinderen[1].kinderen[0].kinderen[0].waarde, 'url("a;b") #000');
  assert.equal(boom.kinderen[2].kinderen[0].prelude, ".w");
});

test("kleuren worden gelezen in elke gebruikte notatie, en een ongeldige notatie geeft null", () => {
  assert.deepEqual(leesKleur("#FFF"), [255, 255, 255, 1]);
  assert.deepEqual(leesKleur("#0f2a5c26"), [15, 42, 92, 0x26 / 255]);
  assert.deepEqual(leesKleur("rgba(49, 107, 243, .14)"), [49, 107, 243, 0.14]);
  assert.deepEqual(leesKleur("rgb(0 40 142 / 50%)"), [0, 40, 142, 0.5]);
  assert.deepEqual(leesKleur("white"), [255, 255, 255, 1]);
  assert.equal(leesKleur("#12345"), null);
  assert.equal(leesKleur("hsl(0 0% 0%)"), null);
});

test("vindKleuren slaat url() en tekenreeksen over en geeft de functies eromheen", () => {
  const k = vindKleuren(`linear-gradient(#fff, var(--a, #000)), url("data:image/svg+xml,%23316bf3") "#eee" white`);
  assert.deepEqual(k.map((x) => [x.tekst, x.functies]), [["#fff", ["linear-gradient"]], ["#000", ["linear-gradient", "var"]], ["white", []]]);
  assert.equal(vindKleuren("white-space").length, 0, "een naam die met white begint is geen kleur");
});

test("leesThemas vindt het standaardthema en elk vast thema uit tokens.css", () => {
  const { licht, themas } = leesThemas(tokensCss);
  const ids = themas.map((t) => t.id);
  for (const id of ["dark", "high-contrast", "colorblind", "navy", "vivid", "gradient", "nocturne", "orange", "zachtglas", "loop"]) assert.ok(ids.includes(id), `thema ${id} ontbreekt`);
  assert.ok(!ids.includes("custom"), "het eigen thema is geen vast thema");
  assert.ok(licht.some(([n, w]) => n === "--color-surface" && w === "#f6f2ec"));
  for (const [, token] of CATALOGUS_ALIASSEN) assert.ok(licht.some(([n]) => n === token), `licht mist ${token}`);
  for (const t of themas) assert.ok(t.kleuren.some(([n]) => n === "--color-surface"), `${t.id} heeft geen --color-surface`);
});

test("themaCss neemt de tokens en regels letterlijk over uit tokens.css", () => {
  const css = themaCss(tokensCss);
  assert.match(css, /:root \{\n {2}--color-surface: #f6f2ec;/);
  assert.match(css, /:root\[data-theme="dark"\] \{\n {2}color-scheme: dark;\n {2}--color-surface: #0a0d1c;/);
  assert.match(css, /--surface: var\(--color-surface\);/);
  assert.match(css, /--immersie-glas: var\(--immersie-thema-glas, color-mix/);
  assert.match(css, /:root:is\(\[data-glas="uit"\], \[data-theme="high-contrast"\]\) \[data-immersief\]/);
  assert.match(css, /html\.animaties-uit \*/, "de basisregel van Alle animaties uit ontbreekt");
  // KEUZE-1-A6/B2: één schakelaar; Alle animaties uit zet ook de immersieve laag stil (geen categorie Premium meer).
  assert.match(css, /:root\.animaties-uit :is\(\[data-immersief\], \[data-immersief\] \*\)/, "de regel van Alle animaties uit voor de immersieve laag ontbreekt");
  assert.doesNotMatch(css, /data-anim-premium/, "de vervallen categorie Premium staat nog in de themalaag");
  assert.match(css, /\[data-kaart\]:where\(:not\(\[data-immersief\], \[data-immersief\] \*\)\)/, "de wijkregels van de thema-effecten ontbreken");
  // Verandert tokens.css, dan verandert de catalogus mee (geen overgetypte waarde).
  const anders = themaCss(tokensCss.replace("--color-surface: #0a0d1c;", "--color-surface: #123456;"));
  assert.match(anders, /--color-surface: #123456;/);
  assert.doesNotMatch(immersieRegels(".a { color: red } .b { --x: 1 }"), /color: red/);
});

test("de immersietokens zijn in licht precies de ontwerpkleuren (FO §3.2)", () => {
  assert.deepEqual(lichtVan("--immersie-accent-1"), [43, 59, 196, 1]);
  assert.deepEqual(lichtVan("--immersie-accent-2"), [74, 92, 240, 1]);
  assert.deepEqual(lichtVan("--immersie-accent-3"), [122, 79, 208, 1]);
  assert.deepEqual(lichtVan("--immersie-op-accent"), [255, 255, 255, 1]);
  assert.deepEqual(lichtVan("--immersie-gloed"), [74, 92, 240, 0.16]);
  assert.deepEqual(lichtVan("--immersie-schaduw"), [13, 16, 48, 0.14]);
  assert.deepEqual(lichtVan("--immersie-glas"), [255, 254, 251, 0.72]);
});

const vertaal = (css) => vertaalKleuren(css, tokensCss);

test("de vertaler volgt de rollen van FO §3.3", () => {
  const r = vertaal(`.a { color: #fff; background: #fff; border: solid #fff; stroke: #316bf3; box-shadow: 0 0 0 2px #fff, 0 4px 8px rgba(12,25,56,.14); }
.b { background: rgba(255,255,255,.75); backdrop-filter: blur(8px); }
.c { background: rgba(255,255,255,.75); }
.d { background: linear-gradient(#f3f6ff, #fff); border-color: #9db8f2; }
.e { background: radial-gradient(circle, rgba(49,107,243,.16), transparent), rgba(255,255,255,.35); color: #0b1c30; }`);
  const css = r.css;
  assert.match(css, /\.a \{ color: var\(--immersie-op-accent\); background: var\(--im-licht-ffffff, var\(--color-surface-container-lowest\)\); border: solid var\(--immersie-op-accent\); stroke: var\(--im-licht-316bf3, var\(--immersie-accent-2\)\); box-shadow: 0 0 0 2px var\(--im-licht-ffffff, var\(--color-surface-container-lowest\)\), 0 4px 8px var\(--im-licht-0c193824, var\(--immersie-schaduw\)\); \}/);
  assert.match(css, /\.b \{ background: var\(--im-licht-glas-ffffffbf, var\(--immersie-glas\)\);/, "glas met backdrop-filter");
  assert.match(css, /\.c \{ background: var\(--im-licht-ffffffbf, color-mix\(in srgb, var\(--color-surface-container-lowest\) 74\.902%, transparent\)\); \}/, "doorschijnend wit zonder glas");
  assert.match(css, /\.d \{ background: linear-gradient\(var\(--im-licht-f3f6ff, var\(--color-surface-container-low\)\), var\(--im-licht-ffffff, var\(--color-surface-container-lowest\)\)\); border-color: var\(--im-licht-9db8f2, var\(--immersie-rand\)\); \}/);
  assert.match(css, /var\(--im-licht-316bf329, var\(--immersie-gloed\)\)/);
  assert.match(css, /var\(--immersie-glans\)/);
  assert.match(css, /color: var\(--im-licht-0b1c30, var\(--color-on-surface\)\)/);
  assert.equal(r.rest.length, 0);
  assert.ok(r.ontwerp.get("--im-licht-glas-ffffffbf").glas);
});

test("de vertaler laat maskers, url(), var()-terugval, @property en onbekende rollen staan", () => {
  const css = `.m { -webkit-mask: linear-gradient(#000, transparent); mask-image: linear-gradient(#000 60%, transparent); }
.u { background: url("data:image/svg+xml,%3Csvg fill='%23316bf3'/%3E"); color: var(--x, #fff); }
@property --hoek { syntax: "<color>"; inherits: false; initial-value: #316bf3; }
.v { --eigen: #fff; color: #4c1d95; }`;
  const r = vertaal(css);
  assert.equal(r.css, css, "deze kleuren mogen niet veranderen");
  assert.deepEqual(r.rest.map((x) => x.kleur), ["#fff", "#4c1d95"]);
});

test("beslis geeft voor een rest een reden en verzint geen token", () => {
  const lijst = [["--color-surface", [248, 249, 255, 1]]];
  assert.equal(beslis({ kleur: [76, 29, 149, 1], rol: "tekst", functies: [], metGlas: false }, lijst).regel, "R11");
  assert.equal(beslis({ kleur: [255, 255, 255, 1], rol: "vrij", functies: [], metGlas: false }, lijst).regel, "R11");
  assert.equal(beslis({ kleur: [255, 255, 255, 0], rol: "vlak", functies: [], metGlas: false }, lijst).regel, "R0");
  assert.equal(beslis({ kleur: [31, 41, 55, 1], rol: "tekst", functies: [], metGlas: false }, lijst).token, "--color-on-surface");
  assert.equal(beslis({ kleur: [85, 88, 102, 1], rol: "tekst", functies: [], metGlas: false }, lijst).token, "--color-on-surface-variant");
  assert.equal(beslis({ kleur: [31, 41, 55, 1], rol: "vlak", functies: [], metGlas: false }, lijst).regel, "R11", "een donker vlak is geen tekst");
});

// Licht onveranderd, bewezen per vertaling: de nieuwe uitdrukking rekent in het lichte thema (met de ruwe
// ontwerpvariabelen) uit tot precies de oude kleur. Over de echte CSS van alle immersieve varianten.
async function alleVariantCss() {
  const map = new URL("./immersief/", import.meta.url);
  const delen = [(await import(new URL("runtime.mjs", map))).basisCss];
  const bestanden = ["deel-a.mjs", "deel-b.mjs", "deel-c.mjs", "nieuw.mjs"];
  for (const sub of ["extra", "nieuw"]) for (const f of readdirSync(new URL(`${sub}/`, map)).filter((x) => x.endsWith(".mjs"))) bestanden.push(`${sub}/${f}`);
  const overgeslagen = [];
  for (const f of bestanden) {
    try {
      delen.push((await import(new URL(f, map))).css ?? "");
    } catch (fout) {
      overgeslagen.push(`${f}: ${fout.message}`);
    }
  }
  return { css: delen.join("\n"), overgeslagen, aantal: bestanden.length };
}

test("elke vertaling is in het lichte thema exact de ontwerpkleur", async () => {
  const { css, overgeslagen, aantal } = await alleVariantCss();
  assert.ok(overgeslagen.length < aantal / 10, `te veel modules laden niet: ${overgeslagen.join("; ")}`);
  const r = vertaal(css);
  assert.ok(r.vertaald.length > 500, `te weinig vertalingen: ${r.vertaald.length}`);
  const reken = (expr) => {
    let m = /^var\((--im-licht-[\w-]+), (.*)\)$/.exec(expr);
    if (m) return leesKleur(r.ontwerp.get(m[1]).kleur);
    m = /^var\((--[\w-]+)\)$/.exec(expr);
    if (m) return lichtVan(m[1]);
    m = /^color-mix\(in srgb, var\((--[\w-]+)\) ([\d.]+)%, transparent\)$/.exec(expr);
    if (m) {
      const k = lichtVan(m[1]);
      return [k[0], k[1], k[2], (k[3] * parseFloat(m[2])) / 100];
    }
    return null;
  };
  const fout = [];
  for (const v of r.vertaald) {
    const oud = leesKleur(v.kleur);
    const nieuw = reken(v.nieuw);
    const gelijk = nieuw && [0, 1, 2].every((i) => Math.abs(oud[i] - nieuw[i]) < 0.5) && Math.abs(Math.round(oud[3] * 255) - nieuw[3] * 255) < 0.51;
    if (!gelijk) fout.push(`${v.kleur} -> ${v.nieuw}`);
  }
  assert.deepEqual(fout.slice(0, 10), [], `${fout.length} vertaling(en) veranderen het lichte thema`);
  assert.ok(telFoResten(r.css) < telFoResten(css) / 20, "de vertaler laat te veel FO-kleuren staan");
});

test("de ontwerpvariabelen gelden alleen in licht, en die van glas alleen met glas aan", () => {
  const css = lichtOntwerpCss(
    new Map([
      ["--im-licht-f3f6ff", { kleur: "#f3f6ff", glas: false }],
      ["--im-licht-glas-ffffffbf", { kleur: "rgba(255, 255, 255, 0.75)", glas: true }],
    ]),
  );
  assert.match(css, /:root:not\(\[data-theme\]\) \{\n {2}--im-licht-f3f6ff: #f3f6ff;\n\}/);
  assert.match(css, /:root:not\(\[data-theme\]\):not\(\[data-glas="uit"\]\) \{\n {2}--im-licht-glas-ffffffbf: rgba\(255, 255, 255, 0\.75\);\n\}/);
  assert.match(css, /@media \(prefers-reduced-transparency: reduce\), \(forced-colors: active\), print \{\n {2}:root \{\n {4}--im-licht-glas-ffffffbf: initial;/);
  assert.match(css, /@supports not/);
  assert.doesNotMatch(css.split(":root:not([data-theme]):not")[0], /glas-ffffffbf/, "glas hoort niet in het gewone lichte blok");
});

test("de themakiezer gebruikt de echte thema's, opent licht en bewaart niets", () => {
  const namen = leesThemaNamen(weergaveTs);
  assert.deepEqual(namen.map((t) => t.id), ["light", "dark", "high-contrast", "colorblind", "navy", "vivid", "gradient", "nocturne", "orange", "zachtglas", "loop"]);
  assert.equal(namen.find((t) => t.id === "navy").naam, "Marine en amber");
  const { html, css, js } = themakiezer(namen, leesThemas(tokensCss).themas.map((t) => t.id));
  assert.equal((html.match(/<option /g) ?? []).length, 11);
  assert.match(html, /<option value="light" selected>Licht<\/option>/);
  assert.match(html, /<details class="themakiezer" id="voorbeeldthema" hidden>/, "zonder script verborgen en ingeklapt");
  assert.match(html, /<label for="voorbeeldthema-thema">/);
  assert.match(html, /id="voorbeeldthema-glas"> Glas uit/);
  assert.match(html, /id="voorbeeldthema-animaties"> Alle animaties uit/);
  assert.match(css, /min-height: 44px/);
  assert.doesNotMatch(js, /localStorage|sessionStorage|indexedDB|cookie/);
  assert.match(js, /setAttribute\("data-glas", "uit"\)/);
  assert.match(js, /classList\.toggle\("animaties-uit"/);
  assert.doesNotThrow(() => new vm.Script(js));
  // Een thema zonder blok in tokens.css wordt niet aangeboden.
  assert.equal((themakiezer(namen, ["dark"]).html.match(/<option /g) ?? []).length, 2);
});

test("een donkere sluier achter een paneel wordt de deklaag van het thema met dezelfde dekking", async () => {
  const { beslis } = await import("./thema-voorbeeld.mjs");
  const sluier = beslis({ kleur: [15, 42, 92, 0.42], rol: "vlak", functies: [], metGlas: false }, []);
  assert.equal(sluier.token, "--color-overlay");
  assert.equal(sluier.mix, 0.42);
  const schaduw = beslis({ kleur: [15, 42, 92, 0.12], rol: "schaduw", functies: [], metGlas: false }, []);
  assert.equal(schaduw.token, "--immersie-schaduw");
  const lichteSluier = beslis({ kleur: [15, 42, 92, 0.1], rol: "vlak", functies: [], metGlas: false }, []);
  assert.equal(lichteSluier.token, "--immersie-schaduw", "een lichte tint blijft schaduw");
});
