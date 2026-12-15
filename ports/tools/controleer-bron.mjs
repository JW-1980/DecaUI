#!/usr/bin/env node
/**
 * Controleert dat de originele showcase nog exact is zoals bij het bouwen van
 * de spec. Vergelijkt SHA-256 per bestand met spec/bron-hashes.json.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const hier = path.dirname(fileURLToPath(import.meta.url));
const werk = path.resolve(hier, '..', '..');
const showcase = path.join(werk, 'showcase');
const manifestPad = path.join(werk, 'ports', 'spec', 'bron-hashes.json');

if (!fs.existsSync(manifestPad)) {
  console.error('Geen spec/bron-hashes.json; bouw eerst de spec.');
  process.exit(1);
}
const manifest = JSON.parse(fs.readFileSync(manifestPad, 'utf8'));

function loop(dir, basis = dir, out = []) {
  for (const naam of fs.readdirSync(dir)) {
    const pad = path.join(dir, naam);
    if (fs.statSync(pad).isDirectory()) loop(pad, basis, out);
    else out.push(path.relative(basis, pad).split(path.sep).join('/'));
  }
  return out;
}

const nu = {};
for (const rel of loop(showcase)) {
  if (rel.split('/').includes('.git')) continue;
  nu[rel] = crypto.createHash('sha256').update(fs.readFileSync(path.join(showcase, rel))).digest('hex');
}

const gewijzigd = [];
const nieuw = [];
const weg = [];
for (const [rel, hash] of Object.entries(manifest.bestanden)) {
  if (!(rel in nu)) weg.push(rel);
  else if (nu[rel] !== hash) gewijzigd.push(rel);
}
for (const rel of Object.keys(nu)) if (!(rel in manifest.bestanden)) nieuw.push(rel);

console.log(`Bronbestanden: ${Object.keys(manifest.bestanden).length} vastgelegd, ${Object.keys(nu).length} nu.`);
if (!gewijzigd.length && !nieuw.length && !weg.length) {
  console.log('De showcase is ongewijzigd.');
} else {
  if (gewijzigd.length) console.log('GEWIJZIGD:\n  ' + gewijzigd.join('\n  '));
  if (nieuw.length) console.log('NIEUW:\n  ' + nieuw.join('\n  '));
  if (weg.length) console.log('VERDWENEN:\n  ' + weg.join('\n  '));
  process.exitCode = 1;
}
