# `@boekhouder/ui-vue` — immersieve standaardcomponenten voor Vue 3

**Status:** `GESCHREVEN` (UI-PORT-1 in boekhouderv3, besluit operator 14-12-2026). Het pakket is overgenomen uit een bestaande
Vue-port, voor dit pakket host-neutraal gemaakt en waar die port afweek van de standaard aangevuld met de standaard uit
de catalogus. De eigen tests (`test/`) zijn bij het maken buiten DecaUI gedraaid; in DecaUI zijn ze `NOT EXECUTED` en staan ze in
geen CI-pijplijn (zie *Verificatie*).

Dit pakket is een port van de **standaardvarianten** van de immersieve componenten uit de componentcatalogus naar
Vue 3-componenten (`<script setup lang="ts">`), gewone CSS en drie composables. Het is broncode: de bundler van de host
compileert de `.vue`- en `.ts`-bestanden. Naast `vue` (peer, `^3.5`) heeft het geen runtime-afhankelijkheden: geen
router, geen Inertia, geen Tailwind en geen vertaalhulp.

`packages/ui` (React) blijft de bron van waarheid voor de componenten; dit pakket is een port ervan. Voor een
toepassing zonder framework is er [`@boekhouder/ui-blade`](../ui-blade/README.md); beide pakketten delen het
tokencontract.

**In DecaUI.** Dit pakket volgt de componentcatalogus van boekhouderv3 op de stand van 14-12-2026. De kopie van de
catalogus in DecaUI is ouder; voor de componenten van dit pakket is de standaard in `keuze.json` gelijk (vergeleken op
14-12-2026: `standaard`, `gelijktrekken` en `accent` van alle 24 id's in de tabel hieronder).

## Herkomst

- **Ontwerp:** de immersieve varianten in [`tools/componenten/immersief/`](../../tools/componenten/immersief/README.md)
  en per component de keuze onder `standaard` in [`keuze.json`](../../tools/componenten/immersief/keuze.json), met de
  regels van [`docs/IMMERSIEF-BEELDTAAL.md`](../../docs/IMMERSIEF-BEELDTAAL.md) en het themacontract van
  [`docs/THEMA-IMMERSIEF-FO.md`](../../docs/THEMA-IMMERSIEF-FO.md) §3.
- **Code:** een Vue-port van die varianten die in een Laravel-toepassing met Inertia is gebouwd (stand van commit
  `5c8c8e0b`, gelezen op 14-12-2026). Die is hier host-neutraal gemaakt (zie *Wat is aangepast*). Waar de bron afweek
  van de standaard in `keuze.json`, is de standaard alsnog uit de catalogus geport (`kerncijfer`, `keuzerondjes`,
  `reactiedraad`). Het commentaar in de CSS-, TypeScript- en Vue-bestanden is Engels, zoals in de bron, zodat een
  vergelijking met de bron leesbaar blijft; zichtbare teksten zijn Nederlands.
- **Licentie:** de herkomst is de eigen repositories van de eigenaar (de catalogus van boekhouderv3 en de genoemde
  Laravel-toepassing). DecaUI heeft een eigen [`LICENSE.md`](../../LICENSE.md); of die ook voor dit pakket geldt, is
  niet vastgesteld. `package.json` heeft geen veld `license`; dat veld blijft bewust open tot de eigenaar de licentie
  bevestigt (zie *Open punten*).

## Inhoud

| Map | Inhoud |
|---|---|
| `css/` | `tokens.css` (het tokencontract, gelijk aan dat van ui-blade), `gedeeld.css` (`.im-sr-only`), één bestand per component en `index.css` (alles in één import, tokens eerst) |
| `src/componenten/` | Vijftien Vue-componenten (zie de tabel hieronder) |
| `src/immersief/` | `slidingIndicator.ts` (de glijdende markering van tabbladen en paginering), `openerOrigin.ts` (een venster schaalt uit de knop die het opende), `countUp.ts` (een getal telt op bij het eerste tonen) |
| `src/teksten.ts` | De Nederlandse standaardteksten (`standaardTeksten`), de plug-in `immersiefTeksten`, `provideTeksten()` en `useTeksten()` |
| `src/index.ts` | Alles in één import |
| `tools/` | `maak-aliassen.mjs` (optionele generator van een aliasblad) en `aliassen.voorbeeld.json` |
| `test/` | Gedragstests met Vitest en `@vue/test-utils` in jsdom; geen onderdeel van een CI-pijplijn, zie *Verificatie* |

## Componenten en varianten

Per catalogus-id: welk bestand het port, welke variant het implementeert en wat `keuze.json` als standaard noemt. Elk
id volgt de standaard. Een id met alleen een CSS-bestand is een klasse (haak) die de host op zijn eigen element zet.

| Catalogus-id | Bestand(en) | Geporte variant | Standaard in `keuze.json` | Opmerking |
|---|---|---|---|---|
| `invoerveld` | `css/invoerveld.css` (`.im-veld`) | Groeiende onderlijn | Groeiende onderlijn | Naast de eigen focusrand van de host |
| `knop`, `knop-varianten` | `css/knop.css` (`.im-druk`) | Fysieke druk | Fysieke druk | Hoogstens 120 ms. De korte contactschaduw van de catalogusvariant is weggelaten: een tweede effect op dezelfde handeling (budgetregel 1), net als in de bron en in ui-blade. Het accent *Zwevende primaire actie* is niet geport |
| `kaart` | `css/kaart.css` (`.im-kaart-til`) | Hoogteniveaus | Hoogteniveaus | Alleen een klikbare kaart tilt op |
| `voortgangsbalk` | `css/voortgangsbalk.css`, `Voortgangsbalk.vue` | Aandacht bij bijna vol | Aandacht bij bijna vol | De drempel is `waarschuwVanaf`; zie de noot onder deze tabel |
| `tabbladen`, `tabs` | `css/tabbladen.css`, `Tabbladen.vue` | Glijdende onderstreping | Glijdende onderstreping | Navigatie tussen pagina's of weergaven met `aria-current="page"`, geen tablist |
| `paginering` | `css/paginering.css`, `Paginering.vue` | Verschuivende pil | Verschuivende pil | |
| `menu`, `gebruikersmenu` | `css/menu.css`, `Menu.vue` | Ontvouwen vanuit de knop / de initiaal | Ontvouwen vanuit de knop / de initiaal | Binnenkomen hoogstens 200 ms, schaduw van niveau 3 (het *gelijktrekken*); zonder getrapte items (regel 10) |
| `dialoog` | `css/dialoog.css`, `Dialoog.vue` | Schalen vanuit de knop | Schalen vanuit de knop | Native `<dialog>`. Het accent *Gestapelde vensters* is niet geport |
| `actiedialoog` | `css/dialoog.css`, `Dialoog.vue` (`rol="alertdialog"`) | Venster uit zijn knop | Venster uit zijn knop | De inhoud (wat er gaat en waarheen, I7) levert de host in het slot |
| `meldingencentrum` | `css/teller.css`, `Teller.vue`, `RollendGetal.vue`; het paneel met `Dialoog.vue` | Rollende teller | Rollende teller | De lijst met meldingen zelf is inhoud van de host |
| `teller` | `css/teller.css`, `RollendGetal.vue`, `Teller.vue` | Rollend getal | Rollend getal | |
| `kerncijfer` | `css/kerncijfer.css`, `Kerncijfer.vue` | Tegels die optillen, met het optellen bij het eerste tonen | Tegels die optillen | De bron tilde niet op; hier geport. Het accent *Uitgelichte tegel* is niet geport |
| `toestanden` | `css/toestanden.css`, `SkeletWissel.vue` | Skelet naar inhoud | Skelet naar inhoud | De lege toestand en het accent *Gelukt* zijn niet geport |
| `wizard` | `css/wizard.css`, `Wizard.vue` | Panelen schuiven met de richting | Panelen schuiven met de richting | Het accent *Voltooien met bevestiging* is niet geport |
| `selectievakje` | `css/selectievakje.css`, `Selectievakje.vue` | Tekenend vinkje | Tekenend vinkje | Hoogstens 200 ms (het *gelijktrekken* van 0,4 s) |
| `keuzerondjes` | `css/keuzerondje.css`, `Keuzerondje.vue`, `Keuzetegels.vue` | Tegels met vinkpunt (`tegel`) | Tegels met vinkpunt | De bron had alleen het groeiende punt; de tegels zijn hier geport. In een gewone lijst groeit alleen het punt (het *gelijktrekken*) |
| `schakelaar` | `css/schakelaar.css`, `Schakelaar.vue` | Standtekst die meeschuift | Standtekst die meeschuift | |
| `kopieerknop` | `css/kopieerknop.css`, `Kopieerknop.vue` | Vinkje tekenen | Vinkje tekenen | |
| `reactiedraad` | `css/reactiedraad.css` (`.im-antwoord`) | Antwoordveld klapt uit | Antwoordveld klapt uit | De bron schoof het veld met een `transform`; hier hoogte en doorzichtigheid, zoals de standaard. Het accent voor de telefoon is niet geport |
| `broodkruimels` | `css/broodkruimels.css` (`.im-kruimel`) | Groeiende lijn | Groeiende lijn | |
| `uitklapper` | `css/uitklapper.css` (`.im-uitklap`) | Zachte hoogte | Zachte hoogte | Op `<details>` |

**Voortgangsbalk.** De standaard toont de aandachtstoon boven 90 %. Een voortgangsbalk die geen limiet is (een upload,
de stappen van een wizard) heeft geen aandacht nodig; daarom zet de host de drempel zelf, zoals in ui-blade (prop
`attention`). Een limietbalk geeft `:waarschuw-vanaf="90"` mee. De aandacht is nooit alleen kleur: de balk zegt het ook
in woorden (`Bijna aan de limiet`, `Limiet bereikt`).

De markup die elke CSS-haak verwacht (klassen `im-*`, attributen `data-im-*`) staat bovenaan in het CSS-bestand van dat
component.

## Installeren en gebruiken

Het pakket is een workspacepakket zonder build-stap. De host heeft een bundler die Vue-SFC's compileert (Vite met
`@vitejs/plugin-vue`, of een gelijkwaardige).

**1. CSS.** Laad alles, of alleen `tokens.css`, `gedeeld.css` en de bladen die nodig zijn, en daarna de eigen
adapter met de tokens van de host (zie *Het tokencontract*):

```css
@import 'tailwindcss'; /* alleen als de host Tailwind v4 gebruikt: altijd als eerste */
@import '@boekhouder/ui-vue/css';
@import './immersief-adapter.css';
```

`kerncijfer.css`, `keuzerondje.css` en `selectievakje.css` zetten maat en vorm in de cascadelaag `components`, zodat
hulpklassen van de host winnen; de volgorde bij Tailwind v4 is dezelfde als in ui-blade (*Installeren*, stap 1 daar).

**2. Teksten (optioneel).** De standaardteksten zijn Nederlands. Een host met een andere taal geeft ze voor de hele
toepassing mee, of per component met de prop van die tekst (`sluitLabel`, `vorigeLabel`, `aanTekst` …), die wint:

```ts
import { createApp } from 'vue';
import { immersiefTeksten } from '@boekhouder/ui-vue';

createApp(App).use(immersiefTeksten, { sluiten: 'Close', volgendePagina: 'Next page' }).mount('#app');
```

Zonder plug-in gelden `standaardTeksten`. Een tekst met `{naam}` is een sjabloon dat het component invult.

**3. Componenten.**

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Dialoog, Tabbladen } from '@boekhouder/ui-vue';
import { RouterLink } from 'vue-router';

const open = ref(false);
const opener = ref<HTMLElement | null>(null);
</script>

<template>
    <!-- Met een router: geef het linkcomponent en zijn adresprop mee. Zonder `as` worden het gewone <a>-links. -->
    <Tabbladen
        label="Rapportages"
        :as="RouterLink"
        adres-prop="to"
        :actief-href="$route.path"
        :items="[{ label: 'Balans', href: '/balans' }, { label: 'Winst en verlies', href: '/wv' }]"
    />

    <button ref="opener" type="button" class="im-druk" @click="open = true">Verwijderen</button>
    <Dialoog :open="open" :opener="opener" aria-labelledby="kop-verwijder" rol="alertdialog" @sluit="open = false">
        <h2 id="kop-verwijder">Factuur verwijderen?</h2>
    </Dialoog>
</template>
```

`Paginering` werkt op dezelfde manier (`as`, `adresProp`, `linkAttributen`) met links in de vorm van een
Laravel-paginator (`{ url, label, active }`); een label wordt altijd als tekst getoond, nooit als HTML. `Menu` krijgt zijn
knop in het slot `knop` en zet zelf `aria-expanded` en `aria-controls` op die knop; het is een disclosure, geen ARIA-menu,
dus zonder `aria-haspopup`.
`Selectievakje`, `Keuzerondje` en `Schakelaar` geven `class` en `style` aan hun omhulsel en elk ander attribuut
(`name`, `id`, `aria-*`, `required`, `form` …) aan het native invoerelement.

**4. Met SSR.** De componenten renderen op de server zonder `window` of `document` aan te raken: ids komen uit
`useId()`, metingen, `matchMedia`, `sessionStorage` en de klembordtoegang gebeuren pas in `onMounted` of in een
handeling. De server rendert de eindtoestand: tabbladen en paginering markeren het actieve item met hun eigen
onderstreping of vulling tot de glijdende markering gemeten is (`data-im-streep`, `data-im-pil`); een kerncijfer
staat op zijn waarde; de skeletwissel toont wat `laden` zegt. Het optellen van een kerncijfer speelt nooit tijdens de
hydratie (de eerste weergave in de browser is gelijk aan die van de server) en hoogstens één keer per pad.

**5. Zonder SSR.** Hetzelfde pakket, zonder iets extra's. Het optellen van een kerncijfer speelt bij de eerste
weergave, één keer per pad.

**Aliasblad (optioneel).** Een host die op veel elementen al eigen klassen heeft (`.invoer`, `.knop-primair`), kan in
plaats van een haak per element een aliasbestand schrijven en een blad genereren dat elke regel van een haak herhaalt
voor die klassen:

```sh
node node_modules/@boekhouder/ui-vue/tools/maak-aliassen.mjs --aliassen aliassen.json --doel resources/css/immersief-alias.css
```

`--check` schrijft niets en stopt met exitcode 1 als het doelbestand verouderd is. De generator heeft `postcss` 8 van
de host nodig; het pakket declareert geen afhankelijkheden. Zie `tools/aliassen.voorbeeld.json`.

## Het tokencontract

Dit pakket gebruikt **hetzelfde tokencontract als `@boekhouder/ui-blade`**: het blok `:where(:root)` van
`css/tokens.css` is gelijk aan dat van [`packages/ui-blade/css/tokens.css`](../ui-blade/css/tokens.css) (gelezen op
14-12-2026). Een host die beide pakketten gebruikt, schrijft één adapter, zoals
[`voorbeeld/adapter.css`](../ui-blade/voorbeeld/adapter.css) van ui-blade. De groepen, de standaardwaarden, de
verhouding tot `@boekhouder/ui` en de gemeten contrastwaarden staan in de README van ui-blade
([*Het tokencontract*](../ui-blade/README.md#het-tokencontract)); ze gelden hier ongewijzigd. Wijzig een naam of
standaardwaarde alleen samen met ui-blade.

De standaardwaarden staan in `:where(:root)`, zonder specificiteit: een waarde van de host wint altijd, in welke
volgorde de stylesheets ook staan.

**Hernoemd ten opzichte van de bron.** De bron had eigen tokens met andere namen; die zijn hier op het gedeelde
contract gelegd:

| In de bron | Hier |
|---|---|
| `--immersie-rand` (neutrale lijn) | `--immersie-lijn` (in `@boekhouder/ui` is `--immersie-rand` een decoratieve accentrand) |
| kleuren en schaduwen van de site (`--nc-*`, Tailwind-kleuren) | `--immersie-accent-1`, `-op-accent`, `-vlak`, `-tekst`, `-tekst-zacht`, `-rand-vorm`, `-focus`, `-aandacht`, `-niveau-1` t/m `-niveau-4` |
| `--immersie-waarschuwing` | `--immersie-aandacht` |
| `--immersie-dekking-uit` | weggelaten: het spoor van de schakelaar komt op met `opacity` van 0 naar 1 |

Twee eigenschappen zijn eigen aan één component en geen token: `--im-waarde` (de waarde van de voortgangsbalk) en de
klassen `.im-*`. Geen klasse en geen keyframe botst met ui-blade; alleen `.im-sr-only` staat in beide, met dezelfde
regel.

## Het bewegingsbudget

Het pakket volgt de regels van [`IMMERSIEF-BEELDTAAL.md`](../../docs/IMMERSIEF-BEELDTAAL.md) §4 en §5, met dezelfde
formulering als ui-blade waar de regels gelijk zijn:

- **Hoogstens één effect per element per handeling** (regel 1); reacties 100–200 ms, overlays en uitklappen 200–300 ms,
  inhoud die verschijnt samen hoogstens 600 ms (regel 6, de tijdtokens). Een duur die korter moet zijn dan zijn token,
  staat als `min(var(--token), …ms)` in de CSS, zodat een host die het token korter zet, ook die duur korter maakt.
- **Niets volgt de aanwijzer** (regel 8).
- **Geen eindeloze beweging**: geen component in dit pakket draait of herhaalt.
- **Beweging zonder handeling alleen bij het eerste tonen** (regel 5): het optellen van een kerncijfer speelt één keer
  per pad en nooit tijdens de hydratie. Een markering (tabbladen, paginering) glijdt alleen na een keuze van de lezer;
  de eerste plaatsing, een andere schermbreedte of een wijziging die de lezer niet zelf deed, beweegt niet. Een bedrag
  telt alleen op bij het eerste tonen van een kerncijfer, zoals regel 9 toestaat (`countable()` herkent ook een bedrag
  als `€ 12`); de host zet `Kerncijfer` dus niet op een invoer- of boekscherm. De exacte waarde staat altijd
  voorleesbaar in de tekst. `SkeletWissel` laat de inhoud alleen invloeien als er eerst een skelet stond; inhoud die
  er meteen is, verschijnt zonder beweging.
- **Vaak gebruikte elementen bewegen subtiel** (regel 10): het menu ontvouwt zonder getrapte items.
- **Geen decoratief effect**: geen accent uit de catalogus is geport.

**Regel 12** (alleen `transform`, `opacity`, `filter` of een `@property`-waarde beweegt). De volgende uitzonderingen
staan in het commentaar van het bestand (met de woorden `RECORDED EXCEPTION`) en worden door `test/css.spec.ts` bewaakt:
een uitzondering in een ander bestand laat die test falen. Een besluit van de operator dat ze toestaat, is er niet (zie
*Open punten*):

| Component | Wat beweegt | Waar | Waarom |
|---|---|---|---|
| `invoerveld` | `background-size` van de onderlijn | `css/invoerveld.css` | Een `<input>` heeft geen pseudo-element, dus geen `transform` op een aparte lijn |
| `uitklapper` | `height` via `interpolate-size` en `::details-content`, met `content-visibility` en `overflow` als discrete overgang | `css/uitklapper.css` | De familie *uitklappen* vraagt hoogte en doorzichtigheid in één beweging. Zonder ondersteuning opent het direct |
| `reactiedraad` | `height` met `overflow` als discrete overgang | `css/reactiedraad.css` | Zelfde familie als de uitklapper; een `transform` kan een formulier niet openen zonder de tekst te persen. Zonder ondersteuning of met minder beweging verschijnt het alleen |
| `selectievakje`, `kopieerknop` | `stroke-dashoffset` van het vinkje | `css/selectievakje.css`, `css/kopieerknop.css` | Het vinkje tekent zich (familie *selecteren* en *geslaagd*); het pad is kort en de beweging duurt hoogstens 200 ms |

Dezelfde uitzondering voor `reactiedraad` staat in ui-blade, dat het antwoordveld sinds de herstelronde ook met hoogte
en doorzichtigheid opent (`packages/ui-blade/css/reactiedraad.css`).

## Minder beweging

Onder `prefers-reduced-motion: reduce` beweegt niets van plaats of maat. Wat verschijnt of verdwijnt (een venster, een
menu, een paneel van de wizard, een antwoordveld, de inhoud na een skelet), doet dat hoogstens met een korte
vervaging; een markering springt direct naar haar plek, het vinkje staat direct, een tegel tilt niet op en een
kerncijfer telt niet op. Geen informatie hangt alleen aan beweging (regel 11). Onder `forced-colors` vallen de
schaduwen weg en tekenen de native invoervelden hun eigen vorm.

## Wat de host regelt (toegankelijkheid)

De componenten houden zich aan WCAG 2.1 AA voor wat zij zelf renderen. Wat de host moet leveren:

- **Een naam voor elk venster:** `aria-labelledby` (het id van de kop) of `aria-label` op `Dialoog`. Zonder naam geeft
  het component in ontwikkeling een waarschuwing in de console.
- **Een bedienbare knop in het slot `knop` van `Menu`** (een `<button>`); anders kan de open of dichte stand niet worden
  gemeld. Ook hiervoor waarschuwt het component in ontwikkeling.
- **Een naam voor elk invoerelement:** `Selectievakje` en `Keuzerondje` krijgen hun label als slot of via `aria-label`
  of `aria-labelledby`; `Schakelaar` via `label` of `labelledby`; `Keuzetegels` via `legenda`.
- **Een live region voor teller en meldingen:** `Teller` en `RollendGetal` melden zelf niets. Zet ze (of een houder
  eromheen die er vanaf het begin staat) in een element met `role="status"` of `aria-live="polite"` als de nieuwe stand
  ertoe doet. `Kopieerknop` en `Wizard` hebben hun eigen live region.
- **Contrast van de eigen tokens:** wie de tokens op eigen kleuren legt, meet het contrast opnieuw (de eisen staan in de
  README van ui-blade).
- **Focus na een foutieve stap in de wizard:** roep `focusEersteFout()` aan (via een `ref`) of verhoog `geblokkeerd`;
  het component zet de focus op het eerste veld met `aria-invalid="true"`, anders op `[data-im-foutoverzicht]`, anders
  op de kop van de stap.

## Wat is aangepast ten opzichte van de bron

- **Host-neutraal:** geen Inertia (`Link`, `router`, `usePage`), geen klassen `nc-*` of `rr-*`, geen Tailwind-klassen en
  geen `trans()`. Tabbladen en Paginering zijn neutraal voor de linksoort: de prop `as` (standaard `a`) met `adresProp`.
  Teksten komen uit props met Nederlandse standaardwaarden (`src/teksten.ts`); waar ui-blade dezelfde tekst heeft, is
  die gelijk.
- **Namen:** de componenten heten in het Nederlands (de bron: `Tabs`, `Modal`, `Dropdown`, `WizardShell`,
  `ProgressBar`, `Checkbox`, `Radio`, `Toggle`, `Pagination`, het kopieerdeel van `ShareButton`, `StatTile`,
  `RollingNumber`, `UnreadBadge`, `SkeletonSwap`). Het bronpad en de wijzigingen staan bovenaan in elk bestand.
  `.im-wissel` van de bron heet `.im-skelet-wissel`, omdat ui-blade `.im-wissel` voor iets anders gebruikt.
- **Standaardvarianten:** `kerncijfer` tilt op, `keuzerondjes` heeft tegels (`Keuzetegels.vue` is nieuw) en
  `reactiedraad` klapt uit met hoogte en doorzichtigheid.
- **Dialoog:** sluit na het einde van de overgang (`after-leave`) in plaats van na een vaste 200 ms; Escape komt van het
  `cancel`-event van de native `<dialog>` in plaats van een luisteraar op het hele document. Ook een native `close` die
  niet van het component kwam (een tweede Escape die de browser niet meer laat weigeren, of `close()` van elders) krijgt
  een antwoord: een venster dat niet mag sluiten, opent zich opnieuw; een ander vraagt met `sluit` om te sluiten en
  geeft, als de aanroeper `open` niet op `false` zet, de pagina en zijn inhoud vrij. De native dialoog opent pas als de
  inhoud er staat; de focus gaat dan naar het element met `autofocus` in het slot, anders naar het eerste focusbare
  element van de inhoud, anders naar de sluitknop en anders naar het venster zelf. Bij een destructieve keuze zet de
  host de veilige keuze vooraan of geeft hij haar `autofocus`. De scrollvergrendeling telt over alle open vensters,
  zodat geneste vensters in elke volgorde kunnen sluiten en de pagina haar eigen waarde terugkrijgt.
- **openerOrigin:** `watchOpeners()` geeft een opruimfunctie terug en telt per document hoeveel componenten luisteren;
  de laatste haalt de luisteraars weg.
- **Menu:** opent en sluit alleen met een klik (de native knop maakt van Enter en Spatie al een klik); de bron schakelde
  ook op `keydown` op het omhulsel, wat dubbel kon schakelen of een link in het menu kon blokkeren.
- **Kopieerknop:** de live region staat er vanaf het begin (in de bron kwam zij pas met haar tekst in de pagina, zodat
  een schermlezer de eerste melding kon missen); het sociale deelmenu van de bron is niet geport.
- **Menu:** zet `aria-expanded` en `aria-controls` op de knop en geen `aria-haspopup`: het is een disclosure.
- **Paginering:** labels zijn tekst; de bron gaf ze als HTML weer (via een sanitizer). De live region met de
  samenvatting staat er vanaf het begin, leeg, en blijft hetzelfde element als de strook verdwijnt; leeg is zij visueel
  verborgen.
- **Wizard:** een stapwissel wordt één keer gemeld. Staat de focus in de wizard, dan gaat zij naar de kop van de nieuwe
  stap, die met `aria-describedby` de stand ("Stap 2 van 3") meegeeft, en blijft de live region leeg; staat de focus
  erbuiten, dan meldt de live region de stap.
- **Schakelaar:** geen `im-druk` op de schakelaar (één effect per handeling); de prop `testId` is vervallen (een host
  geeft `data-testid` als attribuut). Een klik op het label schakelt en zet de focus op de schakelaar. Met `name` stuurt
  de schakelaar zijn stand mee in een formulier via een verborgen veld, zoals ui-blade: `waarde` (standaard `1`) als hij
  aan staat, `uitWaarde` als hij uit staat (zonder `uitWaarde` gaat er dan niets mee); een uitgeschakelde schakelaar
  stuurt niets.
- **Duur:** het vinkje van het selectievakje hoogstens 200 ms en het binnenkomen van het menu hoogstens 200 ms (het
  *gelijktrekken* van de standaard).

## Wat niet is geport

- Alle accenten van de catalogus (per id in de tabel genoemd) en alle andere catalogusvarianten.
- De lege toestand van `toestanden`.
- Uit de bron: de composable voor wizardformulieren (concepten bewaren, de melding over een bewaard concept, het
  koppelen van serverfouten aan velden), het sociale deelmenu van de deelknop en de inhoud van het meldingencentrum.
  Dat is gedrag van de toepassing, geen ontwerpcomponent.
- Componenten voor de ids die alleen een haak zijn (invoerveld, knop, kaart, broodkruimels, uitklapper, reactiedraad):
  de host zet de klasse op zijn eigen element.

## Verificatie

De tests staan in `test/` en draaien met Vitest in jsdom. Ze staan in **geen CI-pijplijn** en het pakket declareert
Vitest, `@vue/test-utils`, jsdom en `vue-tsc` niet: het heeft geen `devDependencies` en geen `scripts`, dus de tests
draaien niet in DecaUI zelf. Wie ze draait, wijst zelf een installatie aan. Ze als `devDependencies` en
script toevoegen (en in CI opnemen) is een keuze van de eigenaar; aanbeveling onder *Open punten*. In DecaUI zijn
ze **`NOT EXECUTED`**.

Het pakket staat in de workspaces van `package.json`, dus `npm ci --omit=dev` installeert nu ook Vue 3: npm neemt de
`peerDependency` van dit pakket mee (`package-lock.json`, `node_modules/vue` 3.5.47 met `"peer": true`). Dat volgt uit
het lockbestand; `npm ci` is hier niet uitgevoerd.

```sh
vitest run --config packages/ui-vue/vitest.config.ts
vue-tsc --noEmit -p packages/ui-vue/tsconfig.json
vue-tsc --noEmit -p packages/ui-vue/test/tsconfig.json
```

De tests controleren gedrag (de glijdende markering, het optellen, de oorsprong van een venster en het opruimen
daarvan, toetsenbord en focus van menu, venster en wizard, de live regions, het doorgeven van attributen, de teksten,
de server-render) en de bladen zelf (`test/css.spec.ts`: alleen toegestane eigenschappen bewegen, uitzonderingen alleen
in hun eigen bestand, geen vaste kleur, geen lus, duur binnen de banden, beweging achter `no-preference`, alleen
klassen `im-` en tokens die bestaan).

**Stand van 14-12-2026:**
- Uitgevoerd op 14-12-2026 bij het maken van dit pakket, op verzoek van de coördinerende agent en buiten de poorten
  van DecaUI, op een kopie van het pakket met Vue 3.5.43, Vitest 5.0.2, jsdom 30.1.1 en `@vue/test-utils` 2.5.1 uit
  een andere checkout: `vitest run` 15 testbestanden, 153 tests geslaagd; `vue-tsc --noEmit` (TypeScript 6.0.3) op
  beide configuraties exitcode 0, en een opzettelijke typefout in een `.vue`-bestand gaf exitcode 2.
- Na de sceptische review opnieuw uitgevoerd op 14-12-2026, weer op verzoek van de coördinerende agent en op dezelfde
  kopie: `vitest run` 15 testbestanden, 167 tests geslaagd; `vue-tsc --noEmit` op beide configuraties exitcode 0. Zonder
  de afhandeling van de native `close` faalden drie van de nieuwe dialoogtests, en met een overvloeiing zonder
  voorafgaand skelet faalde de nieuwe test van `SkeletWissel`.
- Vijf opzettelijke breuken (geen opruimen in `openerOrigin`, de live region van de kopieerknop met `v-if`, het menu
  op `keydown`, paginalabels als HTML, de dialoog zonder `after-leave`) lieten elk een of meer tests falen.
- **In DecaUI:** de poorten (tests, build, lint, typecheck) en de tests van dit pakket `NOT EXECUTED`.
- Niet gecontroleerd: een echte browser, een echte schermlezer, `forced-colors`. Bekende grens, `ONBEKEND` in een
  browser (gemeld in de documentatie van de bron na `5c8c8e0b`): de onderlijn van `invoerveld` is een achtergrondlaag,
  en Chrome tekent een eigen achtergrond op een automatisch ingevuld veld; daar is de lijn mogelijk niet te zien. De
  eigen focusrand van de host hangt daar niet van af.

## Open punten

- **Licentie:** de eigenaar bevestigt onder welke licentie dit pakket valt; tot dan blijft het veld `license` in
  `package.json` leeg. Aanbeveling: dezelfde licentie als de repository waarin het pakket wordt gebruikt.
- **Uitzonderingen op budgetregel 12** (tabel onder *Het bewegingsbudget*): een besluit van de operator dat ze toestaat,
  of een herschrijving naar `transform`/`opacity`. Aanbeveling: vastleggen als uitzondering in
  `IMMERSIEF-BEELDTAAL.md`, samen met die van ui-blade, omdat ze uit de catalogus zelf komen.
- **Tests in de repository:** het pakket heeft geen `devDependencies` en geen `scripts`, dus zijn tests draaien niet
  in een poort van DecaUI. Aanbeveling: Vitest, `@vue/test-utils`, jsdom en `vue-tsc` als `devDependencies` en een script `test`
  toevoegen en het pakket in CI opnemen; dat is een keuze van de eigenaar.
- De tests in een testrun van de operator draaien en in een echte browser controleren.
