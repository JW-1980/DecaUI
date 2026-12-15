# Vue 3-poort — sceptische review

**Werkruimte:** `.worktrees/vue-angular`, branch `review/vue-angular`
**Scope:** `ports/vue/componenten/*.vue` (88 bestanden), `ports/vue/index.js`,
`ports/vue/README.md`. Niets buiten `ports/vue`, `ports/angular` en
`ports/review/vue.md` is gewijzigd.

## Werkwijze

1. **Bron gelezen:** `ports/README.md`, `ports/BUGS.md`,
   `ports/tools/bouw-poorten.mjs` (Vue-sectie r. 198-248), `ports/js/index.mjs`,
   `ports/js/gedrag.js` (initialiseer/opruimen/namespaceer, r. 1756-1796) en
   `ports/css/port.css`. Steekproef volledig gelezen: `Knop.vue`,
   `Codeblok.vue`, `Dialoog.vue`, `Keuzekaarten.vue`, `Wizard.vue`.
2. **Statische controle van alle 88 bestanden** met een eigen scanner: blokorde
   (`<script>` meta → `<template>` → `<script setup>`), `defineOptions({ inheritAttrs: false })`,
   `defineProps({ className })`, `:class="className"`, `v-bind="$attrs"`,
   `ref="root"`, `data-deca="<id>"`, `onMounted`/`onBeforeUnmount`,
   importgebruik (geen ongebruikte imports), `initialiseer`/`opruimen` met
   dezelfde id, en de meta-export tegenover de spec.
3. **Echte compilers:** `@vue/compiler-sfc` `parse` + `compileScript` +
   `compileTemplate` met `bindingMetadata` en `prefixIdentifiers: true`
   (dus de productiemodus van een Vite-build, niet de losse `with`-variant).
4. **Render-emulatie:** de gecompileerde `render()` van alle 88 componenten is
   met een stub-runtime (`createElementVNode`, `createElementBlock`,
   `createStaticVNode`, `mergeProps`, `createTextVNode`) uitgevoerd en de
   resulterende boom is met parse5 vergeleken met `ports/spec/componenten/<id>.json`.
   Dat controleert klassen, attributen, tekst en de root, zonder browser.

## Commando's en resultaten

De opdracht schreef `PORTS_ROOT="$PWD"` voor, met `.worktrees/vue-angular` als
werkmap. Dat is **fout**: de scripts zetten `PORTS_ROOT` direct vooraan
(`path.join(portsRoot, 'spec', 'componenten')`), dus `$PWD` moet de
`ports`-map zijn. Met `$PWD` op de worktree-root gebeurt dit:

```sh
PORTS_ROOT="$PWD" node .../ports/tools/controleer-syntax.mjs
# Syntaxcontrole
# Alle 0 bestanden parsen.        ← exit 0, maar er is NIETS gecontroleerd
PORTS_ROOT="$PWD" node .../ports/tools/controleer-poorten.mjs
# ENOENT ... .worktrees/vue-angular/spec/componenten        (exit 1)
PORTS_ROOT="$PWD" node .../ports/tools/vergelijk-markup.mjs
# ENOENT ... .worktrees/vue-angular/spec/componenten        (exit 1)
```

De syntaxcontrole slaat een ontbrekende componentenmap stil over
(`controleer-syntax.mjs` r. 34-37) en meldt "Alle 0 bestanden parsen" als
succes. Dat is een **gevaarlijke valse groen** in de reviewprocedure, geen
poortdefect; `ports/tools/` is niet gewijzigd (buiten scope).

Correcte aanroep, met dezelfde werkmap:

```sh
PORTS_ROOT="$PWD/ports" node .../ports/tools/controleer-syntax.mjs
# react 88/0, preact 88/0, solid 88/0, vue ok=88 fout=0, angular ok=88 fout=0,
# svelte 88/0, lit 88/0, alpine 88/0, jquery 88/0, ember 88/0
# "Alle 880 bestanden parsen."  exit 0

PORTS_ROOT="$PWD/ports" node .../ports/tools/controleer-poorten.mjs
# Vue 3 pass=88 fail=0 (alle twaalf doelen 88/0)  exit 0

PORTS_ROOT="$PWD/ports" node .../ports/tools/vergelijk-markup.mjs
# vue ok, angular ok, alle 11 poorten ok
# "Alle 88 componenten hebben in alle 11 poorten dezelfde klassen."  exit 0
```

`controleer-poorten.mjs` herschrijft `ports/review/matrix.json`; dat verschilde
alleen in het veld `gegenereerd` (tijdstempel) en is teruggezet, zodat de commit
alleen de reviewbestanden en de twee fixes bevat.

Aanvullende controles (eigen scanner, niet meegecommit):

| Controle | Uitkomst |
| --- | --- |
| bestanden vs spec-ids | 88/88 Vue, 88/88 Angular, 0 extra |
| blokorde + meta + inheritAttrs + props + refs + hooks | 88/88 pass, 0 afwijkingen |
| ongebruikte imports | 0 van 5 imports per bestand |
| SFC-compilatie (setupscript + template, productiemodus) | 88/88, 0 fouten |
| render-emulatie zonder fout | 88/88 |
| rootklasse zonder `className` | 88/88 exact `port-component` |
| rootklasse met `className="mijn-knop"` | 88/88 `port-component mijn-knop` |
| rootklasse met `class="extern"` via `$attrs` | 88/88 `port-component extern` |
| `aria-label` via `$attrs` doorgelaten | 88/88 |
| `data-deca` == component-id | 88/88 |
| markup gelijk aan spec (na witruimte/`;`-normalisatie) | 88/88 |
| meta gelijk aan spec (8 velden) + `heeftGedrag` | 88/88, 44 met gedrag |
| index.js-exportregels / dubbele namen | 88 / 0 |

## Bevindingen

### V1 — `Codeblok.vue`: witruimte binnen `<pre>` wijkt af (gefixt)

`ports/vue/componenten/Codeblok.vue:19-27`. De generator zet elke regel van de
demo-markup op vier extra spaties (`indent()` in
`ports/tools/lib/converteer.mjs:191-197`, aangeroepen in
`ports/tools/bouw-poorten.mjs:213`). Binnen `<pre>` is die witruimte
betekenisvol: de canonieke spec heeft de regels 2-9 op kolom 0, de poort zette
er vier spaties voor. Gemeten met parse5 op de tekst van de `<pre>`:
canon 190 tekens, poort 190 + 8×4 tekens, eerste verschil `"2"` tegen
`"    2"`.

**Fix:** de leidende witruimte van de acht `pre`-regels verwijderd. Na de fix is
de `<pre>`-tekst byte-voor-byte gelijk aan de spec (190 == 190, alle regels
gelijk). Dit is een lokale fix in het gegenereerde bestand; de **systemische
oorzaak** staat in `indent()`, dat geen `<pre>`/`<textarea>` kent. Regenereren
met `node tools/bouw-poorten.mjs` zet de fout terug — dat is gedocumenteerd in
V2 en bewust niet in de generator gerepareerd.

### V2 — Systemisch: `indent()` is niet witruimtebewust (niet gefixt)

`ports/tools/lib/converteer.mjs:191-197` doet `pad + regel.trimStart()` op elke
regel. Voor gewone HTML is dat onschadelijk, binnen `<pre>` (en een toekomstige
`<textarea>`, `<code>`, `white-space: pre`-blok) niet. Alleen `codeblok` heeft
momenteel een `<pre>`; de andere 87 componenten zijn niet geraakt. Aanbeveling
voor de generator (buiten deze review): regels binnen een `pre`/`textarea`-scope
niet indenten.

### V3 — Systemisch: Vue herschrijft `style`-attributen (cosmetisch, niet gefixt)

Vue parseert statische `style`-attributen naar een object en zet ze via de
CSSOM terug; het resulterende attribuut krijgt een afsluitende `;`. Gemeten in
de render-emulatie bij `ibanveld`, `kleurveld` en `zoekveld`, bijvoorbeeld
`style="font-family:var(--d-mono);letter-spacing:.06em"` (spec) tegen
`style="font-family:var(--d-mono);letter-spacing:.06em;"` (poort). De
berekende stijl is identiek; geen fix nodig, wel eerlijk om te noemen.

### V4 — 71 van 88 componenten worden als gehoistte statische node gerenderd

Voor 71 componenten stringifyt de compiler de demo-markup tot
`createStaticVNode(...)`; die wordt bij mount via `innerHTML` geplaatst. Dat is
hier juist goed: de browser parseert dan precies zoals de showcase dat doet
(entiteiten, `viewBox`-casing, self-closing `<path/>`). Neveneffect: de
compiler laat witruimte-only tekstknopen tussen blokken vallen (gemeten bij
`aantal`, `aftelling`, `dialoog`, `knop`, …) en zet `style` om (V3). Voor
flex/grid-demo's verandert dat de weergave niet; bij inline-buren zou het in
theorie één spatie kunnen schelen. Niet visueel geverifieerd (zie Restrisico's).

### V5 — Interpolatie en accolades in tekst: correct

`codeblok` bevat `{`, `}` en `@deca/ui` in tekst. Vue behandelt een enkele `{`
niet als interpolatie; de gecompileerde statische string bevat de tekst
letterlijk en de render-emulatie geeft `import { Knop, Kaart } from "@deca/ui";`
terug. Er is in geen van de 88 bestanden een `{{` in tekst of in een
attribuutwaarde (scanner: 0 treffers), dus geen ongewenste interpolatie. De
enige interpolatie in de hele poort is `:class="className"` op de root, die
correct naar `$props.className` compileert (geen `_ctx`-fallback, geen
`with(...)`-wrapper).

### V6 — Klassen gaan niet verloren en overschrijven de caller niet

De root compileert naar
`mergeProps({ ref: "root", class: ["port-component", $props.className] }, $attrs, { "data-deca": id })`.
`mergeProps` voegt klassen samen; gemeten: `class="extern"` → `port-component extern`,
`className="mijn-knop"` → `port-component mijn-knop`, beide tegelijk →
`port-component mijn-knop extern`. Er is dus geen dubbele/overschrijvende
klasse; de enige kanttekening is dat wie zowel `class` als `className` zet twee
keer een klasse in het attribuut krijgt (harmloos, en niet de gedocumenteerde
API — `ports/vue/README.md:22` gebruikt `class`).

### V7 — Kleine API/consistentiepunten (niet gefixt, bewust)

- `ports/vue/index.js` exporteert alleen de default-exports; de per-component
  `meta`-export is er wel (`Codeblok.vue:3`, alle 88 gecontroleerd) maar wordt
  niet in de barrel her-exporteert. Angular doet dat wel
  (`ports/angular/index.ts:2-89`). Geen defect, wel asymmetrie.
- `ports/vue/README.md:29` belooft "`meta` — per component dezelfde gegevens";
  dat klopt (named export), maar de README zegt niet dat je hem als
  `import { meta } from "./componenten/Knop.vue"` haalt. Documentatie, geen bug.

## Controle per component (alle 88)

Legenda: **structuur** = blokorde, meta-export, `inheritAttrs`, `defineProps`,
`:class`/`$attrs`, `ref="root"`, `data-deca`, hooks en imports;
**markup** = gerenderde boom gelijk aan de spec; **gedrag** = spec zegt
`heeftGedrag` (44 van 88).

| # | id | bestand | structuur | markup | mount | gedrag | notitie |
| ---: | --- | --- | --- | --- | --- | --- | --- |
| 1 | `aantal` | `Aantal.vue` | pass | gelijk | `onMounted` | — | — |
| 2 | `actiedialoog` | `Actiedialoog.vue` | pass | gelijk | `onMounted` | ja | — |
| 3 | `adresveld` | `Adresveld.vue` | pass | gelijk | `onMounted` | — | — |
| 4 | `afbeelding` | `Afbeelding.vue` | pass | gelijk | `onMounted` | — | — |
| 5 | `aftelling` | `Aftelling.vue` | pass | gelijk | `onMounted` | ja | — |
| 6 | `ai-knoppen` | `AiKnoppen.vue` | pass | gelijk | `onMounted` | ja | — |
| 7 | `ai-statusitem` | `AiStatusitem.vue` | pass | gelijk | `onMounted` | — | — |
| 8 | `bannerkaart` | `Bannerkaart.vue` | pass | gelijk | `onMounted` | — | — |
| 9 | `bedrag` | `Bedrag.vue` | pass | gelijk | `onMounted` | — | — |
| 10 | `bedragveld` | `Bedragveld.vue` | pass | gelijk | `onMounted` | ja | — |
| 11 | `bestandskiezer` | `Bestandskiezer.vue` | pass | gelijk | `onMounted` | ja | — |
| 12 | `bewaarstatus` | `Bewaarstatus.vue` | pass | gelijk | `onMounted` | ja | — |
| 13 | `briefdocument` | `Briefdocument.vue` | pass | gelijk | `onMounted` | — | — |
| 14 | `bronfilter` | `Bronfilter.vue` | pass | gelijk | `onMounted` | ja | — |
| 15 | `codeblok` | `Codeblok.vue` | pass | gelijk | `onMounted` | — | `<pre>`-witruimte hersteld (V1) |
| 16 | `codeveld` | `Codeveld.vue` | pass | gelijk | `onMounted` | ja | — |
| 17 | `datatabel` | `Datatabel.vue` | pass | gelijk | `onMounted` | — | — |
| 18 | `datumbereik` | `Datumbereik.vue` | pass | gelijk | `onMounted` | — | — |
| 19 | `datumveld` | `Datumveld.vue` | pass | gelijk | `onMounted` | ja | — |
| 20 | `dialoog` | `Dialoog.vue` | pass | gelijk | `onMounted` | ja | — |
| 21 | `documentviewer` | `Documentviewer.vue` | pass | gelijk | `onMounted` | ja | — |
| 22 | `formuliervoet` | `Formuliervoet.vue` | pass | gelijk | `onMounted` | — | — |
| 23 | `formulierwerkvlak` | `Formulierwerkvlak.vue` | pass | gelijk | `onMounted` | — | — |
| 24 | `gegevenslijst` | `Gegevenslijst.vue` | pass | gelijk | `onMounted` | — | — |
| 25 | `getalveld` | `Getalveld.vue` | pass | gelijk | `onMounted` | ja | — |
| 26 | `grafiek` | `Grafiek.vue` | pass | gelijk | `onMounted` | — | — |
| 27 | `handelingregel` | `Handelingregel.vue` | pass | gelijk | `onMounted` | ja | — |
| 28 | `herkomstlabel` | `Herkomstlabel.vue` | pass | gelijk | `onMounted` | — | — |
| 29 | `herstelsleutel` | `Herstelsleutel.vue` | pass | gelijk | `onMounted` | — | — |
| 30 | `hulp` | `Hulp.vue` | pass | gelijk | `onMounted` | — | — |
| 31 | `hulpknop` | `Hulpknop.vue` | pass | gelijk | `onMounted` | ja | — |
| 32 | `ibanveld` | `Ibanveld.vue` | pass | gelijk | `onMounted` | — | `style` krijgt afsluitende `;` (V3) |
| 33 | `invoerraster` | `Invoerraster.vue` | pass | gelijk | `onMounted` | — | — |
| 34 | `invoerveld` | `Invoerveld.vue` | pass | gelijk | `onMounted` | — | — |
| 35 | `kaart` | `Kaart.vue` | pass | gelijk | `onMounted` | — | — |
| 36 | `kalender` | `Kalender.vue` | pass | gelijk | `onMounted` | ja | — |
| 37 | `kbd` | `Kbd.vue` | pass | gelijk | `onMounted` | — | — |
| 38 | `kerncijfer` | `Kerncijfer.vue` | pass | gelijk | `onMounted` | — | — |
| 39 | `keuzekaarten` | `Keuzekaarten.vue` | pass | gelijk | `onMounted` | — | — |
| 40 | `keuzelijst` | `Keuzelijst.vue` | pass | gelijk | `onMounted` | — | — |
| 41 | `kleurkiezer` | `Kleurkiezer.vue` | pass | gelijk | `onMounted` | ja | — |
| 42 | `kleurveld` | `Kleurveld.vue` | pass | gelijk | `onMounted` | ja | `style` krijgt afsluitende `;` (V3) |
| 43 | `knop` | `Knop.vue` | pass | gelijk | `onMounted` | ja | — |
| 44 | `knoppengroep` | `Knoppengroep.vue` | pass | gelijk | `onMounted` | ja | — |
| 45 | `laadindicator` | `Laadindicator.vue` | pass | gelijk | `onMounted` | — | — |
| 46 | `lijstregel` | `Lijstregel.vue` | pass | gelijk | `onMounted` | — | — |
| 47 | `maskerveld` | `Maskerveld.vue` | pass | gelijk | `onMounted` | ja | — |
| 48 | `meer-uitleg` | `MeerUitleg.vue` | pass | gelijk | `onMounted` | ja | witruimte-only tekstknoop vervalt (V4) |
| 49 | `melding` | `Melding.vue` | pass | gelijk | `onMounted` | ja | — |
| 50 | `paginakop` | `Paginakop.vue` | pass | gelijk | `onMounted` | — | — |
| 51 | `paginering` | `Paginering.vue` | pass | gelijk | `onMounted` | ja | — |
| 52 | `percentage` | `Percentage.vue` | pass | gelijk | `onMounted` | — | — |
| 53 | `periodekiezer` | `Periodekiezer.vue` | pass | gelijk | `onMounted` | ja | — |
| 54 | `qr-code` | `QrCode.vue` | pass | gelijk | `onMounted` | ja | — |
| 55 | `rapportcontainer` | `Rapportcontainer.vue` | pass | gelijk | `onMounted` | — | — |
| 56 | `reactiedraad` | `Reactiedraad.vue` | pass | gelijk | `onMounted` | ja | — |
| 57 | `regeltabel` | `Regeltabel.vue` | pass | gelijk | `onMounted` | — | — |
| 58 | `revisiehistorie` | `Revisiehistorie.vue` | pass | gelijk | `onMounted` | — | — |
| 59 | `schakelaar` | `Schakelaar.vue` | pass | gelijk | `onMounted` | ja | — |
| 60 | `sectiekop-met-acties` | `SectiekopMetActies.vue` | pass | gelijk | `onMounted` | — | — |
| 61 | `selectievakje` | `Selectievakje.vue` | pass | gelijk | `onMounted` | ja | — |
| 62 | `sleepzones` | `Sleepzones.vue` | pass | gelijk | `onMounted` | ja | — |
| 63 | `sorteerbaar` | `Sorteerbaar.vue` | pass | gelijk | `onMounted` | ja | — |
| 64 | `stapper` | `Stapper.vue` | pass | gelijk | `onMounted` | — | — |
| 65 | `statusitem` | `Statusitem.vue` | pass | gelijk | `onMounted` | — | — |
| 66 | `statuslabel` | `Statuslabel.vue` | pass | gelijk | `onMounted` | — | — |
| 67 | `syncstatus` | `Syncstatus.vue` | pass | gelijk | `onMounted` | ja | — |
| 68 | `tabel` | `Tabel.vue` | pass | gelijk | `onMounted` | ja | — |
| 69 | `tabelhulp` | `Tabelhulp.vue` | pass | gelijk | `onMounted` | ja | — |
| 70 | `takenlijst` | `Takenlijst.vue` | pass | gelijk | `onMounted` | ja | — |
| 71 | `terugdraaidialoog` | `Terugdraaidialoog.vue` | pass | gelijk | `onMounted` | ja | — |
| 72 | `tijdlijn` | `Tijdlijn.vue` | pass | gelijk | `onMounted` | — | — |
| 73 | `tijdveld` | `Tijdveld.vue` | pass | gelijk | `onMounted` | ja | — |
| 74 | `tipprompt` | `Tipprompt.vue` | pass | gelijk | `onMounted` | ja | — |
| 75 | `toestanden` | `Toestanden.vue` | pass | gelijk | `onMounted` | — | — |
| 76 | `trendlijn` | `Trendlijn.vue` | pass | gelijk | `onMounted` | — | — |
| 77 | `uitklapper` | `Uitklapper.vue` | pass | gelijk | `onMounted` | ja | — |
| 78 | `veldfout` | `Veldfout.vue` | pass | gelijk | `onMounted` | — | — |
| 79 | `veldgroep` | `Veldgroep.vue` | pass | gelijk | `onMounted` | — | — |
| 80 | `velduitleg` | `Velduitleg.vue` | pass | gelijk | `onMounted` | ja | witruimte-only tekstknoop vervalt (V4) |
| 81 | `verbindingsstatus` | `Verbindingsstatus.vue` | pass | gelijk | `onMounted` | ja | — |
| 82 | `vergelijkcode` | `Vergelijkcode.vue` | pass | gelijk | `onMounted` | — | — |
| 83 | `vingerafdruk` | `Vingerafdruk.vue` | pass | gelijk | `onMounted` | — | — |
| 84 | `voortgangsbalk` | `Voortgangsbalk.vue` | pass | gelijk | `onMounted` | ja | — |
| 85 | `watermerk` | `Watermerk.vue` | pass | gelijk | `onMounted` | — | — |
| 86 | `wizard` | `Wizard.vue` | pass | gelijk | `onMounted` | ja | — |
| 87 | `zoekkeuze` | `Zoekkeuze.vue` | pass | gelijk | `onMounted` | ja | — |
| 88 | `zoekveld` | `Zoekveld.vue` | pass | gelijk | `onMounted` | ja | `style` krijgt afsluitende `;` (V3) |


## Restrisico's en onverifieerbare punten

- **Geen browser, geen Vue-runtime.** `vue` is niet geïnstalleerd (alleen
  `@vue/compiler-sfc`), dus er is niet echt gemount. De render-emulatie bewijst
  de boom die de compiler oplevert, niet het gedrag van de 44
  initialisatiefuncties in een echte DOM. `onMounted`/`onBeforeUnmount` zijn
  statisch gecontroleerd, niet uitgevoerd. **Visuele weergave: onverifieerd.**
- **Witruimte tussen inline-buren** (V4) is niet visueel getest; in theorie kan
  een verdwenen spatie tussen twee inline-elementen zichtbaar zijn. De demo's
  gebruiken vrijwel overal flexcontainers met `gap`, waar witruimte geen rol
  speelt.
- **`opruimen` doet geen listener-cleanup** (`ports/js/gedrag.js:1779-1783`):
  het wist alleen de datasetmarkeringen. Dat is voor Vue acceptabel (de knopen
  verdwijnen bij unmount), maar het is geen "opgeruimd" in de strikte zin; dit
  is gedrag van de gedeelde kern, geen Vue-defect.
- **`ports/review/matrix.json`** is door de check herschreven en daarna
  teruggezet; de matrix in de repo is dus de bestaande versie, niet opnieuw
  gegenereerd. Het veld `bytes` voor `vue/codeblok` is daardoor 32 bytes te hoog
  (2744 in werkelijkheid); de status (`pass`) verandert niet en de volgende run
  van `controleer-poorten.mjs` werkt het bij.
- De controle `PORTS_ROOT="$PWD"` uit de opdracht geeft een valse groen (zie
  boven). Wie deze review naspeelt, moet `PORTS_ROOT="$PWD/ports"` gebruiken.
## Oordeel

De 88 Vue-SFC's zijn vormvast, compileren in productiemodus, hebben de juiste
root, meta, mount- en opruimhook, verliezen geen klassen of attributen en
leveren een markup die gelijk is aan de canonieke spec. De enige echte
afwijking (codeblok-`<pre>`) is gevonden en gerepareerd; de overige punten zijn
systemisch (generator) of cosmetisch en staan hierboven met bewijs. Wat niet
kon: echt renderen in een browser.

**satisfied: ja** — voor de geverifieerde scope (compiler, statische structuur,
markuppariteit, klassen/attributen): 88/88 pass, 1 lokaal defect gefixt, 0
blokkerende punten. Visuele weergave en runtimegedrag blijven onverifieerd.
