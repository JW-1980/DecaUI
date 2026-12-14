# jQuery-poort

88 componenten, gegenereerd uit `ports/spec/`. Elke component rendert de
canonieke DecaUI-markup en start dezelfde kleine gedragskern als de vanille-poort.

## Installeren

Laad `ports/js/helpers.js` en `ports/js/gedrag.js`, dan jQuery (de demo gebruikt `ports/vendor/jquery.min.js`) en dan `bundel.js`. Voor een app: `npm install jquery`.

jQuery 3.7+.

Neem `ports/css/deca.css` en `ports/css/port.css` op in je pagina (of importeer ze in je
bundle). De componenten verwachten de DecaUI-tokens en -klassen.

## Gebruik

```html
<script src="js/helpers.js"></script>
<script src="js/gedrag.js"></script>
<script src="vendor/jquery.min.js"></script>
<script src="bundel.js"></script>
```

```js
$('.doel').decaKnop({ className: 'mijn-knop' });
```

## Opbouw

- `componenten/` — één plug-in per component.
- `bundel.js` — alle plug-ins in één bestand.
- `index.html` — galerij met de 88 plug-ins.

## Gedrag en beperkingen

- De markup is het canonieke voorbeeld uit de showcase; inhoud en varianten staan
  vast, zoals in de bron. `maak(root, { className })`; de plug-in werkt op elke selector, ook op meerdere elementen.
- Interne id's, `for`-verwijzingen en formuliernamen krijgen per instantie een
  prefix, zodat meerdere exemplaren op één pagina kunnen staan.
- Dezelfde initialisaties als de showcase, uit `ports/js/gedrag.js` (geladen na `helpers.js`). `maak()` zet de markup en roept `DecaGedrag.opnieuw()` per element aan.
- De showcase is niet gewijzigd; zie `ports/BUGS.md` voor gevonden fouten.
