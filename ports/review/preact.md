# Review Preact-poort (`ports/preact`)

- **Branch/worktree:** `review/react-preact`, `.worktrees/react-preact`
- **Bereik:** alle 88 bestanden in `ports/preact/componenten/` en
  `ports/preact/index.js`. `showcase/`, `ports/tools/`, `ports/spec/`,
  `ports/js/`, `ports/css/` en de andere bibliotheken zijn niet gewijzigd;
  `node ports/tools/controleer-bron.mjs` meldt na de review nog steeds
  `Bronbestanden: 225 vastgelegd, 225 nu. De showcase is ongewijzigd.`
- **Gereedschap:** Preact **11.3.0** (met `preact/hooks`), esbuild, parse5 8.1.1;
  voor de DOM-meting een linkedom 0.18.15-venster.
- **Werkwijze:** dezelfde als bij de React-review: bron lezen
  (`ports/README.md`, `ports/BUGS.md`, `ports/tools/bouw-poorten.mjs`,
  `ports/tools/lib/converteer.mjs`), de vijf gevraagde voorbeelden (Knop,
  Codeblok, Trendlijn, Dialoog, Bedragveld) volledig, daarna alle 88 bestanden
  met de drie eigen meetscripts. Preact heeft geen StrictMode-dubbeleffect; de
  ref-guard is dus onschadelijk maar niet nodig — de initialisatie is hier ook
  zonder die guard eenmalig.

## 1. Objectieve controles: exacte commando's en resultaten

De drie voorgeschreven tools verwachten `PORTS_ROOT` als de **ports-map** zelf
(`path.join(portsRoot, lib, 'componenten')`). Vanuit de worktree-root is dat
`$PWD/ports`:

```sh
cd .worktrees/react-preact
PORTS_ROOT="$PWD/ports" node /data/user/0/com.androidharness.app/files/github-projects/DecaUI-a89fc521/ports/tools/controleer-syntax.mjs
```

```
Syntaxcontrole
  react    ok=88 fout=0
  preact   ok=88 fout=0
  ...
Alle 880 bestanden parsen.
```

```sh
PORTS_ROOT="$PWD/ports" node /data/user/0/com.androidharness.app/files/github-projects/DecaUI-a89fc521/ports/tools/controleer-poorten.mjs
```

```
Reviewmatrix
  React                pass=88 fail=0
  Preact               pass=88 fail=0
  ...
```

```sh
PORTS_ROOT="$PWD/ports" node /data/user/0/com.androidharness.app/files/github-projects/DecaUI-a89fc521/ports/tools/vergelijk-markup.mjs
```

```
Klassenpariteit
  react    ok
  preact   ok
  ...
Alle 88 componenten hebben in alle 11 poorten dezelfde klassen.
```

`controleer-poorten.mjs` herschrijft `ports/review/matrix.json` (alleen de
tijdstempel); dat bestand is daarna met `git checkout -- ports/review/matrix.json`
teruggezet en maakt geen deel uit van deze reviewcommit.

## 2. Aanvullende controles (eigen meetopstelling)

De scripts staan tijdens de review in de git-genegeerde map `.harness/review/`
en zijn niet meegecommit; de methode staat hier zodat ze te herhalen zijn.

1. **Statische/idioomcontrole** — dezelfde controle als bij React, maar met de
   Preact-regels: `import { useEffect, useRef } from "preact/hooks"`, en
   camelCase-SVG-attributen (`strokeWidth`, …) zijn hier **fout**, omdat gewoon
   Preact ze niet naar `stroke-width` vertaalt (zie P-1). Verder: bestandsnaam,
   kopregel, `meta` gelijk aan de spec, functiesignatuur, `P.meta`, één
   `useEffect` met `[]` + ref-guard, één `initialiseer("<id>", root.current)`,
   root met `port-component`/`data-deca`/`{...rest}`, geen `class=`/`for=`/
   `style="…"`/kebab-attributen, lege elementen zelfsluitend, geen rauwe
   accolades, geen verboden nesting.
   **Uitkomst: 0 bevindingen in 88 bestanden; 44 met gedrag; barrel `index.js`
   met 88 imports, 88 exports en 88 sleutels in `alle`.**
2. **SSR-rendering tegen de spec** — `preact-render-to-string`, vergeleken met
   `demonstratie.html` via parse5 (tagboom, elementkinderen, attributen, tekst).
   **Uitkomst vóór de fix: 501 attribuutafwijkingen, waarvan 207 door
   camelCase-SVG-attributen (P-1). Na de fix: 0 renderfouten, 0
   waarschuwingen, 88/88 dezelfde tagboom en dezelfde tekst na
   witruimtenormalisatie (G-3); alleen de `data-*`-waarden verschillen (G-2).**
   Omdat Preact zijn SVG-attributen via
   `setAttribute` zet en de SSR-serialisatie de naam letterlijk overneemt, is
   deze meting hier strenger dan bij React (waar React zelf `strokeWidth` →
   `stroke-width` vertaalt).
3. **Client-rendering** — alle 88 componenten twee keer gemount met `render()`
   uit `preact`, met `initialiseer` omwikkeld door een teller.
   **Uitkomst: 88/88 precies één initialisatie per instantie (2 bij twee
   instanties), 0 dubbele initialisaties, 0 waarschuwingen, 0 dubbele id's bij de
   44 interactieve componenten; 8 niet-interactieve componenten geven dubbele
   id's (G-1).** `data-deca-gedrag` is `ja` voor 43 van de 44 interactieve
   componenten; `kleurkiezer` faalt in dit venster door het ontbreken van
   CSS-tokens — met `window.DUI.token = () => "#ffffff"` initialiseert hij wél
   (`ja`, contrast `8.3:1`). Dat is een grens van de meetopstelling.
4. **Negatieve controle** — dezelfde expres foute input (verkeerde attribuutnaam,
   onbekende prop, `<input value>`, `<p><div>`) toont aan dat de opstelling
   fouten ziet. Let op: `preact-render-to-string` waarschuwt zelf bijna nergens
   voor; daarom leunt de attribuutcontrole hier op de parse5-vergelijking van de
   uitvoer, niet op consolewaarschuwingen.

## 3. Uitkomst in cijfers

| Meting | Uitkomst |
| --- | --- |
| Bestanden aanwezig, naam en `meta` gelijk aan spec | 88/88 |
| Root (`port-component`, `data-deca`, rest-spread, ref) | 88/88 |
| Import `../../js/index.mjs` en `preact/hooks` | 88/88 |
| `useEffect` met `[]` + ref-guard, één `initialiseer` | 88/88 |
| Interactief (`heeftGedrag`) en initialiseert naar `ja` | 44/44 (kleurkiezer met tokenstub) |
| SSR gelijk aan canonieke markup, op G-2 na | 88/88 (vóór de fix: 40 componenten met P-1-afwijkingen) |
| SVG-attributen gelijk aan de canonieke namen | 207/207 (was 0/207) |
| Ongeldige nesting | 0 |
| Dubbele id's bij twee instanties | 8 componenten (G-1, gedeelde kern) |

## 4. Bevindingen

### P-1 — CamelCase-SVG-attributen doen niets in Preact (opgelost)

De gedeelde generator zet `stroke-width`/`stroke-linecap`/`stroke-linejoin` om
naar `strokeWidth`/`strokeLinecap`/`strokeLinejoin`. Dat is de juiste React-vorm,
maar **gewoon Preact vertaalt die namen niet**: in `preact/dist/preact.mjs`
(`setProperty`) wordt voor SVG alleen `xlinkHref` → `xlink:href` en `…sName` →
`…s` gemapt; elke andere prop gaat letterlijk door `setAttribute`. Het resultaat
is een SVG-attribuut `strokeWidth` (hoofdletter W), dat de SVG-renderer negeert —
SVG-attributen zijn hoofdlettergevoelig en heten `stroke-width`.

Gemeten vóór de fix in de client-DOM van Preact:

```
<svg aria-hidden="true" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.8" …>
```

Gevolg: alle pictogrammen in **40 componenten** tekenen met de SVG-standaard
(`stroke-width: 1` in plaats van `1.8`, `stroke-linecap: butt` in plaats van
`round`), en eventuele `stroke-dasharray`-lijntjes zouden massief worden. Dat is
zichtbaar, niet cosmetisch verwaarloosbaar.

Opgelost in de 40 Preact-bestanden door de attribuutnamen te hypheniseren:
`strokeWidth` → `stroke-width="1.8"`, `strokeLinecap` → `stroke-linecap="round"`,
`strokeLinejoin` → `stroke-linejoin="round"` (207 attributen). JSX staat
hyphenated attribuutnamen toe en Preact zet ze dan letterlijk goed. `viewBox`,
`preserveAspectRatio`, `xlinkHref` en alle gewone HTML-attributen zijn
ongemoeid gelaten — die zijn in Preact wél correct.

Voorbeeldregels: `ports/preact/componenten/Knop.jsx:44`,
`Afbeelding.jsx:40`, `Dialoog.jsx:40/45`, `Zoekveld.jsx:41`, `Melding.jsx:41`.
Na de fix is de client-DOM gelijk aan de canonieke markup:
`stroke-linejoin="round" stroke-linecap="round" stroke-width="1.8"`.

### React-specifieke waarheid: `value`/`checked` (geen defect in Preact)

De React-review (R-1) vond 31 uncontrolled-veldwaarschuwingen. Preact waarschuwt
niet voor `value`/`checked` zonder `onChange` en zet de waarde als property; de
velden zijn gevuld en bewerkbaar (gecontroleerd: `input.value` =
`"REL-2026-0184"`, `"1.234,56"`, `"#2b3bc4"`, `readOnly: false`). Daarom is hier
**niets** aan `value`/`checked` veranderd: `defaultValue` zou in Preact juist een
nutteloos `defaultvalue`-attribuut zetten en het veld leeg laten. De twee poorten
verschillen dus in bron (`defaultValue` vs `value`) maar niet in weergave.

### G-1 — Dubbele id's bij twee instanties voor 8 niet-interactieve componenten (niet opgelost; gedeelde kern)

`ports/js/gedrag.js:1759-1765`: `initialiseer()` `return`t bij een component
zonder gedragsfunctie **vóór** `namespaceer(root)` wordt aangeroepen. Dezelfde
acht componenten als in de React-review hebben daardoor vaste, on-geprefixte
id's: `adresveld`, `formulierwerkvlak`, `ibanveld`, `invoerraster`,
`invoerveld`, `keuzelijst`, `veldfout`, `veldgroep`. Twee exemplaren op één
pagina geven dubbele id's (`av-straat`, `fw-naam`, `ib-in`, `ir-1`…`ir-4`,
`iv-rel`, `iv-zoek`, `kl-gb`, `vf-mail`, `vf-fout`, `vg-1`, `vg-2`) en dubbele
`name`-attributen. Dit is geen Preact-defect: de kern is voor alle tien poorten
dezelfde. De README belooft op regel 37-38 iets anders. Niet plaatselijk
omzeild, omdat dat Preact van de andere acht poorten zou laten afwijken en bij
de volgende generatie verdwijnt.

### G-2 — Kale `data-*`-attributen worden `data-x="true"` in plaats van `data-x=""` (geaccepteerd)

`ports/tools/lib/converteer.mjs:128`: een HTML-attribuut zonder waarde wordt een
kaal JSX-attribuut; Preact rendert dat als `data-x="true"`, de canonieke DOM heeft
`data-x=""`. 87 attributen in 37 componenten. Geen functioneel verschil: de
gedragskern gebruikt aanwezigheidsselectors (`[data-open]`, `[data-dlg]`, …) en
de CSS kent geen `[data-x=""]`-regels. Geaccepteerd.

### G-3 — Witruimte tussen elementen verdwijnt (geaccepteerd)

`ports/tools/lib/converteer.mjs:195` (`trimStart` per regel) laat
witruimte-only tekstknopen tussen elementen weg. 219 witruimteverschillen in 51
componenten; de 84 gevallen waarin de witruimte tussen twee teksthoudende
elementen zat, zijn nagelopen: de ouder is `flex` (42), `grid` (20),
`inline-flex` (5), een blok-`<div>`/`<p>`/`<select>`, of `<pre>` met flex-rijen
(`.codeblok__rij`, `deca.css:2494`). Visueel irrelevant, geaccepteerd.

### D-1 — Gegenereerde README bevat fouten (gedocumenteerd, niet opgelost)

- `ports/preact/README.md:39` zegt "In React StrictMode start de initialisatie
  dank zij een ref-guard maar één keer" — in de Preact-README, en Preact kent
  die dubbele effect-aanroep niet. De guard is onschadelijk, de uitleg klopt niet.
- `ports/preact/README.md:37-38` belooft een prefix per instantie; dat geldt niet
  voor de acht componenten uit G-1.
- De installatieregel (`npm install preact`, regel 9) is hier wél correct; in de
  React-README staat `npm install react, react-dom`, wat geen geldige
  npm-syntaxis is.

Beide READMEs worden door `bouw-poorten.mjs` (`leesmij()`) gegenereerd en zijn om
die reden niet aangepast.

### Overige observaties (geen defect)

- Preact heeft geen StrictMode-dubbeleffect; de ref-guard is dus overbodig maar
  onschadelijk. De initialisatie is aantoonbaar eenmalig (88/88).
- De root zet `{...rest}` ná `className` en `data-deca`; een caller kan
  `data-deca` overschrijven. Patroon van de generator, geen bug in de 88
  bestanden.
- Alle 88 `meta`-objecten komen exact overeen met `ports/spec/index.json`; de
  barrel exporteert 88 unieke namen.
- `ports/preact/index.js` gebruikt `import … from "./componenten/X.jsx"` — met
  een bundler die JSX kent (esbuild/Vite) werkt dat; zonder JSX-loader in
  Node.js niet. Dat geldt voor de hele poort en is gedocumenteerd gedrag.

## 5. Wat ik heb gewijzigd

Alleen P-1, in 40 bestanden, 207 attributen: `strokeWidth` → `stroke-width`,
`strokeLinecap` → `stroke-linecap`, `strokeLinejoin` → `stroke-linejoin` op
`<svg>`-kinderen. Geen markup, klassen, id's, hooks of `initialiseer`-aanroepen
gewijzigd; linecount en regelnummers zijn gelijk gebleven.

## 6. Restrisico's en onverifieerd

- **`onverifieerd` — Preact 10.** Getest tegen Preact 11.3.0. Ik heb niet
  geverifieerd of Preact 10 zich identiek gedraagt; dezelfde
  `setProperty`-logica zonder SVG-camelCase-map maakt het aannemelijk, maar dat
  is niet gemeten.
- **`onverifieerd` — echte browser.** De DOM-metingen zijn gedaan in linkedom,
  niet in de WebView/Chrome van dit toestel. Preact heeft geen eigen demo-pagina
  in `ports/preact/` (alleen `ports/react/demo` bestaat); er is dus geen
  bestaande galerij om te draaien. Layout, CSS en focusringen zijn niet visueel
  gecontroleerd.
- **`onverifieerd` — gedrag van de 44 interactieve componenten na de start.**
  Alleen het aantal en het succes van `initialiseer` is gemeten, niet de
  klik-/toetsenbordstromen.
- **`onverifieerd` — kleurkiezer-contrastmeting in een echte browser** (zelfde
  als bij React; met tokenstub werkt de initialisatie).
- **Bekend, niet opgelost:** G-1, G-2, G-3, D-1.
- **Aanname:** presentatiepoort zonder prop-API voor varianten; zo
  gedocumenteerd en niet als defect beoordeeld.

## 7. Tabel: alle 88 componenten

Status `pass` = bestandsnaam, root, imports, meta, idioom, SSR-DOM en
initialisatie gecontroleerd en in orde; `issues` = het bestand zelf is in orde,
maar de gerenderde uitvoer heeft een bekend probleem (hier: G-1, gedeelde kern).

| id | naam | interactief | status | opmerking |
| --- | --- | --- | --- | --- |
| `aantal` | Aantal | – | pass | – |
| `actiedialoog` | Actiedialoog | ja | pass | stroke-* gefixt |
| `adresveld` | Adresveld | – | issues | dubbele id bij twee instanties (gedeelde kern G-1) |
| `afbeelding` | Afbeelding | – | pass | stroke-* gefixt |
| `aftelling` | Aftelling | ja | pass | stroke-* gefixt |
| `ai-knoppen` | AiKnop | ja | pass | stroke-* gefixt |
| `ai-statusitem` | AiStatusitem | – | pass | stroke-* gefixt |
| `bannerkaart` | BannerKaart | – | pass | – |
| `bedrag` | Bedrag | – | pass | – |
| `bedragveld` | Bedragveld | ja | pass | – |
| `bestandskiezer` | Bestandskiezer | ja | pass | stroke-* gefixt |
| `bewaarstatus` | Bewaarstatus | ja | pass | stroke-* gefixt |
| `briefdocument` | BriefDocument | – | pass | – |
| `bronfilter` | Bronfilter | ja | pass | – |
| `codeblok` | Codeblok | – | pass | – |
| `codeveld` | Codeveld | ja | pass | – |
| `datatabel` | DataTabel | – | pass | – |
| `datumbereik` | Datumbereik | – | pass | – |
| `datumveld` | Datumveld | ja | pass | – |
| `dialoog` | Dialoog | ja | pass | stroke-* gefixt |
| `documentviewer` | Documentviewer | ja | pass | stroke-* gefixt |
| `formuliervoet` | FormulierVoet | – | pass | – |
| `formulierwerkvlak` | Formulierwerkvlak / FormulierSectie | – | issues | dubbele id bij twee instanties (gedeelde kern G-1) |
| `gegevenslijst` | Gegevenslijst | – | pass | – |
| `getalveld` | Getalveld | ja | pass | stroke-* gefixt |
| `grafiek` | Grafiek | – | pass | – |
| `handelingregel` | Handelingregel | ja | pass | stroke-* gefixt |
| `herkomstlabel` | Herkomstlabel | – | pass | stroke-* gefixt |
| `herstelsleutel` | HerstelsleutelBlok | – | pass | stroke-* gefixt |
| `hulp` | HulpPaneel | – | pass | stroke-* gefixt |
| `hulpknop` | HulpKnop | ja | pass | – |
| `ibanveld` | IbanVeld / IbanWeergave | – | issues | dubbele id bij twee instanties (gedeelde kern G-1); stroke-* gefixt |
| `invoerraster` | Invoerraster | – | issues | dubbele id bij twee instanties (gedeelde kern G-1) |
| `invoerveld` | Invoerveld | – | issues | dubbele id bij twee instanties (gedeelde kern G-1); stroke-* gefixt |
| `kaart` | Kaart | – | pass | stroke-* gefixt |
| `kalender` | Kalender | ja | pass | – |
| `kbd` | Kbd | – | pass | – |
| `kerncijfer` | Kerncijfer / Kerncijfers | – | pass | – |
| `keuzekaarten` | Keuzekaarten | – | pass | – |
| `keuzelijst` | Keuzelijst | – | issues | dubbele id bij twee instanties (gedeelde kern G-1) |
| `kleurkiezer` | KleurKiezer | ja | pass | gedrag met tokenstub geverifieerd |
| `kleurveld` | Kleurveld | ja | pass | – |
| `knop` | Knop | ja | pass | stroke-* gefixt |
| `knoppengroep` | Knoppengroep / Knoppenrij | ja | pass | – |
| `laadindicator` | Laadindicator | – | pass | – |
| `lijstregel` | Lijstregel | – | pass | – |
| `maskerveld` | Maskerveld | ja | pass | – |
| `meer-uitleg` | MeerUitleg | ja | pass | stroke-* gefixt |
| `melding` | Melding | ja | pass | stroke-* gefixt |
| `paginakop` | Paginakop | – | pass | stroke-* gefixt |
| `paginering` | Paginering | ja | pass | stroke-* gefixt |
| `percentage` | Percentage | – | pass | – |
| `periodekiezer` | Periodekiezer | ja | pass | – |
| `qr-code` | QrCode | ja | pass | – |
| `rapportcontainer` | RapportContainer | – | pass | – |
| `reactiedraad` | Reactiedraad | ja | pass | stroke-* gefixt |
| `regeltabel` | Regeltabel / regelLabel | – | pass | – |
| `revisiehistorie` | Revisiehistorie | – | pass | stroke-* gefixt |
| `schakelaar` | Schakelaar | ja | pass | – |
| `sectiekop-met-acties` | Sectiekop | – | pass | stroke-* gefixt |
| `selectievakje` | Selectievakje | ja | pass | – |
| `sleepzones` | SleepZones | ja | pass | stroke-* gefixt |
| `sorteerbaar` | Sorteerbaar | ja | pass | – |
| `stapper` | Stapper | – | pass | stroke-* gefixt |
| `statusitem` | Statusitem | – | pass | – |
| `statuslabel` | Statuslabel | – | pass | – |
| `syncstatus` | Syncstatus | ja | pass | stroke-* gefixt |
| `tabel` | Tabel / TabelKop / TabelRij / TabelCel / TabelScroller / TabelSkelet | ja | pass | stroke-* gefixt |
| `tabelhulp` | SorteerKop / TabelWerkbalk / TabelGeenResultaat | ja | pass | stroke-* gefixt |
| `takenlijst` | Takenlijst / Taak | ja | pass | stroke-* gefixt |
| `terugdraaidialoog` | Terugdraaidialoog | ja | pass | stroke-* gefixt |
| `tijdlijn` | Tijdlijn | – | pass | – |
| `tijdveld` | Tijdveld | ja | pass | – |
| `tipprompt` | TipPromptKaart | ja | pass | stroke-* gefixt |
| `toestanden` | LegeToestand / Skelet / Laden / LaadSkelet | – | pass | stroke-* gefixt |
| `trendlijn` | Trendlijn | – | pass | – |
| `uitklapper` | Uitklapper | ja | pass | stroke-* gefixt |
| `veldfout` | VeldFout | – | issues | dubbele id bij twee instanties (gedeelde kern G-1); stroke-* gefixt |
| `veldgroep` | Veldgroep | – | issues | dubbele id bij twee instanties (gedeelde kern G-1) |
| `velduitleg` | VeldUitleg | ja | pass | – |
| `verbindingsstatus` | Verbindingsstatus | ja | pass | – |
| `vergelijkcode` | Vergelijkcode | – | pass | – |
| `vingerafdruk` | VingerafdrukBlok | – | pass | stroke-* gefixt |
| `voortgangsbalk` | Voortgangsbalk | ja | pass | stroke-* gefixt |
| `watermerk` | Watermerk | – | pass | – |
| `wizard` | Wizard | ja | pass | stroke-* gefixt |
| `zoekkeuze` | Zoekkeuze | ja | pass | – |
| `zoekveld` | Zoekveld | ja | pass | stroke-* gefixt |

Telling: **80 pass, 8 issues** (alle acht dezelfde gedeelde-kernoorzaak G-1).

## 8. Eindoordeel

**satisfied: ja**

De 88 Preact-poorten zijn met dezelfde methode als React gecontroleerd: naam,
root, `preact/hooks`-import, `meta`, JSX-idioom, SSR-gelijkheid met de canonieke
markup en eenmalige initialisatie; 88/88 hebben één `useEffect` met `[]`, en de
client-meting toont precies één `initialiseer` per instantie (44/44 interactief
zet `data-deca-gedrag="ja"`, `kleurkiezer` met tokenstub). Ik heb één echt en
visueel merkbaar defect gevonden en hersteld: 207 camelCase-SVG-attributen in 40
bestanden deden in Preact niets, waardoor pictogrammen te dun en met verkeerde
lijneinden tekenden; na de fix is de DOM gelijk aan de canonieke markup. Wat
open blijft is G-1 (dubbele id's bij twee instanties van acht niet-interactieve
componenten), een fout in de gedeelde kern `ports/js/gedrag.js` die alle tien
poorten raakt, buiten de bewerkbare map valt en daarom is vastgelegd in plaats
van plaatselijk omzeild; de multi-instantiebelofte in de README klopt daardoor
niet voor die acht. Voor de bestanden in `ports/preact` ben ik tevreden, voor
die belofte niet. Browseronderzoek, Preact 10 en de interactiestromen na de
start zijn `onverifieerd`.
