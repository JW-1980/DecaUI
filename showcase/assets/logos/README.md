# Logo's en merktekens — Pasmodellen

Deze map hoort bij `showcase/pasmodellen.html`. De logo's zijn eigendom van de
betreffende banken en worden hier alleen gebruikt om de pasontwerpen in een
ontwerpstudie herkenbaar na te bootsen. Gebruik ze niet als officiële
bankuitgave of in productie zonder toestemming van de merkhouder.

| Bestand | Herkomst | Bewerking |
|---|---|---|
| `abn.svg` | Wikimedia Commons, *ABN-AMRO Logo new colors.svg* | origineel; op de pas wit gemaakt via CSS-filter / witte PNG in de textuur |
| `abn-symbool.svg` | Zelfde ABN AMRO-logo, eerste twee polygonen | uitgesneden tot het symbool, donkere tealkleur |
| `ing.svg` | Wikimedia Commons, *ING Group (wordmark).svg* | woordmerk (3 paden, donkerblauw #091c5a); op de betaalpas wit gemaakt via CSS-filter / witte PNG in de textuur. Verving de foutieve `ing.png` (een logo van een Japanse kabeltelevisieaanbieder) |
| `rabo-woordmerk.svg` | Wikipedia, *Rabobank logo.svg* | uitgesneden tot het woordmerk (viewBox `0 204 206.98 46`) |
| `knab.svg` | knab.nl, `knab-logo.svg` | origineel; op de pas wit gemaakt |
| `asn.svg` | asnbank.nl, `logo-asn.svg` | origineel (grijs + koraalrood) |
| `asn-eekhoorn.svg` | Zelfde ASN-logo, koraalrode pad | uitgesneden tot de eekhoorn, viewBox `47.4 0 26.2 28.1` |
| `triodos.svg` | Wikimedia Commons, *Triodos Bank Logo 2026.svg* | origineel; op de pas wit gemaakt |
| `regio.svg` | regiobank.nl, `logo-reb.svg` | origineel (RegioBank-rood #ca031a); op de creditcard wit gemaakt |
| `sns.svg` | snsbank.nl, `logo-sns.svg` | huidige overgangslogo (`asn bank voorheen SNS`); op de creditcard wit gemaakt |
| `vlk.svg` | Wikimedia Commons, *Van Lanschot Kempen logo.svg* | origineel (teal #00585a); op de Wereldpas wit gemaakt |
| `nn.svg` | nn.nl, inline logo uit de paginaheader | zwarte tekst met oranje #ea650d accent; op het creditcardmodel wit gemaakt |

De netwerklogo's (Mastercard, Visa) en de chip zijn geen bestanden maar
inline SVG in `assets/js/pasmodellen.js`. De kaartachtergronden zijn CSS en
SVG; de vlindervleugel van Triodos is een deterministisch tegelmozaïek in JS.
De woordmerken van bunq, Revolut, N26 en Bitsafe/Yoursafe zijn inline HTML/CSS
(`pm-woordmerk`, `bitsafe-merk`), omdat die kaarten alleen een woordmerk dragen.

Voor de creditcardontwerpen zijn de pasbeelden van Creditcard.nl (ABN AMRO,
ING, Rabo GoldCard en ASN Creditcard), Creditcardvergelijking.nl (SNS
Creditcard) en de Knab-afbeelding van `knab.icsbusiness.nl` als visuele
referentie gebruikt. De N26-kaarten komen van de kaartafbeeldingen op n26.com;
de Bitsafe/Yoursafe-kaart van `yoursafe.com/images.v2/yoursafe-creditcard.png`.
Daaruit zijn geen logo-bestanden overgenomen; alleen de bestaande banklogo's
hierboven en de officiële merken van de banken zelf.
