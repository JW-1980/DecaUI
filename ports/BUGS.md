# Fouten en bugs in de bestaande showcase

Deze lijst documenteert alleen. **Er is niets in `showcase/` gewijzigd.** De
bevindingen zijn gedaan tijdens het bouwen van de poorten en opnieuw gemeten in
de review van december 2026. Die hermeting gebruikte Node, `postcss` (voor de
CSS-regels) en `jsdom` (voor de DOM en computed styles); er was in die review
geen echte browser beschikbaar, dus layoutmaten en pixelwaarden zijn niet
opnieuw vast te stellen. Waar een oude WebView-meting niet reproduceerbaar
bleek, staat dat erbij.

De SHA-256 van elk bronbestand staat in [`spec/bron-hashes.json`](spec/bron-hashes.json):
225 hashes voor de 225 bestanden in `showcase/`. `node tools/controleer-bron.mjs`
controleert of de bron nog steeds gelijk is.

---

## BUG-001 — `alleen-lezer` is nergens gedefinieerd, tekst wordt zichtbaar

**Ernst:** hoog (toegankelijkheid)
**Locatie:** `showcase/assets/js/demos-b.js:279` (gebruik),
`showcase/assets/css/deca.css:1028` (alleen `.d-alleen-lezer`)

De takenlijst-demo gebruikt `<span class="alleen-lezer">Klaar</span>` naast elk
selectievakje. De stylesheet definieert alleen `.d-alleen-lezer`; er is geen
`.alleen-lezer`-regel. Het label "Klaar" staat daardoor gewoon in beeld.
Dezelfde fout staat in de gegenereerde pagina's: `takenlijst.html:812`, `:844`,
`:876` en `:1108`, en in `categorie/lijsten-tabellen-en-paginering.html:318`,
`:346` en `:374` (4 respectievelijk 3 exemplaren). De juiste klasse
`.d-alleen-lezer` bestaat wel, maar wordt in de hele showcase nergens gebruikt.

Gemeten met jsdom op `showcase/componenten/takenlijst.html` (alle vier de
externe stylesheets plus de inline `<style>` geladen; jsdom doet geen layout,
dus breedte en hoogte blijven `auto`):

```
.alleen-lezer   position: static; width: auto; height: auto; margin: 0px;
                padding: 0px; overflow: visible; clip: auto; display: block;
                visibility: visible
.d-alleen-lezer position: absolute; width: 1px; height: 1px; margin: -1px;
                overflow: hidden; clip: rect(0 0 0 0)
```

De eerdere WebView-meting (29,87 × 17,55 px) is hier niet te reproduceren; de
kern blijft: geen absolute positie, geen clip en geen verberging, dus de tekst
staat in de normale flow.

**Reproductie:** open de takenlijstpagina; naast elke taak staat "Klaar".
**Voorgestelde fix:** hernoem de klasse in de demo naar `d-alleen-lezer`, of
voeg een alias toe:

```css
.alleen-lezer {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}
```

De poorten definiëren de klasse wél in `ports/css/port.css`, zodat de
toegankelijkheid daar klopt.

---

## BUG-002 — Catalogus-CSS is niet gescoped; generieke regels lekken weg

**Ernst:** hoog (correctheid en onderhoudbaarheid)
**Locatie:** `showcase/catalogus/*.json`, veld `css` (een kopie van de
paginastijl); de bron staat in de inline `<style>` van
`showcase/componenten/*.html`, bijvoorbeeld `aantal.html:389`
(`.btn { … }`) en `invoerveld.html:257` (`.input { … }`)

De catalogus-CSS is **geen gescopete subset**. Van alle 87 bestanden is de
`css`-waarde byte-voor-byte gelijk aan de `<style>` van de bijbehorende
componentpagina (87/87 gemeten). Wat een pagina aan ongescopete regels heeft,
staat dus ook in het catalogusbestand. Dat verklaart ook de omvang (BUG-003).

Gemeten met postcss over de 87 bestanden:

| Meting | Waarde |
| --- | ---: |
| selector-delen in alle regels | 77.929 |
| topniveau met `.im-podium` (waarvan 32.703 selector-delen en 290 `:root`-delen) | 32.993 |
| topniveau zonder `.im-podium` | 27.686 regels / 30.966 selector-delen |
| waarvan met een algemene (niet-component)selector | 1.409 regels / 1.477 delen, 201 unieke, in 83 van 87 bestanden |
| `.btn` | 402 selector-delen |
| `.input` | 204 |
| `.group` | 80 |
| `.banner` | 71 |

Voorbeelden van de algemene lekken: `.btn`, `.btn:disabled`, `.banner .btn`,
`.input`, `.group .input`, `.pager-size .input`, `.label`, `.badge`. De overige
29.489 ongescopete selector-delen gebruiken componentgebonden prefixen
(`.im-x-*`, `.nw-*`) en botsen minder snel, maar staan ook buiten `.im-podium`
en gelden dus op elke pagina die het bestand inleest.

**Wat géén bug is:** de 1.628 regels die met `.im-podium /* … */` beginnen.
CSS behandelt commentaar als witruimte; `.im-podium /* Knop: spotlight */`
gevolgd door een newline en `.im-a-spot` is één descendant-selector
`.im-podium .im-a-spot`. In jsdom toegepast en gemeten: de regel matcht en de
stijl komt door. De oude bewering dat `.im-a-spot` ongescopet blijft, is
onjuist. (Wel fout zijn de 70 commentaarregels die door een at-rule worden
gevolgd; zie BUG-008.)

De oude tellingen (35.396 regels, 815 algemene selectors, `.btn` 462,
`.input` 102, `.group` 74, `.banner` 69) zijn met deze methode niet
reproduceerbaar; de tabel hierboven is de hermeting.

**Voorgestelde fix:** scope elke selector in elke regel, inclusief de
basisregels, en doe dat op regel-/selectorniveau (niet met tekstprefixen).
Splits selectorlijsten op topniveau (let op komma's in `:is()` en `:not()`),
prefix elk deel en voeg commentaar alleen vóór de regel toe. Laat een test elke
selector in `catalogus/*.json` controleren: elk deel moet met `.im-podium`
beginnen, behalve `:root`, `@keyframes` en at-rules. Bouw de catalogus-CSS
daarna opnieuw uit de pagina's in plaats van de paginastijl te kopiëren.

---

## BUG-003 — Cataloguspayload is sterk gedupliceerd (7,4 MB CSS voor 87 componenten)

**Ernst:** middel (performance)
**Locatie:** `showcase/catalogus/` (11.788.359 bytes), `showcase/componenten/`
(14.061.644 bytes), totale site 27.372.434 bytes

Elk catalogusbestand bevat de volledige `<style>` van zijn pagina (87/87
identiek, zie BUG-002), inclusief alle basisregels en alle `.im-x-*`-regels die
de pagina noemt. Gemeten over de 87 bestanden:

| Meting | Waarde |
| --- | ---: |
| CSS in alle bestanden samen | 7.361.443 bytes |
| Unieke CSS-regelblokken (gesplitst op `}`) | 2.152.033 bytes in 14.381 blokken |
| JS in alle bestanden samen (scripts, zonder JSON-omhulsel) | 2.851.772 bytes |
| Unieke JS-chunks | 241.109 bytes (52 van 527 chunks) |

Dat is 29% unieke CSS en 8,5% unieke JS: ruim 70% respectievelijk 90% wordt
per pagina opnieuw gedownload en geparsed. De gemiddelde componentpagina is
159.791 bytes (156 KiB); de dialoogpagina is 442.550 bytes (432 KiB). De oude
getallen (143 kB gemiddeld, 410 kB dialoog, 7.300.225 CSS, 2.173.170 unieke
CSS, 2.823.936 JS, 240.933 unieke JS) zijn niet reproduceerbaar; de tabel is de
hermeting. De oude tekst sprak ook van 86 bestanden; het zijn er 87.

**Voorgestelde fix:** één gedeelde CSS-bundel (gededupliceerd) plus
per-component overrides; hetzelfde voor de scripts. De poorten doen dat al:
`ports/css/deca.css` (één bestand) en `ports/js/gedrag.js` (één kern).

---

## BUG-004 — `lijstregel` heeft geen catalogusbestand (en geen immersive variant)

**Ernst:** laag (volledigheid)
**Locatie:** `showcase/componenten/lijstregel.html`; ontbrekend
`showcase/catalogus/lijstregel.json`

Van de 88 gestandaardiseerde componenten hebben er 87 een catalogusbestand.
Alleen `lijstregel` ontbreekt; `aantal.json` is een echt component (het staat in
`spec/index.json` en heeft een eigen pagina), dus dat is geen metadata.

**Correctie op de eerdere bewering:** de pagina mist géén sectie 02. Sectie 02
staat er wel (`lijstregel.html:179`) met de kop "Nog geen variant vastgelegd."
(regel 180) en de uitleg dat er voor dit component geen standaard of variant in
`keuze.json` staat. De familie-regel in de samenvatting toont "—" (regel 229),
zonder link. De catalogusbouwer slaat componenten zonder figuren over
(`showcase/tools/bouw-catalogus.mjs:179`,
`if (!figuren.length) { zonderSectie.push(c.id); continue; }`), dus dit
is een bewuste lege variant, geen kapotte pagina. De catalogus is met 87 van 88
wel onvolledig als hij "alle componenten" heet te dekken.

**Voorgestelde fix:** voeg een catalogusfiguur voor lijstregel toe als er een
immersieve variant komt, of markeer in de data expliciet "geen immersive
variant" (de pagina doet dat al).

---

## BUG-005 — `chip` is een dode klasse; alleen `d-chip` doet iets

**Ernst:** laag (consistentie)
**Locatie:** `showcase/assets/js/demos-c.js:162`
(`class="chip d-chip d-chip--merk"`), `showcase/assets/css/deca.css:679`
(`.d-chip`)

`.chip` bestaat niet in de stylesheets en ook niet in de inline `<style>` van
de pagina's; de zichtbare styling komt volledig van `.d-chip` en
`.d-chip--merk` (`deca.css:679` en `:694`). Dezelfde klasse staat drie keer in
`showcase/componenten/bannerkaart.html`. De extra klasse suggereert een publieke
API die er niet is en breekt zodra iemand alleen `chip` gebruikt. (De
poortschil definieert `.chip` wel, in `ports/css/port.css:20`, maar alleen voor
de badge "interactief" in de galerij; dat maakt de showcaseklasse niet
gedefinieerd.)

**Voorgestelde fix:** verwijder `chip` uit de demo, of definieer het als alias
van `.d-chip` en documenteer welke klasse de publieke is.

---

## BUG-006 — Demo-links met `href="#"` verliezen de plaats op de pagina

**Ernst:** laag (demonstratie)
**Locatie:** `showcase/assets/js/demos-a.js:73` (paginakop, "terug"-link) en
`showcase/assets/js/demos-c.js:48` (hulp, "Meer uitleg"); daarnaast
`showcase/assets/js/varianten.js:368` (dezelfde paginakop in de variantenspeler)

Twee demo's gebruiken `href="#"` (en de variantenspeler een derde keer). Een
klik springt naar de bovenkant van de pagina in plaats van een echte route te
openen; in een SPA gaat de scrollpositie verloren. De eerdere verwijzing naar
`demos-b.js` is fout: de paginakop staat in `demos-a.js`.

**Voorgestelde fix:** gebruik een echte URL, of een `<button>` als het een
actie is. In de poorten is de markup één-op-één overgenomen; dit is dus een
bronprobleem, geen poortprobleem.

---

## BUG-007 — `kbd` gebruikt een `span` in plaats van het `kbd`-element

**Ernst:** laag (semantiek)
**Locatie:** `showcase/assets/js/demos-a.js:49` (`D.kbd`), markup op regel 51;
CSS `.kbd` op `showcase/assets/css/componenten.css:171`

De demo rendert `<span class="kbd">⌘</span>` (regel 51). Voor
toetsenbordinvoer is `<kbd>` het semantische element; schermlezers en
zoekmachines herkennen dat. De klasse heet al `kbd`, dus de wijziging is klein.

**Voorgestelde fix:** gebruik `<kbd class="kbd">` in de demo (en behoud de
bestaande styling).

---

## BUG-008 — Scoping zet `.im-podium` vóór at-rules; 1.591 blokken zijn ongeldige CSS

**Ernst:** hoog (correctheid: responsive- en reduced-motion-regels verdwijnen)
**Locatie:** de inline `<style>` van `showcase/componenten/*.html` (86 van de 88
pagina's), bijvoorbeeld `knop.html:152` en `:156`; overgenomen in
`showcase/catalogus/*.json`.

De scoping-pas plakt `.im-podium` ook vóór at-rules:

```css
.im-podium @media (prefers-reduced-motion: reduce){ … }
.im-podium @container (max-width: 270px){ … }
```

Dat is geen geldige selector (een at-keyword kan niet in een selector staan).
Een browser laat de hele regel vallen. Gemeten in jsdom:

| Invoer | Regels in de stylesheet | Toegepast |
| --- | ---: | --- |
| `.podium @media (min-width:1px){ .x { color: … } }` | 0 | nee (zwart) |
| `@media (min-width:1px){ .podium .x { color: … } }` | 1 | ja |

Tellingen: 1.521 directe `.im-podium @…`-regels in 86 pagina's (768 `@media`,
751 `@container`, 1 `@layer`, 1 `@supports`), plus 70 gevallen waarin eerst een
commentaar tussen `.im-podium ` en de at-rule staat (zoals `knop.html:227-228`);
samen 1.591 blokken. De 1.558 commentaarprefixen die door een selector worden
gevolgd zijn geen bug (zie BUG-002).

**Voorgestelde fix:** prefix nooit de at-rule zelf. Schrijf
`@media (...) { .im-podium .x { … } }` of gebruik echte CSS-nesting
(`.im-podium { @media (...) { … } }`) en test dat elke `@media`/`@container`
buiten een selector blijft.

---

## Wat geen bug bleek

- **Alle 88 voorbeelden mounten; 44 hebben gedrag.** In de vanille-poort zijn
  88 root-elementen gemount, 44 met `data-deca-gedrag="ja"`, 44 met `"geen"`
  (geen init-functie) en 0 met `"fout"`; alle 88 root-elementen hebben inhoud.
  Gemeten in jsdom op `ports/vanille/index.html`.
- **Geen dubbele id's of kapotte verwijzingen in de canonieke demo's.** De 88
  spec-demo's bevatten samen 32 id-elementen; 0 dubbele id's binnen een demo,
  0 `for`/`aria-*`/`href="#…"`-verwijzingen naar een ontbrekend doel, en geen
  id dat in meer dan één component voorkomt. De vaste id's botsen dus pas als je
  dezelfde demo twee keer op één pagina zet; de poorten geven elke instantie een
  prefix.
- **Thema's**: `:root[data-theme="donker"]` (`deca.css:89`) en
  `:root[data-theme="contrast"]` (`deca.css:148`) hebben bijbehorende
  tokenblokken; de poort gebruikt dezelfde tokens, maar de galerij schakelt
  alleen het donkere thema (contrast is geen knop).

---

## Status na ronde 2

De cijfers in dit rapport zijn in ronde 2 met dezelfde methode opnieuw gemeten
en alle zijn gereproduceerd: 87 catalogusbestanden, 77.929 selector-delen, 32.993
topniveau-regels met `.im-podium` aan het begin tegenover 27.686 zonder
(30.966 selector-delen), 1.409 regels met een algemene selector (1.477 delen,
201 uniek, in 83 van de 87 bestanden), `.btn` 402, `.input` 204, `.group` 80,
`.banner` 71, 1.628 commentaarprefixen (1.558 gevolgd door een selector, 70 door
een at-rule), 1.521 `.im-podium @`-regels in 86 pagina's en de byte-totalen van
BUG-003 (11.788.359 / 14.061.644 / 27.372.434; 7.361.443 / 2.152.033 /
2.851.772 / 241.109). De jsdom-metingen zijn herhaald: de commentaarvorm is één
geldige descendant-selector (1 regel, de stijl komt door) en `.im-podium @media`
levert 0 regels op tegenover 1 voor de correcte vorm. BUG-001 tot en met
BUG-008 blijven daarmee bevestigd; alleen de formuleringen hieronder zijn
aangepast.

Drie formuleringen zijn in deze ronde aangescherpt:

1. BUG-001: de meting gebruikte alle vier de externe stylesheets én de inline
   `<style>` (vijf stylesheets in jsdom), niet vier in totaal.
2. BUG-004: de aangehaalde regel staat op `bouw-catalogus.mjs:179` en luidt
   `if (!figuren.length) { zonderSectie.push(c.id); continue; }`.
3. De reparatiestappen gingen ervan uit dat `ports/js/gedrag.js` handmatig was
   herzien. Na `6deebc5` zit die fix in `tools/gedrag-kern.js`, dus opnieuw
   genereren maakt haar niet meer ongedaan.

Twee restrisico's blijven:

- De catalogusdata is byte-voor-byte de paginastijl, maar de huidige bouwer
  (`showcase/tools/bouw-catalogus.mjs`) scopet de basisregels wél
  (regels 122-134 en 196) en schrijft `tokenCss + basisCss + scopedCss`
  (regel 234). De gecommitte bestanden bevatten echter nog ongescopete
  basisregels (`.btn`, `.input`, …), dus ze kunnen niet uit deze versie komen.
  De bouwer leest bovendien een snapshot uit `HARNESS_SCRATCH/catalogus.html`
  (regel 14) in plaats van de pagina's; opnieuw bouwen vereist dat snapshot en
  een nieuwe meting.
- De at-rule-fout van BUG-008 zit in de paginastijl die als bron dient. De
  scopingfunctie van de catalogusbouwer behandelt at-rules wél correct
  (regels 122-134), dus in die functie is niets te repareren; de bron erboven
  moet het goede voorbeeld geven.

---

## Repareren zonder de poorten te breken

De poorten zijn gegenereerd uit `ports/spec/`, niet uit de pagina's. Als de
showcase wordt gerepareerd:

1. Repareer `showcase/` (dit is de originele bron).
2. Werk `ports/spec/` bij met `node ports/tools/bouw-spec.mjs`; verander je
   styling, draai dan ook `node ports/tools/bouw-css.mjs`.
3. Genereer opnieuw: `node ports/tools/bouw-gedrag.mjs`,
   `node ports/tools/bouw-vanille.mjs`, `node ports/tools/bouw-poorten.mjs`,
   `node ports/tools/bouw-deepseek.mjs` en `node ports/tools/bouw-demos.mjs`.
4. De reviewfixes van december 2026 zitten in het sjabloon
   `ports/tools/gedrag-kern.js`; `bouw-gedrag.mjs` leest dat sjabloon, dus
   opnieuw genereren maakt de fix niet ongedaan. `bouw-demos.mjs` werkt daarna
   de React- en Lit-bundels bij. Zie `ports/review/kern.md`.
5. Draai `node ports/tools/controleer-syntax.mjs`,
   `node ports/tools/controleer-poorten.mjs` en
   `node ports/tools/vergelijk-markup.mjs`.
