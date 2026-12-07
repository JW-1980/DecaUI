# Testgegevens: echt en test uit elkaar houden

Alle gegevens in deze repository zijn fictief (test-, demo- of voorbeeldgegevens). Echte persoons- of klantgegevens worden
**nooit** gecommit. Dit document legt de conventie vast; `tools/controleer-testgegevens.mjs` controleert haar.

## Conventie

| Soort | Regel |
|---|---|
| E-mailadres | Altijd het gereserveerde TLD `.example` (RFC 2606), bijvoorbeeld `info@bakkerjansen.example`. |
| URL | Eigen voorbeelden op `.example` of `.invalid`; echte domeinen alleen voor standaarden, documentatie en de GitHub van dit project. |
| IBAN | Alleen waarden uit de allowlist: gedocumenteerde voorbeeld-IBAN's (zoals `NL91ABNA0417164300`) en testvectoren voor validatie. |
| BSN | Alleen synthetische waarden uit de allowlist (testvectoren voor de elfproef). |
| KvK-nummer, btw-id (`NL…B01`) | Alleen aantoonbaar synthetische reeksen (zoals `12345678`, `NL123456789B01`), vermeld in de allowlist. |
| Telefoonnummer | Alleen placeholdernummers uit de allowlist; een nieuw nummer hoort in een gereserveerd of fictief bereik. |
| Namen en bedrijven | Fictief; een bedrijfsnaam die echt zou kunnen bestaan krijgt een `.example`-domein en geen echt KvK-, btw- of rekeningnummer. |

## Allowlist

De toegestane waarden staan in `tools/testgegevens-toegestaan.json`, per soort (`iban`, `btw`, `bsn`, `kvk`, `telefoon`).
Een item toevoegen:

1. Voeg `{ "waarde": "…", "reden": "…" }` toe aan de juiste lijst. De reden is verplicht (waar de waarde voor dient en waarom
   zij synthetisch is); zonder reden faalt de controle.
2. Draai `npm run testgegevens:controleer`.

## Controle

`npm run testgegevens:controleer` scant alle door git gevolgde tekstbestanden (zonder lockbestanden, `node_modules`,
`THIRD-PARTY-NOTICES.md`, `LICENSE.md`, `iban-lengtes.csv` en binaire of `.svg`-bestanden) en faalt met `bestand:regel` bij:
een e-mailadres buiten `.example`; een IBAN (geldig mod-97) buiten de allowlist; een btw-id, een KvK-nummer of BSN direct na
het label, of een Nederlands telefoonnummer (`06…`, `+31…`, `0xx-…`) buiten de allowlist. De tests staan in
`tools/controleer-testgegevens.test.mjs`.

Grens: de controle is patroongebaseerd. Namen, adressen en bedrijfsnamen worden niet automatisch herkend en vragen
beoordeling bij de review.
