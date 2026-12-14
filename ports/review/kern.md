# Review — gedeelde gedragskern (`ports/js`)

Datum: december 2026. Scope: `ports/js/gedrag.js`, `ports/js/helpers.js`,
`ports/js/index.mjs` en de aanroepen vanuit `ports/vanille/app.js`.
De generator (`ports/tools/bouw-gedrag.mjs`) en de frameworkpoorten zijn
gelezen, maar niet gewijzigd.

## Methode

- De kern en de generator regel voor regel gelezen.
- `ports/vanille/index.html` geserveerd met een lokale `python3 -m http.server`
  (poort 8788) en in **jsdom 31.3.0** geladen met `runScripts: "dangerously"`
  en `resources: "usable"`; daarna de DOM, `data-deca-*`, id's, verwijzingen,
  radio-groepen en consolefouten gemeten.
- Losse scenario's in dezelfde DOM: twee exemplaren van één component,
  driemaal herstarten, `opnieuw()` zonder markupvervanging,
  `opruimen()` + `initialiseer()`, een behavior die opzettelijk gooit.
- Dezelfde scenario's zijn één keer gedraaid tegen de **oude kern uit HEAD**
  (via een jsdom-requestinterceptor die alleen `js/gedrag.js` verving), zodat
  elke claim over het oude gedrag gemeten is en niet beredeneerd.
- Geen browser gebruikt (de browser-tool is voor deze run niet beschikbaar).
  Daarom zijn layout, animatie en echte modal-gedrag niet gemeten.
- De hulpscripts staan in de gitignorde map `.harness/review-tools/` van de
  worktree en maken geen deel uit van de commit.

## Checks en uitkomsten

| Check | Uitkomst |
| --- | --- |
| Galerij: roots met `data-mount` | 88 |
| Gevulde roots | 88 (0 leeg) |
| `data-deca-gedrag` | 44 × `ja`, 44 × `geen`, 0 × `fout`, 0 × `bezig` |
| `meta` / `aantalMetGedrag` | 88 componenten, 44 met gedrag, `aantalMetGedrag` 44 |
| Id's in de galerij | 34 (32 component-id's + `port-zoek`, `port-grid`); alle 32 component-id's met prefix |
| Dubbele id's | 0 |
| `for`/`aria-*`/`href="#…"` naar ontbrekend doel | 0 |
| Consolefouten bij mounten | 0 |
| Twee exemplaren `adresveld` | prefix `dc89-` / `dc90-`, id's `dc89-av-straat` … / `dc90-av-straat` …, 0 overlap |
| Twee exemplaren `keuzekaarten` | radio-namen `dc91-kk-soort` / `dc92-kk-soort`; beide groepen onafhankelijk aan te zetten |
| Twee exemplaren `dialoog`, `zoekveld` | verschillende prefixen, 0 overlappende id's |
| Herstart (3×) van `adresveld` | prefix blijft `dc3-`, id's blijven gelijk, 0 dubbele id's |
| `opnieuw()` zonder markupvervanging | id blijft `dc10-bv-bedrag` (geen verdubbeling zoals `dc47-dc46-…` in de oude kern) |
| Gedrag na `opnieuw()` | `bedragveld`-blur geeft "Gelezen als € 1.234,50." |
| `opruimen()` + `initialiseer()` | `uitklapper`-aria gaat true → false → true: één listener, geen dubbele toggle |
| Loskoppelen + `opruimen()` + aanknopen | aria true → false: de listener blijft werken (Lit-scenario), want opruimen verwijdert hem niet |
| Behavior die gooit | `data-deca-gedrag="fout"`, `data-deca-fout="testfout"`, daarna herstel naar `ja` |
| Fout zichtbaar in de galerij | `.port-fout` met "Het gedrag kon niet starten: kapot" |

### De vier verplichte controles

Vanuit de worktreeroot werken de opgegeven commando's met `PORTS_ROOT="$PWD"`
niet: de variabele moet op de **ports-map** wijzen, niet op de repo-root.
Gemeten met `PORTS_ROOT="$PWD/ports"`:

| Commando | Uitkomst |
| --- | --- |
| `controleer-bron.mjs` | 225/225 hashes gelijk, "De showcase is ongewijzigd." |
| `controleer-syntax.mjs` | 880 bestanden, 0 fouten (10 × 88) |
| `controleer-poorten.mjs` | 88 × 12 = 1056 cellen, 0 fail |
| `vergelijk-markup.mjs` | alle 88 componenten × 11 poorten dezelfde klassen |

Met `PORTS_ROOT="$PWD"` (de letterlijke opdracht) meldt
`controleer-syntax.mjs` "Alle 0 bestanden parsen" en eindigt met exit 0 —
een valse groene uitslag omdat de bibliotheekmappen niet worden gevonden.
`controleer-poorten.mjs` en `vergelijk-markup.mjs` crashen op de ontbrekende
`spec/componenten`-map. De README vermeldt nu de juiste vorm.

## Bevindingen

### 1. Geen naamgeving voor componenten zonder gedrag (opgelost)

**Ernst:** hoog. In `initialiseer()` stond de behavior-lookup vóór
`namespaceer()`:

```js
const fn = gedrag[id];
if (!fn) { root.dataset.decaGedrag = 'geen'; return false; }
...
namespaceer(root);
```

Daardoor kregen de 44 componenten zonder init-functie nooit een prefix. Voor de
fix hadden twee `adresveld`-exemplaren allebei `av-straat`, `av-postcode` en
`av-plaats` (3 dubbele id's in het document), en deelden twee
`keuzekaarten`-exemplaren de radiogroep `kk-soort`. In de galerij waren maar 44
van de 88 roots genamespaced (de eerste behavior-testroot, `dialoog`, kreeg
prefix `dc45-`).

**Fix:** `namespaceer(root)` draait nu vóór de behavior-lookup, in een eigen
`try/catch`. De 44 componenten zonder gedrag houden `data-deca-gedrag="geen"`,
maar krijgen wel een prefix. Na de fix gebruikt de galerij 88 prefixen
(eerste testroot `dc89-`) en zijn alle 32 component-id's geprefixt.

### 2. `opnieuw()` verdubbelde de prefix en maakte het gedrag stil dood (opgelost)

**Ernst:** hoog. `opnieuw()` verwijderde `data-deca-prefix` en
`data-deca-genamespaced` en liet `namespaceer()` daarna een **nieuwe** prefix
maken. Op dezelfde markup werd `dc46-bv-bedrag` zo `dc47-dc46-bv-bedrag`
(gemeten met de oude kern uit HEAD). De behavior zoekt `#` + `decaNs(root)` +
`bv-bedrag`, vindt `#dc47-bv-bedrag` niet en bindt dus geen nieuwe listener;
alleen de oude listener op dezelfde knopen houdt de demo ogenschijnlijk
werkend. Vervangt de caller daarna de markup (de gedocumenteerde "of gaat dat
doen"-route), dan is er geen listener meer, staat er toch
`data-deca-gedrag="ja"` en weigert een volgende `initialiseer()`: de component
is dan stil dood. Herhaald `opnieuw()` laat de id bovendien blijven groeien.

**Fix:** de prefix is nu stabiel. `namespaceer()` stript eerst de bestaande
prefix van `id`, `for`/`aria-*`, `name` en `href="#…"` en zet hem daarna
opnieuw; `opnieuw()` laat `data-deca-prefix` staan. Gemeten: de id blijft
`dc10-bv-bedrag` en de blur-listener werkt na `opnieuw()`.

### 3. Dubbele listeners bij herinitialisatie (opgelost)

**Ernst:** middel. `opruimen()` en `opnieuw()` haalden alleen dataset-vlaggen
weg; de listeners van de vorige initialisatie bleven staan. Gemeten met de
oude kern: `opruimen()` + `initialiseer()` op dezelfde `uitklapper` liet één
klik twee keer toggle'n (aria true → false → false).

**Fix:** tijdens de synchrone `fn(root)` worden de `addEventListener`-aanroepen
vastgelegd (tijdelijke wrapper om `EventTarget.prototype.addEventListener`);
een **volgende initialisatie** verwijdert ze weer met de originele
`removeEventListener`. `opruimen()` zelf laat de listeners bewust staan, zodat
een framework dat een element tijdelijk loskoppelt en weer aanknoopt (Lit)
blijft werken. Gemeten: `opruimen()` + `initialiseer()` geeft aria
true → false → true (één toggle), en loskoppelen + `opruimen()` + aanknopen
geeft true → false (listener behouden). Listeners die een behavior later vanuit
een click-handler toevoegt, vallen buiten deze opname (zie resterende risico's).

### 4. Fouten waren onzichtbaar en `bezig` kon blijven hangen (opgelost)

**Ernst:** middel. `namespaceer()` stond buiten de `try`; een fout daar liet
`data-deca-gedrag="bezig"` staan, waarna elke volgende initialisatie werd
geweigerd. Een fout in de behavior werd alleen naar `console.error` geschreven
en in `data-deca-gedrag="fout"` gezet; de galerij toonde niets.

**Fix:** naamgeving zit nu in de `try`; bij een fout wordt
`data-deca-fout="<melding>"` gezet (en bij succes gewist). `ports/vanille/app.js`
toont een `.port-fout`-regel in de kaart. Gemeten met een opzettelijk gooiende
`knop`-behavior: state `fout`, detail `testfout`, zichtbare melding, en na
herstel weer `ja` zonder detail.

## Restentende risico's (niet opgelost, bewust)

1. **De root zelf wordt niet genamespaced.** `namespaceer()` loopt over
   `root.querySelectorAll('*')`; een `id`, `for`, `aria-*` of `name` op het
   root-element zelf blijft ongemoeid. In de poorten is de root een kale
   wrapper zonder zulke attributen, dus geen effect; een consument die de root
   als componentelement gebruikt moet dit weten.
2. **`name` wordt op elk formulierelement geprefixt**, niet alleen op
   radiogroepen. In de spec komt alleen `name="kk-soort"` (twee radio's) voor;
   bij een component met een submit-naam zou de naam richting de server
   veranderen. Dat is inherent aan het prefixbeleid.
3. **Timers uit handlers overleven een herstart.** De aftelling-interval (15 s)
   en de time-outs van `knop`, `bewaarstatus` en `syncstatus` schrijven na een
   herstart naar losgekoppelde knopen. Zichtbaar effect: geen; het is een
   begrensde geheugenlek. Alleen listener-opruiming is geïmplementeerd.
4. **Dynamisch toegevoegde listeners** (binnen een handler) worden niet
   geregistreerd en dus niet opgeruimd. In de 44 behaviors komt dat niet voor.
5. **Dezelfde kern zit gebundeld** in `ports/react/demo/bundel.js` en
   `ports/lit/demo/bundel.js`. Die bundels bevatten nog de oude kernel; ze
   moeten opnieuw worden gemaakt. De lit/react-bronnen importeren wél
   `ports/js/index.mjs` en krijgen de fix zodra ze opnieuw worden gebouwd.
6. **De generator is niet bijgewerkt.** `ports/tools/bouw-gedrag.mjs` schrijft
   nog de oude kern. De kop van `ports/js/gedrag.js`, `ports/BUGS.md` en
   `ports/README.md` waarschuwen daarvoor. Dit is buiten de reviewscope
   gehouden, maar het is een reëel procesrisico: één `bouw-gedrag.mjs` maakt de
   fix ongedaan.
7. **`opruimen()` is geen stopknop.** Het wist de `data-deca-*`-status maar
   laat de listeners staan (bewust, voor reconnect). Een consument die
   `opruimen()` als "zet uit" leest, houdt dus klikgedrag. Re-initialiseren kan
   altijd via `initialiseer()` of `opnieuw()`; die ruimen de oude listeners
   eerst op.
8. **Geen browser.** Modal gedrag (`showModal`), focus, top layer, layout en
   animaties zijn niet gemeten; jsdom stubt `showModal`/`close`.

## Oordeel

De vier gevonden defecten in de kern zijn echte fouten, ze zijn gerepareerd en
met DOM-metingen bevestigd. De resterende punten zijn gedocumenteerd en raken
de geteste paden niet.

**satisfied: ja** — voor `ports/js/gedrag.js` zoals het nu in de worktree staat.
De voorwaarde is wel dat de generator en de twee demobundels dezelfde
wijziging krijgen; anders lopen die copieën uit de pas.
