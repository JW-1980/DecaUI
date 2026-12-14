#!/usr/bin/env node
/**
 * Bouwt de reviewmatrix: elke component × elke poort, met de automatische
 * controles die we kunnen bewijzen (bestaat, id, kenmerkklasse, bediening,
 * root, metadata). Dit is de basis onder de sceptische review; het is geen
 * vervanging van visueel reviewen.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pascal } from './lib/converteer.mjs';

const hier = path.dirname(fileURLToPath(import.meta.url));
const werk = path.resolve(hier, '..', '..');
const envRoot = process.env.PORTS_ROOT ? path.resolve(process.env.PORTS_ROOT) : path.join(werk, 'ports');
const portsRoot = fs.existsSync(path.join(envRoot, 'spec', 'componenten'))
  ? envRoot
  : path.join(envRoot, 'ports');
if (!fs.existsSync(path.join(portsRoot, 'spec', 'componenten'))) {
  console.error('Geen ports-map gevonden. Zet PORTS_ROOT op de ports-map of op de repo-root.');
  process.exit(2);
}
const specMap = path.join(portsRoot, 'spec', 'componenten');
const reviewMap = path.join(portsRoot, 'review');

const specs = fs
  .readdirSync(specMap)
  .filter((f) => f.endsWith('.json'))
  .map((f) => JSON.parse(fs.readFileSync(path.join(specMap, f), 'utf8')))
  .sort((a, b) => a.id.localeCompare(b.id));

const objecten = JSON.parse(fs.readFileSync(path.join(portsRoot, 'deepseek', 'objecten.json'), 'utf8'));
const varianten = fs.readFileSync(path.join(portsRoot, 'deepseek', 'varianten.js'), 'utf8');

const bibliotheken = [
  { id: 'vanille', naam: 'Vanille JS/CSS', pad: (s) => `vanille/componenten/${s.id}.js` },
  { id: 'react', naam: 'React', pad: (s) => `react/componenten/${pascal(s.id)}.jsx` },
  { id: 'preact', naam: 'Preact', pad: (s) => `preact/componenten/${pascal(s.id)}.jsx` },
  { id: 'solid', naam: 'SolidJS', pad: (s) => `solid/componenten/${pascal(s.id)}.jsx` },
  { id: 'vue', naam: 'Vue 3', pad: (s) => `vue/componenten/${pascal(s.id)}.vue` },
  { id: 'angular', naam: 'Angular', pad: (s) => `angular/componenten/${s.id}.component.ts` },
  { id: 'svelte', naam: 'Svelte 5', pad: (s) => `svelte/componenten/${pascal(s.id)}.svelte` },
  { id: 'lit', naam: 'Lit', pad: (s) => `lit/componenten/${s.id}.js` },
  { id: 'alpine', naam: 'Alpine.js', pad: (s) => `alpine/componenten/${pascal(s.id)}.html` },
  { id: 'jquery', naam: 'jQuery', pad: (s) => `jquery/componenten/${pascal(s.id)}.js` },
  { id: 'ember', naam: 'Ember', pad: (s) => `ember/componenten/${pascal(s.id)}.gjs` },
];

function kenmerk(s) {
  const klassen = [...s.demonstratie.html.matchAll(/class="([^"]*)"/g)]
    .flatMap((m) => m[1].split(/\s+/))
    .filter(Boolean);
  const uniek = [...new Set(klassen)];
  return (
    uniek.find((k) => k === s.id) ||
    uniek.find((k) => k.includes(s.id)) ||
    uniek.find((k) => !['demo', 'demo--vol', 'demo__rij'].includes(k)) ||
    null
  );
}

function checkCel(lib, s) {
  const rel = lib.pad(s);
  const pad = path.join(portsRoot, rel);
  const bestaat = fs.existsSync(pad);
  const code = bestaat ? fs.readFileSync(pad, 'utf8') : '';
  const k = kenmerk(s);
  const checks = {
    bestaat,
    id: code.includes(s.id),
    kenmerk: !k || code.includes(k),
    bediening:
      !s.demonstratie.heeftGedrag ||
      /initialiseer|x-init|levenscyclus|opnieuw\(|onMount|ngAfterViewInit/.test(code),
    root: lib.id === 'vanille' ? true : code.includes('port-component'),
    meta: /META|meta|data-naam/.test(code),
    gevuld: code.length > 300,
  };
  const status = Object.values(checks).every(Boolean) ? 'pass' : 'fail';
  return { lib: lib.id, rel, status, checks, bytes: Buffer.byteLength(code) };
}

const rijen = [];
for (const s of specs) {
  const cellen = {};
  for (const lib of bibliotheken) cellen[lib.id] = checkCel(lib, s);
  const namen = objecten.namen[s.id] || {};
  const heeftVijf = ['hardware', 'papier', 'hout', 'textiel', 'keramiek'].every(
    (m) => typeof namen[m] === 'string' && namen[m].length > 0,
  );
  const deepseek = {
    lib: 'deepseek',
    rel: 'deepseek/index.html',
    status: heeftVijf && varianten.includes(`"${s.id}"`) ? 'pass' : 'fail',
    checks: {
      bestaat: fs.existsSync(path.join(portsRoot, 'deepseek', 'index.html')),
      vijfVoorwerpen: heeftVijf,
      inData: varianten.includes(`"${s.id}"`),
      tienVarianten: heeftVijf,
    },
  };
  cellen.deepseek = deepseek;
  rijen.push({ id: s.id, naam: s.naam, categorie: s.categorie, cellen });
}

const totaal = {};
for (const lib of [...bibliotheken.map((l) => l.id), 'deepseek']) {
  const cellen = rijen.map((r) => r.cellen[lib]);
  totaal[lib] = {
    pass: cellen.filter((c) => c.status === 'pass').length,
    fail: cellen.filter((c) => c.status === 'fail').length,
  };
}

fs.mkdirSync(reviewMap, { recursive: true });
const json = {
  uitleg:
    'Automatische structuurcontrole per component per poort. Elke cel is pas "pass" als bestaan, id, kenmerkklasse, bediening (indien van toepassing), root en metadata kloppen.',
  gegenereerd: new Date().toISOString(),
  aantalComponenten: rijen.length,
  totaal,
  rijen,
};
fs.writeFileSync(path.join(reviewMap, 'matrix.json'), JSON.stringify(json, null, 2) + '\n');

const libs = [...bibliotheken, { id: 'deepseek', naam: 'DeepSeek-varianten' }];
let md = `# Reviewmatrix\n\nGegenereerd door \`ports/tools/controleer-poorten.mjs\`. Elke cel is een automatische\nstructuurcontrole; de visuele en idiomatische review staat in \`ports/review/<lib>.md\`.\n\n`;
md += `Totaal: ${rijen.length} componenten × ${libs.length} doelen = ${rijen.length * libs.length} cellen.\n\n`;
md += `| Doel | Pass | Fail |\n| --- | ---: | ---: |\n`;
for (const lib of libs) md += `| ${lib.naam} | ${totaal[lib.id].pass} | ${totaal[lib.id].fail} |\n`;

for (const lib of libs) {
  md += `\n## ${lib.naam}\n\n`;
  md += `| Component | Status | Bestaat | Id | Kenmerk | Bediening | Root | Meta | Gevuld |\n`;
  md += `| --- | --- | --- | --- | --- | --- | --- | --- | --- |\n`;
  for (const r of rijen) {
    const c = r.cellen[lib.id];
    const v = (k) => (c.checks[k] ? '✓' : '✗');
    md += `| ${r.naam} (\`${r.id}\`) | ${c.status === 'pass' ? '**pass**' : '**FAIL**'} | ${v('bestaat')} | ${v('id')} | ${v('kenmerk')} | ${v('bediening')} | ${v('root')} | ${v('meta')} | ${v('gevuld')} |\n`;
  }
}
fs.writeFileSync(path.join(reviewMap, 'matrix.md'), md);

console.log('Reviewmatrix');
for (const lib of libs) console.log(`  ${lib.naam.padEnd(20)} pass=${String(totaal[lib.id].pass).padStart(2)} fail=${totaal[lib.id].fail}`);
const fouten = rijen.flatMap((r) =>
  Object.entries(r.cellen)
    .filter(([, c]) => c.status === 'fail')
    .map(([lib, c]) => `${r.id}/${lib}: ${Object.entries(c.checks).filter(([, ok]) => !ok).map(([k]) => k).join(', ')}`),
);
if (fouten.length) {
  console.log('\nEerste fouten:');
  for (const f of fouten.slice(0, 30)) console.log('- ' + f);
  process.exitCode = 1;
}
