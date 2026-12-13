# Componenten — index, props en toestanden

Deze index hoort bij de visuele catalogus **[`componenten.html`](componenten.html)**. Die catalogus toont elk
publiek component in **vijf toestanden** in het standaard lichte thema, met per component de props en een korte
analyse van de uitbreidingen die op 23-11-2026 zijn gebouwd. De catalogus is statisch ontworpen; de **code en de tests in
`packages/ui` zijn de bron van waarheid**.

- **Opnieuw genereren:** `node tools/componenten/genereer-catalogus.mjs` (schrijft `docs/componenten.html`).
- **Wijzigen:** pas de generator aan, niet de gegenereerde HTML.
- **Nieuwe component of toestand:** voeg hem toe aan de generator en aan deze index; anders is de catalogus
  onvolledig en veroudert hij stil.
- **Thema:** de catalogus gebruikt uitsluitend de lichte tokens uit `packages/ui/src/tokens.css`.

Deze index is geen besluit. De uitbreidingen in §12 zijn gebouwd en getest; een productbrede keuze die
verder gaat dan een component wordt volgens `CLAUDE.md` §0.7 D4 en §0.4 vastgelegd.

---

## 1. Basisbediening

| Component | Wat het doet | Belangrijkste props | Catalogus |
|---|---|---|---|
| **Knop** | Commandoknop met vier varianten, optioneel icoon en 44 px-minimum. De hoekafronding volgt het token `--knop-radius` (standaard 0.5rem; pil in het thema Loop, LOOP-PIL-1). | `variant`, `icoon`, `breed`, native knopattributen; als link: `KnopLink` (`href`, `extern`, §12e) | [Knop](componenten.html#knop) |
| **Knop** diepte `knop·D1` *Fysieke druk* en `knop·D2` *Zwevende primaire actie* (KNOP-D1-SCHADUW-1, 13-12-2026, ronde 4) | Letterlijk volgens `tools/componenten/immersief/diepte/knop.mjs` (`.im-d-knop-druk` r.8–18, donker r.47–50, minder beweging r.53; `.im-d-knop-zweefknop` r.27–41, donker r.51). `knop·D1` op `primair` en `secundair` (`.btn-primary`/`.btn-secondary`; ook `KnopLink`; **niet** op een pictogramknop zonder tekst, want die is in `extra/knop-varianten.mjs` r.102 een `.btn-icoon` zonder diepte, en niet op `gedrukt`): rust `0 1px 2px` .14 en `0 1px 3px` .10 (secundair .10 en .08), aanwijzen (alleen met `@media (hover: hover)`, `nieuw/pictogramknop.mjs` r.53) of focus 2 px omhoog met `0 2px 4px` .12 en `0 4px 12px` .16 vooraf op `::after` (alleen opacity beweegt), focus 3 px `secondary` op 3 px (r.16), ingedrukt 1 px omlaag met `inset 0 2px 3px` .14. De schaduwkleur is in licht en donker de inkt `rgba(15,42,92)` van de catalogus (r.9–17, r.31–39, r.48/r.50) via het token `--knopdiepte-inkt`; in hoog contrast is zij transparant. Donker, in alle donkere thema's (`dark`, `navy`, `nocturne`, `custom` met donker kleurschema): rand `outline`, witte binnenrand bovenaan (`on-surface` 16 %), secundair op `surface-container-low`. `link`, `rij`, `gedrukt` en een pictogramknop zonder tekst krijgen de focus van `extra/knop-varianten.mjs` r.13 (3 px `primary` op 2 px); `kaal` houdt de basisfocus. De overige knoppen (`tekst`, `link`, `rij`, `kaal`, `tegel`, `gedrukt`, `gevaar`) volgen *Fysieke druk* van `extra/knop-varianten.mjs` (r.18–19): geen schaduw, ingedrukt `translateY(1px) scale(.98)`, een link `translateY(1px)`. `knop·D2` (alleen `primair`): een pil (`border-radius: 999px`, `padding: 0 22px`, r.29), ook uitgeschakeld en bezig, zodat de knop niet van vorm of breedte springt; rust 4 px omhoog met `0 4px 8px` .12 en `0 12px 28px` .16, aanwijzen of focus 7 px met het hogere niveau op `::after`, ingedrukt 1 px (r.30–40); de contactschaduw is een ellips op `::before` (r.28, r.37, r.41, donker r.51) die precies tegengesteld aan de knop beweegt, zodat zij op de vloer blijft liggen. De catalogus legt de ruimte voor het zweven op de vloer (r.25, r.27); die wordt niet gebouwd, dus de knop krijgt geen eigen marge en de layout van het scherm blijft gelijk. Uitgeschakeld of bezig vallen zweven, ellips en schaduw weg. De schaduwen staan in `@layer components`: een ring of `shadow-*` op de knop wint. Uitgeschakeld: het vlak van `.btn:disabled`, geen schaduw (PASSKEY-COMP-1); uitgeschakeld én gedrukt: vlak `outline-variant`, tekst `on-surface-variant` en een vinkje (`nieuw/knoppengroep.mjs` r.68 en r.71, `nieuw/chip.mjs` r.43). Animaties uit of minder beweging: geen overgangen (r.53) en geen verschuiving (bestaande productregel), de schaduw blijft, ook ingedrukt. De knop zet `data-knop-variant` en bij een pictogramknop zonder tekst `data-knop-alleen-icoon`. De AI-knop (`AiToverknop`) valt erbuiten. Tests: `packages/ui/src/knop-d1-schaduw.test.tsx`. | `variant`, `gedrukt`, `verloop`, `disabled`, `immersief` | [Knop](componenten.html#knop) |
| **Kbd** | Toets of sneltoets als semantisch `<kbd>` (KBD-1, 30-11-2026); voor het commandopalet, het overzicht van sneltoetsen, de bovenbalk en het menu Bestand. Tests: `packages/ui/src/componenten/Kbd.test.tsx`. | `grootte` (`sm`, `md`), `variant` (`toets`, `tekst`), `aria-hidden`, `className` | [Kbd](componenten.html#kbd) |
| **Kaart** | Container met kop, icoon, acties en instelbare padding; diepte via tint en rand. | `titel`, `niveau`, `icoon`, `acties`, `as`, `padding` | [Kaart](componenten.html#kaart) |
| **Paginakop** | Paginakop met één titel, korte intro, acties en optionele hulp. | `titel`, `intro`, `introMeer` (§12e), `acties`, `hulp` | [Paginakop](componenten.html#paginakop) |
| **Sectiekop** | Kop van een sectie binnen een pagina: titel in een echt kopniveau links, acties of status rechts; op een smal scherm lopen de acties door en breekt een lange titel af (COMPONENT-STANDAARD-1, 30-11-2026). Tests: `packages/ui/src/componenten/MeerUitleg.test.tsx` (samen met MeerUitleg). | `titel`, `kopNiveau` (2, 3, 4), `acties`, `id` | [Sectiekop](componenten.html#sectiekop-met-acties) |
| **MeerUitleg** | Eén korte zin met de link ‘meer…’ (`Knop variant="link"`) die de rest ter plaatse uitklapt; ‘minder’ klapt in; `aria-expanded`/`aria-controls` (CLAUDE.md §4.14; COMPONENT-STANDAARD-1, 30-11-2026). Tests: `packages/ui/src/componenten/MeerUitleg.test.tsx`. | `kort`, `meer`, `meerLabel`, `minderLabel`, `grootte` (`klein`, `inleiding`), `standaardOpen`, `id`, `dichtInDom` (§12e) | [Korte uitleg met ‘meer…’](componenten.html#meer-uitleg) |
| **Uitklapper** | `Uitklapkop` met het paneel eronder, gecontroleerd (`open`, `onOpenChange`) of ongecontroleerd (`standaardOpen`), optioneel als `Kaart`; een dicht paneel staat niet in de pagina (COMPONENT-STANDAARD-1, 30-11-2026). Tests: `packages/ui/src/componenten/Uitklapper.test.tsx`. | `titel`, `meta`, `open`, `onOpenChange`, `standaardOpen`, `kopNiveau`, `alsKaart`, `paneelId`, `dichtInDom` (§12e) | [Uitklapper](componenten.html#uitklapper) |
| **Formulierwerkvlak / FormulierSectie** | Werkvlak van een gewoon invoerformulier (geen wizard, geen venster): wit vlak met rand, accentbalk links, getinte kopband met icoontegel, secties in twee kolommen en een vaste actiebalk. De sectie met focus krijgt een lichte tint. | `titel`, `omschrijving`, `icoon`, `kopActies`, `onSubmit`, `noValidate`, `links`, `rechts`, `uitleg`, `bezig`; sectie: `titel`, `uitleg`, `kolommen` | [Formulierwerkvlak](componenten.html#formulierwerkvlak) |
| **FormulierVoet** | Vaste actiebalk: links secundair, rechts primair. Standaard `formuliervoet·2` *Opslaan wordt bevestiging* (§12d). | `links`, `rechts`, `bezig`, `uitleg`, `sticky`, `immersief`, `className` | [FormulierVoet](componenten.html#formuliervoet) |

## 2. Formulieren en invoer

| Component | Wat het doet | Belangrijkste props | Catalogus |
|---|---|---|---|
| **Invoerveld** | Tekstveld met label, hulptekst, fout en invoergroep voor voor-/achtervoegsel. | `label`, `hulptekst`, `fout`, `voorvoegsel`, `nasuffix` | [Invoerveld](componenten.html#invoerveld) |
| **Keuzelijst** | Native select met label, hulp, fout en optgroups. | `opties` (`waarde`, `label`, `uitgeschakeld`, `groep`), native selectattributen | [Keuzelijst](componenten.html#keuzelijst) |
| **VeldFout** | Gedeelde foutweergave: badge *Ongeldige invoer*, inline melding (`role="alert"`) met foutpictogram en uitleg-popover met hover, focus, klik en Escape. | `id`, `fout`; hulponderdedel `VeldFoutBadge` | [VeldFout](componenten.html#veldfout) |
| **Bedragveld** | Bedrag in NL-notatie met niet-bewerkbaar €; normaliseert een ondubbelzinnige punt bij blur. | `waarde`, `onWijzig`, `onGelezen`, `decimalen`, `valuta` | [Bedragveld](componenten.html#bedragveld) |
| **Getalveld** | Getal zonder valuta, met dezelfde normalisatie; voor percentages, aantallen, uren en koersen. | `waarde`, `onWijzig`, `decimalen`, `voorvoegsel`, `nasuffix` | [Getalveld](componenten.html#getalveld) |
| **Zoekkeuze** | Combobox met zoeken: typen filtert, pijltjes kiezen, Enter bevestigt, Esc sluit. | `label`, `opties`, `waarde`, `onChange`, `geenResultaat`, `max`, `onGetypt` (vrije tekst naast suggesties; optie met `vrij`) | [Zoekkeuze](componenten.html#zoekkeuze) |
| **Keuzekaarten** | Radiogroep als kaarten, met fieldset/legend en native radio's. | `legenda`, `naam`, `keuzes`, `waarde`, `onChange`, `kolommen` | [Keuzekaarten](componenten.html#keuzekaarten) |
| **Datumveld** | Datum in `dd-mm-jjjj` met masker, controle bij verlaten en (besluit KEUZE-1-C8) een kalenderknop die een datumkiezer-dialoog opent; Escape en *Annuleren* sluiten zonder wijziging. | `waarde`, `onWijzig`, `onGelezen` of ISO-modus `iso`, `onIso` (§12e), `min`, `max`, `kalender` (standaard aan) | [Datumveld](componenten.html#datumveld) |
| **Kalender** | Maandraster met roosternavigatie (pijltjes, Home/End, Page Up/Down, Shift voor een jaar), één tabstop, `aria-selected`, `aria-current="date"`, grenzen met `aria-disabled`, termijnen in de toegankelijke naam. Variant *Gekozen dag groeit in*. | `waarde`, `onKies`, `min`, `max`, `termijnen`, `weeknummers`, `vandaag`, `autoFocus` | [Kalender](componenten.html#kalender) |
| **Selectievakje** | Echt `<input type="checkbox">` met label als 44px-klikzone, hulptekst, fout en onbepaalde stand; `SelectievakjeGroep` met *Alles selecteren* en telling. Variant *Tekenend vinkje*. | `label`, `beschrijving`, `fout`, `onbepaald`, `labelZichtbaar`; groep: `legenda`, `opties`, `waarden`, `onWijzig`, `alles` | [Selectievakje](componenten.html#selectievakje) |
| **Kleurveld** | Kleurcode als tekst met de systeemkleurkiezer ervoor; alleen een geldige `#rrggbb` gaat naar de aanroeper (ronde 4, §12e). | `label`, `waarde`, `onWijzig`, `hulptekst`, `fout`, `uitleg`, `disabled`, `required` | [Kleurveld](componenten.html#kleurveld) |
| **Schakelaar** | `<button role="switch">` met `aria-checked`; de hele rij is de knop (44px), stand ook als tekst Aan/Uit. Variant *Standtekst die meeschuift*. | `label`, `aan`, `onWijzig`, `uitleg`, `standTekst`, `disabled`, `bezig`, `indeling` | [Schakelaar](componenten.html#schakelaar) |
| **Zoekveld** | `<input type="search">` in `role="search"`, wisknop, Escape wist, optionele sneltoets, wachttijd voor `onZoek`, aantal in een statusregel en als pil. Variant *Aantal als pil in het veld*. | `label`, `waarde`, `onWijzig`, `onZoek`, `vertraging`, `bezig`, `aantalResultaten`, `sneltoets`, `als` | [Zoekveld](componenten.html#zoekveld) |
| **Bestandskiezer** | Een `Knop` die een verborgen bestandsveld opent (COMPONENT-STANDAARD-1, 30-11-2026): alleen de knop is focusbaar, het veld zit buiten de tabvolgorde en wordt na elke keuze geleegd, zodat hetzelfde bestand opnieuw gekozen kan worden. Alle `Knop`-props gelden. Controle op type en grootte blijft bij de aanroeper; sleepgebied en lijst met gekozen bestanden zijn nog kandidaat. | `onKies(bestanden)`, `accept`, `capture`, `multiple`, `disabled`, `bezig`, alle Knop-props, `ref` (`knop`, `open()`) | [Bestandskiezer](componenten.html#bestandskiezer) |
| **Codeveld** | Invoer voor een code (tweede factor, verse code, herstelsleutel). Standaard één cijferveld met cijfertoetsenbord en `one-time-code`; met `tekenset="crockford"` cijfers en letters (hoofdletterongevoelig; O telt als 0 en I en L als 1 zoals Crockford-base32 en de lezer van de herstelsleutel, U valt weg, 01-12-2026); met `tekenset="koppelcode"` de uitnodigingscode: A–Z zonder I en O en 2–9, in `groepen={{ aantal: 3, grootte: 4 }}` (ONTWERP-CIJFERVELD-B); met `tekenset="hex"` cijfers en A–F (hoofdletterongevoelig, 02-12-2026, voor de werkomgevingscode in 16 groepen van 4, vier per regel); met `groepen` een rooster van vakjes per groep met een controlegroep (hele code plakken verdeelt hem, een vol vakje geeft de focus door, Backspace gaat terug). De foutstand van de groepen is alleen rode rand en `aria-invalid`, zonder eigen tekst. | `label`, `labelMeta`, `value`, `onWaarde`, `lengte`, `tekenset`, `groepen` (`aantal`, `grootte`, `controle`), `groepLabel`, `controleLabel`, `ongeldig`, `onVolledig`, `hulptekst`, `fout`, `ref` | [Codeveld](componenten.html#codeveld) |
| **Lijstregel** | Eén regel in een kaartlijst: label (met optionele subtekst) links, statuslabel of getal rechts, scheidingslijn tussen regels en optioneel een voortgangsbalk. Voor de werkomgevingsdashboards (ONTWERP-CIJFERVELD-B). Rekent niets. | `label`, `subtekst`, `getal`, `badge` (`toon`, `tekst`), `voortgang`, `voortgangLabel`, `element` | [Lijstregel](componenten.html#lijstregel) |
| **Periodekiezer** | Kiest een boekjaar, maand of btw-tijdvak uit de jaren die de aanroeper aanlevert; toont de stand van het jaar (lopend, open, afgesloten) als tekst en pictogram. Rekent geen boekjaren of tijdvakken uit. | `soort`, `waarde`, `onWijzig`, `jaren`, `label`, `hulptekst`, `fout`, `uitgeschakeld`, `toonStatus`, `tijdvakSoorten` | [Periodekiezer](componenten.html#periodekiezer) |
| **Datumbereik** | Twee vrije datums (`van` en `tot en met`) met één controle dat de einddatum niet vóór de begindatum ligt; de fout staat bij het tweede veld. Voorinstellingen komen als volledige `{ van, tot }`-paren van de aanroeper. | `van`, `tot`, `onWijzig`, `label`, `vanLabel`, `totLabel`, `min`, `max`, `voorinstellingen`, `hulptekst`, `fout`, `uitgeschakeld` | [Datumbereik](componenten.html#datumbereik) |
| **Adresveld** | Samengestelde invoer voor een Nederlands adres: postcode, huisnummer, toevoeging, straat en plaats. Geen eigen postcodevalidatie en geen buitenlandse adreslogica; fouten per deel of voor de groep. | `waarde`, `onWijzig`, `label`, `hulptekst`, `fout`, `fouten`, `alleenLezen`, `uitgeschakeld` | [Adresveld](componenten.html#adresveld) |
| **Invoerraster** | Bewerkbare regels in de bestaande `Tabel`: kolomdefinities kiezen tekst, aantal, bedrag, keuze of alleen tonen. Met toevoegen, verwijderen, fout per cel, lege toestand, laden, fout, alleen-lezen en de kaartvariant op 320 px. Rekent niets zelf; de totaalregel komt uit de rekenkern. | `caption`, `kolommen`, `regels`, `onWijzig`, `onToevoegen`, `onVerwijderen`, `fouten`, `totaal`, `alleenLezen`, `uitgeschakeld`, `laden`, `fout` | [Invoerraster](componenten.html#invoerraster) |
| **IbanVeld / IbanWeergave** | IBAN-invoer die spaties en kleine letters toestaat en bij het verlaten in groepen van vier zet; het veld toont zelf geen fout, de aanroeper geeft `ibanFout(waarde)` als `fout` (Nederlandse tekst per reden uit `IBAN_FOUTTEKSTEN`, of eigen teksten). Alleen een voorcontrole: de kern controleert opnieuw. `IbanWeergave` toont een IBAN in groepen die niet afbreken (COMPONENT-STANDAARD-1, 30-11-2026). Tests: `packages/ui/src/componenten/IbanVeld.test.tsx`. | `waarde`, `onWaarde`, alle Invoerveld-props; `ibanFout(invoer, teksten?)`; `IbanWeergave iban` | [IBAN-veld](componenten.html#ibanveld) |

## 3. Weergave van getallen

| Component | Wat het doet | Belangrijkste props | Catalogus |
|---|---|---|---|
| **Bedrag** | Exacte bedragweergave die nooit afbreekt; EUR of vreemde valuta, drie typografieën. | `waarde`, `teken`, `variant`, `valuta` | [Bedrag](componenten.html#bedrag) |
| **Aantal** | Aantal in NL-notatie met duizendtallen; rondt nooit af. | `waarde`, `decimalen` | [Aantal](componenten.html#aantal) |
| **Percentage** | Percentage met komma, duizendtallen en procentteken; verwijdert eindnullen. | `waarde`, `decimalen` | [Percentage](componenten.html#percentage) |

## 4. Status, meldingen en toestanden

| Component | Wat het doet | Belangrijkste props | Catalogus |
|---|---|---|---|
| **Statuslabel** | Label met pictogram, tekst en kleur; kleur is nooit de enige drager. Met `onKlik` is het hele label een knop met pijltje (aanraakdoel 44 px) die iets opent, zoals de uitleg van de vertrouwensscore (ontwerp `design/ontwerp-vertrouwensscore/`, besluit operator 02-12-2026); niet samen met `verwijderbaar`. | `toon`, `icoon`, `afbreken`, `live`, `onKlik`, `klikLabel`, `opent` | [Statuslabel](componenten.html#statuslabel) |
| **Melding** | Banner voor succes, aandacht, kritiek of info, met uitleg en acties. | `toon`, `titel`, `label`, `acties`, `stil` | [Melding](componenten.html#melding) |
| **LegeToestand / Skelet / Laden / LaadSkelet** | De vaste schermtoestanden: leeg met actie, laden met skelet, live-regio en een kant-en-klare laadtoestand. | `icoon`, `titel`, `actie`, `niveau`; `className`; `label`; `regels` | [Toestanden](componenten.html#toestanden) |

## 5. Lijsten, tabellen en paginering

| Component | Wat het doet | Belangrijkste props | Catalogus |
|---|---|---|---|
| **Tabel / TabelKop / TabelRij / TabelCel / TabelScroller / TabelSkelet** | Standaard voor handgebouwde tabellen: caption, semantische koppen, zebra, scrollgebied en skeletregels. | `caption`, `bedrag`, `sorteer`, `gemarkeerd`, `variant`, `label`, `regels`, `kolommen` | [Tabel](componenten.html#tabel) |
| **Regeltabel / regelLabel** | Tabel waaraan de gebruiker regels toevoegt: kolomkoppen één keer bovenaan als zichtbaar label, velden zonder zichtbaar label maar met een unieke verborgen naam (`Omschrijving, regel 4`), regelnummer één keer in een smalle kolom `#`, verwijderknop met tooltip, gestippelde toevoegregel, optionele totaalregel en op een telefoon kaarten met de kop `Regel 4`. Een kolom met `uitleg` (ZES-B10) krijgt één i-icoon bij de kolomkop (op een telefoon bij de kolomnaam van de eerste regel); de naam van de kolomkop blijft de kop zelf. | `caption`, `kolommen`, `regels`, `onToevoegen`, `onVerwijderen`, `kanVerwijderen`, `detail`, `totalen`, `minBreedte`; `regelLabel(kolom, n)`; kolom: `uitleg` | [Regeltabel](componenten.html#regeltabel) |
| **SorteerKop / TabelWerkbalk / TabelGeenResultaat** | Sorteerbare kop met aria-sort, filterpaneel en afdrukken, lege filtertoestand. | `richting`, `onSorteer`, `filters`, `actieveFilters`, `afdrukken`, `acties` | [Tabelhulp](componenten.html#tabelhulp) |
| **Sorteerbaar** | Hangt sortering en een optioneel zoekfilter aan één tabel; zonder zoek geen werkbalk. | `rijen`, `kolommen`, `begin`, `zoek`, `zoekLabel`, `filters`, `actieveFilters`, `afdrukken` | [Sorteerbaar](componenten.html#sorteerbaar) |
| **Paginering** | Eén pagineringsbalk: Vorige, teller, Volgende, optioneel pagina-grootte. | `pagina`, `aantalPaginas`, `onPagina`, `tekst`, `samenvatting`, `grootte`, `groottes` | [Paginering](componenten.html#paginering) |
| **DataTabel** | Volledig geconfigureerde rapporttabel: kolomkeuze, sorteren, filters, paginering, zebra. | `titel`, `kolommen`, `rijen`, `instellingen`, `onWijzig` | [DataTabel](componenten.html#datatabel) |
| **Takenlijst / Taak** | To-do of checklist met selectievakje, titel, status, uitleg en actie. | `taken`, `label`, `leegTekst`, `voet`; per taak `afgevinkt`, `onWissel`, `status`, `extra`, `actie` | [Takenlijst](componenten.html#takenlijst) |
| **Reactiedraad** | Gesprek als boom van reacties (feature REACTIEDRAAD-1, `docs/BRONNENFORUM-FO.md` §5): type en status als pil met pictogram en woord, herkomstlabel, hoogstens drie niveaus inspringing en daarna plat met *Antwoord op …*, verwijderd door de schrijver, schrijfveld met soort bijdrage. Toestanden leeg (met *Nieuw gesprek*), laden, fout (*Opnieuw proberen*), alleen-lezen (slot met *Inloggen* en *Account maken*) en schrijven (tekst blijft staan bij een fout, alles uit tijdens het plaatsen). Haalt niets op. Varianten *Antwoordveld klapt uit* (standaard) en *Telefoon: draad als volgend scherm* (`volgendScherm`). | `reacties` (`id`, `ouderId`, `auteur`, `op`, `tekst`, `type`, `status`, `label`, `verwijderd`), `laden`, `fout`, `onOpnieuw`, `alleenLezen`, `alleenLezenSlot`, `onPlaatsen`, `onBeantwoorden`, `onOplossen`, `onMelden`, `onMarkeerAlsAntwoord`, `onNieuwGesprek`, `volgendScherm` | [Reactiedraad](componenten.html#reactiedraad) |
| **Gegevenslijst** | Sleutel-waardelijst met echte `dl`/`dt`/`dd`; per regel optioneel een `Statuslabel` en een actie; lege waarde als streepje met spraaktekst (VERVOLG-30-11-2). Gebruikt in *Wat de app las* (web en mobiel). | `items` (`sleutel`, `term`, `waarde`, `leeg`, `bedrag`, `status`, `actie` als element of `{ label, onKlik }`), `variant` (`standaard`/`dicht`), `uitlijning`, `scheiding`, `kolommen`, `totaal`, `laden`, `label`, `legeTekst` | [Gegevenslijst](componenten.html#gegevenslijst) |

## 6. Meerstapsformulieren

| Component | Wat het doet | Belangrijkste props | Catalogus |
|---|---|---|---|
| **Wizard** | Omhulsel voor een meerstapsformulier: stapper, voortgang, inhoud en voet. Opent standaard als modaal venster (`WizardVenster`); `weergave="ingebed"` alleen voor een gedocumenteerde uitzondering. | `stappen`, `huidig`, `onKies`, `vrijKiesbaar`, `afgerond`, `variatie`, `voortgang`, `voet`, `weergave`, `titel`, `ondertitel`, `icoon`, `onSluiten`, `breedte` | [Wizard](componenten.html#wizard) |
| **WizardVenster** | Het modale venster van elke wizard (25-11-2026, Stitch *zichtbaarheid-01*): 880 px (`breed` 1120, `vol` 1440), hoogstens 90vh, boven een vervaagde en verdonkerde pagina; vaste kop met icoonvlak, titel, "Stap X van N" en sluitknop, accentlijn, vaste stapperband, scrollende inhoud en vaste voet. Onder 640 px schermvullend met een compacte kop (sluiten, titel, "2/4"). Escape en de sluitknop roepen `onSluiten` aan; zonder `onSluiten` is het venster niet te sluiten (geen sluitknop, Escape doet niets; alleen voor het welkomstscherm bij de eerste start); een klik op de achtergrond sluit niet; focusval en terugzetten van de focus via Radix. `WizardVensterKnoppen` zet links Annuleren en rechts Vorige/Volgende. | `titel`, `huidig`, `totaal`, `ondertitel`, `icoon`, `onSluiten`, `bezig`, `breedte`, `stapper`, `voet`, `sluitOpEscape`, `sluitLabel`, `beginFocus`, `focusNaSluiten` | [Wizard](componenten.html#wizard) |
| **Stapper** | Stapnavigatie met aria-current, vinkjes en drie varianten. | `stappen`, `huidig`, `label`, `onKies`, `vrijKiesbaar`, `afgerond`, `variatie` | [Stapper](componenten.html#stapper) |
| **Trendlijn** | Het verloop van één cijfer als zachte lijn met verloop en eindpunt, zonder assen; een tabel voor schermlezers. Rekent niets uit en toont niets bij minder dan twee geldige punten. | `punten` (`label`, `waarde`, `tekst`), `titel`, `hoogte` | [Trendlijn](componenten.html#trendlijn) |
| **Kerncijfer / Kerncijfers** | Eén getal dat telt, met label, verandering en een korte lijn; een rij van vier voor het dashboard en de bovenkant van lijsten. Rekent niets uit: het getal komt van de rekenkern. | `label`, `icoon`, `waarde`, `context`, `trend` (`tekst`, `richting`, `beoordeling`), `reeks`, `href`, `formaat` (`tegel`/`hero`), `onder`, `niveau` | [Kerncijfer](componenten.html#kerncijfer) |
| **HerstelsleutelBlok** | De herstelsleutel van een werkomgeving op het herstelblad: acht genummerde groepen van vier tekens en een gemarkeerde controlegroep, drie per regel (VINGERAFDRUK-1j). Toont alleen; met `herstelsleutelGroepen`. Gebruikt in het venster *Herstelblad bewaren* van *Apparaten en versleuteling*. | `waarde`, `label`, `groepWoord`, `controleWoord`, `className` | [Herstelsleutel](componenten.html#herstelsleutel) |
| **VingerafdrukBlok** | De vingerafdruk van een publieke sleutel om op twee schermen te vergelijken: 64 hextekens in 16 groepen van vier, breed twee regels van acht en op een smal scherm vier regels van vier (VINGERAFDRUK-1). Toont alleen; met `vingerafdrukGroepen`, `vingerafdrukRegels`, `vingerafdrukEenRegel` en `base64urlNaarHex`. Gebruikt in het medewerkerportaal en bij *Apparaten en versleuteling*. | `waarde`, `label`, `className` | [Vingerafdruk](componenten.html#vingerafdruk) |
| **QrCode** | Een echte QR-code als SVG uit een tekst (`qrcode-generator`, in de browser gemaakt), altijd zwart op wit met een witte stille zone van vier modules, ook in het donkere thema. Beschrijvende naam voor een schermlezer; past de tekst niet (meer dan 2.331 bytes), dan staat er een melding. Gebouwd voor het sleutelscherm (ONTWERP-REGIE-1, 30-11-2026). | `waarde`, `label`, `grootte`, `className`; hulpfuncties `maakQrModules`, `qrPad` | [QR-code](componenten.html#qr-code) |
| **Vergelijkcode** | Een code die twee schermen met elkaar vergelijken, in groepen in een raster: breed drie rijen van vier, smal zes rijen van twee, gewone lettertype met tabelcijfers. Voor een schermlezer één tekst met spaties tussen de groepen; het raster zelf is verborgen. Toont alleen. | `code`, `groepGrootte` (5), `label`, `className`; hulpfunctie `vergelijkcodeGroepen` | [Vergelijkcode](componenten.html#vergelijkcode) |
| **Codeblok** | Één code in vaste-breedteletter met een kopieerknop, voor een waarde die de gebruiker moet bewaren of overtikken (herstelcode). Selecteerbaar met één klik; kopieert altijd de exacte `code`; meldt eerlijk *Gekopieerd* of *Kopiëren mislukt* in de knop en via een statusregio. Toont en kopieert alleen. | `code`, `label`, `weergave`, `compact`, `groot`, `kopieerTekst`, `gekopieerdTekst`, `kopieerFoutTekst` | [Codeblok](componenten.html#codeblok) |
| **Aftelling** | Telt zelf af tot een eindtijd: *Nog mm:ss geldig* met een aflopende balk (`Voortgangsbalk`). Rekent op de klok, stopt na verlopen en bij verwijderen, roept `onVerlopen` één keer aan en meldt zich bij een schermlezer alleen bij nog één minuut en bij verlopen (`aria-live="polite"`). | `tot` (`Date`), `onVerlopen`, `label`, `duur`, `className`; hulpfunctie `formatAftelling` | [Aftelling](componenten.html#aftelling) |
| **Voortgangsbalk** | Voortgang met role=progressbar; onbepaald zonder totaal. | `label`, `percentage`, `waardetekst`, `grootte`, `streepjes`, `toon` | [Voortgangsbalk](componenten.html#voortgangsbalk) |

## 7. Vensters en context

| Component | Wat het doet | Belangrijkste props | Catalogus |
|---|---|---|---|
| **Dialoog** | Modaal venster op Radix met focusval, Esc en focusherstel; `variant` kiest venster, zijpaneel of de lade die van onderen omhoog schuift. | `open`, `onOpenChange`, `titel`, `ondertitel`, `voet`, `formaat`, `variant`, `focusOpTitel` | [Dialoog](componenten.html#dialoog) |
| **HulpPaneel** | Niet-modaal zijpaneel met korte uitleg en uitklapbare lange uitleg; onderaan versie en status van de tekst, hoogstens drie gerelateerde pagina's en `Was deze uitleg nuttig?` (HULP-8). | `open`, `onOpenChange`, `titel`, `kort`, `uitgebreid`, `terugNaar`, `meta`, `gerelateerd`, `terugkoppeling` | [HulpPaneel](componenten.html#hulp) |
| **HulpKnop** | Het standaard help-icoon met label; opent het hulppaneel en geeft de focus terug. Zonder `hulpId` kiest de app de uitleg van de huidige route uit de gebruikershandleiding. | `titel`, `kort`, `uitgebreid`, `label`, `ariaLabel`, `compact`, `icoon` | [HulpKnop](componenten.html#hulpknop) |
| **VeldUitleg** | Het i-icoon naast een veldlabel (HULP-3): korte uitleg in een niet-modale popover, `Meer uitleg` opent het hulppaneel bij de alinea van het veld. Elk standaardveld krijgt het met de prop `uitleg`; de app bouwt die prop met `veldUitleg(route, element)` uit `apps/web/src/hulp/veldhulp.ts`. Ontwerp ZES-B9 (operator-opdracht, zonder Stitch): `design/verkenning-premium/hulp-herkomst.html` — pictogram 16 px in een rond vlak van 28 px (aanraakdoel 44 px), indigo bij aanwijzen en open, popover dekkend met dunne rand en zachte schaduw. In een `Keuzerondjegroep` staat het icoon buiten de legend, zodat de groepsnaam alleen het label is. | `label`, `uitleg` (`kort`, `onMeer`, `anker`, `titel`, `meerLabel`) | [VeldUitleg](componenten.html#velduitleg) |
| **Schermhulp** | Vaste hulp bij een scherm: velden, regels en let-op-punten. | `inhoud` (`kort`, `velden`, `regels`, `letOp`), `onthoudSleutel`, `niveau` | [Schermhulp](componenten.html#hulp) |
| **Actiedialoog** | Dialoog voor één handeling (bevestigen of bewaren) op `Dialoog`: Annuleren en een primaire of gevaar-knop; tijdens *bezig* knoppen uit en niet te sluiten; fout als `Melding` (kritiek, of aandacht bij een weigering). Een promise uit `onBevestig` laat de dialoog zelf bezig en fout beheren (COMPONENT-STANDAARD-1, 30-11-2026). Tests: `packages/ui/src/componenten/Actiedialoog.test.tsx`. | `open`, `titel`, `tekst`, `bevestigLabel`, `annuleerLabel`, `bevestigIcoon`, `gevaar`, `kanBevestigen`, `onBevestig`, `onSluit`, `onKlaar`, `bezig`, `fout`, `foutTitel`, `foutTekst`, `children` | [Actiedialoog](componenten.html#actiedialoog) |

## 8. AI en begeleiding

| Component | Wat het doet | Belangrijkste props | Catalogus |
|---|---|---|---|
| **AiKnop** | Algemene AI-knop met popover, reden en lokale terugval. | `label`, `uitleg`, `beschikbaar`, `redenUit`, `instellenHref`, `bezig`, `lokaal` | [AI-knoppen](componenten.html#ai-knoppen) |
| **AiToverknop** | De ene AI-knop naast een veld of blok; de router bepaalt de toestand. Werkend: verloop, gloed en glinsterpunt; de uitleg toont *Wat AI hier kan doen*, *U beslist* en per weigerreden een blok met de weg eruit (AI-KNOP-4). De app geeft via `AiKnopContext` door of de gebruiker AI mag instellen en de terugval per functie. | `functie`, `label`, `watAiDoet`, `toestand` (ook `uit_voor_rol`), `bestemming`, `terugval`, `magAiInstellen`, `onStart` | [AI-knoppen](componenten.html#ai-knoppen) |
| **TipPromptKaart** | Onopvallende tip-/partnerkaart met actie en uitklapbare uitleg. | `id`, `label`, `titel`, `beschrijving`, `actie*`, `uitleg`, `onDismiss` | [TipPromptKaart](componenten.html#tipprompt) |
| **BannerKaart** | Advertentiekaart met plaatshouderbeeld, actie en uitleg. | `id`, `label`, `titel`, `afbeelding`, `actie*`, `uitleg`, `onDismiss` | [BannerKaart](componenten.html#bannerkaart) |

## 9. Documenten en rapporten

| Component | Wat het doet | Belangrijkste props | Catalogus |
|---|---|---|---|
| **RapportContainer** | A4-achtige container voor rapporten en afdrukbare overzichten. | `titel`, `ondertitel`, `voet`, `breed` | [RapportContainer](componenten.html#rapportcontainer) |
| **Watermerk** | Diagonaal watermerk over een document of scherm. | `tekst`, `toon`, `grootte`, `dekking` | [Watermerk](componenten.html#watermerk) |
| **BriefDocument** | Brief of memo met afzender, geadresseerde, datum en body. | `afzender`, `geadresseerde`, `datum`, `onderwerp`, `logo`, `voet` | [BriefDocument](componenten.html#briefdocument) |
| **Documentviewer** | Toont een afbeelding of pdf met uitzoomen, percentage, inzoomen en draaien (`Knop alleenIcoon`; toetsen `+ - 0 r` in het documentvlak), laden en fout, en optioneel markeringen (VERVOLG-30-11-2). Gebruikt voor het scanbeeld in `InkoopScanPagina`. **`markeringen`**: `{ x, y, breedte, hoogte, soort: 'gevonden' \| 'hulp', label }[]` in relatieve coördinaten 0–1 van de pagina (oorsprong linksboven), begrensd tot de pagina, schalen mee met zoom en draaien; zonder prop niets. De posities komen van de OCR (woordposities), nooit van een taalmodel; de viewer rekent en leest niets. | `bron` (`soort`, `url`; of `soort: "html"` met `srcDoc`, `sandbox`, §12e), `titel`, `status`, `laadTekst`, `foutTekst`, `markeringen`, `hoogte` | [Documentviewer](componenten.html#documentviewer) |

## 10. Visualisatie en indeling

| Component | Wat het doet | Belangrijkste props | Catalogus |
|---|---|---|---|
| **Grafiek** | Staaf-, lijn-, taart- of metergrafiek met tekstalternatief. | `soort`, `gegevens`, `titel`, `eenheid`, `kleuren`, `beweging`, `hoogte`, `meterMaximum`, `onKies`, `band` (gevuld vlak tussen twee reeksen, LIQ90-BAND) | [Grafiek](componenten.html#grafiek) |
| **KleurKiezer** | Kleur per reeks of segment, met contrastmeting en eerlijke waarschuwing. | `items`, `kleuren`, `onWijzig` | [KleurKiezer](componenten.html#kleurkiezer) |
| **SleepZones** | Twee sleepgebieden met maxima en een toetsenbordalternatief. | `items`, `geplaatst`, `max`, `onWijzig`, `renderItem` | [SleepZones](componenten.html#sleepzones) |

## 11. Revisiehistorie

| Component | Wat het doet | Belangrijkste props | Catalogus |
|---|---|---|---|
| **Revisiehistorie** | Bewaarde versies met wie, wanneer, diff en herstelknop; herstellen schrijft een nieuwe versie. | `revisies`, `veldLabels`, `magHerstellen`, `onHerstel`, `onOpnieuw`, `fout` | [Revisiehistorie](componenten.html#revisiehistorie) |

## 11b. Statusbalkonderdelen (STITCH-CATALOGUS-2, 25-11-2026)

Alle zichtbare tekst komt van de app (i18n, I10); de componenten verzinnen geen tekst. Standaardvarianten uit
`tools/componenten/immersief/keuze.json` (KEUZE-1): een wisseling van stand vloeit op dezelfde plek over (opacity en
transform, `--anim-normaal`), niets beweegt in rust; met `html.animaties-uit` direct de eindtoestand.

| Component | Wat het doet | Belangrijkste props | Catalogus |
|---|---|---|---|
| **Statusitem** | Eén item in de statusbalk: pictogram en korte tekst in de kleur van de toon; `span`, knop (`onClick`, met `aria-haspopup="dialog"`) of koppeling (`href`). | `icoon`, `toon` (succes, aandacht, kritiek, info, neutraal), `titel`, `live`, `onClick`, `uitgeklapt`, `href`, `label`, `stand` | [Statusitem](componenten.html#statusitem) |
| **Verbindingsstatus** | Online of offline (netwerkmelding van de browser) en de vier standen van de Hub-verbinding. | `stand`, `tekst`, `live` | [Verbindingsstatus](componenten.html#verbindingsstatus) |
| **Bewaarstatus** | Automatisch bewaren met de lade *Bewaargeschiedenis*; alleen een mislukte opslag is een live-regio. | `stand`, `laatsteBewaard`, `momenten`, `opnieuw`, `onNegeer`, `teksten` | [Bewaarstatus](componenten.html#bewaarstatus) |
| **AiStatusitem** | De AI-samenvatting als koppeling en de voortgangschip met vulling tijdens het installeren (*Vullende chip*). | `samenvatting`, `voortgang` | [AI-stand](componenten.html#ai-statusitem) |
| **Syncstatus** | De stand van de sync uit `SyncStatus` (uit, wacht, verstuurd, geweigerd, conflict) als koppeling; alleen als component, niet in de balk van het product (C7). | `status`, `href`, `conflictHref`, `laatstVerstuurd`, `teksten`; `syncstand()` | [Syncstatus](componenten.html#syncstatus) |

## 11c. Formulier- en weergavebouwstenen (COMPONENT-STANDAARD-1, 30-11-2026)

Tien kandidaten uit de inventaris zijn gebouwd in `packages/ui`, op de bestaande bouwstenen (Invoerveld, Datumveld,
Keuzelijst, Knop, VeldFout, Statuslabel, Skelet) en de tokens; geen nieuwe visuele taal. Het ontwerp is door Claude
gemaakt met toestemming van de operator in de sessie van 30-11-2026 en wacht op bevestiging (`design/REVIEW.md`,
sectie *Formulier- en weergavebouwstenen*). Tests: `packages/ui/src/notatie.test.ts` en
`packages/ui/src/componenten/standaardisatie-ronde3.test.tsx`. De schermen in `apps/` gebruiken ze nog niet; de
gebruikscontrole noemt bij een los bouwsel nu het bestaande component.

| Component | Wat het doet | Belangrijkste props | Catalogus |
|---|---|---|---|
| **Gegevenslijst** | Sleutel-waarde met echte `dl`/`dt`/`dd`; naast elkaar vanaf een container van 26rem, onder elkaar op een telefoon; bedragen rechts in tabular-nums; lege waarde met spraaktekst. | `items` (`term`, `waarde`, `bedrag`, `leeg`, `actie`), `kolommen`, `uitlijning`, `scheiding`, `totaal`, `laden` | [Gegevenslijst](componenten.html#gegevenslijst) |
| **Knoppengroep / Knoppenrij** | Segmentknop: één keuze (`role="radiogroup"`, één tabstop, pijltoetsen, Home/End) of meerdere (`aria-pressed`); Knoppenrij is een benoemde groep losse knoppen. | `label`, `opties`, `waarde`, `onWijzig`, `meervoudig`, `grootte`, `volleBreedte`; `uitlijning` | [Knoppengroep](componenten.html#knoppengroep) |
| **Veldgroep** | `fieldset` met `legend`, hulptekst en groepsfout (VeldFout), beide via `aria-describedby`; kolommen per containerbreedte. | `legenda`, `verborgenLegenda`, `beschrijving`, `fout`, `kolommen`, `uitgeschakeld`, `variant` | [Veldgroep](componenten.html#veldgroep) |
| **Laadindicator** | Ring met `role="status"` en label; verschijnt na 400 ms; stil bij `prefers-reduced-motion` en `html.animaties-uit`. | `label`, `grootte`, `inline`, `toon`, `zichtbaarLabel`, `vertraging`, `blok` | [Laadindicator](componenten.html#laadindicator) |
| **Tijdveld** | `uu:mm` in 24-uursnotatie met masker, normaliseren bij verlaten, `min`/`max` en stappen met pijltoetsen; hulpbron `tijd-invoer.ts`. | `waarde`, `onWijzig`, `onGelezen`, `min`, `max`, `stap` | [Tijdveld](componenten.html#tijdveld) |
| **Afbeelding** | Vast kader met verhouding en `object-fit`; verplichte `alt` of expliciet `decoratief`; terugval met *Opnieuw proberen*; met bijschrift een `figure`. | `src`, `alt`/`decoratief`, `verhouding`, `pasIn`, `terugval`, `bijschrift` | [Afbeelding](componenten.html#afbeelding) |
| **Maskerveld** | Nummerveld met vaste notatie voor btw-id (NL), KvK en BSN; regels en bronnen in `nummer-notatie.ts` (KEUZE-1-C6 in `BESLUITEN-FISCAAL.md`); VIES alleen via de aanroeper. | `soort`, `waarde`, `onWaarde`, `vies`, `onControleerVies` | [Maskerveld](componenten.html#maskerveld) |
| **Periodekiezer** | Boekjaar, maand of btw-tijdvak met Vorige/Volgende; over de jaargrens alleen naar een bekend jaar; status van het jaar in tekst. | `soort`, `waarde`, `onWijzig`, `jaren`, `toonStatus` | [Periodekiezer](componenten.html#periodekiezer) |
| **Datumbereik** | Twee Datumvelden *Vanaf*/*Tot en met* met de controle *De einddatum ligt vóór de begindatum.* en voorinstellingen (kalendermaand, -kwartaal, -jaar). | `van`, `tot`, `onWijzig`, `voorinstellingen`, `vandaag`, `min`, `max` | [Datumbereik](componenten.html#datumbereik) |
| **Adresveld** | Postcode (`1234 AB`), huisnummer, toevoeging, straat en plaats in een Veldgroep; opzoeken alleen via de callback van de aanroeper. | `waarde`, `onWijzig`, `fouten`, `verplicht`, `onZoekAdres` | [Adresveld](componenten.html#adresveld) |

---

## 12. Uitbreidingen van 23-11-2026

Alle punten onder "Toegevoegd of verfijnd" in [`componenten.html`](componenten.html) zijn gebouwd. Deze
tabel is de leesbare samenvatting; de code en de tests zijn de bron van waarheid.

| Component | Wat er is toegevoegd |
|---|---|
| **Knop** | `bezig` (spinner, `aria-busy`, automatisch uitgeschakeld), `pijl` (`vorige`/`volgende`) en `kopieerWaarde` met het klembordresultaat in de knop. |
| **Kaart** | `samenvatting`, `alsLink` met `href` of `onClick` en één focusstaat, `leeg`, `accent` en `accentLabel` (zichtbare statuschip, ook als beschrijving bij de link). |
| **Invoerveld** | `Tekstvak`, `Datumveld` (dd-mm-jjjj, validatie op onmogelijke datums, `min`/`max`, geen masker bij plakken), `invoerGrootte` (`compact` houdt 44 px) en `Datumveld`-foutkoppeling. |
| **Keuzelijst** | Zoekbare variant (`zoekbaar`, met `"automatisch"` boven twaalf opties; standaard native), `leegLabel`, een verborgen formulierveld met dezelfde `name`, `disabled`, `form` en `defaultValue`, en `MeervoudigeKeuzelijst` met chips. |
| **Bedragveld / Getalveld** | Rekenmachine met exacte breuken, `toonContractvorm`, plaknormalisatie (`€ 1.234,56`, `1,234.56`), `eenheid`, `stap`, `min` en `max`. |
| **Bedrag** | `leeg`, `valutapositie` (`voor`/`na`) en `kopieerbaar` dat de contractwaarde kopieert. |
| **Aantal / Percentage** | `eenheid` met vaste spatie en spraaktekst, `compact`, `variant="tabel"`, `zonderTeken` en `basis="fractie"`. |
| **Statuslabel** | `status`/`Domeinstatus` met `statusToon`, `teller` en `verwijderbaar`. |
| **Melding** | `sluitbaar`, `duur` (alleen bij succes) en `foutcode`. |
| **Toestanden** | `TabelLeeg`, `FoutToestand` en `minHoogte` op `LegeToestand` en `LaadSkelet`. |
| **Paginakop** | `terug`, `status` en `compact`. Titel en acties staan op één regel zolang de titel minstens 20rem houdt; anders lopen de acties eronder door (SAL-UI-REVIEW-1: geen titel van één woord per regel naast veel filtervelden). |
| **Tabel** | `variant="kaarten"` met `TabelCel.label`, echte labels/rollen in de kaartvariant, een kopregel die op telefoonbreedte volledig verdwijnt en `sorteerKeuze` voor een zichtbare sorteerbediening, plus `TabelLeeg`/`TabelScroller` die scrollpositie en focus behouden. Nieuw: `SorteerKeuze` (`kolommen`, `staat`, `onWijzig`) als standaardinhoud voor `sorteerKeuze`, op de standaard `Keuzelijst`; `Sorteerbaar` geeft daarvoor `staat` en `zetSortering` door. |
| **Tabelhulp** | Actieve filters in `TabelGeenResultaat`, `onExporteren`, `kolomkeuze` en een in de URL bewaarde sorteerstand (`urlSleutel`). |
| **Paginering** | `compact`, `gaNaar` met een Nederlandse fout bij een ongeldige pagina (leeg is geen wijziging), en `oneindig` (meer laden). |
| **Sorteerbaar** | `urlSleutel`, `leeg`-slot en `kolomkeuze`. |
| **DataTabel** | `celWeergave`, `rijActies`, `subtotaalNa`, `rijSleutel` voor focusbehoud, `variant="kaarten"` met echte labels/rollen en een zichtbare sorteerkeuze op telefoonbreedte. |
| **Takenlijst** | `groep`, `prioriteit` met stabiele sortering en `verschuifbaar` met `onVerplaats`. |
| **Revisiehistorie** | `vergelijk="naast"`, filter op gebruiker en datum, en `onTerugdraaien`. |
| **Wizard / FormulierVoet** | `onVoltooien`, `stapValidatie`, `conceptBewaren`, `bezig`, `uitleg` en `sticky`. |
| **Stapper** | `horizontaalScrollend`, `fouten` en `compacteTeller`. |
| **Voortgangsbalk** | `stappen`/`markeringen`, `schatting` en `onAnnuleer`. |
| **Dialoog** | `sluitOpEscape`, `variant="zijpaneel"`, `variant="lade"` (blad van onderen, met greep) en `useBevestigDialoog` met een promise. |
| **Zoekkeuze** | `meervoudig` met chips, `maakNieuw` en `recent`. |
| **Keuzekaarten** | `aanbevolen` met uitleg, `vergelijking` en `compact`. |
| **AiKnop / AiToverknop** | `compact`, `voortgang` en `gebruikteGegevens` (waarom-venster). |
| **TipPromptKaart** | `compact`, `gelezen`/`onGelezen` en een rapportformulier (`rapporteerVraag`). |
| **BannerKaart** | `video`, `vertoningslimiet` en `BannerCarrousel`. |
| **HulpPaneel / Schermhulp** | Zoekveld en openen bij een alinea of onderdeel (`beginBijAlinea`, `beginBij`). De prop `bronnen` is op 30-11-2026 verwijderd (HULP-5, C-P10): bronnen staan alleen intern in `docs/hulp-bronnen/` en nooit in de DOM. |
| **HulpKnop** | `compact` (bestond), `onzichtbaar`, `zoekbaar` en `beginBijAlinea`; het `hulpId`-register en de dekkingstest bestaan al. `bronnen` is verwijderd (HULP-5). Sinds 30-11-2026 ook gestuurd met `open`/`onOpenChange` (veldhulp, F1 en deep link openen hetzelfde paneel). |
| **RapportContainer** | `paginanummer`/`totaalPaginas`, `kopHerhalen` en een `watermerk`-slot. |
| **Watermerk** | `herhaal`, `alleenAfdruk` en een gegarandeerd decoratieve laag (`aria-hidden`). |
| **BriefDocument** | `Adresblok`, een `ondertekening`-slot en `bijlagen`. |
| **Grafiek** | `zoom`, `vergelijking` en export naar PNG/CSV. |
| **KleurKiezer** | `contrastAdvies`, themaswatches (`thema`) die op thema- en kleurschemawijzigingen reageren en hex-invoer met validatie. |
| **SleepZones** | `max`-teller met bewoording, `ongedaan` en `richting="lijst"` (of `variant="lijst"`) voor een verticale lijst. |

Nieuwe hulpbronnen: `klembord.ts`, `rekenmachine.ts`, `datum-invoer.ts` en `eenheden.ts`. Nieuwe
tests: `verfijningen.test.ts` (9 tests) en `verfijningen-componenten.test.tsx` (56 tests).

---

## 12b. Uitgesproken en meeslepend (Stitch, 23-11-2026)

Op verzoek van de operator zijn kaarten, vensters, meerstapsformulieren en invoervelden opvallender en
meeslepender gemaakt. De ontwerpen staan in Stitch-project `13070974347343456167`; het verdict en de
herkomst staan in [`design/REVIEW.md`](../design/REVIEW.md), sectie *Componenten: uitgesproken en
meeslepend*. De drie referentiebladen zijn:

- `design/stitch/componenten-immersief-01-kaarten-invoer.{png,html}` (licht);
- `design/stitch/componenten-immersief-02-vensters-wizard.{png,html}` (licht);
- `design/stitch/componenten-immersief-03-donker.{png,html}` (donker).

Wat daaruit is gebouwd:

| Onderdeel | Uitgesproken vorm |
|---|---|
| **Kaart** | Een 2px accentrand van primair naar secundair (`accent`, standaard `primair`), een getint icoonvlak (`icoonvlak`, standaard aan), een rustige hover/focusstaat bij `alsLink` en dezelfde vorm in licht, donker en hoog contrast. In rust de PodiumNext-schaduw van niveau 1 (`--pn-schaduw-1`); een klikbare kaart tilt bij aanwijzen of focus naar niveau 3 (`--pn-schaduw-3`, `kaart·D1`; KAARTSCHADUW-1, vervangt D-8). |
| **Dialoog** | Een brede kop met icoonvlak (`icoon`), een klein label (`label`) en een accentlijn onder de kop (`accent`). Op een telefoonblad en in de lade (`variant="lade"`) verschijnt een greep; de lade schuift van onderen omhoog, blijft boven de statusbalk en houdt de deklaag, focusval, Escape en focusherstel van Radix. De frostglasregel (D-9) blijft ongewijzigd. |
| **Stapper / Wizard** | De stapper toont een verbonden lijn en kaartstaten (`data-stap-stand`: actief, afgerond, fout, wacht). De wizard staat standaard in een paneel (`alsKaart`) en houdt de voet sticky (`stickyVoet`). |
| **Invoer** | `labelMeta` rechts naast het label, een focusvlak, een fouticoon in de foutregel, een kalenderpictogram in `Datumveld` en dezelfde 44px-maat. De invoerrand blijft `outline` (D-1). |
| **Melding** | Een icoontegel en een linkeraccentrand, zodat de melding zich onderscheidt zonder kleur als enige drager (D-4). |

De catalogus hierboven is met dezelfde vorm opnieuw gegenereerd. De Stitch-bladen gebruikten in hun
voorbeeldbedragen een spatie vóór de decimalen en een punt in het foutvoorbeeld; dat is niet overgenomen.
De implementatie houdt de Nederlandse notatie (`€ 12.450,00`, `1.493,82`).

---

## 12c. Uitbreidingen van ronde 2 (25-11-2026)

Uitsluitend additief: bestaande props, standaardwaarden, klassen en gedrag zijn ongewijzigd. De vormen zijn
overgenomen van de lokale uitvoeringen in `apps/web`, zodat het omzetten daar geen zichtbare verandering geeft.
Tests: `packages/ui/src/ronde2-componenten.test.tsx`. Catalogus: secties *Knop: link, alleen-icoon, gedrukt
en rij*, *Uitklapkop*, *Selectievakje, Keuzerondje en Schakelaar*, *Tabs* en *Kleinere uitbreidingen*.

| Component | Wat er is toegevoegd | Voorbeeld |
|---|---|---|
| **Knop** `variant="link"` | Inline in lopende tekst: onderstreept bij hover, mag afbreken; op een telefoon of aanraakscherm minstens 44 px hoog, zonder padding of `nowrap`. | `<Knop variant="link" aria-expanded={open} aria-controls={id}>meer</Knop>` |
| **Knop** `alleenIcoon` | Vierkant 44 px, alleen het pictogram; `aria-label` verplicht (typefout én runtimefout zonder). | `<Knop alleenIcoon icoon={<Settings size={18} />} aria-label="Instellingen" variant="secundair" />` |
| **Knop** `gedrukt` | `aria-pressed` met een zichtbare actief-stijl (primaire vulling); zonder prop geen `aria-pressed`. | `<Knop variant="secundair" gedrukt={aan} onClick={wissel}>Open</Knop>` |
| **Knop** `variant="rij"` | Volle breedte, links uitgelijnd, meerregelige inhoud, geen `whitespace-nowrap`. | `<Knop variant="rij" onClick={open}><strong>…</strong><span>…</span></Knop>` |
| **Knop** `badge` / `badgeToon` (AI-PILOOT-1, 28-11-2026) | Telstip rechtsboven op de knop, decoratief (`aria-hidden`; het aantal hoort in de `aria-label`). Boven 99 staat `99+`; `0`, `null` en `undefined` tonen niets. Toon `aandacht` (standaard), `primair` of `kritiek`. Zonder prop is de knop ongewijzigd. | `<Knop alleenIcoon variant="secundair" icoon={<Plane size={20} />} aria-label="Autopilot: 3 concepten" badge={3} />` |
| **Uitklapkop** (nieuw) | Accordeon-trigger met chevron achteraan die meedraait; `aria-expanded`/`aria-controls`; optioneel in een kop. | `<Uitklapkop open={open} paneelId={id} meta="3 open" kopNiveau={3} onClick={wissel}>Signaleringen</Uitklapkop>` |
| **Selectievakje / Keuzerondje / Keuzerondjegroep / Schakelaar** (nieuw) | Native invoer met label, hulptekst, fout (VeldFout), eigen `id`; schakelaar met `role="switch"`; 44px-aanraakdoel. | `<Schakelaar label="Automatisch" checked={aan} onChange={(e) => zet(e.target.checked)} />` |
| **Tabs** (nieuw) | `tablist`/`tab`/`tabpanel`, roving tabindex, pijl links/rechts, Home en End, uitgeschakelde tabs overgeslagen; variant `onderstreept` of `pil`. | `<Tabs label="Onderdelen" actief={tab} onWijzig={zetTab} tabs={[{ id: "a", label: "Overzicht", inhoud: … }]} />` |
| **Melding** | `compact` (inline-span voor rij of cel), `id`, `tabIndex` en `ref`. | `<Melding toon="kritiek" compact id="fout-1" titel="Bedrag ontbreekt." />` |
| **Melding** (MOB-UI-1b) | `titel` is optioneel: zonder titel staat de inhoud naast het pictogram; `rol` (`"alert"` of `"status"`) overschrijft de live-regio; het kader draagt `data-melding`. Test in `packages/ui/src/componenten.test.tsx`. | `<Melding toon="aandacht" rol="status">Let op de termijn.</Melding>` |
| **TabelKop** | `rijkop`: `scope="row"` in celopmaak. | `<TabelKop rijkop>Debiteuren</TabelKop>` |
| **TabelScroller** | `maxHoogte`: verticaal scrollen met sticky kopregel. | `<TabelScroller label="Rechten" maxHoogte="60vh">` |
| **Tabel** | `caption` mag weg als `aria-label` of `aria-labelledby` is gegeven; zonder naam een fout. | `<Tabel aria-label="Meekijkstand">` |
| **Invoerveld / Tekstvak / Keuzelijst** | Eigen `id` wordt gerespecteerd (hulp- en fout-id's volgen); `mono` voor sleutels en certificaten. In de zoekbare Keuzelijst worden `id` en `mono` niet doorgegeven. | `<Invoerveld id="api-sleutel" label="API-sleutel" mono />` |
| **Invoerveld** `zoek` | Zoekpictogram links, wisknop rechts zodra er tekst staat en `onWissen` is gegeven (`wisLabel`, standaard "Zoekveld wissen"). | `<Invoerveld label="Zoeken" zoek value={q} onChange={…} onWissen={() => setQ("")} />` |
## 12d. Immersieve varianten, kandidaten en de gebruikscontrole

**Standaard aan (besluit IMMERSIEF-STANDAARD-1, 12-12-2026).** Een component uit `packages/ui` toont zonder opt-in
zijn standaardvariant uit `keuze.json`; `immersief={false}` maakt het statisch en een string-code (bijvoorbeeld
`"kaart·D1"`) of `scherm-keuze.json` kiest een andere variant. Nieuw met de prop `immersief`: **Kaart** (`kaart·D1`
*Hoogteniveaus*: een klikbare kaart tilt bij aanwijzen of focus 3 px op naar schaduwniveau 3 en zakt bij indrukken),
**Melding** (`melding·8` *Stil bijwerkend*: kleur, vlak en rand vloeien in 400 ms over, zonder extra markering),
**Statuslabel** (`statuslabel·4` *Statuswissel*: kleur vloeit over en de nieuwe inhoud rijst 5 px op, niet bij het
eerste tonen), **LegeToestand**, **Laden** en **LaadSkelet** (`toestanden·4` *Skelet naar inhoud*: eenmalig 400 ms
invagen), **Tabel** (`tabel·4` *Rij en kolom lichten op*: rij en kolom krijgen `--immersie-gloed`, de cel een tweede laag;
de rij ook bij focus; compact alleen de rij) en **Dialoog** (`dialoog·1` *Schalen vanuit de knop*: het gecentreerde
venster groeit in 280 ms uit de knop met schaduw `--pn-schaduw-3`). Elk effect draagt `data-im-rol`. De gebouwde
varianten staan in [`tools/componenten/immersief/README.md`](../tools/componenten/immersief/README.md); tests in
`packages/ui/src/immersief-standaard.test.tsx`.

**Op aanvraag (IMMERSIEF-STANDAARD-2).** Met `immersief="<code>"` of `scherm-keuze.json`: Knop `knop·6`
*Veerkrachtig indrukken*, Kaart `kaart·4` *Klikbare kaart*, Melding `melding·1` *Inschuiven* (zonder tijdbalk) en
`melding·3` *Kritiek met accentrand*, Tabs `tabs·3` *Paneel vervaagt in*, Paginakop `paginakop·1` *Gestaffeld
binnenkomen* en Dialoog `dialoog·3` *Waarschuwing*. De standaard van Datumveld (`datumveld·3`, de uitgeschreven datum
in een infovak) en Keuzelijst (`keuzelijst·2`, de pijl draait en kleurt primair) heeft nu ook zichtbare CSS. Knop, Tabs
en Paginakop dragen `data-im-rol` uit `keuze.json` (`immersieRolVoor`).

**IMMERSIEF-BATCH-3 (13-12-2026).** Vijf standaardvarianten uit `keuze.json`, letterlijk naar de catalogus gebouwd:
**Knoppengroep** `knoppengroep·1` *Glijdende pil* (`nieuw/knoppengroep.mjs` r.97–103: rij met rand `outline-variant`,
3 px binnenruimte en hoek 12 px; onder de gekozen optie een pil `surface-container-lowest` met hoek 9 px, schaduw
`0 1px 3px` 20 % en een binnenrand `--immersie-rand`, die in 380 ms `cubic-bezier(.2,.8,.2,1)` naar een nieuwe keuze
glijdt; de pil krijgt de gemeten plaats en maat van de gekozen optie, omdat de opties hier zo breed zijn als hun tekst
en kunnen afbreken; meerkeuze heeft geen pil; `data-im-rol="ondersteunend"`; de rij heeft geen tussenruimte (r.98),
elke optie gewicht 600 (r.58), focusring 3 px `secondary` op 2 px (r.66) en een uitgeschakelde optie `on-disabled` met
dekking .75 (r.70)); **Tabs**: de glijdende pil van `tabs·2` (`extra/tabs.mjs` r.22–25: vlak 4 px van boven en onder,
hoek 4 px, schaduw `0 1px 2px` 12 %, 240 ms) is gebouwd voor pil-tabs, maar alleen waar een scherm of de prop
`immersief="tabs·2"` hem kiest; de standaard blijft `tabs·1` uit `keuze.json`. De pil van knoppengroep en tabs glijdt
alleen na een klik of toets op een andere optie; verandert de waarde van buiten, dan staat hij direct op zijn plek
(budgetregels 2 en 5); **Datumveld**: vandaag is in de kalender van
`datumveld·D1` een streepje van 12×2 px onder de dag (`diepte/datumveld.mjs` r.140–141; met `forced-colors: active`
blijft de ring van de basiskalender), en `datumveld·D2` krijgt het lezingkaartje met vinkje in een vak van minstens
84 px met `role="status"` (r.94, r.165); bij een fout neemt de veldmelding de plek en minimale hoogte van dat vak in en blijft zij in de stroom (r.165–167; de hulptekst blijft bij een fout staan, r.155), zodat het blad leeg, met lezing en met fout even hoog is en de uitleg-popover op een smal scherm het blad laat meegroeien in plaats van over de inhoud eronder te vallen, de foutkuil en de rand links van de kalenderknop (r.151–176); **Zoekkeuze** `zoekkeuze·D1`
*Zwevende lijst met contactschaduw* (`diepte/zoekkeuze.mjs` variant A: veld in rust verzonken, bij focus of open 1 px
omhoog naar niveau 2 met een contactschaduw eronder, lijst op niveau 3 die in 260 ms verschijnt, actieve optie tonaal
met een streep `secondary` links, gekozen optie vet met vinkje, opties 44 px hoog, de pijl draait met `rotate` in
220 ms (r.79–80); uitgeschakeld met de stippelrand van Invoer en de pijl in `on-disabled`, net als de pijl van Keuzelijst, zodat hij ook in hoog contrast zichtbaar is; geen spellingscontrole op de invoer); **FormulierVoet** `formuliervoet·2`
*Opslaan wordt bevestiging* (`deel-b.mjs` r.191–195: in de voet schuift bij een `Knop` met `voltooid` het label 8 px
omhoog weg en de bevestiging van onderen in, in 250 ms, op het vlak `status-succes-tekst`; de knop houdt de breedte van
zijn label; alleen een knop die `voltooid` doorgeeft, ook als `false`; bij voltooid is de toegankelijke naam
`voltooidLabel`, net als bij een Knop met `voltooid` buiten de voet). Alle vijf: donker in elk donker thema, met
*Alle animaties uit* en minder beweging direct de eindtoestand, hoog contrast zonder diepte; `immersief={false}`
statisch. Test `packages/ui/src/immersief-batch-3.test.tsx`.

**IMMERSIEF-BATCH-4 (13-12-2026).** Acht standaardvarianten uit `keuze.json`, letterlijk uit de catalogus overgezet
(niets nieuw ontworpen; elke duur binnen het bewegingsbudget van `docs/IMMERSIEF-BEELDTAAL.md` §4, hoogstens 300 ms).
Alle acht hebben de prop `immersief` (zonder prop de standaard, `false` statisch, een code wint) en dragen
`data-immersief` en `data-im-rol`. **Schakelaar** `schakelaar·4` *Standtekst die meeschuift* (`extra/schakelaar.mjs`
r.12–16, 200 ms); **Selectievakje** `selectievakje·1` *Tekenend vinkje* (hoek 8 px, vinkje met `scaleX` in 200 ms,
`nieuw/selectievakje.mjs` r.82–86); **Keuzerondje** en **Keuzerondjegroep** (lijst) `keuzerondjes·8` *Tegels met
vinkpunt*, gelijkgetrokken naar een gewone lijst: een cirkel van 24 px (rand 2 px `outline`, vlak
`surface-container-lowest`) met een punt van 12 px `primary` dat met een veer groeit; aanwijzen en gekozen rand
`primary`, focus 3 px `secondary` op 2 px, uitgeschakeld vlak `disabled-vlak` met punt `on-disabled`, fout rand `error` op
`status-kritiek-vlak` (`nieuw/keuzerondjes.mjs` r.24–41, r.119); het native rondje blijft de bediening; de kaarten
houden het rondje van de browser; **Paginering** `paginering·1` *Verschuivende pil* (alleen met `nummers`, niet
compact: pil `primary` met hoek 10 px onder de huidige pagina, die na een handeling in 300 ms glijdt; nummers minstens
44 × 44 px; positiebalk van 4 px; `deel-b.mjs` r.46–54); **ToastHouder** `toast·1` *Stapel met diepte* (lagen 12 px
hoger en 5 % kleiner vanaf het midden onder, binnenkomst 14 px en 98 % in 300 ms, `nieuw/toast.mjs` r.73, r.81–86);
**Voortgangsbalk** `voortgangsbalk·7` *Aandacht bij bijna vol* (alleen voor een capaciteitsmeter, prop `meter`; nooit
voor taakvoortgang: vanaf 90 % vaagt de aandachtstoon `status-aandacht-tekst` in en verschijnt de waarschuwing
"▲ Bijna vol." met `aria-valuetext` "…, bijna vol"; het advies erbij geeft de aanroeper met `bijnaVolTekst` (de
catalogus: "Bijna vol: ruim oude scans op of breid uit." voor de opslag van bonnetjes). Bewuste keuze: nog geen scherm
geeft `meter` mee; welke meters dat krijgen, wacht op een besluit van de operator;
`extra/voortgangsbalk.mjs` r.21–24, r.47–49, r.93); **Zoekveld** `zoekveld·6` *Aantal als pil in
het veld* (veer 80 → 118 → 100 % in 200 ms; `false` zonder pil, de statusregel blijft; `nieuw/zoekveld.mjs`
r.165–169); **Tip** `tooltip·1` *Uitgroeien uit de trigger* (onder en boven groeit de tip in 300 ms uit de trigger vanaf
6 px en 90 %, na dezelfde wachttijd van 300 ms; rechts en links de gewone tip; `nieuw/tooltip.mjs` r.140–141). Met
*Alle animaties uit* en minder beweging direct de eindtoestand; met geforceerde kleuren houden punt, pil en positiebalk
een systeemkleur. Test `packages/ui/src/immersief-batch-4.test.tsx`. Niet gebouwd: **chip** (`chip·1`) en **pictogramknop** (`pictogramknop·3`),
omdat er geen component in `packages/ui` voor bestaat.
Na ontwerpreview ronde 1: het hele label van een **Selectievakje** is het aanwijsvlak (`nieuw/selectievakje.mjs`
r.46); Selectievakje en Keuzerondjegroep tonen een fout met `VeldFout`; uitgeschakelde keuzes hebben een rij in
`on-disabled` (zoals Selectievakje) en in hoog contrast een rand in `on-disabled`; **Paginering** krijgt in een houder van hoogstens 227 px de
smalle toestand van `deel-b.mjs` r.51 (nummers 42 px zonder tussenruimte, raakvlak via `::after`) en de pil glijdt
alleen na een handeling van de gebruiker; **ToastHouder** zonder variant (`immersief={false}`) houdt de stapel van
vóór de batch (10 px, 4 %, vanaf boven, 200 ms) en met `toast·1` de compacte maat van `nieuw/toast.mjs` r.41 en r.54;
**Tip** `tooltip·1` staat 10 px van de trigger (`nieuw/tooltip.mjs` r.115 en r.118) en rekent met de maat zonder
transform; de pil van **Knoppengroep** `knoppengroep·1` glijdt in 300 ms (catalogus 380 ms, budgetregel 6).

Elk component in [`componenten.html`](componenten.html) heeft onder de vijf toestanden een blok *Immersieve
varianten*: acht ontwerpen. Zij zijn nog **geen** onderdeel van `packages/ui`, maar gelden sinds 25-11-2026 als
geaccepteerd ontwerp: ze mogen zonder Stitch-ontwerp worden gebouwd (besluit operator STITCH-CATALOGUS-1). Hoe je een variant in het product krijgt, waar elk
component in `packages/ui` staat en welke schermen het al gebruiken, staat in de gegenereerde handleiding
[`IMMERSIEF-HANDLEIDING.md`](IMMERSIEF-HANDLEIDING.md) (generator `tools/componenten/genereer-handleiding.mjs`,
controle `pnpm componenten:handleiding`). Het contract van de variantbestanden staat in
[`tools/componenten/immersief/README.md`](../tools/componenten/immersief/README.md).

**Welke variant gebruik je.** Niet elke variant is bedoeld om over te nemen. Per component is één variant de
*standaard* en hoogstens één het *accent*; de rest is verkenning. De keuze staat in
[`tools/componenten/immersief/keuze.json`](../tools/componenten/immersief/keuze.json), de regels erachter (families,
bewegingsbudget, rijkdom per soort scherm) in [`IMMERSIEF-BEELDTAAL.md`](IMMERSIEF-BEELDTAAL.md), status `VOORSTEL`.
De catalogus toont de keuze per variant en heeft de schakelaar *Alleen de keuze*; een variant met *Niet overnemen*
gaat tegen een vastgelegde regel in en wordt niet gebruikt.

De catalogus toont ook **kandidaat-componenten**: elementen die de app nu los op meerdere plekken bouwt, of die als
eenmalig bouwsel in de app staan, en die nog niet in `packages/ui` bestaan. Bij de eerste soort zijn de toestanden een
ontwerpvoorstel; bij de tweede tonen ze wat het bouwsel nu doet. De inventaris (drie rondes), met prioriteit en de
losse bouwsels, staat in [`COMPONENTEN-STANDAARDISATIE.md`](COMPONENTEN-STANDAARDISATIE.md).

| Id | Naam | Status | Meer |
|---|---|---|---|
| `tabbladen` | Tabbladen | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#tabbladen) · [handleiding](IMMERSIEF-HANDLEIDING.md#tabbladen) |
| `schakelaar` | Schakelaar | [`componenten/Schakelaar.tsx`](../packages/ui/src/componenten/Schakelaar.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#schakelaar) · [handleiding](IMMERSIEF-HANDLEIDING.md#schakelaar) |
| `actiedialoog` | Actiedialoog | in `packages/ui` (30-11-2026): [`componenten/Actiedialoog.tsx`](../packages/ui/src/componenten/Actiedialoog.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#actiedialoog) · [handleiding](IMMERSIEF-HANDLEIDING.md#actiedialoog) |
| `adresveld` | Adresveld | in `packages/ui` (30-11-2026): [`componenten/Adresveld.tsx`](../packages/ui/src/componenten/Adresveld.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#adresveld) · [handleiding](IMMERSIEF-HANDLEIDING.md#adresveld) |
| `afbeelding` | Afbeelding, figuur en logo | [`componenten/Afbeelding.tsx`](../packages/ui/src/componenten/Afbeelding.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#afbeelding) · [handleiding](IMMERSIEF-HANDLEIDING.md#afbeelding) |
| `aftelling` | Aftelling (tot een eindtijd) | in `packages/ui` (30-11-2026): [`componenten/Aftelling.tsx`](../packages/ui/src/componenten/Aftelling.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#aftelling) · [handleiding](IMMERSIEF-HANDLEIDING.md#aftelling) |
| `ai-geheugenvraag` | AI-geheugenvraag (onthouden?) | bestaat in de app (`apps/web/src/paginas/AiGeheugenPagina.tsx`), nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#ai-geheugenvraag) · [handleiding](IMMERSIEF-HANDLEIDING.md#ai-geheugenvraag) |
| `ai-label` | AI-herkomstlabel | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#ai-label) · [handleiding](IMMERSIEF-HANDLEIDING.md#ai-label) |
| `ai-ronde` | AI-ronde | bestaat in de app (`apps/web/src/paginas/AiRondesKaart.tsx`), nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#ai-ronde) · [handleiding](IMMERSIEF-HANDLEIDING.md#ai-ronde) |
| `ai-statusitem` | AI-stand in de statusbalk | [`componenten/AiStatusitem.tsx`](../packages/ui/src/componenten/AiStatusitem.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#ai-statusitem) · [handleiding](IMMERSIEF-HANDLEIDING.md#ai-statusitem) |
| `ai-taakregel` | AI-taakregel | bestaat in de app (`apps/web/src/paginas/AiGeschiedenisPagina.tsx`), nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#ai-taakregel) · [handleiding](IMMERSIEF-HANDLEIDING.md#ai-taakregel) |
| `appschil` | Appschil (vaste indeling van het scherm) | bestaat in de app (`apps/web/src/app/Frame.tsx`), nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#appschil) · [handleiding](IMMERSIEF-HANDLEIDING.md#appschil) |
| `avatar` | Avatar | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#avatar) · [handleiding](IMMERSIEF-HANDLEIDING.md#avatar) |
| `beoordeling` | Beoordeling (sterren) | [`componenten/Beoordeling.tsx`](../packages/ui/src/componenten/Beoordeling.tsx) (catalogussectie blijft kandidaat tot de promotie naar bestaand) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#beoordeling) · [handleiding](IMMERSIEF-HANDLEIDING.md#beoordeling) |
| `beoordelingssamenvatting` | Beoordelingssamenvatting (gemiddelde met aantal) | bestaat in de app (`apps/web/src/gemeenschap/experthulp/Gedeeld2.tsx`), nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#beoordelingssamenvatting) · [handleiding](IMMERSIEF-HANDLEIDING.md#beoordelingssamenvatting) |
| `bestandskiezer` | Bestandskiezer | [`componenten/Bestandskiezer.tsx`](../packages/ui/src/componenten/Bestandskiezer.tsx) (knopvariant; sleepgebied en lijst blijven kandidaat) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#bestandskiezer) · [handleiding](IMMERSIEF-HANDLEIDING.md#bestandskiezer) |
| `bestandstegel` | Bestandstegel (met miniatuur) | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#bestandstegel) · [handleiding](IMMERSIEF-HANDLEIDING.md#bestandstegel) |
| `bewaarstatus` | Bewaarstatus | [`componenten/Bewaarstatus.tsx`](../packages/ui/src/componenten/Bewaarstatus.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#bewaarstatus) · [handleiding](IMMERSIEF-HANDLEIDING.md#bewaarstatus) |
| `binnenvak` | Binnenvak | in `packages/ui` (29-11-2026) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#binnenvak) · [handleiding](IMMERSIEF-HANDLEIDING.md#binnenvak) |
| `boomtabel` | Boomtabel | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#boomtabel) · [handleiding](IMMERSIEF-HANDLEIDING.md#boomtabel) |
| `boomweergave` | Boomweergave | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#boomweergave) · [handleiding](IMMERSIEF-HANDLEIDING.md#boomweergave) |
| `bovenbalk` | Bovenbalk | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#bovenbalk) · [handleiding](IMMERSIEF-HANDLEIDING.md#bovenbalk) |
| `broodkruimels` | Broodkruimels | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#broodkruimels) · [handleiding](IMMERSIEF-HANDLEIDING.md#broodkruimels) |
| `chatbericht` | Chatbericht en berichtinvoer | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#chatbericht) · [handleiding](IMMERSIEF-HANDLEIDING.md#chatbericht) |
| `chip` | Chip en filterlabel | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#chip) · [handleiding](IMMERSIEF-HANDLEIDING.md#chip) |
| `codetekst` | Codetekst en codeblok | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#codetekst) · [handleiding](IMMERSIEF-HANDLEIDING.md#codetekst) |
| `codeblok` | Codeblok (één code met kopieerknop) | in `packages/ui` (01-12-2026): [`componenten/Codeblok.tsx`](../packages/ui/src/componenten/Codeblok.tsx) | [catalogus](componenten.html#codeblok) · [handleiding](IMMERSIEF-HANDLEIDING.md#codeblok) |
| `commandobalk` | Commandobalk | **vervallen** (kop B, ONTWERP-REGIE-1, 30-11-2026): Bestand en de formulierknoppen staan in de kop, prop `werkbalk` van `Bovenbalk` (`apps/web/src/app/frame/Bovenbalk.tsx`); **bij een formulier in een modaal venster** (bijvoorbeeld de relatiewizard) staan ze onderin dat venster: `useFormulierWerkbalk({ modaal: true })` en `<FormulierWerkbalk plaats="dialoog" />` in de voet van het venster (`apps/web/src/app/formulierWerkbalk.tsx`); de kop toont ze dan niet | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#commandobalk) · [handleiding](IMMERSIEF-HANDLEIDING.md#commandobalk) |
| `commandopalet` | Commandopalet | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#commandopalet) · [handleiding](IMMERSIEF-HANDLEIDING.md#commandopalet) |
| `contextmenu` | Contextmenu (rechtsklik) | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#contextmenu) · [handleiding](IMMERSIEF-HANDLEIDING.md#contextmenu) |
| `controleoverzicht` | Controleoverzicht vóór verzenden | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#controleoverzicht) · [handleiding](IMMERSIEF-HANDLEIDING.md#controleoverzicht) |
| `datumbereik` | Datumbereik | in `packages/ui` (30-11-2026): [`componenten/Datumbereik.tsx`](../packages/ui/src/componenten/Datumbereik.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#datumbereik) · [handleiding](IMMERSIEF-HANDLEIDING.md#datumbereik) |
| `datumweergave` | Datum- en tijdweergave | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#datumweergave) · [handleiding](IMMERSIEF-HANDLEIDING.md#datumweergave) |
| `detailpaneel` | Detailpaneel (rechterpaneel) | bestaat in de app (`apps/web/src/app/Frame.tsx`), nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#detailpaneel) · [handleiding](IMMERSIEF-HANDLEIDING.md#detailpaneel) |
| `documentviewer` | Documentviewer (pdf en beeld) | [`componenten/Documentviewer.tsx`](../packages/ui/src/componenten/Documentviewer.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#documentviewer) · [handleiding](IMMERSIEF-HANDLEIDING.md#documentviewer) |
| `expertkaart` | Expertkaart (aanbod van een expert) | bestaat in de app (`apps/web/src/gemeenschap/experthulp/GidsPage.tsx`), nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#expertkaart) · [handleiding](IMMERSIEF-HANDLEIDING.md#expertkaart) |
| `expertprofiel` | Expertprofiel (detail van een vermelding) | bestaat in de app (`apps/web/src/gemeenschap/experthulp/GidsPage.tsx`), nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#expertprofiel) · [handleiding](IMMERSIEF-HANDLEIDING.md#expertprofiel) |
| `focusring` | Focusring | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#focusring) · [handleiding](IMMERSIEF-HANDLEIDING.md#focusring) |
| `gebruikersmenu` | Gebruikersmenu | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#gebruikersmenu) · [handleiding](IMMERSIEF-HANDLEIDING.md#gebruikersmenu) |
| `gegevenslijst` | Gegevenslijst | [`componenten/Gegevenslijst.tsx`](../packages/ui/src/componenten/Gegevenslijst.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#gegevenslijst) · [handleiding](IMMERSIEF-HANDLEIDING.md#gegevenslijst) |
| `geplande-ai-taak` | Geplande AI-taak | bestaat in de app (`apps/web/src/paginas/GeplandeAiTakenPagina.tsx`), nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#geplande-ai-taak) · [handleiding](IMMERSIEF-HANDLEIDING.md#geplande-ai-taak) |
| `gidsvermelding` | Gidsvermelding (praktijk in de gids) | bestaat in de app (`apps/web/src/gemeenschap/experthulp/GidsPage.tsx`), nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#gidsvermelding) · [handleiding](IMMERSIEF-HANDLEIDING.md#gidsvermelding) |
| `hulpklassen` | Hulpklassen voor tekst en zichtbaarheid | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#hulpklassen) · [handleiding](IMMERSIEF-HANDLEIDING.md#hulpklassen) |
| `ibanveld` | IBAN-veld en IBAN-weergave | in `packages/ui` (30-11-2026): [`componenten/IbanVeld.tsx`](../packages/ui/src/componenten/IbanVeld.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#ibanveld) · [handleiding](IMMERSIEF-HANDLEIDING.md#ibanveld) |
| `inhoudsopgave` | Inhoudsopgave (ankernavigatie) | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#inhoudsopgave) · [handleiding](IMMERSIEF-HANDLEIDING.md#inhoudsopgave) |
| `instellingenrij` | Instellingenrij (label, uitleg en bediening) | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#instellingenrij) · [handleiding](IMMERSIEF-HANDLEIDING.md#instellingenrij) |
| `invoerraster` | Invoerraster (bewerkbare regels) | in `packages/ui` (30-11-2026): [`componenten/Invoerraster.tsx`](../packages/ui/src/componenten/Invoerraster.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#invoerraster) · [handleiding](IMMERSIEF-HANDLEIDING.md#invoerraster) |
| `kalender` | Kalender (maandweergave) | [`componenten/Kalender.tsx`](../packages/ui/src/componenten/Kalender.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#kalender) · [handleiding](IMMERSIEF-HANDLEIDING.md#kalender) |
| `kerncijfer` | Kerncijfer-tegel | [`componenten/Kerncijfer.tsx`](../packages/ui/src/componenten/Kerncijfer.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#kerncijfer) · [handleiding](IMMERSIEF-HANDLEIDING.md#kerncijfer) |
| `keuzerondjes` | Keuzerondjes | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#keuzerondjes) · [handleiding](IMMERSIEF-HANDLEIDING.md#keuzerondjes) |
| `knoppengroep` | Knoppengroep en segmentknop | [`componenten/Knoppengroep.tsx`](../packages/ui/src/componenten/Knoppengroep.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#knoppengroep) · [handleiding](IMMERSIEF-HANDLEIDING.md#knoppengroep) |
| `kop` | Kop en tekst | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#kop) · [handleiding](IMMERSIEF-HANDLEIDING.md#kop) |
| `koppeling` | Koppeling | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#koppeling) · [handleiding](IMMERSIEF-HANDLEIDING.md#koppeling) |
| `laadindicator` | Laadindicator | [`componenten/Laadindicator.tsx`](../packages/ui/src/componenten/Laadindicator.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#laadindicator) · [handleiding](IMMERSIEF-HANDLEIDING.md#laadindicator) |
| `lijst-detail` | Lijst-detailweergave | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#lijst-detail) · [handleiding](IMMERSIEF-HANDLEIDING.md#lijst-detail) |
| `lijst` | Lijst | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#lijst) · [handleiding](IMMERSIEF-HANDLEIDING.md#lijst) |
| `maskerveld` | Maskerveld (nummerveld met vaste notatie) | [`componenten/Maskerveld.tsx`](../packages/ui/src/componenten/Maskerveld.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#maskerveld) · [handleiding](IMMERSIEF-HANDLEIDING.md#maskerveld) |
| `meer-uitleg` | Korte uitleg met ‘meer…’ | in `packages/ui` (30-11-2026): [`componenten/MeerUitleg.tsx`](../packages/ui/src/componenten/MeerUitleg.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#meer-uitleg) · [handleiding](IMMERSIEF-HANDLEIDING.md#meer-uitleg) |
| `meldingencentrum` | Meldingenbel en -centrum | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#meldingencentrum) · [handleiding](IMMERSIEF-HANDLEIDING.md#meldingencentrum) |
| `menu` | Menu (dropdown) | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#menu) · [handleiding](IMMERSIEF-HANDLEIDING.md#menu) |
| `onbekend-waarde` | Onbekende waarde | in `packages/ui` (29-11-2026) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#onbekend-waarde) · [handleiding](IMMERSIEF-HANDLEIDING.md#onbekend-waarde) |
| `ontwerpschaal` | Ontwerpschalen (schaduw, afronding, ruimte, lagen) | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#ontwerpschaal) · [handleiding](IMMERSIEF-HANDLEIDING.md#ontwerpschaal) |
| `opgemaakte-tekst` | Opgemaakte leestekst | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#opgemaakte-tekst) · [handleiding](IMMERSIEF-HANDLEIDING.md#opgemaakte-tekst) |
| `periodekiezer` | Periodekiezer | in `packages/ui` (30-11-2026): [`componenten/Periodekiezer.tsx`](../packages/ui/src/componenten/Periodekiezer.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#periodekiezer) · [handleiding](IMMERSIEF-HANDLEIDING.md#periodekiezer) |
| `pictogram` | Pictogram (maat en toegankelijkheid) | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#pictogram) · [handleiding](IMMERSIEF-HANDLEIDING.md#pictogram) |
| `pictogramknop` | Pictogramknop | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#pictogramknop) · [handleiding](IMMERSIEF-HANDLEIDING.md#pictogramknop) |
| `privacylabel` | Privacylabel van een uitbreiding | bestaat in de app (`apps/web/src/paginas/winkel/Privacylabel.tsx`), nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#privacylabel) · [handleiding](IMMERSIEF-HANDLEIDING.md#privacylabel) |
| `qr-code` | QR-code met alternatieve tekst | in `packages/ui` (30-11-2026): [`componenten/QrCode.tsx`](../packages/ui/src/componenten/QrCode.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#qr-code) · [handleiding](IMMERSIEF-HANDLEIDING.md#qr-code) |
| `raster` | Raster, container en stapel (layouthulpen) | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#raster) · [handleiding](IMMERSIEF-HANDLEIDING.md#raster) |
| `rasterweergave` | Rasterweergave (tegels in een raster) | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#rasterweergave) · [handleiding](IMMERSIEF-HANDLEIDING.md#rasterweergave) |
| `reactiedraad` | Reactiedraad | [`componenten/Reactiedraad.tsx`](../packages/ui/src/componenten/Reactiedraad.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#reactiedraad) · [handleiding](IMMERSIEF-HANDLEIDING.md#reactiedraad) |
| `recensie` | Recensie (één beoordeling met tekst) | bestaat in de app (`apps/web/src/gemeenschap/experthulp/Gedeeld2.tsx`), nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#recensie) · [handleiding](IMMERSIEF-HANDLEIDING.md#recensie) |
| `scheidingslijn` | Scheidingslijn | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#scheidingslijn) · [handleiding](IMMERSIEF-HANDLEIDING.md#scheidingslijn) |
| `schermvullende-kaartpagina` | Schermvullende kaartpagina | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#schermvullende-kaartpagina) · [handleiding](IMMERSIEF-HANDLEIDING.md#schermvullende-kaartpagina) |
| `schuifregelaar` | Schuifregelaar | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#schuifregelaar) · [handleiding](IMMERSIEF-HANDLEIDING.md#schuifregelaar) |
| `sectiekop-met-acties` | Sectiekop met acties of status rechts | in `packages/ui` (30-11-2026): [`componenten/Sectiekop.tsx`](../packages/ui/src/componenten/Sectiekop.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#sectiekop-met-acties) · [handleiding](IMMERSIEF-HANDLEIDING.md#sectiekop-met-acties) |
| `selectievakje` | Selectievakje | [`componenten/Selectievakje.tsx`](../packages/ui/src/componenten/Selectievakje.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#selectievakje) · [handleiding](IMMERSIEF-HANDLEIDING.md#selectievakje) |
| `sla-over-link` | Sla-over-link (naar de inhoud) | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#sla-over-link) · [handleiding](IMMERSIEF-HANDLEIDING.md#sla-over-link) |
| `statusbalk` | Statusbalk | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#statusbalk) · [handleiding](IMMERSIEF-HANDLEIDING.md#statusbalk) |
| `statusitem` | Statusitem (onderdeel van de statusbalk) | [`componenten/Statusitem.tsx`](../packages/ui/src/componenten/Statusitem.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#statusitem) · [handleiding](IMMERSIEF-HANDLEIDING.md#statusitem) |
| `statusregel` | Statusregel (inline uitkomst van een handeling) | in `packages/ui` (29-11-2026) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#statusregel) · [handleiding](IMMERSIEF-HANDLEIDING.md#statusregel) |
| `syncstatus` | Syncstatus | [`componenten/Syncstatus.tsx`](../packages/ui/src/componenten/Syncstatus.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#syncstatus) · [handleiding](IMMERSIEF-HANDLEIDING.md#syncstatus) |
| `systeembalk` | Systeembalk | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#systeembalk) · [handleiding](IMMERSIEF-HANDLEIDING.md#systeembalk) |
| `tagveld` | Tagveld (meerdere waarden als chips) | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#tagveld) · [handleiding](IMMERSIEF-HANDLEIDING.md#tagveld) |
| `teller` | Teller-badge | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#teller) · [handleiding](IMMERSIEF-HANDLEIDING.md#teller) |
| `themakiezer` | Themakiezer (licht, donker en meer) | bestaat in de app (`apps/web/src/paginas/ThemaKaart.tsx`), nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#themakiezer) · [handleiding](IMMERSIEF-HANDLEIDING.md#themakiezer) |
| `tijdlijn` | Tijdlijn | in `packages/ui` (02-12-2026): [`componenten/Tijdlijn.tsx`](../packages/ui/src/componenten/Tijdlijn.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#tijdlijn) · [handleiding](IMMERSIEF-HANDLEIDING.md#tijdlijn) |
| `herkomstlabel` | Herkomstlabel | in `packages/ui` (02-12-2026): [`componenten/Herkomstlabel.tsx`](../packages/ui/src/componenten/Herkomstlabel.tsx) | [catalogus](componenten.html#herkomstlabel) · [handleiding](IMMERSIEF-HANDLEIDING.md#herkomstlabel) |
| `handelingregel` | Handelingregel | in `packages/ui` (02-12-2026): [`componenten/Handelingregel.tsx`](../packages/ui/src/componenten/Handelingregel.tsx) | [catalogus](componenten.html#handelingregel) · [handleiding](IMMERSIEF-HANDLEIDING.md#handelingregel) |
| `terugdraaidialoog` | Terugdraaidialoog | in `packages/ui` (02-12-2026): [`componenten/Terugdraaibereik.tsx`](../packages/ui/src/componenten/Terugdraaibereik.tsx) | [catalogus](componenten.html#terugdraaidialoog) · [handleiding](IMMERSIEF-HANDLEIDING.md#terugdraaidialoog) |
| `bronfilter` | Bronfilter | in `packages/ui` (02-12-2026): [`componenten/Bronfilter.tsx`](../packages/ui/src/componenten/Bronfilter.tsx) | [catalogus](componenten.html#bronfilter) · [handleiding](IMMERSIEF-HANDLEIDING.md#bronfilter) |
| `tijdveld` | Tijdveld | [`componenten/Tijdveld.tsx`](../packages/ui/src/componenten/Tijdveld.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#tijdveld) · [handleiding](IMMERSIEF-HANDLEIDING.md#tijdveld) |
| `toast` | Toast | in `packages/ui` (30-11-2026): [`componenten/Toast.tsx`](../packages/ui/src/componenten/Toast.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#toast) · [handleiding](IMMERSIEF-HANDLEIDING.md#toast) |
| `toestemmingsblok` | Toestemmingsblok | bestaat in de app (`apps/web/src/paginas/winkel/Toestemming.tsx`), nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#toestemmingsblok) · [handleiding](IMMERSIEF-HANDLEIDING.md#toestemmingsblok) |
| `toets` | Toetsaanduiding | gedekt door `Kbd` (KBD-1): [`componenten/Kbd.tsx`](../packages/ui/src/componenten/Kbd.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#toets) · [handleiding](IMMERSIEF-HANDLEIDING.md#toets) |
| `tooltip` | Tooltip en uitlegpopover | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#tooltip) · [handleiding](IMMERSIEF-HANDLEIDING.md#tooltip) |
| `uitbreidingskop` | Detailkop van een uitbreiding | bestaat in de app (`apps/web/src/paginas/winkel/WinkelDetail.tsx`), nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#uitbreidingskop) · [handleiding](IMMERSIEF-HANDLEIDING.md#uitbreidingskop) |
| `uitbreidingstegel` | Uitbreidingstegel (winkel) | bestaat in de app (`apps/web/src/paginas/winkel/WinkelOverzicht.tsx`), nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#uitbreidingstegel) · [handleiding](IMMERSIEF-HANDLEIDING.md#uitbreidingstegel) |
| `uitklapper` | Uitklapper | in `packages/ui` (30-11-2026): [`componenten/Uitklapper.tsx`](../packages/ui/src/componenten/Uitklapper.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#uitklapper) · [handleiding](IMMERSIEF-HANDLEIDING.md#uitklapper) |
| `veldgroep` | Veldgroep | in `packages/ui` (29-11-2026) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#veldgroep) · [handleiding](IMMERSIEF-HANDLEIDING.md#veldgroep) |
| `vergelijkcode` | Vergelijkcode (code in groepen) | in `packages/ui` (30-11-2026): [`componenten/Vergelijkcode.tsx`](../packages/ui/src/componenten/Vergelijkcode.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#vergelijkcode) · [handleiding](IMMERSIEF-HANDLEIDING.md#vergelijkcode) |
| `verbindingsstatus` | Verbindingsstatus (online, offline, verbinden) | [`componenten/Verbindingsstatus.tsx`](../packages/ui/src/componenten/Verbindingsstatus.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#verbindingsstatus) · [handleiding](IMMERSIEF-HANDLEIDING.md#verbindingsstatus) |
| `zijmenu` | Zijmenu | kandidaat, nog niet in packages/ui | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#zijmenu) · [handleiding](IMMERSIEF-HANDLEIDING.md#zijmenu) |
| `zoekveld` | Zoekveld | [`componenten/Zoekveld.tsx`](../packages/ui/src/componenten/Zoekveld.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#zoekveld) · [handleiding](IMMERSIEF-HANDLEIDING.md#zoekveld) |

De volgende componenten bestaan al in `packages/ui` en hebben sinds de tweede inventarisronde (25-11-2026) ook een
sectie in de catalogus:

| Id | Naam | Bron | Meer |
|---|---|---|---|
| `ai-voorstel` | AI-voorstel ter beoordeling | [`componenten/AiToverknop.tsx`](../packages/ui/src/componenten/AiToverknop.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#ai-voorstel) · [handleiding](IMMERSIEF-HANDLEIDING.md#ai-voorstel) |
| `carrousel` | Carrousel | [`componenten/BannerKaart.tsx`](../packages/ui/src/componenten/BannerKaart.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#carrousel) · [handleiding](IMMERSIEF-HANDLEIDING.md#carrousel) |
| `codeveld` | Codeveld | [`componenten/Codeveld.tsx`](../packages/ui/src/componenten/Codeveld.tsx) (met `tekenset` en `groepen`, 30-11-2026) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#codeveld) · [handleiding](IMMERSIEF-HANDLEIDING.md#codeveld) |
| `lijstregel` | Lijstregel | [`componenten/Lijstregel.tsx`](../packages/ui/src/componenten/Lijstregel.tsx) (02-12-2026) | [catalogus](componenten.html#lijstregel) |
| `datumveld` | Datumveld | [`componenten/Invoer.tsx`](../packages/ui/src/componenten/Invoer.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#datumveld) · [handleiding](IMMERSIEF-HANDLEIDING.md#datumveld) |
| `kopieerknop` | Kopieerknop | [`componenten/Knop.tsx`](../packages/ui/src/componenten/Knop.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#kopieerknop) · [handleiding](IMMERSIEF-HANDLEIDING.md#kopieerknop) |
| `tekstvak` | Tekstvak | [`componenten/Invoer.tsx`](../packages/ui/src/componenten/Invoer.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#tekstvak) · [handleiding](IMMERSIEF-HANDLEIDING.md#tekstvak) |
| `wachtwoordveld` | Wachtwoordveld | [`componenten/Wachtwoordveld.tsx`](../packages/ui/src/componenten/Wachtwoordveld.tsx) | [inventaris](COMPONENTEN-STANDAARDISATIE.md) · [catalogus](componenten.html#wachtwoordveld) · [handleiding](IMMERSIEF-HANDLEIDING.md#wachtwoordveld) |

**Gebruikscontrole.** `pnpm componenten:gebruik` (bron `tools/componenten/controleer-gebruik.mjs`) faalt als een
bestand in `apps/web/src` zelf een `<table>`, `<select>` of `<textarea>` bouwt in plaats van Tabel of DataTabel,
Keuzelijst of Tekstvak uit `@boekhouder/ui`: een nieuw bestand, of een extra voorkomen in een bestaand bestand. Nieuwe
losse bouwsels van kandidaten worden gemeld. Bestaande bouwsels staan met hun aantal per bestand in de basislijn
`tools/componenten/gebruik-basislijn.json`; `--bijwerken` laat haar alleen krimpen. Een terechte uitzondering staat met
een reden in `tools/componenten/gebruik-uitzonderingen.json`. De controle leest alleen `.tsx` en slaat commentaar over.

---

## 12e. Uitbreidingen ronde 4 (01-12-2026)

Additief en achterwaarts compatibel; ontworpen door Claude, akkoord operator 01-12-2026 op het voorstel tot uitbreiding
(`design/REVIEW.md`, schermafbeeldingen in `design/ontwerpen/componenten-ronde4/`). Tests:
`packages/ui/src/componenten/uitbreiding-ronde4.test.tsx`.

| Component | Uitbreiding | Voorbeeld |
|---|---|---|
| **Datumveld** `iso`/`onIso` | ISO-modus: het veld houdt de getypte tekst zelf bij (dezelfde hook `useDatumTekst` als `Datumbereik`); `onIso` krijgt de ISO-datum of `null` bij leeg of ongeldig, nooit een ongeldige waarde. De fout verschijnt zoals in de tekstmodus. | `<Datumveld label="Datum" iso={iso} onIso={(d) => zetIso(d ?? "")} />` |
| **Tabs** `alleenLijst` + **Tabpaneel** (nieuw) | Alleen de tablijst; het paneel staat elders. Per item `tabId` (vaste id voor `aria-labelledby`) en `paneelId` (doel van `aria-controls` van de actieve tab; zonder `paneelId` geen `aria-controls`). `Tabpaneel` is het bijbehorende `role="tabpanel"` met `id`, `tabId`. Zonder `alleenLijst` ongewijzigd. | `<Tabs alleenLijst … tabs={[{ id: "a", label: "Overzicht", tabId: "t-a", paneelId: "p" }]} /><Tabpaneel id="p" tabId="t-a">…</Tabpaneel>` |
| **MeerUitleg** / **Uitklapper** `dichtInDom` | Het dichte paneel blijft in de DOM met `hidden`, zodat `aria-controls` altijd naar een bestaand element wijst; voor schermlezers en de tabvolgorde blijft het onbereikbaar. Bewust een prop en niet de standaard: de bestaande tests (`Uitklapper.test.tsx`, `MeerUitleg.test.tsx`) eisen dat een dicht paneel niet in de pagina staat. | `<Uitklapper titel="Details" dichtInDom>…</Uitklapper>` |
| **Keuzerondjegroep** `richting`, `compact`, `aria-describedby` | `richting="horizontaal"`: rondjes naast elkaar, doorlopend op een smal scherm. `compact`: voor in een tabelrij, horizontaal, groepsnaam alleen voor schermlezers, geen zichtbare hulptekst of uitlegknop, aanraakdoel 44 px. `aria-describedby` wordt naast hulptekst en `fout` (bestond) aan de fieldset gekoppeld. | `<Keuzerondjegroep compact label="Btw-plicht regel 3" opties={…} waarde={w} onWijzig={zet} />` |
| **SelectievakjeGroep** `richting`, `fout`, `aria-describedby` | Horizontaal naast elkaar; `fout` als `VeldFout` onder de groep, gekoppeld via `aria-describedby` van de fieldset (zoals Veldgroep), samen met een beschrijving van buiten. | `<SelectievakjeGroep legenda="Kanalen" richting="horizontaal" fout={fout} … />` |
| **Schakelaar** `labelVerborgen` | Het label alleen voor schermlezers (`sr-only`), bijvoorbeeld in een tabelrij met een kolomkop; het blijft de toegankelijke naam. | `<Schakelaar label="Actief: Klant A" labelVerborgen aan={a} onWijzig={zet} />` |
| **Gegevenslijst** `uitlijning="kolommen"`, item `testId`/`className` | Twee vaste kolommen: term links, waarde links uitgelijnd in de tweede kolom (ook een bedrag, met tabular-nums); onder `sm` onder elkaar. Per item `testId` (`data-testid` op de regel) en `className`. | `<Gegevenslijst uitlijning="kolommen" items={[{ term: "Naam", waarde: n, testId: "naam" }]} />` |
| **Wachtwoordveld** `uitleg` | Het i-icoon naast het label (HULP-3, `VeldUitlegKnop`), zoals bij de andere standaardvelden; komt bovenop `hulptekst`, die onder het veld blijft. | `<Wachtwoordveld label="Wachtwoord" soort="nieuw" uitleg={veldUitleg(route, "wachtwoord")} … />` |
| **Kleurveld** (nieuw) | Kleurcode als tekst (`#rrggbb`, mono, typen en plakken; `#rgb` en zonder `#` worden gelezen) met vóór het veld de systeemkleurkiezer (`<input type="color">`, naam *‹label›: kleur kiezen*); beide bedienen dezelfde waarde. `onWijzig` krijgt alleen een geldige kleur in kleine letters, of `null` bij leeg; een ongeldige code geeft na verlaten een fout. Rekent geen contrast; dat geeft de aanroeper via `fout`. Hulpfunctie `leesKleur`. | `<Kleurveld label="Accentkleur" waarde={kleur} onWijzig={(h) => zet(h ?? "")} />` |
| **Paginakop** `introMeer` | De intro met ‘meer…’ (`MeerUitleg grootte="inleiding" dichtInDom`): de rest klapt ter plaatse uit (§4.14). Een intro die geen tekst is (bijvoorbeeld met een eigen `<p>`) staat voortaan in een `<div>`, zodat er nooit een geneste `<p>` ontstaat; een tekstintro blijft een `<p>`. | `<Paginakop titel="Btw-aangifte" intro="Je aangifte per tijdvak." introMeer="…" />` |
| **KnopLink** (nieuw, anchor-variant van Knop) | `<a href>` met de stijl, varianten, 44 px-maat en focusring van `Knop` (standaard `secundair`), voor navigatie en downloads. `extern` zet `target="_blank"`, `rel="noopener noreferrer"`, een pictogram en de spraaktekst *(opent in een nieuw venster)*. Een lege `href` is een runtimefout. Bewust een apart component en geen `href` op `Knop`: `Knop` is een `forwardRef<HTMLButtonElement>` met knopacties (`bezig`, `gedrukt`, `kopieerWaarde`) die op een link geen betekenis hebben. | `<KnopLink href="#/btw" icoon={<FileText size={16} />}>Naar de aangifte</KnopLink>` |
| **Documentviewer** `bron={{ soort: "html", srcDoc, sandbox }}` | HTML (bijvoorbeeld een factuurvoorbeeld) in een `<iframe srcDoc>` met standaard `sandbox=""` (geen scripts, formulieren, pop-ups of eigen origin); `sandbox` alleen met reden verruimen. Zoomen en draaien werken zoals bij pdf. Type `DocumentBron`. | `<Documentviewer titel="Voorbeeld" bron={{ soort: "html", srcDoc: html }} />` |
<!-- ronde4-einde -->

## 12f. Uitbreidingen ronde 5 (01-12-2026)

Additief en achterwaarts compatibel; ontworpen door Claude, akkoord operator 01-12-2026 (`design/REVIEW.md`,
schermafbeeldingen in `design/ontwerpen/componenten-ronde5/`; catalogus `#beoordeling` en `#uitbreidingen-ronde5`).
Tests: `packages/ui/src/componenten/uitbreiding-ronde5.test.tsx`.

| Component | Uitbreiding | Voorbeeld |
|---|---|---|
| **Keuzerondjegroep** `variant="kaarten"`, `kolommen`, optie `icoon`/`voorbeeld` | Elke keuze is een kaart (rand, vlak, titel = `label`, uitleg = `hulptekst`). De toegankelijke naam is alleen de titel (`aria-labelledby`); de uitleg is de beschrijving (`aria-describedby`); pictogram en voorbeeld zijn decoratief. Gekozen kaart: rand, vlak én gevuld rondje. Niet samen met `compact`. | `<Keuzerondjegroep variant="kaarten" label="Afronding" opties={[{ waarde: "regel", label: "Per regel", hulptekst: "…", icoon: <List size={18} /> }]} … />` |
| **Keuzerondjegroep** `ref` (forwardRef) | De ref wijst naar het rondje dat de tabstop is: het gekozen rondje, of anders het eerste bruikbare (`null` als de groep uit staat). Voor `ref.current?.focus()` na een fout. | `const eerste = useRef<HTMLInputElement>(null); <Keuzerondjegroep ref={eerste} … />` |
| **Keuzekaarten** | De naam van een rondje is voortaan alleen de titel; inhoud, label *Aanbevolen*, ondertitel en pillen tellen niet meer mee in de naam (inhoud blijft de beschrijving). | — |
| **Tabs** `variant="kaarten"`, item `status` | Grote tabs met pictogram, label en status (bijv. *3 open*) als raster van twee op een telefoon, naast elkaar vanaf `sm`. De status hoort bij de naam. | `<Tabs variant="kaarten" tabs={[{ id: "open", label: "Open", status: "3 open", icoon: <Flag size={18} /> }]} … />` |
| **Tabs** item `href` | De tab wordt een `<a href>` (`aria-current="page"` als hij actief is). Pijltjes zetten alleen de focus op een link-tab en navigeren niet; Enter of klik volgt de link (en roept `onWijzig`). Tabs zonder `href` houden automatische activering. | `<Tabs alleenLijst tabs={[{ id: "btw", label: "Btw", href: "#/instellingen/btw" }]} … />` |
| **Gegevenslijst** `id`, `testId`, `kolommen={4}`, `leegTeken`; item `mono`, `waardeKlasse` | `id` en `data-testid` op de `<dl>`; vier kolommen vanaf `lg`; per waarde `mono` (vaste breedte) of eigen klassen; `leegTeken` vervangt het streepje, `false` toont niets zichtbaar (de spraaktekst `legeTekst` blijft). | `<Gegevenslijst testId="klant" kolommen={4} leegTeken={false} items={[{ term: "IBAN", waarde: iban, mono: true }]} />` |
| **Datumveld** `readOnly`, `min`/`max` | Alleen lezen: geen kalenderknop, alleen het pictogram. `min` en `max` staan ook als attribuut op het veld, naast de eigen bereikcontrole. | `<Datumveld label="Factuurdatum" waarde={d} readOnly />` |
| **Afbeelding** `verhouding="vrij"` | Geen kader, vlak of vaste verhouding: het beeld houdt zijn eigen maat (`max-w-full`, `h-auto`), voor QR-codes en schermafbeeldingen. De terugval krijgt een vlak met een minimale hoogte. | `<Afbeelding src={qr} alt="QR-code om te koppelen" verhouding="vrij" />` |
| **Veldgroep** `ref` (forwardRef), `tabIndex`, `aria-describedby` | Met een ref is de fieldset een focusdoel (`tabIndex=-1`, niet in de tabvolgorde) met focusring. Een extra beschrijving komt naast hulp en fout. Een groep zonder zichtbare legenda bestond al (`verborgenLegenda`). | `<Veldgroep ref={groep} legenda="Adres" verborgenLegenda aria-describedby="termijn">…</Veldgroep>` |
| **Bestandskiezer** `sleepgebied` | Een gestippeld sleepgebied om de knop: losgelaten bestanden gaan naar `onKies` (zonder `multiple` alleen het eerste). Het gebied is niet focusbaar; met het toetsenbord is de knop de bediening. Terugkoppeling: tekst en rand tijdens het slepen (*Laat los om toe te voegen*), daarna een statusregel (*Bestand ontvangen: …*). Uitgeschakeld of bezig negeert een drop. | `<Bestandskiezer sleepgebied accept=".pdf" onKies={kies}>Bestand kiezen</Bestandskiezer>` |
| **Zoekveld** `autoFocus`, `onKlaar` | Focus bij het verschijnen; `onKlaar(tekst)` bij Enter (of verzenden met `als="form"`) en bij het verlaten van het veld. | `<Zoekveld label="Zoeken" autoFocus onKlaar={bewaarZoekopdracht} … />` |
| **Beoordeling** (nieuw) | Sterren 1–`max` (standaard 5, 3–10). Invoer: echte radiogroep (`fieldset`, native rondjes, naam *3 sterren*), keuze ook als tekst (*3 van 5*). Alleen lezen (zonder `onWijzig` of met `alleenLezen`): één `role="img"` met *‹label›: 4 van 5 sterren*. Een ongeldige waarde of `max` is een runtimefout. | `<Beoordeling label="Hoe tevreden ben je?" waarde={w} onWijzig={zetW} />` |
| **Knop** `variant="tegel"`, `gestippeld` | Grote actietegel: pictogram boven de tekst, minimaal 96 px, rand; `gestippeld` voor een uploadtegel. Alleen bij `tegel` heeft `gestippeld` effect. | `<Knop variant="tegel" gestippeld icoon={<Upload size={24} />}>Bon uploaden</Knop>` |
| **Kleurveld** `standaard`, `waarde={null}` | Gelijk aan de standaard: de tekst *Standaard* in het veld (ook als beschrijving); anders een knop *‹label›: standaardkleur herstellen* die `onWijzig(standaard)` doet. `null` is een lege waarde. | `<Kleurveld label="Accentkleur" waarde={kleur} standaard="#1a6b3c" onWijzig={zet} />` |
| **Dialoog** `variant="blad"`, `titel` optioneel | Modaal onderblad over de volle breedte (hoogstens 40 rem, gecentreerd) met greep, op elk scherm; knoppen in de voet onder elkaar. Zonder `titel` geen kop en geen sluitknop: de inhoud geeft de naam met `aria-labelledby` (of `aria-label`); anders is het een runtimefout, ook voor een gewoon venster zonder titel. | `<Dialoog open={o} onOpenChange={zet} variant="blad" aria-labelledby="kop"><h2 id="kop">…</h2>…</Dialoog>` |
| **Paginakop** in `apps/web/src/paginas/gedeeld.tsx` | De app-laag geeft `introMeer` door. Drie pagina's die `MeerUitleg` in `intro` zetten, gebruiken nu `introMeer` (Inkoopaanvragen, Inkoopgoedkeuring, Medewerkers); *Binnenkomend* niet, omdat het eigen *meer*/*minder*-labels heeft die `Paginakop` niet doorgeeft. | `<Paginakop titel="…" intro={t("x.intro")} introMeer={t("x.introMeer")} />` |

**Mobiel `Blad` niet omgezet.** `apps/mobiel/src/Blad.tsx` blijft bestaan. Omzetten naar `Dialoog variant="blad"` geeft
gedragsverschil: Radix zet het venster in een portaal buiten de `sheet-achtergrond` die elke aanroeper zelf rendert (en
waarop die met een klik sluit), maakt de achtergrond onbereikbaar met `aria-hidden` in plaats van `inert`, en de opmaak
komt dan uit de tokens in plaats van de klasse `sheet`. Daarom is de omzetting per scherm een aparte stap (33 gebruiken).

## 12g. Register van handelingen: revisie, ongedaan maken en terugdraaien (REVISIE-UNDO, 02-12-2026)

Bouwstenen voor het ene register van handelingen van vijf bronnen (gebruiker, AI, MCP-server, plugin,
MCP-client), op basis van het revisiejournaal `uitbreiding_revisie` (migratie 227: terugdraaiklasse, `hangt_af_van`)
met sessie en `actor_soort` uit het auditlog. Het datamodel en het scherm worden nog ontworpen; deze componenten
staan nog in geen scherm (status: gebouwd in `packages/ui`, niet geïntegreerd). Tests:
`packages/ui/src/componenten/handelingen.test.tsx`.

| Component | Doel | Belangrijkste props | Catalogus |
|---|---|---|---|
| **Herkomstlabel** | De bron van een handeling met vast pictogram; AI, MCP-server en MCP-client met gestippelde paarse rand; klapt de herkomst uit (standaard *Herkomst die uitklapt*). | `bron`, `details`, `uitklapbaar`, `kort` | [Herkomstlabel](componenten.html#herkomstlabel) |
| **Handelingregel** | Eén handeling: bron, wat, wanneer, status, terugdraaiklasse, *hangt af van*, *Ongedaan maken*/*Compenseren*/*Opnieuw doen*; op een grens geen knop maar de route; revisie-diff via Revisiehistorie (standaard *Regel die openklapt*, accent *Compensatie schuift onder de handeling*). | `handeling`, `onOngedaanMaken`, `onOpnieuwDoen`, `onRoute`, `afhankelijkheidNamen`, `revisies`, `veldLabels`, `details`, `bezig` | [Handelingregel](componenten.html#handelingregel) |
| **Terugdraaidialoog** | Terugdraaien per handeling, sessie, bron of *alles sinds datum*, alles of niets: toont vooraf wat teruggaat en wat een grens raakt, met route; afhankelijke handelingen van anderen alleen na aanvinken en een verplichte reden (1–500 tekens), `onBevestig(ids, { reden, afhankelijk })`; `ids` in uitvoervolgorde (afhankelijke handeling vóór haar basis, verder nieuwste eerst); `alleHandelingen` verplicht. Termen: *Terugdraaien* op een handeling, *Ongedaan maken* alleen in de toast direct na een handeling (minstens 10 s; buiten een veld en een dialoog met Ctrl/Cmd+Z, opnieuw met Ctrl+Y of Ctrl/Cmd+Shift+Z, UNDO-SNELTOETS-1) (standaard *Bevestiging noemt elke handeling*). `terugdraaiPlan` rekent de blokkades (grens, onomkeerbaar, afhankelijke handeling buiten het bereik). | `bereik`, `handelingen`, `alleHandelingen`, `onBevestig(ids)`, `onRoute`, `onSluit` | [Terugdraaidialoog](componenten.html#terugdraaidialoog) |
| **Bronfilter** | `Tabs` (pil) per bron met teller, boven het register (standaard *Markering glijdt naar de bron*). | `actief`, `onWijzig`, `tellers`, `paneelId` | [Bronfilter](componenten.html#bronfilter) |
| **Tijdlijn** | Gebeurtenissen in tijdsvolgorde met uitklapbare details (standaard *Uitklapbare details*). | `gebeurtenissen`, `label`, `volgorde` | [Tijdlijn](componenten.html#tijdlijn) |

Aangepast: **Revisiehistorie** toont de versies nu als tijdlijn met uitklapbare versies (knop met `aria-expanded`
in plaats van `details`); **Toast** is een stapel met diepte (oudere toasts `inert` erachter, uitwaaieren bij
aanwijzen, focus of *Alle meldingen tonen*, met pauze) en heeft de optie `ongedaan` met een aftelring en de optie `opnieuw`. Ctrl/Cmd+Z buiten een tekstveld en buiten een dialoog maakt de nieuwste toast met `ongedaan` ongedaan en toont *Ongedaan gemaakt: …* met *Opnieuw doen* (als `opnieuw` er is); Ctrl+Y of Ctrl/Cmd+Shift+Z doet opnieuw. Een formulier met invoer-undo dat iets ongedaan kan maken, gaat voor. De F6-route naar de melding is vervallen (UNDO-SNELTOETS-1). De routes per
grens staan in `GRENS_ROUTES` (wijzigingsboeking, suppletie, creditnota, betaling ontkoppelen, wachten op
synchronisatie, Hulp nodig).

## 12h. Standaardcomponenten na de eerste immersieve partij (12-12-2026)

Besluiten AI-GLINSTER-1, SKELET-OVERGANG-1, KAARTSCHADUW-1, FLYOUT-1, TABS-SMAL-1, DATUMVELD-HOOGTE-1 en
BESTANDSKIEZER-LABEL-1 (`docs/BESLUITEN.md`). Tests: `packages/ui/src/standaardcomponenten-2.test.tsx`; schermafbeeldingen:
`design/podium-next/standaardcomponenten-2/`.

| Component | Wat er verandert | Voorbeeld |
|---|---|---|
| **AiToverknop** (glinster) | Het glinsterpunt flonkert eenmalig per schermopening twee keer kort (2 × 300 ms, samen 600 ms, regel 4 en 5 van het bewegingsbudget) en staat daarna stil in de rusttoestand, dezelfde als zonder animatie. Knoppen die bij de opening samen verschijnen glinsteren mee; een knop die later op hetzelfde scherm opnieuw verschijnt (filteren, bladeren, andere zoekparameters in de hash) niet (`magAiGlinsteren`, `data-ai-glinster="speelt"` of `"stil"`); naar een ander scherm en terug is een nieuwe opening. Paars en de toverstaf blijven; met animaties uit direct stil. | ongewijzigd |
| **Laadwissel** (nieuw) | Wisselt tussen laden (skelet) en geladen (inhoud) met de immersieve standaard `toestanden·4` *Skelet naar inhoud*: skelet en inhoud liggen tijdens de wissel in één rastercel, het skelet vaagt in 400 ms weg en de inhoud vaagt in, dus zonder sprong in de lay-out. `aria-busy="true"` op de container zolang `laden`; de aankondiging staat in een live-regio. Met animaties uit of `immersief={false}` direct de eindtoestand. Geef een `skelet` in de maat van de inhoud (of `minHoogte`), zodat ook de hoogte niet springt. Eerste gebruik: `VoorraadPagina`, met een skelet van drie kerncijferkaarten en het lijst- en detailvak. | `<Laadwissel laden={laadt} label="Laden…" skelet={<VoorraadSkelet />}>{inhoud}</Laadwissel>` |
| **Kaart** (schaduw) | In rust de PodiumNext-schaduw van niveau 1; een klikbare kaart (`alsLink`) bij aanwijzen of focus niveau 3 (`kaart·D1`). Vervangt "geen schaduw" (D-8). | ongewijzigd |
| **Flyout** (nieuw) | Niet-modaal, aan zijn opener verankerd uitklapvenster (Floating UI, via een portaal): benoemde groep (`role="group"`, geen `dialog`), Escape sluit en zet de focus terug op de opener, een klik buiten of focus die flyout of opener verlaat sluit (reden `focus-weg`; ook Shift+Tab vanaf de opener). `focusBijOpenen` (`"actief"`, standaard: het item met `aria-current`, `aria-selected` of `data-actief`, anders het eerste; `"eerste"`; `false`: focus blijft op de opener). Tabvolgorde opener → items → element na de opener (WCAG 2.4.3): Tab op de opener gaat de flyout in, Shift+Tab op het eerste item terug naar de opener, Tab op het laatste item sluit (reden `tab`) en gaat verder na de opener. Plaatsing: de bovenkant blijft bij de opener en de hoogte wordt eerst begrensd (`size`); pas als er minder dan `minHoogte` (standaard 200 px) overblijft schuift de flyout omhoog, nooit boven `bovenmarge` (bijv. de bovenbalk) of onder `ondermarge`. De opener draagt `aria-expanded` en `aria-controls` (`flyoutOpenerProps`), geen `aria-haspopup`. Beweging (FLYOUT-CATALOGUS-1, eigen catalogussectie [Flyout](componenten.html#flyout) met acht immersieve varianten, afgeleid van de kandidaat `menu`): standaard `flyout·1` *Ontvouwen vanuit de knop* (200 ms schaal en invagen vanuit de kant van de opener, schaduw niveau 3; zoals voorheen `menu·1`); accent `flyout·3` *Rand aan de kant van de opener* via `immersief="flyout·3"` (daarnaast groeit aan de kant van de opener een primaire rand van 3 px ter hoogte, of bij `bottom-*`/`top-*` ter breedte, van de opener, 200 ms na 80 ms; `Flyout` zet die plek als `--flyout-anker-start` en `--flyout-anker-maat`, buiten de afgeronde hoeken van de flyout, alleen voor het uiterlijk; de kant volgt `data-plaatsing` en de rand groeit zoals de flyout, bij `*-end` van onder of rechts), bedoeld voor een opener in een rij gelijke knoppen; beide `data-im-rol="ondersteunend"`, `immersief={false}` is statisch. Varianten ·2, ·4 en ·6 zijn `ONTWERP`; ·5, ·7 en ·8 *Niet overnemen*. Eerste gebruik: de groepen van de ingeklapte hoofdnavigatie. | `<Flyout open={open} onSluit={sluit} ankerRef={knop} id="f" label="Boekhouding">…</Flyout>` |
| **Tabs** (smal) | `onderstreept` en `pil` breken niet meer af maar scrollen zijwaarts; de actieve tab scrollt direct (zonder scrollbeweging) in beeld met 48 px marge, zodat de buurtab deels zichtbaar blijft, en de glijdende onderstreping blijft onder de juiste tab. Aan de kant waar nog tabs staan vervaagt de rand (`mask-image`, 2,5 rem), gestuurd door de scrollpositie (`data-rand-links`, `data-rand-rechts`); `scroll-px-12` houdt bij toetsenbordfocus ook ruimte. De focusring van een tab valt binnen de tab, omdat de scrollende lijst alles buiten haar rand afknipt; bij `pil` met `-outline-offset-2`, bij `onderstreept` op `::before` met de onderkant 4 px boven de onderrand, zodat de ring 2 px boven de markering van de actieve tab eindigt en focus en markering tegelijk zichtbaar zijn. De vervaging is statisch, dus gelijk met animaties uit. `kaarten` blijft een raster. | ongewijzigd |
| **Datumveld** (hoogte) | Een invoergroep (Datumveld, Bedragveld, velden met voor- of achtervoegsel) draagt zelf de veldhoogte `min-h-11` inclusief rand, zodat zij even hoog is als Invoerveld en Keuzelijst (was 2 px hoger). De kalenderknop van Datumveld houdt een raakvlak van 44 × 44 px (1 px over de gewone rand van de groep, 2 px over de foutrand, zodat ook een veld met fout 44 px hoog blijft) en krijgt bij aanwijzen het vlak `surface-container-high`. De focusring van de groep staat alleen bij focus in het invoerveld (`has-[input:focus-visible]`); de kalenderknop toont zijn eigen ring, zodat er nooit twee ringen staan. De badge *Ongeldige invoer* maakt de labelregel niet hoger (`-my-0.5`), zodat een veld met fout op één lijn blijft met zijn buren. | ongewijzigd |
| **Bestandskiezer** `label`, `hulptekst` | Zichtbaar label in de vorm van het label van `Invoerveld`; het benoemt de groep rond de kiezer (`role="group"`), zodat de knop zijn eigen naam houdt. De hulptekst staat onder de kiezer en is via `aria-describedby` aan de knop gekoppeld. Ook met `sleepgebied`. | `<Bestandskiezer label="Bijlage" hulptekst="PDF, hoogstens 10 MB." onKies={kies}>Bestand kiezen</Bestandskiezer>` |

## 13. Wat de catalogus bewust niet doet

- Hij toont **geen live React-state**; de HTML is een statische momentopname van de bedoelde vorm.
- Hij bevat **geen productdata of klantgegevens**; alle voorbeelden zijn verzonnen en gemarkeerd als voorbeeld.
- Hij is **geen tweede ontwerpsysteem**: kleuren, typografie en maten komen uit `design/DESIGN.md` en
  `packages/ui/src/tokens.css`.
- Hij vervangt **de tests niet**. Een toestand die hier staat maar niet in de code of tests bestaat, is een
  voorstel en geen garantie.
- Hij toont **geen schilonderdelen van de app** (`apps/web/src/app/frame/`), zoals de bovenbalk, de zijbalk en
  de **Administratiekiezer** (`frame/Administratiekiezer.tsx`, ZIJBALK-ADMIN-1): het eerste onderdeel van de
  linkerzijbalk, met props `administraties`, `actief`, `onKies`, `onNieuw` en `ingeklapt`; toestanden: geen
  administratie (tekst *Geen administratie geopend*), zonder wisselrecht (alleen de naam), met menu, ingeklapt
  (beginletter) en voorbeeldadministratie (label *Voorbeeld*). De tests staan in
  `apps/web/src/app/zijbalkAdministratie.test.tsx`.
