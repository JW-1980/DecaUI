#!/usr/bin/env node
/**
 * Bouwt de twee uitvoerbare frameworkdemo's (React en Lit) met esbuild.
 * De demo's zijn echte, offline draaiende pagina's; de overige frameworks zijn
 * bronpoorten met een README (zie ports/<lib>/README.md).
 */
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const hier = path.dirname(fileURLToPath(import.meta.url));
const werk = path.resolve(hier, '..', '..');
const vereis = createRequire(path.join(werk, 'ports', '.tools', 'package.json'));
const esbuild = vereis('esbuild');

const nodePaths = [path.join(werk, 'ports', '.tools', 'node_modules')];

async function bouw(entry, outfile, extra = {}) {
  await esbuild.build({
    entryPoints: [entry],
    outfile,
    bundle: true,
    format: 'iife',
    platform: 'browser',
    target: ['es2020'],
    nodePaths,
    minify: true,
    legalComments: 'none',
    logLevel: 'warning',
    ...extra,
  });
  console.log('gebouwd:', path.relative(werk, outfile));
}

await bouw(
  path.join(werk, 'ports', 'react', 'demo', 'main.jsx'),
  path.join(werk, 'ports', 'react', 'demo', 'bundel.js'),
  {
    jsx: 'automatic',
    loader: { '.js': 'jsx' },
    define: { 'process.env.NODE_ENV': '"production"' },
  },
);

await bouw(
  path.join(werk, 'ports', 'lit', 'demo', 'main.js'),
  path.join(werk, 'ports', 'lit', 'demo', 'bundel.js'),
);
