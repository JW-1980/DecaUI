# React-poort

88 componenten, gegenereerd uit `ports/spec/`. Elke component rendert de
canonieke DecaUI-markup en start dezelfde kleine gedragskern als de vanille-poort.

## Installeren

```sh
npm install react, react-dom
```

Neem `ports/css/deca.css` en `ports/css/port.css` op in je pagina (of importeer ze in je
bundle). De componenten verwachten de DecaUI-tokens en -klassen.

## Gebruik

```js
import Knop from "./componenten/Knop.jsx";
```

```html
<Knop className="mijn-knop" aria-label="Boeken" />
```

## Opbouw

- `componenten/` — één bestand per component.
- `index.js` — alle componenten plus een `componenten`-lijst met metadata.
- `meta` — per component dezelfde gegevens als in `ports/spec/index.json`.

## Gedrag en beperkingen

- De markup is het canonieke voorbeeld uit de showcase; inhoud en varianten staan
  vast, zoals in de bron. De component is presentatiegericht en neemt `className`
  en overige attributen over op de root.
- Interne id's, `for`-verwijzingen en formuliernamen krijgen per instantie een
  prefix, zodat meerdere exemplaren op één pagina kunnen staan.
- Het gedrag komt uit `ports/js/index.mjs` (dezelfde initialisaties als de
  showcase). In React StrictMode start de initialisatie dank zij een ref-guard maar één keer.
- De showcase is niet gewijzigd; zie `ports/BUGS.md` voor gevonden fouten.
