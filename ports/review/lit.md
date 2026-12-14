# Review — Lit-poort (88 componenten)

**Branch:** `review/lit-ember` · **Werkboom:** `.worktrees/lit-ember` · **Reviewer:** sceptische reviewagent
**Scope:** `ports/lit/componenten/*.js` (88), `ports/lit/index.js`, `ports/lit/demo/*` (alleen gelezen).
Buiten scope en niet gewijzigd: `showcase/`, `ports/tools/`, `ports/spec/`, `ports/js/`, `ports/css/`, `ports/deepseek/`, `ports/review/matrix.*`.

De drie voorgeschreven scripts staan in `ports/tools/` van de hoofdrepo. Ze bepalen hun wortel uit
`PORTS_ROOT` (standaard `<repo>/ports`, dus de **hoofdrepo**, niet deze werkboom). In deze werkboom moet
`PORTS_ROOT` naar `<werkboom>/ports` wijzen.

## 1. De drie controles

### 1.1 Letterlijk zoals opgegeven (`PORTS_ROOT="$PWD"`, cwd = werkboom)

```sh
PORTS_ROOT="$PWD" node .../ports/tools/controleer-syntax.mjs
# Syntaxcontrole
# Alle 0 bestanden parsen.            (exit 0)
```

Dat is een **stille no-op**: de tool zoekt `<PORTS_ROOT>/lit/componenten`, vindt die niet en slaat elke
bibliotheek over. Er is geen waarschuwing en de exitcode is 0. Met dezelfde letterlijke vorm:

```sh
PORTS_ROOT="$PWD" node .../controleer-poorten.mjs
# Error: ENOENT ... /<werkboom>/spec/componenten          (exit 1)
PORTS_ROOT="$PWD" node .../vergelijk-markup.mjs
# Error: ENOENT ... /<werkboom>/spec/componenten          (exit 1)
```

### 1.2 Met de juiste wortel (`PORTS_ROOT="$PWD/ports"`) — de echte uitslagen

```sh
PORTS_ROOT="$PWD/ports" node .../controleer-syntax.mjs
#   lit      ok=88 fout=0
#   ember    ok=88 fout=0
#   (alle 880 bestanden parsen; exit 0)

PORTS_ROOT="$PWD/ports" node .../controleer-poorten.mjs
#   Lit                  pass=88 fail=0
#   Ember                pass=88 fail=0
#   (alle 12 doelen pass=88; exit 0)

PORTS_ROOT="$PWD/ports" node .../vergelijk-markup.mjs
#   lit      ok
#   ember    ok
#   Alle 88 componenten hebben in alle 11 poorten dezelfde klassen.   (exit 0)
```

`controleer-poorten.mjs` herschrijft `ports/review/matrix.json` (alleen de tijdstempel verandert) en
`matrix.md` (identiek). Die twee bestanden zijn daarna teruggezet; ze horen niet bij deze reviewcommit.

## 2. Aanvullende controles (tijdelijke scripts buiten de commit)

1. **Structuur per bestand** — 88/88: `import { LitElement, html } from "lit"`, `static properties =
   { extraClass: { type: String } }`, `createRenderRoot() { return this; }`, `firstUpdated()` met
   `initialiseer("<id>", this)`, `disconnectedCallback()` met `super…` + `opruimen("<id>", this)`,
   `render() { return html\`…\` }`, `export const meta`, root `div.port-component` met
   `${this.extraClass ?? ""}`, `data-deca="<id>"`, en per bestand precies één
   `if (!customElements.get("deca-<id>")) customElements.define("deca-<id>", Deca<Pascal>)`.
   `className` komt in **0** bestanden buiten de `meta.props`-tekst voor.
2. **Meta** — 88/88 `meta` is veld voor veld gelijk aan `ports/spec/componenten/<id>.json`
   (`id, naam, categorie, wat, props, standaard (= immersief.standaard), accent (= immersief.accent),
   heeftGedrag`).
3. **Markup** — de template-inhoud is na inspringing en het terugdraaien van de template-literal-escapes
   **teken voor teken gelijk** aan `demonstratie.html` uit de spec (88/88). Er staat precies één
   `${ … }`-expressie in elke template (`this.extraClass ?? ""`); geen enkele spec-markup bevat `${`,
   een backtick of `</template>`, dus de escape-tak van `escapeTemplateLiteral` wordt door de huidige 88
   componenten niet aangesproken (zie restrisico R-2).
4. **Registratie** — 88 verschillende `deca-<id>`-namen (geen dubbele registratie), alle geldige
   custom-elementnamen; `ports/lit/index.js` heeft 88 exports met 88 unieke aliassen plus een
   `componenten`-lijst van 88 regels; elk pad bestaat.
5. **Gedrag** — 44 van de 88 spec-componenten hebben `heeftGedrag: true`. Alle 44 hebben een functie in
   `ports/js/gedrag.js`. De statische hooks (`querySelector('[data-…]')`, `.klasse`, `#id`) van 42
   componenten komen allemaal in de eigen markup voor; `kalender` en `zoekkeuze` bouwen hun DOM pas in
   het gedrag en zijn live gecontroleerd.
6. **Nesting** — `parse5`: de markup parseert binnen de `div.port-component`-wrapper tot exact dezelfde
   boom als los (88/88, geen verplaatsing/foster-parenting). Geen `<div>` in `<p>`, geen geneste
   `button`/`a`/`label`, geen niet-`li`-kind in `ul`/`ol`, geen vreemde `tr`/`select`-kinderen.
7. **Live in de WebView** — de 88 bronbestanden uit deze werkboom zijn met esbuild gebundeld
   (`lit` uit `ports/.tools/node_modules`) en in een testpagina met de echte `deca.css`/`port.css`
   gemount:
   - 88 hosts, 88 `.port-component`, 88 unieke tags;
   - `data-deca-gedrag`: **44 × "ja"**, **44 × "geen"**, **0 × "fout"**, 0 × "bezig";
   - 33 ids op de pagina, **0 dubbele ids**, **0 kapotte `for`/`aria-*`-verwijzingen**;
   - kliksweep over alle 44 componenten met gedrag (elke knop/checkbox/select één keer): **0 exceptions**,
     alle markers bleven "ja", 3 dialogen gingen open (dialoog, actiedialoog, terugdraaidialoog);
   - gerichte interacties: dialoog open/dicht, takenlijst-teller ("2 van 3 klaar"), knop-spinner,
     schakelaar Aan→Uit, kleurveld (`#2B3BC4`), kalender (31 dagen), codeblok (9 rijen) — allemaal goed;
   - twee instanties van `deca-zoekveld`/`deca-sorteerbaar`/`deca-dialoog` naast elkaar: onafhankelijk,
     ids met prefix (`dc46-zv-in`, `dc47-zv-in`), verwijzingen intact;
   - een component verplaatsen (remove + append) laat het gedrag werken.
8. **Demo-bundel** — `ports/lit/demo/bundel.js` (alleen gelezen) definieert 88 tags en bevat de markup
   van alle 88 spec-componenten, dus de demo loopt niet achter op de bron.

## 3. Uitslag per component

`pass` = bestand voldoet aan alle eisen en is live gemount.
`pass*` = bestand is correct, maar het component heeft geen gedrag; de gedeelde kern namespacet dan geen
ids/namen (bevinding L-1), dus twee exemplaren op één pagina botsen. Dat is een kern/generatorprobleem,
geen fout in dit bestand.

| Component | Gedrag | Lit | Opmerking |
| --- | --- | --- | --- |
| `aantal` | nee | pass | — |
| `actiedialoog` | ja | pass | ids genamespacet (2 instanties live) |
| `adresveld` | nee | pass* | S-1: ids/namen niet genamespacet zonder gedrag |
| `afbeelding` | nee | pass | — |
| `aftelling` | ja | pass | — |
| `ai-knoppen` | ja | pass | — |
| `ai-statusitem` | nee | pass | — |
| `bannerkaart` | nee | pass | — |
| `bedrag` | nee | pass | — |
| `bedragveld` | ja | pass | ids genamespacet (2 instanties live) |
| `bestandskiezer` | ja | pass | — |
| `bewaarstatus` | ja | pass | — |
| `briefdocument` | nee | pass | — |
| `bronfilter` | ja | pass | — |
| `codeblok` | nee | pass | — |
| `codeveld` | ja | pass | ids genamespacet (2 instanties live) |
| `datatabel` | nee | pass | — |
| `datumbereik` | nee | pass | — |
| `datumveld` | ja | pass | ids genamespacet (2 instanties live) |
| `dialoog` | ja | pass | ids genamespacet (2 instanties live) |
| `documentviewer` | ja | pass | — |
| `formuliervoet` | nee | pass | — |
| `formulierwerkvlak` | nee | pass* | S-1: ids/namen niet genamespacet zonder gedrag |
| `gegevenslijst` | nee | pass | — |
| `getalveld` | ja | pass | ids genamespacet (2 instanties live) |
| `grafiek` | nee | pass | — |
| `handelingregel` | ja | pass | — |
| `herkomstlabel` | nee | pass | — |
| `herstelsleutel` | nee | pass | — |
| `hulp` | nee | pass | — |
| `hulpknop` | ja | pass | — |
| `ibanveld` | nee | pass* | S-1: ids/namen niet genamespacet zonder gedrag |
| `invoerraster` | nee | pass* | S-1: ids/namen niet genamespacet zonder gedrag |
| `invoerveld` | nee | pass* | S-1: ids/namen niet genamespacet zonder gedrag |
| `kaart` | nee | pass | — |
| `kalender` | ja | pass | gedrag bouwt DOM |
| `kbd` | nee | pass | — |
| `kerncijfer` | nee | pass | — |
| `keuzekaarten` | nee | pass* | S-1: ids/namen niet genamespacet zonder gedrag |
| `keuzelijst` | nee | pass* | S-1: ids/namen niet genamespacet zonder gedrag |
| `kleurkiezer` | ja | pass | — |
| `kleurveld` | ja | pass | — |
| `knop` | ja | pass | — |
| `knoppengroep` | ja | pass | — |
| `laadindicator` | nee | pass | — |
| `lijstregel` | nee | pass | — |
| `maskerveld` | ja | pass | — |
| `meer-uitleg` | ja | pass | ids genamespacet (2 instanties live) |
| `melding` | ja | pass | — |
| `paginakop` | nee | pass | — |
| `paginering` | ja | pass | — |
| `percentage` | nee | pass | — |
| `periodekiezer` | ja | pass | — |
| `qr-code` | ja | pass | gedrag bouwt DOM |
| `rapportcontainer` | nee | pass | — |
| `reactiedraad` | ja | pass | — |
| `regeltabel` | nee | pass | — |
| `revisiehistorie` | nee | pass | — |
| `schakelaar` | ja | pass | — |
| `sectiekop-met-acties` | nee | pass | — |
| `selectievakje` | ja | pass | — |
| `sleepzones` | ja | pass | — |
| `sorteerbaar` | ja | pass | ids genamespacet (2 instanties live); gedrag bouwt DOM |
| `stapper` | nee | pass | — |
| `statusitem` | nee | pass | — |
| `statuslabel` | nee | pass | — |
| `syncstatus` | ja | pass | — |
| `tabel` | ja | pass | — |
| `tabelhulp` | ja | pass | — |
| `takenlijst` | ja | pass | — |
| `terugdraaidialoog` | ja | pass | ids genamespacet (2 instanties live) |
| `tijdlijn` | nee | pass | — |
| `tijdveld` | ja | pass | ids genamespacet (2 instanties live) |
| `tipprompt` | ja | pass | — |
| `toestanden` | nee | pass | — |
| `trendlijn` | nee | pass | — |
| `uitklapper` | ja | pass | — |
| `veldfout` | nee | pass* | S-1: ids/namen niet genamespacet zonder gedrag |
| `veldgroep` | nee | pass* | S-1: ids/namen niet genamespacet zonder gedrag |
| `velduitleg` | ja | pass | — |
| `verbindingsstatus` | ja | pass | — |
| `vergelijkcode` | nee | pass | — |
| `vingerafdruk` | nee | pass | — |
| `voortgangsbalk` | ja | pass | — |
| `watermerk` | nee | pass | — |
| `wizard` | ja | pass | gedrag bouwt DOM |
| `zoekkeuze` | ja | pass | ids genamespacet (2 instanties live); gedrag bouwt DOM |
| `zoekveld` | ja | pass | ids genamespacet (2 instanties live) |

## 4. Bevindingen

### L-1 — Zonder gedrag worden ids, `for`-verwijzingen en formuliernamen niet genamespacet (midden)

**Bewijs (live, Lit):** twee instanties van elk van de 20 componenten met een interne id in de testpagina
(40 exemplaren) gaven **64 ids waarvan 17 dubbel**: `av-straat`, `av-postcode`, `av-plaats`, `fw-naam`,
`fw-mail`, `ib-in`, `ir-1`…`ir-4`, `iv-rel`, `iv-zoek`, `kl-gb`, `vf-mail`, `vf-fout`, `vg-1`, `vg-2`.
De labels van het tweede exemplaar wijzen daardoor naar de invoervelden van het eerste. Van de 20
id-componenten zijn er 8 zonder gedrag: `adresveld`, `formulierwerkvlak`, `ibanveld`, `invoerraster`,
`invoerveld`, `keuzelijst`, `veldfout`, `veldgroep`. `keuzekaarten` heeft twee radio's met
`name="kk-soort"`; twee exemplaren delen dus één radiogroep.

**Oorzaak:** `ports/js/gedrag.js:1756` `initialiseer()` keert bij een component zonder gedrag terug
(`ports/js/gedrag.js:1760-1763`) **vóórdat** `namespaceer(root)` op `ports/js/gedrag.js:1765` draait.

**Tegenstrijdig met:** `ports/README.md:56-58` en `ports/BUGS.md:181-183` ("de poorten lossen dat op met
een prefix per instantie"). De poortbestanden zelf zijn correct — ze roepen dezelfde kern aan als alle
andere — dus dit is een kern/generatorprobleem dat **alle tien** poorten raakt (de vanille-poort gebruikt
`opnieuw()`, dat dezelfde vroege return heeft).

**Niet gerepareerd:** de fix hoort in `ports/js/gedrag.js` (namespaceer vóór de `if (!fn)`-tak) of in
`ports/tools/bouw-poorten.mjs`; beide zijn buiten deze review. Handmatig `namespaceer` aanroepen in 88
Lit-bestanden zou door de generator weer worden overschreven.

### L-2 — `disconnectedCallback` belooft opruimen dat de kern niet doet (laag)

`ports/lit/componenten/knop.js:33-36` (identiek in alle 88) roept `opruimen()` aan; `ports/js/gedrag.js:1779-1783`
verwijdert alleen `data-deca-gedrag` en `data-deca-component`. Listeners en timers blijven staan —
bijvoorbeeld de `setInterval` van `aftelling` (`ports/js/gedrag.js:108`). De documentatie van `opruimen`
zegt zelf dat de caller eerst de markup vervangt; Lit doet dat niet bij een disconnect. Gevolg: een
`deca-aftelling` waarop op "Start" is geklikt blijft na het loskoppelen tikken, en na herkoppeling + een
nieuwe `initialiseer()` (de marker is immers weg) zouden listeners dubbel worden aangehangen. In de praktijk roept niemand
`initialiseer` opnieuw aan, dus dit is nu een latent lek, geen zichtbare fout. Niet gerepareerd
(`ports/js/` is buiten scope).

### L-3 — README belooft `className`, de Lit-poort gebruikt `extraClass` (laag, documentatie)

`ports/lit/README.md:34`: "neemt `className` en overige attributen over op de root". De Lit-poort heeft
bewust `extraClass` (`ports/lit/componenten/knop.js:21-23`), precies omdat `className` `HTMLElement`
zou schaduwen. "Overige attributen" worden niet naar `.port-component` gekopieerd; ze blijven op het
host-element `<deca-…>` staan (`ports/lit/componenten/knop.js:40`). De voorbeeldregel
`<deca-knop class="mijn-knop">` werkt als hostklasse, maar niet zoals de tekst suggereert.
De tekst komt uit de generator (`ports/tools/bouw-poorten.mjs:757`), dus niet lokaal gerepareerd.

### L-4 — Extra host-element om de canonieke root (laag, structureel)

Lit rendert in licht DOM maar wel ín het custom element: `<deca-knop><div class="port-component">…`.
`ports/css/port.css:271` stylelt alleen `.port-component`; voor `deca-*` is er geen `display`-regel.
Gemeten in de WebView: `display: inline` op de host, root breedte 270,8 px, geen zichtbare
layoutbreuk; Ember en vanille hebben deze extra laag niet. Geen defect, wel een verschil om te weten.

### L-5 — Kortstondig dubbele ids vóór `firstUpdated` (laag)

Twee instanties van bijvoorbeeld `deca-dialoog` renderen eerst allebei `id="dl-titel"`; pas in
`firstUpdated` zet de kern de prefix. Tussen eerste render en die microtask zijn de ids dubbel. Na het
mounten is alles uniek (live gecontroleerd). Alleen relevant voor code die synchroon na het toevoegen
aan de DOM meet.

### L-6 — `PORTS_ROOT` is de poortmap, niet de repo (laag, tooling)

Zie §1.1: met `PORTS_ROOT="$PWD"` meldt `controleer-syntax.mjs` "Alle 0 bestanden parsen" en sluit af
met 0 — een groene uitslag zonder controle. Een guard (`if (!resultaten.length) exit 1`) zou dat
voorkomen. `ports/tools/` is buiten scope.

## 5. Fixes

**Geen.** Alle 88 bestanden voldoen aan de gevraagde vorm, de markup is exact gelijk aan de spec, de
meta klopt, er is geen dubbele registratie, de nesting is geldig en de poort mount en werkt live. De
gevonden punten (L-1, L-2, L-3, L-6) zitten in de gedeelde kern `ports/js/gedrag.js`, de generator
`ports/tools/bouw-poorten.mjs` of de tooling; een lokale patch in `ports/lit/` zou de generator
tegenspreken en bij de volgende `bouw-poorten.mjs`-run verdwijnen. Daarom zijn ze gedocumenteerd en niet
gepatcht.

## 6. Onverifieerd en restrisico's

- **R-1 (onverifieerd):** visuele gelijkheid op pixelniveau met de vanille-referentie. Wel gemount,
  gemeten (breedte, `display`) en interactief getest, niet pixel-vergeleken.
- **R-2 (onverifieerd pad):** de escape van `${` en backticks in `escapeTemplateLiteral`
  (`ports/tools/lib/converteer.mjs`) wordt door geen van de 88 huidige spec-markups aangesproken. De
  code ziet er goed uit, maar is niet met echte inhoud bewezen.
- **R-3:** de live test gebruikte een zelfgebouwde esbuild-bundel van de werkboombronnen, niet
  `ports/lit/demo/bundel.js`. Die demo-bundel is apart gecontroleerd op inhoud (88 tags, alle 88
  markups) maar niet opnieuw gedraaid.
- **R-4:** `ports/lit/demo/bundel.js` is een gecommit artefact; als iemand de bronnen wijzigt zonder
  `bouw-demos.mjs` te draaien, loopt de demo achter. Nu in sync.
- **R-5:** L-1 blijft staan voor 9 componenten; de demos mounten er één per pagina, dus daar is niets
  zichtbaar.

## 7. Eindoordeel

Alle drie de voorgeschreven controles slagen (met de juiste `PORTS_ROOT`), alle 88 componenten zijn
live gemount en bediend, de markup is exact en de structuur is zonder uitzondering correct. De enige
punten zijn systemisch (kern/generator/tooling) en vallen buiten deze poort.

**satisfied: ja**
