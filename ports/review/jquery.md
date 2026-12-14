# jQuery-poort — sceptische review

- **Werkboom:** `.worktrees/alpine-jquery`, branch `review/alpine-jquery`
- **Basiscommit:** `3590d51` (Add markup parity check and let checkers target a worktree)
- **Bereik:** 88 plug-ins in `ports/jquery/componenten/`, `ports/jquery/bundel.js`,
  `ports/jquery/index.html`. De gedeelde kern `ports/js/gedrag.js` en de generator
  `ports/tools/bouw-poorten.mjs` zijn alleen gelezen, niet gewijzigd.
- **Werkwijze:** esbuild/`node --check`, exacte vergelijking van elke `META` en
  `HTML` met `ports/spec/componenten/<id>.json`, byte-vergelijking van
  `bundel.js` met de 88 bestanden, controle van de galerij/laadorde, een
  runtime-stub voor de naamruimte-logica van de kern, en `curl` tegen de al
  eerder live geteste galerij. De browser-tool is niet gebruikt.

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
  jquery   ok=88 fout=0
  alpine   ok=88 fout=0
  (alle 10 frameworks: 88/88; samen 880 bestanden)

Reviewmatrix
  jQuery               pass=88 fail=0
  Alpine.js            pass=88 fail=0
  (alle 12 doelen: 88/0)

Klassenpariteit
  jquery   ok
  alpine   ok
  Alle 88 componenten hebben in alle 11 poorten dezelfde klassen.
```

Aanvullend:

- `node --check ports/jquery/bundel.js` → ok.
- `bundel.js` is byte-exact `componenten/*.js` in spec-volgorde, aaneengeschakeld
  met `\n` (182.113 B): 88 IIFE-afsluitingen, 88 `window.DecaJQuery[META.id]`,
  88 unieke `$.fn["deca<Pascal>"]`.
- `curl`: `jquery/index.html` 200 (31.180 B), `jquery/bundel.js` 200
  (182.113 B), `vendor/jquery.min.js` 200 (87.533 B). Laadorde in de served
  HTML: `helpers.js` → `gedrag.js` → `jquery.min.js` → `bundel.js` → inline
  `$`-script. De worktree-bestanden zijn byte-identiek aan de geserveerde versie.

## De 88 componenten

`bestand` = IIFE, `META`, `HTML`, `maak()` (class/attr/html + `opnieuw`),
`window.DecaJQuery[id]`, `$.fn.deca<Pascal>` en de galerijkaart gecontroleerd.
`duplicaat` = twee exemplaren op één pagina. Alle 88 bestanden slagen voor de
bestandscontrole; 9 hebben een **systemisch** duplicaatprobleem in de gedeelde
kern (zie J1), niet in het plug-inbestand zelf.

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
| 15 | `codeblok` | Codeblok | nee | pass | pass | HTML exact gelijk aan spec |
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

**Tellingen:** 88 bestanden, 88 geldige `META`-objecten (exact gelijk aan de
spec), 88 `HTML`-strings (byte-exact gelijk aan `demonstratie.html`), 88
`maak()`-functies, 88 `window.DecaJQuery[id]`-registraties, 88 unieke
`$.fn["deca<Pascal>"]`-methoden, 88 galerijkaarten, 44 gedragsfuncties. Twintig
componenten hebben id's (32 id's); 8 daarvan hebben geen gedragsfunctie
(17 id's). Samen met `keuzekaarten` (2 formuliernamen, geen id) zijn dat de
9 getroffen componenten uit J1.

## Bevindingen

### J1 — (hoog, systemisch) 9 statische componenten krijgen geen id/naam-prefix

**Locatie:** `ports/js/gedrag.js:1756-1766`; de vroege return op regel 1759-1763
gaat vóór `namespaceer(root)` op regel 1765. jQuery bereikt dit via
`window.DecaGedrag.opnieuw(META.id, $root[0])` in elk plug-inbestand
(bijvoorbeeld `ports/jquery/componenten/Knop.js:23`).

```js
const fn = gedrag[id];
if (!fn) {
  root.dataset.decaGedrag = 'geen';
  return false;          // ← namespaceer() wordt hier nooit bereikt
}
root.dataset.decaGedrag = 'bezig';
namespaceer(root);
```

**Bewijs (runtime-stub):**

```
initialiseer('adresveld', {nodeType:1,dataset:{}})   → false, gedrag=geen, prefix=undefined
initialiseer('keuzekaarten', {nodeType:1,dataset:{}}) → false, gedrag=geen, prefix=undefined
initialiseer('dialoog', {nodeType:1,dataset:{}})      → true,  gedrag=ja,   prefix=dc1-
```

**Gevolgen bij twee exemplaren op één pagina:**

- `ports/jquery/componenten/Adresveld.js:15` (HTML-string) bevat
  `for="av-straat"` + `id="av-straat"`, `av-postcode`, `av-plaats`; twee
  exemplaren geven dubbele id's en labels die naar het eerste exemplaar wijzen.
- `ports/jquery/componenten/Invoerraster.js:15`: `ir-1`..`ir-4` dubbel.
- `ports/jquery/componenten/Keuzekaarten.js:15`: beide radio's houden
  `name="kk-soort"`; zonder `<form>` is dat één documentbrede radiogroep, dus
  een keuze in het ene exemplaar vinkt het andere uit.
- Ook `formulierwerkvlak` (`fw-naam`, `fw-mail`), `ibanveld` (`ib-in`),
  `invoerveld` (`iv-rel`, `iv-zoek`), `keuzelijst` (`kl-gb`), `veldfout`
  (`vf-mail`, `vf-fout`) en `veldgroep` (`vg-1`, `vg-2`) zijn geraakt.

**Fix:** niet toegepast. De juiste plek is `ports/js/gedrag.js` (buiten de
opdracht) of een workaround in 18 gegenereerde bestanden plus `bundel.js`; dat
is een systemisch probleem, geen lokaal plug-indefect.

### J2 — (laag, API) `maak()` initialiseert bij een multi-element-set alleen het eerste element

**Locatie:** `ports/tools/bouw-poorten.mjs:540-549`, in elk bestand terug te
zien als bijvoorbeeld `ports/jquery/componenten/Knop.js:17-26`.

```js
$root.addClass("port-component").attr("data-deca", META.id).html(HTML);
...
window.DecaGedrag.opnieuw(META.id, $root[0]);
```

`$root.html(HTML)` vult **alle** elementen in de jQuery-set, maar `opnieuw`
krijgt alleen `$root[0]`. Bij `window.DecaJQuery.knop.maak($('.a, .b'))` krijgt
`.b` dus markup zonder gedrag. Het normale plug-inpad is veilig:
`$.fn.decaKnop` gebruikt `this.each(function () { maak($(this), opties); })`
(`ports/jquery/componenten/Knop.js:30-34`), dus de galerij en
`$('.x').decaKnop()` werken correct. Niet gefixt: gegenereerd, en de publieke
plugin-API is niet geraakt.

### J3 — (laag, documentatie) README's beloven bestanden en API die er niet zijn

**Locatie:** `ports/jquery/README.md:28-29,34-39` (en dezelfde template in
`ports/alpine/README.md`), gegenereerd door `leesmij()` in
`ports/tools/bouw-poorten.mjs:685+`.

- `index.js` bestaat niet; deze poort heeft `bundel.js` (en `componenten/*.js`).
- `meta` is geen export maar een `META`-constante per bestand; `className` is
  alleen een optie van `maak`/de plug-in, niet "overige attributen".
- De usage-snippet noemt alleen `bundel.js`; `helpers.js`, `gedrag.js` en
  `vendor/jquery.min.js` ontbreken (`README.md:17-23`). Zonder `gedrag.js` doet
  de plug-in stil niets (de `if (window.DecaGedrag)`-guard).
- De prefixclaim op regel 36-37 is onjuist voor de 9 componenten uit J1.

Niet gefixt: gedeelde generatortekst, geldt voor alle tien poorten.

### J4 — (info) `bundel.js` is exact de aaneenschakeling van de 88 bestanden

`ports/jquery/bundel.js` is byte-gelijk aan
`componenten/<Pascal>.js` in spec-volgorde, met `\n` ertussen. Elk bestand
eindigt op een newline, waardoor er twee newlines tussen de IIFE's staan; dat is
geldige JavaScript en `node --check` slaagt. De 88 IIFE's, 88 `META`-registraties
en 88 plug-innamen zijn alle aanwezig en uniek.

### J5 — (info) galerij en `$`-beschikbaarheid zijn correct

`ports/jquery/index.html:639-651`: `helpers.js` → `gedrag.js` →
`jquery.min.js` → `bundel.js` → inline script. Het inline script gebruikt `$`
pas na jQuery (regel 644-650), selecteert de 88 `[data-id]`-kaarten en roept
`window.DecaJQuery[id].maak(kaart.find('[data-jq-vak]'))` aan. De galerij bevat
88 kaarten met exact de 88 spec-ids en de juiste namen/categorieën. `curl` geeft
200 op alle gebruikte bestanden; de worktree-bestanden zijn byte-identiek aan de
geserveerde versie.

### J6 — (info) bronfout BUG-006 is overgenomen, geen poortfout

`hulp` en `paginakop` bevatten `href="#"` (bron: `ports/BUGS.md:147-159`). Dat
is een showcasestoring, geen jQuery-defect; niet gewijzigd.

### J7 — (positief) `META` en `HTML` zijn exact

Alle 88 `META`-objecten zijn deep-equal aan de spec-metadata (id, naam,
categorie, wat, props, standaard, accent, heeftGedrag). Alle 88 `HTML`-strings
zijn byte-exact gelijk aan `demonstratie.html`. De jQuery-poort is daarmee
markup-technisch de trouwste van de twee hier gereviewde poorten; de
Codeblok-witruimte van F2 in de Alpine-review komt hier niet voor.

## Fixes

**Geen lokale fixes toegepast.** De drie voorgeschreven checks slagen; alle 88
plug-ins voldoen aan de vormeisen (IIFE, `META`/`HTML`, `maak()`, `opnieuw`,
`window.DecaJQuery[id]`, `$.fn.deca<Pascal>`). De enige end-to-end-fout (J1)
zit in `ports/js/gedrag.js`, dat volgens de opdracht niet mag worden gewijzigd;
J2 en J3 komen uit de gedeelde generator. Een handmatige workaround in de
poortbestanden zou 18 gegenereerde bestanden plus `bundel.js` raken en bij
hergeneratie verdwijnen; dat is geen lokale fix maar een tweede implementatie
van de kern.

## Restrisico's en onverifieerd

- **Live browservalidatie niet opnieuw uitgevoerd.** De browser-tool is niet
  gebruikt; de galerij is via `curl` gecontroleerd (200, juiste laadorde) en de
  bestaande live-notitie (88/88) is niet opnieuw bewezen.
- **Interacties van de 44 gedragscomponenten niet doorgklikt.** Wel statisch:
  44/44 gedragsfuncties, 75/75 eenvoudige `root.querySelector`-selectors
  aanwezig in de spec, alle `#`-lookups via `decaNs(root)`.
- **Duplicaatgedrag van de 9 statische componenten** is met de runtime-stub
  bewezen, niet in een echte browser met twee exemplaren.
- **J2 (multi-element `maak`)** is niet in de galerij toegepast; alleen relevant
  voor direct gebruik van `window.DecaJQuery[id].maak` met een set.
- **Geen unmount-cleanup:** jQuery roept `opruimen()` niet aan; de langste timer
  (`aftelling`) stopt na 15 s, dus het lek is beperkt.
- **Bronfout BUG-006** (`href="#"`) blijft in de markup staan.

## Eindoordeel

Alle 88 jQuery-bestanden zijn structureel in orde en de drie officiële checks
slagen (88/88). De expliciete eis "id's/namen worden door de kern genamespaced;
duplicaatveilig" faalt echter voor 9 van de 88 componenten door J1 in
`ports/js/gedrag.js`. Dat bestand valt buiten deze worktree, dus de review kan
het doel niet volledig goedkeuren.

**satisfied: nee**

Zodra de kern `namespaceer(root)` vóór de `gedrag[id]`-controle uitvoert (of de
kern op een andere manier alle 88 roots namespaceert), zijn deze 88 plug-ins
zonder wijziging in orde en wordt dit `ja`. J2 blijft dan als kleine API-risk
staan.
