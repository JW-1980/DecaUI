#!/usr/bin/env node
/**
 * Vergelijkt per component de klassen in elk poortbestand met de canonieke
 * spec. Vangt het soort fouten dat een compiler niet ziet: een vergeten klasse,
 * een verkeerde variant of een half overgenomen blok.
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

const specs = fs
  .readdirSync(specMap)
  .filter((f) => f.endsWith('.json'))
  .map((f) => JSON.parse(fs.readFileSync(path.join(specMap, f), 'utf8')))
  .sort((a, b) => a.id.localeCompare(b.id));

const paden = {
  vanille: (s) => `vanille/componenten/${s.id}.js`,
  react: (s) => `react/componenten/${pascal(s.id)}.jsx`,
  preact: (s) => `preact/componenten/${pascal(s.id)}.jsx`,
  solid: (s) => `solid/componenten/${pascal(s.id)}.jsx`,
  vue: (s) => `vue/componenten/${pascal(s.id)}.vue`,
  angular: (s) => `angular/componenten/${s.id}.component.ts`,
  svelte: (s) => `svelte/componenten/${pascal(s.id)}.svelte`,
  lit: (s) => `lit/componenten/${s.id}.js`,
  alpine: (s) => `alpine/componenten/${pascal(s.id)}.html`,
  jquery: (s) => `jquery/componenten/${pascal(s.id)}.js`,
  ember: (s) => `ember/componenten/${pascal(s.id)}.gjs`,
};

function klassen(html) {
  return [...html.matchAll(/class(?:Name)?=\\?"([^"\\]*)\\?"/g)]
    .flatMap((m) => m[1].split(/\s+/))
    .map((k) => k.trim())
    .filter(Boolean);
}

const UITZONDERINGEN = new Set(['port-component']);

let totaalFouten = 0;
const perLib = {};
for (const [lib, pad] of Object.entries(paden)) {
  perLib[lib] = 0;
  for (const s of specs) {
    const bestand = path.join(portsRoot, pad(s));
    if (!fs.existsSync(bestand)) {
      console.log(`MIST ${lib}/${s.id}`);
      perLib[lib]++;
      totaalFouten++;
      continue;
    }
    const code = fs.readFileSync(bestand, 'utf8');
    const verwacht = new Set(klassen(s.demonstratie.html));
    const gevonden = new Set(klassen(code));
    const ontbreekt = [...verwacht].filter((k) => !gevonden.has(k) && !UITZONDERINGEN.has(k));
    if (ontbreekt.length) {
      console.log(`${lib}/${s.id}: klassen ontbreken: ${ontbreekt.join(', ')}`);
      perLib[lib]++;
      totaalFouten++;
    }
  }
}

console.log('\nKlassenpariteit');
for (const [lib, n] of Object.entries(perLib)) console.log(`  ${lib.padEnd(8)} ${n === 0 ? 'ok' : n + ' afwijkingen'}`);
if (totaalFouten) {
  console.log(`\n${totaalFouten} afwijkingen gevonden.`);
  process.exitCode = 1;
} else {
  console.log(`\nAlle ${specs.length} componenten hebben in alle ${Object.keys(paden).length} poorten dezelfde klassen.`);
}
