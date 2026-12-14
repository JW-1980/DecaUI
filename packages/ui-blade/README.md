# `@boekhouder/ui-blade` — immersieve standaardcomponenten voor CSS, JavaScript en Blade

**Status:** `GESCHREVEN` (UI-PORT-1 in boekhouderv3, besluit operator 14-12-2026). De inhoud is overgenomen uit een bestaande port,
voor dit pakket host-neutraal gemaakt en aangevuld met de standaardvarianten die daar ontbraken. De eigen
gedragscontrole (`test/`) is bij het maken in Chromium gedraaid; de poorten van deze repository zijn niet gedraaid
(zie *Verificatie*).

Dit pakket is een port van de **standaardvarianten** van de immersieve componenten uit de componentcatalogus naar
gewone CSS, vanilla JavaScript (ES-modules) en anonieme Laravel Blade-componenten. Het heeft geen
runtime-afhankelijkheden: geen React, geen Alpine, geen Tailwind en geen build-stap. Het is bedoeld voor een
toepassing die geen React gebruikt, zoals een Laravel-site met Blade.

`packages/ui` (React) blijft de bron van waarheid voor de componenten; dit pakket is een port ervan.

**In DecaUI.** Dit pakket volgt de componentcatalogus van boekhouderv3 op de stand van 14-12-2026. De kopie van de
catalogus in DecaUI is ouder; voor de componenten van dit pakket is de standaard in `keuze.json` gelijk (vergeleken op
14-12-2026).

## Herkomst

- **Ontwerp:** de immersieve varianten in [`tools/componenten/immersief/`](../../tools/componenten/immersief/README.md)
  en per component de keuze onder `standaard` in
  [`keuze.json`](../../tools/componenten/immersief/keuze.json), met de regels van
  [`docs/IMMERSIEF-BEELDTAAL.md`](../../docs/IMMERSIEF-BEELDTAAL.md) en het themacontract van
  [`docs/THEMA-IMMERSIEF-FO.md`](../../docs/THEMA-IMMERSIEF-FO.md) §3.
- **Code:** een port van die varianten die in een Laravel-site is gebouwd en daar is gecontroleerd (zie
  *Verificatie*). Die port is hier overgenomen op de stand van 14-12-2026 en host-neutraal gemaakt (zie *Wat is
  aangepast*). Waar die port afweek van de standaard in `keuze.json`, is de standaard hier alsnog uit de catalogus
  geport (`tabbladen`, `beoordeling`, `kerncijfer`, `melding`, `keuzerondjes`, `tabel`). Het commentaar in de CSS-,
  JavaScript- en Blade-bestanden is Engels, zoals in de bron, zodat een vergelijking met de bron leesbaar blijft.
- **Licentie:** de herkomst is de eigen repositories van de eigenaar (de catalogus van boekhouderv3 en de genoemde
  Laravel-site). DecaUI heeft een eigen [`LICENSE.md`](../../LICENSE.md); of die ook voor dit pakket geldt, is niet
  vastgesteld. `package.json` heeft geen veld `license`; dat veld laat dit pakket bewust open tot de eigenaar de
  licentie bevestigt (zie *Open punten*).

## Inhoud

| Map | Inhoud |
|---|---|
| `css/` | `tokens.css` (het tokencontract met neutrale standaardwaarden), één bestand per component, `blade.css` (opmaak die alleen de Blade-componenten nodig hebben) en `index.css` (alles in één import) |
| `js/` | Elf componentmodules met gedrag (`actiedialoog`, `beoordeling`, `bewaarstatus`, `bovenbalk`, `groei`, `kerncijfer`, `kopieerknop`, `melding`, `tabbladen`, `teller`, `toast`), `basis.js` (gedeelde hulpfuncties, waaronder het koppelen en opruimen), `teksten.js` (Nederlandse standaardteksten en een melder voor een live region) en `index.js` (alles in één import, met `initImmersief()`) |
| `views/components/` | Anonieme Blade-componenten: `schakelaar`, `selectievakje`, `keuzerondje`, `voortgangsbalk` |
| `voorbeeld/adapter.css` | Voorbeeld van een adapter van de host: tokens op de eigen kleuren en eigen markup op een component |
| `test/` | Een vaste proefpagina (`proef.html`) en een gedragscontrole in Chromium (`gedrag.mjs`); geen onderdeel van een CI-pijplijn, zie *Verificatie* |

## Componenten en varianten

Per catalogus-id: welk bestand het port, welke variant het implementeert en wat `keuze.json` als standaard noemt.
Elk id volgt de standaard van `keuze.json`. Waar daarnaast iets anders staat, is dat een variant of accent uit de
catalogus en heet het zo in de kolom *Opmerking*; een accent alleen waar het bewegingsbudget het toelaat (§5 van
`IMMERSIEF-BEELDTAAL.md`). Wat in de bronport geen standaard en geen accent was, is vervallen: de *Glijdende pil* van
`tabbladen` (een andere variant uit de catalogus; een tabbalk krijgt één markering) en de groeiende sterren van
`beoordeling` (geen catalogusvariant).

| Catalogus-id | Bestand(en) | Geporte variant | Standaard in `keuze.json` | Opmerking |
|---|---|---|---|---|
| `actiedialoog` | `css/actiedialoog.css`, `js/actiedialoog.js` | Venster uit zijn knop | Venster uit zijn knop | Native `<dialog>`; op een telefoon een onderblad |
| `dialoog` | `css/actiedialoog.css` | Schalen vanuit de knop | Schalen vanuit de knop | Alleen via het bevestigingsvenster; het accent *Gestapelde vensters* is niet geport |
| `uitklapper`, `uitklapkop` | `css/uitklapper.css` | Zachte hoogte | Zachte hoogte | Op `<details data-im-uitklapper>` |
| `meer-uitleg` | `css/uitklapper.css` | Pijltje dat meedraait | Pijltje dat meedraait | |
| `tijdlijn` | `css/uitklapper.css` | details klappen uit met de uitklapper | Uitklapbare details | Het commentaar in `css/uitklapper.css` noemde de variant eerst *Pijltje dat meedraait* (de variant van `meer-uitleg`); het noemt nu *Uitklapbare details*. Het gedrag is dat van de uitklapper |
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
| `reactiedraad` | `css/reactiedraad.css` | Antwoordveld klapt uit | Antwoordveld klapt uit | De bron schoof het veld met een `transform`; hier hoogte en doorzichtigheid, zoals de standaard. Het accent voor de telefoon is niet geport |
| `knop` | `css/knop.css` | Fysieke druk | Fysieke druk | Indrukken in hoogstens 120 ms (`min(--immersie-duur-reactie, 120ms)`, gelijk aan `keuze.json` en `ui-vue`); de bron gebruikte 90 ms, de catalogus niet (zie *Het bewegingsbudget*). Het accent *Zwevende primaire actie* is niet geport |
| `kaart` | `css/kaart.css` | Hoogteniveaus | Hoogteniveaus | |
| `invoerveld` | `css/invoerveld.css` | Groeiende onderlijn | Groeiende onderlijn | |
| `tabbladen` | `css/tabbladen.css`, `js/tabbladen.js` | Glijdende onderstreping | Glijdende onderstreping | Binnen de pagina met een echte tablist; tussen pagina's via een view transition. De *Glijdende pil* van de bron (een andere catalogusvariant) is vervallen |
| `teller` | `css/teller.css`, `js/teller.js` | Rollend getal | Rollend getal | |
| `grafiek` | `css/groei.css`, `js/groei.js` | Groeiende staven | Groeiende staven | |
| `beoordeling` | `css/beoordeling.css`, `js/beoordeling.js` | Woord bij de score | Woord bij de score | Zonder beweging. De groeiende sterren van de bron (geen catalogusvariant) zijn vervallen |
| `kerncijfer` | `css/kerncijfer.css`, `js/kerncijfer.js` | Tegels die optillen, met het optellen bij het eerste tonen | Tegels die optillen | Het optellen is het *gelijktrekken* van de standaard; wanneer het speelt, staat onder *Installeren*, stap 2. Het accent *Uitgelichte tegel* is niet geport |
| `takenlijst` | `css/takenlijst.css` | Afvinken met getekend vinkje | Afvinken met getekend vinkje | |
| `melding` | `css/melding.css`, `js/melding.js` | Stil bijwerkend (`werkMeldingBij`) en het accent *Succes met vonkjes* (`initMelding`) | Stil bijwerkend | Het accent is het accent van `keuze.json`, alleen bij een echte afronding |
| `schakelaar` | `css/schakelaar.css`, Blade `schakelaar` | Standtekst die meeschuift | Standtekst die meeschuift | |
| `selectievakje` | `css/selectievakje.css`, Blade `selectievakje` | Tekenend vinkje | Tekenend vinkje | |
| `keuzerondjes` | `css/keuzerondje.css`, Blade `keuzerondje` | Tegels met vinkpunt (`.im-keuzetegels`, `.im-keuzetegel`) | Tegels met vinkpunt | In een gewone lijst groeit alleen de punt (het *gelijktrekken* van de standaard) |
| `keuzekaarten` | `css/keuzekaarten.css` | Vinkje dat zich tekent | Vinkje dat zich tekent | Het accent *Gekozen kaart naar voren* is niet geport |
| `chip` | `css/chip.css` | Vinkje dat inspringt | Vinkje dat inspringt | |
| `tabel` | `css/tabel.css` | Rij en kolom lichten op | Rij en kolom lichten op | In een compacte weergave (smaller dan 768 px of zonder muis) kleurt alleen de rij (het *gelijktrekken*) |

De markup die elk component verwacht (klassen `im-*` en attributen `data-im-*`) staat bovenaan in het
CSS-bestand van dat component.

## Installeren in een Laravel-toepassing

Het pakket is een npm-workspacepakket zonder build-stap. Een Laravel-toepassing buiten deze repository kopieert de map
of neemt hem op als afhankelijkheid; de paden hieronder gaan uit van `node_modules/@boekhouder/ui-blade`.

**1. CSS.** Laad de componenten en daarna de eigen adapter, bijvoorbeeld in `resources/css/app.css` (Vite):

```css
@import 'tailwindcss'; /* alleen als de host Tailwind v4 gebruikt: altijd als eerste */
@import '@boekhouder/ui-blade/css/index.css';
@import './immersief-adapter.css'; /* eigen kopie van voorbeeld/adapter.css */
```

Wie maar een paar componenten nodig heeft, importeert `css/tokens.css` en alleen die bestanden.
`kaart.css`, `kerncijfer.css`, `keuzerondje.css` en `selectievakje.css` zetten hun maat en vorm in de cascadelaag
`components`, zodat hulpklassen van de host winnen. Gewone CSS van de host zonder laag wint daar altijd van.

**Volgorde bij Tailwind v4.** `@import 'tailwindcss'` legt de lagen vast in de volgorde `theme`, `base`,
`components`, `utilities`. Importeer dit pakket daarna: de volgorde van de lagen bepaalt de browser bij de eerste
keer dat een laag genoemd wordt. Komt dit pakket eerst, dan staat `components` vóór `base` en overschrijft de
preflight van Tailwind (in `base`) de vormregels van het pakket in `components`. In de goede volgorde winnen de
hulpklassen van Tailwind (`utilities`) van de laagregels van het pakket, en winnen de regels van het pakket zonder
laag van alles wat in een laag staat, ook van de hulpklassen.

**2. JavaScript.** Eén aanroep na het laden van de pagina, met de teksten van de host:

```js
import { initImmersief } from '@boekhouder/ui-blade';

const opruimen = initImmersief({
    teksten: { bevestigTitel: 'Are you sure?', bevestig: 'Confirm', annuleer: 'Cancel' }, // optioneel
    actiedialoog: { knopKlasse: 'knop', bevestigKlasse: 'knop knop-primair', gevaarKlasse: 'knop knop-gevaar' },
});
```

`initImmersief()` koppelt het bevestigingsvenster (`data-im-bevestig` op een formulier of verzendknop), de
kopieerknop (`data-im-kopieer`, `data-im-kopieer-doel`), de bovenbalk, de tabbladen (`data-im-tabbladen`), de
beoordeling (`data-im-beoordeling`), de teller, de groei, het kerncijfer en het accent van de melding, en zet het
label van de sluitknop van de toaststapel op `teksten.meldingSluiten`. De toaststapel vraagt verder markup of een
gebeurtenis van de host: roep zelf `adopteer(element, …)` aan voor een melding die de server in de pagina zette, of
`toon(tekst, …)` voor een nieuwe. Een melding *Stil bijwerkend* werkt de host bij met
`werkMeldingBij(element, { soort, titel, tekst })` zodra hij de uitkomst opnieuw heeft bepaald. Elke module is ook
los te importeren (`@boekhouder/ui-blade/js/toast.js`).

**Opnieuw aanroepen en opruimen.** Elke `init…`-functie koppelt hoogstens één keer per wortel (`document` of een
element): een tweede aanroep op dezelfde wortel voegt geen tweede luisteraar toe, en bij geneste wortels wordt een
formulier één keer gevraagd en een kopieerklik één keer gemeld. Elke `init…`-functie en `initImmersief()` geven een
functie terug die alle luisteraars en observers van die koppeling weer weghaalt; met de optie `signal` (een
`AbortSignal`) gebeurt hetzelfde bij `abort()`. Gebruik dat bij een host die pagina-inhoud wisselt zonder volledige
paginalading (Turbo, Livewire-navigatie, htmx): eerst opruimen, dan opnieuw `initImmersief()`.

**Wat de host zelf in de pagina zet.**
- Voor de kopieerknop één live region die er is vóór er iets gemeld wordt, bijvoorbeeld
  `<div data-im-melder aria-live="polite" class="im-sr-only"></div>`; geef met de optie `meld` een eigen melder mee
  als de host er al een heeft.
- De bewaarstatus (`zetStand()`) en de teller melden niets zelf. Het element van de bewaarstatus en dat van de teller
  (of een houder eromheen die er vanaf het begin staat) krijgen `role="status"` of `aria-live="polite"`, anders hoort
  een schermlezer de nieuwe stand niet.
- Een melding *Stil bijwerkend* is bewust geen live region (anders praat een schermlezer bij elke toets); koppel het
  veld waarin getypt wordt met `aria-describedby` aan de melding als de uitkomst ertoe doet.
- `kerncijfer`: een getal onder het eerste beeld telt op zodra het bijna in beeld schuift. Een getal in het eerste
  beeld telt alleen op als `initKerncijfer` draait vóór de eerste weergave van de pagina; een module-script draait in
  de regel daarna, en dan houdt zo'n getal direct zijn eindwaarde (het valt nooit terug naar nul). Wie ook het eerste
  beeld wil laten optellen, roept `initKerncijfer` aan vanuit een render-blokkerend klassiek script direct na de
  laatste tegel, met een eigen niet-modulebundel van `js/kerncijfer.js`; zo'n bundel levert dit pakket niet.
- `voortgangsbalk` op een pagina van dezelfde route: de klasse `im-zelfde-route` moet op `<html>` staan vóór de balk
  voor het eerst wordt weergegeven (in het antwoord van de server, of met een klein klassiek script in `<head>`).
  `markeerZelfdeRoute()` in een module-script komt te laat; de groei breekt dan af op de eindwaarde.
- `kerncijfer` met een andere taal: geef `taal` mee (`initImmersief({ taal: 'en-US' })`), de taal waarin de server het
  getal schreef. Het scheidingsteken voor duizendtallen komt uit die taal (`Intl.NumberFormat`, `formatToParts`):
  `1.234` bij `nl-NL`, `1,234` bij `en-US`. Een getal met het scheidingsteken van een andere taal blijft staan (bij
  `en-US` kan `1.234` een decimaal getal zijn).
- `beoordeling` die de host met een script wijzigt (een knop *Wissen*, een model van een framework): dan komt er geen
  `change`. Stuur na de wijziging een bubbelende gebeurtenis `im:beoordeling` vanuit de groep, bijvoorbeeld
  `invoer.dispatchEvent(new Event('im:beoordeling', { bubbles: true }))`; het woord en de zin worden dan opnieuw
  geschreven.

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
| `schakelaar` | `name`, `value` (`'1'`), `offValue`, `checked`, `as` (`checkbox` of `button`), `type` (`submit`), `on` (`'Aan'`), `off` (`'Uit'`), `state` | Overige attributen gaan naar de invoer of de knop. Geef de naam met `aria-label` of `aria-labelledby`. Een vorige invoer na een validatiefout (`old()`) vult de host zelf in via `checked`. Met `disabled` wordt ook het verborgen veld van `offValue` uitgeschakeld, zodat een uitgeschakelde schakelaar niets verstuurt. Een naam als lijst (`name="tags[]"`) wordt met `offValue` niet ondersteund: het verborgen veld zou altijd een extra element aan de lijst toevoegen |
| `selectievakje` | `checked`, `labelClass` (`'im-keuzelabel'`) | Alle attributen gaan naar de native checkbox; met een slot komt er een label omheen |
| `keuzerondje` | `checked`, `labelClass` (`'im-keuzelabel'`) | Idem voor de native radio. Met `labelClass="im-keuzetegel"` wordt het een tegel van de standaard; zet de tegels in een `<fieldset class="im-keuzetegels">` |
| `voortgangsbalk` | `percent`, `label`, `tone` (`primary`, `success`, `gold`, `accent`, `citrus`), `srLabel`, `labelledby`, `valueText`, `fallbackLabel` (`'Voortgang'`), `track`, `height`, `attention` | In de bron heette dit component `progress-bar`. `track` moet een kleur zijn (hex, kleurnaam, `var(--naam)` of één kleurfunctie zonder nesting) en `height` een lengte of `var(--naam)`; een andere waarde valt terug op de standaard, zodat er geen eigen CSS in het `style`-attribuut komt. Waarde, vulling, `track` en `height` staan in een inline `style=""`: een pagina met een Content Security Policy moet inline stijlattributen in `style-src` toestaan (`'unsafe-inline'`, of `'unsafe-hashes'` met de hashes), anders toont de balk geen waarde |

De standaardteksten (`Aan`, `Uit`, `Voortgang`) zijn Nederlands; een host met een andere taal geeft ze als prop mee.

## Het tokencontract

Elk componentbestand gebruikt alleen tokens `--immersie-*`; geen bestand noemt een kleur van de host. `css/tokens.css`
geeft elk token een neutrale standaardwaarde. Elke kleurstandaard is de waarde van een lichte rol `--color-*` van
`@boekhouder/ui` ([`packages/ui/src/tokens.css`](../ui/src/tokens.css), gelezen op 14-12-2026), dezelfde rol als in
`voorbeeld/adapter.css`; `--immersie-tabel-tint` en `--immersie-sluier` zijn daaruit gemengd. Vorm, hoogte en tijd
komen uit de bronport. Het zijn dus geen kopieën van de tokens `--immersie-*` van `@boekhouder/ui`, die per thema
verschillen. Er is geen donkere standaard. De host legt de tokens in zijn adapter op zijn eigen semantische kleuren,
zodat zijn eigen thema's (licht, donker, hoog contrast) de componenten meenemen; zie `voorbeeld/adapter.css`.

De standaardwaarden staan in `:where(:root)`, dat geen specificiteit heeft. Laadt een pagina ook de stylesheet van
`@boekhouder/ui`, die `--immersie-accent-1` en `--immersie-op-accent` per thema zet op `:root, [data-immersief]`,
dan winnen die waarden, in welke volgorde de stylesheets ook staan.

| Groep | Tokens |
|---|---|
| Accent | `--immersie-accent-1`, `-op-accent`, `-accent-zacht` |
| Vlakken en tekst | `--immersie-pagina`, `-vlak`, `-vlak-verzonken`, `-tekst`, `-tekst-zacht` |
| Lijnen en randen | `--immersie-lijn` (alleen decoratief), `-rand-sterk`, `-rand-vorm` (rand van een bedieningselement, minstens 3:1, WCAG 1.4.11) |
| Bedieningselementen | `--immersie-schakelaar-knop`, `-focus`, `-tabel-tint`, `-sluier` |
| Vullingen van balken | `--immersie-vulling-primair`, `-vulling-succes`, `-vulling-goud`, `-vulling-accent`, `-vulling-citrus` |
| Status | `--immersie-succes`, `-succes-zacht`, `-fout`, `-fout-zacht`, `-aandacht`, `-aandacht-zacht` |
| Toast | `--immersie-toast-vlak`, `-toast-tekst` |
| Vorm | `--immersie-straal`, `-straal-klein` |
| Hoogte | `--immersie-niveau-1` (rust) t/m `-niveau-4` (venster); onder `forced-colors` geen schaduw |
| Tijd | `--immersie-duur-reactie` (140 ms), `-duur-overlay` (240 ms), `-duur-inhoud` (600 ms), `-verloop` |

`--immersie-accent-1` en `--immersie-op-accent` betekenen hetzelfde als in `@boekhouder/ui` (THEMA-IMMERSIEF-FO §3.2).
`--immersie-accent-2` en `-3` gebruikte geen component; ze zijn weggelaten, net als `--immersie-gloed` en
`--immersie-schaduw` van de bron, die in `@boekhouder/ui` iets anders betekenen. Het neutrale lijntoken heet hier
`--immersie-lijn`: in de bron heette het `--immersie-rand`, maar `@boekhouder/ui` gebruikt die naam voor een
decoratieve accentrand. Zo kunnen beide stylesheets in één pagina staan zonder dat de ene de andere breekt.
`--immersie-aandacht-zacht` is nieuw voor de melding *Stil bijwerkend* (rol `--color-status-aandacht-vlak`).

**Contrast van de standaardwaarden** (WCAG 2.1, relatieve luminantie; berekend op 14-12-2026 uit de waarden in
`css/tokens.css`, voor de mengsels met de `srgb`-menging zoals `color-mix` die doet). Eis: tekst 4,5:1 (1.4.3),
rand en vorm van een bedieningselement en de focusring 3:1 (1.4.11).

| Paar | Contrast |
|---|---|
| `tekst` op `pagina`, `vlak`, `vlak-verzonken` | 15,97 · 17,65 · 14,74 |
| `tekst-zacht` op `pagina`, `vlak`, `vlak-verzonken` | 9,11 · 10,08 · 8,41 |
| `tekst` op `accent-zacht`, `succes-zacht`, `aandacht-zacht`, `fout-zacht` (melding) | 15,72 · 16,90 · 17,17 · 13,78 |
| `tekst` op `tabel-tint` (één laag, twee lagen op het kruispunt, over `vlak`) | 16,30 · 15,58 |
| `op-accent` op `accent-1` | 8,32 |
| `op-accent` op `succes`, `aandacht`, `fout` (teken van de melding) | 5,48 · 5,52 · 6,46 |
| `accent-1` op `accent-zacht` (woord van de beoordeling, gekozen tegel) | 7,34 |
| `fout` op `fout-zacht` · `succes` op `succes-zacht` · `aandacht` op `aandacht-zacht` | 5,00 · 5,21 · 5,33 |
| `toast-tekst` op `toast-vlak` | 13,29 |
| `rand-vorm` op `vlak`, `pagina`, `vlak-verzonken` | 4,45 · 4,02 · 3,71 |
| knop van de schakelaar op het spoor uit (`rand-vorm`) en aan (`accent-1`) | 4,45 · 8,24 |
| `focus` op `pagina`, `vlak` | 5,44 · 6,01 |
| `accent-1` op `pagina`, `vlak` (onderstreping, gevulde ster, rand van een gekozen tegel) | 7,46 · 8,24 |
| vullingen (`vulling-primair`, `-succes`, `-goud`, `-accent`, `-citrus`, `aandacht`) op het spoor `vlak-verzonken` | 6,88 · 4,54 · 4,57 · 5,02 · 4,91 · 4,57 |
| `lijn` op `vlak`, `pagina` | 1,38 · 1,25: alleen decoratief (rand van een venster, kaart of tegel, lijn onder de tabbladen), nooit de enige aanwijzing van een bedieningselement |

Gemeten zijn de tokenparen, niet elke pagina: een host die eigen kleuren zet, meet opnieuw. Het contrast van de
voorbeeldadapter (`voorbeeld/adapter.css`) in licht en donker is **niet gemeten** (`ONBEKEND`).

## Het bewegingsbudget

Het pakket volgt de regels van [`IMMERSIEF-BEELDTAAL.md`](../../docs/IMMERSIEF-BEELDTAAL.md) §4 en §5:

- **Hoogstens één effect per element per handeling** (regel 1); reacties 100–200 ms, overlays en uitklappen 200–300 ms,
  inhoud die verschijnt samen hoogstens 600 ms (regel 6, de tijdtokens). De onderstreping van `tabbladen` rekt eerst
  over het oude en het nieuwe tabblad en krimpt dan naar het nieuwe: één beweging in twee stappen van
  `--immersie-duur-reactie`, samen 280 ms. `knop` drukt in met `min(--immersie-duur-reactie, 120ms)`: de bron gebruikte 90 ms,
  onder de ondergrens. De catalogus zelf gebruikt geen 90 ms: het *gelijktrekken* in `keuze.json` noemt 120 ms (zoals
  `.anim-druk`), en de variant in `tools/componenten/immersief/diepte/knop.mjs` drukt in 60 ms in en veert in 250 ms
  terug. Die 60 ms van de catalogusbron valt ook onder regel 6; dit pakket volgt het token.
- **Niets volgt de aanwijzer** (regel 8): geen lichtvlek, kanteling of magneet. Het voorbeeld van een score bij
  aanwijzen in `beoordeling` is een kleur, geen beweging.
- **Eindeloze beweging alleen voor bezig** (regel 4): alleen `laadindicator` draait, en alleen zolang hij in de pagina
  staat.
- **Beweging zonder handeling alleen bij het eerste tonen** (regel 5): `groei`, `kerncijfer` en de voortgangsbalk
  spelen niet op een pagina die vanaf dezelfde route is bereikt (filteren, sorteren, bladeren; `zelfdeRoute()` in
  `js/basis.js`). De voortgangsbalk groeit eenmaal met `@starting-style` (binnen `prefers-reduced-motion:
  no-preference`); `.im-zelfde-route` op `<html>` zet die overgang uit (zie *Installeren*, stap 2). `kerncijfer`
  telt alleen gehele getallen vanaf 10 op en nooit een getal dat al zichtbaar was; een bedrag telt nooit op (regel 9)
  en de exacte waarde staat altijd voorleesbaar in de tekst. `tabel` kleurt zonder cascade bij laden of filteren.
- **Vaak gebruikte elementen bewegen subtiel** (regel 10): het menu ontvouwt zonder getrapte items.
- **Hoogstens één decoratief effect, alleen op een plek met niveau *Rijk*** (regel 3, §5): het enige decoratieve effect
  is het accent van `melding` (*Succes met vonkjes*). `initMelding()` speelt alleen het eerste element per pagina, en
  met de optie `wacht` kan de host het laten wachten tot een andere overlay weg is. Dat het alleen op een plek met
  niveau *Rijk* staat (een echte afronding), bepaalt de host.

**Regel 12** (alleen `transform`, `opacity`, `filter` of een `@property`-waarde beweegt). Binnen de regel vallen onder
meer het vinkje van `selectievakje` (`--im-teken`) en de kleuren van de melding *Stil bijwerkend*
(`--im-melding-toon`, `--im-melding-vlak`): beide zijn geregistreerde eigenschappen (`@property`). Een rand of kleur
die bij een keuze verandert (`keuzerondjes`, `kerncijfer`, `beoordeling`, `tabel`), verandert direct, zonder
overgang. De volgende uitzonderingen staan in het commentaar of de opzet van de bron of volgen uit de view transitions
van de catalogus; een besluit van de operator dat ze toestaat, is er niet (zie *Open punten*):

| Component | Wat beweegt | Waar | Waarom |
|---|---|---|---|
| `invoerveld` | `background-size` van de onderlijn | `css/invoerveld.css` | Een `<input>` heeft geen pseudo-element, dus geen `transform` op een aparte lijn |
| `uitklapper` | `block-size` via `interpolate-size` en `::details-content`, met `content-visibility` en `overflow` als discrete overgang (`allow-discrete`) | `css/uitklapper.css` | De familie *uitklappen* vraagt hoogte en doorzichtigheid in één beweging; `content-visibility` en `overflow` springen om aan het begin of einde zodat de inhoud tijdens de beweging geknipt blijft. Zonder ondersteuning opent het direct |
| `reactiedraad` | `height` met `overflow` als discrete overgang | `css/reactiedraad.css` | Zelfde familie als de uitklapper; een `transform` kan een formulier niet openen zonder de tekst te persen. Zonder ondersteuning of met minder beweging verschijnt het alleen |
| `keuzekaarten`, `takenlijst`, `kopieerknop` | `stroke-dashoffset` van het vinkje | `css/keuzekaarten.css`, `css/takenlijst.css`, `css/kopieerknop.css` | Het vinkje tekent zich (familie *selecteren* en *geslaagd*); het pad is kort en de beweging duurt hoogstens 200 ms |
| `tabbladen` (links naar pagina's), `stapper` met `data-im-vloei` | `::view-transition-group`: de browser animeert positie én `width`/`height` van de groep | `css/tabbladen.css` (blok `::view-transition-group(im-tab-streep)`), `css/stapper.css` (blok `::view-transition-group(im-stapper-lijn)`) | Een view transition tussen pagina's verschuift de markering van haar oude naar haar nieuwe plek; de browser kiest zelf de geanimeerde eigenschappen. Alleen als de host view transitions aanzet (stap 4) |

## Minder beweging

Onder `prefers-reduced-motion: reduce` staat elk component direct in zijn eindtoestand: animaties en overgangen staan
in `@media (prefers-reduced-motion: no-preference)` of worden onder `reduce` uitgezet, en de modules `groei`,
`kerncijfer`, het accent van `melding` en `teller` doen dan niets. De onderstreping van `tabbladen` springt direct naar
haar plek, de voortgangsbalk staat direct op zijn waarde en een tegel van `kerncijfer` tilt niet op (de schaduw en de
rand tonen nog waar de aanwijzer is). De laadindicator staat dan stil; de toestand *bezig* staat ook als
tekst in de knop. Geen informatie hangt alleen aan beweging (regel 11). Onder `forced-colors` vallen de schaduwen weg
en tonen de native invoervelden hun eigen vorm.

De bron vertrouwde voor `broodkruimels`, `kopieerknop`, `themakiezer`, `toast` en de pijl van `uitklapper` op een
algemene regel van de host die alle overgangen onder `reduce` uitzet. Dit pakket heeft die regel niet; daarom staat
in die vijf bestanden nu een eigen blok `prefers-reduced-motion: reduce`.

## Wat is aangepast ten opzichte van de bron

- **Teksten:** geen module leest de paginataal of een vertaalhulp. `js/teksten.js` levert de Nederlandse
  standaardteksten; de host geeft eigen teksten mee. De bron had een eigen tekstenmodule met Nederlands en Engels en
  een melder op het attribuut van de site; die is vervangen door `standaardTeksten` en `maakMelder()`. Het label van
  de sluitknop van de toast komt uit `standaardTeksten.meldingSluiten` (`stelToastIn()`), niet meer uit een vaste tekst
  in `js/toast.js`.
- **Imports:** de modules importeren elkaar met de extensie `.js`, zodat ze ook zonder bundler als ES-modules laden.
- **Koppelen en opruimen:** in de bron voegde elke aanroep van een `init…`-functie een nieuwe luisteraar toe, met een
  eigen administratie van bevestigde formulieren. Twee keer `initImmersief()` maakte daardoor een formulier met
  `data-im-bevestig` onverzendbaar (elke luisteraar vroeg opnieuw) en liet de kopieerknop twee keer melden. Nu koppelt
  elke functie één keer per wortel, delen alle wortels één administratie, en geeft elke functie een opruimfunctie
  terug (zie *Installeren*, stap 2).
- **Standaardvarianten:** `tabbladen`, `beoordeling`, `kerncijfer`, `melding`, `keuzerondjes` en `tabel` volgen nu de
  standaard van `keuze.json` (zie de tabel); de glijdende pil en de groeiende sterren van de bron zijn vervallen.
- **Blade:** de vertaalhulp `__('Voortgang')` is vervangen door de prop `fallbackLabel`; de Tailwind-klassen van de
  bron (label om een keuzeveld, kop boven de voortgangsbalk, `sr-only`) zijn vervangen door klassen uit `css/blade.css`
  (`im-keuzelabel`, `im-voortgangsbalk-kop`, `-label`, `-waarde`, `im-sr-only`); `progress-bar` heet `voortgangsbalk`,
  krijgt de prop `attention` (voor `.is-aandacht`), controleert `track` en `height` voordat ze in `style` komen en
  gebruikt het id-voorvoegsel `im-voortgang-`. Het getal naast de naam van de balk is 12 px in plaats van 10 px. De
  `schakelaar` schakelt het verborgen veld van `offValue` mee uit.
- **Voortgangsbalk:** groeit nu echt eenmaal (`@starting-style`); in de bron stond de vulling bij het laden direct op
  haar waarde, terwijl het commentaar zei dat ze eenmaal groeide.
- **Kerncijfer:** telt nu ook een getal onder het eerste beeld op (bij naderen); de standaardklasse voor de
  voorleesbare waarde is `im-sr-only` in plaats van `sr-only`. Het scheidingsteken voor duizendtallen volgt `taal`;
  eerst las het altijd de Nederlandse punt.
- **Keuzetegels:** het rondje staat in de hoek rechtsboven van de tegel. Eerst won de regel van het rondje
  (`position: relative`, specificiteit 0,3,1 door haar `:is()`-lijst) en stond het rondje in de tekst; de regel van de
  tegel staat nu buiten de cascadelaag met de klasse van de tegel driemaal.
- **Beoordeling:** luistert ook naar de gebeurtenis `im:beoordeling` (zie *Installeren*).
- **Reactiedraad:** klapt nu uit met hoogte en doorzichtigheid, zoals de standaard en `packages/ui-vue`; eerst met
  `transform`.
- **Adapter:** de site-adapter van de bron (koppelingen van eigen klassen, de kleuren van de site, een tweede huid)
  is niet overgenomen; `voorbeeld/adapter.css` toont dezelfde soort koppelingen met verzonnen klassen van een host. De
  regel die op een pagina van dezelfde route de voortgangsbalk stil zet, stond in de adapter van de bron en staat nu in
  `css/voortgangsbalk.css`.
- **Tokens:** zie *Het tokencontract* (`--immersie-lijn`, `:where(:root)`, weggelaten en nieuwe tokens).
- **Minder beweging:** zie hierboven.

## Wat niet is geport

- Alle andere componenten van de catalogus en alle accenten behalve *Succes met vonkjes*; per component staat in de
  tabel welk accent ontbreekt.
- `trendlijn`: de bron gebruikte alleen de wissel van `bewaarstatus` bij het wisselen van bereik; de standaard
  *Rustig met focusrand* is niet geport.
- De gedragscontrole van de bron (een Playwright-script dat aan de gebouwde bundel en de componenten van de site hangt);
  dit pakket heeft een eigen controle in `test/`.
- Blade-componenten voor de componenten die alleen klassen of attributen vragen (knop, kaart, menu, toast enzovoort):
  die zet de host op zijn eigen markup.

## Verificatie

**Gedragscontrole in het pakket** (`test/gedrag.mjs` op `test/proef.html`). Zij staat in geen CI-pijplijn en het
pakket heeft Playwright niet als afhankelijkheid: wie haar draait, wijst zelf een Playwright-installatie aan.

```sh
PLAYWRIGHT_MODULE=/pad/naar/node_modules/playwright/index.mjs CHROME_PAD=/usr/bin/google-chrome \
  node packages/ui-blade/test/gedrag.mjs
```

Het script serveert de pakketmap op `127.0.0.1` en controleert in Chromium: een dubbele `initImmersief()` voegt geen
luisteraars toe en het opruimen (ook via `AbortSignal`) haalt ze allemaal weg; een bevestigd formulier wordt na een
dubbele init of bij geneste wortels één keer gevraagd en daarna verzonden, en na annuleren niet; de kopieerknop meldt
één keer; tabbladen met pijltoetsen, Home, End en klikken, met de onderstreping onder het gekozen tabblad en een vaste
onderstreping zonder script; woord, zin en vulling van de beoordeling; de melding *Stil bijwerkend* zonder live
region; het label van de sluitknop van de toast; de voortgangsbalk die eenmaal groeit en op dezelfde route of met
minder beweging direct op zijn waarde staat; het kerncijfer in en onder het eerste beeld; de tint van rij, kolom en
kruispunt in de tabel; de keuzetegels, met het rondje in de hoek, ook voor een gewone radio in `[data-im-keuzevelden]`;
het woord van de beoordeling na een wijziging door een script (`im:beoordeling`); het kerncijfer met `taal: 'en-US'`;
het antwoordveld van `reactiedraad` dat met hoogte en doorzichtigheid uitklapt. Het script stopt met exitcode 1 als
één controle mislukt.

**Stand van 14-12-2026:**
- `test/gedrag.mjs`: uitgevoerd op 14-12-2026 bij het maken van dit pakket, buiten de poorten van deze repository, in
  Chromium (Google Chrome, headless) met Playwright uit een andere checkout: 22 van 22 controles geslaagd, exitcode 0.
  Dezelfde controle op de vorige stand van dit pakket faalde (exitcode 1): de eerste controle mislukte (luisteraars na
  een dubbele init 13 → 15 → 17) en daarna brak het script af, omdat die stand geen opruimfunctie teruggaf. Op die
  vorige stand werd een formulier met `data-im-bevestig` na een dubbele init ook na zes bevestigingen niet verzonden;
  op deze stand na één bevestiging wel.
- `test/gedrag.mjs` met de vier controles voor keuzetegels, beoordeling, kerncijfer en reactiedraad: uitgevoerd op
  14-12-2026 op opdracht van de coördinerende agent (niet in een testrun van de operator), zelfde omgeving: 26 van 26
  geslaagd, exitcode 0. Op de stand vóór deze wijziging faalden precies die vier (exitcode 1, 22 van 26): het rondje
  stond in de tekst (`position: relative`), het woord bleef *Goed* na `im:beoordeling`, `1,234` telde niet en `1.234`
  werd bij `en-US` wel geteld, en de hoogte van het antwoordveld bewoog niet.
- `node --check` op elk JavaScript-bestand en een import van `js/index.js` in Node; de vier Blade-sjablonen zijn met
  de Blade-compiler van Laravel gecompileerd, met `php -l` gecontroleerd en met voorbeeldprops weergegeven (ook een
  uitgeschakelde `schakelaar` en ongeldige waarden voor `track` en `height`).
- **In DecaUI:** de poorten (tests, build, lint, typecheck) `NOT EXECUTED`; de gedragscontrole is niet
  opnieuw gedraaid in een testrun van de operator.
- Niet gecontroleerd: Firefox en Safari, een echte schermlezer, `forced-colors`, view transitions tussen pagina's,
  de contrastwaarden van een adapter.

## Open punten

- **Licentie:** de eigenaar bevestigt onder welke licentie dit pakket valt; tot dan blijft het veld `license` in
  `package.json` leeg. Aanbeveling: dezelfde licentie als de repository waarin het pakket wordt gebruikt.
- **Uitzonderingen op budgetregel 12** (tabel onder *Het bewegingsbudget*): een besluit van de operator dat ze toestaat,
  of een herschrijving naar `transform`/`opacity`. Aanbeveling: vastleggen als uitzondering in
  `IMMERSIEF-BEELDTAAL.md`, omdat ze uit de catalogus zelf komen.
- Een contrastmeting van de voorbeeldadapter in licht en donker.
- De gedragscontrole in een testrun van de operator draaien, ook in Firefox en Safari.
- De Vue-port staat in [`packages/ui-vue`](../ui-vue/README.md) en deelt het tokencontract van dit pakket. Zij opent
  het antwoordveld van `reactiedraad` met hoogte en doorzichtigheid, zoals de standaard; dit pakket doet dat nu ook,
  met dezelfde uitzondering op budgetregel 12.
