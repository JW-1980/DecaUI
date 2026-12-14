# Logo's en merktekens — Pasmodellen

Deze map hoort bij `showcase/pasmodellen.html`. De logo's zijn eigendom van de
betreffende banken en worden hier alleen gebruikt om de pasontwerpen in een
ontwerpstudie herkenbaar na te bootsen. Gebruik ze niet als officiële
bankuitgave of in productie zonder toestemming van de merkhouder.

| Bestand | Herkomst | Bewerking |
|---|---|---|
| `abn.svg` | Wikimedia Commons, *ABN-AMRO Logo new colors.svg* | origineel; op de pas wit gemaakt via CSS-filter / witte PNG in de textuur |
| `abn-symbool.svg` | Zelfde ABN AMRO-logo, eerste twee polygonen | uitgesneden tot het symbool, donkere tealkleur |
| `rabo-woordmerk.svg` | Wikipedia, *Rabobank logo.svg* | uitgesneden tot het woordmerk (viewBox `0 204 206.98 46`) |
| `knab.svg` | knab.nl, `knab-logo.svg` | origineel; op de pas wit gemaakt |
| `asn.svg` | asnbank.nl, `logo-asn.svg` | origineel (grijs + koraalrood) |
| `asn-eekhoorn.svg` | Zelfde ASN-logo, koraalrode pad | uitgesneden tot de eekhoorn, viewBox `47.4 0 26.2 28.1` |
| `triodos.svg` | Wikimedia Commons, *Triodos Bank Logo 2026.svg* | origineel; op de pas wit gemaakt |

ING heeft geen logobestand: de pas toont het woordmerk *ING* als tekst
(`.pm-woordmerk--ing`). Het eerdere `ing.png` was niet het logo van ING Bank
maar van ING CATV (ING CATV Information Network, een Japans kabelbedrijf) en
is verwijderd.

De netwerklogo's (Mastercard, Visa) en de chip zijn geen bestanden maar
inline SVG in `assets/js/pasmodellen.js`. De kaartachtergronden zijn CSS en
SVG; de vlindervleugel van Triodos is een deterministisch tegelmozaïek in JS.

Voor de creditcardontwerpen zijn de pasbeelden van Creditcard.nl (ABN AMRO,
ING, Rabo GoldCard en ASN Creditcard) en de Knab-afbeelding van
`knab.icsbusiness.nl` als visuele referentie gebruikt. Daaruit zijn geen
logo-bestanden overgenomen; alleen de bestaande banklogo's hierboven.
