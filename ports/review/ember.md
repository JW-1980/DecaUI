# Review — Ember Octane-poort (88 componenten)

**Branch:** `review/lit-ember` · **Werkboom:** `.worktrees/lit-ember` · **Reviewer:** sceptische reviewagent
**Scope:** `ports/ember/componenten/*.gjs` (88), `ports/ember/index.js`, `ports/ember/README.md` (alleen gelezen).
Buiten scope en niet gewijzigd: `showcase/`, `ports/tools/`, `ports/spec/`, `ports/js/`, `ports/css/`, `ports/deepseek/`, `ports/review/matrix.*`.

`PORTS_ROOT` moet in deze werkboom naar `<werkboom>/ports` wijzen; anders zoekt de tool in de hoofdrepo
of — met de werkboomwortel — in een niet-bestaande map (zie §1).

## 1. De drie controles

### 1.1 Letterlijk zoals opgegeven (`PORTS_ROOT="$PWD"`, cwd = werkboom)

```sh
PORTS_ROOT="$PWD" node .../controleer-syntax.mjs
# Syntaxcontrole
# Alle 0 bestanden parsen.            (exit 0 — stille no-op, zoekt <wortel>/ember/componenten)

PORTS_ROOT="$PWD" node .../controleer-poorten.mjs
# Error: ENOENT ... /<werkboom>/spec/componenten          (exit 1)
PORTS_ROOT="$PWD" node .../vergelijk-markup.mjs
# Error: ENOENT ... /<werkboom>/spec/componenten          (exit 1)
```

### 1.2 Met de juiste wortel (`PORTS_ROOT="$PWD/ports"`) — de echte uitslagen

```sh
PORTS_ROOT="$PWD/ports" node .../controleer-syntax.mjs
#   ember    ok=88 fout=0
#   (alle 880 bestanden parsen; exit 0)

PORTS_ROOT="$PWD/ports" node .../controleer-poorten.mjs
#   Ember                pass=88 fail=0
#   (alle 12 doelen pass=88; exit 0)

PORTS_ROOT="$PWD/ports" node .../vergelijk-markup.mjs
#   ember    ok
#   Alle 88 componenten hebben in alle 11 poorten dezelfde klassen.   (exit 0)
```

`controleer-poorten.mjs` herschrijft `ports/review/matrix.json` (alleen tijdstempel) en `matrix.md`
(identiek); die zijn daarna teruggezet en horen niet bij deze commit.

## 2. Aanvullende controles (tijdelijke scripts buiten de commit)

1. **Vorm per bestand** — 88/88: `import Component from "@glimmer/component"`,
   `import { modifier } from "ember-modifier"`, `import { initialiseer, opruimen } from "../../js/index.mjs"`,
   `const levenscyclus = modifier((element, [id]) => { initialiseer(id, element); return () => opruimen(id, element); });`,
   `export const meta`, `export default class <Pascal> extends Component`, `get className() { return
   this.args.className ?? ""; }`, één `<template>`, root `div` met
   `class="port-component {{this.className}}"`, `data-deca="<id>"` en `{{levenscyclus "<id>"}}`.
2. **Glimmer-AST (niet alleen parsen)** — met `@glimmer/syntax` 0.97.0, dezelfde parser als
   `controleer-syntax.mjs`: per bestand is de AST gecontroleerd op **precies één root-`div`**, een
   `class`-`ConcatStatement` die exact `"port-component "` + `{{this.className}}` is, `data-deca` gelijk
   aan de component-id, **precies één element-modifier** `levenscyclus` met één `StringLiteral` gelijk
   aan de id, en een `print()`-round-trip die opnieuw parseert. 88/88 zonder afwijking; het aantal
   kindknopen komt overeen met de spec.
3. **Meta** — 88/88 veld voor veld gelijk aan `ports/spec/componenten/<id>.json`
   (`id, naam, categorie, wat, props, standaard, accent, heeftGedrag`).
4. **Markup** — de template-inhoud is na inspringing **teken voor teken gelijk** aan
   `demonstratie.html` uit de spec (88/88). Ember-sjablonen zijn hier niet ge-escaped; de huidige
   spec-markup bevat geen `{{`, `}}` of `${`, dus er is geen incidentele expressie (zie E-5).
5. **Geen dubbele registratie** — `.gjs`-bestanden registreren geen custom elements; er is geen enkele
   `customElements.define` in `ports/ember`. De `levenscyclus`-modifier is een modulegebonden `const`,
   dus 88 losse definities zonder globale registratie. `ports/ember/index.js` heeft 88 exports met 88
   unieke aliassen plus een `componenten`-lijst van 88.
6. **44 interactieve componenten** — de modifier staat op alle 88, dus alle 44 met `heeftGedrag: true`
   roepen dezelfde `initialiseer()` aan als de Lit/vanille-poort. De statische hooks van 42 daarvan
   komen in de eigen markup voor; `kalender` en `zoekkeuze` bouwen hun DOM in het gedrag.
7. **Nesting** — de markup is identiek aan de Lit-poort en aan de spec; `parse5` verplaatst niets binnen
   de `div.port-component`-wrapper en er zijn geen ongeldige patronen (`div` in `p`, geneste
   `button`/`a`/`label`, vreemde `ul`/`tr`/`select`-kinderen).
8. **Niet uitgevoerd (geen runtime)** — in deze omgeving staan geen `ember-source`, `ember-modifier`,
   `@glimmer/compiler` of een Ember-build. Er is dus **niet** gerenderd in een echte Ember-app; zie §6.

## 3. Uitslag per component

`pass` = bestand voldoet aan de vorm, de AST-controle, de meta- en de markupparitiet.
`pass*` = bestand is correct, maar het component heeft geen gedrag; de gedeelde kern namespacet dan geen
ids/namen (bevinding E-1), dus twee exemplaren op één pagina botsen.
De kolom **runtime** staat bewust op `onverifieerd`: er is geen Ember-runtime beschikbaar, dus de
montage/levenscyclus is niet als `pass` geteld (zie `ports/review/README.md`, regel "onverifieerd, niet pass").

| Component | Gedrag | Ember (compiler/AST) | Runtime | Opmerking |
| --- | --- | --- | --- | --- |
| `aantal` | nee | pass | onverifieerd | — |
| `actiedialoog` | ja | pass | onverifieerd | ids genamespacet via dezelfde kern (live in Lit) |
| `adresveld` | nee | pass* | onverifieerd | S-1: ids/namen niet genamespacet zonder gedrag |
| `afbeelding` | nee | pass | onverifieerd | — |
| `aftelling` | ja | pass | onverifieerd | — |
| `ai-knoppen` | ja | pass | onverifieerd | — |
| `ai-statusitem` | nee | pass | onverifieerd | — |
| `bannerkaart` | nee | pass | onverifieerd | — |
| `bedrag` | nee | pass | onverifieerd | — |
| `bedragveld` | ja | pass | onverifieerd | ids genamespacet via dezelfde kern (live in Lit) |
| `bestandskiezer` | ja | pass | onverifieerd | — |
| `bewaarstatus` | ja | pass | onverifieerd | — |
| `briefdocument` | nee | pass | onverifieerd | — |
| `bronfilter` | ja | pass | onverifieerd | — |
| `codeblok` | nee | pass | onverifieerd | — |
| `codeveld` | ja | pass | onverifieerd | ids genamespacet via dezelfde kern (live in Lit) |
| `datatabel` | nee | pass | onverifieerd | — |
| `datumbereik` | nee | pass | onverifieerd | — |
| `datumveld` | ja | pass | onverifieerd | ids genamespacet via dezelfde kern (live in Lit) |
| `dialoog` | ja | pass | onverifieerd | ids genamespacet via dezelfde kern (live in Lit) |
| `documentviewer` | ja | pass | onverifieerd | — |
| `formuliervoet` | nee | pass | onverifieerd | — |
| `formulierwerkvlak` | nee | pass* | onverifieerd | S-1: ids/namen niet genamespacet zonder gedrag |
| `gegevenslijst` | nee | pass | onverifieerd | — |
| `getalveld` | ja | pass | onverifieerd | ids genamespacet via dezelfde kern (live in Lit) |
| `grafiek` | nee | pass | onverifieerd | — |
| `handelingregel` | ja | pass | onverifieerd | — |
| `herkomstlabel` | nee | pass | onverifieerd | — |
| `herstelsleutel` | nee | pass | onverifieerd | — |
| `hulp` | nee | pass | onverifieerd | — |
| `hulpknop` | ja | pass | onverifieerd | — |
| `ibanveld` | nee | pass* | onverifieerd | S-1: ids/namen niet genamespacet zonder gedrag |
| `invoerraster` | nee | pass* | onverifieerd | S-1: ids/namen niet genamespacet zonder gedrag |
| `invoerveld` | nee | pass* | onverifieerd | S-1: ids/namen niet genamespacet zonder gedrag |
| `kaart` | nee | pass | onverifieerd | — |
| `kalender` | ja | pass | onverifieerd | gedrag bouwt DOM |
| `kbd` | nee | pass | onverifieerd | — |
| `kerncijfer` | nee | pass | onverifieerd | — |
| `keuzekaarten` | nee | pass* | onverifieerd | S-1: ids/namen niet genamespacet zonder gedrag |
| `keuzelijst` | nee | pass* | onverifieerd | S-1: ids/namen niet genamespacet zonder gedrag |
| `kleurkiezer` | ja | pass | onverifieerd | — |
| `kleurveld` | ja | pass | onverifieerd | — |
| `knop` | ja | pass | onverifieerd | — |
| `knoppengroep` | ja | pass | onverifieerd | — |
| `laadindicator` | nee | pass | onverifieerd | — |
| `lijstregel` | nee | pass | onverifieerd | — |
| `maskerveld` | ja | pass | onverifieerd | — |
| `meer-uitleg` | ja | pass | onverifieerd | ids genamespacet via dezelfde kern (live in Lit) |
| `melding` | ja | pass | onverifieerd | — |
| `paginakop` | nee | pass | onverifieerd | — |
| `paginering` | ja | pass | onverifieerd | — |
| `percentage` | nee | pass | onverifieerd | — |
| `periodekiezer` | ja | pass | onverifieerd | — |
| `qr-code` | ja | pass | onverifieerd | gedrag bouwt DOM |
| `rapportcontainer` | nee | pass | onverifieerd | — |
| `reactiedraad` | ja | pass | onverifieerd | — |
| `regeltabel` | nee | pass | onverifieerd | — |
| `revisiehistorie` | nee | pass | onverifieerd | — |
| `schakelaar` | ja | pass | onverifieerd | — |
| `sectiekop-met-acties` | nee | pass | onverifieerd | — |
| `selectievakje` | ja | pass | onverifieerd | — |
| `sleepzones` | ja | pass | onverifieerd | — |
| `sorteerbaar` | ja | pass | onverifieerd | ids genamespacet via dezelfde kern (live in Lit); gedrag bouwt DOM |
| `stapper` | nee | pass | onverifieerd | — |
| `statusitem` | nee | pass | onverifieerd | — |
| `statuslabel` | nee | pass | onverifieerd | — |
| `syncstatus` | ja | pass | onverifieerd | — |
| `tabel` | ja | pass | onverifieerd | — |
| `tabelhulp` | ja | pass | onverifieerd | — |
| `takenlijst` | ja | pass | onverifieerd | — |
| `terugdraaidialoog` | ja | pass | onverifieerd | ids genamespacet via dezelfde kern (live in Lit) |
| `tijdlijn` | nee | pass | onverifieerd | — |
| `tijdveld` | ja | pass | onverifieerd | ids genamespacet via dezelfde kern (live in Lit) |
| `tipprompt` | ja | pass | onverifieerd | — |
| `toestanden` | nee | pass | onverifieerd | — |
| `trendlijn` | nee | pass | onverifieerd | — |
| `uitklapper` | ja | pass | onverifieerd | — |
| `veldfout` | nee | pass* | onverifieerd | S-1: ids/namen niet genamespacet zonder gedrag |
| `veldgroep` | nee | pass* | onverifieerd | S-1: ids/namen niet genamespacet zonder gedrag |
| `velduitleg` | ja | pass | onverifieerd | — |
| `verbindingsstatus` | ja | pass | onverifieerd | — |
| `vergelijkcode` | nee | pass | onverifieerd | — |
| `vingerafdruk` | nee | pass | onverifieerd | — |
| `voortgangsbalk` | ja | pass | onverifieerd | — |
| `watermerk` | nee | pass | onverifieerd | — |
| `wizard` | ja | pass | onverifieerd | gedrag bouwt DOM |
| `zoekkeuze` | ja | pass | onverifieerd | ids genamespacet via dezelfde kern (live in Lit); gedrag bouwt DOM |
| `zoekveld` | ja | pass | onverifieerd | ids genamespacet via dezelfde kern (live in Lit) |

## 4. Bevindingen

### E-1 — Zonder gedrag worden ids, `for`-verwijzingen en formuliernamen niet genamespacet (midden)

Dezelfde oorzaak als L-1 in de Lit-review, en dus ook hier: `ports/js/gedrag.js:1756` `initialiseer()`
keert bij een component zonder gedrag terug (`ports/js/gedrag.js:1760-1763`) vóórdat
`namespaceer(root)` op `ports/js/gedrag.js:1765` draait. De Ember-modifier
(`ports/ember/componenten/Adresveld.gjs:17-20`, aanroep op regel 32) gebruikt precies die functie.

Gevolg: twee `<Adresveld />` op één pagina geven dubbele ids (`av-straat`, `av-postcode`, `av-plaats`,
plus de ids van `formulierwerkvlak`, `ibanveld`, `invoerraster`, `invoerveld`, `keuzelijst`, `veldfout`,
`veldgroep`); de labels van het tweede exemplaar horen bij het eerste. `keuzekaarten` heeft twee radio's
met `name="kk-soort"`; twee exemplaren delen één radiogroep. In totaal 9 componenten (zie de tabel).

Dit is in de Lit-poort live aangetoond (17 dubbele ids over 2 × 8 exemplaren) en geldt onverkort voor
Ember, omdat de modifier exact dezelfde kern aanroept — alleen is de Ember-uitvoering hier niet
beschikbaar, dus voor Ember is dit **codebewijs, geen runtimebewijs**.

**Tegenstrijdig met:** `ports/README.md:56-58` en `ports/BUGS.md:181-183`.
**Niet gerepareerd:** fix hoort in `ports/js/gedrag.js` of de generator; beide buiten scope.

### E-2 — Beloofde attribuutdoorgifte ontbreekt: geen `...attributes` (laag/midden, documentatie + API)

`ports/ember/README.md:34` zegt dat de component "`className` en overige attributen overneemt op de
root", en `ports/ember/README.md:22` toont `<Knop @className="mijn-knop" aria-label="Boeken" />`.
`@className` werkt (`ports/ember/componenten/Knop.gjs:24-26`, `:30`), maar `aria-label` wordt
**stilzwijgend weggegooid**: de root-`div` (`ports/ember/componenten/Knop.gjs:29-33`) heeft geen
`...attributes`. Bij Ember is dat geen automatisme; zonder `...attributes` blijven alle gewone
HTML-attributen op de aanroep staan en bereiken ze de DOM nooit. De Lit-poort heeft dat probleem niet
(daar blijft het attribuut op de host staan), maar daar is de tekst ook onnauwkeurig (L-3).
Voor een poort die "aria-label" als voorbeeld geeft, is dit een echte tekortkoming. Niet gerepareerd:
`...attributes` toevoegen is een generatorwijziging voor 88 bestanden (en raakt de `class`-samenstelling).

### E-3 — Installatiecommando in de README is ongeldig (laag, documentatie)

`ports/ember/README.md:9`: `npm install ember-source, ember-modifier` — met een komma. npm leest dat als
twee pakketten waarvan de eerste `ember-source,` heet; het commando faalt. De komma komt uit
`ports/tools/bouw-poorten.mjs:680` (`leesmij('ember', 'ember-source, ember-modifier')`). Niet
gerepareerd: gegenereerde tekst.

### E-4 — "Glimmer-template gecompileerd" is in werkelijkheid parse + print (laag, claim)

`ports/README.md:36` zegt "JS + Glimmer-template gecompileerd". `controleer-syntax.mjs` gebruikt
`@glimmer/syntax` `preprocess(..., { mode: 'codemod' })` — dat parseert en print het sjabloon, het is
niet de Ember-templatecompiler uit `ember-source` en er is geen runtime. Mijn extra AST-controle is
strenger dan de bestaande check (root, class-concat, `data-deca`, modifier-argument, print-round-trip),
maar blijft statisch. De formulering in `ports/README.md:118-120` ("syntax-gecontroleerd … niet in een
browser gedraaid") is wel eerlijk; regel 36 is te sterk.

### E-5 — Geen escape voor `{{` in Ember-sjablonen (laag, toekomstrisico)

De generator zet de spec-markup ruw in het `<template>` (`ports/tools/bouw-poorten.mjs:656`), terwijl
Svelte/Angular via `escapeTemplateBraces` (`ports/tools/lib/converteer.mjs`) accolades wél omzetten.
Zodra een spec-markup `{{` of `}}` bevat (bijvoorbeeld een codevoorbeeld), wordt dat in Ember een
expressie of een compileerfout. De huidige 88 specs bevatten geen `{{` (gecontroleerd), dus nu geen
defect; `codeblok` heeft alleen enkele accolades en dat is onschuldig.

### E-6 — `class="port-component "` met spatie als er geen `@className` is (laag, cosmetisch)

`ports/ember/componenten/Knop.gjs:30`: zonder argument wordt de klasselijst `"port-component "`.
Ongeldig is het niet; alleen een overbodige spatie in 88 roots.

### E-7 — Modifier-cleanup doet niets met listeners (laag)

`ports/ember/componenten/Knop.gjs:17-20` geeft `() => opruimen(id, element)` terug; `opruimen`
(`ports/js/gedrag.js:1779-1783`) verwijdert alleen de datasetmarkeringen. Bij Ember valt de DOM bij
teardown weg, dus listeners en timers verdwijnen mee — anders dan bij Lit is het praktische risico hier
klein. Wel zou een heropgebruikt element (zeldzaam in Ember) opnieuw gebonden worden.

### E-8 — Geen dubbele registratie (positief)

Er is geen enkele `customElements.define` in `ports/ember`; de per module gedefinieerde
`levenscyclus`-modifier is stateless en wordt niet globaal geregistreerd. 88 bestanden, 88 unieke
Pascal-namen, 88 unieke exports. Niets dubbel.

## 5. Fixes

**Geen.** Alle 88 bestanden voldoen aan de gevraagde `.gjs`-vorm, de AST-controle slaagt, de markup en
meta zijn exact gelijk aan de spec, er is geen dubbele registratie en de 44 interactieve componenten
hangen aan dezelfde gedragskern. De punten E-1, E-2, E-3, E-5 zitten in `ports/js/gedrag.js`, de
generator of de gegenereerde README; een lokale patch zou bij de volgende `bouw-poorten.mjs`-run
verdwijnen.

## 6. Onverifieerd en restrisico's

- **R-1 (onverifieerd, belangrijkste):** de Ember-runtime. Niet gedraaid: geen `ember-source`,
  `ember-modifier`, `@glimmer/compiler` of Ember-build in deze omgeving. Daarmee zijn niet bewezen:
  de mount/teardown-volgorde van de modifier, of de modifier pas draait als de kindmarkup in de DOM
  staat (voor `[data-dlg]`, `[data-kalender]` enz. essentieel), of `initialiseer` zonder fout loopt in
  een echte Ember-render, en of `{{this.className}}` bij wijziging netjes update.
- **R-2:** of Glimmer de modifier vóór of na het plaatsen van de kinderen installeert. De aanname is "na"
  (Glimmer `didCreate`), maar dat is hier niet empirisch bevestigd.
- **R-3:** `ember-modifier` API-versie. De code gebruikt de v4-vorm `modifier((element, positional, named) => cleanup)`;
  met een afwijkende major kan de callbackvorm verschillen.
- **R-4:** E-1 blijft staan voor 9 componenten; de demos mounten er één per pagina.
- **R-5:** geen visuele vergelijking met de vanille-referentie (geen Ember-render).

## 7. Eindoordeel

Binnen de verifieerbare scope is de Ember-poort in orde: alle 88 sjablonen parsen en printen met
`@glimmer/syntax`, de AST heeft exact de bedoelde vorm (één root, `port-component` + `{{this.className}}`,
`data-deca`, één `levenscyclus`-modifier met de juiste id), meta en markup zijn identiek aan de spec en
er is geen dubbele registratie. Er is **geen** runtimebewijs; dat is in de tabel per component als
`onverifieerd` opgenomen en niet als `pass` geteld. De gevonden punten zijn systemisch
(kern/generator/README) en vallen buiten deze poort.

**satisfied: ja** (voor de statische/compilerende scope; Ember-runtime expliciet onverifieerd)
