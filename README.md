# DecaUI

Gestandaardiseerde interfacecomponenten en immersieve varianten, overgenomen uit het
productrepository boekhouderv3. De inhoud is Nederlandstalig.

Dit repository is een kopie met enkele bewuste aanpassingen. Herkomst, omvang, bekende
beperkingen en open vragen staan in [docs/HERKOMST.md](docs/HERKOMST.md). Lees dat
document voordat je iets uit dit repository gebruikt of aanpast.

## Inhoud

- `packages/ui`: gestandaardiseerde componenten, met een lokale kopie van de benodigde contracttypen in `packages/ui/src/contracten`
- `packages/weergave`: weergavelogica
- `tools/componenten`: catalogusgenerator en immersieve varianten
- `docs/`, `design/`, `data/koppelingen/`: componentdocumentatie, ontwerpsysteem, beeldtaal en testgegevens
- [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md): licenties van pakketten van derden en de genoemde lettertypen

## Installeren

Vereist Node 22 of hoger en npm (workspaces: `packages/ui`, `packages/weergave`).

    npm install

## Scripts (uit package.json)

- `npm run catalogus`: genereert de catalogus; `npm run handleiding` weigert hier (exit 2, zie hieronder)
- `npm run test:node`: de Node-tests van `tools/componenten`
- `npm run typecheck`, `build`, `test`, `lint`: draaien het script per workspacepakket

De scripts in `tools/componenten` die `apps/web/src` of `apps/mobiel/src` scannen, geven hier geen zinvol resultaat (exit 2 zonder die mappen).

Status: geen van deze scripts is vanuit deze kant in DecaUI uitgevoerd. Zie
[docs/HERKOMST.md](docs/HERKOMST.md).

## Licentie

Zie `LICENSE.md`. De licentie bevat nog oningevulde plaatshouders en of de gekopieerde
code onder deze licentie mag vallen, is een open vraag.
