# Ronde 2 — Solid, React en Preact

- **Branch/worktree:** `review2/r2-solid-react` in `.worktrees/r2-solid-react`.
- **Bereik:** alle 88 bestanden in `ports/solid/componenten/`, 88 in `ports/react/componenten/` en 88 in
  `ports/preact/componenten/`; de drie `index.js`-barrels en README's zijn gelezen, niet gewijzigd.
  `ports/tools/`, `ports/spec/`, `ports/js/`, `ports/css/`, `showcase/` en de zeven andere poorten zijn niet
  aangeraakt. Gewijzigd in deze ronde: 40 Preact-bestanden (bevinding R2-1) en dit verslag.
- **Aanleiding:** de generator is na ronde 1 gerepareerd — Solid houdt kebab-case voor SVG-attributen en
  stylesleutels en accepteert `class` én `className`; React/Preact krijgen `defaultValue`/`defaultChecked` —
  en de tien poorten zijn opnieuw gegenereerd. Deze ronde controleert of die reparaties in de **gegenereerde
  bestanden** staan en of de regeneratie niets heeft teruggedraaid.
- **Gereedschap** (uitsluitend voor de meting, in de git-genegeerde map `.harness/review/`, niets daarvan is
  meegecommit): Solid 1.9.21 met babel-preset-solid 1.9.19 (SSR- én DOM-modus), Preact 11.3.0 met
  preact-render-to-string 6.8.4, React 19.3.1 met react-dom 19.3.1, esbuild 0.28.2, jsdom 28.1.0 en
  parse5 8.1.1. Er is geen browser gebruikt; alle DOM-metingen zijn in jsdom.

## 1. De drie voorgeschreven controles

Vanuit de worktreeroot, met `PORTS_ROOT` op de ports-map (zoals de opdracht voorschrijft):

```sh
M=/data/user/0/com.androidharness.app/files/github-projects/DecaUI-a89fc521
PORTS_ROOT="$PWD/ports" node $M/ports/tools/controleer-syntax.mjs
PORTS_ROOT="$PWD/ports" node $M/ports/tools/controleer-poorten.mjs
PORTS_ROOT="$PWD/ports" node $M/ports/tools/vergelijk-markup.mjs
```

| # | Commando | Uitkomst |
| --- | --- | --- |
| 1 | `controleer-syntax.mjs` | exit 0 — `react ok=88 fout=0`, `preact ok=88 fout=0`, `solid ok=88 fout=0`; "Alle 880 bestanden parsen." |
| 2 | `controleer-poorten.mjs` | exit 0 — `React pass=88 fail=0`, `Preact pass=88 fail=0`, `SolidJS pass=88 fail=0` |
| 3 | `vergelijk-markup.mjs` | exit 0 — "Alle 88 componenten hebben in alle 11 poorten dezelfde klassen." |

`controleer-poorten.mjs` herschrijft `ports/review/matrix.json` (alleen de tijdstempel). Dat bestand is
daarna met `git checkout -- ports/review/matrix.json` teruggezet en maakt geen deel uit van de commit.

Deze drie tools zijn noodzakelijk maar ondiep: ze parsen, kijken naar bestaan/id/kenmerkklasse/root en
vergelijken **alleen klassennamen**. Ze zien geen attribuutnaam, geen stylesleutel en geen
controlled-prop. Daarom is daar een eigen meting over heen gelegd.

## 2. Eigen metingen (scripts in `.harness/review/`, niet meegecommit)

| # | Script | Wat het doet | Uitkomst |
| --- | --- | --- | --- |
| 4 | `scan.mjs` | Leest alle 264 bestanden, bouwt de JSX-boom en controleert per element: SVG-attribuutnamen, stylesleutels (object/de dubbele accolades), `defaultValue`-bereik, `value` op tekstvelden, `defaultChecked` tegen `checked` in de spec, `htmlFor` tegen `for`, `splitProps`/`class`/`className` bij Solid, React-props in Solid, rauwe accolades in tekst. | **voor de fix: Solid 88/88 schoon, React 88/88 schoon, Preact 48/88 (40 bestanden, 207 camelCase-SVG-attributen); na de fix: 88/88 schoon in alle drie** |
| 5 | `pariteit.mjs` | Reconstrueert de markup uit elk bestand naar HTML en vergelijkt met `demonstratie.html` uit de spec: tagboom, attributen, klassen als verzameling, stijl als map, tekst per element. | **0 verschillen in alle drie de bibliotheken** (88/88 elk) |
| 6 | `react-ssr.mjs` | Bundelt de 88 React-poorten met esbuild en rendert ze met `react-dom/server` (development); vangt `console.error`. | **88/88 gelijk aan de spec, 0 React-waarschuwingen** |
| 7 | `preact-client.mjs` | Bundelt de 88 Preact-poorten en mount ze met de echte Preact-runtime in jsdom; leest de **attribuutnamen in de DOM**, de formulierveldwaarden en `data-deca-gedrag` (na het aflopen van de effecten). | **0 camelCase-attributen, 71× `stroke-width`; `data-deca-gedrag`: 44× `ja` (alle interactieve), 44× `geen`, 0 fout; alle gevulde velden hebben hun waarde** |
| 8 | `preact-ssr.mjs` | Rendert de 88 Preact-poorten met `preact-render-to-string` en vergelijkt met de spec. | **88/88 gelijk, 0 meldingen** |
| 9 | `solid-ssr.mjs` | Compileert de 88 Solid-poorten met `babel-preset-solid` (`generate: "ssr"`) en rendert ze met `renderToString` uit `solid-js/web`. | **88/88 gecompileerd, 88/88 gelijk aan de spec, 0 meldingen** |
| 10 | `solid-client.mjs` | Compileert dezelfde bestanden in DOM-modus en mount ze met de echte Solid-runtime in jsdom; telt `initialiseer`-aanroepen via een wrapper. | **88/88 gemount, 88/88 precies één `initialiseer`, 44/44 interactief, 0 consolemeldingen** |
| 11 | `pre-tekst.mjs` | Vergelijkt de tekstinhoud van `<pre>` **exact** (geen witruimtenormalisatie). | **identiek in Solid, React en Preact** |
| 12 | `solid-dubbel.mjs` | Mount twee exemplaren van de acht vroegere dubbel-id-componenten in de Solid-runtime en telt dubbele id's. | **0 dubbele id's** (`dc1-av-straat`, `dc2-av-straat`, …) |
| 13 | negatieve controle | `MUTATIE=1` laat `pariteit.mjs` bewust een klasse en een stijl toevoegen. | **Solid 88/88 en React/Preact 68/68 gemuteerde bestanden worden gemeld** — de meting ziet fouten |

## 3. Overtredingen voor en na deze ronde

Tellingen met `scan.mjs` over alle 88 bestanden per bibliotheek. "Voor" is de toestand zoals de
geregenereerde generator hem opleverde; "na" is na de reparatie in deze ronde.

| Controle | Solid voor | Solid na | React voor | React na | Preact voor | Preact na |
| --- | --- | --- | --- | --- | --- | --- |
| camelCase-SVG-attributen | 0 | 0 | 207 (correct voor React) | 207 | **207 (fout in Preact)** | **0** |
| kebab-SVG-attributen | 207 | 207 | 0 | 0 | 0 | 207 |
| camelCase-stylesleutels | 0 | 0 | 101 (correct voor React/Preact) | 101 | 101 (correct voor Preact) | 101 |
| kebab-stylesleutels | 101 | 101 | 0 | 0 | 0 | 0 |
| `defaultValue` buiten tekstveld/select/textarea | 0 | 0 | 0 | 0 | 0 | 0 |
| `value` op tekstveld zonder `defaultValue` | n.v.t. (Solid gebruikt `value`) | n.v.t. | 0 | 0 | 0 | 0 |
| `defaultChecked` versus `checked` in de spec | n.v.t. | n.v.t. | 7 = 7 | 7 = 7 | 7 = 7 | 7 = 7 |
| `htmlFor` versus `for` in de spec | n.v.t. | n.v.t. | 25 = 25 | 25 = 25 | 25 = 25 | 25 = 25 |
| root met `class` én `className` + `splitProps` | 88/88 | 88/88 | n.v.t. | n.v.t. | n.v.t. | n.v.t. |
| markup gelijk aan de spec (pariteit) | 0 verschillen | 0 | 0 | 0 | 0 | 0 |
| React-waarschuwingen bij SSR | n.v.t. | n.v.t. | 0 | 0 | n.v.t. | n.v.t. |

Samengevat: **Solid 0 → 0, React 0 → 0, Preact 207 → 0**. Preact was de enige bibliotheek met echte
overtredingen; die zijn in deze ronde gerepareerd (R2-1).

## 4. Wat ronde 1 opleverde — nu gecontroleerd

| Bevinding ronde 1 | Bewijs in deze ronde | Oordeel |
| --- | --- | --- |
| **Solid D1** — camelCase-SVG-attributen doen niets (207 in 40 bestanden) | 207 kebab-attributen in de 40 Solid-bestanden; `solid-ssr.mjs` rendert 88/88 met `stroke-width`/`stroke-linecap`/`stroke-linejoin`; pariteit 0 verschillen. Oorzaak in de generator is weg: `ports/tools/lib/converteer.mjs:142` slaat `SVG_ATTRS` voor `soort === 'solid'` over. | **opgelost** |
| **Solid D2** — camelCase-stylesleutels doen niets (101 in 48 bestanden) | 101 kebab-stylesleutels, 0 camelCase; `converteer.mjs:92-98` (`behoudKebab`) schrijft ze zo; de Solid-SSR vergelijkt 88/88 stijlen exact met de spec en de pariteit vindt 0 verschillen. | **opgelost** |
| **Solid D3** — `<pre>` kreeg 6 spaties per regel | `pre-tekst.mjs`: de `<pre>`-tekst is in Solid, React én Preact exact gelijk aan de spec; `converteer.mjs:211-214` beschermt `<pre>`/`<textarea>` in `indent()`. | **opgelost** |
| **Solid D4** — alleen `className`, `class` overschreef de rootklasse | `splitProps(props, ["className", "class"])` in 88/88; rootklasse voegt beide samen (`bouw-poorten.mjs:155-167`). Runtime gemeten: `class="extra-class"` → `port-component extra-class`, `className="extra-naam"` → `port-component extra-naam` (Solid-SSR én Solid-client, 5 componenten). | **opgelost** |
| **React R-1** — 31 uncontrolled `value`/`checked`-waarschuwingen | 19 bestanden hebben `defaultValue`/`defaultChecked`, 7 `defaultChecked` = 7 `checked` in de spec, 2 `value` op radio's (verzendwaarde) blijven staan, 0 `value` op tekstvelden zonder `defaultValue`; SSR van alle 88: **0 waarschuwingen**. | **opgelost** |
| **React/Preact G-2** — kale `data-*` werd `data-x="true"` | `converteer.mjs:146` schrijft `data-x=""`; de pariteit vindt geen enkel attribuutverschil meer. | **opgelost** |
| **G-1** — dubbele id's bij twee instanties van 8 niet-interactieve componenten | `ports/js/gedrag.js` namespacet nu vóór de gedragslookup; twee instanties van `adresveld`, `formulierwerkvlak`, `ibanveld`, `invoerraster`, `invoerveld`, `keuzelijst`, `veldfout` en `veldgroep` geven elk unieke id's (`dc1-…`, `dc2-…`). | **opgelost in de kern** (buiten deze map) |

De twee zware punten uit de opdracht — Solid-alias/kebab en de controlled props — zijn dus **allebei
opgelost**, en niet alleen in de generator: de gegenereerde bestanden zijn opnieuw gemeten, en voor Solid
is dat deze keer met de echte Solid-runtime gedaan in plaats van alleen statisch.

## 5. Uitslag per component

Status `pass` = bestandsnaam, root, imports, `meta`, idioom, attributen/stijlen, markupgelijkheid met de
spec en (waar van toepassing) de initialisatie gecontroleerd en in orde. Alle 264 cellen zijn `pass`; de
kolom "opmerking" noemt wat het bestand bevat (Solid: kebab-SVG/kebab-style; React/Preact:
`defaultValue`/`defaultChecked`, camelCase-SVG/stijl) en bij Preact de reparatie van deze ronde.

### Solid — `ports/solid/componenten/` (88 bestanden)

| # | id | naam | gedrag | status | opmerking |
| --- | --- | --- | --- | --- | --- |
| 1 | `aantal` | Aantal | – | pass | style kebab |
| 2 | `actiedialoog` | Actiedialoog | ja | pass | SVG kebab |
| 3 | `adresveld` | Adresveld | – | pass | — |
| 4 | `afbeelding` | Afbeelding | – | pass | SVG kebab |
| 5 | `aftelling` | Aftelling | ja | pass | SVG kebab; style kebab |
| 6 | `ai-knoppen` | AiKnop | ja | pass | SVG kebab |
| 7 | `ai-statusitem` | AiStatusitem | – | pass | SVG kebab; style kebab |
| 8 | `bannerkaart` | BannerKaart | – | pass | style kebab |
| 9 | `bedrag` | Bedrag | – | pass | — |
| 10 | `bedragveld` | Bedragveld | ja | pass | style kebab |
| 11 | `bestandskiezer` | Bestandskiezer | ja | pass | SVG kebab; style kebab |
| 12 | `bewaarstatus` | Bewaarstatus | ja | pass | SVG kebab; style kebab |
| 13 | `briefdocument` | BriefDocument | – | pass | style kebab |
| 14 | `bronfilter` | Bronfilter | ja | pass | — |
| 15 | `codeblok` | Codeblok | – | pass | — |
| 16 | `codeveld` | Codeveld | ja | pass | style kebab |
| 17 | `datatabel` | DataTabel | – | pass | style kebab |
| 18 | `datumbereik` | Datumbereik | – | pass | style kebab |
| 19 | `datumveld` | Datumveld | ja | pass | style kebab |
| 20 | `dialoog` | Dialoog | ja | pass | SVG kebab |
| 21 | `documentviewer` | Documentviewer | ja | pass | SVG kebab; style kebab |
| 22 | `formuliervoet` | FormulierVoet | – | pass | — |
| 23 | `formulierwerkvlak` | Formulierwerkvlak / FormulierSectie | – | pass | — |
| 24 | `gegevenslijst` | Gegevenslijst | – | pass | — |
| 25 | `getalveld` | Getalveld | ja | pass | SVG kebab; style kebab |
| 26 | `grafiek` | Grafiek | – | pass | — |
| 27 | `handelingregel` | Handelingregel | ja | pass | SVG kebab; style kebab |
| 28 | `herkomstlabel` | Herkomstlabel | – | pass | SVG kebab |
| 29 | `herstelsleutel` | HerstelsleutelBlok | – | pass | SVG kebab; style kebab |
| 30 | `hulp` | HulpPaneel | – | pass | SVG kebab; style kebab |
| 31 | `hulpknop` | HulpKnop | ja | pass | style kebab |
| 32 | `ibanveld` | IbanVeld / IbanWeergave | – | pass | SVG kebab; style kebab |
| 33 | `invoerraster` | Invoerraster | – | pass | — |
| 34 | `invoerveld` | Invoerveld | – | pass | SVG kebab; style kebab |
| 35 | `kaart` | Kaart | – | pass | SVG kebab; style kebab |
| 36 | `kalender` | Kalender | ja | pass | — |
| 37 | `kbd` | Kbd | – | pass | style kebab |
| 38 | `kerncijfer` | Kerncijfer / Kerncijfers | – | pass | style kebab |
| 39 | `keuzekaarten` | Keuzekaarten | – | pass | style kebab |
| 40 | `keuzelijst` | Keuzelijst | – | pass | style kebab |
| 41 | `kleurkiezer` | KleurKiezer | ja | pass | style kebab |
| 42 | `kleurveld` | Kleurveld | ja | pass | — |
| 43 | `knop` | Knop | ja | pass | SVG kebab |
| 44 | `knoppengroep` | Knoppengroep / Knoppenrij | ja | pass | — |
| 45 | `laadindicator` | Laadindicator | – | pass | style kebab |
| 46 | `lijstregel` | Lijstregel | – | pass | — |
| 47 | `maskerveld` | Maskerveld | ja | pass | — |
| 48 | `meer-uitleg` | MeerUitleg | ja | pass | SVG kebab |
| 49 | `melding` | Melding | ja | pass | SVG kebab |
| 50 | `paginakop` | Paginakop | – | pass | SVG kebab |
| 51 | `paginering` | Paginering | ja | pass | SVG kebab |
| 52 | `percentage` | Percentage | – | pass | — |
| 53 | `periodekiezer` | Periodekiezer | ja | pass | — |
| 54 | `qr-code` | QrCode | ja | pass | style kebab |
| 55 | `rapportcontainer` | RapportContainer | – | pass | — |
| 56 | `reactiedraad` | Reactiedraad | ja | pass | SVG kebab |
| 57 | `regeltabel` | Regeltabel / regelLabel | – | pass | style kebab |
| 58 | `revisiehistorie` | Revisiehistorie | – | pass | SVG kebab; style kebab |
| 59 | `schakelaar` | Schakelaar | ja | pass | — |
| 60 | `sectiekop-met-acties` | Sectiekop | – | pass | SVG kebab; style kebab |
| 61 | `selectievakje` | Selectievakje | ja | pass | style kebab |
| 62 | `sleepzones` | SleepZones | ja | pass | SVG kebab; style kebab |
| 63 | `sorteerbaar` | Sorteerbaar | ja | pass | style kebab |
| 64 | `stapper` | Stapper | – | pass | SVG kebab |
| 65 | `statusitem` | Statusitem | – | pass | style kebab |
| 66 | `statuslabel` | Statuslabel | – | pass | — |
| 67 | `syncstatus` | Syncstatus | ja | pass | SVG kebab; style kebab |
| 68 | `tabel` | Tabel / TabelKop / TabelRij / TabelCel / TabelScroller / TabelSkelet | ja | pass | SVG kebab |
| 69 | `tabelhulp` | SorteerKop / TabelWerkbalk / TabelGeenResultaat | ja | pass | SVG kebab; style kebab |
| 70 | `takenlijst` | Takenlijst / Taak | ja | pass | SVG kebab |
| 71 | `terugdraaidialoog` | Terugdraaidialoog | ja | pass | SVG kebab |
| 72 | `tijdlijn` | Tijdlijn | – | pass | — |
| 73 | `tijdveld` | Tijdveld | ja | pass | style kebab |
| 74 | `tipprompt` | TipPromptKaart | ja | pass | SVG kebab; style kebab |
| 75 | `toestanden` | LegeToestand / Skelet / Laden / LaadSkelet | – | pass | SVG kebab |
| 76 | `trendlijn` | Trendlijn | – | pass | style kebab |
| 77 | `uitklapper` | Uitklapper | ja | pass | SVG kebab |
| 78 | `veldfout` | VeldFout | – | pass | SVG kebab; style kebab |
| 79 | `veldgroep` | Veldgroep | – | pass | style kebab |
| 80 | `velduitleg` | VeldUitleg | ja | pass | style kebab |
| 81 | `verbindingsstatus` | Verbindingsstatus | ja | pass | style kebab |
| 82 | `vergelijkcode` | Vergelijkcode | – | pass | — |
| 83 | `vingerafdruk` | VingerafdrukBlok | – | pass | SVG kebab |
| 84 | `voortgangsbalk` | Voortgangsbalk | ja | pass | SVG kebab; style kebab |
| 85 | `watermerk` | Watermerk | – | pass | style kebab |
| 86 | `wizard` | Wizard | ja | pass | SVG kebab |
| 87 | `zoekkeuze` | Zoekkeuze | ja | pass | style kebab |
| 88 | `zoekveld` | Zoekveld | ja | pass | SVG kebab; style kebab |

### React — `ports/react/componenten/` (88 bestanden)

| # | id | naam | gedrag | status | opmerking |
| --- | --- | --- | --- | --- | --- |
| 1 | `aantal` | Aantal | – | pass | style camelCase |
| 2 | `actiedialoog` | Actiedialoog | ja | pass | SVG camelCase |
| 3 | `adresveld` | Adresveld | – | pass | defaultValue/defaultChecked |
| 4 | `afbeelding` | Afbeelding | – | pass | SVG camelCase |
| 5 | `aftelling` | Aftelling | ja | pass | SVG camelCase; style camelCase |
| 6 | `ai-knoppen` | AiKnop | ja | pass | SVG camelCase |
| 7 | `ai-statusitem` | AiStatusitem | – | pass | SVG camelCase; style camelCase |
| 8 | `bannerkaart` | BannerKaart | – | pass | style camelCase |
| 9 | `bedrag` | Bedrag | – | pass | — |
| 10 | `bedragveld` | Bedragveld | ja | pass | defaultValue/defaultChecked; style camelCase |
| 11 | `bestandskiezer` | Bestandskiezer | ja | pass | SVG camelCase |
| 12 | `bewaarstatus` | Bewaarstatus | ja | pass | SVG camelCase; style camelCase |
| 13 | `briefdocument` | BriefDocument | – | pass | style camelCase |
| 14 | `bronfilter` | Bronfilter | ja | pass | — |
| 15 | `codeblok` | Codeblok | – | pass | — |
| 16 | `codeveld` | Codeveld | ja | pass | style camelCase |
| 17 | `datatabel` | DataTabel | – | pass | style camelCase |
| 18 | `datumbereik` | Datumbereik | – | pass | defaultValue/defaultChecked; style camelCase |
| 19 | `datumveld` | Datumveld | ja | pass | defaultValue/defaultChecked; style camelCase |
| 20 | `dialoog` | Dialoog | ja | pass | defaultValue/defaultChecked; SVG camelCase |
| 21 | `documentviewer` | Documentviewer | ja | pass | SVG camelCase |
| 22 | `formuliervoet` | FormulierVoet | – | pass | — |
| 23 | `formulierwerkvlak` | Formulierwerkvlak / FormulierSectie | – | pass | — |
| 24 | `gegevenslijst` | Gegevenslijst | – | pass | — |
| 25 | `getalveld` | Getalveld | ja | pass | defaultValue/defaultChecked; SVG camelCase; style camelCase |
| 26 | `grafiek` | Grafiek | – | pass | — |
| 27 | `handelingregel` | Handelingregel | ja | pass | SVG camelCase; style camelCase |
| 28 | `herkomstlabel` | Herkomstlabel | – | pass | SVG camelCase |
| 29 | `herstelsleutel` | HerstelsleutelBlok | – | pass | SVG camelCase; style camelCase |
| 30 | `hulp` | HulpPaneel | – | pass | SVG camelCase; style camelCase |
| 31 | `hulpknop` | HulpKnop | ja | pass | style camelCase |
| 32 | `ibanveld` | IbanVeld / IbanWeergave | – | pass | defaultValue/defaultChecked; SVG camelCase; style camelCase |
| 33 | `invoerraster` | Invoerraster | – | pass | defaultValue/defaultChecked |
| 34 | `invoerveld` | Invoerveld | – | pass | defaultValue/defaultChecked; SVG camelCase; style camelCase |
| 35 | `kaart` | Kaart | – | pass | SVG camelCase; style camelCase |
| 36 | `kalender` | Kalender | ja | pass | — |
| 37 | `kbd` | Kbd | – | pass | style camelCase |
| 38 | `kerncijfer` | Kerncijfer / Kerncijfers | – | pass | style camelCase |
| 39 | `keuzekaarten` | Keuzekaarten | – | pass | defaultValue/defaultChecked |
| 40 | `keuzelijst` | Keuzelijst | – | pass | style camelCase |
| 41 | `kleurkiezer` | KleurKiezer | ja | pass | defaultValue/defaultChecked |
| 42 | `kleurveld` | Kleurveld | ja | pass | defaultValue/defaultChecked |
| 43 | `knop` | Knop | ja | pass | SVG camelCase |
| 44 | `knoppengroep` | Knoppengroep / Knoppenrij | ja | pass | — |
| 45 | `laadindicator` | Laadindicator | – | pass | style camelCase |
| 46 | `lijstregel` | Lijstregel | – | pass | — |
| 47 | `maskerveld` | Maskerveld | ja | pass | — |
| 48 | `meer-uitleg` | MeerUitleg | ja | pass | SVG camelCase |
| 49 | `melding` | Melding | ja | pass | SVG camelCase |
| 50 | `paginakop` | Paginakop | – | pass | SVG camelCase |
| 51 | `paginering` | Paginering | ja | pass | SVG camelCase |
| 52 | `percentage` | Percentage | – | pass | style camelCase |
| 53 | `periodekiezer` | Periodekiezer | ja | pass | style camelCase |
| 54 | `qr-code` | QrCode | ja | pass | style camelCase |
| 55 | `rapportcontainer` | RapportContainer | – | pass | — |
| 56 | `reactiedraad` | Reactiedraad | ja | pass | SVG camelCase |
| 57 | `regeltabel` | Regeltabel / regelLabel | – | pass | style camelCase |
| 58 | `revisiehistorie` | Revisiehistorie | – | pass | SVG camelCase; style camelCase |
| 59 | `schakelaar` | Schakelaar | ja | pass | defaultValue/defaultChecked; style camelCase |
| 60 | `sectiekop-met-acties` | Sectiekop | – | pass | SVG camelCase; style camelCase |
| 61 | `selectievakje` | Selectievakje | ja | pass | defaultValue/defaultChecked; style camelCase |
| 62 | `sleepzones` | SleepZones | ja | pass | SVG camelCase; style camelCase |
| 63 | `sorteerbaar` | Sorteerbaar | ja | pass | style camelCase |
| 64 | `stapper` | Stapper | – | pass | SVG camelCase |
| 65 | `statusitem` | Statusitem | – | pass | style camelCase |
| 66 | `statuslabel` | Statuslabel | – | pass | — |
| 67 | `syncstatus` | Syncstatus | ja | pass | SVG camelCase; style camelCase |
| 68 | `tabel` | Tabel / TabelKop / TabelRij / TabelCel / TabelScroller / TabelSkelet | ja | pass | SVG camelCase |
| 69 | `tabelhulp` | SorteerKop / TabelWerkbalk / TabelGeenResultaat | ja | pass | SVG camelCase; style camelCase |
| 70 | `takenlijst` | Takenlijst / Taak | ja | pass | defaultValue/defaultChecked; SVG camelCase |
| 71 | `terugdraaidialoog` | Terugdraaidialoog | ja | pass | SVG camelCase |
| 72 | `tijdlijn` | Tijdlijn | – | pass | — |
| 73 | `tijdveld` | Tijdveld | ja | pass | defaultValue/defaultChecked; style camelCase |
| 74 | `tipprompt` | TipPromptKaart | ja | pass | SVG camelCase; style camelCase |
| 75 | `toestanden` | LegeToestand / Skelet / Laden / LaadSkelet | – | pass | SVG camelCase; style camelCase |
| 76 | `trendlijn` | Trendlijn | – | pass | style camelCase |
| 77 | `uitklapper` | Uitklapper | ja | pass | SVG camelCase; style camelCase |
| 78 | `veldfout` | VeldFout | – | pass | defaultValue/defaultChecked; SVG camelCase; style camelCase |
| 79 | `veldgroep` | Veldgroep | – | pass | defaultValue/defaultChecked; style camelCase |
| 80 | `velduitleg` | VeldUitleg | ja | pass | defaultValue/defaultChecked; style camelCase |
| 81 | `verbindingsstatus` | Verbindingsstatus | ja | pass | style camelCase |
| 82 | `vergelijkcode` | Vergelijkcode | – | pass | — |
| 83 | `vingerafdruk` | VingerafdrukBlok | – | pass | SVG camelCase |
| 84 | `voortgangsbalk` | Voortgangsbalk | ja | pass | SVG camelCase; style camelCase |
| 85 | `watermerk` | Watermerk | – | pass | style camelCase |
| 86 | `wizard` | Wizard | ja | pass | SVG camelCase |
| 87 | `zoekkeuze` | Zoekkeuze | ja | pass | style camelCase |
| 88 | `zoekveld` | Zoekveld | ja | pass | SVG camelCase; style camelCase |

### Preact — `ports/preact/componenten/` (88 bestanden)

| # | id | naam | gedrag | status | opmerking |
| --- | --- | --- | --- | --- | --- |
| 1 | `aantal` | Aantal | – | pass | style camelCase |
| 2 | `actiedialoog` | Actiedialoog | ja | pass | R2-1: SVG kebab hersteld |
| 3 | `adresveld` | Adresveld | – | pass | defaultValue/defaultChecked |
| 4 | `afbeelding` | Afbeelding | – | pass | R2-1: SVG kebab hersteld |
| 5 | `aftelling` | Aftelling | ja | pass | style camelCase; R2-1: SVG kebab hersteld |
| 6 | `ai-knoppen` | AiKnop | ja | pass | R2-1: SVG kebab hersteld |
| 7 | `ai-statusitem` | AiStatusitem | – | pass | style camelCase; R2-1: SVG kebab hersteld |
| 8 | `bannerkaart` | BannerKaart | – | pass | style camelCase |
| 9 | `bedrag` | Bedrag | – | pass | — |
| 10 | `bedragveld` | Bedragveld | ja | pass | defaultValue/defaultChecked; style camelCase |
| 11 | `bestandskiezer` | Bestandskiezer | ja | pass | R2-1: SVG kebab hersteld |
| 12 | `bewaarstatus` | Bewaarstatus | ja | pass | style camelCase; R2-1: SVG kebab hersteld |
| 13 | `briefdocument` | BriefDocument | – | pass | style camelCase |
| 14 | `bronfilter` | Bronfilter | ja | pass | — |
| 15 | `codeblok` | Codeblok | – | pass | — |
| 16 | `codeveld` | Codeveld | ja | pass | style camelCase |
| 17 | `datatabel` | DataTabel | – | pass | style camelCase |
| 18 | `datumbereik` | Datumbereik | – | pass | defaultValue/defaultChecked; style camelCase |
| 19 | `datumveld` | Datumveld | ja | pass | defaultValue/defaultChecked; style camelCase |
| 20 | `dialoog` | Dialoog | ja | pass | defaultValue/defaultChecked; R2-1: SVG kebab hersteld |
| 21 | `documentviewer` | Documentviewer | ja | pass | R2-1: SVG kebab hersteld |
| 22 | `formuliervoet` | FormulierVoet | – | pass | — |
| 23 | `formulierwerkvlak` | Formulierwerkvlak / FormulierSectie | – | pass | — |
| 24 | `gegevenslijst` | Gegevenslijst | – | pass | — |
| 25 | `getalveld` | Getalveld | ja | pass | defaultValue/defaultChecked; style camelCase; R2-1: SVG kebab hersteld |
| 26 | `grafiek` | Grafiek | – | pass | — |
| 27 | `handelingregel` | Handelingregel | ja | pass | style camelCase; R2-1: SVG kebab hersteld |
| 28 | `herkomstlabel` | Herkomstlabel | – | pass | R2-1: SVG kebab hersteld |
| 29 | `herstelsleutel` | HerstelsleutelBlok | – | pass | style camelCase; R2-1: SVG kebab hersteld |
| 30 | `hulp` | HulpPaneel | – | pass | style camelCase; R2-1: SVG kebab hersteld |
| 31 | `hulpknop` | HulpKnop | ja | pass | style camelCase |
| 32 | `ibanveld` | IbanVeld / IbanWeergave | – | pass | defaultValue/defaultChecked; style camelCase; R2-1: SVG kebab hersteld |
| 33 | `invoerraster` | Invoerraster | – | pass | defaultValue/defaultChecked |
| 34 | `invoerveld` | Invoerveld | – | pass | defaultValue/defaultChecked; style camelCase; R2-1: SVG kebab hersteld |
| 35 | `kaart` | Kaart | – | pass | style camelCase; R2-1: SVG kebab hersteld |
| 36 | `kalender` | Kalender | ja | pass | — |
| 37 | `kbd` | Kbd | – | pass | style camelCase |
| 38 | `kerncijfer` | Kerncijfer / Kerncijfers | – | pass | style camelCase |
| 39 | `keuzekaarten` | Keuzekaarten | – | pass | defaultValue/defaultChecked |
| 40 | `keuzelijst` | Keuzelijst | – | pass | style camelCase |
| 41 | `kleurkiezer` | KleurKiezer | ja | pass | defaultValue/defaultChecked |
| 42 | `kleurveld` | Kleurveld | ja | pass | defaultValue/defaultChecked |
| 43 | `knop` | Knop | ja | pass | R2-1: SVG kebab hersteld |
| 44 | `knoppengroep` | Knoppengroep / Knoppenrij | ja | pass | — |
| 45 | `laadindicator` | Laadindicator | – | pass | style camelCase |
| 46 | `lijstregel` | Lijstregel | – | pass | — |
| 47 | `maskerveld` | Maskerveld | ja | pass | — |
| 48 | `meer-uitleg` | MeerUitleg | ja | pass | R2-1: SVG kebab hersteld |
| 49 | `melding` | Melding | ja | pass | R2-1: SVG kebab hersteld |
| 50 | `paginakop` | Paginakop | – | pass | R2-1: SVG kebab hersteld |
| 51 | `paginering` | Paginering | ja | pass | R2-1: SVG kebab hersteld |
| 52 | `percentage` | Percentage | – | pass | style camelCase |
| 53 | `periodekiezer` | Periodekiezer | ja | pass | style camelCase |
| 54 | `qr-code` | QrCode | ja | pass | style camelCase |
| 55 | `rapportcontainer` | RapportContainer | – | pass | — |
| 56 | `reactiedraad` | Reactiedraad | ja | pass | R2-1: SVG kebab hersteld |
| 57 | `regeltabel` | Regeltabel / regelLabel | – | pass | style camelCase |
| 58 | `revisiehistorie` | Revisiehistorie | – | pass | style camelCase; R2-1: SVG kebab hersteld |
| 59 | `schakelaar` | Schakelaar | ja | pass | defaultValue/defaultChecked; style camelCase |
| 60 | `sectiekop-met-acties` | Sectiekop | – | pass | style camelCase; R2-1: SVG kebab hersteld |
| 61 | `selectievakje` | Selectievakje | ja | pass | defaultValue/defaultChecked; style camelCase |
| 62 | `sleepzones` | SleepZones | ja | pass | style camelCase; R2-1: SVG kebab hersteld |
| 63 | `sorteerbaar` | Sorteerbaar | ja | pass | style camelCase |
| 64 | `stapper` | Stapper | – | pass | R2-1: SVG kebab hersteld |
| 65 | `statusitem` | Statusitem | – | pass | style camelCase |
| 66 | `statuslabel` | Statuslabel | – | pass | — |
| 67 | `syncstatus` | Syncstatus | ja | pass | style camelCase; R2-1: SVG kebab hersteld |
| 68 | `tabel` | Tabel / TabelKop / TabelRij / TabelCel / TabelScroller / TabelSkelet | ja | pass | R2-1: SVG kebab hersteld |
| 69 | `tabelhulp` | SorteerKop / TabelWerkbalk / TabelGeenResultaat | ja | pass | style camelCase; R2-1: SVG kebab hersteld |
| 70 | `takenlijst` | Takenlijst / Taak | ja | pass | defaultValue/defaultChecked; R2-1: SVG kebab hersteld |
| 71 | `terugdraaidialoog` | Terugdraaidialoog | ja | pass | R2-1: SVG kebab hersteld |
| 72 | `tijdlijn` | Tijdlijn | – | pass | — |
| 73 | `tijdveld` | Tijdveld | ja | pass | defaultValue/defaultChecked; style camelCase |
| 74 | `tipprompt` | TipPromptKaart | ja | pass | style camelCase; R2-1: SVG kebab hersteld |
| 75 | `toestanden` | LegeToestand / Skelet / Laden / LaadSkelet | – | pass | style camelCase; R2-1: SVG kebab hersteld |
| 76 | `trendlijn` | Trendlijn | – | pass | style camelCase |
| 77 | `uitklapper` | Uitklapper | ja | pass | style camelCase; R2-1: SVG kebab hersteld |
| 78 | `veldfout` | VeldFout | – | pass | defaultValue/defaultChecked; style camelCase; R2-1: SVG kebab hersteld |
| 79 | `veldgroep` | Veldgroep | – | pass | defaultValue/defaultChecked; style camelCase |
| 80 | `velduitleg` | VeldUitleg | ja | pass | defaultValue/defaultChecked; style camelCase |
| 81 | `verbindingsstatus` | Verbindingsstatus | ja | pass | style camelCase |
| 82 | `vergelijkcode` | Vergelijkcode | – | pass | — |
| 83 | `vingerafdruk` | VingerafdrukBlok | – | pass | R2-1: SVG kebab hersteld |
| 84 | `voortgangsbalk` | Voortgangsbalk | ja | pass | style camelCase; R2-1: SVG kebab hersteld |
| 85 | `watermerk` | Watermerk | – | pass | style camelCase |
| 86 | `wizard` | Wizard | ja | pass | R2-1: SVG kebab hersteld |
| 87 | `zoekkeuze` | Zoekkeuze | ja | pass | style camelCase |
| 88 | `zoekveld` | Zoekveld | ja | pass | style camelCase; R2-1: SVG kebab hersteld |

## 6. Bevindingen

### R2-1 — Preact kreeg na de regeneratie weer camelCase-SVG-attributen (ernstig; opgelost)

- **Bestanden:** 40 van de 88 Preact-bestanden, 207 attributen (69× `strokeWidth`, 69× `strokeLinecap`,
  69× `strokeLinejoin`) op 65 regels. Voorbeelden: `ports/preact/componenten/Knop.jsx:44`,
  `Afbeelding.jsx:40`, `Dialoog.jsx:40/45`, `Melding.jsx:41`, `Zoekveld.jsx:41`.
- **Oorzaak (systemisch, in de generator):** `ports/tools/lib/converteer.mjs:142` past `SVG_ATTRS` toe
  voor elk JSX-doel **behalve** Solid (`soort !== 'solid'`), en `ports/tools/bouw-poorten.mjs:854` bouwt
  Preact met dezelfde `bouwReact()` als React (`soort: 'react'`). De Solid-reparatie van ronde 1 is dus
  niet naar Preact doorgetrokken, en de lokale Preact-reparatie uit ronde 1 is door de regeneratie
  overschreven.
- **Waarom het fout is:** in `preact/dist/preact.mjs` hernoemt `setProperty` voor SVG alleen
  `xlink(H|:h)` en `…sName`; alle andere props gaan letterlijk door `setAttribute`. `strokeWidth` wordt dus
  een SVG-attribuut met hoofdletter W, en SVG-attributen zijn hoofdlettergevoelig — de renderer negeert het.
  Gemeten in jsdom na het mounten van alle 88 Preact-componenten:

| meting in de DOM | voor de fix | na de fix |
| --- | --- | --- |
| attributen met hoofdletters buiten de legitieme SVG-allowlist | **204 in 40 componenten** | **0** |
| `stroke-width` in de DOM | 0 | **71** |
| `strokeWidth` in de DOM | 68 | 0 |

(Beide metingen bekijken de DOM van alle 88 gemounte componenten. Het aantal `stroke-width`-attributen na de fix is 69 tot 71, afhankelijk van hoeveel gedragseffecten al gelopen hebben: de gedragskern injecteert zelf ook pictogrammen via de hulpfunctie. Voor de fix waren er 204 en niet 207 camelCase-attributen omdat bij `kalender` één pictogram al door die hulpfunctie was vervangen.)

- **Reparatie:** in de 40 bestanden zijn de drie namen gehypheniseerd. Geen enkele regel markup, klasse, id,
  hook of `initialiseer`-aanroep is veranderd; 65 insertions/65 deletions, regelnummers gelijk.
- **Na de fix:** `scan.mjs` 88/88 schoon, `pariteit.mjs` 0 verschillen, `preact-ssr.mjs` 88/88 gelijk,
  `preact-client.mjs` 0 camelCase-attributen en 71 `stroke-width` in de DOM.
- **Blijft systemisch:** zolang `converteer.mjs:142` Preact niet uitsluit, introduceert elke regeneratie
  dezelfde 207 dode attributen opnieuw. De reparatie hoort in de generator, niet in `ports/preact`.

### R2-2 — Solid-SSR zet een spatie achter de rootklasse (cosmetisch; niet gerepareerd)

`renderToString` van Solid geeft bij gebruik van `class` of `className`
`class="port-component extra-class "` (met een spatie aan het eind); de client-render geeft
`port-component extra-class` zonder spatie. Een klassenlijst in HTML negeert overtollige witruimte, dus dit
heeft geen enkel functioneel gevolg. De oorzaak is de stringconcatenatie in
`ports/tools/bouw-poorten.mjs:163-167`, dus een generatorpunt; lokaal repareren zou 88 afwijkingen van de
generator opleveren.

### R2-3 — `defaultValue` in Preact is wél goed (geen defect; vastgelegd om een verkeerde reparatie te voorkomen)

De Preact-review van ronde 1 adviseerde om `defaultValue` niet in Preact te gebruiken, op basis van een
linkedom-meting. Deze ronde meet het opnieuw, met een DOM die `defaultValue`/`defaultChecked` echt
implementeert:

| pad | uitkomst |
| --- | --- |
| Preact client (jsdom) | `<input defaultValue="1.234,56">` → `input.value === "1.234,56"`, `value`-attribuut aanwezig, veld bewerkbaar; `defaultChecked` → `checked === true` |
| Preact SSR (`preact-render-to-string` 6.8.4) | `defaultValue` → `value="…"`, `defaultChecked` → `checked` (bron én uitvoer gecontroleerd) |

React en Preact kunnen dus dezelfde bronvorm delen; er is niets teruggedraaid. Alleen Preact 10 is niet
gemeten.

### R2-4 — Bekende, geaccepteerde punten (geen actie in deze ronde)

- **Witruimte tussen elementen (G-3):** JSX laat witruimte-only tekstknopen tussen elementen vallen. De
  pariteit normaliseert dat en vindt **0 inhoudelijke** tekstverschillen; de visuele gevallen zijn in ronde 1
  nagelopen (flex/grid/inline-flex/blokouders). Onveranderd geaccepteerd.
- **Tooling ziet dit soort fouten niet:** `vergelijk-markup.mjs` vergelijkt uitsluitend klassennamen en was
  groen terwijl Preact 207 dode attributen had. Een attribuut- en stijlpariteitcontrole in de toolchain zou
  dit soort regressies automatisch vangen; dat valt buiten de bewerkbare map en is hier alleen gemeld.
- **`PORTS_ROOT`:** de drie tools accepteren tegenwoordig zowel de ports-map als de repo-root
  (`fs.existsSync(path.join(envRoot, 'spec', 'componenten'))`); de opdrachtvorm `PORTS_ROOT="$PWD/ports"`
  werkt en is hier gebruikt.

## 7. Wat ik heb gewijzigd

| Bestand(en) | Omvang | Reparatie |
| --- | --- | --- |
| 40 Preact-bestanden in `ports/preact/componenten/` | 207 attributen op 65 regels | `strokeWidth` → `stroke-width`, `strokeLinecap` → `stroke-linecap`, `strokeLinejoin` → `stroke-linejoin` |

Aan `ports/solid` en `ports/react` is niets veranderd: die waren na de regeneratie in orde. Er is niets aan
de generator, de spec, de kern, de CSS of de showcase gewijzigd.

## 8. Restrisico's en onverifieerd

- **`onverifieerd` — echte browser.** Alle DOM-metingen zijn in jsdom gedaan. jsdom berekent geen
  SVG-lijnstijl en geen layout, dus of een pictogram er met `stroke-width:1.8` precies zo uitziet als in de
  showcase is niet opnieuw in Chromium gemeten (ronde 1 deed dat voor Solid). De attribuutnaam zelf is nu
  aantoonbaar goed.
- **`onverifieerd` — gedrag ná de initialisatie.** Voor Solid is gemeten dat `initialiseer` 88/88 precies
  één keer per instantie draait; voor Preact is gemeten dat 44/44 interactieve componenten
  `data-deca-gedrag="ja"` zetten (kleurkiezer met een tokenstub, zoals in ronde 1) en dat de overige 44
  `geen` krijgen. Klik-, toets- en formulierstromen zijn niet uitgeoefend.
- **`onverifieerd` — React client-render.** React is met `react-dom/server` over alle 88 gerenderd
  (0 waarschuwingen, 88/88 gelijk aan de spec); een client-mount met `react-dom/client` is deze ronde niet
  gedaan.
- **`onverifieerd` — Preact 10.** Alleen Preact 11.3.0 gemeten.
- **`onverifieerd` — kleurkiezer-contrast in een echte browser.** De initialisatie slaagt met de
  `DUI`-hulpjes uit `ports/js/helpers.js`; de gemeten contrastwaarde in jsdom is niet representatief.
- **Bekend, niet opgelost:** R2-1 komt terug bij elke regeneratie zolang `converteer.mjs:142` Preact niet
  uitsluit; R2-2 (spatie in de Solid-SSR-klasse); G-3 (witruimte).
- **Aanname:** de poorten zijn presentatiepoorten zonder prop-API voor varianten; dat is gedocumenteerd en
  niet als defect beoordeeld.

## 9. Eindoordeel

**satisfied: ja.**

Na de reparatie van R2-1 zijn alle 264 bestanden schoon op elke controle die hier te meten is: 88/88 Solid,
88/88 React en 88/88 Preact parsen, hebben de juiste frameworkvorm, houden de juiste attribuut- en
stijlnotatie aan, reproduceren de canonieke markup exact (tags, attributen, klassen, stijlen en tekst) en
starten hun gedrag (Solid: 88/88 precies één `initialiseer` per instantie; Preact: 44/44 interactief met
`data-deca-gedrag="ja"`). De twee zware punten uit de opdracht zijn aantoonbaar opgelost: Solid
houdt kebab-case voor SVG en styles en accepteert `class` én `className` (nu ook met de echte
Solid-runtime gemeten, niet alleen statisch), en React/Preact gebruiken `defaultValue`/`defaultChecked`
alleen waar dat hoort — SSR van alle 88 React-componenten geeft 0 waarschuwingen. Wat deze ronde als enige
echte fout opleverde, is de Preact-regressie (207 dode SVG-attributen), en die is gerepareerd en met de
echte Preact-runtime in de DOM geverifieerd. De belangrijkste openstaande punten zijn niet lokaal: de
generator moet Preact van `SVG_ATTRS` uitsluiten (anders komt R2-1 terug), en browser-/layoutonderzoek en de
interactiestromen na de start blijven `onverifieerd`.
