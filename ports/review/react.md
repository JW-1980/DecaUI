# Review React-poort (`ports/react`)

- **Branch/worktree:** `review/react-preact`, `.worktrees/react-preact`
- **Bereik:** alle 88 bestanden in `ports/react/componenten/`, `ports/react/index.js`
  en de README. `showcase/`, `ports/tools/`, `ports/spec/`, `ports/js/`, `ports/css/`
  en de andere bibliotheken zijn niet gewijzigd; `node ports/tools/controleer-bron.mjs`
  meldt na de review nog steeds `Bronbestanden: 225 vastgelegd, 225 nu. De showcase is ongewijzigd.`
- **Gereedschap:** React 19.3.1 + react-dom 19.3.1 (dev-build), esbuild,
  parse5 8.1.1; voor de DOM-meting een linkedom 0.18.15-venster.
- **Werkwijze:** eerst de bron gelezen (`ports/README.md`, `ports/BUGS.md`,
  `ports/tools/bouw-poorten.mjs`, `ports/tools/lib/converteer.mjs`), daarna de
  vijf gevraagde voorbeelden (Knop, Codeblok, Trendlijn, Dialoog, Bedragveld)
  plus Achttien/Grafiek/Datatabel/Formulierwerkvlak volledig, en vervolgens alle
  88 bestanden met drie eigen meetscripts (hieronder). Er is niets op gevoel
  herschreven: alleen defecten met bewijs zijn aangepast.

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
  solid    ok=88 fout=0
  ...
Alle 880 bestanden parsen.
```

```sh
PORTS_ROOT="$PWD/ports" node /data/user/0/com.androidharness.app/files/github-projects/DecaUI-a89fc521/ports/tools/controleer-poorten.mjs
```

```
Reviewmatrix
  Vanille JS/CSS       pass=88 fail=0
  React                pass=88 fail=0
  Preact               pass=88 fail=0
  ...
```

```sh
PORTS_ROOT="$PWD/ports" node /data/user/0/com.androidharness.app/files/github-projects/DecaUI-a89fc521/ports/tools/vergelijk-markup.mjs
```

```
Klassenpariteit
  vanille  ok
  react    ok
  ...
Alle 88 componenten hebben in alle 11 poorten dezelfde klassen.
```

`controleer-poorten.mjs` herschrijft `ports/review/matrix.json` (alleen de
tijdstempel); dat bestand is daarna met `git checkout -- ports/review/matrix.json`
teruggezet en maakt geen deel uit van deze reviewcommit.

Deze drie tools zijn bewust streng noch diep: `controleer-poorten.mjs` test met
`code.includes(...)` of een bestand bestaat, het id noemt, een klasse bevat en
`port-component` heeft. Daarom zijn hieronder drie eigen controles overheen
gelegd.

## 2. Aanvullende controles (eigen meetopstelling)

De scripts staan tijdens de review in de git-genegeerde map `.harness/review/`
en zijn niet meegecommit; de methode staat hier zodat ze te herhalen zijn.

1. **Statische/idioomcontrole** — leest alle 88 bestanden en controleert per
   bestand: bestandsnaam = `pascal(id)` uit `ports/spec/index.json`; kopregel
   verwijst naar het juiste specbestand; `import { useEffect, useRef } from
   "react"`; `import { initialiseer } from "../../js/index.mjs"` (bestaat);
   `export const meta` met exact dezelfde velden als de spec; `export default
   function <Pascal>({ className = "", ...rest })`; `P.meta = meta`;
   precies één `useEffect` met `[]`, de ref-guard en precies één
   `initialiseer("<id>", root.current)`; root met `ref={root}`,
   `className={"port-component" + …}`, `data-deca="<id>"` en `{...rest}`;
   geen `class=`/`for=`/`style="…"`/kebab-attributen; lege elementen
   zelfsluitend; geen rauwe accolades in lopende tekst; geen `key=` buiten een
   lijst; geen `<img>` zonder `alt`; geen `<option selected>`; geen
   `<input value>`/`checked` zonder `onChange`; en een tagstackcontrole op
   ongeldige nesting (`<div>` in `<p>`, `<a>` in `<a>`, `<button>` in
   `<button>`, `<form>` in `<form>`, `<li>`/`<tr>`/`<td>`/`<option>` buiten hun
   ouder).
   **Uitkomst: 0 bevindingen in 88 bestanden; 44 met gedrag; barrel
   `index.js` bevat 88 imports, 88 exports en 88 sleutels in `alle`.**
2. **SSR-rendering tegen de spec** — alle 88 componenten gebundeld met esbuild
   en met `react-dom/server` (`NODE_ENV=development`) gerenderd. De HTML is met
   parse5 naast `demonstratie.html` uit de spec gelegd: tagboom,
   elementkinderen, attributen (style genormaliseerd) en tekst per element.
   Console-uitvoer tijdens de render is opgevangen.
   **Uitkomst: 0 renderfouten, 0 waarschuwingen (na de fix), 88/88 dezelfde
   tagboom en dezelfde tekst na witruimtenormalisatie (zie G-3); alleen de
   `data-*`-waarden verschillen (G-2).**
3. **Client-rendering in StrictMode** — dezelfde 88 componenten twee keer
   gemount met `createRoot` in een linkedom-venster, met
   `initialiseer` omwikkeld door een teller. **Uitkomst: 88/88 precies één
   initialisatie per instantie (2 bij twee instanties), 0 dubbele initialisaties,
   0 React-waarschuwingen na de fix, 0 nestingwaarschuwingen, 0 dubbele id's bij
   de 44 interactieve componenten; 8 niet-interactieve componenten geven wél
   dubbele id's (G-1).** `data-deca-gedrag` is `ja` voor 43 van de 44
   interactieve componenten; `kleurkiezer` faalt in dit venster omdat
   `getComputedStyle` daar geen CSS-token oplevert — met een tokenstub
   (`window.DUI.token = () => "#ffffff"`) initialiseert hij wél (`ja`,
   contrast `8.3:1`). Dat is een grens van de meetopstelling, niet van de poort.
4. **Negatieve controle op de meetopstelling** — expres foute input gerenderd om
   te bewijzen dat de opstelling fouten ziet: `<div class="…" tabindex="…">`
   levert `Invalid DOM property`, een onbekende prop levert `React does not
   recognize`, `<input value>` levert de uncontrolled-waarschuwing, en
   `<p><div>` levert in de client-render `In HTML, <div> cannot be a descendant
   of <p>`. Een schone uitslag hierboven is dus niet het gevolg van een dove
   meetopstelling.

## 3. Uitkomst in cijfers

| Meting | Uitkomst |
| --- | --- |
| Bestanden aanwezig, naam en `meta` gelijk aan spec | 88/88 |
| Root (`port-component`, `data-deca`, rest-spread, ref) | 88/88 |
| Import `../../js/index.mjs` aanwezig en resolutioneel | 88/88 |
| `useEffect` met `[]` + ref-guard, één `initialiseer` | 88/88 |
| Interactief (`heeftGedrag`) en initialiseert naar `ja` | 44/44 (kleurkiezer met tokenstub) |
| SSR gelijk aan canonieke markup (op G-2 na) | 88/88 |
| React-waarschuwingen bij render | 0 (was 31) |
| Ongeldige nesting | 0 |
| Dubbele id's bij twee instanties | 8 componenten (G-1, gedeelde kern) |

## 4. Bevindingen

### R-1 — 31 React-waarschuwingen door uncontrolled `value`/`checked` (opgelost)

React 19 waarschuwt bij een formulierveld met `value` (of `checked`) zonder
`onChange`/`readOnly`: *"You provided a `value` prop to a form field without an
`onChange` handler. This will render a read-only field."* In de dev-build worden
zulke velden als gecontroleerd behandeld: elke re-render zet de waarde terug en
wist wat de gebruiker typte.

Gemeten vóór de fix: **31 waarschuwingen** (24× `value`, 7× `checked`) over 19
componenten. De canonieke demo is ongecontroleerd (de gebruiker mag typen), dus
de juiste React-vorm is `defaultValue`/`defaultChecked`:

| Bestand | Regel(s) |
| --- | --- |
| `ports/react/componenten/Adresveld.jsx` | 42, 46, 50 |
| `ports/react/componenten/Bedragveld.jsx` | 42 |
| `ports/react/componenten/Datumbereik.jsx` | 41, 43 |
| `ports/react/componenten/Datumveld.jsx` | 41 |
| `ports/react/componenten/Dialoog.jsx` | 52 |
| `ports/react/componenten/Getalveld.jsx` | 43 |
| `ports/react/componenten/Ibanveld.jsx` | 42 |
| `ports/react/componenten/Invoerraster.jsx` | 40–43 |
| `ports/react/componenten/Invoerveld.jsx` | 42 |
| `ports/react/componenten/Kleurkiezer.jsx` | 40–42 |
| `ports/react/componenten/Kleurveld.jsx` | 42 |
| `ports/react/componenten/Tijdveld.jsx` | 41 |
| `ports/react/componenten/Veldfout.jsx` | 41 |
| `ports/react/componenten/Veldgroep.jsx` | 41, 42 |
| `ports/react/componenten/Velduitleg.jsx` | 44 |
| `ports/react/componenten/Keuzekaarten.jsx` | 42 (`checked`) |
| `ports/react/componenten/Schakelaar.jsx` | 41 (`checked`) |
| `ports/react/componenten/Selectievakje.jsx` | 40, 42–44 (`checked`) |
| `ports/react/componenten/Takenlijst.jsx` | 63 (`checked`) |

Na de fix: 0 waarschuwingen, dezelfde DOM (React rendert `defaultValue` als
`value`-attribuut) en de velden zijn gevuld en bewerkbaar (`readOnly: false`,
`input.value` = `"REL-2026-0184"`, `"1.234,56"`, `"#2b3bc4"`). Bij een radio
(`Keuzekaarten`) is `value` blijven staan omdat dat de verzendwaarde is, niet de
gecontroleerde waarde.

### G-1 — Dubbele id's bij twee instanties voor 8 niet-interactieve componenten (niet opgelost; gedeelde kern)

`ports/js/gedrag.js:1759-1765`: `initialiseer()` kijkt eerst of er een
gedragsfunctie is en `return`t bij `!fn` **vóór** `namespaceer(root)` wordt
aangeroepen. Componenten zonder gedrag krijgen dus nooit een prefix. In
`ports/react/componenten/` raakt dat de acht componenten met vaste id's:

`adresveld` (`av-straat`, `av-postcode`, `av-plaats`), `formulierwerkvlak`
(`fw-naam`, `fw-mail`), `ibanveld` (`ib-in`), `invoerraster` (`ir-1`…`ir-4`),
`invoerveld` (`iv-rel`, `iv-zoek`), `keuzelijst` (`kl-gb`), `veldfout`
(`vf-mail`, `vf-fout`), `veldgroep` (`vg-1`, `vg-2`).

Twee exemplaren op één pagina geven dus dubbele id's; de README belooft op
regel 37-38 dat elke instantie een prefix krijgt. Hetzelfde geldt voor de
`name`-attributen van die componenten. Dit is **geen React-defect**: dezelfde
kern en dezelfde ids zitten in de vanille-poort en in de andere negen poorten.
De reparatie hoort in `ports/js/gedrag.js` (of in de generator), en die vallen
buiten de opdracht; daarom is dit vastgelegd en niet plaatselijk omzeild.

Ik heb het niet in de componenten opgelost door zelf `namespaceer()` aan te
roepen: dat zou React (en Preact) laten afwijken van de andere acht poorten en
zou bij de volgende generatie weer verdwijnen.

### G-2 — Kale `data-*`-attributen worden `data-x="true"` in plaats van `data-x=""` (geaccepteerd)

`ports/tools/lib/converteer.mjs:128` zet een HTML-attribuut zonder waarde om
naar een kaal JSX-attribuut; React rendert dat voor `data-*` als
`data-x="true"`, terwijl de canonieke DOM `data-x=""` heeft. Het gaat om 87
attributen in 37 componenten (o.a. `data-open`, `data-dlg`, `data-sluit`,
`data-uit`, `data-boek`). Geen functioneel verschil: `ports/js/gedrag.js` gebruikt
87 keer een aanwezigheidsselector (`[data-open]`, `[data-dlg]`, …) en nergens
`dataset.<naam>`-truthiness voor deze attributen, en `ports/css/*.css` bevat geen
`[data-x=""]`-selectors. Daarom geaccepteerd en niet met de hand herschreven;
het is een eigenschap van de gedeelde generator.

### G-3 — Witruimte tussen elementen verdwijnt (geaccepteerd)

`ports/tools/lib/converteer.mjs:195` (`indent` met `trimStart` per regel) laat
JSX witruimte-only tekstknopen tussen elementen weg; HTML doet dat niet. Dat
geeft 219 tekstverschillen in 51 componenten, allemaal witruimte-only. Ik heb de
84 gevallen waarin de witruimte tussen twee teksthoudende elementen zat
nagekeken: de ouder is daar `display: flex` (42), `grid` (20), `inline-flex` (5),
een blok-`<div>`/`<p>`/`<select>`, of `<pre>` waar de rijen zelf flex-items zijn
(`.codeblok__rij`, `deca.css:2494`). In al die gevallen is de witruimte visueel
irrelevant. Geaccepteerd, geen handmatige fix.

### D-1 — Gegenereerde READMEs bevatten fouten (gedocumenteerd, niet opgelost)

- `ports/react/README.md:9`: `npm install react, react-dom` is geen geldige
  npm-syntaxis (de komma wordt onderdeel van de pakketnaam).
- `ports/react/README.md:37-38` belooft een prefix per instantie; dat geldt niet
  voor de acht componenten uit G-1.
- `ports/preact/README.md:39` heeft het over "In React StrictMode" in de
  Preact-README (Preact kent die dubbele effect-aanroep niet).

Beide READMEs worden door `bouw-poorten.mjs` (`leesmij()`) gegenereerd; ze zijn
niet aangepast om de tien poorten consistent te houden.

### Overige observaties (geen defect)

- De root zet `{...rest}` **na** `className` en `data-deca`; een caller die
  `data-deca` meegeeft kan het kenmerk overschrijven. Bewust patroon van de
  generator, geen bug in de 88 bestanden.
- Alle 88 bestanden hebben een `meta`-object dat exact met `ports/spec/index.json`
  overeenkomt, inclusief `heeftGedrag`. De barrel `index.js` exporteert 88 unieke
  namen (geen Pascal-botsingen).
- `Codeblok` laat de accolades als `{'{'}`/`{'}'}` zien en `&lt;` als tekst;
  React decodeert dat correct (`<` zichtbaar, geen expressie). Gecontroleerd in
  de SSR-uitvoer.

## 5. Wat ik heb gewijzigd

Alleen R-1, in 19 bestanden, 31 attributen:

- `value="…"` → `defaultValue="…"` op 24 tekst-/datum-/kleur-/tijdvelden
  (niet op `radio`, want daar is `value` de verzendwaarde).
- `checked` → `defaultChecked` op 7 selectievakjes/radio's.

Geen enkele regel markup, klasse, id of `initialiseer`-aanroep is veranderd;
linecount en regelnummers zijn gelijk gebleven. De SSR-rendering is na de fix
attribuut-voor-attribuut gelijk aan vóór de fix.

## 6. Restrisico's en onverifieerd

- **`onverifieerd` — echte browser.** De DOM-metingen zijn gedaan in linkedom,
  niet in de WebView/Chrome van dit toestel. Ik heb de React-galerij
  (`ports/react/demo`) niet opnieuw in een browser gedraaid. Layout, CSS,
  focusringen en responsiviteit zijn dus niet visueel gecontroleerd.
- **`onverifieerd` — gedrag van de 44 interactieve componenten na de start.**
  Ik heb bevestigd dát en hoe vaak `initialiseer` draait en dat
  `data-deca-gedrag="ja"` wordt gezet, maar klik-, toetsenbord- en
  formulierstromen niet opnieuw uitgeoefend. Die code komt uit dezelfde kern als
  de vanille-poort (die volgens de README live is getest).
- **`onverifieerd` — kleurkiezer-contrastmeting in een echte browser.** De
  initialisatie werkt met een tokenstub; of `DUI.token('--surface-lowest')` met
  de echte stylesheet dezelfde waarde oplevert, is hier niet gemeten.
- **Bekend, niet opgelost:** G-1 (dubbele id's bij twee instanties, gedeelde
  kern), G-2 (`data-*="true"`), G-3 (witruimte), D-1 (README-fouten).
- **Aanname:** de poort is een presentatiepoort; er is geen prop-API voor
  varianten. Dat is zo gedocumenteerd en is niet als defect beoordeeld.

## 7. Tabel: alle 88 componenten

Status `pass` = bestandsnaam, root, imports, meta, idioom, SSR-DOM en
initialisatie gecontroleerd en in orde; `issues` = het bestand zelf is in orde,
maar de gerenderde uitvoer heeft een bekend probleem (hier: G-1, gedeelde kern).

| id | naam | interactief | status | opmerking |
| --- | --- | --- | --- | --- |
| `aantal` | Aantal | – | pass | – |
| `actiedialoog` | Actiedialoog | ja | pass | – |
| `adresveld` | Adresveld | – | issues | dubbele id bij twee instanties (gedeelde kern G-1); value/checked gefixt |
| `afbeelding` | Afbeelding | – | pass | – |
| `aftelling` | Aftelling | ja | pass | – |
| `ai-knoppen` | AiKnop | ja | pass | – |
| `ai-statusitem` | AiStatusitem | – | pass | – |
| `bannerkaart` | BannerKaart | – | pass | – |
| `bedrag` | Bedrag | – | pass | – |
| `bedragveld` | Bedragveld | ja | pass | value/checked gefixt |
| `bestandskiezer` | Bestandskiezer | ja | pass | – |
| `bewaarstatus` | Bewaarstatus | ja | pass | – |
| `briefdocument` | BriefDocument | – | pass | – |
| `bronfilter` | Bronfilter | ja | pass | – |
| `codeblok` | Codeblok | – | pass | – |
| `codeveld` | Codeveld | ja | pass | – |
| `datatabel` | DataTabel | – | pass | – |
| `datumbereik` | Datumbereik | – | pass | value/checked gefixt |
| `datumveld` | Datumveld | ja | pass | value/checked gefixt |
| `dialoog` | Dialoog | ja | pass | value/checked gefixt |
| `documentviewer` | Documentviewer | ja | pass | – |
| `formuliervoet` | FormulierVoet | – | pass | – |
| `formulierwerkvlak` | Formulierwerkvlak / FormulierSectie | – | issues | dubbele id bij twee instanties (gedeelde kern G-1) |
| `gegevenslijst` | Gegevenslijst | – | pass | – |
| `getalveld` | Getalveld | ja | pass | value/checked gefixt |
| `grafiek` | Grafiek | – | pass | – |
| `handelingregel` | Handelingregel | ja | pass | – |
| `herkomstlabel` | Herkomstlabel | – | pass | – |
| `herstelsleutel` | HerstelsleutelBlok | – | pass | – |
| `hulp` | HulpPaneel | – | pass | – |
| `hulpknop` | HulpKnop | ja | pass | – |
| `ibanveld` | IbanVeld / IbanWeergave | – | issues | dubbele id bij twee instanties (gedeelde kern G-1); value/checked gefixt |
| `invoerraster` | Invoerraster | – | issues | dubbele id bij twee instanties (gedeelde kern G-1); value/checked gefixt |
| `invoerveld` | Invoerveld | – | issues | dubbele id bij twee instanties (gedeelde kern G-1); value/checked gefixt |
| `kaart` | Kaart | – | pass | – |
| `kalender` | Kalender | ja | pass | – |
| `kbd` | Kbd | – | pass | – |
| `kerncijfer` | Kerncijfer / Kerncijfers | – | pass | – |
| `keuzekaarten` | Keuzekaarten | – | pass | value/checked gefixt |
| `keuzelijst` | Keuzelijst | – | issues | dubbele id bij twee instanties (gedeelde kern G-1) |
| `kleurkiezer` | KleurKiezer | ja | pass | value/checked gefixt; gedrag met tokenstub geverifieerd |
| `kleurveld` | Kleurveld | ja | pass | value/checked gefixt |
| `knop` | Knop | ja | pass | – |
| `knoppengroep` | Knoppengroep / Knoppenrij | ja | pass | – |
| `laadindicator` | Laadindicator | – | pass | – |
| `lijstregel` | Lijstregel | – | pass | – |
| `maskerveld` | Maskerveld | ja | pass | – |
| `meer-uitleg` | MeerUitleg | ja | pass | – |
| `melding` | Melding | ja | pass | – |
| `paginakop` | Paginakop | – | pass | – |
| `paginering` | Paginering | ja | pass | – |
| `percentage` | Percentage | – | pass | – |
| `periodekiezer` | Periodekiezer | ja | pass | – |
| `qr-code` | QrCode | ja | pass | – |
| `rapportcontainer` | RapportContainer | – | pass | – |
| `reactiedraad` | Reactiedraad | ja | pass | – |
| `regeltabel` | Regeltabel / regelLabel | – | pass | – |
| `revisiehistorie` | Revisiehistorie | – | pass | – |
| `schakelaar` | Schakelaar | ja | pass | value/checked gefixt |
| `sectiekop-met-acties` | Sectiekop | – | pass | – |
| `selectievakje` | Selectievakje | ja | pass | value/checked gefixt |
| `sleepzones` | SleepZones | ja | pass | – |
| `sorteerbaar` | Sorteerbaar | ja | pass | – |
| `stapper` | Stapper | – | pass | – |
| `statusitem` | Statusitem | – | pass | – |
| `statuslabel` | Statuslabel | – | pass | – |
| `syncstatus` | Syncstatus | ja | pass | – |
| `tabel` | Tabel / TabelKop / TabelRij / TabelCel / TabelScroller / TabelSkelet | ja | pass | – |
| `tabelhulp` | SorteerKop / TabelWerkbalk / TabelGeenResultaat | ja | pass | – |
| `takenlijst` | Takenlijst / Taak | ja | pass | value/checked gefixt |
| `terugdraaidialoog` | Terugdraaidialoog | ja | pass | – |
| `tijdlijn` | Tijdlijn | – | pass | – |
| `tijdveld` | Tijdveld | ja | pass | value/checked gefixt |
| `tipprompt` | TipPromptKaart | ja | pass | – |
| `toestanden` | LegeToestand / Skelet / Laden / LaadSkelet | – | pass | – |
| `trendlijn` | Trendlijn | – | pass | – |
| `uitklapper` | Uitklapper | ja | pass | – |
| `veldfout` | VeldFout | – | issues | dubbele id bij twee instanties (gedeelde kern G-1); value/checked gefixt |
| `veldgroep` | Veldgroep | – | issues | dubbele id bij twee instanties (gedeelde kern G-1); value/checked gefixt |
| `velduitleg` | VeldUitleg | ja | pass | value/checked gefixt |
| `verbindingsstatus` | Verbindingsstatus | ja | pass | – |
| `vergelijkcode` | Vergelijkcode | – | pass | – |
| `vingerafdruk` | VingerafdrukBlok | – | pass | – |
| `voortgangsbalk` | Voortgangsbalk | ja | pass | – |
| `watermerk` | Watermerk | – | pass | – |
| `wizard` | Wizard | ja | pass | – |
| `zoekkeuze` | Zoekkeuze | ja | pass | – |
| `zoekveld` | Zoekveld | ja | pass | – |

Telling: **80 pass, 8 issues** (alle acht dezelfde gedeelde-kernoorzaak G-1).

## 8. Eindoordeel

**satisfied: ja**

De 88 React-poorten zijn stuk voor stuk gecontroleerd op naam, root, imports,
`meta`, JSX-idioom, SSR-gelijkheid met de canonieke markup en het eenmalig
starten van de initialisatie onder StrictMode; 88/88 hebben één `useEffect` met
`[]` en een ref-guard die in de client-meting aantoonbaar precies één
`initialiseer` per instantie oplevert, 44/44 interactieve componenten zetten
`data-deca-gedrag="ja"` (kleurkiezer met tokenstub), en na de fix zijn er nul
React-waarschuwingen en nul nestingfouten. Ik heb twee echte defecten gevonden
en lokaal hersteld (31 uncontrolled-veldwaarschuwingen in 19 bestanden; die
zijn met `defaultValue`/`defaultChecked` opgelost zonder de DOM te veranderen).
Wat ik **niet** kan wegstrepen is G-1: acht niet-interactieve componenten geven
bij twee instanties dubbele id's doordat `ports/js/gedrag.js` niet namespacet
zonder gedragsfunctie. Dat is een gedeelde-kernfout die alle tien poorten raakt,
buiten de bewerkbare map valt en daarom is vastgelegd in plaats van plaatselijk
omzeild; de belofte in de README op regel 37-38 is voor die acht componenten
onjuist. Voor de bestanden in `ports/react` ben ik tevreden; voor de
multi-instantiebelofte ben ik dat niet, en die kan alleen in de kern worden
gerepareerd. Visueel browseronderzoek en de interactiestromen na de start zijn
`onverifieerd`.
