#!/usr/bin/env node
/**
 * Kopieert de twee stylinglagen van de showcase naar de poorten, met een kop.
 * De originelen worden alleen gelezen.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const hier = path.dirname(fileURLToPath(import.meta.url));
const werk = path.resolve(hier, '..', '..');
const bron = path.join(werk, 'showcase', 'assets');
const doel = path.join(werk, 'ports', 'css');

fs.mkdirSync(doel, { recursive: true });

const kop = `/* ==========================================================================
   DecaUI-poorten — styling
   Gegenereerd uit showcase/assets/css/{deca,componenten}.css.
   De showcase is niet gewijzigd; dit is een kopie voor de poorten.
   ========================================================================== */
`;

const deca = fs.readFileSync(path.join(bron, 'css', 'deca.css'), 'utf8');
const componenten = fs.readFileSync(path.join(bron, 'css', 'componenten.css'), 'utf8');
fs.writeFileSync(path.join(doel, 'deca.css'), kop + deca + '\n\n' + componenten);

const helpers = fs.readFileSync(path.join(bron, 'js', 'ui.js'), 'utf8');
const jsDoel = path.join(werk, 'ports', 'js');
fs.mkdirSync(jsDoel, { recursive: true });
fs.writeFileSync(
  path.join(jsDoel, 'helpers.js'),
  `/* DecaUI-poorten — pictogrammen en notatiehulpjes.
   Kopie van showcase/assets/js/ui.js; aan de bron niets gewijzigd. */
` + helpers,
);
console.log('CSS en helpers gekopieerd.');
