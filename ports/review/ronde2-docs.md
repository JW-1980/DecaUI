# Review ronde 2 — documentatie, tellingen en bugrapport

Datum: december 2026. Werkboom: `.worktrees/r2-docs`, branch `review2/r2-docs`,
basiscommit `6deebc5`. Scope van deze review: `ports/README.md`,
`ports/BUGS.md`, `ports/index.html` en dit bestand. Niets in `showcase/`,
`ports/tools/`, `ports/spec/`, `ports/js/`, `ports/css/`, de gegenereerde
componenten of de andere reviewbestanden is gewijzigd. De gedeelde browsertool
is niet gebruikt.

## 1. Werkwijze

- De vier verplichte/aanvullende controles gedraaid vanuit de werkboom, met de
  scripts uit de hoofdwerkmap (daar staan de compilerpakketten):

  ```sh
  MAIN=/data/user/0/com.androidharness.app/files/github-projects/DecaUI-a89fc521
  node "$MAIN/ports/tools/controleer-bron.mjs"
  PORTS_ROOT="$PWD/ports" node "$MAIN/ports/tools/controleer-syntax.mjs"
  PORTS_ROOT="$PWD/ports" node "$MAIN/ports/tools/controleer-poorten.mjs"
  PORTS_ROOT="$PWD/ports" node "$MAIN/ports/tools/vergelijk-markup.mjs"
  ```

- De tellingen opnieuw berekend uit `ports/spec/index.json`, de elf
  `ports/<lib>/componenten/`-mappen, `ports/review/matrix.json`,
  `ports/deepseek/objecten.json`, `ports/deepseek/varianten.js` en
  `ports/spec/bron-hashes.json`.
- De BUGS-cijfers opnieuw gemeten met dezelfde methode als ronde 1: `postcss`
  uit `ports/.tools/` voor de catalogus-CSS, de meetscripts uit
  `.worktrees/kern/.harness/review-tools/` (buiten deze commit) en jsdom 31.3.0
  voor de CSS-engine en de `.alleen-lezer`-meting. De showcase in de
  hoofdwerkmap is alleen gelezen.
- De vanille-poort opnieuw in jsdom gemount (lokale `python3 -m http.server` op
  poort 8791, jsdom 31.3.0 met `runScripts: "dangerously"` en
  `resources: "usable"`), om de mountcijfers op de huidige code te controleren.
- Alle links en backtick-paden in `ports/index.html`, `ports/README.md` en
  `ports/BUGS.md` machinaal gecontroleerd en met de hand nagelopen.

## 2. Commando-uitkomsten

| Commando | Uitkomst |
| --- | --- |
| `controleer-bron.mjs` (hoofdwerkmap) | 225/225 hashes gelijk, "De showcase is ongewijzigd.", exit 0 |
| `controleer-syntax.mjs` met `PORTS_ROOT="$PWD/ports"` | 10 × 88 = 880 bestanden, 0 fouten, exit 0 |
| `controleer-poorten.mjs` met `PORTS_ROOT="$PWD/ports"` | 88 × 12 = 1056 cellen, alle `pass`, exit 0 |
| `vergelijk-markup.mjs` met `PORTS_ROOT="$PWD/ports"` | 11 poorten × 88 componenten, 0 verschillen, exit 0 |
| vanille-galerij in jsdom | 88 roots, 44 `ja` / 44 `geen` / 0 `fout`, 0 lege roots, 88 kaarten, 34 id's, 0 dubbele id's, 0 jsdom-/consolefouten |

Twee dingen die de documentatie moest rechtzetten:

1. `PORTS_ROOT="$PWD"` (de repo-root) **werkt** sinds `6deebc5`: de controles
   vallen terug op `<PORTS_ROOT>/ports`. De README sprak zichzelf tegen: de ene
   alinea zei dat beide vormen werken, de andere dat `"$PWD"` de `spec/` niet
   vindt. De meting hierboven met `"$PWD/ports"` en de extra meting met `"$PWD"`
   geven allebei exit 0. De oude reviewbestanden (`review/kern.md`,
   `review/lit.md`, `review/vue.md`) beschrijven de situatie van vóór die fix.
2. De kopie van `controleer-syntax.mjs` **in de werkboom** faalt met
   `MODULE_NOT_FOUND`: `ports/.tools/` is gitignored en staat alleen in de
   hoofdwerkmap. De README zegt nu dat je de scripts uit de hoofdwerkmap moet
   gebruiken. `controleer-bron.mjs` werkt in een werkboom helemaal niet (geen
   `showcase/`); ook dat staat er nu.

`controleer-poorten.mjs` herschrijft `ports/review/matrix.json` (alleen de
tijdstempel) en `matrix.md` (byte-identiek); beide zijn daarna teruggezet en
horen niet bij deze commit.

## 3. Claim voor claim — `ports/README.md`

| # | Claim | Verificatie | Oordeel | Actie |
| ---: | --- | --- | --- | --- |
| 1 | 88 gestandaardiseerde componenten | `spec/index.json` = 88; elke poortmap = 88 bestanden | juist | — |
| 2 | tien frontendbibliotheken | 10 frameworkmappen + vanille | juist | — |
| 3 | 5 + 5 varianten per component, 880 totaal | `objecten.json`: 5 materialen × 88 = 440 namen; 5 neumorfismen in `varianten.js`; 88 × 10 = 880; DeepSeek-review: 880/880 gerenderd | juist | — |
| 4 | showcase ongewijzigd, 225 SHA-256 | manifest 225, script 225/225 | juist | — |
| 5 | hub-URL's en `python3 -m http.server` | `index.html`, `vanille/index.html`, `deepseek/index.html` bestaan; Python 3.14 aanwezig | juist | — |
| 6 | 968 poortbestanden (88 × 11) | 11 × 88 componentbestanden = 968 | juist | verduidelijkt tot "componentbestanden" |
| 7 | Vanille: jsdom 88/88, 44 gedrag, 0 fouten | jsdom 31.3.0 opnieuw gemount: 88/44/0, 0 fouten | juist | — |
| 8 | React: "in jsdom gemount (StrictMode)" | `review/react.md`: linkedom 0.18.15, 88/88 StrictMode | **fout toegeschreven** | gecorrigeerd naar linkedom |
| 9 | Preact: "syntax geparseerd" | `review/preact.md`: SSR + client-render in linkedom, 88/88 | **onderschat** | aangevuld |
| 10 | Lit: "in jsdom gemount" | `review/lit.md`: WebView-testpagina, 88 hosts/88 roots, 44 gedrag | **fout toegeschreven** | gecorrigeerd naar WebView |
| 11 | Alpine/jQuery: "in jsdom gemount: 88/88" | `review/alpine.md`/`review/jquery.md`: geen mount; parse5/esbuild + bytecontrole + runtime-stub | **overclaim** | gecorrigeerd: statisch, geen runtime-mount |
| 12 | DeepSeek: "in jsdom: 5 + 5 voor de geteste component" | `review/deepseek.md`: 176 labstaten × 5 kaarten = 880 in de browser | **fout + onderschat** | gecorrigeerd: browser, 880/880 |
| 13 | "De runtime-controle is gedaan in jsdom, niet in een echte browser" | Lit en DeepSeek gebruikten WebView/browser; React/Preact linkedom | **onjuist** | omgeving per doel beschreven |
| 14 | "Frameworks met een compiler (Vue, Angular, Svelte, Solid, Preact, Ember) … echte compiler" | Solid en Preact gebruiken esbuild-JSX, geen frameworkcompiler | **onjuist** | lijst gecorrigeerd |
| 15 | "React gebruikt een ref-guard; de andere frameworks in hun mount-hook" | Preact gebruikt dezelfde `useEffect` + ref-guard | **onjuist** | React én Preact |
| 16 | Zeven bouwstappen, elf doelen | 7 scripts in `ports/tools/`, 11 poorten | juist | — |
| 17 | "De generatoren hebben de showcase nodig" | alleen `bouw-spec.mjs` en `bouw-css.mjs` lezen `showcase/`; `bouw-gedrag.mjs` leest `spec/` + `tools/gedrag-kern.js` | **te ruim** | gecorrigeerd; `.tools` voor `bouw-demos.mjs` |
| 18 | Reviewfixes zitten in `tools/gedrag-kern.js`, `bouw-gedrag.mjs` maakt `js/gedrag.js`, bundels opnieuw | `bouw-gedrag.mjs:62` leest de sjabloon; `js/gedrag.js`, `react/demo/bundel.js` en `lit/demo/bundel.js` bevatten alle drie de nieuwe kernmarkeringen (5 × `decaFout`, 3 × `decaGenamespaced`) | juist | — |
| 19 | Verwijzing naar `review/ronde2-kern.md` | bestaat niet in deze branch | **dode verwijzing** | vervangen door `review/kern.md` + dit bestand |
| 20 | `PORTS_ROOT` "beide vormen" én "`$PWD` vindt `spec/` niet" | meting: beide vormen werken; alleen `$PWD` zonder `ports`-submap faalt | **tegenspraak** | één kloppende alinea + worktree-regels |
| 21 | "hulppakketten in `ports/.tools/`, niet in de repository" | `.gitignore` bevat `ports/.tools/`; in een werkboom ontbreekt de map | juist, maar onvolledig | installatiecommando toegevoegd |
| 22 | `controleer-syntax.mjs` gebruikt esbuild, Vue-SFC, Svelte, Angular, Glimmer, parse5 | bron van het script | juist | — |
| 23 | DeepSeek-namen (Zonverhoogd … Zonring; deurbel … lichtschakelaar) | `varianten.js:6-30`, `objecten.json` (`knop`) | juist | — |
| 24 | "varianten zijn nieuwe skins; markup en gedrag blijven die van de poort" | `lab.js:153,161` mount via `window.DecaVanille[id].maak(vak)` | juist | — |
| 25 | `matrix.md` 88 × 12; per doel een `review/<lib>.md` | 1056 cellen; 12 reviewbestanden | juist | sign-offstatus toegevoegd (Alpine/jQuery `nee`) |

## 4. Claim voor claim — `ports/index.html`

| # | Claim | Verificatie | Oordeel | Actie |
| ---: | --- | --- | --- | --- |
| 1 | titel/meta: 88 componenten, 11 implementaties, 880 varianten | tellingen kloppen | juist | — |
| 2 | cijfers 88 / 11 / 968 / 880 / 1056 | 88, 11, 968 componentbestanden, 880 varianten, 1056 cellen | juist | — |
| 3 | "tien van de meest gebruikte frontendbibliotheken" | populariteitsclaim, niet meetbaar | **mening** | "tien frontendbibliotheken" |
| 4 | "Dezelfde markup, dezelfde klassen, hetzelfde gedrag" | `vergelijk-markup.mjs`: 11 × 88 klassen gelijk; gedrag via dezelfde kern | juist | — |
| 5 | "React, Lit, Alpine en jQuery hebben daarnaast een demopagina" | alleen `react/demo/` en `lit/demo/` zijn demo's; Alpine/jQuery hebben een galerij (`index.html`, 88 kaarten) | **onjuist** | "React en Lit … demo; Alpine en jQuery een galerij" |
| 6 | "880 bestanden parsen met echte compilers" | 880 frameworkbestanden; Alpine met parse5, Lit/jQuery met esbuild | **te sterk** | "parsers en compilers" |
| 7 | "1056 reviewcellen … daarna door reviewagents beoordeeld" | matrix 1056 + 12 reviewbestanden | juist | — |
| 8 | `href`/`src` van de hub (19 stuks) | alle 19 bestaan | juist | — |
| 9 | kaartbeschrijvingen (React/Vue/Angular/Svelte/Solid/Preact/Lit/Alpine/jQuery/Ember) | steekproef in de gegenereerde bronnen: Svelte `<script module>` + `$props`, jQuery `$.fn.decaKnop`, Angular `@Input` + `ViewEncapsulation.None` | juist | — |
| 10 | footerlinks (`spec/bron-hashes.json`, `README.md`, `BUGS.md`, `review/matrix.md`, `spec/index.json`) | alle vijf bestaan | juist | — |

## 5. Linkcontrole

- `ports/index.html`: 19 unieke `href`/`src`-doelen (2 stylesheets, 12
  poortpagina's/README's, 5 footerlinks). **0 ontbrekend.**
- `ports/README.md`: geen Markdown-links (`[](...)`), wel 93 backtick-tokens
  met een punt of schuine streep. Alle echte paden daarin bestaan:
  `tools/*.mjs`, `tools/gedrag-kern.js`, `js/gedrag.js`,
  `spec/componenten/<id>.json` (patroon), `spec/bron-hashes.json`,
  `deepseek/objecten.json`, `deepseek/deepseek.css`, `css/port.css`,
  `review/README.md`, `review/kern.md`, `review/vanille.md`, `review/bugs.md`,
  `review/matrix.md`, `review/ronde2-docs.md` (dit bestand), `BUGS.md`. Het enige
  bewust niet-bestaande pad is `showcase/catalogus/lijstregel.json` (BUG-004);
  de verwijzing naar `review/ronde2-kern.md` is uit de README verdwenen.
- `ports/BUGS.md`: één Markdown-link, `spec/bron-hashes.json` — bestaat.
- Buiten scope maar wel gemeld: `ports/review/README.md` verwijst naar
  `bevindingen.md`; dat bestand bestaat niet in `ports/review/`.

## 6. BUG-audit (`ports/BUGS.md`)

De cijfers zijn met dezelfde methode als ronde 1 opnieuw gemeten; de
meetscripts staan in `.worktrees/kern/.harness/review-tools/` (buiten deze
commit).

| Bug | Claim | Hermeting | Oordeel |
| --- | --- | --- | --- |
| 001 | `.alleen-lezer` nergens gedefinieerd; 4 + 3 exemplaren; `.d-alleen-lezer` ongebruikt | grep: `demos-b.js:279`, `takenlijst.html:812/844/876/1108`, `categorie/…:318/346/374`; geen `.alleen-lezer`-regel; `.d-alleen-lezer` alleen op `deca.css:1028`; jsdom: `static/auto/visible/clip:auto` tegenover `absolute/1px/hidden/rect(0 0 0 0)` | **bevestigd** |
| 002 | catalogus-CSS is geen gescopete subset; 87/87 identiek; 77.929 selector-delen; 32.993/27.686/30.966; 1.409/1.477/201 in 83 bestanden; `.btn` 402, `.input` 204, `.group` 80, `.banner` 71 | alle waarden exact gereproduceerd (`selectors.cjs`, `generic.cjs`); `catalog-vs-page.cjs`: 87 identiek; commentaarvorm in jsdom: 1 regel, stijl komt door (dus de oude verklaring blijft onjuist) | **bevestigd, mechanisme gecorrigeerd** |
| 003 | 87 bestanden; 11.788.359 / 14.061.644 / 27.372.434; 7.361.443 / 2.152.033 in 14.381 blokken; 2.851.772 / 241.109 in 52 van 527 chunks; 159.791 gemiddeld; 442.550 dialoog | alle byte-totalen exact; 88 pagina's = 14.061.644 (gemiddeld 159.791,4); `dialoog.html` 442.550; 29% / 8,5% kloppen | **bevestigd** |
| 004 | alleen `lijstregel` mist een catalogusbestand; sectie 02 bestaat; familie-regel "—" | spec 88 vs catalogus 87, ontbrekend: alleen `lijstregel`; `lijstregel.html:179` (02) en `:180` (kop); `:229` familie "—"; `bouw-catalogus.mjs:179` slaat zonder figuren over | **bevestigd** (codecitaat/precisie aangescherpt) |
| 005 | `chip` is dood; drie keer in `bannerkaart.html`; `.d-chip` op 679/694; `.chip` nergens gedefinieerd; poortschil `port.css:20` | `demos-c.js:162`; 3 markup-exemplaren (regels 1233, 1237, 1442); geen `.chip`-regel in CSS of inline `<style>`; `port.css:20` | **bevestigd** |
| 006 | `href="#"` op `demos-a.js:73`, `demos-c.js:48`, `varianten.js:368` | alle drie de regels kloppen; de eerdere verwijzing naar `demos-b.js` is inderdaad fout | **bevestigd** |
| 007 | `kbd` als `span`; `D.kbd` op 49, markup op 51; `.kbd` op `componenten.css:171` | alle drie de regels kloppen | **bevestigd** |
| 008 | 1.521 directe `.im-podium @`-regels in 86 pagina's (768 media, 751 container, 1 layer, 1 supports) + 70 na commentaar = 1.591; 1.558 commentaarprefixen gevolgd door selector; jsdom: 0 vs 1 regel | direct op de 88 pagina's geteld: 86 pagina's, 1.521 (exact dezelfde verdeling), 1.628 commentaarprefixen waarvan 70 door een at-rule; jsdom-engine: `.podium @media` → 0 regels/zwart, correcte vorm → 1 regel/kleur | **bevestigd** |
| — | "Alle 88 voorbeelden mounten; 44 hebben gedrag"; 32 id's; 0 dubbele/gebroken verwijzingen; thema's op `deca.css:89/148` | jsdom opnieuw: 88 roots, 44/44/0; `spec-ids.cjs`: 32 id's, 0 dubbel, 0 gebroken, 0 cross-component; tokenblokken op 89/148; de galerij schakelt alleen `donker` | **bevestigd**, themazin verduidelijkt |

**Status na ronde 2** (toegevoegd aan `BUGS.md`): alle acht bugs blijven staan;
drie formuleringen zijn aangescherpt (aantal stylesheets bij BUG-001, exacte
regel/citaat bij BUG-004, verouderde reparatiestap over `bouw-gedrag.mjs`). Twee
restrisico's zijn gedocumenteerd: de catalogusdata kan niet uit de huidige
bouwer komen (die scopet de basisregels wél en leest een
`HARNESS_SCRATCH`-snapshot), en de at-rule-fout zit in de paginastijl, niet in
`scopeSelectors` van de catalogusbouwer.

## 7. Sign-offs en matrix

- `ports/review/matrix.json`: 88 rijen × 12 doelen = **1056 cellen**, alle
  `pass` (0 fail).
- Twaalf doelen, twaalf reviewbestanden: `vanille`, `react`, `preact`, `solid`,
  `vue`, `angular`, `svelte`, `lit`, `alpine`, `jquery`, `ember`, `deepseek`.
  Daarnaast `kern.md` (gedeelde kern) en `bugs.md` (bugrapport).
- **Ontbrekende sign-off:** `ports/review/alpine.md` en
  `ports/review/jquery.md` eindigen op `satisfied: nee`. Hun enige blokkade was
  de kernfout die in `6deebc5` is gerepareerd (`namespaceer()` vóór de
  behavior-lookup); de bestanden zelf zijn niet herschreven (buiten mijn
  scope). De ronde-2-review van die doelen moet de `ja` nog geven. Alle andere
  tien doelen staan op `satisfied: ja` (DeepSeek met de expliciete
  kwalificatie dat 880 varianten gemeten maar niet als screenshot bekeken
  zijn).
- Buiten scope: `ports/review/README.md` noemt `bevindingen.md`, dat niet
  bestaat.

## 8. Resterende risico's

1. **Alpine en jQuery zijn in ronde 1 niet runtime gemount.** Hun bewijs is
   statisch (parse5/esbuild, bytepariteit, runtime-stub voor de naamruimte) plus
   `curl` op de galerij. De matrix controleert alleen structuur (bestaan, id,
   kenmerkklasse, root, metadata), geen gedrag. De documentatie zegt dat nu.
2. **Geen screenshots of pixelvergelijkingen.** Van geen enkel doel is de
   visuele gelijkheid met de showcase vastgesteld; DeepSeek is in de browser
   gemeten (computed styles, geometrie) maar niet met bitmaps bekeken.
3. **De reviewmetingen dateren van vóór `6deebc5`.** Deze ronde heeft de
   automatische controles en de vanille-mount herhaald; de runtimecijfers van
   React, Preact, Lit en DeepSeek komen uit ronde 1. De ronde-2-reviews van de
   andere takken moeten die opnieuw bevestigen.
4. **De DeepSeek-cijfers (880/880)** komen uit de browserronde van ronde 1; de
   gedeelde browsertool is in deze review niet gebruikt.
5. **De catalogusbouwer is niet reproduceerbaar** zonder de
   `HARNESS_SCRATCH/catalogus.html`-snapshot; dat raakt de voorgestelde fix van
   BUG-002/003/008 (zie `BUGS.md`, "Status na ronde 2").
6. **Het installatiecommando in de README is niet gedraaid** (geen netwerk in
   deze omgeving); het is de standaard npm-vorm en de pakketlijst komt uit
   `ports/.tools/package.json`.
7. **De hub-badge "Live demo"** op Alpine en jQuery berust op het bestaan van
   de galerijpagina's, niet op een runtimecontrole in deze ronde.

## 9. Oordeel

De tellingen in README en hub (88, 11, 968, 880, 1056) zijn alle vijf juist en
reproduceerbaar. De statuskolom was op vijf van de twaalf doelen onjuist of te
sterk (React, Lit, Alpine, jQuery, DeepSeek) en één doel was onderschat
(Preact); de alinea "alles is in jsdom gemeten" was dat ook. Die zijn
gecorrigeerd. De `PORTS_ROOT`-instructie bevatte een tegenspraak en de
worktree-caveats ontbraken; beide zijn rechtgezet en met metingen onderbouwd.
Alle hublinks (19/19) en alle echte paden in README en BUGS bestaan. Het
bugrapport is op alle punten reproduceerbaar; de comment-injectie is inderdaad
een geldige descendant-selector en `lijstregel` is inderdaad het enige component
zonder catalogusbestand. De `lijstregel`-only conclusie, de ernst en de locaties
kloppen.

**satisfied: ja** — voor de documentatie en het bugrapport in deze werkboom.
Twee voorwaarden blijven open voor de eindreview: de ronde-2-sign-off van
Alpine en jQuery (nu `nee`, blokkade in `6deebc5` gerepareerd) en een echte
browser-/pixelcontrole, die in geen enkele ronde is gedaan.
