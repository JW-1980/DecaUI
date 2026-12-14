# DecaUI-poorten

Alle **88 gestandaardiseerde DecaUI-componenten**, opnieuw gebouwd in platte
JavaScript en CSS en in **tien frontendbibliotheken**. Daarnaast een
DeepSeek-lab met **5 Sun-Neumorphism-varianten** en **5 echte-voorwerpvarianten
per component** (880 varianten).

De originele showcase in `showcase/` is **niet gewijzigd**. Van alle 225
bronbestanden is een SHA-256 vastgelegd; `node tools/controleer-bron.mjs`
bewijst dat.

## Snel kijken

```sh
cd ports
python3 -m http.server 8777
```

- Hub: <http://localhost:8777/index.html>
- Vanille-referentie: <http://localhost:8777/vanille/index.html>
- DeepSeek-lab: <http://localhost:8777/deepseek/index.html>

## Wat er ligt

| Doel | Componenten | Vorm | Status |
| --- | ---: | --- | --- |
| Vanille JS/CSS | 88 | één script per component + galerij | in jsdom gemount: 88/88, 44 met gedrag, 0 fouten |
| React 19 | 88 | functiecomponenten + hooks | in jsdom gemount (StrictMode): 88/88 |
| Preact | 88 | hooks via `preact/hooks` | syntax geparseerd |
| SolidJS | 88 | `splitProps` + `onMount` | syntax geparseerd |
| Vue 3 | 88 | SFC met `<script setup>` | SFC gecompileerd |
| Angular | 88 | standalone component, inline template | TS + Angular-template gecompileerd |
| Svelte 5 | 88 | runes + `onMount` | Svelte-compiler |
| Lit | 88 | `LitElement`, licht DOM | in jsdom gemount: 88/88 |
| Alpine.js | 88 | HTML-fragmenten met `x-init` | in jsdom gemount: 88/88 |
| jQuery | 88 | plug-in per component + bundel | in jsdom gemount: 88/88 |
| Ember Octane | 88 | `.gjs` + `ember-modifier` | JS + Glimmer-template gecompileerd |
| DeepSeek | 880 varianten | 5 neumorfismen + 5 voorwerpen per component | in jsdom: 5 + 5 voor de geteste component; 88 × 10 in de data |

Samen: **968 poortbestanden** (88 × 11) en **880 varianten**.

De kolom "Status" komt uit de bouwcontrole: **jsdom** voor de runtime en echte
compilers voor de rest. De tweede reviewronde heeft de vijf draaiende poorten
(vanille, React, Lit, Alpine, jQuery) daarnaast in een **echte browser** gemeten
— zie `review/ronde2-kern.md`. Daarmee zijn mount, aantal geïnitialiseerde
componenten, prefixen en consolefouten meetbaar; layout, animaties en visuele
gelijkheid niet.

## Hoe het werkt

```
showcase/                  ← alleen gelezen
   ↓ bouw-spec.mjs
ports/spec/                ← canonieke markup, init, metadata, bronhashes
   ↓
ports/vanille/             ← referentiepoort
ports/<tien frameworks>/   ← frameworkpoorten
ports/deepseek/            ← 880 varianten
```

- **Spec** — `tools/bouw-spec.mjs` leest de 88 demo's en de immersive metadata
  uit de showcase en schrijft `spec/componenten/<id>.json`. De demo-markup is
  de canonieke presentatie; de init-functie is het gedrag.
- **Gedragskern** — `tools/gedrag-kern.js` is het sjabloon; `tools/bouw-gedrag.mjs`
  vult het met de 44 init-functies tot `js/gedrag.js`. De kern geeft elk component
  een prefix voor id's, `for`/`aria`-verwijzingen en formuliernamen — ook de 44
  componenten zonder init-functie — zodat meerdere exemplaren op één pagina
  kunnen staan. Ze houdt init-luisteraars bij, zodat opnieuw initialiseren geen
  dubbele handlers oplevert.
- **Poorten** — `tools/bouw-poorten.mjs` genereert per framework een eigen
  component: JSX met hooks, een Vue-SFC, een Angular-standalone component, een
  Svelte 5-component, een LitElement, een Alpine-fragment, een jQuery-plug-in of
  een Ember `.gjs`. De HTML wordt per doel omgezet (JSX-attributen,
  stijlobjecten, sjabloonaccolades, template-literals).
- **DeepSeek** — `tools/bouw-deepseek.mjs` bouwt de labpagina uit
  `deepseek/objecten.json` (88 × 5 voorwerpnamen) en vijf behandelingen in
  `deepseek/deepseek.css`.

## Opnieuw genereren

De spec staat in de repository; de generatoren hebben de showcase nodig.

```sh
node tools/bouw-spec.mjs        # showcase → spec (vereist showcase/)
node tools/bouw-css.mjs         # styling kopiëren
node tools/bouw-gedrag.mjs      # gedragskern
node tools/bouw-vanille.mjs     # vanille-poort + galerij
node tools/bouw-poorten.mjs     # tien frameworks
node tools/bouw-deepseek.mjs    # variantenlab
node tools/bouw-demos.mjs       # React- en Lit-demo's bundelen
```

De reviewfixes van december 2026 zitten in het sjabloon `tools/gedrag-kern.js`:
prefix-normalisatie, naamgeving van componenten zonder gedrag, luisteraaropruiming
en foutdetail. `bouw-gedrag.mjs` maakt daar `js/gedrag.js` van; de React- en
Lit-bundels worden daarna met `bouw-demos.mjs` opnieuw gemaakt. Zie
`review/kern.md` en `review/ronde2-kern.md`.

## Controleren

```sh
node tools/controleer-bron.mjs      # showcase nog steeds ongewijzigd
node tools/controleer-syntax.mjs    # 880 bestanden met echte parsers
node tools/controleer-poorten.mjs   # 1056 reviewcellen → review/matrix.md
node tools/vergelijk-markup.mjs     # klassenpariteit per component per poort
```

`PORTS_ROOT` mag naar de **ports-map** of naar de **repo-root** wijzen; de
controles herkennen beide en stoppen met exit 2 als ze geen `spec/componenten`
vinden. Vanuit een git-worktree is dit de vorm:

```sh
PORTS_ROOT="$PWD/ports" node /pad/naar/ports/tools/controleer-syntax.mjs
```

Zonder `PORTS_ROOT` gebruiken de controles de ports-map van de checkout waarin
het script zelf staat. De npm-hulppakketten voor de compilers staan in
`ports/.tools/` en zijn niet in de repository opgenomen; een verse worktree
leent de scripts dus van de hoofdwerkmap en zet `PORTS_ROOT` op zijn eigen
`ports/`.

`controleer-syntax.mjs` gebruikt esbuild, `@vue/compiler-sfc`, de
Svelte-compiler, `@angular/compiler`, `@glimmer/syntax` en parse5. De
hulppakketten staan in `ports/.tools/` (niet in de repository).

## DeepSeek-varianten

- **Sun Neumorphism** — vijf behandelingen: Zonverhoogd, Zonverdiept, Dubbele
  inkeping, Zonklei en Zonring. Ze overschrijven de DecaUI-tokens binnen de
  variantkaart en geven knoppen, velden, kaarten en schakelaars zachte
  buiten- en binnenschaduwen.
- **Echte voorwerpen** — vijf materialen: geborsteld metaal, papier en inkt,
  gelakt hout, geweven textiel en geglazuurd keramiek. Elk materiaal heeft per
  component een eigen voorwerpnaam (knop → deurbel, stempel,
  rekenmachinetoets, drukknoop, lichtschakelaar). De materialen zijn echte
  frames met schroeven, papiervezels, houtnerf, stiksel of glazuur.

De varianten zijn nieuwe skins; markup en gedrag blijven die van de poort.

## Beperkingen (eerlijk)

- De poorten zijn **presentatiepoorten**: ze renderen het canonieke voorbeeld
  van elk component, inclusief de vaste inhoud. Er is geen prop-API voor alle
  varianten van de bronbibliotheek; de klassen en attributen zijn wel
  één-op-één overgenomen.
- Het gedrag is de oorspronkelijke imperatieve initialisatie, per framework in
  zijn levenscyclus gestart. React gebruikt een ref-guard voor StrictMode; de
  andere frameworks starten in hun eigen mount-hook. Dit is bewust gekozen
  boven 880 keer handmatig state-management, en staat per bestand uitgelegd.
- De frameworks met een compiler (Vue, Angular, Svelte, Solid, Preact, Ember)
  zijn **syntax-gecontroleerd met de echte compiler**. React, Lit, Alpine,
  jQuery en vanille zijn in jsdom gemount (88/88, 0 consolefouten) en in de
  tweede reviewronde opnieuw in een echte browser gemeten: per poort 88 roots,
  44 met gedrag, 44 zonder, 0 fouten en unieke prefixen (zie
  `review/ronde2-kern.md`). Layout, animaties en pixelgelijkheid zijn nog
  steeds niet gemeten.
- De showcase is de bron van waarheid. Zie `BUGS.md` voor fouten die daar zijn
  gevonden; de poorten lossen sommige daarvan lokaal op (bijvoorbeeld
  `.alleen-lezer` en id-namespacing), zonder de bron te wijzigen.

## Review

`review/matrix.md` bevat alle 88 × 12 cellen met de automatische controles.
Daarnaast schrijven reviewagents per doel een `review/<lib>.md` met hun oordeel
en de resterende punten. Zie `review/README.md`; de review van de kern, de
vanille-referentie en het bugrapport staat in `review/kern.md`,
`review/vanille.md` en `review/bugs.md`.
