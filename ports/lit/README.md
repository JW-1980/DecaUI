# Lit-poort

88 componenten, gegenereerd uit `ports/spec/`. Elke component rendert de
canonieke DecaUI-markup en start dezelfde kleine gedragskern als de vanille-poort.

## Installeren

```sh
npm install lit
```

Lit 3.

Neem `ports/css/deca.css` en `ports/css/port.css` op in je pagina (of importeer ze in je
bundle). De componenten verwachten de DecaUI-tokens en -klassen.

## Gebruik

```js
import { DecaKnop } from "./componenten/knop.js";
```

```html
<deca-knop class="mijn-knop" aria-label="Boeken"></deca-knop>
```

## Opbouw

- `componenten/` — één bestand per component.
- `index.js` — alle componenten plus een `componenten`-lijst met metadata.
- `meta` — per component dezelfde gegevens als in `ports/spec/index.json`.

## Gedrag en beperkingen

- De markup is het canonieke voorbeeld uit de showcase; inhoud en varianten staan
  vast, zoals in de bron. Gebruik `extraClass`; `className` is de native HTMLElement-eigenschap en wordt bewust niet overschreven. Attributen op de host worden niet automatisch naar de binnenste div gekopieerd.
- Interne id's, `for`-verwijzingen en formuliernamen krijgen per instantie een
  prefix, zodat meerdere exemplaren op één pagina kunnen staan.
- Het gedrag komt uit `ports/js/index.mjs` (dezelfde initialisaties als de showcase). De initialisatie start in `firstUpdated`; `disconnectedCallback` markeert de component als opgeruimd.
- De showcase is niet gewijzigd; zie `ports/BUGS.md` voor gevonden fouten.
