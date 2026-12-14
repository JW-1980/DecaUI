#!/usr/bin/env node
/**
 * Bouwt de gedeelde gedragskern uit de init-functies van de showcase-demo's.
 *
 * De demo's zijn geschreven als imperatieve initialisaties per component. De
 * poorten gebruiken dezelfde initialisaties, maar dan per componentroot en met
 * unieke id's/namen per instantie. Zo blijft het gedrag identiek en kunnen
 * meerdere exemplaren van dezelfde component op één pagina staan.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const hier = path.dirname(fileURLToPath(import.meta.url));
const werk = path.resolve(hier, '..', '..');
const specMap = path.join(werk, 'ports', 'spec', 'componenten');
const doel = path.join(werk, 'ports', 'js', 'gedrag.js');

const specs = fs
  .readdirSync(specMap)
  .filter((f) => f.endsWith('.json'))
  .map((f) => JSON.parse(fs.readFileSync(path.join(specMap, f), 'utf8')))
  .sort((a, b) => a.id.localeCompare(b.id));

/** Herschrijft `root.querySelector('#x')` naar een namespace-bewuste selector. */
function herschrijf(init) {
  return init.replace(
    /(querySelector(?:All)?\(\s*)(['"])#([A-Za-z][\w-]*)([^'"]*)\2/g,
    (m, pre, q, id, rest) => `${pre}${q}#${q} + decaNs(root) + ${q}${id}${rest}${q}`,
  );
}

const functies = [];
const meta = {};
let metGedrag = 0;

for (const s of specs) {
  meta[s.id] = {
    id: s.id,
    naam: s.naam,
    categorie: s.categorie,
    heeftGedrag: s.demonstratie.heeftGedrag,
    standaard: s.immersief.standaard,
    accent: s.immersief.accent,
  };
  if (!s.demonstratie.heeftGedrag || !s.demonstratie.init) continue;
  metGedrag++;
  const body = herschrijf(s.demonstratie.init)
    .split('\n')
    .map((regel) => '      ' + regel)
    .join('\n');
  functies.push(`    ${JSON.stringify(s.id)}(root) {
      const i = globalThis.ICO;
      const e = globalThis.DUI && globalThis.DUI.esc;
      const euro = globalThis.DUI && globalThis.DUI.euro;
      const contrast = globalThis.DUI && globalThis.DUI.contrast;
      const token = globalThis.DUI && globalThis.DUI.token;
${body}
    }`);
}

const kernTemplate = fs.readFileSync(path.join(hier, 'gedrag-kern.js'), 'utf8');
const inhoud = kernTemplate
  .replace('/*__FUNCTIES__*/', functies.join(',\n\n'))
  .replace('/*__META__*/', JSON.stringify(meta, null, 2))
  .replace('/*__AANTAL__*/', String(metGedrag));

fs.mkdirSync(path.dirname(doel), { recursive: true });
fs.writeFileSync(doel, inhoud);
console.log(`gedrag.js geschreven: ${specs.length} componenten, ${metGedrag} met gedrag, ${Buffer.byteLength(inhoud)} bytes.`);
