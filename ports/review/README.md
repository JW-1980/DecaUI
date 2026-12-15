# Reviewproces

Deze map bevat de bewijzen dat elke component is gecontroleerd:

1. **`matrix.json` / `matrix.md`** — automatische structuurcontrole voor alle
   88 componenten × 12 doelen (11 poorten + DeepSeek). Gegenereerd door
   `node ports/tools/controleer-poorten.mjs`.
2. **`<lib>.md`** — het oordeel van de sceptische reviewagent per doel. Een
   reviewer moet elke component noemen die hij heeft bekeken, de gebruikte
   methode (bron lezen, renderen, compileren, DOM-meten) en de resterende
   punten. Pas als alle 88 cellen `pass` zijn én de reviewer geen blokkerende
   punten meer heeft, is het doel klaar.
3. **`bevindingen.md`** — verzamelde bevindingen die niet in één lib passen.
4. **`ronde2-<scope>.md`** — de onafhankelijke hercontrole van de fixes, per
   scope (kern, Solid/React, overige frameworks, DeepSeek, documentatie).
5. **`eindcontrole.md`** — de releasecontrole: generators reproduceerbaar,
   alle checks groen, geen wijzigingen in `showcase/`.

## Regels voor reviewers

- Wees sceptisch: een bestand dat parst is nog geen goede poort.
- Controleer per component: dezelfde klassen en structuur als de spec, de
  juiste root, een werkende mount, geen dubbele id's bij twee instanties,
  zichtbare staten, en of de frameworkvorm idiomatisch is.
- Een reviewer die iets niet kan verifiëren, schrijft `onverifieerd` op, niet
  `pass`. Een groene compiler is geen visuele goedkeuring.
- De originele showcase mag nooit worden gewijzigd; controleer dat met
  `node ports/tools/controleer-bron.mjs`.
- Een reviewer die een generatorprobleem vindt, past de gegenereerde bestanden
  niet handmatig aan zonder de generator bij te werken; anders verdwijnt de
  fix bij de volgende build.

