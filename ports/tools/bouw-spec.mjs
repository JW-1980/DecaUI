#!/usr/bin/env node
/**
 * Bouwt de canonieke spec voor de poorten uit de bestaande showcase.
 *
 * De showcase wordt alleen GELEZEN. Er wordt niets in gewijzigd, verplaatst of
 * verwijderd. Van elk bestand wordt een SHA-256 vastgelegd in
 * spec/bron-hashes.json, zodat achteraf aantoonbaar is dat de bron gelijk bleef.
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const hier = path.dirname(fileURLToPath(import.meta.url));
const werk = path.resolve(hier, '..', '..');
const showcase = path.join(werk, 'showcase');
const uit = path.join(werk, 'ports', 'spec');
const componentUit = path.join(uit, 'componenten');

function hashBestand(pad) {
  return crypto.createHash('sha256').update(fs.readFileSync(pad)).digest('hex');
}

function loopBestanden(dir, basis = dir, out = []) {
  for (const naam of fs.readdirSync(dir)) {
    const pad = path.join(dir, naam);
    const stat = fs.statSync(pad);
    if (stat.isDirectory()) loopBestanden(pad, basis, out);
    else out.push(path.relative(basis, pad).split(path.sep).join('/'));
  }
  return out;
}

// --- Showcase uitvoeren in een geïsoleerde VM -------------------------------
const ctx = { window: {}, console, Intl, setTimeout, clearTimeout, navigator: {} };
vm.createContext(ctx);
const bronBestanden = [
  'assets/js/ui.js',
  'assets/js/demos-a.js',
  'assets/js/demos-b.js',
  'assets/js/demos-c.js',
];
for (const rel of bronBestanden) {
  vm.runInContext(fs.readFileSync(path.join(showcase, rel), 'utf8'), ctx, { filename: rel });
}
const DEMOS = ctx.window.DEMOS;
const ICO = ctx.window.ICO;
const DUI = ctx.window.DUI;

const dataCtx = { window: {} };
vm.createContext(dataCtx);
vm.runInContext(
  fs.readFileSync(path.join(showcase, 'assets/js/data-componenten.js'), 'utf8'),
  dataCtx,
  { filename: 'data-componenten.js' },
);
const DECA = dataCtx.window.DECA;

const demoBron = new Map();
for (const rel of ['assets/js/demos-a.js', 'assets/js/demos-b.js', 'assets/js/demos-c.js']) {
  const tekst = fs.readFileSync(path.join(showcase, rel), 'utf8');
  for (const m of tekst.matchAll(/\bD\.([a-z0-9-]+)\s*=\s*\{/g)) demoBron.set(m[1], rel);
}

function initBody(fn) {
  if (!fn) return '';
  const src = fn.toString();
  const eerste = src.indexOf('{');
  const laatste = src.lastIndexOf('}');
  if (eerste < 0 || laatste <= eerste) return '';
  return src.slice(eerste + 1, laatste).trim();
}

fs.rmSync(componentUit, { recursive: true, force: true });
fs.mkdirSync(componentUit, { recursive: true });

const index = [];
const problemen = [];

for (const c of DECA.componenten) {
  const demo = DEMOS[c.id];
  if (!demo) {
    problemen.push(`Geen demo voor ${c.id}`);
    continue;
  }
  let html = '';
  try {
    html = demo.html();
  } catch (e) {
    problemen.push(`Demo ${c.id} faalt: ${e.message}`);
    continue;
  }
  const im = c.immersief || {};
  const standaardFiguur = (im.varianten || []).find((v) => v.naam === im.standaard) || null;
  const accentFiguur = (im.varianten || []).find((v) => v.naam === im.accent) || null;

  const spec = {
    id: c.id,
    naam: c.naam,
    categorie: c.categorie,
    wat: c.wat,
    props: c.props,
    immersief: {
      standaard: im.standaard || null,
      accent: im.accent || null,
      familie: im.familie || null,
      rol: im.rol || null,
      sterkte: im.sterkte || null,
      aantal: im.aantal || 0,
      standaardFiguur,
      accentFiguur,
      varianten: (im.varianten || []).map((v) => ({
        naam: v.naam,
        familie: v.familie,
        rol: v.rol,
        sterkte: v.sterkte,
        let_op: v.let_op || null,
      })),
    },
    demonstratie: {
      html,
      init: initBody(demo.init),
      heeftGedrag: Boolean(demo.init),
      bron: demoBron.get(c.id) || null,
    },
    aantallen: {
      htmlBytes: Buffer.byteLength(html),
      initBytes: Buffer.byteLength(initBody(demo.init)),
      varianten: (im.varianten || []).length,
    },
  };

  fs.writeFileSync(path.join(componentUit, `${c.id}.json`), JSON.stringify(spec, null, 2) + '\n');
  index.push({
    id: c.id,
    naam: c.naam,
    categorie: c.categorie,
    wat: c.wat,
    props: c.props,
    heeftGedrag: spec.demonstratie.heeftGedrag,
    standaard: im.standaard || null,
    accent: im.accent || null,
    aantalVarianten: (im.varianten || []).length,
    htmlBytes: spec.aantallen.htmlBytes,
  });
}

const manifest = {
  bron: 'showcase/ (alleen gelezen)',
  gegenereerd: new Date().toISOString(),
  aantal: index.length,
  componenten: index,
  problemen,
};
fs.writeFileSync(path.join(uit, 'index.json'), JSON.stringify(manifest, null, 2) + '\n');

// --- Bronhashes -------------------------------------------------------------
const hashes = {};
for (const rel of loopBestanden(showcase)) {
  if (rel.split('/').includes('.git')) continue;
  hashes[rel] = hashBestand(path.join(showcase, rel));
}
const hashManifest = {
  uitleg: 'SHA-256 van elk bestand onder showcase/ op het moment dat de spec werd gebouwd.',
  aantal: Object.keys(hashes).length,
  bestanden: hashes,
};
fs.writeFileSync(path.join(uit, 'bron-hashes.json'), JSON.stringify(hashManifest, null, 2) + '\n');

console.log(`Spec gebouwd: ${index.length} componenten, ${Object.keys(hashes).length} bronbestanden gehasht.`);
if (problemen.length) console.log('Problemen:\n' + problemen.join('\n'));
