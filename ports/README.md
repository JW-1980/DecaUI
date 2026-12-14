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

| Doel | Componenten | Vorm | Status na de review |
| --- | ---: | --- | --- |
| Vanille JS/CSS | 88 | één script per component + galerij | jsdom 31.3.0: 88/88 gemount, 44 met gedrag, 0 fouten |
| React 19 | 88 | functiecomponenten + hooks | linkedom: 88/88 gemount (StrictMode), één initialisatie per instantie |
| Preact | 88 | hooks via `preact/hooks` | linkedom: 88/88 gemount; SSR-markup gelijk op de data-attributen na |
| SolidJS | 88 | `splitProps` + `onMount` | JSX geparseerd; markup in de WebView vergeleken (8 componenten); Solid-runtime niet gedraaid |
| Vue 3 | 88 | SFC met `<script setup>` | SFC gecompileerd; render met een stub-runtime vergeleken |
| Angular | 88 | standalone component, inline template | TS + Angular-template gecompileerd en als AST vergeleken; geen runtime |
| Svelte 5 | 88 | runes + `onMount` | gecompileerd en server-side gerenderd: 88/88; `onMount` niet gedraaid |
| Lit | 88 | `LitElement`, licht DOM | in een WebView-testpagina gemount: 88/88, 44 met gedrag bediend |
| Alpine.js | 88 | HTML-fragmenten met `x-init` | parse5 + structuurcontrole; geen runtime-mount in de review |
| jQuery | 88 | plug-in per component + bundel | esbuild + bytecontrole van de bundel; geen runtime-mount in de review |
| Ember Octane | 88 | `.gjs` + `ember-modifier` | JS + Glimmer-template gecompileerd; geen Ember-runtime |
| DeepSeek | 880 varianten | 5 neumorfismen + 5 voorwerpen per component | in de browser: 880/880 varianten gerenderd en gemeten |

Samen: **968 componentbestanden** (88 × 11) en **880 varianten**. De
reviewmatrix telt twaalf doelen — de elf poorten plus DeepSeek — en dus
**1056 cellen** (88 × 12).

De omgeving verschilt per doel: jsdom (vanille), linkedom (React en Preact),
een WebView-testpagina (Lit; Solid en Svelte zijn daar met 8 componenten
vergeleken) en de browser (DeepSeek). Vue, Angular, Svelte, Solid en Ember zijn
gecompileerd; alleen Svelte is daarnaast server-side gerenderd, en Vue is
bovendien met een stub-runtime gerenderd. Van geen enkel doel zijn screenshots
of pixelvergelijkingen gemaakt, dus layout, animaties en visuele gelijkheid
blijven onverifieerd. De runtimecijfers komen uit de review van ronde 1; de
automatische controles zijn in ronde 2 opnieuw gedraaid met dezelfde uitslag.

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

De spec staat in de repository; alleen `bouw-spec.mjs` en `bouw-css.mjs` lezen
de showcase. `bouw-demos.mjs` heeft de esbuild-, React- en Lit-pakketten uit
`ports/.tools/` nodig.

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
`review/kern.md`; de ronde-2-controle van deze documentatie staat in
`review/ronde2-docs.md`.

## Controleren

```sh
node tools/controleer-bron.mjs      # 225 showcase-bestanden nog ongewijzigd
node tools/controleer-syntax.mjs    # 880 frameworkbestanden (10 × 88) met echte parsers
node tools/controleer-poorten.mjs   # 1056 reviewcellen → review/matrix.md
node tools/vergelijk-markup.mjs     # klassenpariteit per component per poort
```

De vier scripts zoeken de ports-map via `PORTS_ROOT`; zonder die variabele
nemen ze `ports/` van de map waarin het script staat (twee niveaus omhoog).
`PORTS_ROOT` mag zowel de ports-map als de repo-root zijn: staat er geen
`spec/componenten` in, dan kijken de controles in `<PORTS_ROOT>/ports`.
Ontbreekt de spec dan nog, dan stoppen ze met een fout in plaats van nul
bestanden te melden.

Vanuit een git-worktree gelden twee extra regels:

- `showcase/` is gitignored en staat alleen in de hoofdwerkmap.
  `controleer-bron.mjs` leest `<repo>/showcase` en
  `<repo>/ports/spec/bron-hashes.json`; draai daarom de kopie uit de
  hoofdwerkmap: `node /pad/naar/hoofdmap/ports/tools/controleer-bron.mjs`.
- De compilerpakketten staan alleen in `<hoofdmap>/ports/.tools/` (gitignored,
  niet in de repository). Draai de controles dus ook uit de hoofdwerkmap, met
  `PORTS_ROOT="$PWD/ports"`; de kopie van het script in de worktree zoekt
  `<worktree>/ports/.tools/` en faalt met `MODULE_NOT_FOUND`.

Ontbreken de pakketten, installeer ze dan in de hoofdwerkmap:
`npm install --prefix ports/.tools esbuild @vue/compiler-sfc svelte @angular/compiler @glimmer/syntax parse5 react react-dom lit`.

`controleer-syntax.mjs` gebruikt esbuild, `@vue/compiler-sfc`, de
Svelte-compiler, `@angular/compiler`, `@glimmer/syntax` en parse5;
`bouw-demos.mjs` gebruikt esbuild met React en Lit.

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
  zijn levenscyclus gestart. React en Preact gebruiken een ref-guard voor
  StrictMode; de andere frameworks starten in hun eigen mount-hook. Dit is
  bewust gekozen boven 880 keer handmatig state-management, en staat per
  bestand uitgelegd.
- Alle tien frameworkpoorten zijn met echte parsers of compilers gecontroleerd:
  esbuild (JSX/TS), `@vue/compiler-sfc`, de Svelte-compiler,
  `@angular/compiler`, `@glimmer/syntax` en parse5. Daarnaast zijn vanille
  (jsdom), React en Preact (linkedom), Lit (WebView-testpagina) en DeepSeek
  (browser) runtime gemount; Solid en Svelte zijn in de WebView met 8
  componenten vergeleken. Alpine en jQuery zijn alleen statisch gecontroleerd.
  Van geen enkel doel zijn screenshots of pixelvergelijkingen gemaakt, dus
  visueel gedrag, layout en animaties blijven onverifieerd.
- De showcase is de bron van waarheid. Zie `BUGS.md` voor fouten die daar zijn
  gevonden; de poorten lossen sommige daarvan lokaal op (bijvoorbeeld
  `.alleen-lezer` en id-namespacing), zonder de bron te wijzigen.

## Review

`review/matrix.md` bevat alle 88 × 12 cellen met de automatische controles.
Daarnaast schrijft elke reviewagent een `review/<lib>.md` met het oordeel en de
resterende punten; alle twaalf doelen hebben zo'n bestand. In ronde 1 staan
Alpine en jQuery op `satisfied: nee`: hun blokkade was de kernfout die in
`6deebc5` is gerepareerd, maar de herbeoordeling in ronde 2 moet dat nog
bevestigen. Zie `review/README.md`; de review van de kern, de
vanille-referentie en het bugrapport staat in `review/kern.md`,
`review/vanille.md` en `review/bugs.md`.
