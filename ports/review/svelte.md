# Review Svelte 5-poort

- **Branch:** `review/svelte-solid`
- **Scope:** alle 88 componenten in `ports/svelte/componenten/` (`.svelte`, Svelte 5.61.0), plus `ports/svelte/index.js`.
- **Bron van waarheid:** `ports/spec/componenten/<id>.json` (canonieke markup, init, metadata) en de gedragskern `ports/js/`.
- **Werkwijze:** elk bestand gelezen en machinaal gecontroleerd: compileren (client én server), echt SSR-renderen, de resulterende DOM-boom vergelijken met de spec (tags, attributen, tekst, `<pre>`-witruimte), de `meta`-export vergelijken, de mount-hook en de gedragshooks controleren, en een browserproef in de WebView.

## Commando's en resultaten

De drie voorgeschreven controles zijn vanuit de worktreeroot gedraaid. Let op: de opdracht schrijft `PORTS_ROOT="$PWD"` voor, maar de controleurs lezen `PORTS_ROOT` als de **ports-map** (hun default is `path.join(werk, 'ports')`). Met `$PWD` (de worktreeroot) meldt `controleer-syntax.mjs` "Alle 0 bestanden parsen" en sterft `controleer-poorten.mjs` op `spec/componenten` (ENOENT). Daarom is hier `PORTS_ROOT="$PWD/ports"` gebruikt; dat is de betekenis die de tools zelf verwachten. Zie bevinding B5.

| # | Commando | Uitkomst |
| --- | --- | --- |
| 1 | `PORTS_ROOT="$PWD/ports" node …/controleer-syntax.mjs` | exit 0 — `svelte ok=88 fout=0`; "Alle 880 bestanden parsen." |
| 2 | `PORTS_ROOT="$PWD/ports" node …/controleer-poorten.mjs` | exit 0 — `Svelte 5 pass=88 fail=0` (matrix.json/md opnieuw geschreven) |
| 3 | `PORTS_ROOT="$PWD/ports" node …/vergelijk-markup.mjs` | exit 0 — "Alle 88 componenten hebben in alle 11 poorten dezelfde klassen." |

Aanvullende controles (eigen scripts in `.harness/review/`, alleen lezen; niet in de commit):

| # | Controle | Uitkomst |
| --- | --- | --- |
| 4 | `svelte/compiler` 5.61.0, client én server, alle 88 bestanden | 176 compilaties, 0 fouten; 4 waarschuwingen in 2 componenten (B1) |
| 5 | echte SSR-render (`svelte/server`) per component | 88/88 gerenderd; 0 verschillen in tags, attributen en tekst met de spec; de `<pre>`-tekst van `codeblok` (enige component met `<pre>`) is identiek |
| 6 | `meta`-export vs spec | 88/88 identiek |
| 7 | 44 gedragscomponenten: functie in de kern, `initialiseer`-aanroep, opgevraagde hooks in de markup | 44/44 |
| 8 | Browserproef WebView: spec vs SSR-resultaat, 8 componenten (knop, codeblok, dialoog, trendlijn, takenlijst, bedragveld, watermerk, kaart) | 166 elementparen, 0 verschillen in berekende stijl, geometrie en tekst |

## Uitslag per component

Alle 88 cellen zijn `pass`. De kolom "controlepunten" noemt alleen bijzonderheden; `—` betekent: compiler schoon, SSR-markup identiek, `meta` identiek, mount-hook correct.

| # | id | naam | status | controlepunten |
| --- | --- | --- | --- | --- |
| 1 | `aantal` | Aantal | pass | — |
| 2 | `actiedialoog` | Actiedialoog | pass | — |
| 3 | `adresveld` | Adresveld | pass | — |
| 4 | `afbeelding` | Afbeelding | pass | — |
| 5 | `aftelling` | Aftelling | pass | — |
| 6 | `ai-knoppen` | AiKnop | pass | — |
| 7 | `ai-statusitem` | AiStatusitem | pass | — |
| 8 | `bannerkaart` | BannerKaart | pass | — |
| 9 | `bedrag` | Bedrag | pass | — |
| 10 | `bedragveld` | Bedragveld | pass | — |
| 11 | `bestandskiezer` | Bestandskiezer | pass | — |
| 12 | `bewaarstatus` | Bewaarstatus | pass | — |
| 13 | `briefdocument` | BriefDocument | pass | — |
| 14 | `bronfilter` | Bronfilter | pass | — |
| 15 | `codeblok` | Codeblok | pass | B2: lokale fix, `<pre>`-regels op kolom 0 |
| 16 | `codeveld` | Codeveld | pass | — |
| 17 | `datatabel` | DataTabel | pass | — |
| 18 | `datumbereik` | Datumbereik | pass | — |
| 19 | `datumveld` | Datumveld | pass | — |
| 20 | `dialoog` | Dialoog | pass | — |
| 21 | `documentviewer` | Documentviewer | pass | — |
| 22 | `formuliervoet` | FormulierVoet | pass | — |
| 23 | `formulierwerkvlak` | Formulierwerkvlak / FormulierSectie | pass | — |
| 24 | `gegevenslijst` | Gegevenslijst | pass | — |
| 25 | `getalveld` | Getalveld | pass | — |
| 26 | `grafiek` | Grafiek | pass | — |
| 27 | `handelingregel` | Handelingregel | pass | — |
| 28 | `herkomstlabel` | Herkomstlabel | pass | — |
| 29 | `herstelsleutel` | HerstelsleutelBlok | pass | — |
| 30 | `hulp` | HulpPaneel | pass | B1: compilerwaarschuwing `a11y_invalid_attribute` (bron-BUG-006), bewust niet gewijzigd |
| 31 | `hulpknop` | HulpKnop | pass | — |
| 32 | `ibanveld` | IbanVeld / IbanWeergave | pass | — |
| 33 | `invoerraster` | Invoerraster | pass | — |
| 34 | `invoerveld` | Invoerveld | pass | — |
| 35 | `kaart` | Kaart | pass | — |
| 36 | `kalender` | Kalender | pass | — |
| 37 | `kbd` | Kbd | pass | — |
| 38 | `kerncijfer` | Kerncijfer / Kerncijfers | pass | — |
| 39 | `keuzekaarten` | Keuzekaarten | pass | — |
| 40 | `keuzelijst` | Keuzelijst | pass | — |
| 41 | `kleurkiezer` | KleurKiezer | pass | — |
| 42 | `kleurveld` | Kleurveld | pass | — |
| 43 | `knop` | Knop | pass | — |
| 44 | `knoppengroep` | Knoppengroep / Knoppenrij | pass | — |
| 45 | `laadindicator` | Laadindicator | pass | — |
| 46 | `lijstregel` | Lijstregel | pass | — |
| 47 | `maskerveld` | Maskerveld | pass | — |
| 48 | `meer-uitleg` | MeerUitleg | pass | — |
| 49 | `melding` | Melding | pass | — |
| 50 | `paginakop` | Paginakop | pass | B1: compilerwaarschuwing `a11y_invalid_attribute` (bron-BUG-006), bewust niet gewijzigd |
| 51 | `paginering` | Paginering | pass | — |
| 52 | `percentage` | Percentage | pass | — |
| 53 | `periodekiezer` | Periodekiezer | pass | — |
| 54 | `qr-code` | QrCode | pass | — |
| 55 | `rapportcontainer` | RapportContainer | pass | — |
| 56 | `reactiedraad` | Reactiedraad | pass | — |
| 57 | `regeltabel` | Regeltabel / regelLabel | pass | — |
| 58 | `revisiehistorie` | Revisiehistorie | pass | — |
| 59 | `schakelaar` | Schakelaar | pass | — |
| 60 | `sectiekop-met-acties` | Sectiekop | pass | — |
| 61 | `selectievakje` | Selectievakje | pass | — |
| 62 | `sleepzones` | SleepZones | pass | — |
| 63 | `sorteerbaar` | Sorteerbaar | pass | — |
| 64 | `stapper` | Stapper | pass | — |
| 65 | `statusitem` | Statusitem | pass | — |
| 66 | `statuslabel` | Statuslabel | pass | — |
| 67 | `syncstatus` | Syncstatus | pass | — |
| 68 | `tabel` | Tabel / TabelKop / TabelRij / TabelCel / TabelScroller / TabelSkelet | pass | — |
| 69 | `tabelhulp` | SorteerKop / TabelWerkbalk / TabelGeenResultaat | pass | — |
| 70 | `takenlijst` | Takenlijst / Taak | pass | — |
| 71 | `terugdraaidialoog` | Terugdraaidialoog | pass | — |
| 72 | `tijdlijn` | Tijdlijn | pass | — |
| 73 | `tijdveld` | Tijdveld | pass | — |
| 74 | `tipprompt` | TipPromptKaart | pass | — |
| 75 | `toestanden` | LegeToestand / Skelet / Laden / LaadSkelet | pass | — |
| 76 | `trendlijn` | Trendlijn | pass | — |
| 77 | `uitklapper` | Uitklapper | pass | — |
| 78 | `veldfout` | VeldFout | pass | — |
| 79 | `veldgroep` | Veldgroep | pass | — |
| 80 | `velduitleg` | VeldUitleg | pass | — |
| 81 | `verbindingsstatus` | Verbindingsstatus | pass | — |
| 82 | `vergelijkcode` | Vergelijkcode | pass | — |
| 83 | `vingerafdruk` | VingerafdrukBlok | pass | — |
| 84 | `voortgangsbalk` | Voortgangsbalk | pass | — |
| 85 | `watermerk` | Watermerk | pass | — |
| 86 | `wizard` | Wizard | pass | — |
| 87 | `zoekkeuze` | Zoekkeuze | pass | — |
| 88 | `zoekveld` | Zoekveld | pass | — |

## Bevindingen

### B1 — Twee componenten met een echte compilerwaarschuwing door `href="#"` (bronprobleem, niet gerepareerd)

- **Bestanden:** `ports/svelte/componenten/Hulp.svelte:30`, `ports/svelte/componenten/Paginakop.svelte:28`.
- **Melding:** `a11y_invalid_attribute: '#' is not a valid href attribute` (zowel bij `generate: 'client'` als bij `'server'`).
- **Oorzaak:** de canonieke demo gebruikt `href="#"`; dit is BUG-006 uit `ports/BUGS.md`. De poort moet de canonieke markup één-op-één dragen, dus de markup is niet gewijzigd.
- **Impact:** een echte toegankelijkheidsfout (een link zonder bestemming) en een klik die naar de bovenkant van de pagina springt. Het is geen compilerfout en geen poortdefect; de bron moet dit oplossen.
- **Advies:** los BUG-006 in `showcase/` op en genereer opnieuw; tot die tijd blijft de waarschuwing staan.

### B2 — Codeblok: `<pre>`-witruimte werd inhoud (gerepareerd)

- **Bestand:** `ports/svelte/componenten/Codeblok.svelte:29-37`.
- **Probleem:** de generator zet met `indent()` (regel 345 van `ports/tools/bouw-poorten.mjs`) op elke regel dezelfde inspringing. Buiten `<pre>` is dat onschuldige witruimte, maar **binnen `<pre>` is het tekst**. De canonieke demo heeft de regels 2-9 van het codeblok op kolom 0; de poort zette er 2 spaties voor. In de WebView gemeten: `<pre>`-tekst `"…;\n  2\n  3…"` in plaats van `"…;\n2\n3…"`, en de `<pre>`-hoogte 517 px in plaats van 359 px in een kolom van 360 px (de regels wrap­pen door de extra spaties).
- **Fix:** de acht vervolgregels van `<pre>` terug op kolom 0 (regels 30-37). Daarna is de `<pre>`-tekst exact gelijk aan de spec (SSR-vergelijking) en verdwijnen de hoogteverschillen in de browserproef.
- **Systemisch:** `indent()` in `ports/tools/lib/converteer.mjs:191` hoort markup in witruimtegevoelige elementen (`pre`, `textarea`) met rust te laten. Dat is een generatorpunt; de generator is niet gewijzigd.

### B3 — `className` naast `class` is een valkuil (niet gerepareerd; ontwerp)

- **Bestand (generator):** `ports/tools/bouw-poorten.mjs:337` en `:344`.
- **Probleem:** de component accepteert alleen `className`; alle overige props gaan via `{...rest}` naar de root. Wie het idiomatische Svelte-attribuut `class` meegeeft, overschrijft daarmee de rootklasse en verliest `port-component` (en dus de poortstijlen). Dit is geen fout in de 88 bestanden, maar een API-risico dat per definitie in de generator zit; lokaal repareren zou 88 afwijkingen van de generator opleveren.
- **Advies:** in de generator zowel `class` als `className` uit `$props()` halen en samenvoegen, en dat in de README documenteren.

### B4 — De syntaxcontrole negeert Svelte-waarschuwingen (tooling)

- **Bestand:** `ports/tools/controleer-syntax.mjs:65-66`.
- **Probleem:** `compileSvelte()` wordt aangeroepen, maar `warnings` wordt niet bekeken; de twee echte `a11y_invalid_attribute`-waarschuwingen (B1) blijven daardoor onopgemerkt. Alleen echte compileerfouten laten de controle falen.
- **Advies:** waarschuwingen met code `a11y_*` (of alle waarschuwingen behalve een expliciete allowlist) als fout tellen.

### B5 — `PORTS_ROOT` in de opdracht vs de tools (tooling)

- **Bestanden:** `ports/tools/controleer-syntax.mjs:13`, `ports/tools/controleer-poorten.mjs:15`, `ports/tools/vergelijk-markup.mjs:14`.
- **Probleem:** `PORTS_ROOT` wordt met `path.resolve` gebruikt als de ports-map. De opdracht (en elke documentatie die `PORTS_ROOT="$PWD"` vanaf de worktreeroot noemt) levert een lege controle respectievelijk een ENOENT op. Met `PORTS_ROOT="$PWD/ports"` werken de drie tools zoals bedoeld.
- **Advies:** documenteer de juiste vorm, of laat de tools zowel `<root>` als `<root>/ports` accepteren.

### B6 — Cosmetisch: trailing spatie in de rootklasse

- **Bestand (generator):** `ports/tools/bouw-poorten.mjs:344`.
- **Probleem:** `class="port-component {className}"` levert bij een lege `className` de klasse `"port-component "` op (met spatie). Geen functioneel gevolg; niet gerepareerd (stilistische ruis, 88 bestanden).

## Reparaties

| Bestand | Regel(s) | Reparatie |
| --- | --- | --- |
| `ports/svelte/componenten/Codeblok.svelte` | 30-37 | De vervolgregels van `<pre>` terug op kolom 0, zodat de `<pre>`-tekst gelijk is aan de canonieke demo. |

Verder is er in de Svelte-poort niets gerepareerd: alle 88 bestanden voldeden aan de structuur- en rendereisen. Er is geen `export let` naast runes, geen `className=` in de markup, geen dubbele of ongeldige componentnaam (88 unieke PascalCase-namen), en `ports/svelte/index.js` exporteert 88 componenten met 88 metadata-items die exact de spec volgen.

## Restpunten en onverifieerd

- **Runtime niet gedraaid als Svelte-app.** De markup is met de echte Svelte-compiler en `svelte/server` gerenderd en in de WebView vergeleken; `onMount` draait bij SSR niet. Dat de componenten in een echte Svelte-app mounten is daarmee **onverifieerd**, al is de mountcode zelf correct (Svelte 5 `onMount` + `bind:this`, getest door compilatie).
- **Gedrag niet uitgevoerd.** Voor de 44 gedragscomponenten is statisch bewezen dat de functie in de kern bestaat, dat `initialiseer("<id>", root)` in de component staat en dat elke door de kern opgevraagde selector in de markup voorkomt. Het daadwerkelijke klik-/toetsgedrag in een browser is **onverifieerd**.
- **Twee instanties op één pagina** (id-namespacing via `namespaceer`) is niet in een browser uitgevoerd; de prefix is per root uniek (`decaNs` met een teller), maar dat is alleen uit de bron gelezen.
- **Toegankelijkheid** is alleen statisch beoordeeld (ARIA-attributen en labels komen uit de spec); focusvolgorde en schermlezergedrag zijn **onverifieerd**.
- **B1 blijft** zolang de bron niet is gerepareerd; **B3** blijft als API-risico.

## Eindoordeel

**satisfied: ja.**

De Svelte-poort voldoet op elk controleerbaar punt: 88/88 compileren schoon (op twee componenten met een bronwaarschuwing na), 88/88 renderen exact de canonieke markup (tags, attributen, tekst en `<pre>`-witruimte), 88/88 hebben de juiste `meta`, alle 44 gedragscomponenten zijn correct aangesloten, en de browserproef laat geen enkel stijlverschil zien. Het enige lokale defect (Codeblok) is gerepareerd en opnieuw bewezen. De resterende punten zijn een bronfout (B1), een ontwerpvalkuil (B3) en toolinggebreken (B4/B5); geen daarvan maakt de poort onjuist.
