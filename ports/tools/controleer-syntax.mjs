#!/usr/bin/env node
/**
 * Syntaxcontrole van alle 880 poortbestanden.
 * Gebruikt de echte parsers/compilers van de frameworks waar dat kan.
 */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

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
const vereis = createRequire(path.join(werk, 'ports', '.tools', 'package.json'));

const esbuild = vereis('esbuild');
const { parse: parseSfc, compileScript, compileTemplate } = vereis('@vue/compiler-sfc');
const { compile: compileSvelte } = vereis('svelte/compiler');
const { parseTemplate } = vereis('@angular/compiler');
const { preprocess } = vereis('@glimmer/syntax');
const parse5 = vereis('parse5');

const bibliotheken = ['react', 'preact', 'solid', 'vue', 'angular', 'svelte', 'lit', 'alpine', 'jquery', 'ember'];
const resultaten = [];

function keur(lib, bestand, fout) {
  resultaten.push({ lib, bestand, ok: !fout, fout: fout ? String(fout.message || fout) : '' });
}

function lees(pad) {
  return fs.readFileSync(pad, 'utf8');
}

for (const lib of bibliotheken) {
  const map = path.join(portsRoot, lib, 'componenten');
  if (!fs.existsSync(map)) continue;
  for (const naam of fs.readdirSync(map).sort()) {
    const pad = path.join(map, naam);
    const code = lees(pad);
    try {
      if (lib === 'react' || lib === 'preact' || lib === 'solid') {
        esbuild.transformSync(code, { loader: 'jsx', jsx: 'automatic' });
      } else if (lib === 'lit' || lib === 'jquery') {
        esbuild.transformSync(code, { loader: 'js' });
      } else if (lib === 'angular') {
        esbuild.transformSync(code, { loader: 'ts' });
        const m = code.match(/template:\s*`([^]*?)`,\n\}\)/);
        if (!m) throw new Error('geen inline template gevonden');
        const uit = parseTemplate(m[1], naam, { preserveWhitespaces: true });
        if (uit.errors && uit.errors.length) {
          throw new Error(uit.errors.map((e) => e.msg || e.message).join('; '));
        }
      } else if (lib === 'vue') {
        const { descriptor, errors } = parseSfc(code, { filename: naam });
        if (errors && errors.length) throw new Error(errors.map(String).join('; '));
        compileScript(descriptor, { id: 'decaport' });
        const tpl = compileTemplate({
          source: descriptor.template.content,
          filename: naam,
          id: 'decaport',
        });
        if (tpl.errors && tpl.errors.length) {
          throw new Error(tpl.errors.map((e) => e.message || String(e)).join('; '));
        }
      } else if (lib === 'svelte') {
        compileSvelte(code, { filename: naam, generate: false });
      } else if (lib === 'alpine') {
        parse5.parseFragment(code, { sourceCodeLocationInfo: true });
      } else if (lib === 'ember') {
        const m = code.match(/<template>([^]*?)<\/template>/);
        if (!m) throw new Error('geen <template> gevonden');
        const zonder = code.replace(m[0], 'sjabloon() {}');
        esbuild.transformSync(zonder, { loader: 'js' });
        preprocess(m[1], { mode: 'codemod' });
      }
      keur(lib, naam, null);
    } catch (fout) {
      keur(lib, naam, fout);
    }
  }
}

if (!resultaten.length) {
  console.error('Geen componentbestanden gevonden onder ' + portsRoot + '/<lib>/componenten.');
  process.exit(2);
}

const perLib = {};
for (const r of resultaten) {
  perLib[r.lib] = perLib[r.lib] || { ok: 0, fout: 0 };
  if (r.ok) perLib[r.lib].ok++;
  else perLib[r.lib].fout++;
}
console.log('Syntaxcontrole');
for (const lib of bibliotheken) {
  if (!perLib[lib]) continue;
  console.log(`  ${lib.padEnd(8)} ok=${String(perLib[lib].ok).padStart(2)} fout=${perLib[lib].fout}`);
}
const fouten = resultaten.filter((r) => !r.ok);
if (fouten.length) {
  console.log('\nEerste fouten:');
  for (const f of fouten.slice(0, 25)) console.log(`- ${f.lib}/${f.bestand}: ${f.fout.slice(0, 300)}`);
  process.exitCode = 1;
} else {
  console.log(`\nAlle ${resultaten.length} bestanden parsen.`);
}
