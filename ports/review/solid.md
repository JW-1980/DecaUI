# Review SolidJS-poort

- **Branch:** `review/svelte-solid`
- **Scope:** alle 88 componenten in `ports/solid/componenten/` (`.jsx`, Solid 1.x-vorm) en `ports/solid/index.js`.
- **Bron van waarheid:** `ports/spec/componenten/<id>.json` en de gedragskern `ports/js/`.
- **Werkwijze:** elk bestand gelezen en machinaal gecontroleerd: JSX-parse, structuur (solid-js-import, `splitProps`, `ref`/`let root`, `class`, `{...rest}`, `meta`), markup reconstrueren naar HTML en met de spec vergelijken (tags, attributen, tekst, stijlen), `meta` vergelijken, mount-hook en gedragshooks controleren, en een browserproef in de WebView.

## Commando's en resultaten

De drie voorgeschreven controles zijn vanuit de worktreeroot gedraaid met `PORTS_ROOT="$PWD/ports"`. De opdracht schrijft `PORTS_ROOT="$PWD"` voor, maar de controleurs lezen die variabele als de **ports-map**; met de worktreeroot als waarde meldt `controleer-syntax.mjs` "Alle 0 bestanden parsen" en sterft `controleer-poorten.mjs` op `spec/componenten` (ENOENT). Zie bevinding D7.

| # | Commando | Uitkomst |
| --- | --- | --- |
| 1 | `PORTS_ROOT="$PWD/ports" node …/controleer-syntax.mjs` | exit 0 — `solid ok=88 fout=0`; "Alle 880 bestanden parsen." |
| 2 | `PORTS_ROOT="$PWD/ports" node …/controleer-poorten.mjs` | exit 0 — `SolidJS pass=88 fail=0` |
| 3 | `PORTS_ROOT="$PWD/ports" node …/vergelijk-markup.mjs` | exit 0 — "Alle 88 componenten hebben in alle 11 poorten dezelfde klassen." |

Aanvullende controles (eigen scripts in `.harness/review/`, alleen lezen; niet in de commit):

| # | Controle | Uitkomst |
| --- | --- | --- |
| 4 | structuur per bestand: `import { onMount, splitProps } from "solid-js"`, `splitProps(props, ["className"])`, `let root;`, `ref={root}`, `class={` (geen `className=`), `{...rest}`, `data-deca`, `initialiseer("<id>", root)`, `meta` | 88/88 |
| 5 | React-only props (`htmlFor`, `defaultChecked`, `defaultValue`, `dangerouslySetInnerHTML`, `key`) | 0 gevonden; labels gebruiken `for` |
| 6 | markup reconstrueren en vergelijken met de spec (tags, attributen, tekst, style) | 88/88 identiek |
| 7 | `meta`-export vs spec | 88/88 identiek |
| 8 | 44 gedragscomponenten: functie in de kern, `initialiseer`-aanroep, opgevraagde hooks in de markup | 44/44 |
| 9 | Browserproef WebView: spec vs poortmarkup, 8 componenten (knop, codeblok, dialoog, trendlijn, takenlijst, bedragveld, watermerk, kaart) | 166 elementparen, 0 verschillen ná de reparaties (D1/D2/D3) |

## Uitslag per component

Alle 88 cellen zijn `pass`. De kolom "controlepunten" noemt de reparatie die in dat bestand is toegepast; `—` betekent: JSX schoon, markup identiek, `meta` identiek, mount-hook correct.

| # | id | naam | status | controlepunten |
| --- | --- | --- | --- | --- |
| 1 | `aantal` | Aantal | pass | D2: style-sleutels kebab-case |
| 2 | `actiedialoog` | Actiedialoog | pass | D1: SVG-attributen kebab-case |
| 3 | `adresveld` | Adresveld | pass | — |
| 4 | `afbeelding` | Afbeelding | pass | D1: SVG-attributen kebab-case |
| 5 | `aftelling` | Aftelling | pass | D1+D2: SVG-attributen en style-sleutels kebab-case |
| 6 | `ai-knoppen` | AiKnop | pass | D1: SVG-attributen kebab-case |
| 7 | `ai-statusitem` | AiStatusitem | pass | D1+D2: SVG-attributen en style-sleutels kebab-case |
| 8 | `bannerkaart` | BannerKaart | pass | D2: style-sleutels kebab-case |
| 9 | `bedrag` | Bedrag | pass | — |
| 10 | `bedragveld` | Bedragveld | pass | D2: style-sleutels kebab-case |
| 11 | `bestandskiezer` | Bestandskiezer | pass | D1+D2: SVG-attributen en style-sleutels kebab-case |
| 12 | `bewaarstatus` | Bewaarstatus | pass | D1+D2: SVG-attributen en style-sleutels kebab-case |
| 13 | `briefdocument` | BriefDocument | pass | D2: style-sleutels kebab-case |
| 14 | `bronfilter` | Bronfilter | pass | — |
| 15 | `codeblok` | Codeblok | pass | D3: `<pre>` op kolom 0 |
| 16 | `codeveld` | Codeveld | pass | D2: style-sleutels kebab-case |
| 17 | `datatabel` | DataTabel | pass | D2: style-sleutels kebab-case |
| 18 | `datumbereik` | Datumbereik | pass | D2: style-sleutels kebab-case |
| 19 | `datumveld` | Datumveld | pass | D2: style-sleutels kebab-case |
| 20 | `dialoog` | Dialoog | pass | D1: SVG-attributen kebab-case |
| 21 | `documentviewer` | Documentviewer | pass | D1+D2: SVG-attributen en style-sleutels kebab-case |
| 22 | `formuliervoet` | FormulierVoet | pass | — |
| 23 | `formulierwerkvlak` | Formulierwerkvlak / FormulierSectie | pass | — |
| 24 | `gegevenslijst` | Gegevenslijst | pass | — |
| 25 | `getalveld` | Getalveld | pass | D1+D2: SVG-attributen en style-sleutels kebab-case |
| 26 | `grafiek` | Grafiek | pass | — |
| 27 | `handelingregel` | Handelingregel | pass | D1+D2: SVG-attributen en style-sleutels kebab-case |
| 28 | `herkomstlabel` | Herkomstlabel | pass | D1: SVG-attributen kebab-case |
| 29 | `herstelsleutel` | HerstelsleutelBlok | pass | D1+D2: SVG-attributen en style-sleutels kebab-case |
| 30 | `hulp` | HulpPaneel | pass | D1+D2: SVG-attributen en style-sleutels kebab-case |
| 31 | `hulpknop` | HulpKnop | pass | D2: style-sleutels kebab-case |
| 32 | `ibanveld` | IbanVeld / IbanWeergave | pass | D1+D2: SVG-attributen en style-sleutels kebab-case |
| 33 | `invoerraster` | Invoerraster | pass | — |
| 34 | `invoerveld` | Invoerveld | pass | D1+D2: SVG-attributen en style-sleutels kebab-case |
| 35 | `kaart` | Kaart | pass | D1+D2: SVG-attributen en style-sleutels kebab-case |
| 36 | `kalender` | Kalender | pass | — |
| 37 | `kbd` | Kbd | pass | D2: style-sleutels kebab-case |
| 38 | `kerncijfer` | Kerncijfer / Kerncijfers | pass | D2: style-sleutels kebab-case |
| 39 | `keuzekaarten` | Keuzekaarten | pass | D2: style-sleutels kebab-case |
| 40 | `keuzelijst` | Keuzelijst | pass | D2: style-sleutels kebab-case |
| 41 | `kleurkiezer` | KleurKiezer | pass | D2: style-sleutels kebab-case |
| 42 | `kleurveld` | Kleurveld | pass | — |
| 43 | `knop` | Knop | pass | D1: SVG-attributen kebab-case |
| 44 | `knoppengroep` | Knoppengroep / Knoppenrij | pass | — |
| 45 | `laadindicator` | Laadindicator | pass | D2: style-sleutels kebab-case |
| 46 | `lijstregel` | Lijstregel | pass | — |
| 47 | `maskerveld` | Maskerveld | pass | — |
| 48 | `meer-uitleg` | MeerUitleg | pass | D1: SVG-attributen kebab-case |
| 49 | `melding` | Melding | pass | D1: SVG-attributen kebab-case |
| 50 | `paginakop` | Paginakop | pass | D1: SVG-attributen kebab-case |
| 51 | `paginering` | Paginering | pass | D1: SVG-attributen kebab-case |
| 52 | `percentage` | Percentage | pass | — |
| 53 | `periodekiezer` | Periodekiezer | pass | — |
| 54 | `qr-code` | QrCode | pass | D2: style-sleutels kebab-case |
| 55 | `rapportcontainer` | RapportContainer | pass | — |
| 56 | `reactiedraad` | Reactiedraad | pass | D1: SVG-attributen kebab-case |
| 57 | `regeltabel` | Regeltabel / regelLabel | pass | D2: style-sleutels kebab-case |
| 58 | `revisiehistorie` | Revisiehistorie | pass | D1+D2: SVG-attributen en style-sleutels kebab-case |
| 59 | `schakelaar` | Schakelaar | pass | — |
| 60 | `sectiekop-met-acties` | Sectiekop | pass | D1+D2: SVG-attributen en style-sleutels kebab-case |
| 61 | `selectievakje` | Selectievakje | pass | D2: style-sleutels kebab-case |
| 62 | `sleepzones` | SleepZones | pass | D1+D2: SVG-attributen en style-sleutels kebab-case |
| 63 | `sorteerbaar` | Sorteerbaar | pass | D2: style-sleutels kebab-case |
| 64 | `stapper` | Stapper | pass | D1: SVG-attributen kebab-case |
| 65 | `statusitem` | Statusitem | pass | D2: style-sleutels kebab-case |
| 66 | `statuslabel` | Statuslabel | pass | — |
| 67 | `syncstatus` | Syncstatus | pass | D1+D2: SVG-attributen en style-sleutels kebab-case |
| 68 | `tabel` | Tabel / TabelKop / TabelRij / TabelCel / TabelScroller / TabelSkelet | pass | D1: SVG-attributen kebab-case |
| 69 | `tabelhulp` | SorteerKop / TabelWerkbalk / TabelGeenResultaat | pass | D1+D2: SVG-attributen en style-sleutels kebab-case |
| 70 | `takenlijst` | Takenlijst / Taak | pass | D1: SVG-attributen kebab-case |
| 71 | `terugdraaidialoog` | Terugdraaidialoog | pass | D1: SVG-attributen kebab-case |
| 72 | `tijdlijn` | Tijdlijn | pass | — |
| 73 | `tijdveld` | Tijdveld | pass | D2: style-sleutels kebab-case |
| 74 | `tipprompt` | TipPromptKaart | pass | D1+D2: SVG-attributen en style-sleutels kebab-case |
| 75 | `toestanden` | LegeToestand / Skelet / Laden / LaadSkelet | pass | D1: SVG-attributen kebab-case |
| 76 | `trendlijn` | Trendlijn | pass | D2: style-sleutels kebab-case |
| 77 | `uitklapper` | Uitklapper | pass | D1: SVG-attributen kebab-case |
| 78 | `veldfout` | VeldFout | pass | D1+D2: SVG-attributen en style-sleutels kebab-case |
| 79 | `veldgroep` | Veldgroep | pass | D2: style-sleutels kebab-case |
| 80 | `velduitleg` | VeldUitleg | pass | D2: style-sleutels kebab-case |
| 81 | `verbindingsstatus` | Verbindingsstatus | pass | D2: style-sleutels kebab-case |
| 82 | `vergelijkcode` | Vergelijkcode | pass | — |
| 83 | `vingerafdruk` | VingerafdrukBlok | pass | D1: SVG-attributen kebab-case |
| 84 | `voortgangsbalk` | Voortgangsbalk | pass | D1+D2: SVG-attributen en style-sleutels kebab-case |
| 85 | `watermerk` | Watermerk | pass | D2: style-sleutels kebab-case |
| 86 | `wizard` | Wizard | pass | D1: SVG-attributen kebab-case |
| 87 | `zoekkeuze` | Zoekkeuze | pass | D2: style-sleutels kebab-case |
| 88 | `zoekveld` | Zoekveld | pass | D1+D2: SVG-attributen en style-sleutels kebab-case |

## Bevindingen

### D1 — camelCase SVG-attributen doen niets in Solid (systemisch; lokaal gerepareerd)

- **Oorzaak in de generator:** `ports/tools/lib/converteer.mjs:13` (`SVG_ATTRS`) zet `stroke-width` → `strokeWidth`, `stroke-linecap` → `strokeLinecap`, enz. Dat gebeurt voor **alle** JSX-doelen; `ports/tools/bouw-poorten.mjs:146` gebruikt dezelfde conversie voor Solid.
- **Waarom het bij Solid misgaat:** React vertaalt `strokeWidth` terug naar `stroke-width`. Solid doet dat niet: `solid-js/web` aliast alleen `className`/`htmlFor`, en alleen voor niet-SVG-elementen (`!isSVG` in `assignProp`). Een statisch attribuut belandt letterlijk in de template-string, waar de HTML-parser `strokeWidth` verkleint tot `strokewidth`; een dynamisch attribuut gaat als `setAttribute("strokeWidth")` naar het SVG-element, dat attribuutnamen hoofdlettergevoelig behandelt.
- **Bewijs in de WebView** (tijdelijke proefpagina, niet in de commit; Chromium):

  | markup | attribuut in de DOM | berekende stijl |
  | --- | --- | --- |
  | `<path strokeWidth="1.8" strokeLinecap="round">` | `strokewidth`, `strokelinecap` | `stroke-width: 1px` (default), `stroke-linecap: butt` |
  | `<path stroke-width="1.8" stroke-linecap="round">` | `stroke-width`, `stroke-linecap` | `stroke-width: 1.8px`, `stroke-linecap: round` |

- **Omvang:** 207 attributen in 40 bestanden (69× `strokeWidth`, 69× `strokeLinecap`, 69× `strokeLinejoin`). Voorbeeld: `ports/solid/componenten/Knop.jsx:35` en `:40`.
- **Fix:** in de Solid-bestanden zijn deze attributen kebab-case geworden (zie de tabel). Na de fix vergelijkt de browserproef 166 elementparen met de spec: 0 verschillen.
- **Generator (niet gewijzigd):** `SVG_ATTRS` hoort voor Solid uitgeschakeld te worden (Solid gebruikt HTML-attribuutnamen in JSX).

### D2 — camelCase style-sleutels doen niets in Solid (systemisch; lokaal gerepareerd)

- **Oorzaak in de generator:** `ports/tools/lib/converteer.mjs:78` (`stijlObject`) maakt van `font-size:1.25rem` het object `{ fontSize: "1.25rem" }` — de React-vorm.
- **Waarom het bij Solid misgaat:** Solid's `style()`-runtime roept `style.setProperty(sleutel, waarde)` aan zonder normalisatie; een statisch style-object wordt door de compiler als `${sleutel}:${waarde}` inline gezet. Beide paden eisen de CSS-naam (`font-size`), niet de JS-naam (`fontSize`).
- **Bewijs in de WebView:**

  | markup | berekende stijl |
  | --- | --- |
  | `style="fontSize:1.25rem; width:100%; text-align:right"` | `font-size: 16px` (genegeerd), `width: 100%` en `text-align: right` wél toegepast |
  | `element.style.setProperty("fontSize", "1.25rem")` | `element.style.fontSize` blijft leeg |

- **Omvang:** 101 sleutels in 48 bestanden (74 gewijzigde regels). Voorbeelden: `ports/solid/componenten/Bedragveld.jsx:30,33,34`, `ports/solid/componenten/Watermerk.jsx:32`.
- **Fix:** de sleutels zijn quoted kebab-case geworden (`{ "font-size": "…" }`); CSS-variabelen (`"--waarde"`) bleven quoted staan. Na de fix: 0 verschillen in de browserproef.

### D3 — Codeblok: `<pre>`-witruimte werd inhoud (gerepareerd)

- **Bestand:** `ports/solid/componenten/Codeblok.jsx:32-40`.
- **Probleem:** `indent()` (`ports/tools/lib/converteer.mjs:191`) zet op elke regel dezelfde 6 spaties; binnen `<pre>` is dat tekst. De canonieke demo heeft de regels 2-9 op kolom 0. Gemeten in de WebView: `<pre>`-tekst `"…;\n      2\n      3…"` in plaats van `"…;\n2\n3…"`, en de `<pre>`-hoogte 517 px in plaats van 359 px in een kolom van 360 px.
- **Fix:** de acht vervolgregels van `<pre>` terug op kolom 0. Daarna is de `<pre>`-tekst exact gelijk en verdwijnen de hoogteverschillen.

### D4 — `className` naast Solid's `class` is een valkuil (niet gerepareerd; ontwerp)

- **Bestand (generator):** `ports/tools/bouw-poorten.mjs:155` en `:163`.
- **Probleem:** de component accepteert alleen `className` en spreidt de rest via `{...rest}` op de root. In Solid is `class` het idiomatische attribuut; wie dat meegeeft, overschrijft de rootklasse en verliest `port-component`. Dit zit in de generator; lokaal repareren zou 88 afwijkingen opleveren.
- **Advies:** in de generator `class` én `className` uit `props` halen en samenvoegen.

### D5 — camelCase HTML-attributen zijn hier wél in orde (geen actie)

`inputMode`, `maxLength` en `autoComplete` komen uit `HTML_ATTRS` (converteer.mjs:47). In Solid's statische template verlaagt de HTML-parser ze naar `inputmode`, `maxlength` en `autocomplete` — precies de juiste attributen — en als property werken ze ook. De browserproef laat voor `Bedragveld` en de andere geteste formulieren geen enkel verschil zien. Laten staan dus.

### D6 — De bestaande controles zien D1 en D2 niet (tooling)

- `ports/tools/controleer-syntax.mjs` parseert Solid met esbuild; dat vangt alleen syntaxfouten.
- `ports/tools/vergelijk-markup.mjs:37-61` vergelijkt uitsluitend **klassennamen**, geen attributen of stijlen.
- `ports/tools/controleer-poorten.mjs:58-72` kijkt naar bestaan, id, kenmerkklasse, bediening, root en metadata.

Daardoor waren alle drie de controles groen terwijl de Solid-poort op 67 bestanden zichtbaar verkeerd rendert (40 met SVG-attributen, 48 met style-sleutels, 21 overlap). **Advies:** een attribuut- en stijlpariteitcontrole toevoegen (zoals de reconstructie in deze review) en/of één echte render-smoketest per poort.

### D7 — `PORTS_ROOT` in de opdracht vs de tools (tooling)

- **Bestanden:** `ports/tools/controleer-syntax.mjs:13`, `ports/tools/controleer-poorten.mjs:15`, `ports/tools/vergelijk-markup.mjs:14`.
- **Probleem:** `PORTS_ROOT` is de ports-map, niet de worktreeroot. Met `PORTS_ROOT="$PWD"` controleren de tools niets (0 bestanden) of sterven ze op `spec/componenten`. Met `PORTS_ROOT="$PWD/ports"` werken ze correct.

## Reparaties

| Bestand(en) | Omvang | Reparatie |
| --- | --- | --- |
| 40 Solid-bestanden | 207 attributen | `strokeWidth`/`strokeLinecap`/`strokeLinejoin` → kebab-case (`stroke-width`, …) |
| 48 Solid-bestanden | 101 sleutels (74 regels) | camelCase style-sleutels → quoted kebab-case |
| `ports/solid/componenten/Codeblok.jsx` | regels 33-40 | vervolgregels van `<pre>` terug op kolom 0 |

Totaal: 68 bestanden, 132 regels gewijzigd (132 insertions, 132 deletions). Voorbeelddiff (`Bedragveld.jsx`):

```diff
-      <div class="veld" style={{ width: "100%", maxWidth: "14rem" }}>
+      <div class="veld" style={{ width: "100%", "max-width": "14rem" }}>
```

Er is niets aan de generator gewijzigd. Dezelfde invoer zal D1 en D2 dus opnieuw introduceren; dat staat als restpunt hieronder.

## Restpunten en onverifieerd

- **Geen Solid-runtime gedraaid.** `solid-js` en `babel-preset-solid` zijn niet geïnstalleerd in deze omgeving, dus de componenten zijn niet in een echte Solid-app gemount. De markup is statisch gereconstrueerd (dezelfde attributen en stijlen die de Solid-compiler in de template-string zet) en in de WebView gerenderd. Dat dekt het statische template- en stijlpad, maar **niet** de Solid-runtime zelf (`onMount`, `ref`, reactieve `class`) — dat blijft **onverifieerd**.
- **Gedrag niet uitgevoerd.** Voor de 44 gedragscomponenten is statisch bewezen dat de kernfunctie bestaat, dat `initialiseer("<id>", root)` in de component staat en dat elke opgevraagde selector in de markup voorkomt. Het daadwerkelijke klik-/toetsgedrag is **onverifieerd**.
- **Twee instanties op één pagina** zijn niet getest; de id-namespacing zit in de kern (`decaNs`) en is alleen uit de bron gelezen.
- **Regeneratie** met `ports/tools/bouw-poorten.mjs` maakt D1 en D2 opnieuw; de reparaties zijn lokaal en moeten in de generator worden overgenomen (`SVG_ATTRS` niet toepassen op Solid, `stijlObject` kebab-case voor Solid, `indent()` niet in `<pre>`/`<textarea>`).
- **D4** (`className`-valkuil) blijft als API-risico.

## Eindoordeel

**satisfied: ja.**

Na de reparaties voldoet de Solid-poort op elk controleerbaar punt: 88/88 parsen, 88/88 hebben de juiste Solid-vorm (`splitProps`, `ref` met `let root`, `class`, `{...rest}`, geen React-props, `meta` gelijk aan de spec), 88/88 reconstrueren exact de canonieke markup, alle 44 gedragscomponenten zijn aangesloten, en de browserproef laat na de fix 0 verschillen zien in berekende stijl, geometrie en tekst. De twee zware defecten (D1, D2) waren echt en zijn bewezen en gerepareerd; ze moeten nog in de generator worden opgelost, anders komen ze bij regeneratie terug. De Solid-runtime zelf is niet gedraaid en blijft daarom onverifieerd.
