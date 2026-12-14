# Alpine.js-poort

88 componenten, gegenereerd uit `ports/spec/`. Elke component rendert de
canonieke DecaUI-markup en start dezelfde kleine gedragskern als de vanille-poort.

## Installeren

Geen buildstap nodig. Laad `ports/js/helpers.js`, `ports/js/gedrag.js` en Alpine (de demo gebruikt `ports/vendor/alpine.min.js`) vóór je de fragmenten invoegt.

Alpine 3.

Neem `ports/css/deca.css` en `ports/css/port.css` op in je pagina (of importeer ze in je
bundle). De componenten verwachten de DecaUI-tokens en -klassen.

## Gebruik

```js
<!-- fragment uit componenten/<Naam>.html -->
```

```html
<div x-data x-init="window.DecaGedrag.initialiseer('knop', $el)"> … </div>
```

## Opbouw

- `componenten/` — één HTML-fragment per component.
- `fragmenten.js` — object met alle 88 fragmenten (sleutel = component-id).
- `index.html` — galerij die de fragmenten invoegt en Alpine start.

## Gedrag en beperkingen

- De markup is het canonieke voorbeeld uit de showcase; inhoud en varianten staan
  vast, zoals in de bron. Geen component-props; de fragmentroot is een gewone div met `x-data`.
- Interne id's, `for`-verwijzingen en formuliernamen krijgen per instantie een
  prefix, zodat meerdere exemplaren op één pagina kunnen staan.
- Dezelfde initialisaties als de showcase, uit `ports/js/gedrag.js` (geladen na `helpers.js`). `x-init` start de initialisatie. Voeg je een fragment later in, roep dan `Alpine.initTree(container)` aan.
- De showcase is niet gewijzigd; zie `ports/BUGS.md` voor gevonden fouten.
