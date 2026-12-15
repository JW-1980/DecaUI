# Ember Octane-poort

88 componenten, gegenereerd uit `ports/spec/`. Elke component rendert de
canonieke DecaUI-markup en start dezelfde kleine gedragskern als de vanille-poort.

## Installeren

```sh
npm install ember-source ember-modifier
```

Ember 5+ met .gjs en ember-modifier.

Neem `ports/css/deca.css` en `ports/css/port.css` op in je pagina (of importeer ze in je
bundle). De componenten verwachten de DecaUI-tokens en -klassen.

## Gebruik

```js
import Knop from "./componenten/Knop.gjs";
```

```html
<Knop @className="mijn-knop" />
```

## Opbouw

- `componenten/` — één bestand per component.
- `index.js` — alle componenten plus een `componenten`-lijst met metadata.
- `meta` — per component dezelfde gegevens als in `ports/spec/index.json`.

## Gedrag en beperkingen

- De markup is het canonieke voorbeeld uit de showcase; inhoud en varianten staan
  vast, zoals in de bron. `@className`; er is bewust geen `...attributes`, omdat de canonieke markup de root bezit.
- Interne id's, `for`-verwijzingen en formuliernamen krijgen per instantie een
  prefix, zodat meerdere exemplaren op één pagina kunnen staan.
- Het gedrag komt uit `ports/js/index.mjs` (dezelfde initialisaties als de showcase). Een `ember-modifier` start de initialisatie en geeft een cleanup terug.
- De showcase is niet gewijzigd; zie `ports/BUGS.md` voor gevonden fouten.
