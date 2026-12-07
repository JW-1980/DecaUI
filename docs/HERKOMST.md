# Herkomst van DecaUI

## Herkomst

- Bron: `/home/user/boekhouderv3` (GitHub `JW-1980/boekhouderv3`, privé productrepository), tak `ccr-bda2cf3b-8wxehk`.
- HEAD van de bron bij het opstellen van dit document: `c364336dc`.
- DecaUI kreeg op 2026-12-02 een kopie (commit `b9bcb86`). Een vervolgcommit voegt de bestanden toe die hieronder onder "Aanvullend" staan.
- Bij het kopiëren was alles, behalve de afwijkingen hieronder, byte-identiek aan de bron (gecontroleerd met `diff -rq`).

## Wat is gekopieerd

Eerste kopie:

- `packages/ui` (gestandaardiseerde componenten)
- `packages/weergave`
- `tools/componenten`, inclusief de immersieve varianten in `tools/componenten/immersief` en de catalogusgenerator
- `docs/componenten.html`, `docs/COMPONENTEN.md`, `docs/COMPONENTEN-STANDAARDISATIE.md`
- `docs/IMMERSIEF-BEELDTAAL.md`, `docs/IMMERSIEF-HANDLEIDING.md`, `docs/THEMA-IMMERSIEF-FO.md`

Aanvullend (vervolgcommit):

- `packages/contracts` (ongewijzigd; nodig tijdens uitvoering door meerdere componenten)
- `ai/functies.json`, `ai/lokale-modellen.json`
- `data/sjablonen/catalogus.json` (runtime-JSON die contracts importeert)
- `data/koppelingen/iban-lengtes.csv` (gelezen door `iban.test.ts`)
- `tsconfig.base.json`, `pnpm-lock.yaml`, `.gitignore`
- `package.json` en `pnpm-workspace.yaml`, voor DecaUI geschreven (workspace: ui, contracts, weergave)

## Bewuste afwijkingen van de bron

- Fictieve demo-e-maildomeinen zijn verplaatst naar de gereserveerde TLD `.example`: bakkerjansen, dijkadvies, dekorf, korenschoof, studionoord, bedrijf, voorbeeld.
- Stitch-projectnummers zijn verwijderd uit `tokens.css`.
- `tools/componenten/controleer-gebruik.mjs` en `genereer-handleiding.mjs` weigeren te draaien (exit 2) als `apps/web/src` of `apps/mobiel/src` ontbreekt.
- Wortelbestanden (`package.json`, `pnpm-workspace.yaml`) zijn voor DecaUI geschreven.

## Niet gekopieerd

- Alle overige onderdelen van boekhouderv3, waaronder `apps/`, `server/`, `crates/`, `design/`, `ui-ux/`, `docs/BESLUITEN.md` en de rest van `data/` en `ai/`.
- De extra gegevensbestanden (`ai/`, `data/`) die de tests van `packages/contracts` nodig hebben. Dat pakket heeft geen testscript.
- Licentiebestand van de bron: boekhouderv3 heeft geen licentiebestand.
- Overzicht van licenties van afhankelijkheden (third-party notices): nog niet samengesteld.

## Status van verificatie

- `pnpm install`: uitgevoerd.
- Typecheck: NOT EXECUTED.
- Lint: NOT EXECUTED.
- Tests: NOT EXECUTED.
- Cataloguggenerator: NOT EXECUTED.
- De gekopieerde documenten bevatten uitspraken als "in deze sessie uitgevoerd" en gebruikstellingen over `apps/web`. Die beschrijven sessies van de bron op dat moment. Het zijn geen claims over DecaUI en zijn hier niet controleerbaar.
- `docs/IMMERSIEF-HANDLEIDING.md` en `docs/componenten.html` zijn gegenereerd. Regenereer ze in de bron, niet hier.
- De scripts `pnpm componenten:handleiding` en de op `apps` gebaseerde gebruikscontrole werken alleen in boekhouderv3.
- De immersieve varianten zijn ontwerpverkenningen (status `ONTWERP` in de bron) en maken daar geen deel uit van `packages/ui`.

## Gebroken verwijzingen in de gekopieerde documenten

Ongeveer 270 linkdoelen in de gekopieerde documenten wijzen naar bestanden die alleen in boekhouderv3 bestaan en hier niet zijn gekopieerd. Het gaat vooral om `../apps/...`, verder om `BESLUITEN.md`, `ANIMATIES-FO.md`, `STITCH_POLICY.md`, `design/REVIEW.md`, `ai/AGENTEN.md`, `ui-ux/...`, `server/...` en `data/...csv`. Ze zijn niet aangepast, omdat de documenten anders van de bron zouden afwijken.

## Open vragen

1. Licentie: `LICENSE.md` is een niet-commerciële, source-available licentie met oningevulde plaatshouders (contact, toepasselijk recht). Boekhouderv3 heeft geen licentiebestand. Of de gekopieerde code onder deze licentie mag vallen, is een open vraag voor de eigenaar en is hier niet besloten.
2. Hoe moeten de gebroken verwijzingen worden afgehandeld (laten staan, herschrijven of de doeldocumenten alsnog kopiëren)? Niet besloten.
3. Hoe wordt de kopie bijgehouden ten opzichte van de bron? Niet besloten.
