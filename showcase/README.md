# DecaUI — showcase

Een statische showcasesite voor DecaUI: 88 componenten met al hun standen **en** al hun
immersieve varianten, de 21 bewegingsfamilies, de twaalf budgetregels en de tokens. Geen
build, geen pakketten, geen netwerk.

Open `showcase/index.html` in een browser, of serveer de map:

```sh
cd showcase && python3 -m http.server 8811
# http://localhost:8811
```

## De pagina's

| Pagina | Wat er staat |
|---|---|
| `index.html` | Het verhaal: vier principes, vier proeven, het bewegingsbudget, drie thema's en de cijfers. De hero bevat een levend scherm. |
| `componenten.html` | De galerij: alle 88 componenten met een werkende demo, de standaardvariant en per kaart het aantal standen en varianten. Zoeken (`/`), filteren, diepe links. |
| `componenten/<id>.html` | **88 componentpagina's.** Achtereenvolgens: alle standen, **alle benoemde varianten met een afspeelknop**, de echte demonstratie en de props. Met kruimelpad en vorige/volgende. |
| `categorie/<slug>.html` | **14 categoriepagina's** uit de indeling van `docs/COMPONENTEN.md`, met per component de eerste standen. |
| `staten.html` | **De statenindex.** Elke stand (rust, aanwijzen, focus, gedrukt, uit, laden, open, aan, onbepaald, gekozen, gesleept, leeg, fout, vergroot, bezig) met een voorbeeld en alle componenten die hem hebben. |
| `varianten.html` | **De variantenindex.** Alle 736 benoemde varianten, gegroepeerd per familie, met rol, sterkte, standaard/accent en een link naar de kaart op de componentpagina. |
| `immersief.html` | De 21 families met elk een demonstratie, de twaalf budgetregels, een keuringsteller en regel 11 als schakelaar. |
| `fundament.html` | Tokens met **ter plekke gemeten** contrast (WCAG 2.x), de letterschaal, afstanden, vier diepteniveaus, bewegingstijden, twaalf thema's en de vijf interactiestanden. |
| `pasmodellen.html` | **De 3D-passtudio.** Zevenentwintig Nederlandse passen van veertien banken — 14 betaalpassen en 13 creditcards — als Three.js-model met dikte, licht en draaibare achterkant. Kies betaalpas of creditcard, kies een bank, vul naam, IBAN, pasnummer en/of vervaldatum in en bekijk alle zevenentwintig in de collectie. De 3D-weergave gebruikt Three.js (WebGL); zonder WebGL of via `file://` valt de studio terug op CSS-3D. |

### Pasmodellen (`pasmodellen.html`)

- **Three.js r149** staat lokaal in `assets/vendor/three.min.js` (MIT, zie `three-LICENSE.txt`), dus geen netwerk of CDN nodig. De grote pas is een `ExtrudeGeometry`-kaart met afgeronde hoeken, een gelaagde bevel-rand, per pas een eigen dikte en randmateriaal, aparte voor- en achtertextuur en een zachte schaduw; slepen, tikken, pijltjestoetsen en de knoppen draaien het model.
- **Materiaal en reliëf:** elke pas heeft een eigen PBR-profiel (`MATERIALEN` in `pasmodellen.js`): pvc met fijne korrel, hoogglans met blanke lak, mat gerecycled plastic, geborsteld metaal (bunq Metal, Revolut Ultra, N26 Metal), goud (Rabo GoldCard, Van Lanschot Kempen Creditcard Gold) of linnenweefsel (Van Lanschot Kempen Wereldpas). Een procedurele studio-omgeving (PMREM) geeft de blanke lak, metalen en bevels echte reflecties; een uit de kleurtextuur afgeleide normalmap maakt gedrukte tekst, logo's en patronen licht embossed, met een extra microreliëf en ruwheidskaart voor geborsteld metaal en linnen. De chip is een echt 3D-onderdeel: een dunne, afgeschuinde goud-, zilver- of donkere metalen chip met EMV-contactvlakken en reliëfrand, direct op het kaartvlak en op de exacte positie van elke pas. De platte CSS-chip wordt in de WebGL-textuur verborgen, zodat er maar één chip te zien is; in de CSS-terugval en de miniaturen blijft de CSS-chip staan. De ING-kaarten hebben hun echte inkeping in de geometrie; de bunq Metal-kaart heeft de zwarte antenne-inkeping.
- De texturen komen uit dezelfde HTML/CSS-pasvlakken als de miniaturen: de generator zet `cqw` om naar vaste px, zet logo's om naar data-URL's en rastert via een SVG-`foreignObject` naar canvas. Zo blijven studio, collectie en terugvalweergave één ontwerp. De foutieve `ing.png` uit de eerste versie is vervangen door het echte ING-woordmerk (`ing.svg`, Wikimedia Commons).
- **Alle passen zijn liggend.** De echte ING- en Knab-betaalpassen zijn staand; voor deze 3D-collectie zijn die twee ontwerpen naar een liggende compositie herschikt, net als de andere banken. De creditcards zijn allemaal van nature liggend.
- **Open gegevens:** de velden zijn leeg bij openen; op de pas staat dan een voorbeeld (`J. JANSEN`, `NL91 ABNA 0417 1643 00`, `5123 4500 6789 0123`, `09/29`) in gedempte stijl. Typen werkt direct door op de grote pas en alle zevenentwintig miniaturen. **Betaalpas:** Naam, IBAN, Pasnummer. **Creditcard:** Naam, Creditcardnummer, Vervaldatum. **Een CVC-veld bestaat bewust niet**, en ook de achterkant toont geen CVC.
- **Vooraf invullen** kan via de URL, bijvoorbeeld `?soort=credit&bank=rabo&netwerk=visa&naam=J.%20Jansen&pasnummer=5123450067890123&verval=0929`, of via `window.Pasmodellen` (`kiesSoort`, `kiesBank`, `zetOptie`, `zetData`, `draaiOm`, `rechtzetten`, `staat`). Persoonlijke gegevens worden niet opgeslagen of teruggestuurd.
- **Opties per pas:** betaalpas — netwerk (Mastercard/Visa) bij ING, Rabobank, RegioBank en SNS Bank, rekeningsoort (particulier/samen/zakelijk) bij Rabobank, kleur (crème/geel) bij ASN Bank. Creditcard — Kaartsoort (Credit Card/Gold Card) bij ABN AMRO en netwerk (Visa/Mastercard) bij Rabobank.
- **Creditcards (13):** ABN AMRO (zilver/goud, Mastercard, ICS), ING Creditcard More (zilver, Mastercard), Rabo GoldCard (goud, standaard Visa of Mastercard), bunq Metal (zwart roestvrij staal, Mastercard), Knab Creditcard (turquoise, Mastercard, ICS), Revolut Ultra (platinum, Mastercard), ASN Creditcard (koraal/maroen, Visa, ICS), RegioBank Creditcard (rood, Visa, ICS), SNS Visa Creditcard (paars-blauw, Visa, ICS), Van Lanschot Kempen Creditcard Gold (Mastercard), en drie duidelijk gelabelde modellen: NN Creditcard (concept in NN-huisstijl, NN geeft geen eigen creditcard uit), N26 Metal (officieel een Debit Mastercard, premium creditcardmodel) en Bitsafe Prepaid Mastercard (prepaid, geen kredietlimiet). **Triodos Bank geeft geen creditcards uit** en heeft daarom alleen een betaalpas.
- **Nieuwe banken (6):** RegioBank (Betaalpas + Creditcard), SNS Bank (Betaalpas + Visa Creditcard), Van Lanschot Kempen (Wereldpas Debit Mastercard + Creditcard Gold), Nationale-Nederlanden (Debit Mastercard + Creditcard-concept), N26 (Debit Mastercard Standard + Metal) en Bitsafe/Yoursafe (Visa Debit + Prepaid Mastercard-model). SNS Bank en RegioBank vallen sinds 1 juli 2025 onder ASN Bank; nieuwe passen worden als ASN Betaalpas uitgegeven. De RegioBank- en SNS-modellen bewaren het laatste eigen/overgangsontwerp met het huidige logo "ASN Bank voorheen SNS". Bitsafe is een handelsnaam van Yoursafe B.V.; de kaart wordt nu als Yoursafe Visa Debit uitgegeven.
- **Herkomst:** pasontwerpen en logo's zijn gebaseerd op de bankpagina's en persbeelden, met voor de creditcards ook de pasbeelden van Creditcard.nl en Creditcardvergelijking.nl (zie de bronnenlijst op de pagina en `assets/logos/README.md`). N26-kaartbeelden komen van n26.com, de Bitsafe/Yoursafe-kaart van yoursafe.com. Het is een ontwerpstudie, geen officiële bankuitgave.
- **Kleuren, patronen en randen:** de Rabo GoldCard is metallic goud met een fijn ruitpatroon; ING Betaalpas heeft een ronde inkeping in de rand, ING Creditcard More een vierkante (Mastercard Touch Card), Rabobank heeft een ronde inkeping op de betaalpas en een vierkante op de creditcard. De inkepingen zijn echte uitsneden in de Three.js-`ExtrudeGeometry` en worden in de CSS-terugval/miniaturen met een SVG-masker gemaakt. De bunq Metal Card heeft een zwarte antenne-inkeping naast de chip. De handtekening op de achterkant is de volledige naam van de kaarthouder in het meegeleverde signatuurfont Mr De Haviland (`assets/fonts/mr-de-haviland-latin.woff2`, SIL OFL, zie `MrDeHaviland-OFL.txt`), automatisch geschaald naar de breedte van het handtekeningvak en aangevuld met een deterministische paraaf (dezelfde naam geeft altijd dezelfde handtekening). Het SPECIMEN-watermerk en het netwerklabel rechtsboven op de achterkant zijn verwijderd. De 3D-canvas rendert op apparaten met een hoge pixeldichtheid nu op maximaal 3× in plaats van 2×, waardoor tekst en achtergrondpatronen scherper zijn.
- **Collectie:** alle zevenentwintig passen staan in een responsief raster (2 kolommen op mobiel, 4-5 op desktop), niet meer in een horizontale rail.
- **Eén opmaak op elke maat:** de Three.js-textuur wordt op maat getekend (2× de getoonde breedte × `devicePixelRatio`, begrensd op 2400 px) en na een groottewijziging met 180 ms vertraging opnieuw opgebouwd; mipmaps (`LinearMipmapLinearFilter`) en anisotropische filtering blijven aan. Er is geen aparte kleine stand meer (voorheen onder 320 px een andere letter, een lichtlaag `pm-leeslicht` en een rechte pas): de pas heeft op elke maat dezelfde opmaak en dezelfde ruststand. Scherpere tekst komt uit een LOD-bias van −0,5 op de kaartmaterialen (`onBeforeCompile` vervangt `texture2D( map, vUv )` in het `map_fragment`-blok, `TEKST_LOD_BIAS`). IBAN en gemaskeerd pasnummer staan in het meegeleverde Inter (`assets/fonts/inter-latin-wght-normal.woff2`, SIL OFL, zie `Inter-OFL.txt`) met cijfers van gelijke breedte, gewicht 560 en letterafstand 0.06em; JetBrains Mono is vervangen omdat zijn nul met punt op een kleine pas als een 8 las. De zilveren ABN AMRO-creditcard heeft donkerdere tekst en een dikker pasnummer, de IBAN van de Rabobank-pas is `#333d58` met een witte halo achter naam en IBAN. De ruststand (−7°) is ongewijzigd. Naam en IBAN staan daarnaast als echte tekst in `#pm-toegankelijk` (gekoppeld via `aria-describedby`) en in de `aria-label` van elke miniatuur. Het contrast is na het verwijderen van de lichtlaag niet opnieuw gemeten (`NOT EXECUTED`).
- **Periodieke controle:** `tools/pasmodellen/` bevat een Node-script dat elk kwartaal (instelbaar op 6 maanden) de bronpagina's en referentieafbeeldingen vergelijkt, nieuwe referentiebeelden opslaat en een rapport schrijft. De 16 controles dekken de eerste acht banken (15 passen); de zes nieuwste banken zijn nog niet in `bronnen.json` opgenomen. Zie `tools/pasmodellen/README.md` voor cron, webhook en de kwartaalafspraak.
- **Controleren:** `node showcase/tools/check-links.mjs`; de Three.js-weergave is getest in de Android WebView met WebGL2 (draaien, flippen, opties, pasnummer- en vervaldatumvelden, collectie). De tests van de hoofdsite blijven ongewijzigd.

## Toestanden

Elke componentpagina toont de standen die dat component écht heeft. Die lijst staat expliciet
in `assets/js/staten.js` (`STATEN_PER`) — niet afgeleid uit de markup, want een tekstveld kent
geen "gedrukt" en een kaart kent geen "laden".

- **Interactie** — rust, aanwijzen, focus, gedrukt, uit, laden.
- **Eigen** — open, gesloten, aan, onbepaald, gekozen, gesleept, leeg, fout, vergroot, bezig.
- **Varianten** — componenten zonder interactie (bedrag, statuslabel, grafiek, melding …)
  krijgen hun echte varianten: standaard, negatief, groot, leeg; staaf, lijn, taart, meter.

De interactiestanden worden **nagebootst**: dezelfde markup, met `data-staat` op de wikkel en
de regels in `assets/css/staten.css`. Eén element per figuur krijgt `data-doel="ja"`, zodat
niet een hele rij knoppen tegelijk oplicht. Dat staat als noot op elke pagina. De
**demonstratie** op die pagina is echt: hover, Tab, tikken en `disabled` werken daar wel.

## Varianten

`keuze.json` legt per component acht tot tien varianten vast, elk met een familie, een rol en
een sterkte. Alle 736 staan op de componentpagina's, met naam, familie (link), rol, sterkte,
standaard- of accentvlag en de notitie uit de bron (`let_op`).

**Alle 736 zijn de echte catalogusfiguren.** `tools/bouw-catalogus.mjs` haalt ze uit
`docs/componenten.html` (de gegenereerde catalogus van de bibliotheek): het indexeert elke
figuur op zijn naam, neemt de figuurmarkup, de css-regels die die markup raakt (basisregels
onder `.im-podium` gescoped, tokens omgekeerd zodat de figuur de tokens van deze site volgt)
en de scripts die de `data-im-*`-attributen in die figuren bedienen.

Die drie komen per component in `catalogus/<id>.json` en worden in de pagina ingebed. De knop
**Opnieuw** herstart de css-animaties van de figuur. Interactie (een lade die opent, een veld
dat reageert) is de echte implementatie: `aria-expanded` en de panelen komen van hun eigen
scripts.

Ook de dieptevarianten (`im-diepte`) en de componenten die in `nw-…`-secties staan
(documentviewer) zitten erbij; alleen `lijstregel` heeft geen eigen varianten in `keuze.json`.
De benadering met de 23 effecten bestaat nog als terugval, maar is op deze 736 niet meer nodig.

De catalogus bronnen opnieuw inlezen:

```sh
git show origin/<tak>:docs/componenten.html > "$HARNESS_SCRATCH/catalogus.html"
node showcase/tools/bouw-catalogus.mjs      # 85 componenten, 679 figuren → catalogus/*.json
node showcase/tools/genereer-paginas.mjs    # de pagina's opnieuw
```

Een pagina weegt daardoor meer: gemiddeld 143 kB html, de zwaarste (dialoog) 410 kB, omdat de
css en scripts van dat ene component erin zitten.

"Speel af" start de animatie één keer (geen lus, volgens budgetregel 4). Met de schakelaar
**Beweging uit** of `prefers-reduced-motion` gebeurt er niets en blijft de kaart leesbaar
(regel 11).

## Bestanden

```
showcase/
  index.html  componenten.html  staten.html  varianten.html  immersief.html  fundament.html
  componenten/<id>.html          88 gegenereerde componentpagina's
  categorie/<slug>.html          14 gegenereerde categoriepagina's
  assets/css/deca.css            tokens, reset, site-chrome
  assets/css/componenten.css     de componenten zelf + de galerij
  assets/css/staten.css          paginalayout + nagebootste standen
  assets/css/varianten.css       variantkaarten + de 23 bewegingen
  assets/js/ui.js                pictogrammen, getalnotatie, contrast, klembord
  assets/js/site.js              thema, beweging, tekstgrootte, menu, onthullen
  assets/js/categorieen.js       korte categorienamen en slugs (gedeeld)
  assets/js/data-componenten.js  GEGENEREERD uit de DecaUI-bronnen
  assets/js/demos-a|b|c.js       de 88 demo's
  assets/js/varianten.js         varianten voor componenten zonder interactie
  assets/js/staten.js            het toestandsmodel + de figuurrenderer
  assets/js/effecten.js          van variantnaam naar beweging
  assets/js/varianten-speler.js  de afspeelknop
  assets/js/families.js          de 21 families
  assets/js/galerij.js           de galerij opbouwen en filteren
  assets/js/immersief.js         families, regels, keuring
  assets/js/fundament.js         tokens uitlezen en contrast meten
  tools/genereer-data.mjs        bouwt data-componenten.js (incl. alle varianten)
  tools/genereer-paginas.mjs     bouwt de 88 + 14 pagina's, staten.html en varianten.html
  tools/check-demos.mjs          controle: elke component heeft een demo
  tools/check-links.mjs          controle: elke verwijzing en elk anker bestaat
  tools/check-ids.mjs            controle: geen dubbele id's op de 88 pagina's
  tools/inspect-staten.mjs       controle: aantal standen per pagina
  tools/inspect-effecten.mjs     controle: verdeling van de bewegingen
```

## Genereren en controleren

```sh
# de data uit de DecaUI-bronnen (tak ccr-bda2cf3b-8wxehk)
node showcase/tools/genereer-data.mjs . origin/ccr-bda2cf3b-8wxehk showcase/assets/js/data-componenten.js

# de pagina's
node showcase/tools/genereer-paginas.mjs

# controles
node showcase/tools/check-demos.mjs
node showcase/tools/check-links.mjs
node showcase/tools/check-ids.mjs
node showcase/tools/inspect-staten.mjs
node showcase/tools/inspect-effecten.mjs
```

De generator laadt dezelfde JavaScript als de browser (met een `window`-stub), dus de
statische pagina's en de galerij kunnen niet uit elkaar lopen. Na een wijziging aan een demo,
aan `staten.js` of aan `effecten.js` moet `genereer-paginas.mjs` opnieuw.

## Wat echt is en wat niet

**Echt:**

- Elke demo is DOM die in de browser wordt opgebouwd en zich gedraagt: de knop laadt, de tabel
  sorteert, het venster opent met `showModal()`, de wizard loopt door zijn stappen, sleepzones
  verplaatsen items, het contrast wordt berekend uit de werkelijke waarden.
- De variantnamen, families, rollen, sterktes en notities komen letterlijk uit `keuze.json`.
- Thema's, tekstgrootte en de bewegingsschakelaar werken op alle pagina's en worden bewaard.

**Niet:**

- De demo's zijn **herimplementaties in HTML, CSS en vanilla JS**, geen React-rendering van
  `packages/ui`. De monorepo bouwt hier niet (geen workspace, geen `node_modules`, geen
  Tailwind 4); de site is een zelfstandige kopie van de *vorm en het gedrag*.
- De **interactiestanden zijn nagebootst**, en de **variantbewegingen zijn een benadering**
  (23 effecten op 736 namen). Alleen de demonstratie op elke pagina is echt bedienbaar.
- De site implementeert **drie** thema's (licht, donker, hoog contrast). De bibliotheek levert
  er twaalf; de andere negen staan op `fundament.html#themas` met hun eigen kleuren.
- Inter is alleen voor de pasmodellen meegeleverd (`assets/fonts/inter-latin-wght-normal.woff2`); Inter elders en Manrope zijn niet meegeleverd; de site valt terug op het systeemlettertype.
- De 88 componenten zijn degenen met een eigen ingang in de index. De catalogus telt er 106.
- De verdeling 473/311/128 is overgenomen uit de beeldtaal (912 varianten); op deze site zijn
  378 functioneel, 262 ondersteunend en 96 decoratief van de 736 die bij deze 88 horen.

## Toegankelijkheid

- 44 px als ondergrens voor bediening, zichtbare focusring, geen informatie die alleen aan
  beweging hangt.
- `prefers-reduced-motion` wordt gerespecteerd; daarnaast is er de schakelaar van de
  bibliotheek zelf. De afspeelknop zegt dan "Beweging staat uit" in plaats van te doen alsof.
- Eén `h1` per pagina, koppen in volgorde, elk veld heeft een label of `aria-label`, elk venster
  een titel. De figuren op een componentpagina krijgen een eigen naamruimte voor hun `id`-s,
  `for`-s en `aria-*`-verwijzingen; `check-ids.mjs` bevestigt dat geen pagina dubbele id's heeft.
- Contrast wordt op de fundamentpagina berekend, niet beweerd.
