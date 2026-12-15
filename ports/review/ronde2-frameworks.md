# Ronde 2 — frameworkpoorten (Vue, Angular, Svelte, Lit, Ember, Alpine, jQuery)

**Werkboom:** `.worktrees/r2-frameworks` · **Branch:** `review2/r2-frameworks`
**Basiscommit:** `6deebc5` ("Apply review findings to the generators")
**Scope:** `ports/vue/**`, `ports/angular/**`, `ports/svelte/**`, `ports/lit/**`,
`ports/ember/**`, `ports/alpine/**`, `ports/jquery/**` (7 × 88 = 616 componenten)
plus dit rapport. Niets anders is gewijzigd: de generator (`ports/tools/`), de kern
(`ports/js/`), de spec (`ports/spec/`), de css en de andere poorten zijn alleen
gelezen. De browsertool is niet gebruikt (een andere agent gebruikt die).

**Werkwijze:** een eigen scanner per bibliotheek over **alle 88 bestanden** (geen
steekproef), met de echte compilers/parsers van het framework, en waar het kon een
echte uitvoering:

| Bibliotheek | Echte compiler/parser | Uitvoering |
| --- | --- | --- |
| Vue | `@vue/compiler-sfc` 3.5.47 (`parse` + `compileScript` + `compileTemplate`, productiemodus met `bindingMetadata` en `prefixIdentifiers`) | render-emulatie van de gecompileerde `render()` met een stub-runtime, inclusief `mergeProps` voor `class`/`$attrs` |
| Angular | `@angular/compiler` 22.3.3 `parseTemplate` met `preserveWhitespaces` true én false | template-AST omgezet naar HTML en met parse5 vergeleken |
| Svelte | `svelte/compiler` 5.61.0, client én server | echte SSR-render met `svelte/server` (88×), plus een tweede render met `className` én `class` |
| Lit | parse5 op de template-literal (met `${…}` als marker, zoals Lit zelf doet) | geen DOM beschikbaar (geen browser/jsdom); statisch |
| Ember | `@glimmer/syntax` 0.97.0 `preprocess` (codemod) + AST-controle | geen Ember-runtime beschikbaar; statisch |
| Alpine | parse5 per fragment; `fragmenten.js` in een VM uitgevoerd; `x-init` met `new Function` gecompileerd | geen browser; galerij statisch |
| jQuery | elke IIFE in een VM uitgevoerd met een jQuery-stub; `maak()` op twee elementen aangeroepen; `bundel.js` eveneens uitgevoerd | geen browser; galerij statisch |
| alle zeven | — | de gedeelde kern (`ports/js/gedrag.js`) op een mini-DOM: namespacing van id's/`for`/`aria`/`name` voor alle 88, met twee exemplaren |

## 1. Commando's en uitslagen

### 1.1 De drie voorgeschreven controles

Werkmap: de worktree-root. De tools staan in de hoofdrepo
(`/data/user/0/com.androidharness.app/files/github-projects/DecaUI-a89fc521/ports/tools/`)
omdat de worktree geen `ports/.tools/node_modules` heeft (gitignored); de inhoud is
dezelfde commit `6deebc5`.

```sh
MAIN=/data/user/0/com.androidharness.app/files/github-projects/DecaUI-a89fc521
PORTS_ROOT="$PWD/ports" node "$MAIN/ports/tools/controleer-syntax.mjs"
# Syntaxcontrole
#   react ok=88  preact ok=88  solid ok=88  vue ok=88  angular ok=88
#   svelte ok=88  lit ok=88  alpine ok=88  jquery ok=88  ember ok=88
# Alle 880 bestanden parsen.                                   exit 0

PORTS_ROOT="$PWD/ports" node "$MAIN/ports/tools/controleer-poorten.mjs"
# Reviewmatrix
#   Vanille 88/0  React 88/0  Preact 88/0  Solid 88/0  Vue 88/0  Angular 88/0
#   Svelte 88/0  Lit 88/0  Alpine 88/0  jQuery 88/0  Ember 88/0  DeepSeek 88/0
#                                                              exit 0

PORTS_ROOT="$PWD/ports" node "$MAIN/ports/tools/vergelijk-markup.mjs"
# Klassenpariteit: alle elf poorten ok
# Alle 88 componenten hebben in alle 11 poorten dezelfde klassen.   exit 0
```

De ronde-1-valkuil is weg: met `PORTS_ROOT="$PWD"` (de worktree-root) geven de drie
tools **dezelfde** uitslagen in plaats van "Alle 0 bestanden parsen" of een ENOENT;
ze vinden `<root>/ports` zelf en falen hard als er niets te controleren valt. Dat is
de fix uit `6deebc5` en is hier opnieuw bevestigd.

`controleer-poorten.mjs` herschrijft `ports/review/matrix.json` (het veld
`gegenereerd`) en `matrix.md`; beide zijn uit een back-up teruggezet. `git status`
is leeg op dit rapport na.

### 1.2 Eigen controles (buiten de commit; `.harness/` is gitignored)

| Script | Wat het doet | Uitslag |
| --- | --- | --- |
| `check-vue.mjs` | SFC-blokken, meta, `defineProps`, `:class`, `$attrs`, `inheritAttrs`, `ref="root"`, hooks, imports; 88× compileScript + compileTemplate; 88 render-emulaties; 88 class-merge- en 88 `$attrs`-proeven; markup vs spec | 88/88 pass; 0 mustache; renders 87× witruimte-only + 1× byte-gelijk |
| `check-angular.mjs` | selector, standalone, `ViewEncapsulation.None`, `host`, `#root`, `@ViewChild(static:true)`, `initialiseer` op de binnenste root, hooks, imports; 176 `parseTemplate`-runs; AST→HTML vs spec; 1 interpolatie; codeblok-entiteiten | 88/88 pass; 0 parsefouten in beide modi; AST-tekst `<pre>` gelijk |
| `check-svelte.mjs` | blokken, `$props()` met `className` én `class`, root-div, `onMount`/`onDestroy`, meta; 88 client- en 176 server-compilaties (syntax + SSR); 88 SSR-renders; klassenproef met beide props | 88/88 pass; 2 bronwaarschuwingen (`href="#"`, BUG-006) |
| `check-lit.mjs` | licht DOM, `extraClass`, `firstUpdated`, `disconnectedCallback`, `customElements`-guard, meta; 88 template-parses; markup vs spec | 88/88 pass |
| `check-ember.mjs` | `.gjs`, modifier met cleanup, `@className`, één root, class-`ConcatStatement`, één modifier-argument, geen mustache in de kinderen, entiteiten; 88 Glimmer-parses; markup vs spec | 88/88 pass; 0 mustache in de kinderen |
| `check-alpine.mjs` | één root, `data-naam`/`data-categorie`, `x-data`, exacte `x-init` (enkelvoudige quotes) + geldige JS; `fragmenten.js` in een VM; 88 fragmenten = 88 bestanden; galerij en laadorde | 88/88 pass; 88 sleutels, 88 kaarten in spec-orde |
| `check-jquery.mjs` | IIFE, `META`, `HTML`, `maak()` met `.each` en `opnieuw(META.id, this)`, plug-inregistratie; 88× uitvoeren in een VM; `maak()` op 2 elementen; `bundel.js` byte-gelijk en uitgevoerd; galerij | 88/88 pass; 88/88 `HTML` byte-gelijk; 2/2 elementen geïnitialiseerd |
| `check-kern.mjs` | de gedeelde kern op een mini-DOM: twee exemplaren per component, idempotentie, 44 componenten zonder gedrag via `initialiseer()` | 0 dubbele id's, 0 kapotte verwijzingen, 0 zonder prefix, 0 niet-idempotent |
| `combine.mjs`, `nesting.mjs`, `risico-spec.mjs` | bestandsaantallen, pre-kolom, tabel, nesting van de spec, inline-witruimte in de spec | 7 × 88 bestanden, 0 extra/ontbrekend; pre op kolom 0; 0 parserreparaties; 12 inline-spaties in de spec, 0 verloren |

**Bewijs dat de gegenereerde bestanden synchroon zijn met de generator:** `ports/`
is naar `.harness/r2/gen/ports` gekopieerd en `node .harness/r2/gen/ports/tools/bouw-poorten.mjs`
is daar gedraaid; `diff -rq` geeft **geen enkel verschil** voor alle tien poorten.
Er is dus geen drift en geen handmatige edit in de 616 bestanden.

## 2. Uitslag per bibliotheek

| Bibliotheek | Bestanden | Structuur | Markup vs canonieke spec | Bijzonderheden |
| --- | ---: | --- | --- | --- |
| Vue 3 | 88/88 | 88/88 | 87× gelijk op witruimte-only, 1× byte-gelijk (`kalender`) | 88 SFC's compileren in productiemodus; `class` + `className` + `$attrs` mergen correct; `<pre>` van `codeblok` byte-gelijk (1357 tekens) |
| Angular | 88/88 | 88/88 | 88× gelijk op witruimte-only | 88× in twee whitespace-modi; `#root` + `@ViewChild(static:true)`; host `display:block` via `.deca-host` (`ports/css/port.css:334`); codeblok `&#123;`/`&#125;` decodeert naar de spec-tekst |
| Svelte 5 | 88/88 | 88/88 | 88× gelijk op witruimte-only (SSR) | 88 SSR-renders; `className` én `class` staan beide op de root; 2 a11y-waarschuwingen uit de bron |
| Lit | 88/88 | 88/88 | 88× gelijk op witruimte-only | licht DOM, `extraClass`, `firstUpdated`, `disconnectedCallback`, 88 unieke `customElements`-registraties |
| Ember | 88/88 | 88/88 | 88× gelijk op witruimte-only | 88 Glimmer-AST's: één root, `class="port-component {{this.className}}"`, `data-deca`, één `levenscyclus`-modifier; geen `{{` in de kinderen |
| Alpine.js | 88/88 | 88/88 | 88× gelijk op witruimte-only | 88 fragmenten, `fragmenten.js` = 88 sleutels gelijk aan de bestanden; `x-init` exact met enkelvoudige quotes en geldige JS; galerij 88 kaarten in spec-orde |
| jQuery | 88/88 | 88/88 | **88× byte-gelijk** (`HTML` === `demonstratie.html`) | 88 plug-ins uitgevoerd; `maak()` initialiseert elk element apart; `bundel.js` byte-gelijk (187.768 B) en in spec-orde; galerij 88 kaarten |

Tellingen: 616/616 componenten pass; 20 componenten hebben samen 32 id's; 44 van de
88 hebben gedrag. Alle zeven poorten dragen dezelfde canonieke markup (op de
framework-syntaxis na); de enige systematische afwijking is witruimte tussen
blokniveau-elementen, die de compilers inkorten (zie §5 en §8).

## 3. Controle per component (88 × 7)

Legenda: **pass** = alle structuur-, meta- en markup-eisen van die poort zijn
gehaald en de markup is gelijk aan de spec na normalisatie van witruimte-only
tekstknopen (en met `<pre>`-inhoud streng vergeleken). **pass†** = de markup is
bovendien byte-voor-byte gelijk aan `demonstratie.html`. Een **fout** zou de
reden in §5 noemen; die is er geen.

| # | id | vue | angular | svelte | lit | ember | alpine | jquery |
| ---: | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `aantal` | pass | pass | pass | pass | pass | pass | pass† |
| 2 | `actiedialoog` | pass | pass | pass | pass | pass | pass | pass† |
| 3 | `adresveld` | pass | pass | pass | pass | pass | pass | pass† |
| 4 | `afbeelding` | pass | pass | pass | pass | pass | pass | pass† |
| 5 | `aftelling` | pass | pass | pass | pass | pass | pass | pass† |
| 6 | `ai-knoppen` | pass | pass | pass | pass | pass | pass | pass† |
| 7 | `ai-statusitem` | pass | pass | pass | pass | pass | pass | pass† |
| 8 | `bannerkaart` | pass | pass | pass | pass | pass | pass | pass† |
| 9 | `bedrag` | pass | pass | pass | pass | pass | pass | pass† |
| 10 | `bedragveld` | pass | pass | pass | pass | pass | pass | pass† |
| 11 | `bestandskiezer` | pass | pass | pass | pass | pass | pass | pass† |
| 12 | `bewaarstatus` | pass | pass | pass | pass | pass | pass | pass† |
| 13 | `briefdocument` | pass | pass | pass | pass | pass | pass | pass† |
| 14 | `bronfilter` | pass | pass | pass | pass | pass | pass | pass† |
| 15 | `codeblok` | pass | pass | pass | pass | pass | pass | pass† |
| 16 | `codeveld` | pass | pass | pass | pass | pass | pass | pass† |
| 17 | `datatabel` | pass | pass | pass | pass | pass | pass | pass† |
| 18 | `datumbereik` | pass | pass | pass | pass | pass | pass | pass† |
| 19 | `datumveld` | pass | pass | pass | pass | pass | pass | pass† |
| 20 | `dialoog` | pass | pass | pass | pass | pass | pass | pass† |
| 21 | `documentviewer` | pass | pass | pass | pass | pass | pass | pass† |
| 22 | `formuliervoet` | pass | pass | pass | pass | pass | pass | pass† |
| 23 | `formulierwerkvlak` | pass | pass | pass | pass | pass | pass | pass† |
| 24 | `gegevenslijst` | pass | pass | pass | pass | pass | pass | pass† |
| 25 | `getalveld` | pass | pass | pass | pass | pass | pass | pass† |
| 26 | `grafiek` | pass | pass | pass | pass | pass | pass | pass† |
| 27 | `handelingregel` | pass | pass | pass | pass | pass | pass | pass† |
| 28 | `herkomstlabel` | pass | pass | pass | pass | pass | pass | pass† |
| 29 | `herstelsleutel` | pass | pass | pass | pass | pass | pass | pass† |
| 30 | `hulp` | pass | pass | pass | pass | pass | pass | pass† |
| 31 | `hulpknop` | pass | pass | pass | pass | pass | pass | pass† |
| 32 | `ibanveld` | pass | pass | pass | pass | pass | pass | pass† |
| 33 | `invoerraster` | pass | pass | pass | pass | pass | pass | pass† |
| 34 | `invoerveld` | pass | pass | pass | pass | pass | pass | pass† |
| 35 | `kaart` | pass | pass | pass | pass | pass | pass | pass† |
| 36 | `kalender` | pass† | pass | pass | pass | pass | pass | pass† |
| 37 | `kbd` | pass | pass | pass | pass | pass | pass | pass† |
| 38 | `kerncijfer` | pass | pass | pass | pass | pass | pass | pass† |
| 39 | `keuzekaarten` | pass | pass | pass | pass | pass | pass | pass† |
| 40 | `keuzelijst` | pass | pass | pass | pass | pass | pass | pass† |
| 41 | `kleurkiezer` | pass | pass | pass | pass | pass | pass | pass† |
| 42 | `kleurveld` | pass | pass | pass | pass | pass | pass | pass† |
| 43 | `knop` | pass | pass | pass | pass | pass | pass | pass† |
| 44 | `knoppengroep` | pass | pass | pass | pass | pass | pass | pass† |
| 45 | `laadindicator` | pass | pass | pass | pass | pass | pass | pass† |
| 46 | `lijstregel` | pass | pass | pass | pass | pass | pass | pass† |
| 47 | `maskerveld` | pass | pass | pass | pass | pass | pass | pass† |
| 48 | `meer-uitleg` | pass | pass | pass | pass | pass | pass | pass† |
| 49 | `melding` | pass | pass | pass | pass | pass | pass | pass† |
| 50 | `paginakop` | pass | pass | pass | pass | pass | pass | pass† |
| 51 | `paginering` | pass | pass | pass | pass | pass | pass | pass† |
| 52 | `percentage` | pass | pass | pass | pass | pass | pass | pass† |
| 53 | `periodekiezer` | pass | pass | pass | pass | pass | pass | pass† |
| 54 | `qr-code` | pass | pass | pass | pass | pass | pass | pass† |
| 55 | `rapportcontainer` | pass | pass | pass | pass | pass | pass | pass† |
| 56 | `reactiedraad` | pass | pass | pass | pass | pass | pass | pass† |
| 57 | `regeltabel` | pass | pass | pass | pass | pass | pass | pass† |
| 58 | `revisiehistorie` | pass | pass | pass | pass | pass | pass | pass† |
| 59 | `schakelaar` | pass | pass | pass | pass | pass | pass | pass† |
| 60 | `sectiekop-met-acties` | pass | pass | pass | pass | pass | pass | pass† |
| 61 | `selectievakje` | pass | pass | pass | pass | pass | pass | pass† |
| 62 | `sleepzones` | pass | pass | pass | pass | pass | pass | pass† |
| 63 | `sorteerbaar` | pass | pass | pass | pass | pass | pass | pass† |
| 64 | `stapper` | pass | pass | pass | pass | pass | pass | pass† |
| 65 | `statusitem` | pass | pass | pass | pass | pass | pass | pass† |
| 66 | `statuslabel` | pass | pass | pass | pass | pass | pass | pass† |
| 67 | `syncstatus` | pass | pass | pass | pass | pass | pass | pass† |
| 68 | `tabel` | pass | pass | pass | pass | pass | pass | pass† |
| 69 | `tabelhulp` | pass | pass | pass | pass | pass | pass | pass† |
| 70 | `takenlijst` | pass | pass | pass | pass | pass | pass | pass† |
| 71 | `terugdraaidialoog` | pass | pass | pass | pass | pass | pass | pass† |
| 72 | `tijdlijn` | pass | pass | pass | pass | pass | pass | pass† |
| 73 | `tijdveld` | pass | pass | pass | pass | pass | pass | pass† |
| 74 | `tipprompt` | pass | pass | pass | pass | pass | pass | pass† |
| 75 | `toestanden` | pass | pass | pass | pass | pass | pass | pass† |
| 76 | `trendlijn` | pass | pass | pass | pass | pass | pass | pass† |
| 77 | `uitklapper` | pass | pass | pass | pass | pass | pass | pass† |
| 78 | `veldfout` | pass | pass | pass | pass | pass | pass | pass† |
| 79 | `veldgroep` | pass | pass | pass | pass | pass | pass | pass† |
| 80 | `velduitleg` | pass | pass | pass | pass | pass | pass | pass† |
| 81 | `verbindingsstatus` | pass | pass | pass | pass | pass | pass | pass† |
| 82 | `vergelijkcode` | pass | pass | pass | pass | pass | pass | pass† |
| 83 | `vingerafdruk` | pass | pass | pass | pass | pass | pass | pass† |
| 84 | `voortgangsbalk` | pass | pass | pass | pass | pass | pass | pass† |
| 85 | `watermerk` | pass | pass | pass | pass | pass | pass | pass† |
| 86 | `wizard` | pass | pass | pass | pass | pass | pass | pass† |
| 87 | `zoekkeuze` | pass | pass | pass | pass | pass | pass | pass† |
| 88 | `zoekveld` | pass | pass | pass | pass | pass | pass | pass† |

## 4. Ronde-1-bevindingen: expliciet opgelost of open

### Vue (`ports/review/vue.md`)

| Bevinding | Status | Bewijs |
| --- | --- | --- |
| V1 codeblok-`<pre>` was geïndenteerd | **opgelost** | render-emulatie: `<pre>`-tekst byte-gelijk aan de spec (1357 tekens), 0 scheve regels |
| V2 `indent()` kende `<pre>` niet | **opgelost (generator)** | `ports/tools/lib/converteer.mjs:208-224` beschermt `<pre>`/`<textarea>` (regel 211); alle zeven poorten hebben de pre op kolom 0 |
| V3 Vue zet `;` achter `style` | **open, cosmetisch** | gedrag van de Vue-runtime (CSSOM); berekende stijl identiek, niet in de poort te fixen |
| V4 gehoiste statische nodes / witruimte | **open, onschadelijk** | 87/88 wijken alleen af in witruimte-only knopen; 0 gevallen waarin een zichtbare spatie tussen inline-buren verdwijnt (12 zulke spaties in de spec, allemaal behouden) |
| V5 interpolatie en accolades | **bevestigd** | 0 mustache in 88 templates; codebloktekst letterlijk gelijk |
| V6 klassen en `$attrs` | **bevestigd** | `mergeProps`-proef: `port-component mijn-knop extern`, `aria-label` doorgegeven, `data-deca` niet overschreven |
| V7 `meta` niet in de barrel | **open, bewust** | `meta` is per SFC geëxporteerd; `index.js` exporteert alleen defaults (README zegt dat niet expliciet) |

### Angular (`ports/review/angular.md`)

| Bevinding | Status | Bewijs |
| --- | --- | --- |
| A1 codeblok-`<pre>` was geïndenteerd | **opgelost** | AST-tekst van `<pre>` gelijk aan de spec, regels op kolom 0 |
| A2 `ElementRef` wees de host aan | **opgelost** | 88/88 `#root` + `@ViewChild("root", { static: true })`; `initialiseer(id, this.root.nativeElement)` |
| A3 host was inline | **opgelost** | `host: { class: "deca-host" }` + `.deca-host { display: block }` (`ports/css/port.css:334-336`) |
| A4 README noemde `index.js`/`meta` | **opgelost** | `index.ts`, `KNOP_META`, 88 exportregels met unieke klasse- en META-namen |
| A5 geen Angular-versieondergrens | **open** | README noemt geen minimum (self-closing SVG-tags vragen Angular ≥ 16) |
| A6 accolades, `@`, attribuutnamen, `viewBox` | **bevestigd** | precies 1 interpolatie per template, 0 parsefouten in beide whitespace-modi, SVG-namen behouden |
| A7 checker is ondiep (geen typecheck) | **open (tooling)** | esbuild stript TS; mijn structurele controle dekt `@Input`/`@ViewChild`/hooks |
| A8 brace-escape alleen in tekst | **latent, ongewijzigd** | 0 accolades in attribuutwaarden in de 88 specs |

### Svelte (`ports/review/svelte.md`)

| Bevinding | Status | Bewijs |
| --- | --- | --- |
| B1 `href="#"`-waarschuwingen | **open (bron, BUG-006)** | 2 waarschuwingen (`hulp`, `paginakop`), terecht niet in de poort gefixt |
| B2 codeblok-`<pre>` was geïndenteerd | **opgelost** | SSR-tekst gelijk aan de spec |
| B3 `class` overschreef de rootklasse | **opgelost** | `$props()` destructureert `className` én `class`; SSR met beide: `port-component mijn-knop extern` |
| B4 checker negeert Svelte-waarschuwingen | **open (tooling)** | `ports/tools/controleer-syntax.mjs:73` bekijkt `warnings` niet |
| B5 `PORTS_ROOT`-vorm | **opgelost (tooling)** | beide vormen geven 88/88; harde fout bij een lege map |
| B6 trailing spatie in de rootklasse | **open, cosmetisch** | `class="port-component  "` bij lege props |

### Lit (`ports/review/lit.md`)

| Bevinding | Status | Bewijs |
| --- | --- | --- |
| L-1 ids niet genamespacet zonder gedrag | **opgelost** | kern namespacet vóór de `gedrag[id]`-controle; mini-DOM: 0 dubbele id's over twee exemplaren, 44 statische componenten via `initialiseer()` |
| L-2 `opruimen` ruimt geen listeners op | **open (kern)** | `ports/js/gedrag.js:1882` wist alleen datasetmarkeringen; `disconnectedCallback` laat timers/luisteraars staan |
| L-3 README beloofde `className` | **opgelost** | README noemt `extraClass`, de native `className` en dat hostattributen niet worden gekopieerd |
| L-4 extra host-element | **open (structureel, onschadelijk)** | Lit rendert in het custom element; er is geen `deca-*`-stijlregel |
| L-5 korte tijd dubbele id's vóór `firstUpdated` | **open (inherent)** | tussen eerste render en de microtask |
| L-6 `PORTS_ROOT` gaf valse groen | **opgelost (tooling)** | zie §1.1 |

### Ember (`ports/review/ember.md`)

| Bevinding | Status | Bewijs |
| --- | --- | --- |
| E-1 ids niet genamespacet | **opgelost** | dezelfde kern; mini-DOM-proef |
| E-2 geen `...attributes` | **open (ontwerp)** | nu gedocumenteerd, maar het README-voorbeeld geeft nog `aria-label` dat stilzwijgend verdwijnt (R2-3) |
| E-3 installatiecommando met komma | **opgelost** | `npm install ember-source ember-modifier` |
| E-4 "Glimmer-template gecompileerd" te sterk | **open (documentatie, buiten scope)** | de checker parse/print met `@glimmer/syntax`, geen Ember-compiler |
| E-5 geen escape voor `{{` | **opgelost** | `escapeTemplateBraces` geldt nu ook voor Ember; codeblok heeft `&#123;`/`&#125;` en de Glimmer-AST decodeert naar precies de spec-tekst; 0 mustache in de kinderen |
| E-6 trailing spatie in de klasselijst | **open, cosmetisch** | `class="port-component "` |
| E-7 modifier-cleanup doet niets met listeners | **open (kern)** | zelfde als L-2; latent |
| E-8 geen dubbele registratie | **bevestigd** | 0 `customElements.define` in `ports/ember` |

### Alpine (`ports/review/alpine.md`)

| Bevinding | Status | Bewijs |
| --- | --- | --- |
| F1 9 statische componenten zonder prefix | **opgelost** | kern + mini-DOM: `adresveld` (3 id's) geprefixt, twee exemplaren 0 dubbel |
| F2 codeblok-`<pre>` had extra spaties | **opgelost** | fragmenttekst gelijk aan de spec |
| F3 README beloofde bestanden/API die er niet zijn | **grotendeels opgelost** | `fragmenten.js`, `data-naam`/`data-categorie`, `helpers.js` + `gedrag.js` + Alpine in de installatie, prefixclaim klopt nu; rest: het gebruiksblok staat in een js-codeblok terwijl het HTML is (cosmetisch) |
| F4 galerij en laadorde | **bevestigd** | 88 kaarten in spec-orde, helpers → gedrag → alpine → fragmenten, `Alpine.initTree(grid)` |
| F5 BUG-006 (`href="#"`) | **open (bron)** | ongewijzigd |

### jQuery (`ports/review/jquery.md`)

| Bevinding | Status | Bewijs |
| --- | --- | --- |
| J1 ids niet genamespacet | **opgelost** | kern + mini-DOM-proef |
| J2 `maak()` initialiseerde alleen het eerste element | **opgelost** | `.each` + `opnieuw(META.id, this)`; VM-proef met 2 elementen: beide markup, klassen en `data-deca`, 2× `opnieuw` met het juiste element |
| J3 README beloofde bestanden/API die er niet zijn | **grotendeels opgelost** | `bundel.js`, `META`, `maak(root, { className })` en per-element-init kloppen nu; rest: codefences omgedraaid en de installatie noemt `helpers.js`/`gedrag.js` niet (R2-2) |
| J4 `bundel.js` exact | **bevestigd** | 187.768 B, byte-gelijk aan de aaneenschakeling, 88 registraties in spec-orde |
| J5 galerij en `$`-beschikbaarheid | **bevestigd** | 88 kaarten, laadorde, `DecaJQuery[id].maak(kaart.find('[data-jq-vak]'))` |
| J6 BUG-006 | **open (bron)** | ongewijzigd |
| J7 `META` en `HTML` exact | **bevestigd** | 88× byte-gelijk aan de spec |

**Samenvattend:** alle blokkerende ronde-1-bevindingen zijn opgelost — V1/V2,
A1/A2/A3/A4, B2/B3/B5, L-1/L-3/L-6, E-1/E-3/E-5, F1/F2/F3 en J1/J2/J3. Wat open
blijft is cosmetisch (V3, B6, E-6), latent (L-2, L-5, E-7, A8), documentatie
(A5/A7, E-2/E-4, R2-1…R2-4) of een bronfout (B1/F5/J6, BUG-006). Niets daarvan
maakt een van de 616 bestanden onjuist.

## 5. Nieuwe bevindingen in ronde 2

Alle nieuwe punten zijn systemisch (generator, kern of tooling) of cosmetisch; er is
geen defect in de 616 poortbestanden zelf gevonden. De 44 gedragscomponenten zijn
niet uitgevoerd (zie §8), dus een gedragsdefect in de kern valt buiten dit oordeel.

| # | Ernst | Locatie | Bevinding |
| --- | --- | --- | --- |
| **R2-1** | laag (documentatie, systemisch) | `ports/tools/bouw-poorten.mjs:754` | De Svelte-README zegt dat `className` en overige props via `{...rest}` op de root komen, maar de component accepteert sinds de ronde-1-fix ook `class` en zet dat óók op de root — en het README-voorbeeld gebruikt juist `class`. De tekst noemt `class` niet. |
| **R2-2** | laag (documentatie, systemisch) | `ports/tools/bouw-poorten.mjs:780-783` + `leesmij`-installatie | In de jQuery-README staan de twee codefences omgedraaid (een `js`-fence met `<script src="bundel.js">` en een `html`-fence met `$('.doel').decaKnop(...)`) en de installatie zegt alleen "laad jQuery vóór `bundel.js`". Zonder `ports/js/helpers.js` en `ports/js/gedrag.js` doet de plug-in **stil** niets (`if (window.DecaGedrag)`); de kernel staat alleen onder "Gedrag en beperkingen". |
| **R2-3** | laag (documentatie, systemisch) | `ports/tools/bouw-poorten.mjs:792` vs `:795` | Het Ember-voorbeeld geeft `aria-label="Boeken"` mee, terwijl dezelfde README zegt dat er bewust geen `...attributes` is: dat attribuut verdwijnt dus stilzwijgend. Het voorbeeld wekt de indruk dat het werkt. |
| **R2-4** | laag (documentatie, systemisch) | `leesmij`-installatie (`:807-812`) | Geen minimumversies: Angular ≥ 16 (self-closing SVG-tags en `standalone`) en Ember met `ember-template-imports` ≥ 4 / class-body-`<template>` (Ember 5.x). Een consument op een oudere versie krijgt een compileerfout zonder waarschuwing vooraf. |
| **R2-5** | cosmetisch (systemisch) | `ports/tools/bouw-poorten.mjs:350`, `:661` | Svelte levert `class="port-component  "` (twee spaties) en Ember `class="port-component "` bij een lege `className`. Ongeldig is het niet; het staat in 176 roots. |
| **R2-6** | laag (tooling) | `ports/tools/controleer-syntax.mjs:73` | De officiële syntaxcontrole negeert `warnings` van de Svelte-compiler: de twee echte `a11y_invalid_attribute`-waarschuwingen (`hulp`, `paginakop`) komen in de officiële run niet boven. Ook is er geen Angular-typecheck (A7). |
| **R2-7** | laag (kern, latent) | `ports/js/gedrag.js:1882` | `opruimen()` verwijdert nog steeds alleen `data-deca-*`; het houdt nu wel luisteraars bij (zodat herinitialiseren geen dubbele handlers geeft — proef: 0), maar een losgekoppeld element met een interval blijft tikken. `disconnectedCallback` (Lit) en de Ember-cleanup beloven dus meer dan de kern doet. |
| **R2-8** | cosmetisch (runtime) | Vue-runtime | Vue zet in een echte browser een afsluitende `;` achter `style`-attributen (V3). Berekende stijl identiek; buiten de poort te fixen noch te meten zonder browser. |
| **R2-9** | proces | `ports/tools/vergelijk-markup.mjs` | De officiële markupcontrole vergelijkt alleen klassen. Tags, attributen, tekst en `<pre>`-inhoud zijn in deze ronde met eigen scanners gedekt (zoals in ronde 1); de officiële tool blijft dat gat houden. |

## 6. Fixes

**Geen lokale fixes.** De 616 bestanden zijn byte-voor-byte gelijk aan een verse
run van `ports/tools/bouw-poorten.mjs` (proef in §1.2), dus elke handmatige
correctie in `ports/vue`, `ports/angular`, `ports/svelte`, `ports/lit`,
`ports/ember`, `ports/alpine` of `ports/jquery` zou bij de volgende generatie
verdwijnen en de poort laten afwijken van de generator. Alle punten die overblijven
(R2-1…R2-9) zitten in de generator, de kern of de tooling en zijn hierboven met
regelnummer en bewijs vastgelegd; `ports/tools/`, `ports/js/` en `ports/spec/`
vallen buiten deze opdracht.

Er is dus ook niets te repareren in de zeven mappen: 616/616 componenten halen alle
gecontroleerde eisen, inclusief de eisen die ronde 1 nog niet haalde.

## 7. Systemische punten (niet gewijzigd, buiten scope)

1. **README-teksten** (R2-1 t/m R2-4): `leesmij()` in `ports/tools/bouw-poorten.mjs:694-855`.
   Voorstel: `class` bij Svelte noemen, de jQuery-fences omdraaien en `helpers.js` +
   `gedrag.js` in de installatie zetten, het Ember-voorbeeld zonder `aria-label`
   (of met een expliciete noot), en minimumversies opnemen.
2. **Trailing spaties in de rootklasse** (R2-5): `bouw-poorten.mjs:350` en `:661`.
3. **Kern-lifecycle** (R2-7): `opruimen()` in `ports/js/gedrag.js:1882` zou de
   bijgehouden luisteraars en timers moeten verwijderen; dan klopt de belofte van
   `disconnectedCallback` en de Ember-cleanup.
4. **Checkers** (R2-6/R2-9): Svelte-waarschuwingen als fout tellen (of allowlisten),
   een Angular-typecheck toevoegen, en `vergelijk-markup.mjs` ook tags, attributen
   en tekst laten vergelijken.
5. **`ports/README.md:37`** zegt nog "Glimmer-template gecompileerd" (E-4); dat is
   parse + print, geen Ember-compiler.
6. **Bronfout BUG-006** (`href="#"` in `hulp` en `paginakop`) staat nog in de
   canonieke markup en daarmee in alle zeven poorten; dat is een showcasefout, geen
   poortfout.

## 8. Restrisico's en onverifieerd

- **Geen browser in deze ronde.** Vue is geevalueerd via de gecompileerde
  `render()` met een stub-runtime en Svelte via echte SSR; Angular, Lit, Ember,
  Alpine en jQuery zijn niet gemount. Voor jQuery en Alpine is de **module-scope**
  wel uitgevoerd (VM): `maak()` is echt aangeroepen en de `x-init`-expressie is
  gecompileerd. De galerij en de interactie zijn niet in een browser gedraaid.
  **Visuele gelijkheid en interactie zijn onverifieerd.**
- **Gedrag niet uitgevoerd.** Van de 44 gedragscomponenten is alleen de
  namespacing (kern) uitgevoerd, niet de klik-/toetsfuncties. Die zitten in
  `ports/js/gedrag.js` en zijn in ronde 1 (kernreview) bekeken; hier niet opnieuw.
- **Angular zonder typecheck.** Geen `@angular/core`-typings en geen `tsc`; de
  vorm is structureel (esbuild + AST) gecontroleerd, niet door de TypeScript-compiler.
- **Ember zonder runtime.** Geen `ember-source`; de `.gjs`-vorm, de modifier en de
  AST zijn bewezen, de mount/teardown-volgorde niet. De class-body-`<template>`-vorm
  vraagt `ember-template-imports` ≥ 4.
- **Lit zonder DOM.** Licht DOM, `extraClass`, `firstUpdated` en de registratie zijn
  statisch bewezen; het echte renderen in een browser is in ronde 1 gedaan en hier
  niet herhaald.
- **Witruimte.** De compilers korten witruimte-only tekstknopen in: 87/88 bij Vue,
  88/88 bij de andere vijf template-poorten. Alleen witruimte tussen twee
  **inline**-buren in een niet-flex/grid-ouder zou zichtbaar kunnen zijn; de spec
  heeft 12 zulke gevallen (10 in `codeblok`, 2 in `lijstregel`) en **geen enkele
  poort laat er daarvan een vallen**. De rest is witruimte tussen blokniveau-elementen.
- **`<pre>`-bronvormen verschillen, de tekst niet.** Angular, Svelte en Ember dragen
  `&#123;`/`&#125;` (bron 1377 vs 1357 tekens) en jQuery draagt JS-escapes
  (1431 tekens); de **gedecodeerde** tekst is in alle zeven poorten gelijk aan de
  spec (byte-gelijk bij Vue/Lit/Alpine/jQuery, AST/SSR/DOM-gelijk bij de andere).
- **`matrix.json`/`matrix.md`** zijn door `controleer-poorten.mjs` herschreven en
  daarna teruggezet; de `bytes`-velden kunnen daardoor één run achterlopen (zoals in
  ronde 1). De status (`pass`) verandert niet.
- **Twee instanties op één pagina** is voor de namespacing bewezen op een mini-DOM,
  niet in een echte browser met de echte kernelscripts.

## 9. Oordeel

De zeven poorten zijn na de generatorfix van `6deebc5` in orde: alle 616
componenten (7 × 88) halen de structuur-, metadata- en markupeisen van hun
framework, de markup is gelijk aan de canonieke spec (byte-gelijk waar het formaat
dat toelaat, anders alleen witruimte tussen blokken), de `<pre>` van `codeblok`
staat op kolom 0, de Angular-host is een blok met de initialisatie op de binnenste
root, Svelte accepteert `class` én `className`, Ember escapet accolades, Alpine
quoteert `x-init` correct en jQuery initialiseert elk element. De drie
voorgeschreven controles slagen, en de blokkerende ronde-1-bevindingen zijn alle
opgelost. Wat overblijft is documentatie, cosmetische ruis en latente
kern-/toolingpunten, met regelnummer en bewijs in §5 en §7.

**satisfied: ja**
