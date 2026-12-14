# DeepSeek-variantenlab

Twee families over de 88 gestandaardiseerde DecaUI-componenten:

- **Sun Neumorphism** — vijf behandelingen: Zonverhoogd, Zonverdiept, Dubbele inkeping, Zonklei en Zonring.
- **Echte voorwerpen** — vijf materialen: geborsteld metaal, papier en inkt, gelakt hout, geweven textiel en geglazuurd keramiek. Elk materiaal heeft per component een eigen voorwerpnaam (bijvoorbeeld: knop → deurbel, stempel, rekenmachinetoets, drukknoop, lichtschakelaar).

Samen: 88 × 10 = 880 varianten.

## Lokaal bekijken

Vanuit `ports/`:

```sh
python3 -m http.server 8777
```

Open `http://localhost:8777/deepseek/index.html`.

## Opbouw

- `index.html` — de labpagina (zijbalk, tabs, variantkaarten).
- `lab.js` — kiest component en familie, monteert vijf varianten.
- `deepseek.css` — de neumorfistische behandelingen en de voorwerpmaterialen.
- `objecten.json` — de 88 × 5 voorwerpnamen en de materiaalbeschrijvingen.
- `varianten.js` — gegenereerde data voor de pagina.

De componenten zelf komen uit `../vanille/componenten.bundel.js`; de bediening uit
`../js/gedrag.js`. Beide zijn porten van de showcase en zijn daar niet mee verbonden.
