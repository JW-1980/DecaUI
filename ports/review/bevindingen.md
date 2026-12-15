# Bevindingen over de poorten

Deze lijst bundelt problemen die meer dan één poort raakten. De detailreview
staat per doel in `review/<lib>.md`; de tweede ronde in `review/ronde2-*.md`.

## Opgelost in de generator

| # | Bevinding | Fix |
| --- | --- | --- |
| G-1 | `initialiseer()` stopte vóór `namespaceer()` bij de 44 componenten zonder gedrag. Twee exemplaren deelden id's, labels en radio-namen. | De kern namespacet nu elke root, stript een oude prefix en houdt init-listeners bij. Zie `tools/gedrag-kern.js`. |
| G-2 | Kale `data-*`-attributen werden in JSX `data-x="true"` in plaats van leeg. | De omzetter schrijft `data-x=""`. |
| G-3 | JSX liet witruimte tussen elementen weg. | Bewust geaccepteerd: alleen witruimte zonder tekstinhoud; geen zichtbaar verschil gemeten. |
| S-1 | Solid kreeg camelCase SVG-attributen en stijlkeys; die zijn in Solid inert. | Solid houdt kebab-case; `class` en `className` worden beide geaccepteerd. |
| P-1 | Preact kreeg dezelfde camelCase SVG-attributen; Preact aliast ze niet. | Preact gebruikt nu kebab-case, React blijft camelCase. |
| R-1 | React/Preact kregen `defaultValue` op radio's en `value` op tekstvelden zonder onChange. | `defaultValue` alleen op tekstachtige velden; radio/checkbox houden `value`; `defaultChecked` voor aangevinkte velden. |
| A-1 | Angular initialiseerde de host in plaats van de binnenste root; de host was inline. | `#root` + `@ViewChild(static:true)`, `host: {class:"deca-host"}` en `display:block`. |
| T-1 | Inspringen voegde spaties toe binnen `<pre>`/`<textarea>` (Codeblok). | `indent()` beschermt die blokken; de tekst is weer byte-gelijk aan de spec. |
| Q-1 | jQuery `maak()` initialiseerde alleen het eerste element van een set. | `maak()` loopt nu met `.each()` over alle elementen. |
| D-1 | README's beloofden verkeerde bestandsnamen, npm-syntax, attributen of scripts. | Gegenereerde README's noemen nu de juiste bestanden, versies en scripts. |

## Geaccepteerd of alleen gedocumenteerd

- **Geen pixelvergelijking.** Er zijn geen screenshots of visuele diffs gemaakt;
  alle visuele claims zijn DOM-, computed-style- of compilerbewijs. Layout,
  animaties en kleurcontrast in de echte browser blijven `onverifieerd`.
- **Ember-runtime.** De `.gjs`-bestanden en Glimmer-templates zijn geparseerd;
  een echte Ember-app is niet gebouwd of gedraaid.
- **Bronbugs.** `href="#"` in paginakop/hulp, de zichtbare `.alleen-lezer`-tekst
  en de ontbrekende catalogus voor `lijstregel` zitten in de showcase en zijn
  alleen gedocumenteerd in `BUGS.md`; de showcase is niet gewijzigd.
- **Schone limieten van de kern.** De root zelf wordt niet genamespaced,
  `name` wordt op alle controls gezet, en timers die in een handler ontstaan
  blijven na een herstart lopen. Dit staat in `review/kern.md`.

## Reviewstatus

- Ronde 1: alle twaalf doelen hebben een `review/<lib>.md`.
- Ronde 2: `review/ronde2-kern.md`, `ronde2-solid-react.md`,
  `ronde2-frameworks.md`, `ronde2-deepseek.md`, `ronde2-docs.md`.
- Alpine en jQuery stonden in ronde 1 op `satisfied: nee` vanwege G-1; hun
  ronde-3-addendum staat in `review/alpine.md` en `review/jquery.md`.
