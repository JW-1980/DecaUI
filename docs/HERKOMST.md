# Herkomst van DecaUI

## Herkomst

- Bron: `/home/user/boekhouderv3` (GitHub `JW-1980/boekhouderv3`, privé productrepository), tak `ccr-bda2cf3b-8wxehk`.
- HEAD van de bron bij het opstellen van dit document: `c364336dc`.
- DecaUI kreeg op 2026-12-02 een kopie (commit `b9bcb86`). Daarna maakte een andere sessie (`1b481e2`) de opzet zelfstandig bouwbaar (npm, ingebedde contracten). Commit `9fe8706` en de samenvoeging `c4b4417` voegden de beschermingen, de vervangingen en deze documentatie toe; de pnpm-opzet uit `9fe8706` is bij de samenvoeging vervangen.
- Alleen bij de eerste kopie (`b9bcb86`) was alles byte-identiek aan de bron (gecontroleerd met `diff -rq`). De huidige inhoud wijkt in ongeveer 22 bestanden van `packages/ui` af van bron-HEAD `c364336dc` (onder meer door `1b481e2`); de afwijkingen zijn niet volledig in kaart gebracht.

## Wat is gekopieerd

Eerste kopie:

- `packages/ui` (gestandaardiseerde componenten)
- `packages/weergave`
- `tools/componenten`, inclusief de immersieve varianten in `tools/componenten/immersief` en de catalogusgenerator
- `docs/componenten.html`, `docs/COMPONENTEN.md`, `docs/COMPONENTEN-STANDAARDISATIE.md`
- `docs/IMMERSIEF-BEELDTAAL.md`, `docs/IMMERSIEF-HANDLEIDING.md`, `docs/THEMA-IMMERSIEF-FO.md`

Aanvullend: `.gitignore` en `data/koppelingen/iban-lengtes.csv` (gelezen door `iban.test.ts`).

## Tweede, onafhankelijke wijziging (commit 1b481e2, 2026-12-06)

Een andere sessie maakte het pakket zelfstandig bouwbaar:

- De benodigde contracttypen zijn ingebed in `packages/ui/src/contracten/` en de componentimports zijn losgekoppeld van `@boekhouder/contracts`. Er is geen `packages/contracts`. Deze ingebedde contracten zijn een lokale kopie en kunnen afwijken van boekhouderv3.
- Toegevoegd: `data/koppelingen/iban-lengtes.csv`, `design/DESIGN.md`, `tsconfig.base.json`, `package.json` en `package-lock.json`.
- Meerdere componenten en documenten zijn bijgewerkt vanuit de bron.

De pakketbeheerder is npm met workspaces (`packages/ui`, `packages/weergave`). Er is geen pnpm-workspace of `pnpm-lock.yaml`, en geen `ai/` of `data/sjablonen`. Scripts staan in `package.json`: catalogus, handleiding, test:node, typecheck, build, test, lint.

## Bewuste afwijkingen van de bron

- Fictieve demo-e-maildomeinen zijn verplaatst naar de gereserveerde TLD `.example`: bakkerjansen, dijkadvies, dekorf, korenschoof, studionoord, bedrijf, voorbeeld.
- Stitch-projectnummers zijn verwijderd uit `tokens.css`.
- `tools/componenten/controleer-gebruik.mjs` en `genereer-handleiding.mjs` weigeren te draaien (exit 2) als `apps/web/src` of `apps/mobiel/src` ontbreekt.

## Niet gekopieerd

- Alle overige onderdelen van boekhouderv3, waaronder `apps/`, `server/`, `crates/`, `design/`, `ui-ux/`, `docs/BESLUITEN.md` en de rest van `data/` en `ai/`.
- `packages/contracts`, `ai/` en `data/sjablonen`.
- Licentiebestand van de bron: boekhouderv3 heeft geen licentiebestand.
- Licenties van afhankelijkheden: samengesteld in `THIRD-PARTY-NOTICES.md` (278 pakketten uit `package-lock.json`). Aandachtspunten daarin: `claygl` heeft een onbekende licentie, `axe-core` (dev) is MPL-2.0 en een aantal pakketten levert geen licentiebestand mee. Dit is niet juridisch beoordeeld.

## Status van verificatie

- Vanuit onze kant is alleen een `pnpm install` uitgevoerd (inmiddels verwijderd). Wat de andere sessie heeft uitgevoerd, is hier niet vastgesteld.
- Typecheck: NOT EXECUTED in DecaUI.
- Lint: NOT EXECUTED in DecaUI.
- Tests: NOT EXECUTED in DecaUI.
- Catalogusgenerator: NOT EXECUTED in DecaUI.
- De gekopieerde documenten bevatten uitspraken als "in deze sessie uitgevoerd" en gebruikstellingen over `apps/web`. Die beschrijven sessies van de bron op dat moment. Het zijn geen claims over DecaUI en zijn hier niet controleerbaar.
- `docs/IMMERSIEF-HANDLEIDING.md` en `docs/componenten.html` zijn gegenereerd. Regenereer ze in de bron, niet hier.
- Alle scripts in `tools/componenten/*.mjs` die `apps` scannen kunnen hier geen zinvol resultaat geven; ze werken alleen in boekhouderv3. Er zijn geen scripts `componenten:gebruik` of `componenten:controleer`.
- De immersieve varianten zijn ontwerpverkenningen (status `ONTWERP` in de bron) en maken daar geen deel uit van `packages/ui`.

## Gebroken verwijzingen in de gekopieerde documenten

Ongeveer 270 linkdoelen in de gekopieerde documenten wijzen naar bestanden die alleen in boekhouderv3 bestaan en hier niet zijn gekopieerd. Het gaat vooral om `../apps/...`, verder om `BESLUITEN.md`, `ANIMATIES-FO.md`, `STITCH_POLICY.md`, `design/REVIEW.md`, `ai/AGENTEN.md`, `ui-ux/...`, `server/...` en `data/...csv`. In `docs/*.md` zijn deze links omgezet naar gewone tekst met de vermelding `(boekhouderv3: <pad>)`, zodat ze niet als werkende links verschijnen. `docs/componenten.html` is niet aangepast. De documenten wijken hierdoor van de bron af.

## Open vragen

1. Licentie: `LICENSE.md` is een niet-commerciële, source-available licentie met oningevulde plaatshouders (contact, toepasselijk recht). Boekhouderv3 heeft geen licentiebestand. Besluit van de eigenaar: de licentie blijft een concept en kan wijzigen. Het repository is publiek, zodat de eigen andere repositories het kunnen gebruiken; wat dat voor de gekopieerde code betekent, is hier niet juridisch beoordeeld. De Git-geschiedenis van een publiek repository blijft bestaan, ook voor latere correcties.
2. Moeten de doeldocumenten uit boekhouderv3 alsnog worden gekopieerd? De verwijzingen zijn nu tekst; dit is niet besloten.
3. Hoe wordt de kopie bijgehouden ten opzichte van de bron? Niet besloten.
4. E-mailadressen en persoonsgegevens in demo-data zijn alleen geneutraliseerd door vervanging van het domein; dat zij fictief zijn, is niet geverifieerd.
