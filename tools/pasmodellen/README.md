# Pasmodellen periodiek controleren

De pasontwerpen in `showcase/pasmodellen.html` zijn gebaseerd op de actuele
uitgifte van de eerste acht banken. Banken passen hun pasontwerpen, kleuren en randen
regelmatig aan. Deze map bevat een kleine, zelfstandige controle die dat
signaleert — zonder AI en zonder pakketten.

> **Waarom Node en geen PHP?** De PHP-binary in deze omgeving start niet
> (`zip_close` ontbreekt). Node 22+ is de bestaande toolchain van de showcase,
> heeft `fetch` en `crypto` ingebouwd en draait overal waar de site draait.

## Snel starten

```sh
# draait alleen als status.json zegt dat de volgende controle aan de beurt is
node tools/pasmodellen/controleer-pasmodellen.mjs

# nu controleren, ook als het interval nog niet verstreken is
node tools/pasmodellen/controleer-pasmodellen.mjs --force

# proefrun: niets wegschrijven
node tools/pasmodellen/controleer-pasmodellen.mjs --force --dry-run

# melding naar een webhook (Slack-relay, ntfy, eigen endpoint)
node tools/pasmodellen/controleer-pasmodellen.mjs --webhook=https://voorbeeld.nl/hook
```

Of via npm: `npm run pasmodellen:controle`.

## Bestanden

| Bestand | Functie |
|---|---|
| `bronnen.json` | De 16 controles: 15 passen + de monitor of Triodos inmiddels een creditcard aanbiedt. Met per pas de bronpagina's en referentieafbeeldingen. |
| `controleer-pasmodellen.mjs` | Het script: haalt bronnen op, maakt vingerafdrukken en vergelijkt die met `status.json`. |
| `status.json` | De laatst vastgelegde vingerafdrukken, laatste controle en volgende controledatum. Gegenereerd; niet met de hand aanpassen. |
| `rapport.md` | Het laatste rapport: wat er is gewijzigd, welke nieuwe referentiebeelden er klaarstaan en welke modellen je moet bijwerken. |
| `referenties/<datum>/` | Nieuwe afbeeldingen van bronnen waarvan de vingerafdruk is gewijzigd. Wordt aangemaakt zodra er iets verandert. |

## Wat het script doet

- Het haalt de geconfigureerde pagina's en afbeeldingen op (met een normale
  browser-useragent, 20 seconden timeout, max. 6 verzoeken tegelijk). Bij een
  netwerkfout, timeout, 429 of 5xx volgt één korte herhaling.
- Van pagina's maakt het een **sterke vingerafdruk** van de titel en de
  relevante bronafbeeldingen (images, `og:image`, alt-teksten rond passen en
  creditcards). Daarnaast wordt een aparte `tekstHash` van kernzinnen en de
  meta-omschrijving bijgehouden. Verandert alleen de lopende tekst of de
  meta-omschrijving, dan komt dat als **informatie** in het rapport en niet als
  alarm; een gewijzigde titel of nieuwe bronafbeelding is wél een melding.
- Van afbeeldingen maakt het een SHA-256-vingerafdruk, plus bestandsgrootte,
  type en afmetingen (PNG/JPEG/WebP/GIF).
- Het vergelijkt alles met `status.json`. Bij een nieuwe vingerafdruk schrijft
  het een melding in `rapport.md`, bewaart de nieuwe afbeelding onder
  `referenties/<datum>/` en geeft exitcode **1**.
- Een bron die eerder werkte en nu niet bereikbaar is, is ook een melding.
  Bronnen die bij de nulmeting al niet bereikbaar waren, blijven stil tot ze
  veranderen.
- Bij de nulmeting (geen `status.json`) wordt alleen de basis vastgelegd.
- Voor de Triodos-monitor geldt een extra waarschuwing: staat de zin
  `geen creditcards` niet meer op de FAQ-pagina, dan verschijnt er een melding
  om te controleren of Triodos inmiddels een creditcard uitgeeft.

Het script **past de 3D-modellen niet zelf aan**. Een nieuwe afbeelding of
gewijzigde copy beoordelen en vertalen naar CSS, SVG en Three.js-geonetrie
vereist ontwerpbeoordeling. Daarom staat er in de chat een kwartaalafspraak
waarbij de assistent zelf de controle uitvoert, het rapport leest, de modellen
bijwerkt en de volgende afspraak inplant. Wie liever buiten de chat om werkt,
kan de cronregel hieronder gebruiken en het rapport met de hand afhandelen.

## Interval en planning

Het interval staat in `bronnen.json` als `"intervalMaanden": 3`. Zet daar `6`
voor een halfjaarlijkse controle. Het script onthoudt `volgendeControle` in
`status.json`; je mag het dus vaker aanroepen (bijvoorbeeld maandelijks) en het
slaat vanzelf over tot het interval verstreken is. Gebruik `--force` om buiten
de planning om te controleren, of `--maanden=6` voor een eenmalig ander interval.

### Cron

```cron
# Elke maand proberen; het script controleert zelf of de 3 maanden voorbij zijn.
0 6 1 * * cd /pad/naar/DecaUI && node tools/pasmodellen/controleer-pasmodellen.mjs >> tools/pasmodellen/cron.log 2>&1

# Of direct per 3 maanden (januari, april, juli, oktober):
0 6 1 */3 * cd /pad/naar/DecaUI && node tools/pasmodellen/controleer-pasmodellen.mjs >> tools/pasmodellen/cron.log 2>&1

# Of per 6 maanden (januari en juli):
0 6 1 */6 * cd /pad/naar/DecaUI && node tools/pasmodellen/controleer-pasmodellen.mjs >> tools/pasmodellen/cron.log 2>&1
```

### systemd-timer

`~/.config/systemd/user/pasmodellen-controle.service`:

```ini
[Unit]
Description=DecaUI pasmodellen controleren

[Service]
Type=oneshot
WorkingDirectory=/pad/naar/DecaUI
ExecStart=/usr/bin/node tools/pasmodellen/controleer-pasmodellen.mjs
```

`~/.config/systemd/user/pasmodellen-controle.timer`:

```ini
[Unit]
Description=Maandelijkse controle; het script bewaakt het interval van 3 maanden

[Timer]
OnCalendar=*-*-01 06:00:00
Persistent=true

[Install]
WantedBy=timers.target
```

Activeer met `systemctl --user enable --now pasmodellen-controle.timer`.

### Webhook

Met `--webhook=URL` of de omgevingsvariabele `PASMODELLEN_WEBHOOK` stuurt het
script bij meldingen één JSON-bericht:

```json
{
  "bron": "DecaUI — Pasmodellen",
  "datum": "2026-12-14T12:50:00.000Z",
  "volgendeControle": "2027-03-14T12:50:00.000Z",
  "aantalMeldingen": 2,
  "meldingen": [
    { "type": "afbeelding", "pas": "ABN AMRO — Credit Card / Gold Card", "bron": "ABN AMRO Creditcard (2026)", "url": "https://…", "bestand": "tools/pasmodellen/referenties/2026-12-14/abn-credit.png" }
  ],
  "rapport": "tools/pasmodellen/rapport.md"
}
```

De webhook krijgt alleen een samenvatting en paden; geen volledige
paginainhoud. Een mislukte webhook verandert de exitcode niet.

## Exitcodes

| Code | Betekenis |
|---|---|
| `0` | Geen meldingen, nulmeting vastgelegd, of nog niet aan de beurt. |
| `1` | Controle nodig: een ontwerp, afbeelding of pagina is gewijzigd, of een bron die eerder werkte is niet bereikbaar. |
| `2` | Fout in `bronnen.json` of `status.json`, of het script kon niet schrijven. |

## Bronnen bijwerken

- Verhuist een bankpagina of afbeelding? Pas de URL aan in `bronnen.json` en
  draai één keer met `--force`; de nieuwe vingerafdruk wordt dan als basis
  vastgelegd. Verwijder eerst de oude vermelding uit `bronnen.json`.
- Voeg een nieuwe referentieafbeelding toe onder `"afbeeldingen"` met een unieke
  `"referentie"`-bestandsnaam (bijv. `"ing-debit-2027.png"`).
- Blokkeert een site periodiek de controle (HTTP 403), gebruik dan een
  openbare, stabiele referentie (zoals de productafbeelding of CardFaceDB) in
  plaats van de beveiligde hoofdpagina.
- Na het bijwerken van een model: draai `--force` om de nieuwe bronstand als
  basis vast te leggen en controleer met `--force --dry-run` dat er geen
  valse meldingen meer zijn.
