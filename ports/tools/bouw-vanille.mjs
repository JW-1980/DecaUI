#!/usr/bin/env node
/**
 * Bouwt de vanille-poort: één zelfstandig bestand per component plus een
 * bundel en een doorzoekbare galerij.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const hier = path.dirname(fileURLToPath(import.meta.url));
const werk = path.resolve(hier, '..', '..');
const specMap = path.join(werk, 'ports', 'spec', 'componenten');
const uit = path.join(werk, 'ports', 'vanille');
const compUit = path.join(uit, 'componenten');

const specs = fs
  .readdirSync(specMap)
  .filter((f) => f.endsWith('.json'))
  .map((f) => JSON.parse(fs.readFileSync(path.join(specMap, f), 'utf8')))
  .sort((a, b) => a.id.localeCompare(b.id));

fs.rmSync(compUit, { recursive: true, force: true });
fs.mkdirSync(compUit, { recursive: true });

const kop = `/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
`;

const stukken = [];
const index = [];

for (const s of specs) {
  const meta = {
    id: s.id,
    naam: s.naam,
    categorie: s.categorie,
    wat: s.wat,
    props: s.props,
    standaard: s.immersief.standaard,
    accent: s.immersief.accent,
    heeftGedrag: s.demonstratie.heeftGedrag,
  };
  const bestand = `${kop}(function (global) {
  'use strict';
  const META = ${JSON.stringify(meta, null, 2)};
  const HTML = ${JSON.stringify(s.demonstratie.html)};

  /** Zet de canonieke markup in \`root\` en start het gedrag. */
  function maak(root) {
    if (!root) return null;
    root.innerHTML = HTML;
    const gedrag = global.DecaGedrag;
    if (gedrag) {
      gedrag.opnieuw(META.id, root);
    }
    return root;
  }

  global.DecaVanille = global.DecaVanille || {};
  global.DecaVanille[META.id] = Object.assign({}, META, { html: HTML, maak });
})(window);
`;
  fs.writeFileSync(path.join(compUit, `${s.id}.js`), bestand);
  stukken.push(`/* --- ${s.naam} (${s.id}) --- */\n` + bestand);
  index.push(meta);
}

fs.writeFileSync(path.join(uit, 'componenten.bundel.js'), stukken.join('\n'));
fs.writeFileSync(
  path.join(uit, 'index.js'),
  `/* Gegenereerd: index van alle poortcomponenten. */\nwindow.DECA_PORT_INDEX = ${JSON.stringify(index, null, 2)};\n`,
);

const categorieen = [...new Set(index.map((c) => c.categorie))];
const html = `<!doctype html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Vanille JS/CSS — DecaUI-poorten</title>
<meta name="description" content="Alle 88 gestandaardiseerde DecaUI-componenten in platte JavaScript en CSS, met live demonstratie en bron.">
<link rel="stylesheet" href="../css/deca.css">
<link rel="stylesheet" href="../css/port.css">
</head>
<body class="port-body">
<div class="port-app">
  <header class="port-kop">
    <div>
      <a class="port-kop__merk" href="../index.html"><span aria-hidden="true">◆</span>DecaUI-poorten</a>
      <h1 class="port-kop__titel">Vanille JS &amp; CSS</h1>
      <p class="port-kop__onder">
        Alle ${index.length} gestandaardiseerde componenten, één bestand per component.
        Dezelfde markup, dezelfde klassen, dezelfde bediening als de showcase.
      </p>
    </div>
    <div class="port-kop__acties">
      <a class="port-knop" href="../deepseek/index.html">DeepSeek-varianten</a>
      <button class="port-thema" type="button" data-thema>Donker</button>
    </div>
  </header>

  <div class="port-balk">
    <label class="port-alleen" for="port-zoek">Zoeken</label>
    <input class="port-zoek" id="port-zoek" type="search" placeholder="Zoek op naam, categorie of beschrijving…" autocomplete="off">
    <div class="port-chips" role="group" aria-label="Filter op categorie">
      <button class="port-chip" type="button" data-cat="" aria-pressed="true">Alles</button>
      ${categorieen.map((c) => `<button class="port-chip" type="button" data-cat="${c.replace(/"/g, '&quot;')}" aria-pressed="false">${c.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</button>`).join('\n      ')}
    </div>
    <span class="port-telling" data-telling aria-live="polite"></span>
  </div>

  <noscript>
    <p class="port-noscript">
      Deze galerij heeft JavaScript nodig: de 88 voorbeelden, de filters, de
      codeknoppen en de herstartknop worden pas in de browser opgebouwd. Met
      JavaScript uit blijven de kaarten leeg. De markup van elk component staat
      in <code>ports/spec/componenten/</code>.
    </p>
  </noscript>

  <main class="port-grid" id="port-grid">
    ${index
      .map(
        (c) => `    <article class="port-kaart" data-component="${c.id}" data-cat="${c.categorie.replace(/"/g, '&quot;')}" data-zoek="${(c.naam + ' ' + c.categorie + ' ' + c.wat).toLowerCase().replace(/"/g, '&quot;')}">
      <header class="port-kaart__kop">
        <div>
          <h2 class="port-kaart__naam">${c.naam.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</h2>
          <p class="port-kaart__categorie">${c.categorie.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</p>
        </div>
        ${c.heeftGedrag ? '<span class="chip">interactief</span>' : ''}
      </header>
      <div class="port-kaart__vak">
        <p class="port-kaart__wat">${c.wat.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</p>
        <div class="port-podium">
          <div class="port-component" data-mount="${c.id}"></div>
        </div>
      </div>
      <footer class="port-kaart__voet">
        <button class="port-knop" type="button" data-code="${c.id}" aria-expanded="false">Markup</button>
        <button class="port-knop" type="button" data-herstart="${c.id}">Opnieuw</button>
        <span class="port-telling">${c.standaard ? 'Immersief: ' + c.standaard.replace(/&/g, '&amp;').replace(/</g, '&lt;') : 'Geen standaardvariant'}</span>
      </footer>
      <pre class="port-code" hidden data-codevak="${c.id}"></pre>
    </article>`
      )
      .join('\n')}
  </main>
  <p class="port-leeg" data-leeg hidden>Geen component gevonden met deze filter.</p>

  <footer class="port-kop" style="margin-top:28px;border-bottom:0;border-top:1px solid var(--outline-variant);padding-top:16px">
    <p class="port-telling">Gegenereerd uit <code>ports/spec/</code>. De showcase is niet gewijzigd. Zie <a href="../BUGS.md">BUGS.md</a> voor gevonden fouten.</p>
  </footer>
</div>
<script src="../js/helpers.js" defer></script>
<script src="../js/gedrag.js" defer></script>
<script src="index.js" defer></script>
<script src="componenten.bundel.js" defer></script>
<script src="app.js" defer></script>
</body>
</html>
`;
fs.writeFileSync(path.join(uit, 'index.html'), html);

console.log(`Vanille-poort: ${index.length} componenten, bundel ${Buffer.byteLength(stukken.join('\n'))} bytes.`);
