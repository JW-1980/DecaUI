# Ronde 2 — gedeelde kern en de vijf draaiende poorten

- **Werkboom:** `.worktrees/r2-kern`, branch `review2/r2-kern`
- **Basiscommit:** `6deebc5` (Apply review findings to the generators)
- **Bereik van de wijzigingen:** `ports/js/**`, `ports/vanille/**`,
  `ports/index.html`, `ports/README.md` en dit bestand. `showcase/`,
  `ports/tools/`, `ports/spec/`, de andere poorten en de andere
  reviewbestanden zijn niet gewijzigd.
- **Werkwijze:** generatorvergelijking, de drie officiële controles, en een
  eigen `python3 -m http.server 8781` vanuit `ports/` die met de **gedeelde
  browser-tool** (Android 17, WebView) is bekeken. Alle getallen hieronder zijn
  in die browser gemeten; er is geen jsdom gebruikt en er zijn **geen
  screenshots** gemaakt (metingen zijn DOM-, attribuut- en layoutmetingen).

## 1. `ports/js/gedrag.js` is exact de generatoruitvoer

```sh
node ports/tools/bouw-gedrag.mjs
git diff --exit-code ports/js/gedrag.js
```

```
gedrag.js geschreven: 88 componenten, 44 met gedrag, 73819 bytes.
(geen uitvoer van git diff, exit 0)
```

Het bestand is byte voor byte gelijk aan de uitvoer van de generator; er staat
geen tijdstempel in, dus de vergelijking is scherp. **De generator en het
ingecheckte bestand lopen niet uiteen.** Er is dus niets te repareren en
`ports/js/gedrag.js` is niet aangeraakt.

Dezelfde controle op de tweede generator die deze poorten maakt:

```sh
node ports/tools/bouw-vanille.mjs
git status --short
```

```
Vanille-poort: 88 componenten, bundel 170365 bytes.
(alleen de hieronder genoemde wijzigingen; geen diff in ports/vanille/index.html,
 ports/vanille/index.js, ports/vanille/componenten.bundel.js of de 88 componenten)
```

`ports/vanille/index.html`, `index.js`, `componenten.bundel.js` en de 88
componentbestanden zijn dus actueel. `ports/vanille/app.js` wordt door die
generator **niet** geschreven; dat is het enige handgeschreven bestand in die
map (zie §6).

## 2. De vijf draaiende poorten in de browser

Server: `cd ports && python3 -m http.server 8781` (achtergrond). Elke pagina is
vers geladen; daarna zijn de tellingen in de DOM opgevraagd. `console` is na
elke pagina met de browserlog gelezen: **geen enkele regel**, dus ook geen
fouten en geen throttling-waarschuwingen.

| Poort | URL | roots | `ja` | `geen` | `fout`/`bezig` | unieke prefixen | id's op pagina | dubbele id's | console |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| vanille | `/vanille/index.html` | 88 | 44 | 44 | 0 / 0 | 88 | 34 | 0 | leeg |
| React | `/react/demo/index.html` | 88 | 44 | 44 | 0 / 0 | 88 | 33 | 0 | leeg |
| Lit | `/lit/demo/index.html` | 88 | 44 | 44 | 0 / 0 | 88 | 33 | 0 | leeg |
| Alpine | `/alpine/index.html` | 88 | 44 | 44 | 0 / 0 | 88 | 32 | 0 | leeg |
| jQuery | `/jquery/index.html` | 88 | 44 | 44 | 0 / 0 | 88 | 32 | 0 | leeg |
| DeepSeek `#adresveld/obj` | `/deepseek/index.html#adresveld/obj` | 5 kaarten | — | — | 0 | 5 (`dc1-`…`dc5-`) | 28 | 0 | leeg |

Toelichting bij de aantallen:

- **34 id's in vanille** = 32 component-id's + de paginabrede `port-zoek` en
  `port-grid`; die twee horen niet bij een component en horen dus ongeprefixt te
  blijven. React heeft er 33 (32 + de mountplaats `root`), Lit 33 (32 + `app`),
  Alpine en jQuery 32.
- De **wortel verschilt per framework**: in vanille, React, Alpine en jQuery is
  dat de `.port-component`-div, in Lit het custom element
  (`<deca-adresveld data-deca-prefix="dc3-" data-deca-gedrag="geen">`). In alle
  vijf dragen 88 wortels een eigen prefix.
- **DeepSeek `#adresveld/obj`:** 5 kaarten (Adresplaatje, Adresetiket,
  Huisnummerbord, Naamlabel, Deurbelplaat) met de prefixen `dc1-` … `dc5-`,
  3 id's per kaart (`av-straat`, `av-postcode`, `av-plaats`), 0 dubbele id's.
  Van de **16 `for`-verwijzingen** op de pagina resolven er **16/16**: 15 zitten
  in een kaart en wijzen naar een id **in dezelfde kaart**, de zestiende is het
  zoeklabel `ds-zoek` van de labpagina zelf. `data-deca-gedrag="fout"`: 0.

## 3. Naamgeving — bewijs dat G-1 weg is

De ronde-1-bevinding **G-1** was: `initialiseer()` keerde terug vóór
`namespaceer()` voor de 44 componenten zonder gedrag, waardoor twee exemplaren
id's, labels en radiogroepen deelden.

Gemeten in deze ronde:

| Meting | Uitkomst |
| --- | --- |
| Id's binnen componentwortels (vanille) | 32, waarvan **0 zonder de prefix van hun eigen wortel** |
| `adresveld`, eerste exemplaar (vanille) | prefix `dc3-`; id's `dc3-av-straat`, `dc3-av-postcode`, `dc3-av-plaats`; alle 3 `label[for]` resolven **binnen dezelfde wortel** |
| `adresveld`, tweede exemplaar (vanille) | prefix `dc89-`; id's `dc89-av-*`; **0 overlappende id's** met het eerste |
| Labelklik in het tweede exemplaar | focus komt op `dc89-av-straat`, dus in het tweede exemplaar (niet op `dc3-…`) |
| `adresveld` in React, Lit, Alpine, jQuery | 3/3 id's geprefixt, 3/3 labels resolven in de eigen wortel |
| `keuzekaarten`, twee exemplaren (vanille) | radionamen `dc39-kk-soort` en `dc89-kk-soort`; **geen gedeelde naam**; beide exemplaren kunnen onafhankelijk aangevinkt worden (`true` / `true`) |
| `data-deca-gedrag` in alle vijf poorten | 44 × `ja`, 44 × `geen`, 0 × `fout`, 0 × `bezig` |

De radiogroep was het tweede half van G-1 (twee exemplaren zaten in dezelfde
groep); ook dat is gemeten en weg.

## 4. Herstart: één toggle per klik, geen dubbele prefix

| Scenario | Uitkomst |
| --- | --- |
| vanille, `DecaVanille.uitklapper.maak(root)` **twee keer**, daarna twee klikken | `aria-expanded` `true → false → true` (één toggle per klik, dus geen dubbele listeners); prefix blijft `dc77-`, geen `dc77-dc77-…` |
| vanille, de echte knop **Opnieuw** twee keer op de adresveld-kaart | id's blijven `dc3-av-*`; 0 dubbele id's in het document |
| vanille, `dialoog` (gedrag + id's) twee keer opnieuw | id blijft `dc20-dl-titel`, `aria-labelledby` blijft naar dat id wijzen |
| Lit, `DecaGedrag.opnieuw('uitklapper', root)` | prefix `dc77-` blijft, `aria-expanded` `true → false → true` |
| React, Alpine, jQuery, `DecaGedrag.opnieuw('uitklapper', root)` | idem: prefix stabiel, `true → false → true` |

## 5. De drie officiële controles

Vanuit de worktreeroot, met `PORTS_ROOT` op de ports-map:

```sh
PORTS_ROOT="$PWD/ports" node <main>/ports/tools/controleer-syntax.mjs
PORTS_ROOT="$PWD/ports" node <main>/ports/tools/controleer-poorten.mjs
PORTS_ROOT="$PWD/ports" node <main>/ports/tools/vergelijk-markup.mjs
```

| Commando | Uitkomst | Exit |
| --- | --- | ---: |
| `controleer-syntax.mjs` | 10 bibliotheken × 88 = 880 bestanden, 0 fouten, "Alle 880 bestanden parsen." | 0 |
| `controleer-poorten.mjs` | 12 doelen × 88 = 1056 cellen, `pass=88 fail=0` per doel (Vanille, React, Preact, Solid, Vue, Angular, Svelte, Lit, Alpine, jQuery, Ember, DeepSeek) | 0 |
| `vergelijk-markup.mjs` | 11 poorten `ok`, "Alle 88 componenten hebben in alle 11 poorten dezelfde klassen." | 0 |

Aanvullend gemeten, omdat de README hierover tegenstrijdig was:

| Variant | Uitkomst |
| --- | --- |
| `PORTS_ROOT="$PWD/ports"` (ports-map) | alle drie exit 0 |
| `PORTS_ROOT="$PWD"` (repo-root) | alle drie exit 0 — de controles herkennen beide vormen |
| zonder `PORTS_ROOT`, scripts uit de hoofdwerkmap | gebruikt de ports-map van de hoofdwerkmap |
| zonder `PORTS_ROOT`, scripts uit deze worktree | faalt op de ontbrekende npm-hulppakketten in `ports/.tools/` (niet in git) |

## 6. Wat ik heb gerepareerd

### F1 — (hoog) elke klik in een kaart filterde de galerij

**Locatie:** `ports/vanille/app.js:66-72`.

`const chips = $$('[data-cat]')` selecteerde niet alleen de 14 filterchips maar
ook de 88 `.port-kaart`-artikelen, die elk een `data-cat` dragen. Daardoor kreeg
**elke kaart** de chip-handler: één klik op een kaartnaam zette `categorie` op de
categorie van die kaart en filterde de hele galerij. Gemeten vóór de fix:

```
klik op de kaartnaam "Knop"            → telling 9 van 88 (Basisbediening)
klik op de Markup-knop van "adresveld" → telling 21 van 88 (Formulieren en invoer)
kaarten met aria-pressed="false"        → 88 van 88
```

Die 21 is de scherpste aanwijzing: de Markup-knop zit **in** de kaart, dus de
klik borrelde door naar de kaart-handler en filterde de galerij op de categorie
van die kaart — precies wat een gebruiker niet verwacht.

Dezelfde lus zette dus ook `aria-pressed` op alle 88 artikelen.

**Fix:** de selector is versmald tot de filterbalk:

```js
const chips = $$('.port-chip[data-cat]');
```

Gemeten ná de fix:

```
klik op de kaart "Knop"        → 88 van 88 zichtbaar, 0 kaarten met aria-pressed
klik op de Markup-knop         → 88 van 88 zichtbaar (het paneel blijft op "Laden…", zie §8)
klik op chip "Formulieren..."  → 21 van 88, chip aria-pressed=true, "Alles"=false
klik op chip "Alles"           → 88 van 88
zoeken op "adres"              → 2 van 88
zoeken op "zzzz"               → 0 van 88 en de melding "Geen component gevonden" zichtbaar (105 px hoog)
```

De fix staat in het enige handgeschreven bestand van de vanille-poort; de
generator schrijft `app.js` niet, dus hij overleeft `bouw-vanille.mjs`
(gecontroleerd: na regeneratie blijft alleen deze wijziging staan).

### F2 — (laag) de README sprak zichzelf tegen over `PORTS_ROOT`

**Locatie:** `ports/README.md:108-120`.

De ene alinea zei dat `PORTS_ROOT` zowel de ports-map als de repo-root mag zijn;
de volgende zei dat `PORTS_ROOT="$PWD"` (de repo-root) `spec/` niet vindt.
Gemeten: **beide vormen geven exit 0** op alle drie de controles. De twee
alinea's zijn vervangen door één kloppende beschrijving (ports-map of repo-root,
exit 2 als er geen `spec/componenten` is, en wat er zonder de variabele gebeurt).

### F3 — (laag) de README claimde dat er nooit een echte browser is gebruikt

**Locatie:** `ports/README.md:42-47` en `:150-156`.

"een echte browser is in deze review niet gebruikt" is na deze ronde onjuist.
Beide passages zijn bijgewerkt: de statustabel komt uit de bouwcontrole
(jsdom + echte compilers), en de vijf draaiende poorten zijn daarnaast in een
echte browser gemeten, met verwijzing naar dit bestand. Layout, animaties en
pixelgelijkheid blijven expliciet ongemeten.

### Geen defect gevonden

- **`ports/index.html`:** 19 `href`/`src`-verwijzingen, alle 19 resolven; geen
  dubbele id's; de getallen 88 / 11 / 968 / 880 / 1056 kloppen met de metingen
  (88 componenten, 11 implementaties, 88 × 11 = 968 poortbestanden, 88 × 10 =
  880 varianten, 88 × 12 = 1056 reviewcellen). Niets gewijzigd.
- **`ports/js/helpers.js` en `ports/js/index.mjs`:** geen meetbaar defect;
  `helpers.js` is een bewuste kopie van de showcase-bron.
- **`ports/js/gedrag.js`:** identiek aan de generatoruitvoer (§1). Een defect
  hier is per definitie een defect in `ports/tools/gedrag-kern.js` en dat valt
  buiten deze scope.

## 7. Systemische punten (vastgelegd, niet gewijzigd)

1. **De kern is een build-artefact.** `ports/js/gedrag.js` komt byte voor byte
   uit `tools/bouw-gedrag.mjs` + `tools/gedrag-kern.js`. Elke kernfix moet in de
   sjabloon; er is geen automatische controle die bewijst dat het ingecheckte
   bestand bij de generator hoort (de vergelijking in §1 is handwerk). Aanrader:
   die vergelijking als check toevoegen.
2. **De vanille-poort is grotendeels gegenereerd.** `index.html`, `index.js`,
   `componenten.bundel.js` en de 88 componenten komen uit `bouw-vanille.mjs`
   (bevestigd door opnieuw te genereren: geen diff). Een markupdefect daar is
   een generatorprobleem; alleen `app.js` is handwerk.
3. **Dode payload in de vanille-poort.** `ports/vanille/index.html` laadt
   `index.js` (`window.DECA_PORT_INDEX`, 43.095 bytes), maar `app.js` bouwt er
   alleen een `Map` van (`perId`) die direct met `void perId` wordt weggegooid. De nette
   fix zit in de generator (scripttag weg of de index echt gebruiken); niet
   gewijzigd.
4. **De controles vervuilen de werkboom.** `controleer-poorten.mjs` schrijft bij
   elke run `ports/review/matrix.json` opnieuw met een nieuwe
   `gegenereerd`-tijdstempel. Na de runs is dat bestand teruggezet naar HEAD; het
   staat niet in deze commit.
5. **Kernbeperkingen uit `review/kern.md` blijven staan:** het root-element zelf
   wordt niet genamespacet, elk `name`-attribuut krijgt een prefix, timers in
   handlers overleven een herstart en listeners die een handler later toevoegt
   worden niet opgeruimd. In deze ronde zijn ze niet als fout gezien (de wortels
   in de poorten dragen geen id/naam, en de behaviors voegen geen listeners
   binnen een handler toe).
6. **DeepSeek heeft nu een dubbele naamgeving.** `ports/deepseek/lab.js:165`
   roept na `component.maak(vak)` nog `DecaGedrag.namespaceer(vak)` — de
   ronde-1-workaround. Met de nieuwe kern is dat een no-op (`decaGenamespaced`
   staat al op `ja`); het is niet fout, maar de regel mag weg. Buiten scope.

## 8. Restrisico's en wat niet is gemeten

- **Alleen de gevraagde doelen.** De vijf draaiende poorten en DeepSeek
  `#adresveld/obj` zijn in de browser bekeken. De andere 87 DeepSeek-componenten,
  de tweede DeepSeek-familie (`neu`) en de poorten zonder demopagina (Vue,
  Angular, Svelte, Solid, Preact, Ember) zijn deze ronde alleen via de
  automatische controles gedekt.
- **Geen pixels.** Er zijn geen screenshots gemaakt; layout, animaties,
  focusringen, `showModal()`/top-layer, scrollgedrag en donker thema-contrast
  zijn niet visueel beoordeeld. Wel gemeten: het thema schakelt en bewaart
  (`localStorage`), filters verbergen echt (verborgen kaarten hebben
  `display:none` en hoogte 0).
- **Niet alle 44 behaviors doorgklikt.** Gericht getest: `uitklapper` (herstart),
  `adresveld` en `keuzekaarten` (duplicaten), `dialoog` (prefix + aria), de
galerijfilters, de lege toestand en de Opnieuw-knop.
- **`fetch()` werkt niet in deze browser-tool.** De Markup-knop zet zijn vak op
  "Laden…" en disabled, maar het paneel vult niet: `fetch('index.js')` (een
  bestand dat als `<script>` wél laadt) settle't in deze WebView niet, en de
  serverlog toont **geen** verzoek voor `spec/componenten/adresveld.json`
  terwijl `curl` datzelfde bestand met 200 en 3126 bytes serveert. Het laadpad
  van de Markup-knop is dus in deze omgeving niet bewezen — en ook niet
  weerlegd. Buiten de browser-tool is niets aan die code veranderd.
- **De Opnieuw-knop is cosmetisch rafelig.** Het label springt na een vaste
  1100 ms terug naar "Opnieuw", ook als je binnen die tijd nog een keer start.
  Geen functiefout, niet gerepareerd.
- **`opruimen()` is geen stopknop** en listeners van dynamisch toegevoegde
  handlers worden niet opgeruimd; zie `review/kern.md` §restrisico's. In deze
  ronde niet opnieuw gemeten.

## 9. Oordeel

**G-1 (ronde 1) is opgelost.** De 44 componenten zonder gedrag worden nu wél
genamespacet: in alle vijf draaiende poorten dragen 88 van 88 wortels een eigen
prefix, de 32 component-id's in vanille zijn allemaal geprefixt, twee exemplaren
van `adresveld` hebben verschillende id's zonder overlap, hun labels wijzen
binnen het eigen exemplaar, en twee `keuzekaarten` hebben onafhankelijke
radiogroepen. De herstartpaden verdubbelen geen prefix en geven geen dubbele
listeners (één toggle per klik). De generator en het ingecheckte kernbestand
zijn identiek, en de drie officiële controles slagen.

**satisfied: ja** — voor `ports/js/gedrag.js` zoals het in deze werkboom staat,
de vijf draaiende poorten en de twee plaatselijke reparaties hierboven. De
kanttekening is dezelfde als in ronde 1: de kern is een build-artefact, dus een
toekomstige wijziging in `tools/gedrag-kern.js` moet opnieuw met
`bouw-gedrag.mjs` naar `ports/js/gedrag.js` (en met `bouw-demos.mjs` naar de
React- en Lit-bundels) worden gebracht; daar is nog geen automatische controle
voor.
