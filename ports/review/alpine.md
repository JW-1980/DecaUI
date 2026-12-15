# Alpine.js-poort — sceptische review

- **Werkboom:** `.worktrees/alpine-jquery`, branch `review/alpine-jquery`
- **Basiscommit:** `3590d51` (Add markup parity check and let checkers target a worktree)
- **Bereik:** 88 fragmenten in `ports/alpine/componenten/`, `ports/alpine/fragmenten.js`,
  `ports/alpine/index.html`. De gedeelde kern `ports/js/gedrag.js` en de generator
  `ports/tools/bouw-poorten.mjs` zijn alleen gelezen, niet gewijzigd.
- **Werkwijze:** parse5-DOM-vergelijking per fragment met
  `ports/spec/componenten/<id>.json`, exacte vergelijking van `fragmenten.js` met de
  bestanden, controle van de galerij en laadorde, een runtime-stub voor de
  naamruimte-logica van de kern, en `curl` tegen de al eerder live geteste galerij.
  De browser-tool is niet gebruikt (een andere agent gebruikt die).

## Commands en resultaten

De checkers verwachten `PORTS_ROOT` = de `ports`-map. De letterlijke opdracht met
`cwd` = worktree-root zou `<worktree>/spec/componenten` zoeken en direct falen;
daarom vanuit `ports/` gedraaid:

```sh
cd ports   # vanuit .worktrees/alpine-jquery
PORTS_ROOT="$PWD" node /data/user/0/com.androidharness.app/files/github-projects/DecaUI-a89fc521/ports/tools/controleer-syntax.mjs
PORTS_ROOT="$PWD" node /data/user/0/com.androidharness.app/files/github-projects/DecaUI-a89fc521/ports/tools/controleer-poorten.mjs
PORTS_ROOT="$PWD" node /data/user/0/com.androidharness.app/files/github-projects/DecaUI-a89fc521/ports/tools/vergelijk-markup.mjs
```

Resultaten (exit 0):

```
Syntaxcontrole
  alpine   ok=88 fout=0
  jquery   ok=88 fout=0
  (alle 10 frameworks: 88/88; samen 880 bestanden)

Reviewmatrix
  Alpine.js            pass=88 fail=0
  jQuery               pass=88 fail=0
  (alle 12 doelen: 88/0)

Klassenpariteit
  alpine   ok
  jquery   ok
  Alle 88 componenten hebben in alle 11 poorten dezelfde klassen.
```

Aanvullend:

- `node --check ports/alpine/fragmenten.js` → ok; in een VM geeft
  `window.DECA_ALPINE` precies 88 sleutels.
- `curl` (galerij is byte-identiek aan de worktree):
  `alpine/index.html` 200 (31.670 B), `alpine/fragmenten.js` 200 (89.050 B),
  `vendor/alpine.min.js` 200 (55.969 B). Laadorde in de served HTML:
  `helpers.js` → `gedrag.js` → `alpine.min.js` → `fragmenten.js` → inline vulscript.

## De 88 componenten

`bestand` = root, `x-data`, `x-init`, `fragmenten.js`-sleutel en galerijkaart
gecontroleerd. `duplicaat` = twee exemplaren op één pagina. Alle 88 bestanden
slagen voor de bestandscontrole; 9 hebben een **systemisch** duplicaatprobleem
in de gedeelde kern (zie F1), niet in het fragment zelf.

| # | id | naam | gedrag | bestand | duplicaat | notitie |
| ---: | --- | --- | --- | --- | --- | --- |
| 1 | `aantal` | Aantal | nee | pass | pass |  |
| 2 | `actiedialoog` | Actiedialoog | ja | pass | pass |  |
| 3 | `adresveld` | Adresveld | nee | pass | **issue** | kern namespacet niet (geen gedragsfunctie) |
| 4 | `afbeelding` | Afbeelding | nee | pass | pass |  |
| 5 | `aftelling` | Aftelling | ja | pass | pass |  |
| 6 | `ai-knoppen` | AiKnop | ja | pass | pass |  |
| 7 | `ai-statusitem` | AiStatusitem | nee | pass | pass |  |
| 8 | `bannerkaart` | BannerKaart | nee | pass | pass |  |
| 9 | `bedrag` | Bedrag | nee | pass | pass |  |
| 10 | `bedragveld` | Bedragveld | ja | pass | pass |  |
| 11 | `bestandskiezer` | Bestandskiezer | ja | pass | pass |  |
| 12 | `bewaarstatus` | Bewaarstatus | ja | pass | pass |  |
| 13 | `briefdocument` | BriefDocument | nee | pass | pass |  |
| 14 | `bronfilter` | Bronfilter | ja | pass | pass |  |
| 15 | `codeblok` | Codeblok | nee | pass | pass | pre-witruimte; niet zichtbaar |
| 16 | `codeveld` | Codeveld | ja | pass | pass |  |
| 17 | `datatabel` | DataTabel | nee | pass | pass |  |
| 18 | `datumbereik` | Datumbereik | nee | pass | pass |  |
| 19 | `datumveld` | Datumveld | ja | pass | pass |  |
| 20 | `dialoog` | Dialoog | ja | pass | pass |  |
| 21 | `documentviewer` | Documentviewer | ja | pass | pass |  |
| 22 | `formuliervoet` | FormulierVoet | nee | pass | pass |  |
| 23 | `formulierwerkvlak` | Formulierwerkvlak / FormulierSectie | nee | pass | **issue** | kern namespacet niet (geen gedragsfunctie) |
| 24 | `gegevenslijst` | Gegevenslijst | nee | pass | pass |  |
| 25 | `getalveld` | Getalveld | ja | pass | pass |  |
| 26 | `grafiek` | Grafiek | nee | pass | pass |  |
| 27 | `handelingregel` | Handelingregel | ja | pass | pass |  |
| 28 | `herkomstlabel` | Herkomstlabel | nee | pass | pass |  |
| 29 | `herstelsleutel` | HerstelsleutelBlok | nee | pass | pass |  |
| 30 | `hulp` | HulpPaneel | nee | pass | pass |  |
| 31 | `hulpknop` | HulpKnop | ja | pass | pass |  |
| 32 | `ibanveld` | IbanVeld / IbanWeergave | nee | pass | **issue** | kern namespacet niet (geen gedragsfunctie) |
| 33 | `invoerraster` | Invoerraster | nee | pass | **issue** | kern namespacet niet (geen gedragsfunctie) |
| 34 | `invoerveld` | Invoerveld | nee | pass | **issue** | kern namespacet niet (geen gedragsfunctie) |
| 35 | `kaart` | Kaart | nee | pass | pass |  |
| 36 | `kalender` | Kalender | ja | pass | pass |  |
| 37 | `kbd` | Kbd | nee | pass | pass |  |
| 38 | `kerncijfer` | Kerncijfer / Kerncijfers | nee | pass | pass |  |
| 39 | `keuzekaarten` | Keuzekaarten | nee | pass | **issue** | kern namespacet niet (geen gedragsfunctie) |
| 40 | `keuzelijst` | Keuzelijst | nee | pass | **issue** | kern namespacet niet (geen gedragsfunctie) |
| 41 | `kleurkiezer` | KleurKiezer | ja | pass | pass |  |
| 42 | `kleurveld` | Kleurveld | ja | pass | pass |  |
| 43 | `knop` | Knop | ja | pass | pass |  |
| 44 | `knoppengroep` | Knoppengroep / Knoppenrij | ja | pass | pass |  |
| 45 | `laadindicator` | Laadindicator | nee | pass | pass |  |
| 46 | `lijstregel` | Lijstregel | nee | pass | pass |  |
| 47 | `maskerveld` | Maskerveld | ja | pass | pass |  |
| 48 | `meer-uitleg` | MeerUitleg | ja | pass | pass |  |
| 49 | `melding` | Melding | ja | pass | pass |  |
| 50 | `paginakop` | Paginakop | nee | pass | pass |  |
| 51 | `paginering` | Paginering | ja | pass | pass |  |
| 52 | `percentage` | Percentage | nee | pass | pass |  |
| 53 | `periodekiezer` | Periodekiezer | ja | pass | pass |  |
| 54 | `qr-code` | QrCode | ja | pass | pass |  |
| 55 | `rapportcontainer` | RapportContainer | nee | pass | pass |  |
| 56 | `reactiedraad` | Reactiedraad | ja | pass | pass |  |
| 57 | `regeltabel` | Regeltabel / regelLabel | nee | pass | pass |  |
| 58 | `revisiehistorie` | Revisiehistorie | nee | pass | pass |  |
| 59 | `schakelaar` | Schakelaar | ja | pass | pass |  |
| 60 | `sectiekop-met-acties` | Sectiekop | nee | pass | pass |  |
| 61 | `selectievakje` | Selectievakje | ja | pass | pass |  |
| 62 | `sleepzones` | SleepZones | ja | pass | pass |  |
| 63 | `sorteerbaar` | Sorteerbaar | ja | pass | pass |  |
| 64 | `stapper` | Stapper | nee | pass | pass |  |
| 65 | `statusitem` | Statusitem | nee | pass | pass |  |
| 66 | `statuslabel` | Statuslabel | nee | pass | pass |  |
| 67 | `syncstatus` | Syncstatus | ja | pass | pass |  |
| 68 | `tabel` | Tabel / TabelKop / TabelRij / TabelCel / TabelScroller / TabelSkelet | ja | pass | pass |  |
| 69 | `tabelhulp` | SorteerKop / TabelWerkbalk / TabelGeenResultaat | ja | pass | pass |  |
| 70 | `takenlijst` | Takenlijst / Taak | ja | pass | pass |  |
| 71 | `terugdraaidialoog` | Terugdraaidialoog | ja | pass | pass |  |
| 72 | `tijdlijn` | Tijdlijn | nee | pass | pass |  |
| 73 | `tijdveld` | Tijdveld | ja | pass | pass |  |
| 74 | `tipprompt` | TipPromptKaart | ja | pass | pass |  |
| 75 | `toestanden` | LegeToestand / Skelet / Laden / LaadSkelet | nee | pass | pass |  |
| 76 | `trendlijn` | Trendlijn | nee | pass | pass |  |
| 77 | `uitklapper` | Uitklapper | ja | pass | pass |  |
| 78 | `veldfout` | VeldFout | nee | pass | **issue** | kern namespacet niet (geen gedragsfunctie) |
| 79 | `veldgroep` | Veldgroep | nee | pass | **issue** | kern namespacet niet (geen gedragsfunctie) |
| 80 | `velduitleg` | VeldUitleg | ja | pass | pass |  |
| 81 | `verbindingsstatus` | Verbindingsstatus | ja | pass | pass |  |
| 82 | `vergelijkcode` | Vergelijkcode | nee | pass | pass |  |
| 83 | `vingerafdruk` | VingerafdrukBlok | nee | pass | pass |  |
| 84 | `voortgangsbalk` | Voortgangsbalk | ja | pass | pass |  |
| 85 | `watermerk` | Watermerk | nee | pass | pass |  |
| 86 | `wizard` | Wizard | ja | pass | pass |  |
| 87 | `zoekkeuze` | Zoekkeuze | ja | pass | pass |  |
| 88 | `zoekveld` | Zoekveld | ja | pass | pass |  |

**Tellingen:** 88 bestanden, 88 root-elementen, 88 `x-data`, 88 exacte `x-init`,
88 sleutels in `fragmenten.js`, 88 galerijkaarten, 44 gedragsfuncties. Twintig
componenten hebben id's (32 id's); 8 daarvan hebben geen gedragsfunctie
(17 id's). Samen met `keuzekaarten` (2 formuliernamen, geen id) zijn dat de
9 getroffen componenten uit F1.

## Bevindingen

### F1 — (hoog, systemisch) 9 statische componenten krijgen geen id/naam-prefix

**Locatie:** `ports/js/gedrag.js:1756-1766`, met name de vroege return op
regel 1759-1763 vóór `namespaceer(root)` op regel 1765.

```js
const fn = gedrag[id];
if (!fn) {
  root.dataset.decaGedrag = 'geen';
  return false;          // ← namespaceer() wordt hier nooit bereikt
}
root.dataset.decaGedrag = 'bezig';
namespaceer(root);
```

`initialiseer()` wordt door Alpine aangeroepen via `x-init` (zie
`ports/alpine/componenten/<Naam>.html`, regel 8) en door jQuery via `opnieuw()`
(`ports/jquery/componenten/<Naam>.js:23`). Voor de 44 componenten zonder
gedragsfunctie stopt de functie vóór het namespacing, terwijl juist daar
`id`/`for`/`aria-*`/`name` in de canonieke markup staan.

**Bewijs (runtime-stub, geen browser nodig):**

```
initialiseer('adresveld', {nodeType:1,dataset:{}})   → false, gedrag=geen, prefix=undefined
initialiseer('keuzekaarten', {nodeType:1,dataset:{}}) → false, gedrag=geen, prefix=undefined
initialiseer('dialoog', {nodeType:1,dataset:{}})      → true,  gedrag=ja,   prefix=dc1-
```

**Gevolgen bij twee exemplaren op één pagina:**

- `ports/alpine/componenten/Adresveld.html:12-21`: tweemaal
  `for="av-straat"` + `id="av-straat"` (en `av-postcode`, `av-plaats`).
  Beide labels wijzen naar het eerste invoerveld; de tweede set is onbereikbaar
  voor hulpsoftware. Dezelfde fout in `ports/jquery/componenten/Adresveld.js:15`.
- `ports/alpine/componenten/Invoerraster.html:11-14`: `ir-1`..`ir-4` dubbel.
- `ports/alpine/componenten/Keuzekaarten.html:13,18`: beide radio's houden
  `name="kk-soort"`; er is geen `<form>`, dus twee exemplaren zitten in dezelfde
  radiogroep: een keuze in het ene exemplaar vinkt het andere uit. Zelfde in
  `ports/jquery/componenten/Keuzekaarten.js:15`.
- Ook `formulierwerkvlak` (`fw-naam`, `fw-mail`), `ibanveld` (`ib-in`),
  `invoerveld` (`iv-rel`, `iv-zoek`), `keuzelijst` (`kl-gb`), `veldfout`
  (`vf-mail`, `vf-fout`) en `veldgroep` (`vg-1`, `vg-2`) zijn geraakt.

**Fix:** niet toegepast. De enige correcte plek is `ports/js/gedrag.js` (valt
buiten de opdracht) of een workaround in 18 gegenereerde bestanden plus
`fragmenten.js`/`bundel.js`; dat is een systemisch probleem, geen lokaal
poortdefect. Zie "Fixes".

### F2 — (laag, generator) extra witruimte in `<pre>` bij Codeblok

**Locatie:** `ports/alpine/componenten/Codeblok.html:13-20` en
`ports/alpine/fragmenten.js:17`; oorzaak `ports/tools/lib/converteer.mjs:191-197`
(`indent()` zet twee spaties vóór elke niet-lege regel en `trimStart()` de
oorspronkelijke inspringing).

De spec heeft binnen `<pre>` tekstknopen `"\n"`; het Alpine-fragment heeft
`"\n  "` (2 spaties extra op de regels 2-9). Een canonieke DOM-vergelijking
geeft exact één verschil:

```
[0]/div[1]/pre[1]: text "\n  " != "\n"
```

De jQuery-poort is hier exact (de HTML-string wordt niet geïndenteerd). Visueel
is het verschil verwaarloosbaar: `.codeblok__rij` is `display: flex`
(`ports/css/deca.css:2494-2497`), dus de rijen zijn blokniveau en de spaties
staan tussen de rijen, niet in de rijertekst. Niet gefixt: dit zit in de
generator en is geen zichtbaar defect.

### F3 — (laag, documentatie) README's beloven bestanden en API die er niet zijn

**Locatie:** `ports/alpine/README.md:28-29,34-39` en
`ports/jquery/README.md:28-29,34-39` (gegenereerd door `leesmij()` in
`ports/tools/bouw-poorten.mjs:685+`).

- `index.js` bestaat niet in deze poorten; Alpine heeft `fragmenten.js`,
  jQuery heeft `bundel.js`.
- Alpine heeft geen `meta`-export en geen `className`-doorgeving; de metadata
  staat in `data-naam`/`data-categorie`. jQuery heeft `META` per component en
  alleen een `className`-optie, geen willekeurige attributen.
- De usage-snippet noemt alleen de vendor; `helpers.js` en `gedrag.js` ontbreken
  (Alpine `README.md:17-23`, jQuery `README.md:17-23`). Zonder `gedrag.js`
  gooit Alpine's `x-init` een fout; jQuery doet dan stil niets.
- De claim op regel 36-37 ("id's, for-verwijzingen en formuliernamen krijgen per
  instantie een prefix") is onjuist voor de 9 componenten uit F1.

Niet gefixt: de tekst komt uit de gedeelde generator en geldt voor alle
tien poorten; handmatig aanpassen zou bij hergeneratie verdwijnen.

### F4 — (info) galerij en laadorde zijn correct

`ports/alpine/index.html:639-652`: `helpers.js` → `gedrag.js` →
`alpine.min.js` → `fragmenten.js` → inline script. Het script vult eerst alle
`[data-alpine-vak]`-vakken en roept daarna `Alpine.initTree(grid)` aan
(regel 646-651). De vendor is Alpine 3.17.6 en zet `start()` in een microtask;
de expliciete `initTree` loopt dus vóór `start()`. Alpine's `_x_marker`-guard
voorkomt dubbele initialisatie. De galerij bevat 88 kaarten met exact de 88
spec-ids en de juiste namen/categorieën. `curl` geeft 200 op alle gebruikte
bestanden; de worktree-bestanden zijn byte-identiek aan de geserveerde versie.

### F5 — (info) bronfout BUG-006 is overgenomen, geen poortfout

`hulp` en `paginakop` bevatten `href="#"` (bron: `ports/BUGS.md:147-159`). Dat
is een showcasestoring, geen Alpine/jQuery-defect; niet gewijzigd.

## Fixes

**Geen lokale fixes toegepast.** De drie voorgeschreven checks slagen; alle 88
fragmenten voldoen aan de vormeisen (één root, `port-component`, `data-deca`,
`x-data`, exact gequoteerde `x-init`, 88/88 in `fragmenten.js`). De enige
end-to-end-fout (F1) zit in `ports/js/gedrag.js`, dat volgens de opdracht niet
mag worden gewijzigd; de witruimte (F2) en README's (F3) komen uit de gedeelde
generator. Een handmatige workaround in de poortbestanden zou 18 gegenereerde
bestanden raken en bij hergeneratie verdwijnen; dat is geen lokale fix maar een
tweede implementatie van de kern.

## Restrisico's en onverifieerd

- **Live browservalidatie niet opnieuw uitgevoerd.** De browser-tool is niet
  gebruikt; de galerij is via `curl` gecontroleerd (200, juiste laadorde) en de
  bestaande live-notitie (88/88) is niet opnieuw bewezen. `Alpine.initTree` vóór
  `Alpine.start()` is statisch beredeneerd, niet in deze run uitgevoerd.
- **Interacties van de 44 gedragscomponenten niet doorgklikt.** Wel statisch:
  44/44 gedragsfuncties, 75/75 eenvoudige `root.querySelector`-selectors
  aanwezig in de spec, alle `#`-lookups via `decaNs(root)`.
- **Duplicaatgedrag van de 9 statische componenten** is met de runtime-stub
  bewezen, niet in een echte browser met twee exemplaren.
- **Codeblok-witruimte** is niet visueel gemeten; de CSS maakt het verschil
  aannemelijk onzichtbaar.
- **Geen unmount-cleanup:** Alpine/jQuery roepen `opruimen()` niet aan; de
  langste timer (`aftelling`) stopt na 15 s, dus het lek is beperkt.
- **Bronfout BUG-006** (`href="#"`) blijft in de markup staan.

## Eindoordeel — ronde 1 (achterhaald)

Alle 88 Alpine-bestanden zijn structureel in orde en de drie officiële checks
slagen (88/88). De expliciete eis "id's/namen worden door de kern genamespaced;
duplicaatveilig" faalt echter voor 9 van de 88 componenten door F1 in
`ports/js/gedrag.js`. Dat bestand valt buiten deze worktree, dus de review kan
het doel niet volledig goedkeuren.

**satisfied: nee** — oordeel van ronde 1; in ronde 3 herzien (zie het laatste
oordeel onderaan dit bestand).

Zodra de kern `namespaceer(root)` vóór de `gedrag[id]`-controle uitvoert (of de
kern op een andere manier alle 88 roots namespaceert), zijn deze 88 fragmenten
zonder wijziging in orde en wordt dit `ja`.

## Ronde 3 — na de kernfix

- **Werkboom:** `.worktrees/r3-alpine-jquery`, branch `review3/r3-alpine-jquery`
- **Basiscommit:** `1cbf40e` (huidige `main`; `git merge-base --is-ancestor main HEAD`
  is waar, dus deze worktree staat op de nieuwste main)
- **Bereik:** `ports/alpine/**` en dit bestand. `ports/tools/`, `ports/spec/`,
  `ports/js/`, `showcase/` en de andere poorten zijn alleen gelezen.
- **Werkwijze:** de drie officiële checks, een eigen structurele scanner over
  alle 88 bestanden, een hergeneratie om te bewijzen dat de bestanden geen
  handwerk zijn, en een eigen `python3 -m http.server 8783` **vanuit deze
  worktree** die met de gedeelde browsertool is gemeten. Geen screenshots: alle
  getallen zijn DOM-, attribuut- en eigenschapsmetingen.

### Commands

```sh
# vanuit .worktrees/r3-alpine-jquery
MAIN=/data/user/0/com.androidharness.app/files/github-projects/DecaUI-a89fc521
PORTS_ROOT="$PWD/ports" node "$MAIN/ports/tools/controleer-syntax.mjs"
PORTS_ROOT="$PWD/ports" node "$MAIN/ports/tools/controleer-poorten.mjs"
PORTS_ROOT="$PWD/ports" node "$MAIN/ports/tools/vergelijk-markup.mjs"

# eigen scanners (buiten de commit; .harness/ is gitignored)
node .harness/r3/check-alpine.mjs "$PWD"
node .harness/r3/check-refs.mjs  "$PWD"

# bewijs dat de bestanden generatoruitvoer zijn, geen handwerk
cp -r ports .harness/r3/gen/ports && node .harness/r3/gen/ports/tools/bouw-poorten.mjs

# eigen server (na de metingen gestopt)
cd ports && python3 -m http.server 8783 --bind 127.0.0.1
```

De drie officiële checks (alle exit 0):

```
Syntaxcontrole
  alpine   ok=88 fout=0
  jquery   ok=88 fout=0
  (alle 10 bibliotheken: 88/88; samen 880 bestanden, 0 fouten)

Reviewmatrix
  Alpine.js            pass=88 fail=0
  jQuery               pass=88 fail=0

Klassenpariteit
  alpine   ok
  jquery   ok
  Alle 88 componenten hebben in alle 11 poorten dezelfde klassen.
```

`controleer-poorten.mjs` herschrijft `ports/review/matrix.json` en `matrix.md`
(alleen het veld `gegenereerd`); beide zijn uit een back-up teruggezet, dus
`git status` blijft schoon op dit reviewbestand na.

Hergeneratie: `diff -rq ports/alpine .harness/r3/gen/ports/alpine` geeft **geen
enkel verschil** (exit 0). De 88 fragmenten, `fragmenten.js`, `index.html` en
`README.md` zijn dus byte voor byte de uitvoer van de huidige generator: geen
handmatige edit en geen drift. Een lokaal defect zou daarmee per definitie een
generator- of kerndefect zijn.

### De 88 componenten — tellingen

`check-alpine.mjs` leest alle 88 bestanden met parse5 en vergelijkt met
`ports/spec/componenten/<id>.json`:

| Controle | Uitkomst |
| --- | --- |
| Bestanden `componenten/*.html` | 88 |
| Eén root-element per fragment, geen knopen ernaast | 88/88 |
| `class="port-component"` op de root | 88/88 |
| `data-deca` = spec-id | 88/88 |
| `data-naam` = `spec.naam` | 88/88 |
| `data-categorie` = `spec.categorie` | 88/88 |
| `x-data` (leeg, zonder expressie) | 88/88 |
| `x-init` = `window.DecaGedrag.initialiseer('<id>', $el)`, letterlijk met dubbele attribuutquotes en enkele binnenquotes, geldige JS, gebruikt `$el` | 88/88 |
| Root met een eigen `id` (die de kern niet namespaceert) | 0/88 |
| `fragmenten.js`: sleutels = de 88 spec-ids | 88 |
| `fragmenten.js`: waarde gelijk aan het eigen bestand | 88/88 |
| Galerijkaarten `[data-id]` / `data-alpine-vak`-vakken | 88 / 88 |
| Vulscript ná de vier `<script>`-tags en vóór `Alpine.initTree(grid)` | ja |
| id's in de fragmenten / interne verwijzingen die resolven | 32 / 32 |
| Componenten met gedrag in de spec vs. `ja` in de browser | 44 = 44 |

Laadorde in `ports/alpine/index.html:639-642`: `ports/js/helpers.js` →
`ports/js/gedrag.js` → `ports/vendor/alpine.min.js` → `fragmenten.js`, daarna
het inline script dat eerst alle vakken vult en pas op regel 651
`Alpine.initTree(grid)` aanroept. In de browser gemeten versie: Alpine 3.17.6.

### De negen ronde-1-slachtoffers (F1) zijn genamespacet

Gemeten in de galerij, in de browser; de prefixen zijn in beide poorten gelijk
omdat beide galerijen in dezelfde spec-volgorde opbouwen.

| id | prefix | id's | formuliernamen |
| --- | --- | --- | --- |
| `adresveld` | `dc3-` | `dc3-av-straat`, `dc3-av-postcode`, `dc3-av-plaats` | — |
| `formulierwerkvlak` | `dc23-` | `dc23-fw-naam`, `dc23-fw-mail` | — |
| `ibanveld` | `dc32-` | `dc32-ib-in` | — |
| `invoerraster` | `dc33-` | `dc33-ir-1` … `dc33-ir-4` | — |
| `invoerveld` | `dc34-` | `dc34-iv-rel`, `dc34-iv-zoek` | — |
| `keuzekaarten` | `dc39-` | — | `dc39-kk-soort` (2×) |
| `keuzelijst` | `dc40-` | `dc40-kl-gb` | — |
| `veldfout` | `dc78-` | `dc78-vf-mail`, `dc78-vf-fout` | — |
| `veldgroep` | `dc79-` | `dc79-vg-1`, `dc79-vg-2` | — |

Alle negen hebben `data-deca-gedrag="geen"` en tóch een prefix, wat precies de
kernfix is: `namespaceer(root)` staat nu op `ports/js/gedrag.js:1841`, vóór de
`gedrag[id]`-controle op regel 1848.

### Browsermetingen — de galerij

| Meting | Alpine | jQuery |
| --- | ---: | ---: |
| `.port-grid .port-component` (roots) | 88 | 88 |
| `[data-deca]` | 88 | 88 |
| `data-deca-gedrag="ja"` | 44 | 44 |
| `data-deca-gedrag="geen"` | 44 | 44 |
| `data-deca-gedrag="fout"` / `"bezig"` / ontbrekend | 0 / 0 / 0 | 0 / 0 / 0 |
| Unieke `data-deca-prefix` | 88 | 88 |
| id's op de pagina / dubbele id's | 32 / 0 | 32 / 0 |
| Component-id's zonder de prefix van hun eigen root | 0 | 0 |
| `label[for]` op de pagina / zonder bestaand doel / wijzend buiten de eigen root | 25 / 0 / 0 | 25 / 0 / 0 |
| Regels in de browserconsole | geen | geen |

De 25 `label[for]` staan in 17 componenten (`adresveld` 3, `invoerraster` 4,
`formulierwerkvlak`, `invoerveld` en `veldgroep` elk 2, de rest 1); alle 25
resolven en geen enkele wijst naar een ander exemplaar. (De "16" uit de
ronde-2-notitie hoorde bij de DeepSeek-labpagina, niet bij deze galerij.)

### Twee exemplaren op één pagina

Voor de tweede exemplaren is in deze ronde **de echte weg** gebruikt, niet een
losse kernaanroep: bij Alpine is de tweede set met `Alpine.initTree(wrap)` op de
container gezet, zodat `x-init` zelf `initialiseer()` aanroept.

| Proef | Uitkomst |
| --- | --- |
| Alpine, tweede `adresveld` | prefix `dc89-`, id's `dc89-av-straat/-postcode/-plaats`, `data-deca-gedrag="geen"` |
| Overlap met het eerste exemplaar (`dc3-`) | 0 id's |
| Labels van het tweede exemplaar | 3/3 resolven **binnen** het tweede exemplaar |
| Alpine, tweede `keuzekaarten` | prefix `dc90-`, namen `dc90-kk-soort` |
| Radiogroepen | `dc39-kk-soort` ≠ `dc90-kk-soort`; radio 1 in het ene en radio 2 in het andere aangeklikt → **beide blijven aangevinkt** (`[true,false]` / `[false,true]`) |
| Dubbele id's op de pagina na toevoegen van beide tweede exemplaren | 0 |
| `DecaGedrag.opnieuw('adresveld', root)` op bestaande markup | prefix blijft `dc91-`, id's blijven `dc91-av-*`, geen `dc91-dc91-…` (idempotent) |

Daarmee is de ronde-1-blokkade ("twee exemplaren delen id's, labels en
radiogroepen") in een echte browser met een echt tweede exemplaar weerlegd, en
niet alleen op een mini-DOM.

### Restrisico's

- **Geen unmount-cleanup.** `grep -r opruimen ports/alpine` geeft 0 treffers;
  de galerij en de fragmenten roepen `opruimen()` nooit aan. Een losgekoppelde
  root met een interval blijft tikken. De langste timer (`aftelling`) stopt na
  15 s, dus het lek is begrensd. Systemisch (kern), onveranderd.
- **Bronfout BUG-006 blijft.** `hulp` en `paginakop` bevatten `href="#"`
  (`ports/BUGS.md:147-159`); dat staat in de canonieke spec en dus in alle
  poorten. Geen Alpine-defect, niet gewijzigd.
- **README, cosmetisch (generator).** De codefence met de HTML-comment is nog
  als `js` gemarkeerd (`ports/alpine/README.md:17-19`), en regel 29 zegt
  "Alpine start" terwijl de galerij `Alpine.initTree(grid)` aanroept. Beide
  komen uit `leesmij()` in `ports/tools/bouw-poorten.mjs`; niet in de poort te
  fixen.
- **Alles is gegenereerd.** De 88 fragmenten zijn byte-gelijk aan een verse
  `bouw-poorten.mjs`-run. Een handmatige correctie hier zou bij de volgende
  generatie verdwijnen; fixes horen in `ports/tools/` of `ports/js/`.
- **Niet gemeten.** Pixels, layout, animaties en focusringen (geen
  screenshots); de interacties van de 44 gedragscomponenten zijn niet allemaal
  doorgelopen — wel `keuzekaarten` (radio's), `adresveld` (tweede exemplaar,
  herstart) en `opnieuw()` op bestaande markup.

### Eindoordeel na ronde 3

De kernfix is op de huidige main aanwezig (`namespaceer(root)` vóór de
`gedrag[id]`-controle) en werkt in een echte browser voor beide poorten: 88 van
88 roots krijgen een eigen prefix, 44 `ja` + 44 `geen` + 0 `fout`, de negen
ronde-1-componenten zijn geprefixt, twee exemplaren van `adresveld` hebben
disjuncte id's met werkende labels, en twee `keuzekaarten` hebben onafhankelijke
radiogroepen. Alle 88 fragmenten halen de vormeisen (één root, `port-component`,
`data-deca`, `data-naam`, `data-categorie`, `x-data`, exact gequoteerde
`x-init`), `fragmenten.js` heeft 88 sleutels die alle 88 bestanden exact
dekken, de galerij vult 88 vakken vóór `Alpine.initTree`, en de drie officiële
checks slagen. Wat overblijft is systemisch (cleanup in de kern, README-teksten
uit de generator) of een bronfout (`href="#"`), en niets daarvan raakt een van
de 88 bestanden.

**satisfied: ja**
