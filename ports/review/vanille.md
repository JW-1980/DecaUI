# Review — vanille-referentiepoort (`ports/vanille`)

Datum: december 2026. Scope: `ports/vanille/**`, met de gedeelde kern uit
`ports/js` via `ports/js/gedrag.js`.

## Methode

- Statische tellingen op `ports/vanille/componenten/*.js`,
  `componenten.bundel.js`, `index.js` en `index.html`.
- De worktree geserveerd met `python3 -m http.server 8788` en via `curl`
  gecontroleerd (gallery, gedragskern, bundel, alle 88 spec-JSON's).
- `ports/vanille/index.html` in **jsdom 31.3.0** geladen met
  `runScripts:"dangerously"` en `resources:"usable"`; daarna gemount, geteld en
  bediend (klikken, zoeken, filteren, codevenster, herstart).
- Geen browser gebruikt. De browser-tool was voor deze run niet beschikbaar;
  visuele gelijkheid en layout zijn dus niet beoordeeld.

## Checks en uitkomsten

| Check | Uitkomst |
| --- | --- |
| Componentbestanden | 88 in `ports/vanille/componenten/` |
| Registraties in `componenten.bundel.js` | 88 (`global.DecaVanille[META.id]`) |
| Index (`index.js`) | 88 regels met een `id` |
| Kaarten / mountroots / herstartknoppen / codeknoppen | 88 / 88 / 88 / 88 |
| `data-zoek` op elke kaart | 88 |
| Categoriechips | 15 (`Alles` + 14 categorieën); elke kaartcategorie bestaat als chip |
| Gemount in jsdom | 88/88, alle roots gevuld |
| `data-deca-gedrag` | 44 `ja`, 44 `geen`, 0 `fout` |
| Id's | 34 totaal; 32 component-id's (allemaal geprefixt) + `port-zoek`, `port-grid` |
| Dubbele id's / kapotte `for`/`aria`-verwijzingen | 0 / 0 |
| Consolefouten bij het mounten | 0 |
| Twee exemplaren van dezelfde component | verschillende prefixen; 0 gedeelde id's; radio-groepen apart (zie kernreview) |
| Herstart (3×) | prefix en id's stabiel; gedrag blijft `ja` |
| Codevenster | opent, `aria-expanded="true"`, toont de spec-tekst; sluit weer naar `false`/`Markup` |
| Zoeken | "dialoog" → 4 van 88; "zzzz" → 0 en de leeg-melding zichtbaar |
| Categorie + zoekterm | 5 respectievelijk 2 van 88; leeg-melding alleen bij 0 |
| Themawissel | `data-theme` leeg → `donker` → leeg; knoptekst Licht/Donker; `aria-pressed`; `localStorage` bewaart `donker` |
| Zonder JavaScript | 0 gevulde roots, maar een zichtbare `<noscript>`-uitleg |
| Spec-URL's voor het codevenster | 88/88 HTTP 200 via de lokale server |

## Bevindingen en fixes

### 1. Geen no-JS-fallback (opgelost)

Zonder JavaScript bleven alle 88 kaarten leeg en stond er geen enkele uitleg in
de pagina (gemeten: 0 gevulde roots, geen tekst die "JavaScript" noemde). Dat
is een dode pagina voor crawlers, print en gebruikers met scripting uit.

**Fix:** een `<noscript>`-blok boven de galerij met uitleg dat de voorbeelden,
filters, codeknoppen en herstartknop JavaScript nodig hebben, plus
`.port-noscript` in `ports/css/port.css`. Opnieuw gemeten: 0 gevulde roots en
de uitleg staat in de tekst.

### 2. Gedragsfouten waren onzichtbaar (opgelost)

De galerij toonde een kaart ook als `data-deca-gedrag="fout"` stond; de fout
ging alleen naar de console. Dat maakt een stille kapotte demo mogelijk.

**Fix:** `ports/vanille/app.js` leest na het mounten `data-deca-gedrag` en
`data-deca-fout` en zet een `.port-fout`-regel boven in de kaart. Getest met een
opzettelijk gooiende `knop`-behavior: de melding "Het gedrag kon niet starten:
kapot" verschijnt, en na herstel verdwijnt ze weer.

### 3. Herstart omzeilde de foutafhandeling (opgelost)

De herstartknop riep `componenten[id].maak(doel)` direct aan, terwijl `mount()`
wél een `try/catch` en de "Component niet geladen"-terugval heeft. Een
uitzondering in `maak` was daardoor een ongeafhandelde fout in de click-handler.

**Fix:** de herstartknop gebruikt nu `mount(doel)`, zodat beide paden dezelfde
afhandeling en foutmarkering hebben. Getest: herstart van alle componenten
levert geen consolefouten op.

### 4. Componenten zonder gedrag kregen geen prefix (opgelost in de kern)

Zie `review/kern.md`, bevinding 1. In deze poort zichtbaar als 3 dubbele id's
bij twee `adresveld`-exemplaren en een gedeelde radiogroep bij twee
`keuzekaarten`-exemplaren. Na de kernfix: 0 dubbele id's en aparte
radio-groepen. De galerij zelf gebruikt nu 88 prefixen in plaats van 44.

## Resterende risico's

1. **Geen echte browser.** Mount, tellers, filters en klikgedrag zijn in jsdom
   gemeten; layout, zichtbaarheid, animaties en `dialog.showModal` niet. jsdom
   stubt `showModal`/`close` in de test.
2. **Codevenster met een gestubde `fetch`.** De listener is getest met een
   stub die de spec-JSON nabootst; alle 88 echte spec-URL's geven via de
   server HTTP 200, maar de fetch zelf is niet in een browser uitgevoerd.
3. **`CSS.escape`** bestaat niet in jsdom en is in de test gestubt; browsers
   hebben het wel. Zonder stub zou het codevenster in jsdom falen.
4. **De 44 componenten zonder gedrag** zijn presentatie-only; dat is inherent
   aan de showcase-demo's, geen poortfout.
5. **De noscript-tekst verwijst naar `ports/spec/componenten/`** als pad, niet
   als link; op een statische server is dat een map, geen pagina.
6. **Dezelfde kern in de React- en Lit-demobundels** is nog de oude versie; zie
   `review/kern.md`.

## Oordeel

De poort mount alle 88 componenten, initialiseert de 44 met gedrag zonder
fouten, namespacet nu elke instantie, en de vier bedieningen (herstart,
codevenster, zoeken/filteren, thema) plus de no-JS-terugval zijn aantoonbaar
gekoppeld.

**satisfied: ja** — binnen de jsdom-metingen en de statische controles. Visuele
gelijkheid blijft onverifieerd zonder browser.
