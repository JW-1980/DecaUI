#!/usr/bin/env node
/**
 * Bouwt de DeepSeek-variantenlab-pagina: 5 Sun-Neumorphism-behandelingen en
 * 5 voorwerpmaterialen per component (88 × 10 = 880 varianten).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const hier = path.dirname(fileURLToPath(import.meta.url));
const werk = path.resolve(hier, '..', '..');
const uit = path.join(werk, 'ports', 'deepseek');
const specIndex = JSON.parse(fs.readFileSync(path.join(werk, 'ports', 'spec', 'index.json'), 'utf8'));
const objecten = JSON.parse(fs.readFileSync(path.join(uit, 'objecten.json'), 'utf8'));

const neu = [
  {
    id: 1,
    naam: 'Zonverhoogd',
    ondertitel: 'Opkomende zon',
    beschrijving:
      'Zachte verhoging met licht uit het noordwesten: de bovenrand vangt licht, de schaduw zakt weg in de onderhoek.',
  },
  {
    id: 2,
    naam: 'Zonverdiept',
    ondertitel: 'Middagrust',
    beschrijving:
      'Alles ligt in de plaat gedrukt. Velden, knoppen en de kaart zelf krijgen een binnenschaduw, alsof de zon er pal op staat.',
  },
  {
    id: 3,
    naam: 'Dubbele inkeping',
    ondertitel: 'Ring van licht',
    beschrijving:
      'Een dubbele binnenring plus een verhoogde buitenrand, als een diep uitgesneden instrumentpaneel.',
  },
  {
    id: 4,
    naam: 'Zonklei',
    ondertitel: 'Warme klei',
    beschrijving:
      'Diepe, gekleurde schaduwen en een perzikachtige gradient; ronde vormen als gedroogde klei in de zon.',
  },
  {
    id: 5,
    naam: 'Zonring',
    ondertitel: 'Amberen rand',
    beschrijving:
      'Een neumorfistisch vlak met een amberen ring die bij focus en hover oplicht, voor wie meer contrast wil.',
  },
];

const obj = Object.entries(objecten.materialen).map(([id, m], i) => ({
  id,
  nummer: i + 1,
  naam: m.naam,
  kort: m.kort,
  beschrijving: m.beschrijving,
}));

const componenten = specIndex.componenten.map((c) => ({
  id: c.id,
  naam: c.naam,
  categorie: c.categorie,
  wat: c.wat,
  standaard: c.standaard,
  objecten: objecten.namen[c.id] || {},
}));

const data = `/* Gegenereerd door ports/tools/bouw-deepseek.mjs. Niet met de hand bewerken. */
window.DEEPSEEK_VARIANTEN = ${JSON.stringify({ neu, obj, componenten, materialen: objecten.materialen }, null, 2)};
`;
fs.writeFileSync(path.join(uit, 'varianten.js'), data);

const categorieen = [...new Set(componenten.map((c) => c.categorie))];
const lijst = categorieen
  .map(
    (cat) => `      <p class="ds-lijst__kop">${cat.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</p>
${componenten
  .filter((c) => c.categorie === cat)
  .map(
    (c) => `      <button type="button" data-kies="${c.id}" aria-current="false">${c.naam.replace(/&/g, '&amp;').replace(/</g, '&lt;')} <span>${c.id}</span></button>`,
  )
  .join('\n')}`,
  )
  .join('\n');

const html = `<!doctype html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Sun Neumorphism &amp; echte voorwerpen — DecaUI × DeepSeek</title>
<meta name="description" content="880 varianten op de 88 DecaUI-componenten: 5 Sun-Neumorphism-behandelingen en 5 varianten als echte voorwerpen.">
<link rel="stylesheet" href="../css/deca.css">
<link rel="stylesheet" href="../css/port.css">
<link rel="stylesheet" href="deepseek.css">
</head>
<body class="ds-body">
<div class="ds-lab">
  <header class="ds-kop">
    <div>
      <a class="ds-kop__merk" href="../index.html"><span aria-hidden="true">◆</span>DecaUI-poorten · DeepSeek</a>
      <h1>Zonlicht &amp; <em>echte dingen</em></h1>
      <p class="ds-kop__onder">
        Twee families over dezelfde ${componenten.length} componenten: vijf behandelingen in
        <b>Sun Neumorphism</b> en vijf die de component als een echt voorwerp neerzetten.
        Kies links een component, wissel van familie en bekijk alle varianten naast elkaar.
      </p>
    </div>
    <div class="ds-kop__acties">
      <span class="ds-pil"><span class="ds-stip" aria-hidden="true"></span>880 varianten · live</span>
      <button class="ds-pil" type="button" id="ds-breed" aria-pressed="false">Breed bekijken</button>
      <a class="ds-pil ds-pil--vol" href="../vanille/index.html">Bekijk de 88 basispoorten</a>
    </div>
  </header>

  <div class="ds-layout">
    <aside class="ds-zij" aria-label="Componenten">
      <label class="port-alleen" for="ds-zoek">Zoek een component</label>
      <input class="ds-zoek" id="ds-zoek" type="search" placeholder="Zoek component…" autocomplete="off">
      <div class="ds-lijst" id="ds-lijst">
${lijst}
      </div>
    </aside>

    <main class="ds-main">
      <div class="ds-main__kop">
        <div>
          <p class="ds-kaart__plaatje" id="ds-categorie">Basisbediening</p>
          <h2 class="ds-main__titel" id="ds-titel">Knop</h2>
          <p class="ds-main__meta" id="ds-meta">10 varianten</p>
        </div>
        <div class="ds-nav">
          <button type="button" id="ds-vorige" aria-label="Vorige component">←</button>
          <button type="button" id="ds-volgende" aria-label="Volgende component">→</button>
        </div>
      </div>

      <div class="ds-tabs" role="tablist" aria-label="Variantenfamilie">
        <button class="ds-tab" type="button" role="tab" id="ds-tab-neu" aria-selected="true" aria-controls="ds-varianten">Sun Neumorphism</button>
        <button class="ds-tab" type="button" role="tab" id="ds-tab-obj" aria-selected="false" aria-controls="ds-varianten">Echte voorwerpen</button>
      </div>

      <p class="ds-uitleg" id="ds-uitleg"></p>

      <section class="ds-varianten" id="ds-varianten" aria-live="polite"></section>

      <p class="ds-kaart__beschrijving" id="ds-voetnoot" style="margin-top:18px">
        De varianten zijn nieuwe skins van DeepSeek; de componentmarkup, klassen en bediening komen
        uit de DecaUI-poorten. De oorspronkelijke showcase is niet gewijzigd.
      </p>
    </main>
  </div>
</div>
<script src="../js/helpers.js" defer></script>
<script src="../js/gedrag.js" defer></script>
<script src="../vanille/componenten.bundel.js" defer></script>
<script src="varianten.js" defer></script>
<script src="lab.js" defer></script>
</body>
</html>
`;
fs.writeFileSync(path.join(uit, 'index.html'), html);

fs.writeFileSync(
  path.join(uit, 'README.md'),
  `# DeepSeek-variantenlab

Twee families over de 88 gestandaardiseerde DecaUI-componenten:

- **Sun Neumorphism** — vijf behandelingen: Zonverhoogd, Zonverdiept, Dubbele inkeping, Zonklei en Zonring.
- **Echte voorwerpen** — vijf materialen: geborsteld metaal, papier en inkt, gelakt hout, geweven textiel en geglazuurd keramiek. Elk materiaal heeft per component een eigen voorwerpnaam (bijvoorbeeld: knop → deurbel, stempel, rekenmachinetoets, drukknoop, lichtschakelaar).

Samen: ${componenten.length} × 10 = ${componenten.length * 10} varianten.

## Lokaal bekijken

Vanuit \`ports/\`:

\`\`\`sh
python3 -m http.server 8777
\`\`\`

Open \`http://localhost:8777/deepseek/index.html\`.

## Opbouw

- \`index.html\` — de labpagina (zijbalk, tabs, variantkaarten).
- \`lab.js\` — kiest component en familie, monteert vijf varianten.
- \`deepseek.css\` — de neumorfistische behandelingen en de voorwerpmaterialen.
- \`objecten.json\` — de 88 × 5 voorwerpnamen en de materiaalbeschrijvingen.
- \`varianten.js\` — gegenereerde data voor de pagina.

De componenten zelf komen uit \`../vanille/componenten.bundel.js\`; de bediening uit
\`../js/gedrag.js\`. Beide zijn porten van de showcase en zijn daar niet mee verbonden.
`,
);

console.log(`DeepSeek-lab: ${componenten.length} componenten, ${neu.length} neumorfismen, ${obj.length} materialen, ${componenten.length * 10} varianten.`);
