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

const inhoud = `/* ==========================================================================
   DecaUI-poorten — gedragskern
   Gegenereerd uit de init-functies van showcase/assets/js/demos-*.js.
   Niet met de hand bewerken: pas tools/bouw-gedrag.mjs aan en genereer opnieuw.

   Elke poort roept initialiseer('<id>', root) aan na het plaatsen van de markup.
   De kern doet drie dingen:
   1. id's, for/aria-verwijzingen en formuliernamen een prefix per instantie
      geven, zodat twee exemplaren elkaar niet bijten;
   2. de oorspronkelijke initialisatie uitvoeren;
   3. bijhouden dat de root al geïnitialiseerd is.
   ========================================================================== */
(function (global) {
  'use strict';

  let teller = 0;

  /** Stabiele prefix voor één componentroot. */
  function decaNs(root) {
    let prefix = root.dataset.decaPrefix;
    if (!prefix) {
      prefix = 'dc' + (++teller) + '-';
      root.dataset.decaPrefix = prefix;
    }
    return prefix;
  }

  const REF_ATTRS = [
    'for', 'aria-labelledby', 'aria-describedby', 'aria-controls', 'aria-owns',
    'aria-details', 'aria-errormessage', 'aria-activedescendant', 'headers',
    'form', 'list', 'popovertarget', 'commandfor',
  ];

  /** Maakt alle verwijzingen binnen deze root uniek voor dit exemplaar. */
  function namespaceer(root) {
    if (!root || root.nodeType !== 1) return '';
    const prefix = decaNs(root);
    if (root.dataset.decaGenamespaced === 'ja') return prefix;

    const ids = new Set();
    root.querySelectorAll('[id]').forEach((el) => {
      if (el.id) ids.add(el.id);
    });
    root.querySelectorAll('[id]').forEach((el) => {
      el.id = prefix + el.id;
    });

    root.querySelectorAll('*').forEach((el) => {
      for (const attr of REF_ATTRS) {
        const waarde = el.getAttribute(attr);
        if (!waarde) continue;
        const nieuw = waarde
          .split(/\\s+/)
          .map((deel) => (ids.has(deel) ? prefix + deel : deel))
          .join(' ');
        if (nieuw !== waarde) el.setAttribute(attr, nieuw);
      }
      const naam = el.getAttribute('name');
      if (naam) el.setAttribute('name', prefix + naam);
      for (const attr of ['href', 'xlink:href']) {
        const waarde = el.getAttribute(attr);
        if (waarde && waarde.startsWith('#')) {
          const id = waarde.slice(1);
          if (ids.has(id)) el.setAttribute(attr, '#' + prefix + id);
        }
      }
    });

    root.dataset.decaGenamespaced = 'ja';
    return prefix;
  }

  const gedrag = {
${functies.join(',\n\n')}
  };

  const meta = ${JSON.stringify(meta, null, 2)};

  /**
   * Voert de oorspronkelijke initialisatie één keer uit op deze root.
   * @param {string} id component-id uit de spec
   * @param {HTMLElement} root element dat de markup bevat
   */
  function initialiseer(id, root) {
    if (!root || root.nodeType !== 1) return false;
    if (root.dataset.decaGedrag === 'ja' || root.dataset.decaGedrag === 'bezig') return false;
    const fn = gedrag[id];
    if (!fn) {
      root.dataset.decaGedrag = 'geen';
      return false;
    }
    root.dataset.decaGedrag = 'bezig';
    namespaceer(root);
    try {
      fn(root);
      root.dataset.decaGedrag = 'ja';
      root.dataset.decaComponent = id;
      return true;
    } catch (fout) {
      root.dataset.decaGedrag = 'fout';
      console.error('[DecaUI-poort] initialisatie van "' + id + '" mislukt', fout);
      return false;
    }
  }

  /** Maakt herinitialiseren mogelijk; de caller vervangt eerst de markup. */
  function opruimen(id, root) {
    if (!root) return;
    delete root.dataset.decaGedrag;
    delete root.dataset.decaComponent;
  }

  /**
   * Zet de markup opnieuw neer en initialiseert opnieuw. De caller heeft de
   * inhoud al vervangen (of gaat dat doen); de namespace wordt gereset.
   */
  function opnieuw(id, root) {
    if (!root) return false;
    delete root.dataset.decaGenamespaced;
    delete root.dataset.decaPrefix;
    delete root.dataset.decaGedrag;
    delete root.dataset.decaComponent;
    return initialiseer(id, root);
  }

  global.DecaGedrag = {
    versie: '1.0.0',
    initialiseer,
    opruimen,
    opnieuw,
    namespaceer,
    decaNs,
    gedrag,
    meta,
    aantalMetGedrag: ${metGedrag},
  };
})(typeof window !== 'undefined' ? window : globalThis);
`;

fs.mkdirSync(path.dirname(doel), { recursive: true });
fs.writeFileSync(doel, inhoud);
console.log(`gedrag.js geschreven: ${specs.length} componenten, ${metGedrag} met gedrag, ${Buffer.byteLength(inhoud)} bytes.`);
