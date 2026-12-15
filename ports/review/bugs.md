# Review — bugrapport (`ports/BUGS.md`)

Datum: december 2026. Scope: de zeven oorspronkelijke bugs plus één nieuwe,
getoetst tegen de echte showcase in
`/data/user/0/com.androidharness.app/files/github-projects/DecaUI-a89fc521/showcase/`
(nooit gewijzigd; `controleer-bron.mjs`: 225/225 hashes gelijk).

## Methode

- Elke claim opgezocht in de bron (regelnummers, greps) en opnieuw geteld.
- CSS geteld met **postcss** (echte regels en selectorlijsten, niet met
  tekstregels): aantallen regels, selector-delen, ongescopete delen, algemene
  en componentgebonden prefixen.
- De scoping-constructies in een echte CSS-engine gelegd: jsdom met een
  `<style>` en `getComputedStyle`, plus het aantal geparseerde `cssRules`.
- Catalogus-CSS byte-voor-byte vergeleken met de `<style>` van elke
  componentpagina.
- `jsdom` voor de computed stijl van `.alleen-lezer` op de echte
  `takenlijst.html` (alle vier stylesheets geladen; jsdom doet geen layout).
- Geen browser gebruikt; pixelmaten zijn daarom niet opnieuw vast te stellen.

## Uitslag per bug

| Bug | Status | Bewijs |
| --- | --- | --- |
| BUG-001 `alleen-lezer` | **bevestigd**, meting aangepast | 4 exemplaren op `takenlijst.html` (regels 812, 844, 876, 1108); geen `.alleen-lezer`-regel; `.d-alleen-lezer` (`deca.css:1028`) wordt nergens gebruikt; jsdom: `position: static`, `overflow: visible`, `clip: auto` tegenover `absolute`/`hidden`/`rect(0 0 0 0)` voor de juiste klasse |
| BUG-002 scoping/lekken | **deels bevestigd, mechanisme gecorrigeerd** | lek is echt (27.686 topniveau-regels / 30.966 selector-delen ongescopet; 201 algemene selectors in 83/87 bestanden), maar de commentaarprefixen veroorzaken géén lek; alle 87 catalogus-CSS-blokken zijn identiek aan de paginastijl |
| BUG-003 duplicatie | **bevestigd, cijfers gecorrigeerd** | 87 bestanden (niet 86); 11.788.359 bytes catalogus, 14.061.644 bytes pagina's, 27.372.434 totaal; 7.361.443 CSS, 2.152.033 unieke CSS in 14.381 blokken; 2.851.772 JS, 241.109 unieke JS in 52 van 527 chunks |
| BUG-004 `lijstregel` | **deels gecorrigeerd** | 87/88 catalogusbestanden, alleen `lijstregel` ontbreekt; maar sectie 02 bestaat wél (`lijstregel.html:179-180`) met "Nog geen variant vastgelegd."; familie-regel toont "—" (`:229`) |
| BUG-005 `chip` | **bevestigd** | `demos-c.js:162`; `.chip` komt in geen enkele showcase-CSS of inline style voor; `.d-chip` op `deca.css:679`, `.d-chip--merk` op `:694` |
| BUG-006 `href="#"` | **bevestigd, locatie gecorrigeerd** | paginakop staat in `demos-a.js:73` (niet `demos-b.js`), hulp in `demos-c.js:48`; derde geval in `varianten.js:368` |
| BUG-007 `kbd` | **bevestigd, regels toegevoegd** | `D.kbd` op `demos-a.js:49`, `<span class="kbd">` op `:51`; `.kbd` op `componenten.css:171` |
| BUG-008 at-rule-scoping | **nieuw** | 1.521 directe `.im-podium @…`-regels in 86 pagina's (768 media, 751 container, 1 layer, 1 supports) + 70 na een commentaar; jsdom parseert zo'n blok als 0 regels; de correcte vorm als 1 regel |

## De belangrijkste correcties inhoudelijk

### BUG-002: het genoemde mechanisme is onjuist

De oude tekst beweerde dat `.im-podium /* Knop: spotlight */` gevolgd door
`.im-a-spot` een lege `.im-podium`-regel oplevert en `.im-a-spot` ongescopet
laat. Dat is niet zo: CSS behandelt commentaar als witruimte en de newline als
descendant-combinator, dus de selector is `.im-podium .im-a-spot`. In jsdom
matcht de regel en komt de kleur door. Van de 1.628 commentaarprefixen worden
1.558 door een selector gevolgd (onschadelijk) en 70 door een at-rule (fout,
zie BUG-008).

De tellingen uit de oude tekst (35.396 regels, 815 algemene selectors, `.btn`
462, `.input` 102, `.group` 74, `.banner` 69) zijn met een verdedigbare
postcss-methode niet reproduceerbaar. De hermeting staat in BUG-002: 30.966
ongescopete selector-delen op topniveau, 201 unieke algemene selectors, `.btn`
402, `.input` 204, `.group` 80, `.banner` 71.

De oorzaak is nu ook concreet: de catalogus-CSS is **geen gescopete subset**.
Alle 87 `css`-waarden zijn byte-voor-byte gelijk aan de `<style>` van de
bijbehorende pagina. De scoping moet dus in de paginastijl of bij het bouwen
van de catalogus gebeuren; de catalogusbouwer kopieert nu de hele stijl.

### BUG-003: de oude cijfers zijn niet reproduceerbaar

De oude tabel noemde 86 bestanden, 7.300.225 CSS, 2.173.170 unieke CSS,
2.823.936 JS en 240.933 unieke JS. Gemeten zijn dat 87 bestanden, 7.361.443 /
2.152.033 / 2.851.772 / 241.109. De orde van grootte klopt, de exacte waarden
niet; de tekst is vervangen door de hermeting en de methode (split op `}`,
`JSON.stringify` van de scripts) staat erbij. Ook de paginagrootte is
gecorrigeerd: gemiddeld 159.791 bytes (was 143 kB), dialoog 442.550 bytes (was
410 kB).

### BUG-004: de pagina is niet kapot

De oude tekst zei dat `lijstregel.html` sectie 02 en de familie-link mist. De
sectie staat er wel, met een expliciete "Nog geen variant vastgelegd."-kop; de
familie-regel toont "—". De catalogusbouwer slaat componenten zonder figuren
over. Het echte punt is daarom smaller: er is geen catalogusbestand voor
`lijstregel` (87/88), en dat is een bewuste lege variant. De ernst is van
"middel" naar "laag" gegaan en de claim is gecorrigeerd.

### BUG-008: nieuw en materieel

De scoping zet `.im-podium` ook vóór `@media`/`@container`/`@layer`/`@supports`.
Dat levert een ongeldige selector op; de browser laat het blok vallen.
1.521 directe gevallen in 86 pagina's plus 70 na een commentaar (bijvoorbeeld
`knop.html:227-228`). Daarmee verdwijnen responsive aanpassingen en
`prefers-reduced-motion`-regels. jsdom bevestigt het verschil (0 versus 1
geparste regel).

## Wat niet is vastgesteld

- **Geen browser.** De computed stijl van `.alleen-lezer` is in jsdom gemeten;
  de oude WebView-pixelmaat (29,87 × 17,55 px) is niet reproduceerbaar en is
  uit de tekst gehaald. De conclusie (zichtbaar in de flow) blijft overeind.
- **Geen visuele controle** van de catalogus op een pagina met meerdere
  figuren; de lekken zijn op CSS-niveau aangetoond, niet op pixelniveau.
- **De oude cijfers** zijn niet te herleiden tot een specifieke oude versie van
  de data; de showcase-hashes zijn gelijk aan de vastgelegde set, dus de
  hermeting geldt voor de huidige bron.

## Oordeel

Alle zeven oorspronkelijke claims zijn nagelopen; vijf zijn bevestigd (001,
003, 005, 006 en 007; bij 003 met gecorrigeerde cijfers), twee zijn inhoudelijk
gecorrigeerd (002 en 004) en alle nummers zijn opnieuw gemeten. BUG-008 is
toegevoegd. De lijst is nu bruikbaar als reparatie-opdracht voor de showcase.

**satisfied: ja** — voor de juistheid van `ports/BUGS.md`. De showcase zelf is
niet gerepareerd (dat mag niet in deze opdracht).
