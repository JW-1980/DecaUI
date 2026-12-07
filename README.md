# DecaUI

Gestandaardiseerde interfacecomponenten en immersieve varianten, overgenomen uit het
productrepository boekhouderv3. De inhoud is Nederlandstalig.

Dit repository is een kopie met enkele bewuste aanpassingen. Herkomst, omvang, bekende
beperkingen en open vragen staan in [docs/HERKOMST.md](docs/HERKOMST.md). Lees dat
document voordat je iets uit dit repository gebruikt of aanpast.

## Inhoud

- `packages/ui`: gestandaardiseerde componenten
- `packages/weergave`: weergavelogica
- `packages/contracts`: contracten, tijdens uitvoering nodig voor meerdere componenten
- `tools/componenten`: catalogusgenerator en immersieve varianten
- `docs/`: componentdocumentatie en beeldtaal

## Installeren

Vereist Node 22 of hoger en pnpm.

    pnpm install

## Scripts (uit package.json)

- `pnpm build`, `pnpm test`, `pnpm lint`, `pnpm typecheck`: draaien het script per workspacepakket (`pnpm -r`)
- `pnpm componenten:controleer`: controleert de gegenereerde catalogus en draait de bijbehorende tests
- `pnpm componenten:gebruik`: gebruikscontrole; weigert te draaien (exit 2) zonder `apps/web/src` of `apps/mobiel/src`

Status: geen van deze scripts is in DecaUI uitgevoerd (alleen `pnpm install`). Zie
[docs/HERKOMST.md](docs/HERKOMST.md).

## Licentie

Zie `LICENSE.md`. De licentie bevat nog oningevulde plaatshouders en of de gekopieerde
code onder deze licentie mag vallen, is een open vraag.
