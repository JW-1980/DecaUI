#!/usr/bin/env node
/**
 * Bouwt de tien frameworkpoorten uit de canonieke spec.
 *
 * Elke poort is een echte component in de taal van het framework: JSX met hooks,
 * een Vue-SFC, een Angular-standalone component, een Svelte 5-component, een
 * LitElement, een Alpine-fragment, een jQuery-plug-in of een Ember .gjs.
 * De markup, klassen en het gedrag komen uit de spec; de bediening is dezelfde
 * kleine gedragskern als in de vanille-poort.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  naarJsx,
  indent,
  pascal,
  jsString,
  escapeTemplateLiteral,
  escapeTemplateBraces,
} from './lib/converteer.mjs';

const hier = path.dirname(fileURLToPath(import.meta.url));
const werk = path.resolve(hier, '..', '..');
const specMap = path.join(werk, 'ports', 'spec', 'componenten');

const specs = fs
  .readdirSync(specMap)
  .filter((f) => f.endsWith('.json'))
  .map((f) => JSON.parse(fs.readFileSync(path.join(specMap, f), 'utf8')))
  .sort((a, b) => a.id.localeCompare(b.id));

const KOP = 'Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/';
const libs = ['react', 'preact', 'solid', 'vue', 'angular', 'svelte', 'lit', 'alpine', 'jquery', 'ember'];

function maakMap(pad) {
  // Behoud handmatige demo's; alleen de gegenereerde componenten vervangen.
  fs.mkdirSync(pad, { recursive: true });
  fs.rmSync(path.join(pad, 'componenten'), { recursive: true, force: true });
}

function schrijf(pad, inhoud) {
  fs.mkdirSync(path.dirname(pad), { recursive: true });
  fs.writeFileSync(pad, inhoud.endsWith('\n') ? inhoud : inhoud + '\n');
}

function meta(s) {
  return {
    id: s.id,
    naam: s.naam,
    categorie: s.categorie,
    wat: s.wat,
    props: s.props,
    standaard: s.immersief.standaard,
    accent: s.immersief.accent,
    heeftGedrag: s.demonstratie.heeftGedrag,
  };
}

const alleMeta = specs.map(meta);

/* ---------- React en Preact ---------- */
function bouwReact(naam, importHaken, importBron) {
  const uit = path.join(werk, 'ports', naam);
  maakMap(uit);
  const bestanden = [];
  for (const s of specs) {
    const P = pascal(s.id);
    const jsx = naarJsx(s.demonstratie.html, { soort: naam === 'preact' ? 'preact' : 'react', classNaam: 'className', forNaam: 'htmlFor' });
    const inhoud = `/* ${KOP}${s.id}.json. */
import { useEffect, useRef } from "${importHaken}";
import { initialiseer } from "../../js/index.mjs";

export const meta = ${JSON.stringify(meta(s), null, 2)};

/**
 * ${s.naam} — ${s.categorie}.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function ${P}({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer(${jsString(s.id)}, root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca=${jsString(s.id)}
      {...rest}
    >
${indent(jsx, 6)}
    </div>
  );
}

${P}.meta = meta;
`;
    schrijf(path.join(uit, 'componenten', `${P}.jsx`), inhoud);
    bestanden.push({ P, s });
  }

  const barrel = `/* ${KOP}index. */
${bestanden
  .map(
    ({ P }) => `import ${P}, { meta as ${P.charAt(0).toLowerCase() + P.slice(1)}Meta } from "./componenten/${P}.jsx";`,
  )
  .join('\n')}

${bestanden
  .map(
    ({ P }) => `export { ${P}, ${P.charAt(0).toLowerCase() + P.slice(1)}Meta };`,
  )
  .join('\n')}

/** Alle componenten op id, handig voor galerijen. */
export const alle = {
${bestanden.map(({ P, s }) => `  ${JSON.stringify(s.id)}: ${P},`).join('\n')}
};

export const componenten = ${JSON.stringify(
    alleMeta.map((m) => ({ id: m.id, naam: m.naam, categorie: m.categorie, standaard: m.standaard })),
    null,
    2,
  )};
`;
  schrijf(path.join(uit, 'index.js'), barrel);
  schrijf(path.join(uit, 'README.md'), leesmij(naam, importBron));
  return bestanden.length;
}

/* ---------- Solid ---------- */
function bouwSolid() {
  const uit = path.join(werk, 'ports', 'solid');
  maakMap(uit);
  const bestanden = [];
  for (const s of specs) {
    const P = pascal(s.id);
    const jsx = naarJsx(s.demonstratie.html, { soort: 'solid', classNaam: 'class', forNaam: 'for' });
    const inhoud = `/* ${KOP}${s.id}.json. */
import { onMount, splitProps } from "solid-js";
import { initialiseer } from "../../js/index.mjs";

export const meta = ${JSON.stringify(meta(s), null, 2)};

/** ${s.naam} — ${s.categorie}. */
export default function ${P}(props) {
  const [lokaal, rest] = splitProps(props, ["className", "class"]);
  let root;

  onMount(() => initialiseer(${jsString(s.id)}, root));

  return (
    <div
      ref={root}
      class={
        "port-component" +
        (lokaal.className ? " " + lokaal.className : "") +
        (lokaal.class ? " " + lokaal.class : "")
      }
      data-deca=${jsString(s.id)}
      {...rest}
    >
${indent(jsx, 6)}
    </div>
  );
}

${P}.meta = meta;
`;
    schrijf(path.join(uit, 'componenten', `${P}.jsx`), inhoud);
    bestanden.push({ P });
  }

  schrijf(
    path.join(uit, 'index.js'),
    `/* ${KOP}index. */
${bestanden
  .map(
    ({ P }) => `export { default as ${P}, meta as ${P.charAt(0).toLowerCase() + P.slice(1)}Meta } from "./componenten/${P}.jsx";`,
  )
  .join('\n')}

export const componenten = ${JSON.stringify(
      alleMeta.map((m) => ({ id: m.id, naam: m.naam, categorie: m.categorie, standaard: m.standaard })),
      null,
      2,
    )};
`,
  );
  schrijf(path.join(uit, 'README.md'), leesmij('solid', 'solid-js'));
  return bestanden.length;
}

/* ---------- Vue ---------- */
function bouwVue() {
  const uit = path.join(werk, 'ports', 'vue');
  maakMap(uit);
  const bestanden = [];
  for (const s of specs) {
    const P = pascal(s.id);
    const html = s.demonstratie.html;
    const inhoud = `<!-- ${KOP}${s.id}.json. -->
<script>
export const meta = ${JSON.stringify(meta(s), null, 2)};
</script>

<template>
  <div ref="root" class="port-component" :class="className" v-bind="$attrs" data-deca=${jsString(s.id)}>
${indent(html, 4)}
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { initialiseer, opruimen } from "../../js/index.mjs";

defineOptions({ inheritAttrs: false });
defineProps({ className: { type: String, default: "" } });

const root = ref(null);
onMounted(() => initialiseer(${jsString(s.id)}, root.value));
onBeforeUnmount(() => opruimen(${jsString(s.id)}, root.value));
</script>
`;
    schrijf(path.join(uit, 'componenten', `${P}.vue`), inhoud);
    bestanden.push({ P });
  }
  schrijf(
    path.join(uit, 'index.js'),
    `/* ${KOP}index. */
${bestanden
  .map(({ P }) => `export { default as ${P} } from "./componenten/${P}.vue";`)
  .join('\n')}

export const componenten = ${JSON.stringify(
      alleMeta.map((m) => ({ id: m.id, naam: m.naam, categorie: m.categorie, standaard: m.standaard })),
      null,
      2,
    )};
`,
  );
  schrijf(path.join(uit, 'README.md'), leesmij('vue', 'vue'));
  return bestanden.length;
}

/* ---------- Angular ---------- */
function bouwAngular() {
  const uit = path.join(werk, 'ports', 'angular');
  maakMap(uit);
  const bestanden = [];
  for (const s of specs) {
    const P = pascal(s.id);
    const selector = 'deca-' + s.id;
    const template = escapeTemplateLiteral(escapeTemplateBraces(s.demonstratie.html));
    const inhoud = `// ${KOP}${s.id}.json.
import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  OnDestroy,
  ViewChild,
  ViewEncapsulation,
} from "@angular/core";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const ${P.toUpperCase()}_META = ${JSON.stringify(meta(s), null, 2)};

/**
 * ${s.naam} — ${s.categorie}.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: ${jsString(selector)},
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: \`
    <div #root class="port-component {{ className }}" data-deca=${jsString(s.id)}>
${indent(template, 6)}
    </div>
  \`,
})
export class ${P}Component implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer(${jsString(s.id)}, this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen(${jsString(s.id)}, this.root.nativeElement);
  }
}
`;
    schrijf(path.join(uit, 'componenten', `${s.id}.component.ts`), inhoud);
    bestanden.push({ P, s });
  }
  schrijf(
    path.join(uit, 'index.ts'),
    `// ${KOP}index.
${bestanden
  .map(({ P, s }) => `export { ${P}Component, ${P.toUpperCase()}_META } from "./componenten/${s.id}.component";`)
  .join('\n')}

export const componenten = ${JSON.stringify(
      alleMeta.map((m) => ({ id: m.id, naam: m.naam, categorie: m.categorie, standaard: m.standaard })),
      null,
      2,
    )};
`,
  );
  schrijf(path.join(uit, 'README.md'), leesmij('angular', '@angular/core @angular/common @angular/platform-browser'));
  return bestanden.length;
}

/* ---------- Svelte ---------- */
function bouwSvelte() {
  const uit = path.join(werk, 'ports', 'svelte');
  maakMap(uit);
  const bestanden = [];
  for (const s of specs) {
    const P = pascal(s.id);
    const inhoud = `<!-- ${KOP}${s.id}.json. -->
<script module>
  export const meta = ${JSON.stringify(meta(s), null, 2)};
</script>

<script>
  import { onDestroy, onMount } from "svelte";
  import { initialiseer, opruimen } from "../../js/index.mjs";

  let { className = "", class: eigenClass = "", ...rest } = $props();
  let root;

  onMount(() => initialiseer(${jsString(s.id)}, root));
  onDestroy(() => opruimen(${jsString(s.id)}, root));
</script>

<div bind:this={root} class="port-component {className} {eigenClass}" data-deca=${jsString(s.id)} {...rest}>
${indent(escapeTemplateBraces(s.demonstratie.html), 2)}
</div>
`;
    schrijf(path.join(uit, 'componenten', `${P}.svelte`), inhoud);
    bestanden.push({ P });
  }
  schrijf(
    path.join(uit, 'index.js'),
    `/* ${KOP}index. */
${bestanden.map(({ P }) => `export { default as ${P} } from "./componenten/${P}.svelte";`).join('\n')}

export const componenten = ${JSON.stringify(
      alleMeta.map((m) => ({ id: m.id, naam: m.naam, categorie: m.categorie, standaard: m.standaard })),
      null,
      2,
    )};
`,
  );
  schrijf(path.join(uit, 'README.md'), leesmij('svelte', 'svelte'));
  return bestanden.length;
}

/* ---------- Lit ---------- */
function bouwLit() {
  const uit = path.join(werk, 'ports', 'lit');
  maakMap(uit);
  const bestanden = [];
  for (const s of specs) {
    const P = pascal(s.id);
    const inhoud = `/* ${KOP}${s.id}.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = ${JSON.stringify(meta(s), null, 2)};

/**
 * ${s.naam} — ${s.categorie}.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class Deca${P} extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer(${jsString(s.id)}, this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen(${jsString(s.id)}, this);
  }

  render() {
    return html\`
      <div class="port-component \${this.extraClass ?? ""}" data-deca=${jsString(s.id)}>
${indent(escapeTemplateLiteral(s.demonstratie.html), 8)}
      </div>
    \`;
  }
}

if (!customElements.get("deca-${s.id}")) {
  customElements.define("deca-${s.id}", Deca${P});
}
`;
    schrijf(path.join(uit, 'componenten', `${s.id}.js`), inhoud);
    bestanden.push({ P, s });
  }
  schrijf(
    path.join(uit, 'index.js'),
    `/* ${KOP}index. */
${bestanden
  .map(({ P, s }) => `export { Deca${P}, meta as ${P.charAt(0).toLowerCase() + P.slice(1)}Meta } from "./componenten/${s.id}.js";`)
  .join('\n')}

export const componenten = ${JSON.stringify(
      alleMeta.map((m) => ({ id: m.id, naam: m.naam, categorie: m.categorie, standaard: m.standaard })),
      null,
      2,
    )};
`,
  );
  schrijf(path.join(uit, 'README.md'), leesmij('lit', 'lit'));
  return bestanden.length;
}

/* ---------- Alpine ---------- */
function bouwAlpine() {
  const uit = path.join(werk, 'ports', 'alpine');
  maakMap(uit);
  const fragmenten = {};
  for (const s of specs) {
    const fragment = `<!-- ${KOP}${s.id}.json. -->
<div
  class="port-component"
  data-deca=${jsString(s.id)}
  data-naam="${s.naam.replace(/"/g, '&quot;')}"
  data-categorie="${s.categorie.replace(/"/g, '&quot;')}"
  x-data
  x-init="window.DecaGedrag.initialiseer('${s.id}', $el)"
>
${indent(s.demonstratie.html, 2)}
</div>
`;
    schrijf(path.join(uit, 'componenten', `${pascal(s.id)}.html`), fragment);
    fragmenten[s.id] = fragment.replace(/^<!--[^]*?-->\n/, '');
  }

  schrijf(
    path.join(uit, 'fragmenten.js'),
    `/* ${KOP}fragmenten. */
window.DECA_ALPINE = ${JSON.stringify(fragmenten, null, 2)};
`,
  );

  const kaarten = specs
    .map(
      (s) => `      <article class="port-kaart" data-id=${jsString(s.id)}>
        <header class="port-kaart__kop">
          <div><h2 class="port-kaart__naam">${s.naam.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</h2>
          <p class="port-kaart__categorie">${s.categorie.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</p></div>
        </header>
        <div class="port-kaart__vak"><div data-alpine-vak></div></div>
      </article>`,
    )
    .join('\n');

  schrijf(
    path.join(uit, 'index.html'),
    `<!doctype html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Alpine.js — DecaUI-poorten</title>
<link rel="stylesheet" href="../css/deca.css">
<link rel="stylesheet" href="../css/port.css">
</head>
<body class="port-body">
<div class="port-app">
  <header class="port-kop">
    <div>
      <a class="port-kop__merk" href="../index.html"><span aria-hidden="true">◆</span>DecaUI-poorten</a>
      <h1 class="port-kop__titel">Alpine.js</h1>
      <p class="port-kop__onder">Alle ${specs.length} componenten als Alpine-fragment met <code>x-data</code> en <code>x-init</code>.</p>
    </div>
    <div class="port-kop__acties"><a class="port-knop" href="../index.html">Alle poorten</a></div>
  </header>
  <div class="port-grid">
${kaarten}
  </div>
</div>
<script src="../js/helpers.js"></script>
<script src="../js/gedrag.js"></script>
<script src="../vendor/alpine.min.js"></script>
<script src="fragmenten.js"></script>
<script>
  (function () {
    var grid = document.querySelector('.port-grid');
    grid.querySelectorAll('[data-id]').forEach(function (kaart) {
      var id = kaart.dataset.id;
      var vak = kaart.querySelector('[data-alpine-vak]');
      vak.innerHTML = window.DECA_ALPINE[id] || '';
    });
    if (window.Alpine) Alpine.initTree(grid);
  })();
</script>
</body>
</html>
`,
  );
  schrijf(path.join(uit, 'README.md'), leesmij('alpine', 'alpinejs'));
  return specs.length;
}

/* ---------- jQuery ---------- */
function bouwJQuery() {
  const uit = path.join(werk, 'ports', 'jquery');
  maakMap(uit);
  const bestanden = [];
  const bundel = [];
  for (const s of specs) {
    const P = pascal(s.id);
    const inhoud = `/* ${KOP}${s.id}.json. */
(function ($) {
  "use strict";

  var META = ${JSON.stringify(meta(s), null, 2)};
  var HTML = ${JSON.stringify(s.demonstratie.html)};

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["deca${P}"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
`;
    schrijf(path.join(uit, 'componenten', `${P}.js`), inhoud);
    bundel.push(inhoud);
    bestanden.push({ P });
  }

  schrijf(path.join(uit, 'bundel.js'), bundel.join('\n'));

  const kaarten = specs
    .map(
      (s) => `      <article class="port-kaart" data-id=${jsString(s.id)}>
        <header class="port-kaart__kop">
          <div><h2 class="port-kaart__naam">${s.naam.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</h2>
          <p class="port-kaart__categorie">${s.categorie.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</p></div>
        </header>
        <div class="port-kaart__vak"><div data-jq-vak></div></div>
      </article>`,
    )
    .join('\n');

  schrijf(
    path.join(uit, 'index.html'),
    `<!doctype html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>jQuery — DecaUI-poorten</title>
<link rel="stylesheet" href="../css/deca.css">
<link rel="stylesheet" href="../css/port.css">
</head>
<body class="port-body">
<div class="port-app">
  <header class="port-kop">
    <div>
      <a class="port-kop__merk" href="../index.html"><span aria-hidden="true">◆</span>DecaUI-poorten</a>
      <h1 class="port-kop__titel">jQuery</h1>
      <p class="port-kop__onder">Alle ${specs.length} componenten als jQuery-plug-in: <code>$('.x').decaKnop()</code>.</p>
    </div>
    <div class="port-kop__acties"><a class="port-knop" href="../index.html">Alle poorten</a></div>
  </header>
  <div class="port-grid">
${kaarten}
  </div>
</div>
<script src="../js/helpers.js"></script>
<script src="../js/gedrag.js"></script>
<script src="../vendor/jquery.min.js"></script>
<script src="bundel.js"></script>
<script>
  (function ($) {
    $('[data-id]').each(function () {
      var kaart = $(this);
      var id = kaart.data('id');
      if (window.DecaJQuery[id]) window.DecaJQuery[id].maak(kaart.find('[data-jq-vak]'));
    });
  })(jQuery);
</script>
</body>
</html>
`,
  );
  schrijf(path.join(uit, 'README.md'), leesmij('jquery', 'jquery'));
  return bestanden.length;
}

/* ---------- Ember ---------- */
function bouwEmber() {
  const uit = path.join(werk, 'ports', 'ember');
  maakMap(uit);
  const bestanden = [];
  for (const s of specs) {
    const P = pascal(s.id);
    const inhoud = `/* ${KOP}${s.id}.json. */
import Component from "@glimmer/component";
import { modifier } from "ember-modifier";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = ${JSON.stringify(meta(s), null, 2)};

const levenscyclus = modifier((element, [id]) => {
  initialiseer(id, element);
  return () => opruimen(id, element);
});

/** ${s.naam} — ${s.categorie}. */
export default class ${P} extends Component {
  get className() {
    return this.args.className ?? "";
  }

  <template>
    <div
      class="port-component {{this.className}}"
      data-deca=${jsString(s.id)}
      {{levenscyclus ${jsString(s.id)}}}
    >
${indent(escapeTemplateBraces(s.demonstratie.html), 6)}
    </div>
  </template>
}
`;
    schrijf(path.join(uit, 'componenten', `${P}.gjs`), inhoud);
    bestanden.push({ P, s });
  }
  schrijf(
    path.join(uit, 'index.js'),
    `/* ${KOP}index. */
${bestanden
  .map(
    ({ P }) => `export { default as ${P}, meta as ${P.charAt(0).toLowerCase() + P.slice(1)}Meta } from "./componenten/${P}.gjs";`,
  )
  .join('\n')}

export const componenten = ${JSON.stringify(
      alleMeta.map((m) => ({ id: m.id, naam: m.naam, categorie: m.categorie, standaard: m.standaard })),
      null,
      2,
    )};
`,
  );
  schrijf(path.join(uit, 'README.md'), leesmij('ember', 'ember-source ember-modifier'));
  return bestanden.length;
}

/* ---------- Leesmij ---------- */
function leesmij(lib, pakket) {
  const namen = {
    react: 'React',
    preact: 'Preact',
    solid: 'SolidJS',
    vue: 'Vue 3',
    angular: 'Angular',
    svelte: 'Svelte 5',
    lit: 'Lit',
    alpine: 'Alpine.js',
    jquery: 'jQuery',
    ember: 'Ember Octane',
  };
  const naam = namen[lib];
  const c = {
    react: {
      invoer: 'import Knop from "./componenten/Knop.jsx";',
      voorbeeld: '<Knop className="mijn-knop" aria-label="Boeken" />',
      bestand: 'index.js',
      meta: '`meta`',
      attributen: '`className` en overige props worden op de root gezet.',
      gedrag: 'In React StrictMode start de initialisatie dank zij een ref-guard maar één keer.',
      versie: 'React 18 of 19',
    },
    preact: {
      invoer: 'import Knop from "./componenten/Knop.jsx";',
      voorbeeld: '<Knop className="mijn-knop" aria-label="Boeken" />',
      bestand: 'index.js',
      meta: '`meta`',
      attributen: '`className` en overige props worden op de root gezet.',
      gedrag: 'De initialisatie start in `useEffect` met een ref-guard.',
      versie: 'Preact 10 of 11',
    },
    solid: {
      invoer: 'import Knop from "./componenten/Knop.jsx";',
      voorbeeld: '<Knop class="mijn-knop" aria-label="Boeken" />',
      bestand: 'index.js',
      meta: '`meta`',
      attributen: '`className` en `class` worden allebei geaccepteerd en op de root gezet.',
      gedrag: 'De initialisatie start in `onMount`; SVG-attributen en stijlen blijven kebab-case, zoals Solid ze verwacht.',
      versie: 'Solid 1.8+',
    },
    vue: {
      invoer: 'import Knop from "./componenten/Knop.vue";',
      voorbeeld: '<Knop class="mijn-knop" aria-label="Boeken" />',
      bestand: 'index.js',
      meta: '`meta`',
      attributen: '`className` en `$attrs` worden op de root gezet; `inheritAttrs: false` voorkomt dubbele attributen.',
      gedrag: 'De initialisatie start in `onMounted` en ruimt op in `onBeforeUnmount`.',
      versie: 'Vue 3.3+ (defineOptions)',
    },
    angular: {
      invoer: 'import { KnopComponent } from "./componenten/knop.component";',
      voorbeeld: '<deca-knop className="mijn-knop" aria-label="Boeken"></deca-knop>',
      bestand: 'index.ts',
      meta: '`KNOP_META`',
      attributen: '`@Input() className`; de host is `display: block` via de klasse `deca-host`.',
      gedrag: 'De initialisatie start in `ngAfterViewInit` op de binnenste root en ruimt op in `ngOnDestroy`.',
      versie: 'Angular 16+ (standalone component)',
    },
    svelte: {
      invoer: 'import Knop from "./componenten/Knop.svelte";',
      voorbeeld: '<Knop class="mijn-knop" aria-label="Boeken" />',
      bestand: 'index.js',
      meta: '`meta`',
      attributen: '`className` en `class` worden op de root gezet; overige props gaan via `{...rest}`.',
      gedrag: 'De initialisatie start in `onMount` en ruimt op in `onDestroy`.',
      versie: 'Svelte 5 met runes',
    },
    lit: {
      invoer: 'import { DecaKnop } from "./componenten/knop.js";',
      voorbeeld: '<deca-knop class="mijn-knop" aria-label="Boeken"></deca-knop>',
      bestand: 'index.js',
      meta: '`meta`',
      attributen:
        'Gebruik `extraClass`; `className` is de native HTMLElement-eigenschap en wordt bewust niet overschreven. Attributen op de host worden niet automatisch naar de binnenste div gekopieerd.',
      gedrag: 'De initialisatie start in `firstUpdated`; `disconnectedCallback` markeert de component als opgeruimd.',
      versie: 'Lit 3',
    },
    alpine: {
      invoer: '<!-- fragment uit componenten/<Naam>.html -->',
      voorbeeld: '<div x-data x-init="window.DecaGedrag.initialiseer(\'knop\', $el)"> … </div>',
      bestand: 'fragmenten.js',
      meta: '`data-naam` en `data-categorie` op de root',
      attributen: 'Geen component-props; de fragmentroot is een gewone div met `x-data`.',
      gedrag: '`x-init` start de initialisatie. Voeg je een fragment later in, roep dan `Alpine.initTree(container)` aan.',
      versie: 'Alpine 3',
      opbouw:
        '- `componenten/` — één HTML-fragment per component.\n- `fragmenten.js` — object met alle 88 fragmenten (sleutel = component-id).\n- `index.html` — galerij die de fragmenten invoegt en Alpine start.',
      gedragBron:
        'Dezelfde initialisaties als de showcase, uit `ports/js/gedrag.js` (geladen na `helpers.js`).',
    },
    jquery: {
      invoer:
        '<script src="js/helpers.js"></script>\n<script src="js/gedrag.js"></script>\n<script src="vendor/jquery.min.js"></script>\n<script src="bundel.js"></script>',
      voorbeeld: "$('.doel').decaKnop({ className: 'mijn-knop' });",
      taalInvoer: 'html',
      taalVoorbeeld: 'js',
      bestand: 'bundel.js',
      meta: '`META` in `window.DecaJQuery[id].meta`',
      attributen: '`maak(root, { className })`; de plug-in werkt op elke selector, ook op meerdere elementen.',
      gedrag: '`maak()` zet de markup en roept `DecaGedrag.opnieuw()` per element aan.',
      versie: 'jQuery 3.7+',
      opbouw:
        '- `componenten/` — één plug-in per component.\n- `bundel.js` — alle plug-ins in één bestand.\n- `index.html` — galerij met de 88 plug-ins.',
      gedragBron:
        'Dezelfde initialisaties als de showcase, uit `ports/js/gedrag.js` (geladen na `helpers.js`).',
    },
    ember: {
      invoer: 'import Knop from "./componenten/Knop.gjs";',
      voorbeeld: '<Knop @className="mijn-knop" />',
      bestand: 'index.js',
      meta: '`meta`',
      attributen: '`@className`; er is bewust geen `...attributes`, omdat de canonieke markup de root bezit.',
      gedrag: 'Een `ember-modifier` start de initialisatie en geeft een cleanup terug.',
      versie: 'Ember 5+ met .gjs en ember-modifier',
    },
  }[lib];

  if (!c.opbouw) {
    c.opbouw = `- \`componenten/\` — één bestand per component.\n- \`${c.bestand}\` — alle componenten plus een \`componenten\`-lijst met metadata.\n- ${c.meta} — per component dezelfde gegevens als in \`ports/spec/index.json\`.`;
  }
  if (!c.gedragBron) {
    c.gedragBron = 'Het gedrag komt uit `ports/js/index.mjs` (dezelfde initialisaties als de showcase).';
  }

  const installatie =
    lib === 'alpine'
      ? 'Geen buildstap nodig. Laad `ports/js/helpers.js`, `ports/js/gedrag.js` en Alpine (de demo gebruikt `ports/vendor/alpine.min.js`) vóór je de fragmenten invoegt.'
      : lib === 'jquery'
        ? 'Laad `ports/js/helpers.js` en `ports/js/gedrag.js`, dan jQuery (de demo gebruikt `ports/vendor/jquery.min.js`) en dan `bundel.js`. Voor een app: `npm install jquery`.'
        : `\`\`\`sh\nnpm install ${pakket}\n\`\`\``;
  const versie = c.versie ? `\n\n${c.versie}.` : '';

  return `# ${naam}-poort

${specs.length} componenten, gegenereerd uit \`ports/spec/\`. Elke component rendert de
canonieke DecaUI-markup en start dezelfde kleine gedragskern als de vanille-poort.

## Installeren

${installatie}${versie}

Neem \`ports/css/deca.css\` en \`ports/css/port.css\` op in je pagina (of importeer ze in je
bundle). De componenten verwachten de DecaUI-tokens en -klassen.

## Gebruik

\`\`\`${c.taalInvoer || 'js'}
${c.invoer}
\`\`\`

\`\`\`${c.taalVoorbeeld || 'html'}
${c.voorbeeld}
\`\`\`

## Opbouw

${c.opbouw}

## Gedrag en beperkingen

- De markup is het canonieke voorbeeld uit de showcase; inhoud en varianten staan
  vast, zoals in de bron. ${c.attributen}
- Interne id's, \`for\`-verwijzingen en formuliernamen krijgen per instantie een
  prefix, zodat meerdere exemplaren op één pagina kunnen staan.
- ${c.gedragBron} ${c.gedrag}
- De showcase is niet gewijzigd; zie \`ports/BUGS.md\` voor gevonden fouten.
`;
}

/* ---------- Uitvoeren ---------- */
const aantallen = {
  react: bouwReact('react', 'react', 'react react-dom'),
  preact: bouwReact('preact', 'preact/hooks', 'preact'),
  solid: bouwSolid(),
  vue: bouwVue(),
  angular: bouwAngular(),
  svelte: bouwSvelte(),
  lit: bouwLit(),
  alpine: bouwAlpine(),
  jquery: bouwJQuery(),
  ember: bouwEmber(),
};

console.log('Poorten gebouwd:');
for (const lib of libs) console.log(`  ${lib.padEnd(8)} ${aantallen[lib]} componenten`);
