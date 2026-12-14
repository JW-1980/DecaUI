# Fouten en bugs in de bestaande showcase

Deze lijst documenteert alleen. **Er is niets in `showcase/` gewijzigd.** De
bevindingen zijn gedaan tijdens het bouwen van de poorten (inspectie van CSS,
DOM-metingen in de WebView, en het mounten van alle 88 demo's in
`ports/vanille/`). Ze zijn bedoeld voor een volgende AI-agent die de originele
showcase mag repareren.

De SHA-256 van elk bronbestand staat in [`spec/bron-hashes.json`](spec/bron-hashes.json);
`node tools/controleer-bron.mjs` controleert of de bron nog steeds gelijk is.

---

## BUG-001 — `alleen-lezer` is nergens gedefinieerd, tekst wordt zichtbaar

**Ernst:** hoog (toegankelijkheid)
**Locatie:** `showcase/assets/js/demos-b.js:279` (gebruik),
`showcase/assets/css/deca.css:1028` (alleen `.d-alleen-lezer`)

De takenlijst-demo gebruikt `<span class="alleen-lezer">Klaar</span>` naast elk
selectievakje. De stylesheet definieert alleen `.d-alleen-lezer`; er is geen
`.alleen-lezer`-regel. Het label "Klaar" staat daardoor gewoon in beeld.

Gemeten in de WebView op `showcase/componenten/takenlijst.html`:

```
position: static; width: 29.87px; height: 17.55px; clip: auto; overflow: visible
```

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

## BUG-002 — Catalogus-CSS is niet echt gescoped; regels lekken weg

**Ernst:** hoog (correctheid en onderhoudbaarheid)
**Locatie:** `showcase/catalogus/*.json`, veld `css`
**Voorbeeld:** `showcase/catalogus/knop.json`

De scoping-pas zet `.im-podium` vóór een selectorset, maar voegt in veel
gevallen een commentaarregel tussen de prefix en de selector in:

```css
.im-podium /* Knop: spotlight */
.im-a-spot{ position: relative; overflow: hidden; ... }
```

Daardoor is `.im-podium` een lege regel en blijft `.im-a-spot` **ongescoopt**.
In de 86 catalogusbestanden samen:

- 35.396 regels beginnen met een selector die niet met `.im-podium` begint;
- 1.614 regels beginnen met `.im-podium /* ... */`;
- 815 verschillende algemene selectors lekken, waaronder `.btn` (462 regels),
  `.input` (102), `.group` (74) en `.banner` (69).

De figuren werken op een pagina met één component meestal nog, maar de cascade
is onbetrouwbaar: een `.btn`-regel uit het ene componentbestand kan een figuur
van een ander component overschrijven. Op een pagina met meerdere
catalogusfiguren (zoals de poortgalerij) is dat direct zichtbaar.

**Voorgestelde fix:** scope op regel-niveau, niet met tekstprefixen:

1. Splits de CSS in regels (selector + declaraties), niet in losse regels tekst.
2. Prefix **elke** selector in de selectorlijst met `.im-podium`.
3. Voeg commentaar alleen vóór de regel toe, nooit tussen prefix en selector.
4. Laat een test elke selector in `catalogus/*.json` controleren: elke selector
   moet met `.im-podium` beginnen (behalve `:root`/`@`-regels).

---

## BUG-003 — Cataloguspayload is sterk gedupliceerd (12 MB voor 87 componenten)

**Ernst:** middel (performance)
**Locatie:** `showcase/catalogus/` (12 MB), `showcase/componenten/` (14 MB),
totale site 27 MB

Elk catalogusbestand bevat de volledige CSS en JS van alle figuren van dat
component, inclusief alle basisregels. Gemeten over de 86 bestanden:

| Meting | Waarde |
| --- | --- |
| CSS in alle bestanden samen | 7.300.225 bytes |
| Unieke CSS-regelblokken | 2.173.170 bytes (14.336 blokken) |
| JS in alle bestanden samen | 2.823.936 bytes |
| Unieke JS-chunks | 240.933 bytes (52 chunks) |

De gemiddelde componentpagina is ~143 kB; de dialoogpagina is ~410 kB. De
catalogus-CSS wordt per pagina opnieuw gedownload en geparsed.

**Voorgestelde fix:** één gedeelde CSS-bundel (gededupliceerd) plus
per-component overrides; hetzelfde voor de scripts. De poorten doen dat al:
`ports/css/deca.css` (één bestand) en `ports/js/gedrag.js` (één kern).

---

## BUG-004 — `lijstregel` heeft geen catalogus-/immersive-variant

**Ernst:** middel (volledigheid)
**Locatie:** `showcase/componenten/lijstregel.html`; ontbrekend
`showcase/catalogus/lijstregel.json`

Van de 88 gestandaardiseerde componenten hebben er 87 een catalogusbestand.
`lijstregel` ontbreekt. De pagina mist daardoor sectie 02 (immersieve
varianten) en de "familie"-link; de teller en de bewering "alle varianten"
kloppen niet voor dit component.

**Voorgestelde fix:** voeg een `im-blok` voor lijstregel toe aan de bron en
genereer `catalogus/lijstregel.json`, of markeer het component expliciet als
"geen immersive variant" in de data en de pagina.

---

## BUG-005 — `chip` is een dode klasse; alleen `d-chip` doet iets

**Ernst:** laag (consistentie)
**Locatie:** `showcase/assets/js/demos-c.js:162`
(`class="chip d-chip d-chip--merk"`)

`.chip` bestaat niet in de stylesheets; de zichtbare styling komt volledig van
`.d-chip` en `.d-chip--merk` (`deca.css:679`). De extra klasse suggereert een
publieke API die er niet is en breekt zodra iemand alleen `chip` gebruikt.

**Voorgestelde fix:** verwijder `chip` uit de demo, of definieer het als alias
van `.d-chip` en documenteer welke klasse de publieke is.

---

## BUG-006 — Demo-links met `href="#"` verliezen de plaats op de pagina

**Ernst:** laag (demonstratie)
**Locatie:** `showcase/assets/js/demos-b.js` (paginakop, "terug"-link) en
`demos-c.js` (hulp, "Meer uitleg")

Twee demo's gebruiken `href="#"`. Een klik springt naar de bovenkant van de
pagina in plaats van een echte route te openen; in een SPA gaat de
scrollpositie verloren.

**Voorgestelde fix:** gebruik een echte URL, of een `<button>` als het een
actie is. In de poorten is de markup één-op-één overgenomen; dit is dus een
bronprobleem, geen poortprobleem.

---

## BUG-007 — `kbd` gebruikt een `span` in plaats van het `kbd`-element

**Ernst:** laag (semantiek)
**Locatie:** `showcase/assets/js/demos-a.js` (`D.kbd`)

De demo rendert `<span class="kbd">⌘</span>`. Voor toetsenbordinvoer is
`<kbd>` het semantische element; schermlezers en zoekmachines herkennen dat.
De klasse heet al `kbd`, dus de wijziging is klein.

**Voorgestelde fix:** gebruik `<kbd class="kbd">` in de demo (en behoud de
bestaande styling).

---

## Wat geen bug bleek

- **Alle 88 demo's initialiseren zonder fout.** In de vanille-poort zijn 88
  exemplaren gemount, 44 met gedrag, 0 met `data-deca-gedrag="fout"`.
- **Geen dubbele id's, `for`-verwijzingen of `aria-labelledby`-doelen** binnen
  de canonieke demo's. De vaste id's botsen pas als je dezelfde demo twee keer
  op één pagina zet; de poorten lossen dat op met een prefix per instantie.
- **Thema's**: `data-theme="donker"` en `"contrast"` hebben bijbehorende
  tokenblokken; de themawissel gebruikt dezelfde waarden.

---

## Repareren zonder de poorten te breken

De poorten zijn gegenereerd uit `ports/spec/`, niet uit de pagina's. Als de
showcase wordt gerepareerd:

1. Repareer `showcase/` (dit is de originele bron).
2. Werk `ports/spec/` bij met `node ports/tools/bouw-spec.mjs`.
3. Genereer opnieuw: `node ports/tools/bouw-gedrag.mjs`,
   `node ports/tools/bouw-vanille.mjs`, `node ports/tools/bouw-poorten.mjs`,
   `node ports/tools/bouw-deepseek.mjs`.
4. Draai `node ports/tools/controleer-syntax.mjs` en
   `node ports/tools/controleer-poorten.mjs`.
