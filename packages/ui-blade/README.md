# `@boekhouder/ui-blade` — immersieve standaardcomponenten voor CSS, JavaScript en Blade

**Status:** `GESCHREVEN` (UI-PORT-1 in boekhouderv3, besluit operator 14-12-2026). De inhoud is overgenomen uit een bestaande port
en voor dit pakket host-neutraal gemaakt; in deze repository is niets ervan getest, gebouwd of in een browser
bekeken (zie *Verificatie*).

Dit pakket is een port van de **standaardvarianten** van de immersieve componenten uit de componentcatalogus naar
gewone CSS, vanilla JavaScript (ES-modules) en anonieme Laravel Blade-componenten. Het heeft geen
runtime-afhankelijkheden: geen React, geen Alpine, geen Tailwind en geen build-stap. Het is bedoeld voor een
toepassing die geen React gebruikt, zoals een Laravel-site met Blade.

`packages/ui` (React) blijft de bron van waarheid voor de componenten; dit pakket is een port ervan.

**In DecaUI.** Dit pakket volgt de componentcatalogus van boekhouderv3 op de stand van 14-12-2026. De kopie van de
catalogus in DecaUI is ouder; voor de componenten van dit pakket is de standaard in `keuze.json` gelijk (vergeleken op
14-12-2026). Het pakket valt onder de licentie van DecaUI ([`LICENSE.md`](../../LICENSE.md)).

## Herkomst

- **Ontwerp:** de immersieve varianten in [`tools/componenten/immersief/`](../../tools/componenten/immersief/README.md)
  en per component de keuze onder `standaard` in
  [`keuze.json`](../../tools/componenten/immersief/keuze.json), met de regels van
  [`docs/IMMERSIEF-BEELDTAAL.md`](../../docs/IMMERSIEF-BEELDTAAL.md) en het themacontract van
  [`docs/THEMA-IMMERSIEF-FO.md`](../../docs/THEMA-IMMERSIEF-FO.md) §3.
- **Code:** een port van die varianten die in een Laravel-site is gebouwd en daar is gecontroleerd (zie
  *Verificatie*). Die port is hier overgenomen op de stand van 14-12-2026 en host-neutraal gemaakt (zie *Wat is
  aangepast*). Het commentaar in de CSS-, JavaScript- en Blade-bestanden is Engels gebleven zoals in de bron, zodat een
  vergelijking met de bron leesbaar blijft.

## Inhoud

| Map | Inhoud |
|---|---|
| `css/` | `tokens.css` (het tokencontract met neutrale standaardwaarden), één bestand per component, `blade.css` (opmaak die alleen de Blade-componenten nodig hebben) en `index.css` (alles in één import) |
| `js/` | Eén module per component met gedrag, `basis.js` (gedeelde hulpfuncties), `teksten.js` (Nederlandse standaardteksten en een melder voor een live region) en `index.js` (alles in één import, met `initImmersief()`) |
| `views/components/` | Anonieme Blade-componenten: `schakelaar`, `selectievakje`, `keuzerondje`, `voortgangsbalk` |
| `voorbeeld/adapter.css` | Voorbeeld van een adapter van de host: tokens op de eigen kleuren en eigen markup op een component |

## Componenten en varianten

Per catalogus-id: welk bestand het port, welke variant het implementeert en wat `keuze.json` als standaard noemt.
*Afwijking* betekent dat de port niet precies de standaard van `keuze.json` volgt; dat is zo overgenomen uit de bron
en staat hieronder als open punt.

| Catalogus-id | Bestand(en) | Geporte variant | Standaard in `keuze.json` | Opmerking |
|---|---|---|---|---|
| `actiedialoog` | `css/actiedialoog.css`, `js/actiedialoog.js` | Venster uit zijn knop | Venster uit zijn knop | Native `<dialog>`; op een telefoon een onderblad |
| `dialoog` | `css/actiedialoog.css` | Schalen vanuit de knop | Schalen vanuit de knop | Alleen via het bevestigingsvenster; het accent *Gestapelde vensters* is niet geport |
| `uitklapper`, `uitklapkop` | `css/uitklapper.css` | Zachte hoogte | Zachte hoogte | Op `<details data-im-uitklapper>` |
| `meer-uitleg` | `css/uitklapper.css` | Pijltje dat meedraait | Pijltje dat meedraait | |
| `tijdlijn` | `css/uitklapper.css` | details klappen uit met de uitklapper | Uitklapbare details | Het broncommentaar noemt de variant *Pijltje dat meedraait*; het gedrag is dat van de uitklapper |
| `laadindicator` | `css/laadindicator.css` | Zachte staart | Zachte staart | |
| `voortgangsbalk` | `css/voortgangsbalk.css`, Blade `voortgangsbalk` | Aandacht bij bijna vol | Aandacht bij bijna vol | |
| `menu` | `css/menu.css` | Ontvouwen vanuit de knop | Ontvouwen vanuit de knop | Zonder het getrapt binnenkomen van de items (budgetregel 10) |
| `gebruikersmenu` | `css/menu.css` | Ontvouwen vanuit de initiaal | Ontvouwen vanuit de initiaal | |
| `toast` | `css/toast.css`, `js/toast.js` | Stapel met diepte | Stapel met diepte | |
| `kopieerknop` | `css/kopieerknop.css`, `js/kopieerknop.js` | Vinkje tekenen | Vinkje tekenen | |
| `bewaarstatus` | `css/bewaarstatus.css`, `js/bewaarstatus.js` | Stand vloeit over | Stand vloeit over | Het accent *Vinkje na opslaan* is niet geport |
| `broodkruimels` | `css/broodkruimels.css` | Groeiende lijn | Groeiende lijn | |
| `themakiezer` | `css/themakiezer.css` | Stip groeit | Stip groeit | |
| `sla-over-link` | `css/sla-over-link.css` | Dubbele focusring | Dubbele focusring | |
| `bovenbalk` | `css/bovenbalk.css`, `js/bovenbalk.js` | Glas bij scrollen | Glas bij scrollen | |
| `paginakop` | `css/bovenbalk.css`, `js/bovenbalk.js` | Kop die bij scrollen loskomt | Kop die bij scrollen loskomt | Hetzelfde mechanisme als de bovenbalk |
| `stapper` | `css/stapper.css` | Vloeiende verbindingslijn | Vloeiende verbindingslijn | |
| `reactiedraad` | `css/reactiedraad.css` | Antwoordveld klapt uit | Antwoordveld klapt uit | |
| `knop` | `css/knop.css` | Fysieke druk | Fysieke druk | Het accent *Zwevende primaire actie* is niet geport |
| `kaart` | `css/kaart.css` | Hoogteniveaus | Hoogteniveaus | |
| `invoerveld` | `css/invoerveld.css` | Groeiende onderlijn | Groeiende onderlijn | |
| `tabbladen` | `css/tabbladen.css` | Glijdende pil | **Glijdende onderstreping** | **Afwijking** |
| `teller` | `css/teller.css`, `js/teller.js` | Rollend getal | Rollend getal | |
| `grafiek` | `css/groei.css`, `js/groei.js` | Groeiende staven | Groeiende staven | |
| `beoordeling` | `css/groei.css`, `js/groei.js` | vulling groeit eenmaal (geen catalogusvariant) | **Woord bij de score** | **Afwijking** |
| `kerncijfer` | `js/kerncijfer.js` | optellen bij het eerste tonen (het *gelijktrekken* van de standaard) | **Tegels die optillen** | **Gedeeltelijk:** het optillen zelf zit niet in `kerncijfer`; `css/kaart.css` kan het leveren |
| `takenlijst` | `css/takenlijst.css` | Afvinken met getekend vinkje | Afvinken met getekend vinkje | |
| `melding` | `css/melding.css`, `js/melding.js` | het accent *Succes met vonkjes* | Stil bijwerkend | **Gedeeltelijk:** alleen het accent is geport, de standaard niet |
| `schakelaar` | `css/schakelaar.css`, Blade `schakelaar` | Standtekst die meeschuift | Standtekst die meeschuift | |
| `selectievakje` | `css/selectievakje.css`, Blade `selectievakje` | Tekenend vinkje | Tekenend vinkje | |
| `keuzerondjes` | `css/keuzerondje.css`, Blade `keuzerondje` | de punt van *Tegels met vinkpunt* | Tegels met vinkpunt | **Gedeeltelijk:** alleen de punt in het native rondje, niet de tegels |
| `keuzekaarten` | `css/keuzekaarten.css` | Vinkje dat zich tekent | Vinkje dat zich tekent | Het accent *Gekozen kaart naar voren* is niet geport |
| `chip` | `css/chip.css` | Vinkje dat inspringt | Vinkje dat inspringt | |
| `tabel` | `css/tabel.css` | Rij en kolom lichten op | Rij en kolom lichten op | **Gedeeltelijk:** alleen de kolom; de host tint de rij zelf |

De markup die elk component verwacht (klassen `im-*` en attributen `data-im-*`) staat bovenaan in het
CSS-bestand van dat component.

## Installeren in een Laravel-toepassing

Het pakket is een npm-workspacepakket zonder build-stap. Een Laravel-toepassing buiten deze repository kopieert de map
of neemt hem op als afhankelijkheid; de paden hieronder gaan uit van `node_modules/@boekhouder/ui-blade`.

**1. CSS.** Laad de componenten en daarna de eigen adapter, bijvoorbeeld in `resources/css/app.css` (Vite):

```css
@import '@boekhouder/ui-blade/css/index.css';
@import './immersief-adapter.css'; /* eigen kopie van voorbeeld/adapter.css */
```

Wie maar een paar componenten nodig heeft, importeert `css/tokens.css` en alleen die bestanden.
`kaart.css`, `keuzerondje.css` en `selectievakje.css` zetten hun maat en vorm in de cascadelaag `components`, zodat
hulpklassen van de host (bijvoorbeeld Tailwind) winnen. Gewone CSS van de host zonder laag wint daar altijd van.

**2. JavaScript.** Eén aanroep na het laden van de pagina, met de teksten van de host:

```js
import { initImmersief } from '@boekhouder/ui-blade';

initImmersief({
    teksten: { bevestigTitel: 'Are you sure?', bevestig: 'Confirm', annuleer: 'Cancel' }, // optioneel
    actiedialoog: { knopKlasse: 'knop', bevestigKlasse: 'knop knop-primair', gevaarKlasse: 'knop knop-gevaar' },
});
```

`initImmersief()` koppelt het bevestigingsvenster (`data-im-bevestig` op een formulier of verzendknop), de
kopieerknop (`data-im-kopieer`, `data-im-kopieer-doel`), de bovenbalk, de teller, de groei, het kerncijfer en het accent
van de melding. De toaststapel vraagt markup of een gebeurtenis van de host: roep zelf `adopteer(element, …)` aan voor
een melding die de server in de pagina zette, of `toon(tekst, …)` voor een nieuwe. Elke module is ook los te importeren
(`@boekhouder/ui-blade/js/toast.js`).

Voor de kopieerknop hoort er één live region in de pagina te staan vóór er iets gemeld wordt, bijvoorbeeld
`<div data-im-melder aria-live="polite" class="im-sr-only"></div>`; geef met de optie `meld` een eigen melder mee als
de host er al een heeft.

**3. Blade.** Registreer de componentenmap als anonieme componenten, bijvoorbeeld in `AppServiceProvider::boot()`:

```php
use Illuminate\Support\Facades\Blade;

Blade::anonymousComponentPath(base_path('node_modules/@boekhouder/ui-blade/views/components'), 'im');
```

Daarna: `<x-im::schakelaar name="nieuwsbrief" aria-label="Nieuwsbrief" />`. Zonder voorvoegsel (tweede argument
weglaten) heten ze `<x-schakelaar>`; let dan op botsingen met eigen componenten. Wie de sjablonen wil aanpassen,
kopieert ze naar `resources/views/components/` van de toepassing; dan horen latere wijzigingen in dit pakket met de
hand te worden overgenomen.

**4. Paginaovergangen (optioneel).** `tabbladen` en `stapper` met `data-im-vloei` gebruiken view transitions tussen
pagina's. Die werken pas als de host ze zelf aanzet met `@view-transition { navigation: auto; }` (bij voorkeur binnen
`@media (prefers-reduced-motion: no-preference)`). Het pakket doet dat niet, omdat het elke paginanavigatie van de host
raakt. Zonder die regel wisselt de markering zonder beweging.

## Blade-componenten

| Component | Props | Opmerking |
|---|---|---|
| `schakelaar` | `name`, `value` (`'1'`), `offValue`, `checked`, `as` (`checkbox` of `button`), `type` (`submit`), `on` (`'Aan'`), `off` (`'Uit'`), `state` | Overige attributen gaan naar de invoer of de knop. Geef de naam met `aria-label` of `aria-labelledby`. Een vorige invoer na een validatiefout (`old()`) vult de host zelf in via `checked` |
| `selectievakje` | `checked`, `labelClass` (`'im-keuzelabel'`) | Alle attributen gaan naar de native checkbox; met een slot komt er een label omheen |
| `keuzerondje` | `checked`, `labelClass` (`'im-keuzelabel'`) | Idem voor de native radio |
| `voortgangsbalk` | `percent`, `label`, `tone` (`primary`, `success`, `gold`, `accent`, `citrus`), `srLabel`, `labelledby`, `valueText`, `fallbackLabel` (`'Voortgang'`), `track`, `height`, `attention` | In de bron heette dit component `progress-bar` |

De standaardteksten (`Aan`, `Uit`, `Voortgang`) zijn Nederlands; een host met een andere taal geeft ze als prop mee.

## Het tokencontract

Elk componentbestand gebruikt alleen tokens `--immersie-*`; geen bestand noemt een kleur van de host. `css/tokens.css`
geeft elk token een neutrale standaardwaarde: de lichte waarden van `@boekhouder/ui`
([`packages/ui/src/tokens.css`](../ui/src/tokens.css), gelezen op 14-12-2026). Er is geen donkere standaard. De host
legt de tokens in zijn adapter op zijn eigen semantische kleuren, zodat zijn eigen thema's (licht, donker, hoog
contrast) de componenten meenemen; zie `voorbeeld/adapter.css`.

| Groep | Tokens |
|---|---|
| Accent | `--immersie-accent-1`, `-accent-2`, `-accent-3`, `-op-accent`, `-accent-zacht` |
| Vlakken en tekst | `--immersie-pagina`, `-vlak`, `-vlak-verzonken`, `-tekst`, `-tekst-zacht` |
| Lijnen en randen | `--immersie-lijn`, `-rand-sterk`, `-rand-vorm` (rand van een bedieningselement, minstens 3:1, WCAG 1.4.11) |
| Bedieningselementen | `--immersie-schakelaar-knop`, `-focus`, `-tabel-tint`, `-sluier` |
| Vullingen van balken | `--immersie-vulling-primair`, `-vulling-succes`, `-vulling-goud`, `-vulling-accent`, `-vulling-citrus` |
| Status | `--immersie-succes`, `-succes-zacht`, `-fout`, `-fout-zacht`, `-aandacht` |
| Toast | `--immersie-toast-vlak`, `-toast-tekst` |
| Vorm | `--immersie-straal`, `-straal-klein` |
| Hoogte | `--immersie-niveau-1` (rust) t/m `-niveau-4` (venster); onder `forced-colors` geen schaduw |
| Tijd | `--immersie-duur-reactie` (140 ms), `-duur-overlay` (240 ms), `-duur-inhoud` (600 ms), `-verloop` |

`--immersie-accent-1` t/m `-3` en `--immersie-op-accent` betekenen hetzelfde als in `@boekhouder/ui`
(THEMA-IMMERSIEF-FO §3.2). Het neutrale lijntoken heet hier `--immersie-lijn`: in de bron heette het
`--immersie-rand`, maar `@boekhouder/ui` gebruikt die naam voor een decoratieve accentrand. De tokens
`--immersie-gloed` en `--immersie-schaduw` van de bron gebruikte geen enkel component; ze zijn weggelaten, omdat ze in
`@boekhouder/ui` iets anders betekenen. Zo kunnen beide stylesheets in één pagina staan zonder dat de ene de andere
breekt.

Het contrast van de standaardwaarden en van de voorbeeldadapter is voor dit pakket **niet gemeten** (`ONBEKEND`). Een
host meet het in zijn eigen thema's (WCAG 1.4.3 en 1.4.11) voordat hij het pakket gebruikt.

## Het bewegingsbudget

Het pakket volgt de regels van [`IMMERSIEF-BEELDTAAL.md`](../../docs/IMMERSIEF-BEELDTAAL.md) §4 en §5:

- **Hoogstens één effect per element per handeling** (regel 1); reacties 100–200 ms, overlays en uitklappen 200–300 ms,
  inhoud die verschijnt samen hoogstens 600 ms (regel 6, de tijdtokens).
- **Niets volgt de aanwijzer** (regel 8): geen lichtvlek, kanteling of magneet.
- **Eindeloze beweging alleen voor bezig** (regel 4): alleen `laadindicator` draait, en alleen zolang hij in de pagina
  staat.
- **Beweging zonder handeling alleen bij het eerste tonen** (regel 5): `groei` en `kerncijfer` spelen niet op een
  pagina die vanaf dezelfde route is bereikt (filteren, sorteren, bladeren; `zelfdeRoute()` in `js/basis.js`), en
  `markeerZelfdeRoute()` zet dan `.im-zelfde-route` op `<html>`, zodat ook de voortgangsbalk niet opnieuw groeit.
  `kerncijfer` telt alleen gehele getallen vanaf 10 op, alleen in het eerste beeld en alleen vóór de eerste weergave;
  een bedrag telt nooit op (regel 9) en de exacte waarde staat altijd voorleesbaar in de tekst.
- **Vaak gebruikte elementen bewegen subtiel** (regel 10): het menu ontvouwt zonder getrapte items.
- **Hoogstens één decoratief effect, alleen op een plek met niveau *Rijk*** (regel 3, §5): het enige decoratieve effect
  is het accent van `melding` (*Succes met vonkjes*). `initMelding()` speelt alleen het eerste element per pagina, en
  met de optie `wacht` kan de host het laten wachten tot een andere overlay weg is. Dat het alleen op een plek met
  niveau *Rijk* staat (een echte afronding), bepaalt de host.

**Vastgelegde uitzonderingen op regel 12** (alleen `transform`, `opacity`, `filter` of een `@property`-waarde beweegt).
Deze staan in het commentaar of de opzet van de bron en zijn zo overgenomen; een besluit van de operator dat ze
toestaat, is er niet:

| Component | Wat beweegt | Waarom |
|---|---|---|
| `invoerveld` | `background-size` van de onderlijn | Een `<input>` heeft geen pseudo-element, dus geen `transform` op een aparte lijn (broncommentaar in `css/invoerveld.css`) |
| `uitklapper` | `block-size` via `interpolate-size` en `::details-content` | De familie *uitklappen* vraagt hoogte en doorzichtigheid in één beweging; zonder ondersteuning opent het direct |
| `keuzekaarten`, `takenlijst`, `kopieerknop` | `stroke-dashoffset` van het vinkje | Het vinkje tekent zich (familie *selecteren* en *geslaagd*); het pad is kort en de beweging duurt hoogstens 200 ms |

`selectievakje` tekent zijn vinkje via de geregistreerde eigenschap `--im-teken` (`@property`) en valt dus binnen
regel 12.

## Minder beweging

Onder `prefers-reduced-motion: reduce` staat elk component direct in zijn eindtoestand: animaties en overgangen staan
in `@media (prefers-reduced-motion: no-preference)` of worden onder `reduce` uitgezet, en de modules `groei`,
`kerncijfer`, `melding` en `teller` doen dan niets. De laadindicator staat dan stil; de toestand *bezig* staat ook als
tekst in de knop. Geen informatie hangt alleen aan beweging (regel 11). Onder `forced-colors` vallen de schaduwen weg
en tonen de native invoervelden hun eigen vorm.

De bron vertrouwde voor `broodkruimels`, `kopieerknop`, `themakiezer`, `toast` en de pijl van `uitklapper` op een
algemene regel van de host die alle overgangen onder `reduce` uitzet. Dit pakket heeft die regel niet; daarom staat
in die vijf bestanden nu een eigen blok `prefers-reduced-motion: reduce`.

## Wat is aangepast ten opzichte van de bron

- **Teksten:** geen module leest de paginataal of een vertaalhulp. `js/teksten.js` levert de Nederlandse
  standaardteksten; de host geeft eigen teksten mee. De bron had een eigen tekstenmodule met Nederlands en Engels en
  een melder op het attribuut van de site; die is vervangen door `standaardTeksten` en `maakMelder()`.
- **Imports:** de modules importeren elkaar met de extensie `.js`, zodat ze ook zonder bundler als ES-modules laden.
- **Blade:** de vertaalhulp `__('Voortgang')` is vervangen door de prop `fallbackLabel`; de Tailwind-klassen van de
  bron (label om een keuzeveld, kop boven de voortgangsbalk, `sr-only`) zijn vervangen door klassen uit `css/blade.css`
  (`im-keuzelabel`, `im-voortgangsbalk-kop`, `-label`, `-waarde`, `im-sr-only`); `progress-bar` heet `voortgangsbalk`,
  krijgt de prop `attention` (voor `.is-aandacht`) en gebruikt het id-voorvoegsel `im-voortgang-`. Het getal naast de
  naam van de balk is 12 px in plaats van 10 px.
- **Kerncijfer:** de standaardklasse voor de voorleesbare waarde is `im-sr-only` in plaats van `sr-only`.
- **Adapter:** de site-adapter van de bron (koppelingen van eigen klassen, de kleuren van de site, een tweede huid)
  is niet overgenomen; `voorbeeld/adapter.css` toont dezelfde soort koppelingen met verzonnen klassen van een host. De
  regel die op een pagina van dezelfde route de voortgangsbalk stil zet, stond in de adapter van de bron en staat nu in
  `css/voortgangsbalk.css`.
- **Tokens:** zie *Het tokencontract* (`--immersie-lijn`, weggelaten tokens, neutrale standaardwaarden).
- **Minder beweging:** zie hierboven.

## Wat niet is geport

- Alle andere componenten van de catalogus en alle accenten behalve *Succes met vonkjes*.
- De standaardvarianten van `tabbladen` (*Glijdende onderstreping*), `beoordeling` (*Woord bij de score*),
  `melding` (*Stil bijwerkend*) en het optillen van `kerncijfer` (*Tegels die optillen*): zie de tabel.
- `trendlijn`: de bron gebruikte alleen de wissel van `bewaarstatus` bij het wisselen van bereik; de standaard
  *Rustig met focusrand* is niet geport.
- De gedragscontrole van de bron (een Playwright-script met een vaste testpagina). Die hangt aan de gebouwde
  bundel en de componenten van de site en is daarom niet overgenomen; dit pakket heeft nog geen eigen test.
- Blade-componenten voor de componenten die alleen klassen of attributen vragen (knop, kaart, menu, toast enzovoort):
  die zet de host op zijn eigen markup.

## Verificatie

- **In DecaUI:** tests, build en browsercontrole: `NOT EXECUTED`. Er is geen testsuite voor dit pakket.
- **Bij het maken van het pakket (14-12-2026):** `node --check` op elk JavaScript-bestand en een import van
  `js/index.js` in Node (alle exports aanwezig); de vier Blade-sjablonen zijn met de Blade-compiler van Laravel
  gecompileerd, met `php -l` gecontroleerd en met voorbeeldprops weergegeven. Dat is een syntax- en weergavecontrole,
  geen gedragstest.
- **In de bronrepository:** daar slaagde de gedragscontrole (47 controles) en de build (exit 0). Dat is **geen** bewijs
  voor dit pakket: de bestanden zijn hier aangepast en draaien hier niet in een browser.

## Open punten

- Een eigen gedragstest voor dit pakket (bevestigingsvenster, toaststapel, kopieerknop, keuzevelden, voortgangsbalk,
  teller), los van een site.
- Een contrastmeting van de standaardtokens en de voorbeeldadapter in licht en donker.
- Besluit over de drie afwijkingen van `keuze.json` (`tabbladen`, `beoordeling`, `kerncijfer`) en over de
  uitzonderingen op budgetregel 12.
