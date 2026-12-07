# Componenten: inventaris van elementen om te standaardiseren

**Status: `ONTWERP`.** Dit is een inventaris, geen implementatie. Er is in deze ronde geen component gebouwd of
gewijzigd. Datum: 25-11-2026.

Machineleesbare versie: [`tools/componenten/standaardisatie-kandidaten.json`](../tools/componenten/standaardisatie-kandidaten.json).
Bestaande componenten: [`COMPONENTEN.md`](COMPONENTEN.md) en [`componenten.html`](componenten.html).

---

## 1. Doel

De operator vroeg om de hele interface na te lopen op elementen die nog niet als gedeeld component in
`packages/ui` bestaan, met name het linker zijmenu, de statusbalk onderaan, meldingen, het commandopalet,
selectievakjes, gewone HTML-elementen en typografie (`CLAUDE.md` §4.13, *ontwerpsysteem eerst*). Per kandidaat
staat hieronder het bewijs uit de code, het huidige gedrag, voorgestelde props, vijf toestanden, het responsieve
gedrag van 320 px tot desktop en een prioriteit.

Dit document is geen besluit en geen Stitch-ontwerp. Volgens §4.12 komt er vóór de bouw van een component een
geaccepteerd Stitch-ontwerp; de props hieronder zijn een voorstel.

## 2. Werkwijze

- **Geen subagents.** De opdracht vroeg om Sonnet- en Haiku-subagents. In deze sessie was geen Agent-tool
  beschikbaar, dus de orchestrator heeft het zoek- en telwerk zelf gedaan.
- **Telling.** Een Node-script heeft in deze sessie (25-11-2026) **580 `.tsx`-bestanden zonder tests** doorzocht in
  `apps/web/src`, `apps/mobiel/src`, `packages/chat-client/src`, `packages/vergrendelen/src` en
  `packages/weergave/src`. `packages/ui` zelf is niet meegeteld, want daar staan de standaardcomponenten. Per patroon
  is het aantal **bestanden** geteld waarin het patroon minstens één keer voorkomt, niet het aantal plekken. De patronen
  staan in het JSON-bestand.
- **Blade.** In `server/backend/resources/views` en `server/chat/resources/views` (191 Blade-bestanden) is apart
  geteld met `grep -rlF --include=*.blade.php`.
- **Eenmalige bouwsels.** Die zijn met gerichte zoekopdrachten op namen gevonden (`Zijbalk`, `Statusbalk`,
  `Commandopalet`, `MeldingenBel`, `Kerncijfer`, `Avatar`, `Chip`) en daarna gelezen.
- **Grenzen van de telling.** Een regex telt bouwsels, geen bedoeling. Een `<h2>` in een gedeelde `Kaart`-titel telt
  bijvoorbeeld niet mee, en `[Cc]hip` vindt ook namen van variabelen. Een telling van 0 bewijst niet dat het element
  ontbreekt (G2). Waar het patroon ruis geeft, staat dat bij de kandidaat.
- **Wat niet is onderzocht.** Er is niets uitgevoerd in een browser. De gedragsbeschrijvingen komen uit het lezen van
  de code (aria-attributen, toetsafhandeling, klassen), niet uit waarneming tijdens het draaien. `apps/desktop` heeft
  geen eigen interface: het laadt de webclient (alleen `src-tauri` en `scripts`).

### 2.1 Geraadpleegde bronnen (25-11-2026)

Deze pagina's zijn in deze sessie opgehaald en gelezen:

- Bootstrap 5.3, navigatie in de documentatie: <https://getbootstrap.com/docs/5.3/components/accordion/>
- GOV.UK Design System, componenten (37): <https://design-system.service.gov.uk/components/>
- Ant Design, overzicht van de componenten: <https://ant.design/components/overview/>
- Fluent UI React v9 (Fluent 2), storybook-index: <https://storybooks.fluentui.dev/react/llms.txt>
- Carbon Design System, componenten (41): <https://carbondesignsystem.com/components/overview/components/>
- shadcn/ui, alle componenten (66): <https://ui.shadcn.com/docs/components>
- Material Design 3, overzicht van de categorieën (Android Developers): <https://developer.android.com/design/ui/mobile/guides/components/material-overview>

Deze bronnen zijn **niet** gelukt of alleen via zoekresultaten bekeken:

- `m3.material.io/components`: de pagina gaf zonder JavaScript geen inhoud. Daarom is het overzicht van Android
  Developers gebruikt.
- NL Design System: het zoeken leverde geen officiële componentenlijst op, alleen de GitHub-organisatie
  (<https://github.com/nl-design-system>). Die lijst is niet in deze sessie bekeken.
- Tailwind UI en Radix Primitives: niet apart opgehaald. shadcn/ui bouwt op Radix (en sinds 2026 ook op Base UI)
  en dient hier als vervanger.

## 3. Checklist (samengesteld uit de bronnen)

Een ✓ betekent dat het element in de genoemde systemen als apart component voorkomt (B = Bootstrap, G = GOV.UK,
A = Ant, F = Fluent 2, C = Carbon, S = shadcn, M = Material 3). Uit de catalogus gaat het om de id's van
`tools/componenten/genereer-catalogus.mjs`.

| Groep | Element | Bron | Al in `packages/ui`? | Uitkomst |
|---|---|---|---|---|
| Navigatie | Zijmenu, navigatielade | S (Sidebar), F (Nav), C (UI shell), M (navigation drawer/rail), A (Menu/Layout) | nee | kandidaat `zijmenu` |
| Navigatie | Bovenbalk, hoofdkop | B (Navbar), G (header, service navigation), C (UI shell), M (top app bar) | nee | kandidaat `bovenbalk` |
| Navigatie | Statusbalk onderaan | C (UI shell), M (bottom app bar) | nee | kandidaat `statusbalk` |
| Navigatie | Broodkruimels | B, G, A, F, C, S | nee | kandidaat `broodkruimels` (LAAG) |
| Navigatie | Tabbladen | B, G, A, F, C, S, M | kandidaat in `immersief/nieuw.mjs` | niet opnieuw; telling in JSON |
| Navigatie | Paginering | B, G, A, C, S | ja (`paginering`) | geen kandidaat |
| Navigatie | Stappen | A (Steps), C (progress indicator) | ja (`stapper`, `wizard`) | geen kandidaat |
| Navigatie | Menu, dropdown | B, A, F, C, S | nee | kandidaat `menu` |
| Navigatie | Commandopalet | S (Command) | nee | kandidaat `commandopalet` |
| Navigatie | Link | F, C | nee | kandidaat `koppeling` |
| Invoer | Tekstveld, invoergroep | alle | ja (`invoerveld`) | geen kandidaat |
| Invoer | Tekstvak | G, F, S | ja (`Tekstvak` in `Invoer.tsx`) | adoptie: `tekstvak` |
| Invoer | Selectievakje | B, G, A, F, C, S, M | nee | kandidaat `selectievakje` |
| Invoer | Keuzerondjes | B, G, A, F, C, S, M | gedeeltelijk (`keuzekaarten`) | kandidaat `keuzerondjes` |
| Invoer | Schakelaar | A, F, C, S, M | kandidaat in `immersief/nieuw.mjs` | niet opnieuw; telling in JSON |
| Invoer | Datumkiezer | G, A, F, C, S | ja (`Datumveld` in `Invoer.tsx`) | adoptie: `datumveld` |
| Invoer | Bestandskiezer | G, A, C | nee | kandidaat `bestandskiezer` |
| Invoer | Zoekveld | F (SearchBox), C (Search) | nee | kandidaat `zoekveld` |
| Invoer | Keuzelijst, combobox | alle | ja (`keuzelijst`, `zoekkeuze`) | geen kandidaat |
| Invoer | Schuifregelaar | B, A, F, C, S, M | nee | geen gebruik gevonden (zie §6) |
| Invoer | Knoppengroep, segmentknop | B, A (Segmented), F (Toolbar, ToggleButton), C (content switcher), S (Toggle Group), M | nee | kandidaat `knoppengroep` |
| Invoer | Veldgroep (fieldset) | G, B (formulierlayout) | nee | kandidaat `veldgroep` |
| Invoer | Beoordeling | A (Rate), F (Rating) | nee | kandidaat `beoordeling` (LAAG) |
| Terugkoppeling | Melding, banner | alle | ja (`melding`) | geen kandidaat |
| Terugkoppeling | Paginabrede systeembanner | G (phase/notification banner), F (MessageBar) | nee | kandidaat `systeembalk` |
| Terugkoppeling | Toast, snackbar | B, A, F, C, S (Sonner), M | nee (`Melding.duur` bestaat, geen houder) | kandidaat `toast` |
| Terugkoppeling | Meldingencentrum, bel | A (Notification), C (notification) | nee | kandidaat `meldingencentrum` |
| Terugkoppeling | Spinner | B, A, F, C, S | nee (alleen in `Knop bezig`) | kandidaat `laadindicator` |
| Terugkoppeling | Skelet, lege toestand, fout | A, F, S | ja (`toestanden`) | adoptie, zie §6 |
| Terugkoppeling | Voortgang | alle | ja (`voortgangsbalk`) | geen kandidaat |
| Overlays | Dialoog, lade | alle | ja (`dialoog`, ook zijpaneel en lade) | geen kandidaat |
| Overlays | Tooltip, popover | B, A, F, C, S, M | gedeeltelijk (in `VeldFout`, `AiKnop`) | kandidaat `tooltip` |
| Datavertoning | Tabel, datatabel | alle | ja | adoptie, zie §6 |
| Datavertoning | Gegevenslijst (sleutel-waarde) | G (summary list), A (Descriptions), C (structured list) | nee | kandidaat `gegevenslijst` |
| Datavertoning | Kerncijfer, statistiek | A (Statistic) | nee | kandidaat `kerncijfer` |
| Datavertoning | Badge, teller | B, A, F (CounterBadge), M | nee | kandidaat `teller` |
| Datavertoning | Tag, chip | G, A, F, C, S, M | gedeeltelijk (`Statuslabel verwijderbaar`) | kandidaat `chip` |
| Datavertoning | Avatar | A, F (Avatar, Persona), S | nee | kandidaat `avatar` (LAAG) |
| Datavertoning | Uitklapper, accordeon | B, G (accordion, details), A, F, C, S | nee | kandidaat `uitklapper` |
| Datavertoning | Lijst | B (list group), A, F, C, S (Item) | nee | kandidaat `lijst` |
| Datavertoning | Tijdlijn | A | nee (`revisiehistorie` bestaat) | kandidaat `tijdlijn` (LAAG) |
| Datavertoning | Afbeelding | B, A, F | nee | geen kandidaat (zie §6) |
| Datavertoning | Kalender | A, F, S | nee | geen kalenderraster gevonden (zie §6) |
| Datavertoning | Chatbericht | S (Message, Bubble) | nee | kandidaat `chatbericht` |
| Datavertoning | Bestand, bijlage | S (Attachment) | nee | kandidaat `bestandstegel` (LAAG) |
| Typografie | Koppen, alinea's | B, A, F (Text), S | nee | kandidaat `kop` |
| Typografie | Code, codeblok | C (code snippet), S (Code Block) | nee | kandidaat `codetekst` (LAAG) |
| Typografie | Toetsaanduiding | S (Kbd) | nee | kandidaat `toets` (LAAG) |
| Typografie | Scheidingslijn | A, F, S, M | nee | kandidaat `scheidingslijn` (LAAG) |
| Typografie | Citaat | B (Typography) | nee | geen gebruik gevonden |
| Indeling | Raster, container | B, A | nee | kandidaat `raster` (LAAG) |
| Indeling | Voettekst | G (footer) | nee | geen kandidaat (zie §6) |
| Overig | Blade-schermen (backend, Hub-beheer) | G (als voorbeeld van server-HTML) | n.v.t. | kandidaat `blade-bouwstenen` |

## 4. Kandidaten op prioriteit

Bewijs: *n bestanden* is in deze sessie geteld met het genoemde patroon; *eenmalig* noemt het bestand waar het
element nu als één bouwsel staat.

| # | id | Naam | Prioriteit | Bewijs | Bestaat eenmalig in |
|---|---|---|---|---|---|
| 1 | `zijmenu` | Zijmenu (linker hoofdnavigatie) | HOOG | 3 losse implementaties: webclient, Hub, mobiel | `apps/web/src/app/frame/Hoofdnavigatie.tsx` |
| 2 | `bovenbalk` | Bovenbalk | HOOG | 2 implementaties (web en mobiel `ui.tsx`) | `apps/web/src/app/frame/Bovenbalk.tsx` |
| 3 | `statusbalk` | Statusbalk | HOOG | gedeeld binnen web (app, portaal, Hub); mobiel heeft een eigen offlinebalk | `apps/web/src/app/frame/Statusbalk.tsx` |
| 4 | `commandopalet` | Commandopalet | HOOG | 2 implementaties (web 383 regels, mobiel 186 regels) | `apps/web/src/app/Commandopalet.tsx` |
| 5 | `selectievakje` | Selectievakje | HOOG | 193 bestanden, `type="checkbox"` | — |
| 6 | `kop` | Kop en tekst | HOOG | 298 bestanden met losse `<h1>`–`<h6>`; 33 verschillende `className`-combinaties op `<h2>` en 59 op `<h3>` | — |
| 7 | `gegevenslijst` | Gegevenslijst | HOOG | 137 bestanden `<dl>`; 131 verschillende `className`-combinaties | — |
| 8 | `veldgroep` | Veldgroep | HOOG | 104 bestanden `<fieldset>`; 38 verschillende klassen | — |
| 9 | `uitklapper` | Uitklapper | HOOG | 48 bestanden `<details>` (25 verschillende klassen); `aria-expanded` in 104 bestanden | — |
| 10 | `kerncijfer` | Kerncijfer-tegel | HOOG | 12 bestanden met een eigen lokale functie `Kerncijfer`/`Kpi*`/`Tegel` | `apps/mobiel/src/Kerncijfers.tsx` |
| 11 | `datumveld` | Datumveld (adoptie) | HOOG | 146 bestanden met native `type="date"`; het gedeelde `Datumveld` heeft **0** gebruikers | `packages/ui/src/componenten/Invoer.tsx` |
| 12 | `toast` | Toast | HOOG | geen toasthouder; `Melding duur=` 0 keer gebruikt; losse live-regio's in 214 bestanden | — |
| 13 | `tabbladen` | Tabbladen | HOOG | 29 bestanden `role="tablist"` (al kandidaat in `immersief/nieuw.mjs`) | — |
| 14 | `schakelaar` | Schakelaar | HOOG | 30 bestanden `role="switch"` (al kandidaat in `immersief/nieuw.mjs`) | — |
| 15 | `meldingencentrum` | Meldingenbel en -centrum | MIDDEL | één bel en één pagina; de Hub heeft een eigen inbox | `apps/web/src/paginas/MeldingenPagina.tsx` |
| 16 | `keuzerondjes` | Keuzerondjes | MIDDEL | 53 bestanden `type="radio"` | — |
| 17 | `tekstvak` | Tekstvak (adoptie) | MIDDEL | 54 bestanden met `<textarea>`; het gedeelde `Tekstvak` wordt in 4 bestanden gebruikt | `packages/ui/src/componenten/Invoer.tsx` |
| 18 | `laadindicator` | Laadindicator | MIDDEL | 75 bestanden `animate-spin` (73 met `Loader2`/`LoaderCircle`) | — |
| 19 | `koppeling` | Koppeling | MIDDEL | 130 bestanden met een losse `<a href>` | — |
| 20 | `knoppengroep` | Knoppengroep en segmentknop | MIDDEL | 49 bestanden `aria-pressed` | — |
| 21 | `menu` | Menu (dropdown) | MIDDEL | 9 bestanden `role="menu"` of `aria-haspopup` | `apps/web/src/app/BestandMenu.tsx` |
| 22 | `tooltip` | Tooltip en uitlegpopover | MIDDEL | 1 bestand `role="tooltip"`; popovers los in `VeldFout`, `AiKnop` | `apps/web/src/hulp/Begrip.tsx` |
| 23 | `zoekveld` | Zoekveld | MIDDEL | 18 bestanden `type="search"`/`role="search"` | — |
| 24 | `bestandskiezer` | Bestandskiezer | MIDDEL | 17 bestanden `type="file"` | — |
| 25 | `teller` | Teller-badge | MIDDEL | 8 bestanden (`UnreadPill`, `nav-teller`, `MeldingenBel`) | `apps/web/src/gemeenschap/componenten.tsx` |
| 26 | `chip` | Chip | MIDDEL | 31 bestanden `[Cc]hip` (ruis: ook namen) | — |
| 27 | `systeembalk` | Systeembalk | MIDDEL | 4 losse balken (modus, beveiliging, nieuwe versie, mobiel offline) | `apps/web/src/app/Modusbalk.tsx` |
| 28 | `chatbericht` | Chatbericht en berichtinvoer | MIDDEL | web (`Composer`) en mobiel bouwen elk hun eigen chat | `apps/web/src/gemeenschap/componenten.tsx` |
| 29 | `lijst` | Lijst | MIDDEL | 311 bestanden `<ul>`/`<ol>`; 157 verschillende klassen op `<ul>` | — |
| 30 | `blade-bouwstenen` | Blade-bouwstenen | MIDDEL | 191 Blade-bestanden, 0 Blade-componenten (`<x-`); 66 met `<table>`, 33 met selectievakjes | — |
| 31 | `avatar` | Avatar | LAAG | 5 bestanden gebruiken `<Avatar>` (alleen Hub) | `apps/web/src/gemeenschap/componenten.tsx` |
| 32 | `bestandstegel` | Bestandstegel | LAAG | 18 bestanden noemen `bijlage` (ruis) | — |
| 33 | `codetekst` | Codetekst | LAAG | 13 bestanden `<code>` | — |
| 34 | `toets` | Toetsaanduiding | LAAG | 3 bestanden `<kbd>` | — |
| 35 | `scheidingslijn` | Scheidingslijn | LAAG | 2 bestanden `<hr>` | — |
| 36 | `broodkruimels` | Broodkruimels | LAAG | 1 bestand | — |
| 37 | `tijdlijn` | Tijdlijn | LAAG | 4 bestanden noemen `tijdlijn` | — |
| 38 | `beoordeling` | Beoordeling (sterren) | LAAG | 6 bestanden, alleen Experthulp | `apps/web/src/gemeenschap/experthulp/Beoordelen.tsx` |
| 39 | `raster` | Raster en paginacontainer | LAAG | 305 bestanden `grid-cols-` (Tailwind-hulpklassen) | — |

`tabbladen` en `schakelaar` staan al als kandidaat in `tools/componenten/immersief/nieuw.mjs`. Ze worden hier niet
opnieuw uitgewerkt en staan alleen in de tabel en de JSON vanwege hun actuele telling.

## 5. Details per kandidaat

Per kandidaat staan de vijf zinvolle toestanden in de volgorde van de catalogus (standaard, interactie, uitgeschakeld
of leeg, fout of aandacht, bijzonder). "Telefoon" betekent 320–599 px, "tablet" 600–1023 px en "desktop" 1024 px en
breder. De breekpunten in de code zijn Tailwind `sm` en `lg`; ze komen uit de bestaande klassen, niet uit een besluit.

### 5.1 `zijmenu` — Zijmenu (HOOG)

- **Wat:** de linker hoofdnavigatie met groepen, schermen, zoeken en inklappen.
- **Bewijs:** drie implementaties. (1) `apps/web/src/app/frame/Hoofdnavigatie.tsx` (456 regels) met
  `ZijbalkLink.tsx`, `ZijbalkPaneel.tsx`, `app/Zijbalk.tsx` (inklapknop) en `MenuAanpassen.tsx`. (2) De Hub bouwt
  zijn eigen `<nav>` in `apps/web/src/gemeenschap/ChatShell.tsx` (regel 109). (3) De mobiele app heeft een eigen
  `nav` met `data-vorm="balk"` of `"rail"` in `apps/mobiel/src/App.tsx` (regel 752). Het webmenu staat in
  `apps/web/src/app/frame`, niet in `packages/ui`.
- **Huidig gedrag (web):** groepscaptions klappen open en dicht, met `aria-expanded` en `aria-haspopup`. Er is een
  zoekveld dat bij geen resultaat het commandopalet opent, en het actieve scherm draagt `aria-current`. De zijbalk
  klapt in, met een `role="status"`-melding. Onder `lg` wordt het menu een uitschuifpaneel (`ZijbalkPaneel`), en de
  statusbalk krijgt dan `inert`. *Menu aanpassen* laat schermen verbergen en terugzetten met slepen of pijlknoppen.
- **Voorgestelde props:** `secties` (`{ id, titel, items: { id, label, icoon, href|onKies, teller?, actief? }[] }[]`),
  `ingeklapt`, `onWisselIngeklapt`, `open` (uitschuifpaneel), `onSluit`, `zoek` (`{ label, onLeeg }` of `false`),
  `kop`/`voet` (slots), `label` (aria-label van `nav`), `vorm` (`"zijbalk" | "rail" | "onderbalk"`).
- **Toestanden:** uitgeklapt met een actief item; ingeklapt (alleen iconen, labels als tooltip); uitschuifpaneel
  open op een telefoon; zoeken zonder resultaat (met de knop naar het commandopalet); een item met teller en een
  uitgeschakeld item (geen recht).
- **Responsief:** telefoon: lade van links over de inhoud, met focusval en Esc, of (mobiele app) een onderbalk met
  hoogstens vijf items. Tablet: rail met iconen en labels onder het icoon. Desktop: volle zijbalk, in te klappen tot
  een rail.
- **Prioriteit HOOG:** drie implementaties in drie schillen, en de operator noemde het menu als eerste.

### 5.2 `bovenbalk` — Bovenbalk (HOOG)

- **Wat:** de kop van de app met merk, menuknop, titel, administratiekeuze, meldingenbel en gebruikersmenu.
- **Bewijs:** `apps/web/src/app/frame/Bovenbalk.tsx` (245 regels; exporteert onder meer `KopBalk`, `MenuKnop` en
  `Merk`, die ook `PortaalSchil.tsx` en `gemeenschap/ChatShell.tsx` gebruiken). Een tweede, eenvoudigere
  `Bovenbalk` staat in `apps/mobiel/src/ui.tsx`.
- **Huidig gedrag:** slots voor links en rechts en een slot `meldingenBel`, met `@radix-ui/react-dropdown-menu` of
  `-popover` voor de menu's (geteld: Radix in `BestandMenu.tsx` en `Bovenbalk.tsx`).
- **Voorgestelde props:** `titel`, `merk`, `menuKnop` (`{ open, onWissel, controls }`), `links`, `rechts`,
  `compact`, `sticky`.
- **Toestanden:** standaard; menu open (`aria-expanded` op de menuknop); met een bel en teller; met een lange titel
  (afkappen met de volledige titel als tooltip); offline (een signaal in de balk).
- **Responsief:** telefoon: één regel met menuknop, titel en hoogstens twee iconen, en de rest in een overloopmenu.
  Desktop: volledige slots.
- **Prioriteit HOOG:** twee implementaties. Hij vormt de schil van elk scherm.

### 5.3 `statusbalk` — Statusbalk (HOOG)

- **Wat:** de voetbalk met de stand van de opslag, de verbinding, meldingen, de AI-stand, automatisch bewaren en de
  versie.
- **Bewijs:** `apps/web/src/app/frame/Statusbalk.tsx` (40 regels) en `Statusitems.tsx` (`Statusitem`,
  `OnlineStatus`), gebruikt in `Frame.tsx`, `PortaalSchil.tsx` en `ChatShell.tsx`. Er is een test in
  `statusbalk.test.tsx`. De mobiele app heeft een eigen `offlinebalk` met `role="status"` (`apps/mobiel/src/App.tsx`
  regels 521 en 612).
- **Huidig gedrag:** een `<footer aria-label>` die op een smal venster afbreekt in plaats van af te kappen. Hij
  krijgt `inert` als het menu open is, rechts staan altijd online/offline en de versie, en hij is verborgen bij
  afdrukken.
- **Voorgestelde props:** `links`, `rechts`, `vasteItems` (standaard online en versie), `inert`; plus het component
  `Statusitem` met `icoon`, `titel`, `toon` en `onKlik`.
- **Toestanden:** online; offline (`toon="aandacht"`); bewaren bezig; bewaren mislukt (`kritiek`, klikbaar); compact
  met alleen iconen.
- **Responsief:** telefoon: alleen iconen met `aria-label`, op hoogstens twee regels; desktop: één regel met tekst.
- **Prioriteit HOOG:** de vraag van de operator. Binnen de webclient is hij al gedeeld; het werk is vooral verhuizen
  naar `packages/ui` en de mobiele balk eraan gelijk trekken.

### 5.4 `commandopalet` — Commandopalet (HOOG)

- **Wat:** een venster dat met een sneltoets opent, schermen en acties zoekt en uitvoert.
- **Bewijs:** `apps/web/src/app/Commandopalet.tsx` (383 regels, met `CommandopaletAi.tsx`) en een aparte
  `apps/mobiel/src/Commandopalet.tsx` (186 regels), elk met hun eigen test.
- **Huidig gedrag (web):** `Ctrl+K`/`Cmd+K`. Het zoekveld is een `role="combobox"` met `aria-activedescendant` op een
  `role="listbox"`, zodat de focus in het zoekveld blijft. Pijltjes en Enter werken. Er is een geen-resultaat-melding
  met `role="status"` en een sneltoetsenoverzicht met `<kbd>`. `normaliseerZoektekst` wordt ook door het zijmenu
  gebruikt.
- **Voorgestelde props:** `open`, `onOpenChange`, `items` (`{ id, label, soort, icoon, trefwoorden, onKies }`),
  `groepen`, `recent`, `sneltoets`, `leegTekst`, `aanvulling` (slot, bijvoorbeeld voor AI).
- **Toestanden:** leeg met recente items; typen met resultaten; geen resultaat; laden (bij asynchrone bronnen); een
  item uitgeschakeld met de reden.
- **Responsief:** telefoon: schermvullend blad met het zoekveld bovenaan en de lijst eronder. Desktop: een gecentreerd
  venster met een maximale breedte.
- **Prioriteit HOOG:** twee implementaties met eigen tests. Volgens shadcn/ui (Command) is dit een standaardelement.

### 5.5 `selectievakje` — Selectievakje (HOOG)

- **Wat:** een selectievakje met label, hulptekst, fout en de toestand onbepaald (`indeterminate`).
- **Bewijs:** 193 bestanden, patroon `type=[{]?["']checkbox["']`. Voorbeelden:
  `apps/web/src/paginas/BetaalrunPagina.tsx`, `apps/web/src/paginas/InkoopPagina.tsx`,
  `apps/web/src/paginas/SalarisK5Paginas.tsx`, `apps/mobiel/src/AnimatiesKaart.tsx`. De klassen verschillen
  (`size-4 accent-primary`, `mt-1 size-4 accent-primary`, `size-5`, `mt-1`). `Takenlijst` heeft een eigen vakje
  binnen een taak.
- **Huidig gedrag:** native vakjes met `accent-primary`, meestal binnen een losse `<label>`. Er is geen gedeelde
  foutkoppeling en geen gedeelde 44 px-raakzone.
- **Voorgestelde props:** `label`, `beschrijving`, `fout`, `onbepaald`, `checked`/`defaultChecked`, `onChange`,
  native attributen; plus `SelectievakjeGroep` met `legenda`, `opties` en `waarden`.
- **Toestanden:** uit; aan; onbepaald (bijvoorbeeld *alles selecteren* in een tabel); uitgeschakeld; met een fout.
- **Responsief:** de raakzone van label en vakje is minstens 44 px op elke breedte. Een groep staat op een telefoon
  onder elkaar en op een desktop optioneel in kolommen.
- **Prioriteit HOOG:** de grootste telling van alle invoerelementen. De operator noemde het element.

### 5.6 `kop` — Kop en tekst (HOOG)

- **Wat:** typografiecomponenten `Kop` (niveau en visuele grootte los van elkaar) en `Tekst` (alinea, klein,
  gedempt), op de tokens `text-headline-*`, `text-title-*` en `text-body-*` uit `packages/ui/src/tokens.css`.
- **Bewijs:** 298 bestanden met losse `<h1>`–`<h6>`. Op `<h2>` staan 33 verschillende `className`-combinaties (meest
  `text-headline-sm text-on-surface` 20×, `text-headline-sm` 10×, `text-title-lg text-on-surface` 6×,
  `font-semibold` 5×), op `<h3>` 59. Op `<p>` staan 515 verschillende combinaties.
- **Huidig gedrag:** de tokens zijn er, maar de keuze welk niveau welke grootte krijgt, verschilt per scherm.
- **Voorgestelde props:** `Kop`: `niveau` (1–6), `grootte` (`"display" | "headline" | "title"` × `lg|md|sm`), `icoon`,
  `as`. `Tekst`: `variant` (`"body" | "klein" | "label"`), `gedempt`, `as`.
- **Toestanden:** de vijf kopgroottes naast elkaar; een kop met icoon; een lange kop die afbreekt; gedempte tekst;
  tekst met een maximale regellengte.
- **Responsief:** `display` en `headline` worden op een telefoon één stap kleiner. De regellengte is hoogstens
  ongeveer 75 tekens.
- **Prioriteit HOOG:** de operator noemde typografie. Het is de breedste bron van visuele verschillen.

### 5.7 `gegevenslijst` — Gegevenslijst (HOOG)

- **Wat:** een sleutel-waardelijst (`<dl>`) voor samenvattingen, zoals de *summary list* van GOV.UK en
  *Descriptions* van Ant.
- **Bewijs:** 137 bestanden, patroon `<dl\b`, met 131 verschillende klassen (meest `grid gap-3 sm:grid-cols-2`,
  `grid gap-2 sm:grid-cols-2` en `grid grid-cols-[auto_1fr] gap-x-4 gap-y-1`). Voorbeelden:
  `apps/web/src/paginas/BtwXbrlKaart.tsx`, `apps/web/src/paginas/TransitoriaPagina.tsx`,
  `apps/web/src/paginas/Leveranciersscore.tsx`, `apps/mobiel/src/Diagnostiek.tsx`.
- **Voorgestelde props:** `items` (`{ term, waarde, actie?, bedrag? }`), `kolommen` (1–3), `uitlijning`
  (`"naast" | "onder"`), `scheiding`.
- **Toestanden:** standaard; met bedragen rechts uitgelijnd; met een actie per regel (*Wijzigen*); een lege waarde
  (`—` met spraaktekst *niet ingevuld*); laden (skelet).
- **Responsief:** telefoon: term boven de waarde. Vanaf `sm`: term en waarde naast elkaar, met optioneel twee
  kolommen.
- **Prioriteit HOOG:** de op twee na grootste telling, met bijna net zoveel varianten als bestanden.

### 5.8 `veldgroep` — Veldgroep (HOOG)

- **Wat:** een `<fieldset>` met `<legend>`, een beschrijving en een groepsfout, als sectie in een formulier.
- **Bewijs:** 104 bestanden met 38 verschillende klassen. Voorbeelden: `apps/web/src/paginas/BtwCodesPagina.tsx`,
  `apps/web/src/paginas/InkoopgoedkeuringPagina.tsx`, `apps/web/src/paginas/SalarisPaginas.tsx`,
  `apps/mobiel/src/HubActies.tsx`. `Keuzekaarten` gebruikt al een fieldset, maar alleen binnen dat component.
- **Voorgestelde props:** `legenda`, `beschrijving`, `fout`, `verborgenLegenda`, `kolommen`, `uitgeschakeld`.
- **Toestanden:** standaard; met beschrijving; met een groepsfout (gekoppeld via `aria-describedby`); uitgeschakeld;
  compact (de legenda alleen voor schermlezers).
- **Responsief:** de velden staan op een telefoon onder elkaar en vanaf `sm` in het opgegeven aantal kolommen.
- **Prioriteit HOOG:** een veelgebruikt formulierelement, in lijn met de fieldset van GOV.UK.

### 5.9 `uitklapper` — Uitklapper (HOOG)

- **Wat:** een uitklapbaar blok (`<details>`/`<summary>`) en een accordeon met meerdere blokken.
- **Bewijs:** 48 bestanden `<details>` met 25 verschillende klassen. Daarnaast gebruiken 104 bestanden
  `aria-expanded` voor eigen uitklapknoppen. Voorbeelden: `apps/web/src/paginas/AiLusFoutenKaart.tsx`,
  `apps/web/src/paginas/DocumentVerzenden.tsx`, `apps/web/src/paginas/TotpHulp.tsx`, `apps/mobiel/src/Codes.tsx`.
- **Voorgestelde props:** `titel`, `samenvatting`, `open`/`standaardOpen`, `onWissel`, `icoon`, `niveau` (kop in de
  summary); `Accordeon` met `meervoudig`.
- **Toestanden:** dicht; open; met een teller of status in de kop; uitgeschakeld; een geneste uitklapper.
- **Responsief:** de raakzone is de volledige breedte en minstens 44 px. Op een telefoon staat de samenvatting onder
  de titel.
- **Prioriteit HOOG:** veel gebruik en veel varianten. De voorkeur *minder beweging* moet op één plek gelden.

### 5.10 `kerncijfer` — Kerncijfer-tegel (HOOG)

- **Wat:** een tegel met label, groot cijfer (via `Bedrag`, `Aantal` of `Percentage`), verschil en status.
- **Bewijs:** 12 bestanden met een eigen lokale functie (`TransitoriaPagina`, `HuishoudboekjePagina`,
  `WagenparkPagina`, `ReservesFondsenPagina`, `LiquiditeitPagina` (2), `BudgetPagina`, `WkrPagina` (`Tegel`),
  `DashboardLiquiditeit` (`KpiKaarten`), `PrivacyTellingen`, `BeleggingenPagina`, `ConsolidatiePagina`,
  `VerplichtingenPagina`). Daarnaast `apps/mobiel/src/Kerncijfers.tsx`.
- **Voorgestelde props:** `label`, `waarde` (ReactNode, bij voorkeur `Bedrag`), `verschil` (`{ waarde, richting,
  periode }`), `status`, `nadruk`, `href`/`onClick`, `uitleg`.
- **Toestanden:** standaard; met nadruk; met verschil omhoog of omlaag (pijl en tekst, niet alleen kleur); laden;
  *niet berekend* (zoals `NietBerekendChip` in de mobiele app).
- **Responsief:** een rij tegels: telefoon één of twee kolommen, tablet drie, desktop vier. Het cijfer breekt nooit
  af (zoals `Bedrag`).
- **Prioriteit HOOG:** twaalf kopieën met verschillende props, op financiële overzichten waar consistentie telt.

### 5.11 `datumveld` — Datumveld, adoptie (HOOG)

- **Wat:** het bestaande `Datumveld` uit `packages/ui/src/componenten/Invoer.tsx` (dd-mm-jjjj, validatie, `min` en
  `max`). Dit is **geen nieuw component**.
- **Bewijs:** 146 bestanden met native `type="date"`, `datetime-local` of `month`. Het patroon `<Datumveld\b` geeft
  0 bestanden in de apps. Voorbeelden: `apps/web/src/paginas/VastleggenPagina.tsx`, `apps/web/src/paginas/Mijlpalen.tsx`,
  `apps/web/src/paginas/EnableBankingKaart.tsx`, `apps/mobiel/src/MeerSchermen.tsx`.
- **Wat er te besluiten is:** of de native datumkiezer (browserafhankelijke notatie) in deze schermen blijft of naar
  `Datumveld` gaat. Dat is een productkeuze en hoort in een besluit, niet in deze inventaris. Een variant
  `periode` (van–tot) en een kalenderpopover zijn mogelijke uitbreidingen.
- **Toestanden** (bestaand): leeg; ingevuld; onmogelijke datum; buiten `min`/`max`; uitgeschakeld.
- **Responsief:** de volle breedte op een telefoon; `inputmode="numeric"` geeft het cijfertoetsenbord.
- **Prioriteit HOOG:** het grootste verschil tussen wat bestaat en wat wordt gebruikt.

### 5.12 `toast` — Toast (HOOG)

- **Wat:** een tijdelijke, niet-blokkerende melding in een vaste stapel (houder plus `toon()`), zoals Sonner in
  shadcn/ui, de snackbar in Material en de toast in Bootstrap en Fluent.
- **Bewijs:** er is geen toasthouder gevonden. Het patroon `[Tt]oast|[Ss]nackbar` geeft 2 bestanden, en dat zijn
  geen toasts (`app/LokaleAi.tsx`, `paginas/WkrPagina.tsx`). De prop `Melding duur` bestaat, maar `duur=` komt 0 keer
  voor. Schermen melden de uitkomst van een actie met een eigen live-regio: `aria-live` of `role="status"` staat in
  214 bestanden. Die telling is breder dan alleen toasts.
- **Voorgestelde props:** `ToastHouder` (`positie`, `max`); `toon({ toon, titel, tekst, actie, duur, sluitbaar })`.
  Alleen succes en info verdwijnen vanzelf; een fout blijft staan tot hij wordt gesloten (WCAG 2.2.1).
- **Toestanden:** succes; info; aandacht; kritiek (blijft staan); met de actie *Ongedaan maken*.
- **Responsief:** telefoon: onderaan over de volle breedte, boven de onderbalk en de statusbalk. Desktop: rechtsonder,
  hoogstens drie gestapeld.
- **Prioriteit HOOG:** de operator noemde meldingen, en de terugkoppeling na een actie is nu per scherm anders.

### 5.13 `meldingencentrum` — Meldingenbel en -centrum (MIDDEL)

- **Bewijs:** `MeldingenBel` en `MeldingenPagina` in `apps/web/src/paginas/MeldingenPagina.tsx`. De bel is een link
  naar `#/meldingen` met `aria-label`, een `Bell`-icoon en een teller met `aria-hidden` (regels 1196–1204). Hij wordt
  via het slot `meldingenBel` in `App.tsx` aan de bovenbalk gegeven. De Hub heeft een eigen `InboxPage.tsx` met
  `UnreadPill`.
- **Voorgestelde props:** `Meldingenbel` (`aantal`, `href`|`onOpen`, `label`) en `Meldingenlijst` (`meldingen`,
  `groeperen`, `onGelezen`, `onAlleGelezen`, `leeg`).
- **Toestanden:** geen ongelezen; met teller (99+); paneel open; leeg; fout bij het laden.
- **Responsief:** telefoon: de bel opent het volledige scherm. Desktop: een popover-paneel met een link naar de
  volledige pagina.
- **Prioriteit MIDDEL:** één implementatie per schil. Het voordeel zit vooral in het gelijk trekken met de Hub.

### 5.14 `keuzerondjes` — Keuzerondjes (MIDDEL)

- **Bewijs:** 53 bestanden `type="radio"`, bijvoorbeeld `apps/web/src/paginas/SalarisAutoKaart.tsx`,
  `apps/web/src/paginas/InkoopProjectInstellingen.tsx`, `apps/mobiel/src/HubActies.tsx`. `Keuzekaarten` dekt de
  kaartvorm; voor een gewone lijst rondjes is er geen component.
- **Voorgestelde props:** `legenda`, `naam`, `opties` (`waarde`, `label`, `beschrijving`, `uitgeschakeld`), `waarde`,
  `onChange`, `richting`, `fout`. Het bouwt op `veldgroep`.
- **Toestanden:** geen keuze; gekozen; één optie uitgeschakeld; fout (*kies een optie*); met beschrijvingen.
- **Responsief:** verticaal op een telefoon; horizontaal mag vanaf `sm` bij korte labels.
- **Prioriteit MIDDEL:** matige telling; `Keuzekaarten` vangt een deel op.

### 5.15 `tekstvak` — Tekstvak, adoptie (MIDDEL)

- **Bewijs:** 54 bestanden met een losse `<textarea>`, bijvoorbeeld `apps/web/src/paginas/DeclaratiesPagina.tsx`,
  `apps/web/src/gemeenschap/RoomPage.tsx`, `apps/mobiel/src/Codes.tsx`. Het gedeelde `Tekstvak` wordt in 4 bestanden
  gebruikt.
- **Mogelijke uitbreidingen:** `maxTekens` met teller (*character count* van GOV.UK) en `automatischeHoogte`.
- **Toestanden:** leeg; ingevuld; bijna aan het maximum; fout; uitgeschakeld.
- **Prioriteit MIDDEL:** er bestaat al een component. Het gaat om adoptie en een kleine uitbreiding.

### 5.16 `laadindicator` — Laadindicator (MIDDEL)

- **Bewijs:** 75 bestanden `animate-spin`, waarvan 73 met `Loader2` of `LoaderCircle` uit lucide, met en zonder
  `motion-reduce:animate-none`. Voorbeelden: `apps/web/src/app/frame/AutosaveStatus.tsx`,
  `apps/web/src/paginas/RollenPagina.tsx`, `apps/web/src/paginas/InkoopPagina.tsx`.
- **Voorgestelde props:** `label` (verplicht, voor schermlezers), `grootte`, `inline`, `toon`.
- **Toestanden:** inline naast tekst; los in een blok; groot (hele kaart); met zichtbaar label; minder beweging (een
  statisch icoon met tekst).
- **Responsief:** de grootte volgt de tekstgrootte.
- **Prioriteit MIDDEL:** veel kopieën, maar weinig gedrag. Het grootste winstpunt is dat *minder beweging* overal
  hetzelfde werkt.

### 5.17 `koppeling` — Koppeling (MIDDEL)

- **Bewijs:** 130 bestanden met een losse `<a … href=`, bijvoorbeeld `apps/web/src/paginas/AiCloudWizard.tsx`,
  `apps/web/src/paginas/DashboardOpenstaand.tsx`, `apps/web/src/paginas/PartnerKoppelenPagina.tsx`.
- **Voorgestelde props:** `href`, `extern` (zet `rel="noopener noreferrer"`, een icoon en de spraaktekst *opent in
  een nieuw venster*), `variant` (`"inline" | "los" | "terug"`), `download`.
- **Toestanden:** standaard; hover/focus; bezocht (alleen bij `inline`); extern; uitgeschakeld (als tekst met reden).
- **Prioriteit MIDDEL:** één plek voor de regels voor externe links (veiligheid en toegankelijkheid).

### 5.18 `knoppengroep` — Knoppengroep en segmentknop (MIDDEL)

- **Bewijs:** 49 bestanden met `aria-pressed` en 43 met `role="group"`, bijvoorbeeld
  `apps/web/src/paginas/DrukwerkEditor.tsx`, `apps/web/src/paginas/ControleAnalysesPagina.tsx`,
  `apps/mobiel/src/Scannen.tsx`, `apps/mobiel/src/AdministratieKiezer.tsx`.
- **Voorgestelde props:** `label`, `opties` (`waarde`, `label`, `icoon`), `waarde`, `onChange`, `meervoudig`,
  `grootte`.
- **Toestanden:** één gekozen; meerdere gekozen; met alleen iconen (met tooltip); een optie uitgeschakeld; volle
  breedte.
- **Responsief:** volle breedte met gelijke segmenten op een telefoon. Past het niet, dan wordt het een `Keuzelijst`.
- **Prioriteit MIDDEL:** vaak los gebouwd, met verschillende toetsenbordafhandeling.

### 5.19 `menu` — Menu (MIDDEL)

- **Bewijs:** 9 bestanden met `role="menu"` of `aria-haspopup`. `apps/web/src/app/BestandMenu.tsx` (190 regels)
  gebruikt Radix. `gemeenschap/RoomPage.tsx` en `gemeenschap/ThreadPage.tsx` bouwen een eigen `role="menu"`.
- **Voorgestelde props:** `knop` (trigger), `items` (`label`, `icoon`, `sneltoets`, `gevaarlijk`, `uitgeschakeld`,
  `onKies`, `submenu`), `uitlijning`.
- **Toestanden:** dicht; open; met een uitgeschakeld item met de reden; met een gevaarlijke actie; met een submenu.
- **Responsief:** een popover op de desktop; een blad van onderen op een telefoon (`Dialoog variant="lade"`).
- **Prioriteit MIDDEL:** weinig bestanden, maar twee eigen menu's in de Hub naast Radix.

### 5.20 `tooltip` — Tooltip en uitlegpopover (MIDDEL)

- **Bewijs:** `apps/web/src/hulp/Begrip.tsx` (80 regels) is het enige bestand met `role="tooltip"`. `VeldFout` en
  `AiKnop` in `packages/ui` hebben elk hun eigen popover. Het attribuut `title=` staat in 36 bestanden; dat is geen
  toegankelijke tooltip.
- **Voorgestelde props:** `inhoud`, `kind` (trigger), `soort` (`"tooltip"` alleen voor een label,
  `"uitleg"` als klikbare popover, zoals de *toggletip* van Carbon), `zijde`.
- **Toestanden:** verborgen; bij hover; bij focus; uitleg open (klik, Esc sluit); bij de rand van het scherm
  omgedraaid.
- **Responsief:** op aanraakschermen geen hover; alleen de klikvariant.
- **Prioriteit MIDDEL:** het popovergedrag van `VeldFout` en `AiKnop` kan erop gaan steunen.

### 5.21 `zoekveld` — Zoekveld (MIDDEL)

- **Bewijs:** 18 bestanden (`type="search"` of `role="search"`), bijvoorbeeld
  `apps/web/src/paginas/RekeningschemaPagina.tsx`, `apps/web/src/paginas/LedenContributiePagina.tsx`,
  `apps/mobiel/src/Gemeenschap.tsx`.
- **Voorgestelde props:** `label`, `waarde`, `onWijzig`, `onZoek`, `vertraging`, `aantalResultaten` (live-regio),
  `wisKnop`.
- **Toestanden:** leeg; ingevuld met wisknop; bezig; geen resultaten; uitgeschakeld.
- **Prioriteit MIDDEL:** het zijmenu, het commandopalet en `Sorteerbaar` hebben elk hun eigen zoekveld.

### 5.22 `bestandskiezer` — Bestandskiezer (MIDDEL)

- **Bewijs:** 17 bestanden `type="file"`, bijvoorbeeld `apps/web/src/paginas/DocumentVerzenden.tsx`,
  `apps/web/src/paginas/VoorstellenPagina.tsx`, `apps/web/src/gemeenschap/e2ee/SleutelKaart.tsx`,
  `apps/mobiel/src/Codes.tsx`. `SleepZones` is iets anders (items verplaatsen).
- **Voorgestelde props:** `label`, `accepteer`, `meervoudig`, `maxGrootte`, `onKies`, `bestanden`, `fout`,
  `sleepgebied`.
- **Toestanden:** leeg; over het sleepgebied; gekozen (lijst met `bestandstegel`); fout (type of grootte); uploaden
  met voortgang.
- **Responsief:** op een telefoon geen sleepgebied, alleen de knop *Bestand kiezen*, die ook de camera kan openen.
- **Prioriteit MIDDEL.**

### 5.23 `teller` — Teller-badge (MIDDEL)

- **Bewijs:** `UnreadPill` in `apps/web/src/gemeenschap/componenten.tsx`, `nav-teller` in `apps/mobiel/src/App.tsx`
  (regel 773) en de teller in `MeldingenBel`; samen 8 bestanden.
- **Voorgestelde props:** `aantal`, `max` (99+), `label` (spraaktekst), `toon`, `punt` (alleen een stip).
- **Toestanden:** 1; 99+; 0 (verborgen); alleen een stip; aandacht of kritiek.
- **Prioriteit MIDDEL:** het zijmenu, de bovenbalk en het meldingencentrum hebben hem nodig.

### 5.24 `chip` — Chip (MIDDEL)

- **Bewijs:** 31 bestanden met `[Cc]hip`. Daar zit ruis in (namen van variabelen en functies). Echte losse chips staan
  onder meer in `apps/mobiel/src/rapportUi.tsx` (`NietBerekendChip`), `apps/web/src/app/LokaleAi.tsx`
  (`LokaleAiChip`), `gemeenschap/experthulp/TranscriptieMelding.tsx` (`TranscriptieChip`) en
  `gemeenschap/experthulp/meekijken/MeekijkPaneel.tsx`.
- **Overlap:** `Statuslabel` heeft al `verwijderbaar` en `teller`, en `Zoekkeuze meervoudig` heeft chips. Eerst
  nagaan of `Statuslabel` volstaat. Een nieuw component komt er alleen voor filterchips die je kunt kiezen
  (`aria-pressed`).
- **Toestanden:** standaard; gekozen; verwijderbaar; met icoon; uitgeschakeld.
- **Prioriteit MIDDEL.**

### 5.25 `systeembalk` — Systeembalk (MIDDEL)

- **Bewijs:** `apps/web/src/app/Modusbalk.tsx` (104 regels, sticky), `apps/web/src/app/Beveiligingsmeldingbalk.tsx`
  (148 regels, uitklapbaar), `apps/web/src/app/NieuweVersie.tsx` en de `offlinebalk` van de mobiele app.
- **Voorgestelde props:** `toon`, `titel`, `tekst`, `acties`, `sluitbaar`, `sticky`, `uitklap` (details).
- **Toestanden:** info (modus); aandacht (nieuwe versie); kritiek (beveiliging); offline; ingeklapt.
- **Responsief:** de acties staan op een telefoon onder de tekst; de balk is nooit hoger dan een derde van het scherm.
- **Prioriteit MIDDEL:** het verschil met `Melding` is plaats en duur. Eerst bekijken of het een variant van
  `Melding` kan worden.

### 5.26 `chatbericht` — Chatbericht en berichtinvoer (MIDDEL)

- **Bewijs:** `Composer` (regels 98–197) in `apps/web/src/gemeenschap/componenten.tsx`, de berichtweergave in
  `RoomPage.tsx`, `ThreadPage.tsx` en `AssistentPage.tsx`, en een eigen chat in `apps/mobiel/src/Gemeenschap.tsx`.
- **Voorgestelde props:** `Chatbericht` (`afzender`, `avatar`, `tijd`, `eigen`, `status`, `bijlagen`, `acties`) en
  `Berichtinvoer` (`waarde`, `onVerstuur`, `bijlage`, `bezig`, `maxTekens`).
- **Toestanden:** eigen bericht; bericht van een ander; verzenden; mislukt (met *opnieuw*); verwijderd of gemeld.
- **Responsief:** de bel is op een telefoon hoogstens 85% breed en op een desktop hoogstens 65 tekens; de invoer
  plakt boven het toetsenbord.
- **Prioriteit MIDDEL:** twee implementaties (web en mobiel).

### 5.27 `lijst` — Lijst (MIDDEL)

- **Bewijs:** 311 bestanden `<ul>`/`<ol>` met 157 verschillende klassen op `<ul>`. Een deel daarvan is een gewone
  opsomming; een ander deel is een itemlijst met icoon, titel, beschrijving en actie (zoals *Item* in shadcn of *list
  group* in Bootstrap).
- **Voorgestelde props:** `Opsomming` (`genummerd`, `ruimte`) en `Itemlijst` met `Item` (`icoon`, `titel`,
  `beschrijving`, `meta`, `actie`, `href`).
- **Toestanden:** opsomming; genummerd; itemlijst; item met actie; lege lijst (`LegeToestand`).
- **Prioriteit MIDDEL:** groot aantal, maar veel daarvan is al semantisch goed. De winst zit in de itemlijst.

### 5.28 `blade-bouwstenen` — Blade-bouwstenen (MIDDEL)

- **Bewijs:** 191 Blade-bestanden in `server/backend` en `server/chat`, met 0 anonieme Blade-componenten (`<x-`).
  Hergebruik loopt via `@include` (onder meer `beheer.partials.icoon` 47×, `beheer.partials.pil` 11×). Losse
  bouwsels: `<table>` in 66 bestanden, selectievakjes in 33, `<details>` in 24, `<nav>` in 18, `role="alert"` in 28.
- **Voorstel:** een kleine set Blade-componenten (`x-tabel`, `x-melding`, `x-veld`, `x-selectievakje`,
  `x-uitklapper`) met dezelfde tokens. React-componenten kunnen daar niet direct worden gebruikt.
- **Prioriteit MIDDEL:** het geldt alleen voor de backend- en Hub-beheerschermen. Volgens §4.12 vallen die wel onder
  hetzelfde ontwerpsysteem.

### 5.29 Kandidaten met lage prioriteit

| id | Bewijs | Voorstel | Reden voor LAAG |
|---|---|---|---|
| `avatar` | `Avatar` in `gemeenschap/componenten.tsx`, 5 gebruikers (alleen de Hub) | `naam`, `afbeelding`, `grootte`, `status`; initialen als terugval | weinig gebruik; verhuizen naar `packages/ui` is genoeg |
| `bestandstegel` | 18 bestanden noemen `bijlage` (ruis); `BriefDocument` heeft `bijlagen` | `naam`, `type`, `grootte`, `acties`, `voortgang` | nodig zodra `bestandskiezer` er is |
| `codetekst` | 13 bestanden `<code>` | inline en blok met kopieerknop (`Knop kopieerWaarde`) | weinig gebruik |
| `toets` | 3 bestanden `<kbd>` (`BestandMenu`, `Commandopalet`, `InkoopPagina`) | `toetsen` (array), spraaktekst | weinig gebruik; nodig voor het commandopalet |
| `scheidingslijn` | 2 bestanden `<hr>`; scheidingen meestal via `border-t` | `richting`, `label` | Tailwind-randen volstaan |
| `broodkruimels` | 1 bestand (`CryptoBoekingPagina.tsx`); `Paginakop` heeft `terug` | `items`, inkorten op telefoon | de app gebruikt een terugknop in plaats van een pad |
| `tijdlijn` | 4 bestanden noemen `tijdlijn`; `Revisiehistorie` bestaat | `gebeurtenissen` (`tijd`, `titel`, `toon`) | weinig gebruik |
| `beoordeling` | 6 bestanden, alleen Experthulp; `Beoordelen.tsx` gebruikt `role="radiogroup"` met verborgen radio's en `Star` | `waarde`, `max`, `alleenLezen`, `label` | één functie |
| `raster` | 305 bestanden `grid-cols-` | alleen een paginacontainer (`Pagina`, maximale breedte, gutter van 16 px) | Tailwind-hulpklassen zijn hier de standaard; een raster-component voegt weinig toe |

## 6. Bekeken, geen kandidaat

| Element | Reden |
|---|---|
| Tabbladen, schakelaar | Al kandidaat in `tools/componenten/immersief/nieuw.mjs` (29 en 30 bestanden); alleen geteld |
| Paginering, stappen, voortgang, dialoog, lade, keuzelijst, combobox, melding, lege toestand, skelet | Bestaan in `packages/ui` |
| Losse tabellen | `Tabel` (met `variant="kaarten"` voor de telefoon) bestaat. Toch hebben 72 bestanden een losse `<table>`. Dat is een **adoptiebevinding**, geen nieuw component (ernst MEDIUM, status REPORTED) |
| Losse native `<select>` | 11 bestanden, waarvan 10 in `apps/mobiel/src`; `Keuzelijst` bestaat. Adoptiebevinding |
| Losse lege toestand en bevestigingsvenster in de Hub | `LeegStaat` (14 gebruikers) en `BevestigDialoog` (19 gebruikers) in `gemeenschap/componenten.tsx` doen hetzelfde als `LegeToestand` en `useBevestigDialoog`. Adoptiebevinding (MEDIUM, REPORTED) |
| Eigen basiscomponenten van de mobiele app | `apps/mobiel/src/ui.tsx` heeft een eigen `Kaart`, `Statuslabel`, `Melding` en `Leeg`; maar 7 bestanden in `apps/mobiel/src` importeren `@boekhouder/ui`. Adoptiebevinding (MEDIUM, REPORTED). Mogelijk is het bewust (eigen `styles.css`); dat is niet onderzocht |
| Losse skeletten | 4 bestanden `animate-pulse`; `Skelet` bestaat. Adoptie |
| Losse `<progress>`/`role="progressbar"` | 8 bestanden; `Voortgangsbalk` bestaat. Adoptie |
| Kopieerknop | 35 bestanden gebruiken `navigator.clipboard`; `Knop kopieerWaarde` bestaat. Adoptie |
| Schuifregelaar | `type="range"`: 0 bestanden. Geen behoefte aangetoond |
| Citaat | `<blockquote>`: 0 bestanden |
| Kalender (maandraster) | Er is geen `role="grid"`-kalender gevonden. De 26 treffers op `[Kk]alender` zijn iconen en teksten. Komt pas in beeld met de datumkiezerpopover (§5.11) |
| Afbeelding | 14 bestanden `<img>`, vooral logo's en scans; geen gedeeld gedrag aangetoond |
| Voettekst | 5 bestanden `<footer>`: de statusbalk en documentvoeten (`FactuurDocument`); gedekt door `statusbalk` en `RapportContainer` |
| Kop van een modale stroom | `Dialoog` heeft `titel`, `ondertitel`, `icoon` en `label` |
| Filterbalk | `TabelWerkbalk` en `Sorteerbaar` dekken dit; losse filterbalken zijn niet apart geteld (**ONBEKEND**) |
| Formuliervoet, sectiekop van een formulier | `FormulierVoet` bestaat; de sectiekop valt onder `veldgroep` en `kop` |

## 7. Open punten voor de operator

1. **Volgorde.** Aanbeveling: eerst de schil (`zijmenu`, `bovenbalk`, `statusbalk`, `commandopalet`), omdat elk
   scherm die laat zien en er nu twee of drie versies van bestaan. Daarna `selectievakje`, `kop`, `gegevenslijst`,
   `veldgroep`, `uitklapper` en `kerncijfer`. Standaard: deze volgorde.
2. **Datumveld.** Aanbeveling: een besluit of de 146 native datumvelden naar `Datumveld` gaan (dezelfde notatie
   dd-mm-jjjj in elke browser). Standaard: geen wijziging tot er een besluit is.
3. **Mobiele app.** Aanbeveling: onderzoeken waarom `apps/mobiel` eigen basiscomponenten heeft, voordat de schil
   wordt gedeeld. Standaard: de mobiele app blijft voorlopig buiten de eerste ronde.
4. **Stitch.** Elke kandidaat heeft vóór de bouw een Stitch-ontwerp nodig (§4.12). Dat is in deze ronde niet gedaan.


---

## 8. Ronde 2 (25-11-2026)

**Status: `ONTWERP`.** Inventaris, geen implementatie. In deze ronde is geen component gebouwd of gewijzigd; er is geen
Stitch-ontwerp gemaakt (§4.12). Machineleesbaar: de objecten met `"ronde": 2` in
[`tools/componenten/standaardisatie-kandidaten.json`](../tools/componenten/standaardisatie-kandidaten.json).

### 8.1 Werkwijze

- **Twee onderzoeksworkflows.** Het *webdeel* las de componentenlijsten van negen families ontwerpsystemen
  (Material en Apple, Fluent en Windows, Carbon en Atlassian, Ant, Mantine en Prime, Radix, shadcn en React Aria,
  overheid (NL Design System, GOV.UK), zakelijk en ERP (Polaris, SAP UI5, Salesforce, Power Apps, Stripe),
  boekhouden en financieel (Sage Carbon, Intuit, Wise, Xero) en CSS-frameworks (Bootstrap, daisyUI, Bulma,
  Foundation, Flowbite)) en ontdubbelde ze tot 217 elementen, waarvan 141 niet gedekt door de catalogus. Het
  *codedeel* liet negen zoekagents elk één gebied doorzoeken (schil, pagina's A-F, G-O, P-Z, submappen van
  `paginas`, Hub, mobiele app, `packages/ui`, Blade) en telde de vondsten daarna onafhankelijk na: 37 kandidaten,
  16 afgevallen of samengevoegd.
- **Samenvoegen (deze stap).** Zelfde element is één kandidaat (§8.4). Voor elk web-element met prioriteit HOOG of
  MIDDEL is met een eigen zoekopdracht nagegaan of het in de eigen code al los of eenmalig bestaat. Wat nergens in het
  product voorkomt, heet hieronder *nieuw patroon uit de markt*.
- **Eigen telling.** Elk aantal bij een patroon in het JSON-bestand is in deze sessie geteld met de functie `tel()`
  van `tools/componenten/controleer-gebruik.mjs` (zonder commentaar, zonder tests, zonder `packages/ui`) over
  `apps/web/src`, `apps/mobiel/src`, `packages/chat-client/src`, `packages/vergrendelen/src`, `packages/weergave/src`. Blade-aantallen zijn apart geteld over de `.blade.php`-bestanden.
  Andere getallen in de tekst komen uit het code- of webdeel en staan zo genoemd. Een regex telt bouwsels, geen
  bedoeling; een telling van 0 bewijst niet dat iets ontbreekt (G2).
- **Sceptische controle.** Elke kandidaat is vergeleken met de 69 catalogussecties en hun acht immersieve varianten
  (titels in [`IMMERSIEF-HANDLEIDING.md`](IMMERSIEF-HANDLEIDING.md)) en met de exports van `packages/ui`. Wat
  daar al in zit, valt af met de reden (§8.6).
- **Richtlijn voor de bouwlijst.** Alles met prioriteit HOOG; MIDDEL als het in de eigen code los is gebouwd in
  minstens vijf bestanden, in `packages/ui` bestaat zonder catalogussectie, of in minstens vier bronfamilies voorkomt;
  de open kandidaten van ronde 1 behalve `raster` en `blade-bouwstenen`. Een Blade-kandidaat met een
  React-tegenhanger krijgt geen eigen sectie en heet *Blade-vorm van ...*.
- **Niet gedaan.** Niets in een browser bekeken; gedrag komt uit het lezen van de code (zelf gelezen waar dat bij de
  kandidaat staat, anders uit het codedeel). Twee bronfamilies van het webdeel (Radix/shadcn/React Aria en
  boekhouden/financieel) kregen geen broncontrole.

### 8.2 Geraadpleegde webbronnen

Door het webdeel in deze sessie opgehaald (93 pagina's):

- <https://developer.android.com/develop/ui/compose/components>
- <https://developer.android.com/reference/kotlin/androidx/compose/material3/package-summary>
- <https://developer.android.com/design/ui/mobile/guides/components/material-overview>
- <https://developer.android.com/develop/ui/compose/designsystems/material3>
- <https://developer.apple.com/tutorials/data/design/human-interface-guidelines/components.json>
- <https://developer.apple.com/tutorials/data/design/human-interface-guidelines/content.json>
- <https://developer.apple.com/tutorials/data/design/human-interface-guidelines/layout-and-organization.json>
- <https://developer.apple.com/tutorials/data/design/human-interface-guidelines/menus-and-actions.json>
- <https://developer.apple.com/tutorials/data/design/human-interface-guidelines/navigation-and-search.json>
- <https://developer.apple.com/tutorials/data/design/human-interface-guidelines/presentation.json>
- <https://developer.apple.com/tutorials/data/design/human-interface-guidelines/selection-and-input.json>
- <https://developer.apple.com/tutorials/data/design/human-interface-guidelines/status.json>
- <https://developer.apple.com/tutorials/data/design/human-interface-guidelines/system-experiences.json>
- <https://developer.apple.com/tutorials/data/design/human-interface-guidelines/patterns.json>
- <https://developer.apple.com/tutorials/data/design/human-interface-guidelines/foundations.json>
- <https://github.com/material-components/material-web/blob/main/docs/components>
- <https://raw.githubusercontent.com/material-components/material-web/main/README.md>
- <https://learn.microsoft.com/en-us/windows/apps/design/controls/>
- <https://fluent2.microsoft.design/components/web/react>
- <https://storybooks.fluentui.dev/react/llms.txt>
- <https://storybooks.fluentui.dev/charts/llms.txt>
- <https://fluent2.microsoft.design/components/web/react/core/tag/usage>
- <https://fluent2.microsoft.design/onboarding>
- <https://learn.microsoft.com/en-us/windows/apps/design/basics/>
- <https://learn.microsoft.com/en-us/windows/apps/design/basics/app-silhouette>
- <https://learn.microsoft.com/en-us/windows/apps/design/basics/commanding-basics>
- <https://learn.microsoft.com/en-us/windows/apps/design/basics/navigation-basics>
- <https://learn.microsoft.com/en-us/windows/apps/design/basics/content-basics>
- <https://learn.microsoft.com/en-us/windows/apps/design/style/typography>
- <https://learn.microsoft.com/en-us/windows/apps/design/layout/>
- <https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/forms>
- <https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/buttons>
- <https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/text-controls>
- <https://atlassian.design/components>
- <https://carbondesignsystem.com/components/overview/components/>
- <https://carbondesignsystem.com/patterns/overview/>
- <https://carbondesignsystem.com/data-visualization/getting-started/>
- <https://atlassian.design/foundations>
- <https://carbondesignsystem.com/elements/typography/overview/>
- <https://carbondesignsystem.com/patterns/empty-states-pattern/>
- <https://atlassian.design/components/heading/examples>
- <https://ant.design/components/overview>
- <https://ant.design/docs/spec/introduce>
- <https://mantine.dev/llms.txt>
- <https://mantine.dev/llms/core-typography.md>
- <https://primereact.dev/llms.txt>
- <https://ui.shadcn.com/docs/components>
- <https://ui.shadcn.com/llms.txt>
- <https://ui.shadcn.com/docs/components/typography>
- <https://www.radix-ui.com/primitives/docs/overview/introduction>
- <https://www.radix-ui.com/primitives/docs/components>
- <https://www.radix-ui.com/primitives/docs/components/accordion>
- <https://headlessui.com/>
- <https://headlessui.com/react/menu>
- <https://headlessui.com/react/dialog>
- <https://react-aria.adobe.com/>
- <https://react-aria.adobe.com/llms.txt>
- <https://www.w3.org/WAI/ARIA/apg/patterns/>
- <https://nldesignsystem.nl/componenten/>
- <https://design-system.service.gov.uk/components/>
- <https://design-system.service.gov.uk/patterns/>
- <https://design-system.service.gov.uk/styles/>
- <https://design-system.service.gov.uk/get-started/>
- <https://github.com/nl-design-system/utrecht/tree/main/components>
- <https://shopify.dev/docs/api/polaris>
- <https://shopify.dev/docs/api/app-home/polaris-web-components>
- <https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/reference-properties>
- <https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/controls/modern-controls/modern-controls-reference>
- <https://app.unpkg.com/@salesforce-ux/design-system@2.25.6/files/RELEASENOTES.md>
- <https://ui5.github.io/webcomponents/components/>
- <https://unpkg.com/@ui5/webcomponents@2.29.0/dist/custom-elements.json>
- <https://docs.stripe.com/stripe-apps/components>
- <https://docs.stripe.com/stripe-apps/patterns>
- <https://docs.stripe.com/stripe-apps/patterns/communicating-state>
- <https://github.com/Sage/carbon/tree/master/src/components>
- <https://carbon.sage.com/index.json>
- <https://developer.mozilla.org/en-US/docs/Web/HTML/Element>
- <https://github.com/Sage/carbon>
- <https://design.intuit.com/>
- <https://wise.design/>
- <https://getbootstrap.com/docs/5.3/components/alerts/>
- <https://getbootstrap.com/docs/5.3/content/reboot/>
- <https://getbootstrap.com/docs/5.3/content/typography/>
- <https://getbootstrap.com/docs/5.3/content/images/>
- <https://getbootstrap.com/docs/5.3/forms/overview/>
- <https://getbootstrap.com/docs/5.3/forms/form-control/>
- <https://getbootstrap.com/docs/5.3/forms/checks-radios/>
- <https://getbootstrap.com/docs/5.3/components/list-group/>
- <https://daisyui.com/components/>
- <https://bulma.io/documentation/>
- <https://get.foundation/sites/docs/>
- <https://raw.githubusercontent.com/themesberg/flowbite/main/README.md>
- <https://tailwindcss.com/blog/tailwind-ui-ecommerce>

Niet of maar deels te lezen:

- material-android: m3.material.io (alleen titel, JavaScript-vereist; llms.txt 404); Apple HIG-HTML-pagina's (alleen titel); losse componentpagina's niet geopend; laatste 41.697 tekens van de Compose-package-summary niet gelezen
- fluent-windows: fluent2.microsoft.design/design-principles (navigatie niet meegeleverd); losse WinUI- en Fluent-componentpagina's niet apart gelezen; Fluent-content-engineering niet opgehaald
- carbon-atlassian: carbondesignsystem.com/elements/overview (404); atlassian.design/patterns (lege inhoud); Carbon-overzicht zonder omschrijvingen
- ant-mantine-prime: losse componentpagina's en Ant-spec-subpagina's niet inhoudelijk gelezen
- radix-shadcn-aria: www.radix-ui.com/llms.txt (404), react-aria.adobe.com/components (404), GitHub/npm (403); Radix Themes en Spectrum niet opgehaald. LET OP: deze familie kreeg geen broncontrole (controle-lijsten leeg)
- overheid: rijkshuisstijl-community.vercel.app (Storybook, geen inhoud); nldesignsystem.nl/llms.txt (404); Utrecht-mappenlijst afgekapt na 'process-steps'
- zakelijk-erp: SLDS-site (JavaScript/404), SAP Fiori-richtlijnen (403), Salesforce LWC (403), Polaris React-componenten niet gezien, UI5 custom-elements.json slechts 100.000 van 1.450.089 tekens, Power Apps control-reference (404)
- boekhouden-financieel: Xero XUI (DNS niet resolvbaar), QuickBooks/Intuit (alleen sunset), Wise (404), carbon.sage.com index.json slechts 100.000 van 397.202 tekens, Moneybird/Exact niet geprobeerd; journaalraster, afletteren, periodekiezer, goedkeuringsstroom, audit trail en pdf-viewer als patroon nergens op een opgehaalde pagina gevonden. LET OP: deze familie kreeg geen broncontrole (controle-lijsten leeg)
- css-frameworks: flowbite.com (403), Tailwind Plus (login vereist); Bootstrap layout/helpers/utilities en de meeste losse componenten alleen via de zijbalk; Bulma en Foundation alleen de index

### 8.3 Alle kandidaten van ronde 2

Bron: *web*, *code* of *beide*; *ronde 1* = open kandidaat uit §4 die nu een sectie krijgt. Aantal = eigen telling met
het patroon uit het JSON-bestand (alleen waar een patroon staat). 37 kandidaten krijgen nu een
catalogussectie, 87 niet.

| id | Naam | Prioriteit | Soort | Bewijs | Bron | Sectie nu |
|---|---|---|---|---|---|---|
| `datumveld` | Datumveld | HOOG | ronde 1 | Datumveld bestaat in packages/ui maar heeft 0 gebruikers buiten packages/ui; 146 bestanden met een native datumveld (ronde 1) | ronde 1 | ja |
| `wachtwoordveld` | Wachtwoordveld | HOOG | in packages/ui zonder sectie | 26 bestanden met een los type=password tegen 6 gebruikers van Wachtwoordveld; web: 7 bronfamilies (eigen telling: 26) | beide | ja |
| `codeveld` | Codeveld (tweede factor, verse code) | HOOG | in packages/ui zonder sectie | 19 bestanden bouwen een code-invoer los met one-time-code tegen 7 gebruikers van Codeveld; Blade: 31 formulieren met twee_factor_code (eigen telling: 19) | beide | ja |
| `meer-uitleg` | Korte uitleg met 'meer…' | HOOG | los herhaald | 63 bestanden; MeerTekst (6 gebruikers) en KorteUitleg (Prikbord.tsx) bestaan lokaal; web 'meer-tekst' (2 bronfamilies); CLAUDE.md §4.14 (eigen telling: 63) | beide | ja |
| `statusregel` | Statusregel (inline uitkomst van een handeling) | HOOG | los herhaald | 86 bestanden met een p of span met role=status/alert in een statuskleur; ook packages/ui bouwt hem intern (7 bestanden) (eigen telling: 86) | code | ja |
| `actiedialoog` | Actiedialoog (bevestigen of bewaren met bezig en fout) | HOOG | bestaat eenmalig | BevestigDialoog (dossier en Hub) in 19 bestanden, BewaarDialoog in PrijslijstenPagina en VerplichtingenPagina; het codedeel telde 53 bestanden met een losse dialoogvoet; useBevestigDialoog kent geen bezig en fout (eigen telling: 21) | code | ja |
| `binnenvak` | Binnenvak (omlijnd blok binnen een kaart of formulier) | HOOG | los herhaald | 218 bestanden en 440 plekken met dezelfde klassencombinatie; let op: bg-surface-container-lowest p-4 rounded-lg (59 plekken) is letterlijk Kaart padding=compact (eigen telling: 218) | code | ja |
| `periodekiezer` | Periodekiezer (boekjaar, maand, tijdvak) | HOOG | los herhaald | 29 bestanden (bovengrens) met een keuzelijst voor jaar, maand of tijdvak; lokale JaarKiezer, JaarKeuze en Jaarkeuze; web 'tijdvakkiezer' (1 bronfamilie, HOOG) (eigen telling: 29) | beide | ja |
| `datumbereik` | Datumbereik (van en tot, met voorinstellingen) | HOOG | los herhaald | 39 bestanden (heuristiek) met twee datumvelden van en tot; web 'periodekiezer (datumbereik)' in 5 bronfamilies; voorinstellingen als 'dit kwartaal' in 5 bestanden (eigen telling: 39) | beide | ja |
| `datumweergave` | Datum- en tijdweergave | HOOG | los herhaald | 148 bestanden roepen formatDatum aan (479 keer); &lt;time> staat in 3 bestanden; web 'datum' (3 bronfamilies, HOOG); Blade: 41 bestanden met ->format('d-m-Y') (eigen telling: 148) | beide | ja |
| `boomweergave` | Boomweergave | HOOG | nieuw patroon uit de markt | Nieuw patroon uit de markt: 0 bestanden met role=tree of aria-level; web: 5 bronfamilies (rekeningschema, kostenplaatsen, mappen) (eigen telling: 0) | web | ja |
| `boomtabel` | Boomtabel (rubrieken met subtotalen) | HOOG | nieuw patroon uit de markt | Nieuw patroon uit de markt: 0 bestanden met role=treegrid; web: 4 bronfamilies (balans, winst-en-verliesrekening, grootboekschema) (eigen telling: 0) | web | ja |
| `adresveld` | Adresveld (postcode, huisnummer, straat, plaats) | HOOG | los herhaald | 11 bestanden met losse invoer voor postcode, huisnummer of straat; Adresblok (weergave) bestaat in BriefDocument; web: 4 bronfamilies (eigen telling: 11) | web | ja |
| `maskerveld` | Nummerveld met vaste notatie (btw-id, KvK, BSN) | HOOG | los herhaald | 15 bestanden met losse invoer voor btw-id, KvK of BSN; web: 3 bronfamilies (eigen telling: 15) | web | ja |
| `ibanveld` | IBAN-veld en IBAN-weergave | HOOG | bestaat eenmalig | IbanVeld bestaat in apps/web (1 gebruiker, BankrekeningenPagina); 10 bestanden met een los IBAN-veld; controleerIban en formatIban in packages/ui/src/iban.ts; web: 2 bronfamilies (eigen telling: 10) | web | ja |
| `invoerraster` | Invoerraster (bewerkbare regels) | HOOG | los herhaald | 18 bestanden met invoervelden in tabelcellen (factuur-, budget-, betaalrunregels); web: 3 bronfamilies (eigen telling: 18) | web | ja |
| `documentviewer` | Documentviewer (pdf en beeld) | HOOG | los herhaald | 2 bestanden met een iframe-voorbeeld (loonstrook, medewerkerportaal); InkoopScanPagina toont het scanbeeld los met een pdf-tak; web: 3 bronfamilies; UI-UX §5.4 documentpatroon (eigen telling: 2) | web | ja |
| `lijst-detail` | Lijst-detailweergave | HOOG | los herhaald | InkoopScanPagina (lg:grid-cols-2) en BankMutatiesPagina met BankMutatieDetails volgen het patroon; niet met een betrouwbaar patroon geteld; web: 3 bronfamilies | web | ja |
| `ai-label` | AI-herkomstlabel | HOOG | nieuw patroon uit de markt | Nieuw patroon uit de markt: alleen AiTaakKnop.tsx noemt 'Voorstel van AI' buiten packages/ui; web: 1 bronfamilie; I6 en de MCP-uitzondering op I5 vragen dat een concept toont dat een waarde van AI komt | web | ja |
| `controleoverzicht` | Controleoverzicht vóór verzenden | HOOG | los herhaald | BtwIndienen.tsx heeft een eigen stap 'Controleren en indienen' (I7); niet geteld; web: 1 bronfamilie; I7 en I9 | web | ja |
| `onbekend-waarde` | Weergave van een onbekende of ontbrekende waarde | HOOG | los herhaald | 58 bestanden tonen 'Onbekend' of een streepje als terugval; web: 1 bronfamilie; CLAUDE.md §6.1 punt 4 en G3 (eigen telling: 58) | web | ja |
| `sla-over-link` | Sla-over-link (naar de inhoud) | HOOG | los herhaald | 3 bestanden bouwen hem los (App.tsx, Frame.tsx, ChatShell.tsx); web: 1 bronfamilie; WCAG 2.4.1 (eigen telling: 3) | web | ja |
| `tekstvak` | Tekstvak | MIDDEL | ronde 1 | Tekstvak heeft 4 gebruikers; 54 bestanden met een losse textarea (blokkerende regel in controleer-gebruik.mjs) | ronde 1 | ja |
| `kopieerknop` | Kopieerknop | MIDDEL | in packages/ui zonder sectie | kopieerWaarde= wordt buiten packages/ui in 0 bestanden gebruikt; 35 bestanden roepen het klembord zelf aan (eigen telling: 35) | beide | ja |
| `ai-voorstel` | AI-voorstel ter beoordeling | MIDDEL | in packages/ui zonder sectie | AiVoorstel bestaat zonder catalogussectie en zonder koppeling; 3 bestanden gebruiken het (AiTaakKnop, HuishoudCategorieAi, useAiTaak) | beide | ja |
| `pictogramknop` | Pictogramknop (knop zonder zichtbare tekst) | MIDDEL | los herhaald | 20 bestanden met een kale button met alleen een pictogram (web en mobiel); web 'icoonknop' in 4 bronfamilies (eigen telling: 20) | beide | ja |
| `sectiekop-met-acties` | Sectiekop met acties of status rechts | MIDDEL | los herhaald | 41 bestanden met een h2-h4 links en rechts een status of knop in een justify-between-rij; lokale Kop in Acc60Gedeeld.tsx (eigen telling: 41) | code | ja |
| `tijdveld` | Tijdveld | MIDDEL | los herhaald | 5 bestanden met een native type=time (Boekhoudbot, geplande AI-taken, meldingsinstellingen, mobiel); web: 5 bronfamilies (eigen telling: 5) | web | ja |
| `tagveld` | Tagveld (meerdere waarden typen als chips) | MIDDEL | bestaat eenmalig | OntvangerChips (dossier) bestaat eenmalig en wordt in 2 bestanden gebruikt; web: 4 bronfamilies | web | ja |
| `schermvullende-kaartpagina` | Schermvullende kaartpagina (aanmelden, vergrendeld, fout) | MIDDEL | los herhaald | 8 bestanden met een main over het hele scherm en een gecentreerde kaart; web 'aanmeldformulier' (3) en 'foutpagina' (2) samengevoegd; Blade: blade-eenkaartpagina-hub (eigen telling: 8) | beide | ja |
| `qr-code` | QR-code met alternatieve tekst | MIDDEL | bestaat eenmalig | 9 bestanden; QrCode (medewerkerportaal) en img-varianten in ToegangWizard, BeveiligingPagina en TelefoonKoppelenPagina; web: 1 bronfamilie (MIDDEL) (eigen telling: 9) | beide | ja |
| `pictogram` | Pictogram (maat en toegankelijkheid) | MIDDEL | los herhaald | 464 bestanden importeren lucide-react direct met een eigen size; Blade: drie pictogramsystemen (blade-pictogram, 45 bestanden); web: 8 bronfamilies (eigen telling: 464) | beide | ja |
| `bestandstegel` | Bestandstegel (met miniatuur) | LAAG | ronde 1 | Ronde 1: bijlagen per scherm; web: 'Bestand / bijlage' (3 bronfamilies) en 'Miniatuur' (2) samengevoegd; 8 bestanden met een img met object-cover/contain | beide | ja |
| `codetekst` | Codetekst en codeblok | LAAG | ronde 1 | 13 bestanden met een losse &lt;code> (ronde 1 en eigen telling); web: 6 bronfamilies | beide | ja |
| `toets` | Toetsaanduiding | LAAG | ronde 1 | 3 bestanden met &lt;kbd> (BestandMenu, Commandopalet, InkoopPagina); web: 4 bronfamilies | beide | ja |
| `scheidingslijn` | Scheidingslijn | LAAG | ronde 1 | 2 bestanden met &lt;hr>; scheidingen meestal via border-t (ronde 1); web: 8 bronfamilies | beide | ja |
| `beoordeling` | Beoordeling (sterren) | LAAG | ronde 1 | Beoordelen.tsx (Experthulp) met role=radiogroup en verborgen radio's; web: 3 bronfamilies | beide | ja |
| `actiefout-melding` | Foutmelding bij een mislukte handeling (AppFout) | HOOG | los herhaald | Codedeel: 190 bestanden met Melding toon=kritiek en fout.melding; de foutcode wordt nergens meegegeven | code | nee |
| `blade-codeveld-verse-code` | Codeveld voor de verse tweede-factorcode (Blade) | HOOG | los herhaald | Blade-bestanden met name=twee_factor_code (eigen telling: 31) | code | nee |
| `bulkactiebalk` | Bulkactiebalk | HOOG | los herhaald | Eigen grep: 5 bestanden met een selectie.size > 0 en 6 met een tekst 'N geselecteerd'; 2 bronfamilies | web | nee |
| `resultaatscherm` | Resultaat- en bevestigingsscherm | HOOG | nieuw patroon uit de markt | Eigen grep: 1 bestand met een groot vinkpictogram (mobiel Scannen.tsx); 2 bronfamilies | web | nee |
| `foutenoverzicht` | Foutenoverzicht | HOOG | nieuw patroon uit de markt | Eigen grep: 0 bestanden; 1 bronfamilie | web | nee |
| `onderbalk-navigatie` | Onderste navigatiebalk (mobiel) | HOOG | los herhaald | Webdeel: eigen navigatie in apps/mobiel/src/App.tsx; 1 bronfamilie | web | nee |
| `verschilweergave` | Verschilweergave (oud tegen nieuw) | HOOG | los herhaald | Eigen grep: 7 bestanden met line-through; 1 bronfamilie | web | nee |
| `laadfout-appfout` | Laadfout met herstel en uitleg bij geen toegang | MIDDEL | bestaat eenmalig | LaadFout in 182 bestanden (eigen telling); vier lokale varianten (codedeel) | code | nee |
| `uitlegregel` | Uitlegregel met infopictogram | MIDDEL | los herhaald | 39 bestanden met een Info-pictogram van 12-16 px (eigen telling, bovengrens) | code | nee |
| `afdrukknop` | Afdrukknop | MIDDEL | los herhaald | Codedeel: 17 bestanden met window.print(); twee daarvan zijn de sneltoets Ctrl+P | code | nee |
| `klad-status` | Klad- en herstelstatus bij een formulier | MIDDEL | bestaat eenmalig | Codedeel: Kladstatus en Herstelregel in 7 formulierbestanden; daarnaast AutosaveStatus.tsx | code | nee |
| `meerregelige-tekst` | Meerregelige gebruikerstekst | MIDDEL | los herhaald | Codedeel: 47 bestanden met whitespace-pre-line of -wrap | code | nee |
| `navigatierij` | Navigatierij (pictogram, titel, omschrijving, pijl) | MIDDEL | los herhaald | Codedeel: 6 mobiele bestanden | code | nee |
| `filterpaneel` | Filterpaneel achter een menuknop | MIDDEL | los herhaald | Codedeel: 12 bestanden; web 'menuknop' (hamburger, §4.14) samengevoegd | beide | nee |
| `blade-bevestiging-gevoelige-handeling` | Bevestigingsblok voor gevoelige handelingen (Blade) | MIDDEL | los herhaald | Blade-bestanden met een bevestigingsvakje (eigen telling: 12) | code | nee |
| `blade-statuslabel` | Statuslabel of pil (Blade) | MIDDEL | los herhaald | Blade-bestanden met zeven klassenfamilies; kleur vaak de enige drager (eigen telling: 23) | code | nee |
| `blade-pictogram` | Pictogram (Blade) | MIDDEL | los herhaald | Drie pictogramsystemen plus losse svg (eigen telling: 45) | code | nee |
| `blade-datumweergave` | Datum- en tijdweergave (Blade) | MIDDEL | los herhaald | Blade-bestanden met ->format('d-m-Y') (eigen telling: 41) | code | nee |
| `formulierindeling` | Formulierindeling | MIDDEL | element uit de markt | Webdeel: losse rasters per scherm; 6 bronfamilies | web | nee |
| `kalender` | Kalender (altijd zichtbaar maandraster) | MIDDEL | nieuw patroon uit de markt | Eigen grep: 0 bestanden met role=grid; Acc60Termijnkalender is een lijst met van-tot, geen maandraster; 6 bronfamilies | web | nee |
| `popover` | Popover (algemeen) | MIDDEL | element uit de markt | Webdeel; 6 bronfamilies | web | nee |
| `opgemaakte-tekst` | Opgemaakte tekst (HTML-inhoud) | MIDDEL | nieuw patroon uit de markt | Eigen grep: 0 .tsx-bestanden met dangerouslySetInnerHTML of markdown; hoe handleiding.json wordt getoond is niet nagegaan; 5 bronfamilies | web | nee |
| `opmaakeditor` | Opmaakeditor | MIDDEL | nieuw patroon uit de markt | Eigen grep: 1 bestand (mobiel) met een treffer op contentEditable/getSelection, niet gelezen; 5 bronfamilies | web | nee |
| `paginasjabloon` | Paginasjabloon (lijst, detail, formulier, overzicht) | MIDDEL | element uit de markt | Webdeel; 5 bronfamilies | web | nee |
| `werkbalk` | Werkbalk | MIDDEL | element uit de markt | Eigen grep: 3 mobiele bestanden met role=toolbar; formulierWerkbalk.tsx bestaat los; 5 bronfamilies | web | nee |
| `datumdelen` | Datum in losse delen | MIDDEL | element uit de markt | Webdeel; 4 bronfamilies | web | nee |
| `focusring` | Focusring | MIDDEL | element uit de markt | Webdeel; codedeel: focusring wisselt bij pictogramknoppen; 4 bronfamilies | web | nee |
| `persoonskaart` | Persoonskaart | MIDDEL | element uit de markt | Webdeel; 4 bronfamilies | web | nee |
| `sorteerlijst` | Sorteerlijst (herordenen) | MIDDEL | element uit de markt | Webdeel; 4 bronfamilies | web | nee |
| `sparkline` | Sparkline | MIDDEL | element uit de markt | Webdeel; 4 bronfamilies | web | nee |
| `contextmenu` | Contextmenu (rechtsklik) | MIDDEL | nieuw patroon uit de markt | Eigen grep: 0 bestanden met onContextMenu; 3 bronfamilies | web | nee |
| `gesplitste-knop` | Gesplitste knop | MIDDEL | element uit de markt | Webdeel; 3 bronfamilies | web | nee |
| `inhoudsopgave` | Inhoudsopgave / ankernavigatie | MIDDEL | nieuw patroon uit de markt | Eigen grep: 0 bestanden; 3 bronfamilies | web | nee |
| `markering` | Markering (zoekterm, bronfragment) | MIDDEL | element uit de markt | Eigen grep: 3 bestanden met &lt;mark>; 3 bronfamilies | web | nee |
| `meerkeuzelijst` | Meervoudige keuzelijst | MIDDEL | element uit de markt | MeervoudigeKeuzelijst bestaat in packages/ui (koppeling onder keuzelijst); 3 bronfamilies | web | nee |
| `menubalk` | Menubalk (desktop) | MIDDEL | bestaat eenmalig | BestandMenu.tsx bestaat eenmalig; 0 bestanden met role=menubar; 3 bronfamilies | web | nee |
| `overloopmenu` | Overloopmenu | MIDDEL | element uit de markt | Eigen grep: 1 bestand met een MoreHorizontal/MoreVertical-pictogram; 3 bronfamilies | web | nee |
| `rondleiding` | Rondleiding / uitleg-tip | MIDDEL | element uit de markt | Webdeel; 3 bronfamilies | web | nee |
| `alleen-lezen-veld` | Alleen-lezenweergave van een veld | MIDDEL | element uit de markt | Eigen grep: 23 bestanden met readOnly; 2 bronfamilies | web | nee |
| `bulletdiagram` | Bulletdiagram | MIDDEL | element uit de markt | Webdeel; 2 bronfamilies | web | nee |
| `gebruikersmenu` | Gebruikersmenu (afmelden) | MIDDEL | element uit de markt | Eigen grep: 1 bestand met de tekst Afmelden; 2 bronfamilies | web | nee |
| `staafdiagram-gestapeld` | Gestapeld en gegroepeerd staafdiagram | MIDDEL | element uit de markt | Eigen grep: 0 treffers op 'gestapeld' of 'stacked' in .tsx; 2 bronfamilies | web | nee |
| `grote-lijst` | Grote lijsten (virtualisatie) | MIDDEL | element uit de markt | Webdeel; 2 bronfamilies | web | nee |
| `inline-laden` | Inline laden en knop met bezigstand | MIDDEL | element uit de markt | Knop heeft de prop bezig (Knop.tsx); 2 bronfamilies | web | nee |
| `instellingenrij` | Instellingenrij | MIDDEL | element uit de markt | Eigen grep (heuristiek): 2 bestanden; 2 bronfamilies | web | nee |
| `knoplink` | Knoplink | MIDDEL | element uit de markt | Eigen grep: 1 bestand; 2 bronfamilies | web | nee |
| `orientatiepunten` | Paginaoriëntatiepunten (landmarks) | MIDDEL | element uit de markt | Webdeel (onbevestigd); 69 bestanden gebruiken main, nav, aside, header of footer; 2 bronfamilies | web | nee |
| `reactie` | Reactie / notitie met auteur | MIDDEL | element uit de markt | Eigen grep: 2 bestanden; 2 bronfamilies | web | nee |
| `telefoonveld` | Telefoonnummerveld | MIDDEL | element uit de markt | Eigen grep: 4 bestanden met type=tel; 2 bronfamilies | web | nee |
| `ter-plaatse-bewerken` | Ter plaatse bewerken | MIDDEL | element uit de markt | Eigen grep: 1 bestand; 2 bronfamilies | web | nee |
| `terug-link` | Terug-link | MIDDEL | element uit de markt | Eigen grep: 45 bestanden met ArrowLeft of ChevronLeft (ruis); 2 bronfamilies | web | nee |
| `verdeelbalk` | Verdeelbalk (verstelbare panelen) | MIDDEL | nieuw patroon uit de markt | Eigen grep: 0 bestanden; 2 bronfamilies | web | nee |
| `zwevende-actieknop` | Zwevende actieknop | MIDDEL | element uit de markt | Webdeel; 2 bronfamilies | web | nee |
| `boomkeuze` | Boomkeuzelijst | MIDDEL | nieuw patroon uit de markt | Eigen grep: 0 bestanden; 1 bronfamilie | web | nee |
| `camera-opname` | Camera en afbeelding toevoegen | MIDDEL | element uit de markt | Eigen grep: 1 bestand (getUserMedia, Experthulp); 1 bronfamilie | web | nee |
| `codescanner` | Codescanner (QR) | MIDDEL | element uit de markt | Eigen grep: 2 mobiele bestanden; 1 bronfamilie | web | nee |
| `exportknop` | Exporteren en importeren | MIDDEL | element uit de markt | Eigen grep: 30 bestanden met 'Exporteren' of een Download-pictogram; 1 bronfamilie | web | nee |
| `klikbare-kaart` | Klikbare kaart | MIDDEL | element uit de markt | Webdeel; 1 bronfamilie | web | nee |
| `staaflijst` | Staaflijst | MIDDEL | element uit de markt | Webdeel; 1 bronfamilie | web | nee |
| `tekenteller` | Tekenteller | MIDDEL | element uit de markt | Webdeel; 1 bronfamilie | web | nee |
| `trek-om-te-verversen` | Trek om te verversen | MIDDEL | element uit de markt | Webdeel; 1 bronfamilie | web | nee |
| `verplicht-aanduiding` | Verplicht/optioneel-aanduiding | MIDDEL | element uit de markt | VeldBasis heeft labelMeta (bijvoorbeeld 'Optioneel'); 1 bronfamilie | web | nee |
| `voorwaardenbouwer` | Voorwaardenbouwer | MIDDEL | element uit de markt | Eigen grep (heuristiek): 2 bestanden; 1 bronfamilie | web | nee |
| `genummerde-stapsectie` | Genummerde stapsectie (koppelstappen) | LAAG | bestaat eenmalig | Codedeel: Stapnummer in 5 bestanden | code | nee |
| `vingerafdruk-blok` | Vingerafdruk in groepen van vier | LAAG | bestaat eenmalig | Codedeel: twee implementaties, 5 bestanden | code | nee |
| `reactiebalk` | Reactiebalk met emoji-kiezer (Hub) | LAAG | los herhaald | Codedeel: 2 bestanden, bijna letterlijk dubbel | code | nee |
| `antwoordbalk` | Antwoordbalk boven de berichtinvoer (Hub) | LAAG | los herhaald | Codedeel: 2 bestanden; tekst 'Antwoord op' staat hard in de TSX | code | nee |
| `pictogramtegel` | Pictogramtegel (mobiel) | LAAG | los herhaald | Codedeel: 9 mobiele bestanden | code | nee |
| `blade-bedrag` | Bedragweergave (Blade) | LAAG | los herhaald | Blade-bestanden met Geld::tekst( (eigen telling: 10) | code | nee |
| `blade-paginakop-hub` | Paginakop van het Hub-beheer (Blade) | LAAG | los herhaald | Blade-bestanden met div.paginakop (eigen telling: 8) | code | nee |
| `blade-eenkaartpagina-hub` | Aanmeldpagina met één kaart (Hub, Blade) | LAAG | los herhaald | Blade-bestanden met de auth-schil (eigen telling: 4) | code | nee |
| `blade-mailbouwstenen` | E-mailbouwstenen: layout en actieknop (Blade) | LAAG | los herhaald | Twee bijna gelijke mail-layouts en een losse actieknop (eigen telling: 5) | code | nee |
| `afbeelding` | Afbeelding | LAAG | element uit de markt | Webdeel; 8 bronfamilies | web | nee |
| `schuifregelaar` | Schuifregelaar | LAAG | element uit de markt | Webdeel; 8 bronfamilies | web | nee |
| `carrousel` | Carrousel | LAAG | element uit de markt | Webdeel; 6 bronfamilies | web | nee |
| `lijstvak` | Lijstvak (zichtbare keuzelijst) | LAAG | element uit de markt | Webdeel; 4 bronfamilies | web | nee |
| `voortgangsring` | Voortgangsring | LAAG | element uit de markt | Webdeel; 4 bronfamilies | web | nee |
| `avatargroep` | Avatargroep | LAAG | element uit de markt | Webdeel; 3 bronfamilies | web | nee |
| `drukbaar` | Drukbaar basiselement | LAAG | element uit de markt | Webdeel; 3 bronfamilies | web | nee |
| `rasterweergave` | Rasterweergave van items | LAAG | element uit de markt | Webdeel; 3 bronfamilies | web | nee |
| `stapinvoer` | Stapinvoer (+/-) | LAAG | element uit de markt | Webdeel; 3 bronfamilies | web | nee |
| `stipbadge` | Stipbadge | LAAG | element uit de markt | Webdeel; 3 bronfamilies | web | nee |
| `navigatiemenu` | Navigatiemenu / megamenu | LAAG | element uit de markt | Webdeel; 2 bronfamilies | web | nee |
| `productwisselaar` | Appstarter / productwisselaar | LAAG | element uit de markt | Webdeel; 1 bronfamilie | web | nee |
| `letterindex` | Letterindex | LAAG | element uit de markt | Webdeel; 1 bronfamilie | web | nee |
| `sluitknop` | Sluitknop | LAAG | element uit de markt | Webdeel; 1 bronfamilie | web | nee |
| `titelbalk` | Venstertitelbalk | LAAG | element uit de markt | Webdeel; 1 bronfamilie | web | nee |

### 8.4 Samengevoegd (zelfde element, één kandidaat)

| Vondst | Opgenomen in | Waarom |
|---|---|---|
| web `meer-tekst` | `meer-uitleg` | zelfde §4.14-patroon |
| web `datum`, code `datumweergave` (LAAG) | `datumweergave` | zelfde weergave; prioriteit HOOG uit het webdeel |
| web `periodekiezer` (datumbereik met voorinstellingen) | `datumbereik` | de code noemt twee losse datums van-tot; web-id `periodekiezer` betekent hier een datumbereik |
| web `tijdvakkiezer`, code `periodekiezer` (jaarkiezer) | `periodekiezer` | boekjaar, maand en tijdvak zijn discrete perioden van de administratie; daarom een ander component dan het datumbereik |
| web `icoonknop` | `pictogramknop` | zelfde knop |
| web `aanmeldformulier`, `foutpagina` | `schermvullende-kaartpagina` | zelfde schil zonder frame |
| web `miniatuur` | `bestandstegel` (ronde 1) | miniatuur als toestand van de tegel |
| web `menuknop` | `filterpaneel` (afgevallen, gedekt door tabelhulp) | de §4.14-menuknop voor filters |
| web `ai-voorstel`, `kopieerknop`, `qr-code`, `pictogram` | gelijknamige kandidaat | web en code vonden hetzelfde |
| web 'Tekstvak', 'Datumveld', 'Wachtwoordveld', 'Eenmalige-codeveld' | `tekstvak`, `datumveld`, `wachtwoordveld`, `codeveld` | het webdeel telde ze als gedekt door een export zonder catalogussectie |
| code: paneel, inzetvak; formulierdialoog, bevestigdialoog; jaarkiezer; filtermenu-knop; kopieerknop-met-uitkomst (codedeel) | `binnenvak`, `actiedialoog`, `periodekiezer`, `filterpaneel`, `kopieerknop` | al samengevoegd door het codedeel |

**Periodekiezer en datumbereik zijn twee componenten.** De code laat twee verschillende dingen zien: een keuzelijst
voor een *periode van de administratie* (boekjaar, maand, btw-tijdvak; `JaarKiezer` in
`apps/mobiel/src/MeerSchermen.tsx` (boekhouderv3: ../apps/mobiel/src/MeerSchermen.tsx), `JaarKeuze` in
`VrijwilligersPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/VrijwilligersPagina.tsx)) en twee *vrije datums van en tot*
(bijvoorbeeld `Acc60Termijnkalender.tsx` (boekhouderv3: ../apps/web/src/paginas/kantoor/Acc60Termijnkalender.tsx)). Het eerste
kiest uit vaste perioden, het tweede vraagt een controle dat *tot* niet vóór *van* ligt. Het web-element
`periodekiezer` (datumbereik met voorinstellingen) hoort bij het tweede, het web-element `tijdvakkiezer` bij het
eerste.

### 8.5 Bouwlijst: uitwerking per kandidaat

Elke sectie krijgt vijf toestanden en acht immersieve varianten. *Bestaand* = component in `packages/ui` zonder
catalogussectie; de sectie toont dan het echte gedrag en de echte props.

| id | Titel | Bestaand | Prioriteit | Bron |
|---|---|---|---|---|
| `datumveld` | Datumveld | ja | HOOG | ronde 1 |
| `tekstvak` | Tekstvak | ja | MIDDEL | ronde 1 |
| `bestandstegel` | Bestandstegel (met miniatuur) | nee | LAAG | beide |
| `codetekst` | Codetekst en codeblok | nee | LAAG | beide |
| `toets` | Toetsaanduiding | nee | LAAG | beide |
| `scheidingslijn` | Scheidingslijn | nee | LAAG | beide |
| `beoordeling` | Beoordeling (sterren) | nee | LAAG | beide |
| `wachtwoordveld` | Wachtwoordveld | ja | HOOG | beide |
| `codeveld` | Codeveld (tweede factor, verse code) | ja | HOOG | beide |
| `kopieerknop` | Kopieerknop | ja | MIDDEL | beide |
| `ai-voorstel` | AI-voorstel ter beoordeling | ja | MIDDEL | beide |
| `meer-uitleg` | Korte uitleg met 'meer…' | nee | HOOG | beide |
| `statusregel` | Statusregel (inline uitkomst van een handeling) | nee | HOOG | code |
| `actiedialoog` | Actiedialoog (bevestigen of bewaren met bezig en fout) | nee | HOOG | code |
| `binnenvak` | Binnenvak (omlijnd blok binnen een kaart of formulier) | nee | HOOG | code |
| `periodekiezer` | Periodekiezer (boekjaar, maand, tijdvak) | nee | HOOG | beide |
| `datumbereik` | Datumbereik (van en tot, met voorinstellingen) | nee | HOOG | beide |
| `datumweergave` | Datum- en tijdweergave | nee | HOOG | beide |
| `boomweergave` | Boomweergave | nee | HOOG | web |
| `boomtabel` | Boomtabel (rubrieken met subtotalen) | nee | HOOG | web |
| `adresveld` | Adresveld (postcode, huisnummer, straat, plaats) | nee | HOOG | web |
| `maskerveld` | Nummerveld met vaste notatie (btw-id, KvK, BSN) | nee | HOOG | web |
| `ibanveld` | IBAN-veld en IBAN-weergave | nee | HOOG | web |
| `invoerraster` | Invoerraster (bewerkbare regels) | nee | HOOG | web |
| `documentviewer` | Documentviewer (pdf en beeld) | nee | HOOG | web |
| `lijst-detail` | Lijst-detailweergave | nee | HOOG | web |
| `ai-label` | AI-herkomstlabel | nee | HOOG | web |
| `controleoverzicht` | Controleoverzicht vóór verzenden | nee | HOOG | web |
| `onbekend-waarde` | Weergave van een onbekende of ontbrekende waarde | nee | HOOG | web |
| `sla-over-link` | Sla-over-link (naar de inhoud) | nee | HOOG | web |
| `pictogramknop` | Pictogramknop (knop zonder zichtbare tekst) | nee | MIDDEL | beide |
| `sectiekop-met-acties` | Sectiekop met acties of status rechts | nee | MIDDEL | code |
| `tijdveld` | Tijdveld | nee | MIDDEL | web |
| `tagveld` | Tagveld (meerdere waarden typen als chips) | nee | MIDDEL | web |
| `schermvullende-kaartpagina` | Schermvullende kaartpagina (aanmelden, vergrendeld, fout) | nee | MIDDEL | beide |
| `qr-code` | QR-code met alternatieve tekst | nee | MIDDEL | beide |
| `pictogram` | Pictogram (maat en toegankelijkheid) | nee | MIDDEL | beide |

#### `datumveld` — Datumveld (HOOG)

- **Wat:** Datumveld met één vaste notatie dd-mm-jjjj: cijfers worden tijdens het typen gemaskeerd, bij verlaten gelezen en gecontroleerd; onGelezen geeft de ISO-datum terug. Uitwerking van ronde 1: §5.11.
- **Soort:** bestaand, [`packages/ui/src/componenten/Invoer.tsx`](../packages/ui/src/componenten/Invoer.tsx) (export `Datumveld`).
- **Bewijs:** Datumveld bestaat in packages/ui maar heeft 0 gebruikers buiten packages/ui; 146 bestanden met een native datumveld (ronde 1). Lezen: [`packages/ui/src/componenten/Invoer.tsx`](../packages/ui/src/componenten/Invoer.tsx), `apps/web/src/paginas/kantoor/Acc60Termijnkalender.tsx` (boekhouderv3: ../apps/web/src/paginas/kantoor/Acc60Termijnkalender.tsx).
- **Huidig gedrag:** Gelezen in Invoer.tsx: type=text, inputMode=numeric, kalenderpictogram als nasuffix, eigen fout bij onmogelijke datum (31-02) en buiten min/max, standaard hulptekst 'Gebruik dd-mm-jjjj'. Geen kalenderpopover.
- **Props (bestaand):** label, waarde, onWijzig(tekst), onGelezen?(uitkomst), min?, max? (ISO), plus VeldBasis (labelMeta?, labelZichtbaar?, hulptekst?, fout?, grootte?) en de overige input-props.
- **Vijf toestanden:** leeg met standaard hulptekst; geldige datum ingevuld; onmogelijke datum (31-02-2026) met eigen fout; datum buiten min/max met bereikfout; uitgeschakeld.
- **Responsief:** 320 px: volle breedte, label boven het veld, hulptekst en fout eronder, 44 px hoog; vanaf sm een vaste breedte van ongeveer 12 tekens; desktop gelijk.
- **Onderscheid:** Onderscheid van invoerveld (gewone tekst), datumbereik (twee datums met controle) en periodekiezer (boekjaar of tijdvak). Geen kalenderpopover tonen: die bestaat niet (open punt).
- **Let op:** Toon geen Engelse maand- of dagnamen; de notatie is altijd dd-mm-jjjj (I10). Een ongeldige datum wordt nooit stil verbeterd.

#### `tekstvak` — Tekstvak (MIDDEL)

- **Wat:** Tekstvak van meerdere regels met dezelfde label-, hulp- en foutkoppeling als Invoerveld. Uitwerking van ronde 1: §5.15.
- **Soort:** bestaand, [`packages/ui/src/componenten/Invoer.tsx`](../packages/ui/src/componenten/Invoer.tsx) (export `Tekstvak`).
- **Bewijs:** Tekstvak heeft 4 gebruikers; 54 bestanden met een losse textarea (blokkerende regel in controleer-gebruik.mjs). Lezen: [`packages/ui/src/componenten/Invoer.tsx`](../packages/ui/src/componenten/Invoer.tsx), `apps/web/src/paginas/BriefEnMemoPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BriefEnMemoPagina.tsx), `apps/web/src/gemeenschap/RoomPage.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/RoomPage.tsx).
- **Huidig gedrag:** Gelezen in Invoer.tsx: rows standaard 4, minimaal 44 px, aria-invalid en aria-describedby naar hulp en fout, VeldFoutBadge naast het label.
- **Props (bestaand):** label, labelMeta?, labelZichtbaar?, hulptekst?, fout?, grootte? ('normaal' | 'compact'), rows? (4), plus de textarea-props.
- **Vijf toestanden:** leeg met hulptekst; gevuld met meerdere regels; fout; compact (grootte=compact); uitgeschakeld.
- **Responsief:** Altijd volle breedte van de ouder; op 320 px label boven het vak en de tekst breekt af; hoogte groeit niet vanzelf (rows).
- **Onderscheid:** Onderscheid van invoerveld (één regel) en chatbericht (berichtinvoer met verzendknop).
- **Let op:** Geen tekenteller verzinnen: die bestaat als variant van invoerveld, niet als prop van Tekstvak.

#### `bestandstegel` — Bestandstegel (met miniatuur) (LAAG)

- **Wat:** Tegel voor één bestand of bijlage: naam, soort, grootte, optioneel een miniatuur, voortgang en acties (openen, verwijderen). Uitwerking van ronde 1: §5.29.
- **Soort:** kandidaat.
- **Bewijs:** Ronde 1: bijlagen per scherm; web: 'Bestand / bijlage' (3 bronfamilies) en 'Miniatuur' (2) samengevoegd; 8 bestanden met een img met object-cover/contain. Lezen: `apps/web/src/paginas/DocumentenBijlage.tsx` (boekhouderv3: ../apps/web/src/paginas/DocumentenBijlage.tsx), `apps/web/src/paginas/InkoopScanPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/InkoopScanPagina.tsx), [`packages/ui/src/componenten/BriefDocument.tsx`](../packages/ui/src/componenten/BriefDocument.tsx).
- **Huidig gedrag:** Elke plek toont bijlagen zelf; DocumentenBijlage.tsx kiest per mediatype (application/pdf). Geen gedeelde tegel.
- **Props (voorstel):** naam, type, grootte, miniatuur? (url), voortgang? (0-100), acties? (ReactNode), fout?.
- **Vijf toestanden:** pdf zonder miniatuur; afbeelding met miniatuur; bezig met uploaden (voortgang); upload mislukt; lijst van drie bijlagen.
- **Responsief:** 320 px: tegel volle breedte, miniatuur 48 px links, acties onder de naam; vanaf sm acties rechts; lange bestandsnamen breken af.
- **Onderscheid:** Onderscheid van bestandskiezer (kiezen en slepen) en documentviewer (het document groot bekijken).
- **Let op:** Een bon of factuur is vertrouwelijk: geen voorbeeldbeeld met echte gegevens, alleen neutrale demo-inhoud.

#### `codetekst` — Codetekst en codeblok (LAAG)

- **Wat:** Inline code en een codeblok in monospace, met kopieerknop voor een blok (sleutel, kenmerk, pad). Uitwerking van ronde 1: §5.29.
- **Soort:** kandidaat.
- **Bewijs:** 13 bestanden met een losse &lt;code> (ronde 1 en eigen telling); web: 6 bronfamilies. Lezen: `apps/web/src/paginas/BetaallinkKaart.tsx` (boekhouderv3: ../apps/web/src/paginas/BetaallinkKaart.tsx), `apps/web/src/paginas/BankmapKaart.tsx` (boekhouderv3: ../apps/web/src/paginas/BankmapKaart.tsx), `apps/web/src/gemeenschap/e2ee/Vingerafdruk.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/e2ee/Vingerafdruk.tsx).
- **Huidig gedrag:** Losse &lt;code> met eigen klassen; kopiëren per plek los gebouwd.
- **Props (voorstel):** children, blok?: boolean, kopieerbaar?: boolean (gebruikt Knop kopieerWaarde), label?.
- **Vijf toestanden:** inline in een zin; blok; blok met kopieerknop; lange waarde die afbreekt; gekopieerd.
- **Responsief:** Inline breekt af (overflow-wrap:anywhere); een blok scrollt horizontaal binnen het blok op 320 px, nooit de pagina.
- **Onderscheid:** Onderscheid van toets (sneltoets) en kopieerknop (de knop zelf).
- **Let op:** Toon nooit een echte sleutel of herstelcode als voorbeeld.

#### `toets` — Toetsaanduiding (LAAG)

- **Wat:** Weergave van een sneltoets of toetscombinatie, met voorleestekst. Uitwerking van ronde 1: §5.29.
- **Soort:** kandidaat.
- **Bewijs:** 3 bestanden met &lt;kbd> (BestandMenu, Commandopalet, InkoopPagina); web: 4 bronfamilies. Lezen: `apps/web/src/app/BestandMenu.tsx` (boekhouderv3: ../apps/web/src/app/BestandMenu.tsx), `apps/web/src/app/Commandopalet.tsx` (boekhouderv3: ../apps/web/src/app/Commandopalet.tsx), `apps/web/src/paginas/InkoopPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/InkoopPagina.tsx).
- **Huidig gedrag:** Losse &lt;kbd> met eigen opmaak per bestand.
- **Props (voorstel):** toetsen: string[], spraak?: string.
- **Vijf toestanden:** één toets; combinatie Ctrl + K; in een menuregel; in lopende tekst; op een aanraakscherm verborgen.
- **Responsief:** Inline; op aanraakschermen zonder toetsenbord mag de aanduiding wegvallen (pointer: coarse).
- **Onderscheid:** Onderscheid van codetekst.
- **Let op:** Gebruik Nederlandse toetsnamen waar die gangbaar zijn; voorleestekst noemt de toetsen voluit.

#### `scheidingslijn` — Scheidingslijn (LAAG)

- **Wat:** Horizontale of verticale scheiding, optioneel met een label in het midden. Uitwerking van ronde 1: §5.29.
- **Soort:** kandidaat.
- **Bewijs:** 2 bestanden met &lt;hr>; scheidingen meestal via border-t (ronde 1); web: 8 bronfamilies. Lezen: `apps/web/src/paginas/BeveiligingPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BeveiligingPagina.tsx), `apps/web/src/paginas/Emailinstellingen.tsx` (boekhouderv3: ../apps/web/src/paginas/Emailinstellingen.tsx).
- **Huidig gedrag:** Losse &lt;hr> of border-t.
- **Props (voorstel):** richting?: 'horizontaal' | 'verticaal', label?: string.
- **Vijf toestanden:** horizontaal; met label ('of'); verticaal tussen twee knoppen; in een kaart; in een menu.
- **Responsief:** Neemt de breedte van de ouder; verticaal wordt op 320 px horizontaal als de inhoud stapelt.
- **Onderscheid:** Onderscheid van binnenvak (omlijnd vlak).
- **Let op:** Decoratief: aria-hidden of role=separator alleen waar het een echte scheiding is.

#### `beoordeling` — Beoordeling (sterren) (LAAG)

- **Wat:** Sterrenbeoordeling als invoer (radiogroep) en als alleen-lezenweergave. Uitwerking van ronde 1: §5.29.
- **Soort:** kandidaat.
- **Bewijs:** Beoordelen.tsx (Experthulp) met role=radiogroup en verborgen radio's; web: 3 bronfamilies. Lezen: `apps/web/src/gemeenschap/experthulp/Beoordelen.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/experthulp/Beoordelen.tsx), `apps/web/src/gemeenschap/experthulp/AdminBeoordelingen.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/experthulp/AdminBeoordelingen.tsx).
- **Huidig gedrag:** Volgens ronde 1: radiogroep met verborgen radio's en Star-pictogrammen; alleen in Experthulp.
- **Props (voorstel):** waarde, max (5), alleenLezen?, label, onWijzig?.
- **Vijf toestanden:** leeg; drie van vijf gekozen; focus op een ster; alleen lezen met gemiddelde; fout (verplicht).
- **Responsief:** Sterren minstens 44 px aanraakdoel op telefoon; desktop mag compacter met muis.
- **Onderscheid:** Onderscheid van keuzerondjes (tekstopties).
- **Let op:** Kleur is niet de enige drager: de waarde staat ook als tekst ('3 van 5').

#### `wachtwoordveld` — Wachtwoordveld (HOOG)

- **Wat:** Wachtwoordveld met Tonen/Verbergen, en voor een nieuw wachtwoord een sterktemeter en de knop Sterk wachtwoord maken.
- **Soort:** bestaand, [`packages/ui/src/componenten/Wachtwoordveld.tsx`](../packages/ui/src/componenten/Wachtwoordveld.tsx) (export `Wachtwoordveld`).
- **Bewijs:** 26 bestanden met een los type=password tegen 6 gebruikers van Wachtwoordveld; web: 7 bronfamilies (eigen telling: 26 bestanden). Lezen: [`packages/ui/src/componenten/Wachtwoordveld.tsx`](../packages/ui/src/componenten/Wachtwoordveld.tsx), `apps/web/src/gemeenschap/ChatAuth.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/ChatAuth.tsx), `apps/web/src/gemeenschap/AssistentInstellingen.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/AssistentInstellingen.tsx), `apps/web/src/gemeenschap/e2ee/SleutelKaart.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/e2ee/SleutelKaart.tsx).
- **Huidig gedrag:** Gelezen: soort 'huidig' geeft current-password, 'nieuw' geeft new-password met sterktemeter en maakknop; herhaling zonder meter; autoComplete is te overschrijven voor een sleutelveld; fout via VeldFout.
- **Props (bestaand):** label, value, onWaarde(waarde), soort ('huidig' | 'nieuw'), autoComplete?, context? (woorden voor de meter), hulptekst?, fout?, onGemaakt?(wachtwoord), herhaling?, plus input-props.
- **Vijf toestanden:** verborgen (huidig wachtwoord); getoond; nieuw wachtwoord met sterktemeter; fout; sleutelveld (autoComplete=off, geen meter).
- **Responsief:** 320 px: volle breedte, Tonen-knop rechts in het veld met 44 px doel, meter en fout onder het veld; vanaf sm maximale breedte; desktop gelijk.
- **Onderscheid:** Onderscheid van invoerveld (variant 'Sleutel tonen' is een animatie op Invoerveld, geen sterktemeter) en codeveld.
- **Let op:** Geen echt wachtwoord of API-sleutel als voorbeeld; de meter mag het wachtwoord niet voorlezen.

#### `codeveld` — Codeveld (tweede factor, verse code) (HOOG)

- **Wat:** Eén invoerveld voor een cijfercode (TOTP, verse code, inlogcode); bewust geen zes losse vakjes.
- **Soort:** bestaand, [`packages/ui/src/componenten/Codeveld.tsx`](../packages/ui/src/componenten/Codeveld.tsx) (export `Codeveld`).
- **Bewijs:** 19 bestanden bouwen een code-invoer los met one-time-code tegen 7 gebruikers van Codeveld; Blade: 31 formulieren met twee_factor_code (eigen telling: 19 bestanden). Lezen: [`packages/ui/src/componenten/Codeveld.tsx`](../packages/ui/src/componenten/Codeveld.tsx), `apps/web/src/app/VerseCodeVenster.tsx` (boekhouderv3: ../apps/web/src/app/VerseCodeVenster.tsx), `apps/web/src/gemeenschap/organisatie/OrganisatiePage.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/organisatie/OrganisatiePage.tsx), `apps/mobiel/src/HubBeheer.tsx` (boekhouderv3: ../apps/mobiel/src/HubBeheer.tsx).
- **Huidig gedrag:** Gelezen: inputmode=numeric, autocomplete=one-time-code, neemt alleen cijfers aan (ook bij plakken van '123 456'), lengte standaard 6, onVolledig één keer per volledige code.
- **Props (bestaand):** label, value, onWaarde(waarde), lengte? (6), onVolledig?(code), hulptekst?, fout?, plus input-props (name standaard 'code', disabled).
- **Vijf toestanden:** leeg met hulptekst; deels ingevuld; volledig (onVolledig afgevuurd); fout: code onjuist; uitgeschakeld tijdens controle.
- **Responsief:** 320 px: volle breedte, 44 px hoog, cijfers in tabelcijfers met ruime letterafstand; vanaf sm een breedte van ongeveer 12 tekens.
- **Onderscheid:** Onderscheid van invoerveld en wachtwoordveld. Blade-vorm: blade-codeveld-verse-code (server-schermen) krijgt geen eigen sectie.
- **Let op:** Geen zes losse vakjes tonen (afwijking van het component). Plakken en automatisch invullen moeten in het voorbeeld werken.

#### `kopieerknop` — Kopieerknop (MIDDEL)

- **Wat:** Knop met de prop kopieerWaarde: kopieert precies die waarde en toont de uitkomst in de knop zelf.
- **Soort:** bestaand, [`packages/ui/src/componenten/Knop.tsx`](../packages/ui/src/componenten/Knop.tsx) (export `Knop`).
- **Bewijs:** kopieerWaarde= wordt buiten packages/ui in 0 bestanden gebruikt; 35 bestanden roepen het klembord zelf aan (eigen telling: 35 bestanden). Lezen: [`packages/ui/src/componenten/Knop.tsx`](../packages/ui/src/componenten/Knop.tsx), [`packages/ui/src/klembord.ts`](../packages/ui/src/klembord.ts), `apps/web/src/paginas/BetaallinkKaart.tsx` (boekhouderv3: ../apps/web/src/paginas/BetaallinkKaart.tsx), `apps/web/src/paginas/dossier/LinkKopieren.tsx` (boekhouderv3: ../apps/web/src/paginas/dossier/LinkKopieren.tsx).
- **Huidig gedrag:** Volgens het codedeel (Knop.tsx en klembord.ts): terugval op een tijdelijk tekstvak als navigator.clipboard ontbreekt, uitkomst in een sr-only aria-live-regio. Losse versies hebben geen terugval en wisselend terugzetgedrag.
- **Props (bestaand):** bestaand op Knop: kopieerWaarde, kopieerLabel?, gekopieerdLabel? ('Gekopieerd'), kopieerFoutLabel? ('Kopiëren mislukt'), plus variant, icoon, breed, bezig.
- **Vijf toestanden:** klaar om te kopiëren; gekopieerd (label wisselt); kopiëren mislukt; uitgeschakeld (geen waarde); naast een IBAN of kenmerk.
- **Responsief:** Knop houdt 44 px; op 320 px onder een lange waarde, vanaf sm rechts ernaast.
- **Onderscheid:** Onderscheid van knop (gewone actie) en de kopieer-varianten van invoerveld, bedrag en gegevenslijst (animaties op die componenten).
- **Let op:** De sectie is een catalogusvoorbeeld van Knop met kopieerWaarde, geen nieuw component.

#### `ai-voorstel` — AI-voorstel ter beoordeling (MIDDEL)

- **Wat:** Vlak met een voorstel van AI dat een mens overneemt, aanpast of afwijst, of de toestand Hulp nodig.
- **Soort:** bestaand, [`packages/ui/src/componenten/AiToverknop.tsx`](../packages/ui/src/componenten/AiToverknop.tsx) (export `AiVoorstel`).
- **Bewijs:** AiVoorstel bestaat zonder catalogussectie en zonder koppeling; 3 bestanden gebruiken het (AiTaakKnop, HuishoudCategorieAi, useAiTaak). Lezen: [`packages/ui/src/componenten/AiToverknop.tsx`](../packages/ui/src/componenten/AiToverknop.tsx), `apps/web/src/paginas/AiTaakKnop.tsx` (boekhouderv3: ../apps/web/src/paginas/AiTaakKnop.tsx), `apps/web/src/paginas/HuishoudCategorieAi.tsx` (boekhouderv3: ../apps/web/src/paginas/HuishoudCategorieAi.tsx).
- **Huidig gedrag:** Gelezen (props): toestand 'voorstel_klaar' of 'hulp_nodig', reden, herkomst (bijvoorbeeld 'Lokaal model · gemma4:e4b'), knoppen Overnemen, Aanpassen, Afwijzen en bij Hulp nodig Sluiten; titel standaard 'Voorstel van AI'.
- **Props (bestaand):** toestand, children, reden?, onOvernemen?, onAanpassen?, onAfwijzen?, onSluiten?, herkomst?, titel?, overnemenLabel?, afwijzenLabel?.
- **Vijf toestanden:** voorstel klaar met reden en herkomst; hulp nodig met Sluiten; zonder Aanpassen; uitleg in plaats van voorstel (titel 'Uitleg van AI'); lange reden.
- **Responsief:** 320 px: knoppen gestapeld onder de reden; vanaf sm naast elkaar; animaties uit bij prefers-reduced-motion.
- **Onderscheid:** Onderscheid van ai-knoppen (AI starten) en ai-label (markering van een overgenomen waarde).
- **Let op:** I5 en I6: het voorstel noemt geen bedrag dat de rekenkern niet heeft berekend en boekt niets zelf; Overnemen is een menselijke handeling. SuccesVinkje en TelCijfer horen niet in deze sectie.

#### `meer-uitleg` — Korte uitleg met 'meer…' (HOOG)

- **Wat:** Eén korte zin met een tekstknop 'meer…' die de rest ter plaatse uitklapt; 'minder' klapt weer in (§4.14).
- **Soort:** kandidaat; eenmalig in `apps/web/src/paginas/controle/Acc60Gedeeld.tsx` (boekhouderv3: ../apps/web/src/paginas/controle/Acc60Gedeeld.tsx).
- **Bewijs:** 63 bestanden; MeerTekst (6 gebruikers) en KorteUitleg (Prikbord.tsx) bestaan lokaal; web 'meer-tekst' (2 bronfamilies); CLAUDE.md §4.14 (eigen telling: 63 bestanden). Lezen: `apps/web/src/paginas/controle/Acc60Gedeeld.tsx` (boekhouderv3: ../apps/web/src/paginas/controle/Acc60Gedeeld.tsx), `apps/web/src/gemeenschap/experthulp/Prikbord.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/experthulp/Prikbord.tsx), `apps/web/src/paginas/CryptoPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/CryptoPagina.tsx), `apps/web/src/paginas/cloud/DesktopAanmelden.tsx` (boekhouderv3: ../apps/web/src/paginas/cloud/DesktopAanmelden.tsx).
- **Huidig gedrag:** Volgens het codedeel: MeerTekst heeft aria-expanded en aria-controls (useId) en min-h-11; elders ontbreekt aria-controls soms (CryptoPagina) of wordt hidden gebruikt; kleur en klassen wisselen.
- **Props (voorstel):** kort: ReactNode; meer: ReactNode; meerLabel? ('meer…'); minderLabel? ('minder'); standaardOpen?.
- **Vijf toestanden:** dicht (alleen korte zin); open met 'minder'; focus op de knop; zonder extra tekst (geen knop); lange extra tekst met lijst en link.
- **Responsief:** Knop inline na de zin, op 320 px minstens 44 px hoog; uitgeklapte tekst als blok eronder; geen horizontale scroll.
- **Onderscheid:** Onderscheid van uitklapper (accordeon met kop) en de variant 'Meer uitleg die openvouwt' van hulp (alleen in het hulppaneel).
- **Let op:** aria-expanded en aria-controls verplicht; tekst in het Nederlands ('meer…', 'minder').

#### `statusregel` — Statusregel (inline uitkomst van een handeling) (HOOG)

- **Wat:** Eén regel tekst onder een knop of formulier ('Bewaard', 'Gekopieerd', een foutregel) met role=status of role=alert.
- **Soort:** kandidaat.
- **Bewijs:** 86 bestanden met een p of span met role=status/alert in een statuskleur; ook packages/ui bouwt hem intern (7 bestanden) (eigen telling: 86 bestanden). Lezen: `apps/web/src/paginas/dossier/DossierActies.tsx` (boekhouderv3: ../apps/web/src/paginas/dossier/DossierActies.tsx), `apps/web/src/gemeenschap/ActieKaart.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/ActieKaart.tsx), `apps/web/src/paginas/medewerkerportaal/Beveiliging.tsx` (boekhouderv3: ../apps/web/src/paginas/medewerkerportaal/Beveiliging.tsx), [`packages/ui/src/componenten/Paginering.tsx`](../packages/ui/src/componenten/Paginering.tsx).
- **Huidig gedrag:** Volgens het codedeel: rol, aria-live, kleur en marge per plek; een deel rendert de regel pas als er tekst is, zodat een schermlezer de aankondiging kan missen (uit de code, niet in een browser waargenomen).
- **Props (voorstel):** toon ('succes' | 'kritiek' | 'aandacht' | 'neutraal'); children? (leeg = regio blijft staan); icoon?; dringend? (alert in plaats van status).
- **Vijf toestanden:** leeg (live-regio aanwezig); succes met vinkje; fout (role=alert); aandacht; neutraal: bezig.
- **Responsief:** Eén regel die op 320 px over meerdere regels afbreekt; pictogram bovenaan uitgelijnd; geen vaste breedte.
- **Onderscheid:** Onderscheid van melding (blok met rand), veldfout (bij één veld) en toast (zwevend).
- **Let op:** Kleur is niet de enige drager (pictogram of woord). De live-regio staat er vóór de tekst komt.

#### `actiedialoog` — Actiedialoog (bevestigen of bewaren met bezig en fout) (HOOG)

- **Wat:** Dialoog met Annuleren en een primaire of gevaar-knop, een bezig-toestand die sluiten blokkeert en een foutregel na een mislukte handeling.
- **Soort:** kandidaat; eenmalig in `apps/web/src/paginas/dossier/BevestigDialoog.tsx` (boekhouderv3: ../apps/web/src/paginas/dossier/BevestigDialoog.tsx).
- **Bewijs:** BevestigDialoog (dossier en Hub) in 19 bestanden, BewaarDialoog in PrijslijstenPagina en VerplichtingenPagina; het codedeel telde 53 bestanden met een losse dialoogvoet; useBevestigDialoog kent geen bezig en fout (eigen telling: 21 bestanden). Lezen: `apps/web/src/paginas/dossier/BevestigDialoog.tsx` (boekhouderv3: ../apps/web/src/paginas/dossier/BevestigDialoog.tsx), `apps/web/src/gemeenschap/componenten.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/componenten.tsx), `apps/web/src/paginas/PrijslijstenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/PrijslijstenPagina.tsx), [`packages/ui/src/componenten/Dialoog.tsx`](../packages/ui/src/componenten/Dialoog.tsx).
- **Huidig gedrag:** Volgens het codedeel: sluiten genegeerd zolang bezig, knoppen uit bij bezig, fout als p role=alert, bevestigknop variant gevaar; BewaarDialoog toont de AppFout in een Melding kritiek. Geen aria-busy.
- **Props (voorstel):** open; titel; tekst?; bevestigLabel; annuleerLabel?; variant? ('primair' | 'gevaar'); onBevestig: () => Promise&lt;void>; onSluit; fout?; children? (formulier).
- **Vijf toestanden:** klaar om te bevestigen; bezig (knoppen uit, sluiten geblokkeerd); fout na mislukte handeling; gevaarlijke handeling (rode knop); met formulier en uitgeschakelde bevestigknop.
- **Responsief:** Volgt dialoog: op 320 px volle breedte met gestapelde knoppen, vanaf sm gecentreerd met knoppen rechts naast elkaar.
- **Onderscheid:** Onderscheid van dialoog (de schil, varianten zonder bezig en fout) en formuliervoet. Blade-vorm: blade-bevestiging-gevoelige-handeling.
- **Let op:** I7: een dialoog die verzendt noemt precies wat er gaat en waarheen; de demo verzendt niets.

#### `binnenvak` — Binnenvak (omlijnd blok binnen een kaart of formulier) (HOOG)

- **Wat:** Omlijnd vlak binnen een kaart of formulier (border-outline-variant, rounded-md of -lg, p-2 t/m p-5), zonder statuskleur of positie.
- **Soort:** kandidaat.
- **Bewijs:** 218 bestanden en 440 plekken met dezelfde klassencombinatie; let op: bg-surface-container-lowest p-4 rounded-lg (59 plekken) is letterlijk Kaart padding=compact (eigen telling: 218 bestanden). Lezen: `apps/web/src/paginas/AccountPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/AccountPagina.tsx), `apps/web/src/paginas/IncassoKaarten.tsx` (boekhouderv3: ../apps/web/src/paginas/IncassoKaarten.tsx), `apps/web/src/paginas/BankFactuurKoppeling.tsx` (boekhouderv3: ../apps/web/src/paginas/BankFactuurKoppeling.tsx), `apps/web/src/paginas/winkel/Privacylabel.tsx` (boekhouderv3: ../apps/web/src/paginas/winkel/Privacylabel.tsx).
- **Huidig gedrag:** Statische div, section of li; soms role=group met aria-label (IncassoKaarten.tsx); zeven klassencombinaties voor hetzelfde doel.
- **Props (voorstel):** toon? ('omlijnd' | 'licht' | 'wit'); opvulling? ('compact' | 'standaard'); titel?; icoon?; as? ('div' | 'section' | 'li'); label? (zet role=group).
- **Vijf toestanden:** omlijnd zonder vulling; licht gevuld; met titel en pictogram; als groep met aria-label; leeg met korte tekst.
- **Responsief:** Breedte van de ouder; op 320 px p-3, vanaf sm p-4; titel en inhoud stapelen; lange woorden breken af.
- **Onderscheid:** Onderscheid van kaart (de buitenste container) en melding (statuskleur). Bij wit vlak met p-4: gewoon Kaart compact gebruiken.
- **Let op:** Het patroon is een klassencombinatie (ruis): niet per nieuw bestand melden.

#### `periodekiezer` — Periodekiezer (boekjaar, maand, tijdvak) (HOOG)

- **Wat:** Keuze van een periode van de administratie: boekjaar, maand of btw-tijdvak (maand of kwartaal), met de jaren uit de administratie.
- **Soort:** kandidaat; eenmalig in `apps/mobiel/src/MeerSchermen.tsx` (boekhouderv3: ../apps/mobiel/src/MeerSchermen.tsx).
- **Bewijs:** 29 bestanden (bovengrens) met een keuzelijst voor jaar, maand of tijdvak; lokale JaarKiezer, JaarKeuze en Jaarkeuze; web 'tijdvakkiezer' (1 bronfamilie, HOOG) (eigen telling: 29 bestanden). Lezen: `apps/mobiel/src/MeerSchermen.tsx` (boekhouderv3: ../apps/mobiel/src/MeerSchermen.tsx), `apps/web/src/paginas/VrijwilligersPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/VrijwilligersPagina.tsx), `apps/web/src/paginas/GiftenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/GiftenPagina.tsx), `apps/web/src/paginas/cloud/CloudBtwAangifte.tsx` (boekhouderv3: ../apps/web/src/paginas/cloud/CloudBtwAangifte.tsx).
- **Huidig gedrag:** Volgens het codedeel: per scherm een eigen jarenlijst en Number(e.target.value); geen gedeelde bron voor de jaren en geen onthouden keuze. De statusbalk heeft een variant 'Periodeschakelaar' (alleen in de statusbalk).
- **Props (voorstel):** waarde { jaar; maand?; tijdvak? }; jaren? (standaard uit de administratie); soort ('jaar' | 'maand' | 'tijdvak'); label; onWijzig.
- **Vijf toestanden:** lopend boekjaar gekozen; ander jaar gekozen; jaar en maand; btw-tijdvak kwartaal; afgesloten boekjaar met aanduiding.
- **Responsief:** 320 px: label boven, keuzelijst volle breedte, maand onder jaar; vanaf sm naast elkaar met vaste breedte; in een paginakop rechts.
- **Onderscheid:** Onderscheid van datumbereik (vrije van-tot-datums met voorinstellingen) en de variant Periodeschakelaar van statusbalk.
- **Let op:** Geen tijdvakken of boekjaargrenzen verzinnen: de demo gebruikt neutrale jaren; welk tijdvak een administratie heeft, bepaalt de administratie (FD §5.6).

#### `datumbereik` — Datumbereik (van en tot, met voorinstellingen) (HOOG)

- **Wat:** Twee datums voor een periode met een gedeelde controle dat tot niet vóór van ligt, en optioneel voorinstellingen (dit kwartaal, vorig boekjaar).
- **Soort:** kandidaat.
- **Bewijs:** 39 bestanden (heuristiek) met twee datumvelden van en tot; web 'periodekiezer (datumbereik)' in 5 bronfamilies; voorinstellingen als 'dit kwartaal' in 5 bestanden (eigen telling: 39 bestanden). Lezen: `apps/web/src/paginas/kantoor/Acc60Termijnkalender.tsx` (boekhouderv3: ../apps/web/src/paginas/kantoor/Acc60Termijnkalender.tsx), `apps/web/src/paginas/AuditlogPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/AuditlogPagina.tsx), `apps/web/src/paginas/BankMutatiesPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BankMutatiesPagina.tsx), `apps/web/src/paginas/RapportbouwerPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/RapportbouwerPagina.tsx).
- **Huidig gedrag:** Acc60Termijnkalender.tsx (gelezen): twee Invoerveld type=date en een knop die uit staat als een van beide leeg is; geen vergelijking van van en tot gezien. Of de backend een omgekeerd bereik weigert: ONBEKEND.
- **Props (voorstel):** van; tot; onWijzig({ van, tot }); label; vanLabel?; totLabel?; min?; max?; voorinstellingen?; fout?.
- **Vijf toestanden:** leeg; geldig bereik; omgekeerd bereik met fout; voorinstelling 'dit kwartaal' gekozen; uitgeschakeld.
- **Responsief:** 320 px: van en tot onder elkaar in één fieldset met legenda, voorinstellingen als chips erboven; vanaf sm naast elkaar.
- **Onderscheid:** Onderscheid van datumveld (één datum) en periodekiezer (boekjaar of tijdvak). Gebruikt Datumveld voor elk van de twee velden.
- **Let op:** Voorinstellingen rekenen met boekjaargrenzen van de administratie, niet met een vast kalenderjaar; in de demo neutrale datums.

#### `datumweergave` — Datum- en tijdweergave (HOOG)

- **Wat:** Datum of datum en tijd als weergave in dd-mm-jjjj, in een &lt;time datetime> en met een vaste lege waarde.
- **Soort:** kandidaat.
- **Bewijs:** 148 bestanden roepen formatDatum aan (479 keer); &lt;time> staat in 3 bestanden; web 'datum' (3 bronfamilies, HOOG); Blade: 41 bestanden met ->format('d-m-Y') (eigen telling: 148 bestanden). Lezen: [`packages/ui/src/format.ts`](../packages/ui/src/format.ts), `apps/web/src/app/frame/AutosaveStatus.tsx` (boekhouderv3: ../apps/web/src/app/frame/AutosaveStatus.tsx), `apps/web/src/gemeenschap/RoomPage.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/RoomPage.tsx), `apps/web/src/paginas/Kladstatus.tsx` (boekhouderv3: ../apps/web/src/paginas/Kladstatus.tsx).
- **Huidig gedrag:** formatDatum (packages/ui/src/format.ts) geeft tekst; schermen zetten die in een span of td; geen semantisch element behalve in 3 bestanden.
- **Props (voorstel):** waarde (ISO of null); metTijd?; leeg? (standaard de plaatshouder van onbekend-waarde).
- **Vijf toestanden:** datum; datum en tijd; lege waarde; ongeldige waarde; in een tabelcel.
- **Responsief:** Inline, niet afbreken binnen de datum (nowrap); in een smalle tabel de tijd onder de datum.
- **Onderscheid:** Onderscheid van datumveld (invoer) en bedrag/aantal/percentage (getallen). Blade-vorm: blade-datumweergave.
- **Let op:** Patroon is ruis (formatDatum is de goede functie); niet per bestand melden. Geen Engelse notatie.

#### `boomweergave` — Boomweergave (HOOG)

- **Wat:** Hiërarchische lijst die in- en uitklapt (role=tree), bijvoorbeeld de RGS-indeling van het rekeningschema of mappen in het dossier.
- **Soort:** kandidaat.
- **Bewijs:** Nieuw patroon uit de markt: 0 bestanden met role=tree of aria-level; web: 5 bronfamilies (rekeningschema, kostenplaatsen, mappen) (eigen telling: 0 bestanden). Lezen: <https://www.w3.org/WAI/ARIA/apg/patterns/treeview/>, `data/rgs/rgs-taxonomie-structuur.csv` (boekhouderv3: ../data/rgs/rgs-taxonomie-structuur.csv).
- **Huidig gedrag:** Bestaat niet in het product; geen eigen code gevonden (G2: niet vinden is geen bewijs dat er niets is).
- **Props (voorstel):** knopen ({ id, label, kinderen? }[]); uitgeklapt?; geselecteerd?; onKies?; label.
- **Vijf toestanden:** ingeklapt; één tak uitgeklapt; geselecteerde knoop; focus met pijltjestoetsen; leeg.
- **Responsief:** 320 px: inspringen per niveau 12 px met maximaal vier zichtbare niveaus, daarna een terug-kop; desktop 16 px per niveau.
- **Onderscheid:** Onderscheid van boomtabel (met kolommen en saldi), lijst (vlak) en uitklapper (losse secties).
- **Let op:** Geen RGS-codes verzinnen; demo met neutrale namen of met codes uit data/rgs die daar als zodanig staan. Toetsenbord volgens het APG-patroon.

#### `boomtabel` — Boomtabel (rubrieken met subtotalen) (HOOG)

- **Wat:** Tabel met rijen in niveaus die in- en uitklappen, met subtotaal per rubriek (role=treegrid).
- **Soort:** kandidaat.
- **Bewijs:** Nieuw patroon uit de markt: 0 bestanden met role=treegrid; web: 4 bronfamilies (balans, winst-en-verliesrekening, grootboekschema) (eigen telling: 0 bestanden). Lezen: <https://www.w3.org/WAI/ARIA/apg/patterns/treegrid/>, [`packages/ui/src/tabel/DataTabel.tsx`](../packages/ui/src/tabel/DataTabel.tsx).
- **Huidig gedrag:** Bestaat niet; DataTabel heeft een variant 'Groepen met subtotaal' (één niveau, alleen immersief).
- **Props (voorstel):** rijen ({ id, cellen, kinderen?, subtotaal? }[]); kolommen; uitgeklapt?; label.
- **Vijf toestanden:** alle rubrieken ingeklapt; één rubriek uitgeklapt; twee niveaus diep; lege rubriek; focus en pijltjestoetsen.
- **Responsief:** 320 px: alleen de omschrijving en één bedragkolom, overige kolommen in een uitklaprij; desktop alle kolommen met vaste kop.
- **Onderscheid:** Onderscheid van datatabel (variant 'Groepen met subtotaal' is één niveau) en boomweergave (zonder kolommen).
- **Let op:** I5: subtotalen komen uit de rekenkern; de demo toont neutrale bedragen en rekent niets zelf af.

#### `adresveld` — Adresveld (postcode, huisnummer, straat, plaats) (HOOG)

- **Wat:** Samengestelde invoer voor een Nederlands adres (postcode, huisnummer, toevoeging, straat, plaats, land) met vaste volgorde.
- **Soort:** kandidaat.
- **Bewijs:** 11 bestanden met losse invoer voor postcode, huisnummer of straat; Adresblok (weergave) bestaat in BriefDocument; web: 4 bronfamilies (eigen telling: 11 bestanden). Lezen: `apps/web/src/paginas/AdministratieFormulier.tsx` (boekhouderv3: ../apps/web/src/paginas/AdministratieFormulier.tsx), `apps/web/src/paginas/BedrijfsgegevensKaart.tsx` (boekhouderv3: ../apps/web/src/paginas/BedrijfsgegevensKaart.tsx), `apps/web/src/gemeenschap/organisatie/OrganisatieFormulier.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/organisatie/OrganisatieFormulier.tsx), [`packages/ui/src/componenten/BriefDocument.tsx`](../packages/ui/src/componenten/BriefDocument.tsx).
- **Huidig gedrag:** Elke plek bouwt losse Invoervelden; postcodecontrole en volgorde verschillen (niet per bestand nagelopen).
- **Props (voorstel):** waarde ({ straat, huisnummer, toevoeging?, postcode, plaats, land }); onWijzig; label; fouten? (per deel).
- **Vijf toestanden:** leeg; volledig NL-adres; postcode ongeldig; buitenlands adres (land gekozen); alleen lezen (Adresblok).
- **Responsief:** 320 px: alle delen onder elkaar, postcode en huisnummer naast elkaar vanaf 360 px; desktop twee kolommen.
- **Onderscheid:** Onderscheid van veldgroep (algemene groep) en briefdocument (Adresblok als weergave).
- **Let op:** Geen adressuggestie via een externe dienst: dat stuurt gegevens naar buiten en vraagt eerst een besluit (open punt). Geen echt adres als voorbeeld.

#### `maskerveld` — Nummerveld met vaste notatie (btw-id, KvK, BSN) (HOOG)

- **Wat:** Invoerveld voor een identificatienummer met vaste notatie en voorcontrole: btw-id (landcode), KvK-nummer, BSN.
- **Soort:** kandidaat.
- **Bewijs:** 15 bestanden met losse invoer voor btw-id, KvK of BSN; web: 3 bronfamilies (eigen telling: 15 bestanden). Lezen: `apps/web/src/paginas/AdministratieFormulier.tsx` (boekhouderv3: ../apps/web/src/paginas/AdministratieFormulier.tsx), `apps/web/src/paginas/MedewerkersPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/MedewerkersPagina.tsx), `apps/web/src/paginas/ViesControleKaart.tsx` (boekhouderv3: ../apps/web/src/paginas/ViesControleKaart.tsx), `apps/web/src/paginas/ExterneToegangPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/ExterneToegangPagina.tsx).
- **Huidig gedrag:** Elke plek valideert zelf of niet; ViesControleKaart.tsx doet de VIES-controle op verzoek (crate boekhoud-vies).
- **Props (voorstel):** soort ('btw-id' | 'kvk' | 'bsn'); waarde; onWaarde; label; fout?; hulptekst?.
- **Vijf toestanden:** leeg met notatiehulp; geldige notatie; ongeldige notatie; btw-id met VIES-uitkomst als statusregel; uitgeschakeld.
- **Responsief:** Zoals invoerveld: volle breedte op 320 px, vaste breedte op desktop; mono voor het nummer.
- **Onderscheid:** Onderscheid van ibanveld en adresveld (postcode). De kern blijft de echte controle; het veld doet alleen een voorcontrole.
- **Let op:** Geen controleregel verzinnen: welke controle (elfproef, lengte, landcode) geldt, moet uit een bron komen; anders alleen notatie. Geen echt BSN als voorbeeld.

#### `ibanveld` — IBAN-veld en IBAN-weergave (HOOG)

- **Wat:** Invoerveld voor een IBAN dat bij verlaten in groepen van vier toont, met voorcontrole, plus de weergave in groepen.
- **Soort:** kandidaat; eenmalig in `apps/web/src/paginas/IbanVeld.tsx` (boekhouderv3: ../apps/web/src/paginas/IbanVeld.tsx).
- **Bewijs:** IbanVeld bestaat in apps/web (1 gebruiker, BankrekeningenPagina); 10 bestanden met een los IBAN-veld; controleerIban en formatIban in packages/ui/src/iban.ts; web: 2 bronfamilies (eigen telling: 10 bestanden). Lezen: `apps/web/src/paginas/IbanVeld.tsx` (boekhouderv3: ../apps/web/src/paginas/IbanVeld.tsx), [`packages/ui/src/iban.ts`](../packages/ui/src/iban.ts), `apps/web/src/paginas/BankrekeningenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BankrekeningenPagina.tsx), `apps/web/src/paginas/InkoopPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/InkoopPagina.tsx).
- **Huidig gedrag:** Gelezen in IbanVeld.tsx: Invoerveld met autoCapitalize=characters, spellCheck uit; ibanFout(invoer) geeft een Nederlandse foutmelding uit controleerIban; het veld toont zelf geen fout, de aanroeper beslist; de kern controleert opnieuw.
- **Props (voorstel):** waarde, onWaarde, plus InvoerveldProps zonder value/onChange/type; voorstel: fout uit ibanFout bij blur.
- **Vijf toestanden:** leeg; geldig, getoond in groepen van vier; ongeldig controlegetal; weergave met kopieerknop; uitgeschakeld.
- **Responsief:** Volle breedte op 320 px; IBAN in mono, breekt alleen tussen groepen; vanaf sm vaste breedte van ongeveer 34 tekens.
- **Onderscheid:** Onderscheid van maskerveld (btw-id, KvK, BSN) en kopieerknop.
- **Let op:** Geen echt IBAN als voorbeeld; de voorcontrole is geen betaalbevestiging.

#### `invoerraster` — Invoerraster (bewerkbare regels) (HOOG)

- **Wat:** Tabel waarin regels worden ingevoerd en gewijzigd (memoriaal, factuurregels), met regel toevoegen en verwijderen en een totaalregel uit de kern.
- **Soort:** kandidaat.
- **Bewijs:** 18 bestanden met invoervelden in tabelcellen (factuur-, budget-, betaalrunregels); web: 3 bronfamilies (eigen telling: 18 bestanden). Lezen: `apps/web/src/paginas/FactuurPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/FactuurPagina.tsx), `apps/web/src/paginas/BudgetPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BudgetPagina.tsx), `apps/web/src/paginas/BetaalrunPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BetaalrunPagina.tsx), `apps/web/src/paginas/BinnengekomenVerkopenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BinnengekomenVerkopenPagina.tsx).
- **Huidig gedrag:** Per scherm een eigen tabel met Invoerveld of Bedragveld in td; toetsenbordgedrag en foutweergave per plek (niet per bestand gelezen).
- **Props (voorstel):** kolommen ({ sleutel, label, soort, breedte }); regels; onWijzig; onRegelToevoegen; onRegelVerwijderen; fouten? (per cel); totaal? (ReactNode uit de kern).
- **Vijf toestanden:** twee regels; nieuwe lege regel; fout in een cel; regel verwijderd met ongedaan maken; alleen lezen (afgesloten periode).
- **Responsief:** 320 px: elke regel als kaart met de velden onder elkaar (zoals Tabel variant kaarten); vanaf md als raster met vaste kop.
- **Onderscheid:** Onderscheid van tabel en datatabel (alleen weergave) en gegevenslijst (variant 'Inline wijzigen' voor losse velden).
- **Let op:** I1 en I5: bedragen als tekst/decimaal, de totaalregel komt uit de rekenkern en wordt in de demo niet zelf uitgerekend; I4: afgesloten periode is alleen lezen.

#### `documentviewer` — Documentviewer (pdf en beeld) (HOOG)

- **Wat:** Brondocument naast de gegevens bekijken: pdf of afbeelding, met zoomen, draaien en paginanummer.
- **Soort:** kandidaat.
- **Bewijs:** 2 bestanden met een iframe-voorbeeld (loonstrook, medewerkerportaal); InkoopScanPagina toont het scanbeeld los met een pdf-tak; web: 3 bronfamilies; UI-UX §5.4 documentpatroon (eigen telling: 2 bestanden). Lezen: `apps/web/src/paginas/InkoopScanPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/InkoopScanPagina.tsx), `apps/web/src/paginas/SalarisPaginas.tsx` (boekhouderv3: ../apps/web/src/paginas/SalarisPaginas.tsx), `apps/web/src/paginas/medewerkerportaal/PortaalInhoud.tsx` (boekhouderv3: ../apps/web/src/paginas/medewerkerportaal/PortaalInhoud.tsx), `apps/web/src/paginas/DocumentenBijlage.tsx` (boekhouderv3: ../apps/web/src/paginas/DocumentenBijlage.tsx).
- **Huidig gedrag:** InkoopScanPagina.tsx:504 (gelezen): img met max-h-[70vh]; SalarisPaginas.tsx: iframe met srcDoc en sandbox; geen zoom of draaien gezien.
- **Props (voorstel):** bron ({ soort: 'pdf' | 'beeld', url }); titel; zoom?; onDraai?; pagina?.
- **Vijf toestanden:** afbeelding; pdf met twee pagina's; ingezoomd; laden; document kan niet worden getoond (met downloadlink).
- **Responsief:** 320 px: document volle breedte boven de gegevens, zoom met knoppen (geen knijpen verplicht); vanaf lg naast het formulier.
- **Onderscheid:** Onderscheid van bestandstegel (klein), rapportcontainer (eigen opmaak) en lijst-detail (de indeling).
- **Let op:** OCR-regel (§0.4): een gemarkeerd bedrag moet letterlijk in de tekst staan; de viewer toont, hij rekent of leest niets. Geen echte bon als voorbeeld.

#### `lijst-detail` — Lijst-detailweergave (HOOG)

- **Wat:** Indeling met een lijst (mutaties, scans) en het detail van het gekozen item ernaast; op een telefoon het detail als eigen scherm.
- **Soort:** kandidaat.
- **Bewijs:** InkoopScanPagina (lg:grid-cols-2) en BankMutatiesPagina met BankMutatieDetails volgen het patroon; niet met een betrouwbaar patroon geteld; web: 3 bronfamilies. Lezen: `apps/web/src/paginas/InkoopScanPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/InkoopScanPagina.tsx), `apps/web/src/paginas/BankMutatiesPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BankMutatiesPagina.tsx), `apps/web/src/paginas/BankMutatieDetails.tsx` (boekhouderv3: ../apps/web/src/paginas/BankMutatieDetails.tsx), `apps/web/src/paginas/MeldingenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/MeldingenPagina.tsx).
- **Huidig gedrag:** Elke pagina kiest een eigen raster; MeldingenPagina gebruikt aria-current voor het gekozen item (1 bestand gevonden).
- **Props (voorstel):** lijst (ReactNode); detail (ReactNode | null); leegDetail?; onTerug? (telefoon); label.
- **Vijf toestanden:** niets gekozen (leeg detail); item gekozen; detail laden; telefoon: detail als eigen scherm met terug; lijst leeg.
- **Responsief:** 320 px tot md: één kolom, detail vervangt de lijst met een terugknop; vanaf lg twee kolommen (lijst ongeveer 40%).
- **Onderscheid:** Onderscheid van dialoog variant 'Zijpaneel' (over de inhoud) en documentviewer (de inhoud van het detail).
- **Let op:** Focus gaat bij kiezen naar het detail en bij terug naar het item; geen boeking zonder menselijk akkoord (I6).

#### `ai-label` — AI-herkomstlabel (HOOG)

- **Wat:** Klein label bij een veld, regel of concept dat zegt dat de waarde door AI of een AI-client is voorgesteld, met herkomst.
- **Soort:** kandidaat.
- **Bewijs:** Nieuw patroon uit de markt: alleen AiTaakKnop.tsx noemt 'Voorstel van AI' buiten packages/ui; web: 1 bronfamilie; I6 en de MCP-uitzondering op I5 vragen dat een concept toont dat een waarde van AI komt. Lezen: [`packages/ui/src/componenten/AiToverknop.tsx`](../packages/ui/src/componenten/AiToverknop.tsx), `apps/web/src/paginas/AiTaakKnop.tsx` (boekhouderv3: ../apps/web/src/paginas/AiTaakKnop.tsx), `ai/AGENTEN.md` (boekhouderv3: ../ai/AGENTEN.md).
- **Huidig gedrag:** AiVoorstel toont herkomst in het voorstelvlak; na overnemen is er geen gedeelde markering gevonden.
- **Props (voorstel):** herkomst (bijvoorbeeld 'Lokaal model' of 'AI-client via MCP'); soort? ('ai' | 'mcp'); uitleg?.
- **Vijf toestanden:** bij een veld; bij een conceptregel; met herkomst in een tooltip; na menselijke wijziging (label weg of 'aangepast'); in een tabelcel.
- **Responsief:** Inline naast het label; op 320 px onder het veld; nooit alleen een pictogram (tekst 'AI').
- **Onderscheid:** Onderscheid van ai-voorstel (het beoordelingsvlak), statuslabel (status) en chip.
- **Let op:** I5-I7: het label maakt niets definitief, boekt niet en verzendt niet; een MCP-bedrag wordt alleen getoond als door de kern gecontroleerd concept.

#### `controleoverzicht` — Controleoverzicht vóór verzenden (HOOG)

- **Wat:** Overzicht van precies wat wordt verzonden (aangifte, factuur, deponering) met wijzig-links per blok, de uitkomst van de controles en de bevestiging door een mens.
- **Soort:** kandidaat.
- **Bewijs:** BtwIndienen.tsx heeft een eigen stap 'Controleren en indienen' (I7); niet geteld; web: 1 bronfamilie; I7 en I9. Lezen: `apps/web/src/paginas/BtwIndienen.tsx` (boekhouderv3: ../apps/web/src/paginas/BtwIndienen.tsx), `apps/web/src/paginas/BtwVoorbereidingAi.tsx` (boekhouderv3: ../apps/web/src/paginas/BtwVoorbereidingAi.tsx), `data/belasting/btw-controlepunten.csv` (boekhouderv3: ../data/belasting/btw-controlepunten.csv).
- **Huidig gedrag:** BtwIndienen.tsx (kopcommentaar gelezen): stap 'Controleren en indienen'; verder niet gelezen. BriefDocument heeft een variant 'Verzenden vraagt bevestiging'.
- **Props (voorstel):** blokken ({ titel, inhoud, onWijzig? }[]); controles ({ uitkomst, tekst }[]); bevestigTekst; onBevestig; bezig?; fout?.
- **Vijf toestanden:** alles in orde, wacht op bevestiging; controle met waarschuwing; blokkerende controle (knop uit); bezig met verzenden; verzonden met kenmerk.
- **Responsief:** 320 px: blokken onder elkaar, wijzig-link per blok rechts boven; bevestigknop volle breedte onderaan; desktop maximaal 65 tekens breed tekst.
- **Onderscheid:** Onderscheid van gegevenslijst (geen bevestiging), actiedialoog (korte vraag) en briefdocument.
- **Let op:** I7: verzenden is altijd menselijk; I8 en I9 blokkeren bij afwijking; de demo verzendt niets en noemt geen echte rubriekbedragen.

#### `onbekend-waarde` — Weergave van een onbekende of ontbrekende waarde (HOOG)

- **Wat:** Eén herkenbare weergave voor een waarde die ontbreekt of niet is vastgesteld, met uitleg waarom.
- **Soort:** kandidaat.
- **Bewijs:** 58 bestanden tonen 'Onbekend' of een streepje als terugval; web: 1 bronfamilie; CLAUDE.md §6.1 punt 4 en G3 (eigen telling: 58 bestanden). Lezen: `apps/web/src/paginas/KasPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/KasPagina.tsx), `apps/web/src/paginas/VasteActivaPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/VasteActivaPagina.tsx), `apps/web/src/gemeenschap/ActieKaart.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/ActieKaart.tsx), `apps/mobiel/src/Diagnostiek.tsx` (boekhouderv3: ../apps/mobiel/src/Diagnostiek.tsx).
- **Huidig gedrag:** Elke plek kiest zelf: 'Onbekend', '—' of een lege cel; een streepje wordt door een schermlezer als 'streepje' of niet voorgelezen.
- **Props (voorstel):** soort ('onbekend' | 'leeg' | 'geen-recht'); uitleg?; inline?.
- **Vijf toestanden:** onbekend met uitleg; leeg (niet ingevuld); geen recht om te zien; in een tabelcel; in een kerncijfer.
- **Responsief:** Inline; in tabellen rechts uitgelijnd waar een bedrag zou staan; uitleg in een tooltip of 'meer…'.
- **Onderscheid:** Onderscheid van toestanden (lege toestand van een hele lijst) en statuslabel.
- **Let op:** G3: onbekend wordt nooit als 0 of als geslaagd getoond. Het patroon is ruis.

#### `sla-over-link` — Sla-over-link (naar de inhoud) (HOOG)

- **Wat:** Link die bij de eerste Tab verschijnt en naar de hoofdinhoud springt.
- **Soort:** kandidaat.
- **Bewijs:** 3 bestanden bouwen hem los (App.tsx, Frame.tsx, ChatShell.tsx); web: 1 bronfamilie; WCAG 2.4.1 (eigen telling: 3 bestanden). Lezen: `apps/web/src/app/Frame.tsx` (boekhouderv3: ../apps/web/src/app/Frame.tsx), `apps/web/src/app/App.tsx` (boekhouderv3: ../apps/web/src/app/App.tsx), `apps/web/src/gemeenschap/ChatShell.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/ChatShell.tsx).
- **Huidig gedrag:** sr-only met focus:not-sr-only per plek (uit de grep; niet elk bestand gelezen).
- **Props (voorstel):** doel? ('#hoofdinhoud'); label? ('Naar de inhoud').
- **Vijf toestanden:** verborgen; zichtbaar bij focus; na activeren: focus op de inhoud; twee links (inhoud en navigatie); in het donkere thema.
- **Responsief:** Altijd linksboven over de bovenbalk; op 320 px volle breedte van de kop; 44 px hoog.
- **Onderscheid:** Onderscheid van koppeling (gewone link) en bovenbalk.
- **Let op:** Het doel moet tabIndex=-1 hebben, anders gaat de focus niet mee.

#### `pictogramknop` — Pictogramknop (knop zonder zichtbare tekst) (MIDDEL)

- **Wat:** Knop met alleen een pictogram en een verplichte toegankelijke naam (sluiten, omhoog, omlaag, verwijderen, menu).
- **Soort:** kandidaat.
- **Bewijs:** 20 bestanden met een kale button met alleen een pictogram (web en mobiel); web 'icoonknop' in 4 bronfamilies (eigen telling: 20 bestanden). Lezen: `apps/web/src/app/Frame.tsx` (boekhouderv3: ../apps/web/src/app/Frame.tsx), `apps/web/src/app/MenuAanpassen.tsx` (boekhouderv3: ../apps/web/src/app/MenuAanpassen.tsx), `apps/web/src/app/frame/Bovenbalk.tsx` (boekhouderv3: ../apps/web/src/app/frame/Bovenbalk.tsx), `apps/mobiel/src/Meer.tsx` (boekhouderv3: ../apps/mobiel/src/Meer.tsx).
- **Huidig gedrag:** Volgens het codedeel: aria-label en title met dezelfde tekst, pictogram aria-hidden, 44 px; focusring wisselt per plek.
- **Props (voorstel):** label (verplicht, wordt aria-label en tooltip); icoon; variant? ('tekst' | 'secundair' | 'gevaar'); grootte? ('normaal' | 'compact'); plus button-props (aria-expanded, aria-pressed, disabled).
- **Vijf toestanden:** normaal; hover met tooltip; focus met zichtbare ring; uitgeschakeld; ingedrukt of uitgeklapt.
- **Responsief:** Altijd minstens 44 x 44 px; compact 36 px alleen bij pointer: fine; tooltip alleen bij hover en focus.
- **Onderscheid:** Onderscheid van knop (met tekst), hulpknop (vaste vraagteken-knop) en knoppengroep variant 'Icoon met uitklappend label'.
- **Let op:** Een pictogramknop voor verwijderen of verzenden vraagt dezelfde bevestiging als een gewone knop (I7).

#### `sectiekop-met-acties` — Sectiekop met acties of status rechts (MIDDEL)

- **Wat:** Kop van een sectie binnen een pagina met rechts een status, telling of knop.
- **Soort:** kandidaat; eenmalig in `apps/web/src/paginas/controle/Acc60Gedeeld.tsx` (boekhouderv3: ../apps/web/src/paginas/controle/Acc60Gedeeld.tsx).
- **Bewijs:** 41 bestanden met een h2-h4 links en rechts een status of knop in een justify-between-rij; lokale Kop in Acc60Gedeeld.tsx (eigen telling: 41 bestanden). Lezen: `apps/web/src/paginas/controle/Acc60Gedeeld.tsx` (boekhouderv3: ../apps/web/src/paginas/controle/Acc60Gedeeld.tsx), `apps/web/src/paginas/medewerkerportaal/PortaalInhoud.tsx` (boekhouderv3: ../apps/web/src/paginas/medewerkerportaal/PortaalInhoud.tsx), `apps/web/src/gemeenschap/AdminPage.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/AdminPage.tsx), `apps/web/src/app/IkWil.tsx` (boekhouderv3: ../apps/web/src/app/IkWil.tsx).
- **Huidig gedrag:** Alleen opmaak; kopniveau vast per plek; aria-labelledby op de section meestal niet. Een deel van de treffers is een kaartkop (niet gescheiden).
- **Props (voorstel):** titel; niveau? (2 | 3 | 4); rechts?; ondertitel?; id? (voor aria-labelledby).
- **Vijf toestanden:** alleen titel; met statuslabel rechts; met knop rechts; met telling; lange titel naast acties.
- **Responsief:** 320 px: acties onder de titel (flex-wrap); vanaf sm naast elkaar, acties rechts.
- **Onderscheid:** Onderscheid van paginakop (de paginatitel), kaart (kaartkop) en kop (alleen typografie).
- **Let op:** Kopniveaus volgen de pagina-opbouw; geen h2 kiezen om de maat.

#### `tijdveld` — Tijdveld (MIDDEL)

- **Wat:** Invoer van een tijdstip (uu:mm) met vaste 24-uursnotatie.
- **Soort:** kandidaat.
- **Bewijs:** 5 bestanden met een native type=time (Boekhoudbot, geplande AI-taken, meldingsinstellingen, mobiel); web: 5 bronfamilies (eigen telling: 5 bestanden). Lezen: `apps/web/src/paginas/GeplandeAiTakenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/GeplandeAiTakenPagina.tsx), `apps/web/src/paginas/MeldingsinstellingenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/MeldingsinstellingenPagina.tsx), `apps/web/src/paginas/BoekhoudbotPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BoekhoudbotPagina.tsx), `apps/mobiel/src/Instellingen.tsx` (boekhouderv3: ../apps/mobiel/src/Instellingen.tsx).
- **Huidig gedrag:** Native type=time; de weergave hangt af van de browser (niet waargenomen).
- **Props (voorstel):** label; waarde ('uu:mm'); onWijzig; min?; max?; stap?; hulptekst?; fout?.
- **Vijf toestanden:** leeg; ingevuld 09:30; ongeldige tijd; buiten bereik; uitgeschakeld.
- **Responsief:** Zoals datumveld: volle breedte op 320 px, smal (ongeveer 8 tekens) vanaf sm.
- **Onderscheid:** Onderscheid van datumveld en getalveld variant 'Uren en minuten' (duur, geen tijdstip).
- **Let op:** Altijd 24-uursnotatie (I10); geen AM/PM.

#### `tagveld` — Tagveld (meerdere waarden typen als chips) (MIDDEL)

- **Wat:** Invoer waarin de gebruiker meerdere vrije waarden typt (e-mailadressen, kenmerken) die chips worden.
- **Soort:** kandidaat; eenmalig in `apps/web/src/paginas/dossier/OntvangerChips.tsx` (boekhouderv3: ../apps/web/src/paginas/dossier/OntvangerChips.tsx).
- **Bewijs:** OntvangerChips (dossier) bestaat eenmalig en wordt in 2 bestanden gebruikt; web: 4 bronfamilies. Lezen: `apps/web/src/paginas/dossier/OntvangerChips.tsx` (boekhouderv3: ../apps/web/src/paginas/dossier/OntvangerChips.tsx), `apps/web/src/paginas/dossier/DossierSamensteller.tsx` (boekhouderv3: ../apps/web/src/paginas/dossier/DossierSamensteller.tsx), `apps/web/src/paginas/dossier/DossierDetail.tsx` (boekhouderv3: ../apps/web/src/paginas/dossier/DossierDetail.tsx).
- **Huidig gedrag:** Gelezen: Enter, komma of puntkomma maakt een chip, plakken van een lijst splitst, dubbel adres wordt samengevoegd, ongeldig adres blijft in het veld met melding; maximum via max.
- **Props (voorstel):** label, waarden, onChange, max, hulptekst?, fout?, disabled?.
- **Vijf toestanden:** leeg; drie chips; ongeldige invoer blijft staan met fout; maximum bereikt; uitgeschakeld.
- **Responsief:** Chips lopen door op meerdere regels; op 320 px de invoer op een eigen regel onder de chips; verwijderknop per chip 44 px.
- **Onderscheid:** Onderscheid van keuzelijst variant 'Meervoudig met chips' en zoekkeuze variant 'Gekozen als token' (kiezen uit een lijst) en chip (alleen weergave).
- **Let op:** Verzenden naar de ontvangers blijft een aparte, bevestigde handeling (I7).

#### `schermvullende-kaartpagina` — Schermvullende kaartpagina (aanmelden, vergrendeld, fout) (MIDDEL)

- **Wat:** Pagina zonder frame met één gecentreerde kaart: aanmelden, vergrendeld scherm, foutgrens, werkwijze kiezen.
- **Soort:** kandidaat.
- **Bewijs:** 8 bestanden met een main over het hele scherm en een gecentreerde kaart; web 'aanmeldformulier' (3) en 'foutpagina' (2) samengevoegd; Blade: blade-eenkaartpagina-hub (eigen telling: 8 bestanden). Lezen: `apps/web/src/app/App.tsx` (boekhouderv3: ../apps/web/src/app/App.tsx), `apps/web/src/app/Foutgrens.tsx` (boekhouderv3: ../apps/web/src/app/Foutgrens.tsx), `apps/web/src/paginas/KiesWerkwijze.tsx` (boekhouderv3: ../apps/web/src/paginas/KiesWerkwijze.tsx), `apps/web/src/paginas/Gebruiksmelding.tsx` (boekhouderv3: ../apps/web/src/paginas/Gebruiksmelding.tsx).
- **Huidig gedrag:** Elke plek bouwt de omhulling zelf (main, min-h-screen, p-6, Kaart max-w-md of -2xl); geen sla-over-link.
- **Props (voorstel):** breedte? ('smal' | 'breed'); titel; children; merk?; vastThema?.
- **Vijf toestanden:** aanmelden; vergrendeld; foutgrens met opnieuw laden; laden; brede kaart (werkwijze kiezen).
- **Responsief:** 320 px: p-4, kaart volle breedte zonder schaduw; vanaf sm gecentreerd met max-w-md; desktop verticaal gecentreerd; inhoud scrollt als de kaart hoger is.
- **Onderscheid:** Onderscheid van kaart (de kaart zelf) en dialoog (over een pagina). Blade-vorm: blade-eenkaartpagina-hub.
- **Let op:** Aanmelden toont geen eigen beveiligingsgedrag: wachtwoordveld en codeveld uit packages/ui gebruiken.

#### `qr-code` — QR-code met alternatieve tekst (MIDDEL)

- **Wat:** QR-code voor koppelen of TOTP-inschrijving: zwart op wit, stille zone, alternatieve tekst en de code ook als tekst.
- **Soort:** kandidaat; eenmalig in `apps/web/src/paginas/medewerkerportaal/QrCode.tsx` (boekhouderv3: ../apps/web/src/paginas/medewerkerportaal/QrCode.tsx).
- **Bewijs:** 9 bestanden; QrCode (medewerkerportaal) en img-varianten in ToegangWizard, BeveiligingPagina en TelefoonKoppelenPagina; web: 1 bronfamilie (MIDDEL) (eigen telling: 9 bestanden). Lezen: `apps/web/src/paginas/medewerkerportaal/QrCode.tsx` (boekhouderv3: ../apps/web/src/paginas/medewerkerportaal/QrCode.tsx), `apps/web/src/paginas/TelefoonKoppelenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/TelefoonKoppelenPagina.tsx), `apps/web/src/paginas/BeveiligingPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/BeveiligingPagina.tsx), `apps/web/src/paginas/ToegangWizard.tsx` (boekhouderv3: ../apps/web/src/paginas/ToegangWizard.tsx).
- **Huidig gedrag:** Volgens het codedeel: QrCode maakt een SVG met qrcode-generator, stille zone van vier modules, role=img met alt; geeft null als de tekst niet past (geen melding).
- **Props (voorstel):** waarde; alt; grootte?; bijschrift?; handmatig? (tekst om over te typen).
- **Vijf toestanden:** code; met bijschrift en handmatige code; te lange waarde (melding); donker thema (blijft zwart op wit); verlopen koppelcode.
- **Responsief:** Vierkant, maximaal 240 px op 320 px breedte met stille zone; desktop 200-240 px.
- **Onderscheid:** Onderscheid van codetekst (de handmatige code) en kopieerknop.
- **Let op:** Geen echte koppelcode of TOTP-geheim als voorbeeld; de mobiele app boekt niets.

#### `pictogram` — Pictogram (maat en toegankelijkheid) (MIDDEL)

- **Wat:** Pictogram met vaste maten (16, 18, 20, 24) en een vaste regel: decoratief aria-hidden, betekenisdragend met label.
- **Soort:** kandidaat.
- **Bewijs:** 464 bestanden importeren lucide-react direct met een eigen size; Blade: drie pictogramsystemen (blade-pictogram, 45 bestanden); web: 8 bronfamilies (eigen telling: 464 bestanden). Lezen: `apps/web/src/app/frame/Bovenbalk.tsx` (boekhouderv3: ../apps/web/src/app/frame/Bovenbalk.tsx), [`packages/ui/src/componenten/Knop.tsx`](../packages/ui/src/componenten/Knop.tsx), `server/chat/resources/views/beheer/partials/icoon.blade.php` (boekhouderv3: ../server/chat/resources/views/beheer/partials/icoon.blade.php).
- **Huidig gedrag:** lucide-react met size={12..24} per plek; aria-hidden meestal gezet (niet overal nagelopen).
- **Props (voorstel):** naam of component; maat? (16 | 18 | 20 | 24); label? (zonder label aria-hidden).
- **Vijf toestanden:** decoratief naast tekst; betekenisdragend met label; klein (16); standaard (20); in een statuskleur.
- **Responsief:** Vaste maat in px, schaalt niet met de viewport; in knoppen blijft het aanraakdoel 44 px.
- **Onderscheid:** Onderscheid van pictogramknop (bedienbaar) en lijst/kaart (pictogramvlak).
- **Let op:** Patroon is ruis (lucide is de huidige standaard). Geen merk- of productlogo's als pictogram.

### 8.6 Afgevallen of uitgesteld

De kandidaten met *Sectie nu: nee* in §8.3 staan in het JSON-bestand met `"inCatalogus": false` en een `reden`.
Samengevat:

| Reden | Kandidaten |
|---|---|
| gedekt | `actiefout-melding`, `laadfout-appfout`, `uitlegregel`, `afdrukknop`, `meerregelige-tekst`, `navigatierij`, `filterpaneel`, `reactiebalk`, `antwoordbalk`, `pictogramtegel`, `bulkactiebalk`, `resultaatscherm`, `foutenoverzicht`, `onderbalk-navigatie`, `verschilweergave`, `formulierindeling`, `popover`, `werkbalk`, `datumdelen`, `persoonskaart`, `sorteerlijst`, `sparkline`, `gesplitste-knop`, `markering`, `meerkeuzelijst`, `overloopmenu`, `rondleiding`, `alleen-lezen-veld`, `inline-laden`, `reactie`, `ter-plaatse-bewerken`, `terug-link`, `zwevende-actieknop`, `exportknop`, `klikbare-kaart`, `staaflijst`, `tekenteller`, `trek-om-te-verversen`, `verplicht-aanduiding` |
| Blade-vorm | `blade-codeveld-verse-code`, `blade-bevestiging-gevoelige-handeling`, `blade-statuslabel`, `blade-pictogram`, `blade-datumweergave`, `blade-bedrag`, `blade-paginakop-hub`, `blade-eenkaartpagina-hub` |
| later | `genummerde-stapsectie`, `vingerafdruk-blok`, `kalender`, `opgemaakte-tekst`, `opmaakeditor`, `contextmenu`, `inhoudsopgave`, `menubalk`, `bulletdiagram`, `gebruikersmenu`, `staafdiagram-gestapeld`, `instellingenrij`, `knoplink`, `telefoonveld`, `verdeelbalk`, `boomkeuze`, `voorwaardenbouwer`, `afbeelding`, `schuifregelaar`, `carrousel`, `lijstvak`, `voortgangsring`, `avatargroep`, `drukbaar`, `rasterweergave`, `stapinvoer`, `stipbadge`, `navigatiemenu`, `productwisselaar`, `letterindex`, `sluitknop`, `titelbalk` |
| niet nu | `klad-status`, `blade-mailbouwstenen`, `paginasjabloon`, `focusring`, `grote-lijst`, `orientatiepunten`, `camera-opname`, `codescanner` |

Per kandidaat:

| id | Reden |
|---|---|
| `actiefout-melding` | gedekt: de weergave is Melding (catalogussectie melding met de varianten 'Opnieuw proberen' en 'Foutcode kopiëren'; prop foutcode bestaat). Het werk is een dunne AppFout-omhulling in apps/web naast LaadFout en adoptie, geen nieuwe sectie. |
| `laadfout-appfout` | gedekt: toestanden heeft 'Geen toegang met slot' en 'Fout met opnieuw proberen'; LaadFout bestaat. Opruimen van de vier varianten is adoptie. |
| `uitlegregel` | gedekt: gedempte kleine tekst valt onder kop (Kop en tekst) en de hulptekst van invoerveld; een pictogram ervoor is een prop van Tekst, geen eigen sectie. Later opnieuw bekijken als Tekst wordt gebouwd. |
| `afdrukknop` | gedekt: TabelWerkbalk heeft de prop afdrukken (Tabelhulp.tsx) en Knop met icoon dekt de knop; een prop of hulpfunctie, geen eigen weergave. |
| `klad-status` | niet nu: bestaat eenmalig en is niet los nagebouwd (richtlijn niet gehaald); bewaarstatus is ook variant van formuliervoet, bovenbalk en statusbalk. Verhuizen naar packages/ui later; de herstelknoppen van 36 px halen de aanraakmaat niet (bevinding). |
| `meerregelige-tekst` | gedekt: kop (Kop en tekst) breekt al af met overflow-wrap:anywhere; het behouden van regeleinden is een prop van Tekst. |
| `navigatierij` | gedekt: lijst (itemlijst met pictogramvlak, titel, omschrijving, meta en actie); de mobiele app heeft eigen basiscomponenten (open punt ronde 1). |
| `filterpaneel` | gedekt: TabelWerkbalk (filters, Filters-knop met teller, kolomkeuze) en tabelhulp-varianten 'Filterpaneel vouwt open' en 'Filterteller rolt mee'. Adoptie buiten tabellen; Escape en klik-buiten ontbreken in de losse versies (bevinding van het codedeel). |
| `genummerde-stapsectie` | later: LAAG, één domein; mogelijk een variant van stapper. |
| `vingerafdruk-blok` | later: LAAG; samenvoegen van de twee versies is opruimwerk. |
| `reactiebalk` | gedekt: chatbericht variant 'Reacties die opveren'; het duplicaat opruimen en pijltjestoetsen toevoegen is een bevinding. |
| `antwoordbalk` | gedekt: chatbericht variant 'Citaat springt naar het origineel'; de harde tekst is een I10-bevinding. |
| `pictogramtegel` | gedekt: Kaart (prop icoonvlak) en het pictogramvlak van lijst. |
| `blade-codeveld-verse-code` | Blade-vorm van codeveld. |
| `blade-bevestiging-gevoelige-handeling` | Blade-vorm van actiedialoog (met de verse code van codeveld). |
| `blade-statuslabel` | Blade-vorm van statuslabel (bestaande catalogussectie). |
| `blade-pictogram` | Blade-vorm van pictogram. |
| `blade-datumweergave` | Blade-vorm van datumweergave. |
| `blade-bedrag` | Blade-vorm van bedrag (bestaande catalogussectie). |
| `blade-paginakop-hub` | Blade-vorm van paginakop (bestaande catalogussectie). |
| `blade-eenkaartpagina-hub` | Blade-vorm van schermvullende-kaartpagina. |
| `blade-mailbouwstenen` | niet nu: e-mail heeft geen React-tegenhanger in de catalogus en de twee servers delen geen bestanden; LAAG. |
| `bulkactiebalk` | gedekt: selectievakje variant 'Selectie met som' (kopvakje, teller, totaal, knop uit zonder selectie) en datatabel variant 'Selectie met lopende som'. |
| `resultaatscherm` | gedekt: toestanden 'Gelukt' en wizard 'Voltooien met bevestiging'; het kenmerk na indienen hoort in controleoverzicht (toestand 'verzonden met kenmerk'). |
| `foutenoverzicht` | gedekt: veldfout variant 'Samenvatting met sprong' (fouten als links boven het formulier). |
| `onderbalk-navigatie` | gedekt: zijmenu variant 'Telefoon: onderbalk met glijder' en knoppengroep variant 'Onderbalk op de telefoon'. |
| `verschilweergave` | gedekt: revisiehistorie varianten 'Onthullend verschil' en 'Naast elkaar vergelijken'; akkoord of afwijzen zit in ai-voorstel. |
| `formulierindeling` | gedekt: veldgroep, invoerveld (label boven het veld) en formuliervoet; de kolomindeling valt onder raster (ronde 1, bewust niet nu). |
| `kalender` | later: nieuw patroon uit de markt; wacht op het besluit of Datumveld een kalenderpopover krijgt (ronde 1, open punt 2). |
| `popover` | gedekt: tooltip (uitlegpopover, toggletip), menu en tabelhulp (kolomkeuze, filterpaneel). |
| `opgemaakte-tekst` | later: geen los bouwsel gevonden; hulp (HulpPaneel) toont de handleiding. Eerst nagaan hoe de handleiding wordt opgemaakt. |
| `opmaakeditor` | later: nieuw patroon uit de markt; welke opmaak een factuurtekst of e-mail mag hebben is niet vastgelegd (besluit nodig, G4). |
| `paginasjabloon` | niet nu: overlapt raster (ronde 1, paginacontainer, bewust niet nu); lijst-detail en schermvullende-kaartpagina dekken de twee concrete sjablonen. |
| `werkbalk` | gedekt: TabelWerkbalk (tabelhulp) en knoppengroep; te weinig losse bouwsels. |
| `datumdelen` | gedekt: Datumveld is al een getypte datum zonder kalender (dd-mm-jjjj), wat het doel van losse delen dekt. |
| `focusring` | niet nu: geen component maar een token (focus-visible:outline-secondary in packages/ui); de wisselende focusstijl is een bevinding. |
| `persoonskaart` | gedekt: avatar variant 'Profielkaart'. |
| `sorteerlijst` | gedekt: sleepzones variant 'Volgorde met het toetsenbord' en takenlijst variant 'Volgorde aanpassen'. |
| `sparkline` | gedekt: kaart variant 'Scannende rand met sparkline' en grafiek variant 'Kerncijfer met sparkline'. |
| `contextmenu` | later: nieuw patroon uit de markt, 3 bronfamilies; menu variant 'Rijmenu met verankering' dekt de knopvorm. |
| `gesplitste-knop` | gedekt: knoppengroep variant 'Gesplitste knop met zacht menu'. |
| `inhoudsopgave` | later: nieuw patroon uit de markt; kop variant 'Ankerlink bij de kop' dekt een deel. |
| `markering` | gedekt: tabelhulp 'Zoekterm zonder resultaat', keuzelijst 'Zoekbaar met markering' en zijmenu 'Zoeken met markering'. |
| `meerkeuzelijst` | gedekt: keuzelijst (MeervoudigeKeuzelijst en variant 'Meervoudig met chips'). |
| `menubalk` | later: eenmalig, niet los nagebouwd; menu dekt het uitklapdeel. |
| `overloopmenu` | gedekt: menu en tabbladen variant 'Scrollbaar met zachte randen'; 1 bestand. |
| `rondleiding` | gedekt: tipprompt variant 'Tip met pijl' en 'Zwevende tip'. |
| `alleen-lezen-veld` | gedekt: getalveld variant 'Berekend en alleen-lezen' en gegevenslijst; readOnly gaat door op Invoerveld. Of het overal gelijk oogt is niet nagegaan. |
| `bulletdiagram` | later: 2 bronfamilies; niet nagegaan of Grafiek dit kan. |
| `gebruikersmenu` | later: menu en bovenbalk dekken de vorm; 1 bestand. |
| `staafdiagram-gestapeld` | later: een uitbreiding van Grafiek, geen eigen sectie; of Grafiek het kan is niet nagegaan. |
| `grote-lijst` | niet nu: §3.4 vraagt eerst een meting. |
| `inline-laden` | gedekt: Knop bezig en knop variant 'Bezig en opgeslagen'; laadindicator variant 'Knop die meebeweegt'. |
| `instellingenrij` | later: 2 bestanden; schakelaar variant 'Hoofdschakelaar met groep' dekt een deel. |
| `knoplink` | later: koppeling variant 'Magneetknop' en 'Linktegel' dekken een deel; 1 bestand. |
| `orientatiepunten` | niet nu: geen zichtbaar component; regel voor de schil (zijmenu, bovenbalk, statusbalk). |
| `reactie` | gedekt: chatbericht en tijdlijn. |
| `telefoonveld` | later: 4 bestanden (onder de grens van vijf); invoerveld met type=tel. |
| `ter-plaatse-bewerken` | gedekt: gegevenslijst variant 'Inline wijzigen'; voor regels in een tabel: invoerraster. |
| `terug-link` | gedekt: Paginakop heeft terug en variant 'Terug-link en binnenschuivende titel'; broodkruimels variant 'Terugbalk telefoon'. |
| `verdeelbalk` | later: nieuw patroon uit de markt; lijst-detail eerst met vaste kolommen. |
| `zwevende-actieknop` | gedekt: menu variant 'Telefoon: snelmenu uit de plusknop'. |
| `boomkeuze` | later: volgt op boomweergave. |
| `camera-opname` | niet nu: de documentscanner van de mobiele app is native (ML Kit); bestandskiezer dekt de webvorm. |
| `codescanner` | niet nu: native in de mobiele app (§0.4 rij Mobiele metgezel). |
| `exportknop` | gedekt: TabelWerkbalk heeft onExporteren en exporteerLabel (Tabelhulp.tsx); verder Knop met icoon. |
| `klikbare-kaart` | gedekt: kaart variant 'Klikbare kaart' (één link, één focusstaat). |
| `staaflijst` | gedekt: grafiek variant 'Horizontale balken met bedragen'. |
| `tekenteller` | gedekt: invoerveld variant 'Tekenteller'. |
| `trek-om-te-verversen` | gedekt: laadindicator variant 'Trek om te vernieuwen'. |
| `verplicht-aanduiding` | gedekt: Invoerveld prop labelMeta. |
| `voorwaardenbouwer` | later: 1 bronfamilie, 2 bestanden. |
| `afbeelding` | later: LAAG; weinig beeld in de app; logo's en bonnen hebben eigen elementen. |
| `schuifregelaar` | later: LAAG; bedragen en percentages worden exact getypt (I1). |
| `carrousel` | later: LAAG; BannerCarrousel bestaat (koppeling onder bannerkaart); carrousels verbergen inhoud. |
| `lijstvak` | later: LAAG; keuzelijst en zoekkeuze dekken de praktijk. |
| `voortgangsring` | later: LAAG; voortgangsbalk en de ringvarianten van percentage dekken dit. |
| `avatargroep` | later: LAAG; avatar variant 'Waaier'. |
| `drukbaar` | later: LAAG; bouwsteen voor componentbouwers, geen zichtbaar patroon. |
| `rasterweergave` | later: LAAG; lijst en tabel volstaan. |
| `stapinvoer` | later: LAAG; getalveld variant 'Pijltoetsen met tik'. |
| `stipbadge` | later: LAAG; teller dekt de meeste gevallen. |
| `navigatiemenu` | later: LAAG; alleen de publieke website (Blade). |
| `productwisselaar` | later: LAAG; er is één app. |
| `letterindex` | later: LAAG; zoeken dekt dit. |
| `sluitknop` | later: LAAG; zit in Dialoog en Melding; pictogramknop dekt de losse vorm. |
| `titelbalk` | later: LAAG; niet vastgesteld dat de desktop een eigen titelbalk krijgt. |

Elementen van het webdeel zonder voorgesteld id (alleen ter volledigheid):

| Relevantie | Element | Bronfamilies | Reden |
|---|---|---|---|
| LAAG | Citaat | 4 | alleen website en handleiding; kop heeft een citaatstijl |
| LAAG | Visueel verborgen | 4 | hulpklasse sr-only |
| LAAG | Datum-en-tijdkiezer | 3 | datumveld plus tijdveld |
| LAAG | Figuur met bijschrift | 3 | vooral handleiding en website |
| LAAG | Hoverkaart | 3 | niet bruikbaar met aanraking en toetsenbord zonder extra werk |
| LAAG | Scrollgebied | 3 | TabelScroller dekt tabellen |
| LAAG | Video en mediaweergave | 3 | hoogstens instructievideo's |
| LAAG | Vlakdiagram | 3 | lijngrafiek volstaat |
| LAAG | Warmtekaart, spreiding, radar en andere diagrammen | 3 | geen eis in FD §10 |
| LAAG | Afkorting | 2 | begrippen via tooltip |
| LAAG | Combinatiediagram | 2 | niet gevraagd |
| LAAG | Logo | 2 | BriefDocument heeft een logo-prop (volgens het webdeel) |
| LAAG | Pen-invoer (handtekening) | 2 | geen besluit |
| LAAG | Vastgepind element | 2 | FormulierVoet en tabelkoppen regelen dit |
| LAAG | Aanwezigheidsstatus, emojikiezer, microfoon, zwevend venster | 1 | alleen Hub of Experthulp |
| LAAG | Agenda en planner, kandelaargrafiek, feedback vragen | 1 | geen eis |
| LAAG | Cookiebanner, paginavoet | 1 | alleen de publieke website |
| LAAG | Meerregelige gegevens, onderbrekingspagina, tekst afkappen | 1 | gegevenslijst, dialoog en melding, hulpklasse |
| LAAG | Navigatievoortgangsbalk, vastgezette hulpbalk | 1 | skeletten en statusbalk dekken dit |
| LAAG | Trapsgewijze keuze, uitgeschakelde toestand, veldstatus, veeggebaar | 1 | boomkeuze, per component, veldfout; veeggebaar riskant zonder bevestiging |
| ONBEKEND | shadcn-namen zonder omschrijving (Marker, Trace, Questionnaire) | 1 | geen omschrijving en geen broncontrole (G3) |
| NIET VAN TOEPASSING | Fundamenten (vorm, verheffing, witruimte, beweging, kleur, thema, toegankelijkheid, schrijfwijzer) | 5 | ontwerpsysteem, geen component |
| NIET VAN TOEPASSING | Webweergave, portaal, provider, hulpklassen, beeldverhouding | 5 | geen zichtbaar component |
| NIET VAN TOEPASSING | Gantt, netwerk, organigram, kaarten, woordenwolk, Power BI-tegel | 4 | buiten de functionele scope |
| NIET VAN TOEPASSING | Hero, jumbotron, masonry, winkelonderdelen, taalnavigatie | 2 | alleen website, geen kaartbetalingen, alleen Nederlands (I10) |
| NIET VAN TOEPASSING | Zwevend label, rollend getal, draaiknop, JSON-veld, terminal, 3D | 2 | in strijd met het ontwerpsysteem of ANIM-1, of geen toepassing |
| NIET VAN TOEPASSING | Overheidspatronen (pagina snel verlaten, geschiktheid, namen) | 1 | specifiek voor overheidsdiensten |

### 8.7 Bevindingen bij het samenvoegen

| Beschrijving | Bewijs | Impact | Ernst | Status | Voorgestelde actie |
|---|---|---|---|---|---|
| Bestaande componenten zonder gebruikers: `Datumveld` (0), `kopieerWaarde` op `Knop` (0), `Adresblok` alleen in `BriefDocument` | eigen telling: `<Datumveld` 0, `kopieerWaarde=` 0, `<Adresblok` 0 buiten `packages/ui` | schermen bouwen hetzelfde los, met afwijkend gedrag | MEDIUM | REPORTED | catalogussecties (bouwlijst) en daarna adoptie |
| `controleer-gebruik.mjs` leest de vlag `ruis` niet; zij gebruikt een vaste lijst `RUIS` | [`controleer-gebruik.mjs`](../tools/componenten/controleer-gebruik.mjs) regel 38 | de brede patronen `binnenvak`, `datumweergave`, `onbekend-waarde` en `pictogram` worden als *meldt* behandeld en geven na `--bijwerken` meldingen bij elk nieuw bestand | LOW | REPORTED | de regisseur laat `laadRegels` ook `k.ruis` lezen, of zet de vier id's in `RUIS` |
| De gebruikscontrole leest alleen `.tsx`; Blade-patronen tellen daar niet | `bronbestanden()` in dezelfde module | Blade-kandidaten hebben daarom `patroon: null` en een apart `bladePatroon` | INFORMATIONAL | REPORTED | geen; Blade-adoptie apart volgen |
| Losse foutmeldingen geven de foutcode van AppFout niet mee | codedeel: 190 bestanden met `Melding toon="kritiek"` en `fout.melding` | diagnose bij een fout is moeilijker (Chapter 5) | MEDIUM | REPORTED | dunne omhulling naast `LaadFout` in `paginas/gedeeld.tsx` (boekhouderv3: ../apps/web/src/paginas/gedeeld.tsx) |
| Herstelknoppen van `Herstelregel` zijn 36 px (`min-h-9`) | codedeel, `Herstelregel.tsx` (boekhouderv3: ../apps/web/src/paginas/Herstelregel.tsx) | haalt de aanraakmaat van 44 px niet (`docs/TOEGANKELIJKHEID.md` §2.2) | LOW | REPORTED | naar 44 px brengen |
| Tekst 'Antwoord op' staat hard in de TSX van de Hub | codedeel: `RoomPage.tsx:616`, `ThreadPage.tsx:549` | onderhoud van de Nederlandse teksten (I10) | LOW | REPORTED | naar de tekstbestanden |

### 8.8 Open punten voor de operator

1. **Volgorde van de bouwlijst.** Aanbeveling: eerst de vier bestaande componenten (`wachtwoordveld`, `codeveld`,
   `kopieerknop`, `ai-voorstel`) en `datumveld`/`tekstvak`, omdat ze al werken en alleen een sectie en adoptie
   vragen; daarna de HOOG-kandidaten met veel losse bouwsels (`statusregel`, `meer-uitleg`, `actiedialoog`,
   `invoerraster`, `periodekiezer`, `datumbereik`); de nieuwe patronen uit de markt (`boomweergave`,
   `boomtabel`, `ai-label`, `controleoverzicht`) als laatste, want daar is nog geen gedrag in het product.
   Standaard: deze volgorde. Ernst MEDIUM.
2. **Adressuggestie.** `adresveld` kan een straat en plaats bij een postcode voorstellen via een externe dienst. Dat
   stuurt gegevens naar buiten (§0.4 rij *Gegevens naar de backend*, §3.15). Aanbeveling: niet zonder besluit; het
   component krijgt alleen handmatige invoer. Standaard: geen suggestie. Ernst MEDIUM.
3. **Controleregels van `maskerveld`.** Welke voorcontrole geldt voor btw-id, KvK-nummer en BSN moet uit een bron
   komen (§1.3 G4). Aanbeveling: alleen notatie tot de regel per nummer met bron is vastgelegd; de kern en VIES blijven
   de echte controle. Standaard: alleen notatie. Ernst MEDIUM.
4. **Kalender en datumkiezerpopover.** Aanbeveling: eerst het besluit uit ronde 1 (§7 punt 2, Datumveld) en pas
   daarna een `kalender`. Standaard: geen kalender. Ernst LOW.
5. **Ruis in de gebruikscontrole.** Aanbeveling: de regisseur laat `controleer-gebruik.mjs` de vlag `ruis` lezen
   vóór `--bijwerken` (§8.7). Standaard: de vier brede patronen geven meldingen. Ernst LOW.
6. **Stitch.** Elke kandidaat op de bouwlijst heeft vóór de bouw in `packages/ui` een geaccepteerd Stitch-ontwerp
   nodig (§4.12); de catalogussecties zijn ontwerpvoorbeelden, geen productcode. Aanbeveling: per groep van vijf
   secties één Stitch-project. Standaard: geen bouw in `packages/ui` zonder ontwerp. Ernst MEDIUM.

## 9. Ronde 3 (25-11-2026)

**Status: `ONTWERP`.** Ook deze ronde is een inventaris: er is geen component gebouwd. De catalogus telde bij de start
106 secties (`node tools/componenten/genereer-catalogus.mjs --tel`, in deze sessie uitgevoerd): 45 bestaande
componenten en 61 kandidaten.

### 9.1 Aanleiding

De operator schreef op 25-11-2026:

> "I'm not sure, but I think I miss the bottom status bar, that shows the connection is encrypted, last auto-save,
> whether the software is connected etc. The items inside it should also be components. And is the header bar with
> notifications, the command palette, Ai wizard etc already a standard component? And text areas? Lists for
> navigation, like the left sidebar collapsed and expanded? Checkboxes? Search box? Items of the plugin store, the
> expert overview and more details, threaded reviews/comments and stars? The AI completed tasks? All
> components/helpers/whatever commonly used CSS frameworks have, we should also cover (Bootstrap, Tailwind, Material
> Design etc.) I haven't checked myself, so just some suggestions you might already cover."

Kort: ja, de meeste genoemde elementen hebben al een sectie. Wat ontbrak, zijn de **onderdelen** van de statusbalk,
de onderdelen van de uitbreidingenwinkel en van Experthulp, de recensies en draden, de afgeronde AI-taken en een
aantal hulpstukken die gangbare frameworks wel hebben. Die krijgen nu 37 nieuwe secties.

### 9.2 Werkwijze

- **Code gelezen.** Per genoemd element zijn de bestanden echt geopend (onder meer `Statusitems.tsx`,
  `Statusbalk.tsx`, `AutosaveStatus.tsx`, `App.tsx`, `LokaleAi.tsx`, `Bovenbalk.tsx`, `Frame.tsx`, de map
  `paginas/winkel/`, `gemeenschap/experthulp/` (`GidsPage.tsx`, `Aanbod.tsx`, `Gedeeld2.tsx`, `Beoordelen.tsx`,
  `MijnBeoordelingen.tsx`, `AdminBeoordelingen.tsx`, `Prikbord.tsx`), `ThreadPage.tsx`, `RoomPage.tsx`,
  `PraktijkControledossier.tsx`, `AiGeschiedenisPagina.tsx`, `AiRondesKaart.tsx`, `AiGeheugenPagina.tsx`,
  `GeplandeAiTakenPagina.tsx`, `AiTaakKnop.tsx`, `CommandopaletAi.tsx`, en aan de serverkant
  `server/chat/app/Http/Controllers/Api/ExtensionReviewController.php` en `ExtensionReviewService.php`).
- **Twee tellingen, beide in deze sessie uitgevoerd.** (1) Een eigen Node-script over **1028 `.ts`- en
  `.tsx`-bestanden zonder tests** in `apps/web/src`, `apps/mobiel/src`, `packages/chat-client/src`,
  `packages/vergrendelen/src`, `packages/weergave/src` en `packages/ui/src`; die getallen staan in de `opdracht` en
  het bewijs met de vermelding "over 1028 .ts- en .tsx-bestanden". (2) Het veld `aantalBestanden` in
  `standaardisatie-kandidaten.json` volgt de methode van ronde 1: **580 `.tsx`-bestanden zonder tests**, zonder
  `packages/ui`. Daardoor verschillen enkele getallen (bijvoorbeeld `grid-cols-` 309 tegenover 305). Geteld is het
  aantal bestanden met minstens één treffer.
- **Gebruikscontrole.** Nieuwe kandidaten met een patroon dat het gebruik van een bestaand bouwsel telt (bijvoorbeeld
  `<Frame` of `<Privacylabel`), hebben `"ruis": true`: een nieuw gebruik van zo'n bouwsel is geen los bouwsel en hoort
  niet als melding te verschijnen. `node --test tools/componenten/controleer-gebruik.test.mjs` is in deze sessie
  uitgevoerd: 9 tests, 9 geslaagd. `controleer-gebruik.mjs` zonder `--bijwerken` meldde daarna 27 meldingen over
  kandidaten en geen fout; `--bijwerken` is niet gedraaid.

### 9.3 Wat de operator noemde: gedekt of nieuw

| Genoemd | Uitkomst | Toelichting |
|---|---|---|
| Statusbalk onderaan | gedekt: `statusbalk` | Kandidaat met acht varianten; bron `Statusbalk.tsx` (boekhouderv3: ../apps/web/src/app/frame/Statusbalk.tsx). |
| Item 'versleuteld' | nieuw: `statusitem` | Het algemene item (`Statusitem`), met versleuteld, versie, browserversie en de meldingentelling als voorbeelden. |
| Item 'laatst automatisch bewaard' | nieuw: `bewaarstatus` | `AutosaveStatus` met de bewaargeschiedenis; vervangt de ronde-2-kandidaat `klad-status`. |
| Item 'verbonden' | nieuw: `verbindingsstatus` | `OnlineStatus` (dubbel) en de `Verbindingsstatus` van de Hub. |
| Item 'sync' | nieuw: `syncstatus` | Bestaat niet in de statusbalk van het product; nieuw patroon op basis van `SyncStatus`. |
| Item 'AI' | nieuw: `ai-statusitem` | `LokaleAiChip` en de AI-samenvatting. |
| Item 'versie' | nieuw: `statusitem` | Valt onder het algemene item. |
| Bovenbalk | gedekt: `bovenbalk` | Acht varianten, waaronder administratie wisselen, meldingenbel en zoekveld. |
| Meldingen in de bovenbalk | gedekt: `meldingencentrum` | Bel en centrum; `teller` voor het getal. |
| Commandopalet | gedekt: `commandopalet` | Bestaande sectie, ook 'Zoeken in gewone taal' (`CommandopaletAi.tsx`). |
| AI-knop in de bovenbalk ('AI wizard') | gedekt: `ai-knoppen` | De Sparkles-link naar de assistent is een AI-knop. De inrichtingswizards (`AiCloudWizard.tsx`, `AiLokaalWizard.tsx`) gebruiken `Dialoog` en `Stapper`: gedekt door `wizard`, `stapper` en `dialoog`. |
| Balk onder de bovenbalk (Bestand, ongedaan maken, geschiedenis) | nieuw: `commandobalk` | Niet genoemd, maar hoort bij 'header bar … etc'. |
| Gebruiker in de bovenbalk | nieuw: `gebruikersmenu` | Nu alleen een initiaal zonder menu; nieuw patroon. |
| Tekstvakken | gedekt: `tekstvak` | Acht varianten. |
| Navigatielijst links, in- en uitgeklapt | gedekt: `zijmenu` | Varianten 'Rail met zwevende uitklap', 'Trapsgewijs openklappen' en de telefoonvormen; `appschil` (nieuw) toont de ingeklapte en uitgeklapte zijbalk in de hele indeling. |
| Selectievakjes | gedekt: `selectievakje` | Acht varianten. |
| Zoekveld | gedekt: `zoekveld` | Acht varianten. |
| Tegel in de uitbreidingenwinkel | nieuw: `uitbreidingstegel` | `UitbreidingKaart` in `WinkelOverzicht.tsx`. |
| Details van een uitbreiding | nieuw: `uitbreidingskop`, `privacylabel`, `toestemmingsblok` | Detailkop met installeerblokkade, het privacylabel en de toestemmingsstappen. De catalogusbalk van de winkel is een `melding`; de versietabel een `tabel`; de lijst geïnstalleerde uitbreidingen `lijst` met `schakelaar` en `actiedialoog`. |
| Overzicht van experts | nieuw: `gidsvermelding`, `expertkaart`, `rasterweergave` | De tegel van een praktijk, de kaart van een expert en het raster met telling en 'Meer laden'. |
| Meer details van een expert | nieuw: `expertprofiel` | `VermeldingPage`. |
| Sterren | gedekt: `beoordeling` (invoer); nieuw: `beoordelingssamenvatting` (alleen lezen) | Zie bevinding R3-2 over de verdeling per ster. |
| Recensies en reacties in een draad | nieuw: `recensie`, `reactiedraad` | De server kent reacties in drie niveaus met het antwoord van de uitgever; de client nog niet. |
| Afgeronde AI-taken | nieuw: `ai-ronde`, `ai-taakregel`, `ai-geheugenvraag`, `geplande-ai-taak` | Wat de AI deed met herkomst en terugdraaien; onthouden; geplande taken. `ai-voorstel` en `ai-label` dekken de stap vóór de beslissing. |

### 9.4 Nieuwe kandidaten

Alle 37 staan in `standaardisatie-kandidaten.json` met `"ronde": 3` (of, voor de twaalf die al in ronde 1 of 2
stonden, met `inCatalogus: true` en een aangepaste `reden`) en op de bouwlijst met een opdracht van 8 tot 15 regels.
"Model bouwer" is een voorstel: `opus` voor samengestelde layout- of gedragscomponenten, anders `sonnet`.

| Id | Titel | Bestaat | Bron | Prioriteit | Bestanden (patroon) | Model bouwer | Bewijs |
|---|---|---|---|---|---|---|---|
| `statusitem` | Statusitem (onderdeel van de statusbalk) | ja | `Statusitems.tsx` (boekhouderv3: ../apps/web/src/app/frame/Statusitems.tsx) | HOOG | 6 | sonnet | 15 keer &lt;Statusitem in 6 bestanden (App.tsx, AutosaveStatus.tsx, Statusbalk.tsx, Statusitems.tsx, dossier/DossierSchil.tsx, medewerkerportaal/PortaalInhoud.tsx); bestaat alleen in apps/web, niet in packages/ui. |
| `verbindingsstatus` | Verbindingsstatus (online, offline, verbinden) | ja | `Statusitems.tsx` (boekhouderv3: ../apps/web/src/app/frame/Statusitems.tsx) | HOOG | 5 | sonnet | twee eigen bouwsels voor hetzelfde: OnlineStatus staat dubbel (Statusitems.tsx én een kopie in App.tsx rond regel 568) en Verbindingsstatus in gemeenschap/componenten.tsx wordt gebruikt in ChatShell.tsx, RoomPage.tsx en ThreadPage.tsx (5 bestanden). |
| `bewaarstatus` | Bewaarstatus (automatisch bewaren en bewaargeschiedenis) | ja | `AutosaveStatus.tsx` (boekhouderv3: ../apps/web/src/app/frame/AutosaveStatus.tsx) | HOOG | 2 | opus | AutosaveStatus.tsx (eenmalig, gebruikt in App.tsx en StartZonderAdministratie.tsx); ook catalogusvarianten statusbalk 'Bewaarring', bovenbalk 'Bewaarstatus met ring' en tekstvak 'Concept bewaren' tonen alleen de animatie. |
| `ai-statusitem` | AI-stand in de statusbalk | ja | `LokaleAi.tsx` (boekhouderv3: ../apps/web/src/app/LokaleAi.tsx) | MIDDEL | 1 | sonnet | LokaleAiChip (app/LokaleAi.tsx, één gebruiker: App.tsx) en de Sparkles-link in App.tsx rond regel 3083; aiSamenvatting in app/labels.ts regel 111. |
| `syncstatus` | Syncstatus | nee | nieuw | MIDDEL | — | sonnet | SyncStatus in packages/contracts/src/index.ts (regel 13808: ingesteld, gekoppeld, wachtend, geweigerd, conflicten, ketenAaneengesloten) en SynchronisatiePagina.tsx; geen sync-item in Statusbalk.tsx of App.tsx. |
| `commandobalk` | Commandobalk (Bestand, ongedaan maken, opnieuw, geschiedenis) | ja | `Frame.tsx` (boekhouderv3: ../apps/web/src/app/Frame.tsx) | MIDDEL | 1 | opus | Frame.tsx rond regel 810 (data-weergave='commandobalk'), app/BestandMenu.tsx, app/formulierWerkbalk.tsx (kanUndo, kanRedo, geschiedenis); eenmalig, niet in packages/ui. |
| `gebruikersmenu` | Gebruikersmenu | nee | `Bovenbalk.tsx` (boekhouderv3: ../apps/web/src/app/frame/Bovenbalk.tsx) | LAAG | — | sonnet | Bovenbalk.tsx toont nu alleen een niet-klikbare initiaal met een sr-only naam (bovenbalk.gebruiker / gebruikerCloud); 'Uitloggen' staat in de cloud als knop in de statusbalk (App.tsx rond regel 655). Een menu bestaat dus niet: nieuw patroon uit de markt (Bootstrap Dropdowns, Material Menus, Tailwind Plus Navbars). |
| `uitbreidingstegel` | Uitbreidingstegel (winkel) | ja | `WinkelOverzicht.tsx` (boekhouderv3: ../apps/web/src/paginas/winkel/WinkelOverzicht.tsx) | MIDDEL | 1 | sonnet | function UitbreidingKaart in WinkelOverzicht.tsx regel 278 (lokale functie, Kaart as='article'); in een raster van tegels. |
| `uitbreidingskop` | Detailkop van een uitbreiding | ja | `WinkelDetail.tsx` (boekhouderv3: ../apps/web/src/paginas/winkel/WinkelDetail.tsx) | MIDDEL | — | sonnet | DetailInhoud in WinkelDetail.tsx (header); de redenen komen uit detail.blokkades en een ontbrekend privacylabel. |
| `privacylabel` | Privacylabel van een uitbreiding | ja | `Privacylabel.tsx` (boekhouderv3: ../apps/web/src/paginas/winkel/Privacylabel.tsx) | MIDDEL | 3 | sonnet | Privacylabel.tsx (146 regels), gebruikt in WinkelDetail.tsx, Toestemming.tsx en GeinstalleerdLijst.tsx (3 bestanden). |
| `toestemmingsblok` | Toestemmingsblok (rechten en toestemming geven) | ja | `Toestemming.tsx` (boekhouderv3: ../apps/web/src/paginas/winkel/Toestemming.tsx) | HOOG | 10 | opus | drie losse bouwsels voor toestemming: winkel/Toestemming.tsx (twee stappen), Toestemming in gemeenschap/AssistentPage.tsx (assistent, ook in AssistentInstellingen.tsx) en paginas/ToestemmingDialoog.tsx (AI per functie; 4 gebruikers); samen 10 bestanden. |
| `expertkaart` | Expertkaart (aanbod van een expert) | ja | `GidsPage.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/experthulp/GidsPage.tsx) | MIDDEL | 2 | sonnet | ExpertProfielKop (GidsPage.tsx regel 52) en Aanbodkaart/Prijsopgave (experthulp/Aanbod.tsx), gebruikt in GidsPage.tsx en organisatie/AanbodStap.tsx; AanbodAfbeelding in experthulp/Gedeeld2.tsx. |
| `gidsvermelding` | Gidsvermelding (praktijk in de gids) | ja | `GidsPage.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/experthulp/GidsPage.tsx) | LAAG | — | sonnet | het &lt;article> in de lijst van GidsPage (regel rond 374), in een raster ul.grid xl:grid-cols-2, met 'Meer laden' en een telling 'x van y getoond' in een role=status. |
| `expertprofiel` | Expertprofiel (detail van een vermelding) | ja | `GidsPage.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/experthulp/GidsPage.tsx) | LAAG | — | opus | VermeldingPage in GidsPage.tsx (regel 434), VestigingenLijst, VanTip, BeoordelingLijst per aanbod; daarnaast het formulier Hulpvragerprofiel.tsx voor de eigen gegevens van de hulpvrager. |
| `beoordelingssamenvatting` | Beoordelingssamenvatting (gemiddelde met aantal) | ja | `Gedeeld2.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/experthulp/Gedeeld2.tsx) | MIDDEL | 5 | sonnet | BeoordelingRegel in experthulp/Gedeeld2.tsx, 6 keer in 5 bestanden (Beoordelen, ExperthulpPage, GidsPage, HulpVragenPage, Prikbord); de winkel toont 'Waardering: {waarde}' als tekst (WinkelOverzicht.tsx). |
| `recensie` | Recensie (één beoordeling met tekst) | ja | `Gedeeld2.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/experthulp/Gedeeld2.tsx) | MIDDEL | 4 | sonnet | BeoordelingLijst in Gedeeld2.tsx (4 bestanden), MijnBeoordelingen.tsx en AdminBeoordelingen.tsx (verbergen of tonen); voor de winkel bestaat de server (server/chat ExtensionReviewController: stars 1–5, usage_proof, comments, report) maar de client toont de recensies nog niet (winkel.recensiesTekst). |
| `reactiedraad` | Reactiedraad (reacties en antwoorden in niveaus) | nee | nieuw | MIDDEL | — | opus | de server kent het al: ExtensionReviewController.comment met parent_id en is_publisher, ExtensionReviewService (MAX_DEPTH: 'het maximum van drie niveaus is bereikt'); in de client bestaat het niet. Verwante platte draden: reviewnotities in PraktijkControledossier.tsx (reageren, sluiten, heropenen), reacties van experts op een hulpvraag (Prikbord.tsx, Reactiekaart) en citaat-antwoorden in RoomPage/ThreadPage (reply_to). |
| `ai-ronde` | AI-ronde (wat de AI in één ronde deed, met terugdraaien) | ja | `AiRondesKaart.tsx` (boekhouderv3: ../apps/web/src/paginas/AiRondesKaart.tsx) | HOOG | 1 | opus | AiRondesKaart.tsx (453 regels, opdracht operator 18-11-2026), gebruikt in AiWerkvoorraadPagina.tsx; kanTerugdraaien. |
| `ai-taakregel` | AI-taakregel (een afgerond AI-voorstel met herkomst) | ja | `AiGeschiedenisPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/AiGeschiedenisPagina.tsx) | HOOG | — | opus | AiGeschiedenisPagina.tsx (StatusVoorstel, Detailpaneel, herkomstDetail; design/REVIEW.md §153 ACCEPTED WITH NOTES); verwant: McpLeeslogboekKaart.tsx (wat een MCP-client las). |
| `ai-geheugenvraag` | AI-geheugenvraag (onthouden?) | ja | `AiGeheugenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/AiGeheugenPagina.tsx) | MIDDEL | 2 | sonnet | GeheugenVraag (AiGeheugenPagina.tsx regel 149, gebruikt in AiTaakKnop.tsx), GewoonteKaart (gebruikt in App.tsx), GeheugenExtern (opt-in voor een externe aanbieder, AI-GEHEUGEN-3). |
| `geplande-ai-taak` | Geplande AI-taak | ja | `GeplandeAiTakenPagina.tsx` (boekhouderv3: ../apps/web/src/paginas/GeplandeAiTakenPagina.tsx) | LAAG | 5 | sonnet | GeplandeAiTakenPagina.tsx (558 regels), PlanKnop gebruikt in BtwAangiftePagina, DebiteurenPagina, MeldingenPagina en meer (5 bestanden). |
| `raster` | Raster, container en stapel (layouthulpen) | nee | nieuw | MIDDEL | 305 | opus | eigen telling 25-11 over 1028 .ts- en .tsx-bestanden, packages/ui inbegrepen: grid-cols- in 309 bestanden (930 keer), space-y-/gap- in 541 bestanden, max-w- in 181, sticky in 15; geen gedeelde layoutcomponent in packages/ui; tokens --spacing-gutter, --spacing-marge in packages/ui/src/tokens.css. |
| `hulpklassen` | Hulpklassen voor tekst en zichtbaarheid | nee | nieuw | MIDDEL | 122 | sonnet | eigen telling 25-11 over 1028 .ts- en .tsx-bestanden, packages/ui inbegrepen: sr-only, truncate of line-clamp in 140 bestanden (235 keer); aspect- in 1 bestand (GesprekStroom.tsx); print:hidden in Statusbalk.tsx en Frame.tsx; break-all en whitespace-pre-line in de winkel. |
| `ontwerpschaal` | Ontwerpschalen (schaduw, afronding, ruimte, lagen) | nee | [`tokens.css`](../packages/ui/src/tokens.css) | LAAG | 12 | sonnet | eigen telling 25-11 over 1028 .ts- en .tsx-bestanden, packages/ui inbegrepen: shadow-sm…2xl in 18 bestanden, rounded… in 431 bestanden; tokens.css heeft --spacing-* (gutter, marge, bovenbalk 4rem, zijbalk 15rem, statusbalk 2rem, detailpaneel 21,25rem) en --weergave-schaduw-kaart en -venster. |
| `focusring` | Focusring | nee | nieuw | MIDDEL | 82 | sonnet | eigen telling 25-11 over 1028 .ts- en .tsx-bestanden, packages/ui inbegrepen: focus-visible:outline of focus-visible:ring in 100 bestanden (407 keer), in twee vormen: outline-2 outline-secondary (Statusitems.tsx, LokaleAi.tsx) en ring-2 ring-primary (Bovenbalk.tsx, paletknop). Twee stijlen naast elkaar is de bevinding. |
| `kalender` | Kalender (maandweergave) | nee | nieuw | LAAG | — | opus | geen maandraster in de code (grid-cols-7: 0 bestanden); Acc60Termijnkalender.tsx toont de termijnen als tabel; Datumveld heeft bewust geen kalenderpopover (ronde 1 §7 punt 2, ronde 2 §8.8 punt 4). Daarom eerlijk: nieuw patroon uit de markt. |
| `contextmenu` | Contextmenu (rechtsklik) | nee | nieuw | LAAG | 0 | sonnet | onContextMenu komt 0 keer voor (eigen telling 25-11); het rijmenu bestaat als menu variant 'Rijmenu met verankering'. Nieuw patroon uit de markt (3 bronfamilies in ronde 2). |
| `inhoudsopgave` | Inhoudsopgave (ankernavigatie) | nee | nieuw | LAAG | — | sonnet | geen inhoudsopgave in de code (eigen zoekopdracht 25-11); de handleiding (hulp/handleiding.json) heeft hoofdstukken met 'uitgebreid'-koppen; kop variant 'Ankerlink bij de kop' dekt een deel. |
| `schuifregelaar` | Schuifregelaar | nee | nieuw | LAAG | 0 | sonnet | type='range' komt 0 keer voor (eigen telling 25-11); ronde 2 hield het later omdat bedragen en percentages exact worden getypt (I1). Nieuw patroon uit de markt. |
| `carrousel` | Carrousel | ja | [`BannerKaart.tsx`](../packages/ui/src/componenten/BannerKaart.tsx) | LAAG | 0 | sonnet | BannerCarrousel staat in packages/ui/src/componenten/BannerKaart.tsx (regel 224) maar heeft 0 gebruikers buiten packages/ui (eigen telling 25-11). |
| `afbeelding` | Afbeelding, figuur en logo | nee | `Gedeeld2.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/experthulp/Gedeeld2.tsx) | LAAG | 14 | sonnet | &lt;img in 16 bestanden (19 keer; eigen telling 25-11 over 1028 .ts- en .tsx-bestanden, packages/ui inbegrepen; 14 in de 580 .tsx-bestanden buiten packages/ui), onder meer Bovenbalk.tsx, Gedeeld2.tsx (AanbodAfbeelding: met token opgehaald, terugval op een pictogram), BeveiligingPagina.tsx, DrukklaarBlad.tsx; &lt;figure in 3 bestanden (FactuurDocument.tsx, ToegangWizard.tsx, Grafiek.tsx). |
| `rasterweergave` | Rasterweergave (tegels in een raster) | nee | nieuw | LAAG | — | sonnet | de winkel (uitbreidingstegels) en de gids (gidsvermeldingen, ul.grid xl:grid-cols-2 met 'x van y getoond' en Meer laden) bouwen het elk zelf; eigen telling 25-11 over 1028 .ts- en .tsx-bestanden, packages/ui inbegrepen: een raster met sm/md/lg/xl:grid-cols-2…4 in 248 bestanden (breed, ook formulieren). |
| `instellingenrij` | Instellingenrij (label, uitleg en bediening) | nee | nieuw | MIDDEL | 8 | sonnet | 9 lokale Schakelaar-hulpfuncties in 8 bestanden (eigen telling 25-11), onder meer AiGeheugenPagina.tsx, GeplandeAiTakenPagina.tsx (AchtergrondSchakelaar), AnimatiesKaart.tsx, AnoniemeTellingKaart.tsx, BankmapKaart.tsx, PrivacyTellingen.tsx, PraktijkControlePagina.tsx, dossier/DossierActies.tsx. |
| `opgemaakte-tekst` | Opgemaakte leestekst | nee | nieuw | LAAG | — | sonnet | geen HTML-inhoud in de app (dangerouslySetInnerHTML 0 keer, eigen telling 25-11); de handleiding is platte tekst in handleiding.json (titel, kort, uitgebreid); de privacyverklaring van de Hub (PrivacyPage.tsx) is lange tekst. Nieuw patroon voor de vorm, geen nieuwe inhoud. |
| `appschil` | Appschil (vaste indeling van het scherm) | ja | `Frame.tsx` (boekhouderv3: ../apps/web/src/app/Frame.tsx) | HOOG | 19 | opus | drie schillen: Frame.tsx (boekhouding), frame/PortaalSchil.tsx (portalen) en gemeenschap/ChatShell.tsx (Hub); samen in 19 bestanden gebruikt (32 keer, eigen telling 25-11); ZijbalkPaneel deelt de zijbalk tussen boekhouding en portalen. |
| `detailpaneel` | Detailpaneel (rechterpaneel) | ja | `Frame.tsx` (boekhouderv3: ../apps/web/src/app/Frame.tsx) | MIDDEL | — | sonnet | Frame.tsx regels 721 (detailsOpen), 802 (toonDetailsKnop) en 877–885 (xl:w-[var(--spacing-detailpaneel)], daaronder max-h-[45%]); details={ komt 7 keer voor (eigen telling 25-11); Bovenbalk.tsx heeft de knop met PanelRightOpen. |
| `themakiezer` | Themakiezer (licht, donker en meer) | ja | `ThemaKaart.tsx` (boekhouderv3: ../apps/web/src/paginas/ThemaKaart.tsx) | LAAG | 1 | sonnet | ThemaKaart.tsx (OPTIES met elf keuzes, Voorbeeld met kleurvlakken), gebruikt in OverPagina.tsx; app/Thema.tsx zet het thema. |

### 9.5 Vergelijking met Bootstrap 5.3, Tailwind en Material 3

**Wat in deze sessie echt is opgehaald (25-11-2026):**

- Bootstrap 5.3: de zijbalk van `getbootstrap.com/docs/5.3/getting-started/introduction/` (volledige lijst van
  Layout, Content, Forms, Components, Helpers en Utilities).
- Tailwind CSS: de zijbalk van `tailwindcss.com/docs/styling-with-utility-classes` (Core concepts en de pagina's
  onder Layout en Accessibility). De Tailwind Plus-pagina's (`tailwindcss.com/plus/ui-blocks…`) gaven alleen een
  aanmeldpagina; de categorieën zijn daarom **niet** van de bron gelezen. Een zoekopdracht bevestigde alleen
  Application Shells, Data Display, Forms, Feedback, Navigation, Page Examples en Elements; de onderdelen hieronder
  (Calendars, Grid lists, Action panels, Feeds, Command palettes) zijn bekende namen, maar niet in deze sessie
  geverifieerd.
- Material 3: `m3.material.io/components` gaf alleen een titel (JavaScript vereist). Gebruikt is de lijst van
  `developer.android.com/develop/ui/compose/components` (Material-componenten in Compose).

**Bootstrap 5.3**

| Onderdeel | Gedekt door |
|---|---|
| Layout: Breakpoints, Containers, Grid, Columns, Gutters, Utilities, Z-index, CSS Grid | `raster` (nieuw), `ontwerpschaal` (z-lagen, nieuw) |
| Content: Reboot | valt af: basisstijl, geen component |
| Content: Typography | `kop`, `opgemaakte-tekst` (nieuw) |
| Content: Images, Figures | `afbeelding` (nieuw) |
| Content: Tables | `tabel`, `datatabel`, `tabelhulp` |
| Forms: Form control, Select, Checks & radios, Range, Input group, Floating labels, Layout, Validation | `invoerveld`, `tekstvak`, `keuzelijst`, `selectievakje`, `keuzerondjes`, `schakelaar`, `schuifregelaar` (nieuw), `invoerveld` (voor- en achtervoegsel; variant 'Zwevend label'), `veldgroep`, `veldfout` |
| Components: Accordion, Collapse | `uitklapper`, `meer-uitleg` |
| Alerts | `melding` |
| Badge | `statuslabel`, `teller` |
| Breadcrumb | `broodkruimels` |
| Buttons, Button group, Close button | `knop`, `knoppengroep`, `pictogramknop` |
| Card | `kaart` |
| Carousel | `carrousel` (nieuw; `BannerCarrousel` bestaat) |
| Dropdowns | `menu` |
| List group | `lijst` |
| Modal, Offcanvas | `dialoog` (varianten zijpaneel, onderblad, lade) |
| Navbar | `bovenbalk` |
| Navs & tabs | `tabbladen`, `zijmenu` |
| Pagination | `paginering` |
| Placeholders | `toestanden` (skelet) |
| Popovers, Tooltips | `tooltip`, `menu` |
| Progress, Spinners | `voortgangsbalk`, `laadindicator` |
| Scrollspy | `inhoudsopgave` (nieuw) |
| Toasts | `toast` |
| Helpers: Clearfix | valt af: niet nodig met flex en grid |
| Helpers: Color & background, Colored links | `ontwerpschaal` (nieuw), `koppeling` |
| Helpers: Focus ring | `focusring` (nieuw) |
| Helpers: Icon link, Stretched link | `koppeling`, `kaart` variant 'Klikbare kaart' |
| Helpers: Position, Stacks | `raster` (nieuw) |
| Helpers: Ratio, Text truncation, Visually hidden | `hulpklassen` (nieuw) |
| Helpers: Vertical rule | `scheidingslijn` |
| Utilities: Background, Borders, Colors, Shadows, Spacing, Sizing, Z-index | `ontwerpschaal` (nieuw) |
| Utilities: Display, Flex, Float, Overflow, Position, Vertical align, Visibility | `raster`, `hulpklassen` (nieuw) |
| Utilities: Interactions, Link, Object fit, Opacity, Text | `hulpklassen`, `afbeelding` (object-fit), `koppeling`; *Interactions* (user-select, pointer-events) en *Opacity* vallen af: geen zichtbaar component |
| Customize: Color modes | `themakiezer` (nieuw) |

**Tailwind CSS (docs)**

| Onderdeel | Gedekt door |
|---|---|
| Core concepts: Hover, focus and other states | elke sectie toont toestanden; `focusring` (nieuw) |
| Responsive design | `raster` (nieuw) en de responsieve eis van elke sectie |
| Dark mode, Theme variables, Colors | `themakiezer`, `ontwerpschaal` (nieuw) |
| Utility classes, Adding custom styles, Detecting classes, Functions and directives | valt af: werkwijze, geen component |
| Layout: aspect-ratio, columns, display, overflow, position, visibility, z-index, object-fit | `hulpklassen`, `raster`, `afbeelding`, `ontwerpschaal` (nieuw) |
| Accessibility: forced-color-adjust | `themakiezer` (hoog contrast) |
| Tailwind Plus (niet van de bron gelezen): Application Shells, Calendars, Grid lists, Action panels, Feeds, Command palettes, Stats, Description lists | `appschil`, `kalender`, `rasterweergave`, `instellingenrij` (nieuw); `tijdlijn`, `commandopalet`, `kerncijfer`, `gegevenslijst` |

**Material 3 (lijst van Compose)**

| Onderdeel | Gedekt door |
|---|---|
| Buttons, Floating action button, Icon button, Segmented button | `knop`, `menu` variant 'Snelmenu uit de plusknop', `pictogramknop`, `knoppengroep` |
| Badges, Progress indicators, Snackbar, Tooltips | `teller`, `voortgangsbalk`/`percentage`/`laadindicator`, `toast`, `tooltip` |
| Bottom sheets, Cards, Carousel, Dialogs, Dividers, Lists, Scaffold | `dialoog`, `kaart`, `carrousel` (nieuw), `dialoog`, `scheidingslijn`, `lijst`, `appschil` (nieuw) |
| App bars, Navigation bar, Navigation drawer, Navigation rail, Tabs | `bovenbalk`, `zijmenu` (onderbalk, lade, rail), `tabbladen` |
| Checkbox, Chips, Date picker, Menus, Radio button, Sliders, Switch, Time pickers | `selectievakje`, `chip`, `datumveld` + `kalender` (nieuw), `menu`, `keuzerondjes`, `schuifregelaar` (nieuw), `schakelaar`, `tijdveld` |
| Search, Text fields | `zoekveld`, `invoerveld`, `tekstvak` |

### 9.6 Wat afvalt of buiten blijft

Per object staat de aanvulling ook in de `reden` in het JSON-bestand ("Ronde 3: …").

| Element | Beslissing | Reden |
|---|---|---|
| `klad-status` | gedekt | door de nieuwe sectie `bewaarstatus` |
| `werkbalk`, `menubalk` | gedekt | door de nieuwe sectie `commandobalk` (de balk met het menu Bestand) |
| `reactie` | gedekt | door de nieuwe sectie `reactiedraad` |
| `paginasjabloon`, `orientatiepunten` | gedekt | door de nieuwe sectie `appschil` (de indeling met header, nav, main, aside en footer) |
| `sluitknop` | gedekt | `pictogramknop` en de sluitknop in `dialoog` en `melding` |
| `lijstvak` | gedekt | `keuzelijst` |
| `voortgangsring` | gedekt | `percentage` variant 'Vullende ring', `avatar` variant 'Voortgangsring' |
| `avatargroep` | gedekt | `avatar` variant 'Waaier' |
| `stapinvoer` | gedekt | `getalveld` variant 'Pijltoetsen met tik' |
| `stipbadge` | gedekt | `teller` en `pictogram` variant 'Pictogram met statusstip' |
| `knoplink` | gedekt | `koppeling` en `knop` |
| `vingerafdruk-blok` | gedekt | `controleoverzicht` variant 'Vingerafdruk en verse code' |
| `genummerde-stapsectie` | gedekt | `stapper` variant 'Verticaal met groeiende lijn' |
| `drukbaar` | valt af | bouwsteen, geen zichtbaar component |
| `camera-opname`, `codescanner` | valt af | native in de mobiele app (§0.4 rij *Mobiele metgezel*) |
| `navigatiemenu` | valt af | alleen de publieke website (Blade) |
| `productwisselaar` | valt af | er is één app |
| Reboot, Clearfix, Interactions, Opacity, werkwijzepagina's van Tailwind | valt af | geen zichtbaar component |
| `opmaakeditor` | blijft later | niet in de drie frameworks; welke opmaak mag is niet besloten |
| `bulletdiagram`, `staafdiagram-gestapeld` | blijft later | uitbreiding van `grafiek`; niet in de drie frameworks |
| `grote-lijst` | blijft niet nu | gedrag, geen zichtbaar component; §3.4 vraagt eerst een meting |
| `telefoonveld`, `verdeelbalk`, `voorwaardenbouwer`, `letterindex`, `boomkeuze`, `titelbalk` | blijft later | niet in de drie frameworks, of hangt aan een eerder besluit (zie de `reden`) |

### 9.7 Bevindingen

| Beschrijving | Bewijs | Impact | Ernst | Status | Voorgestelde actie |
|---|---|---|---|---|---|
| R3-1. `OnlineStatus` staat twee keer in de code | `Statusitems.tsx` (boekhouderv3: ../apps/web/src/app/frame/Statusitems.tsx) en een eigen kopie in `App.tsx` (boekhouderv3: ../apps/web/src/app/App.tsx) (rond regel 568), naast `Verbindingsstatus` van de Hub in `componenten.tsx` (boekhouderv3: ../apps/web/src/gemeenschap/componenten.tsx) | twee plekken om bij te houden; de Hub meldt een wisseling in een live-regio, de boekhouding niet | LOW | REPORTED | bij de bouw van `verbindingsstatus` één component, met live-regio |
| R3-2. Catalogusvariant 'Gemiddelde met verdeling' van `beoordeling` toont een verdeling per ster | [`IMMERSIEF-HANDLEIDING.md`](IMMERSIEF-HANDLEIDING.md) sectie `beoordeling` variant 3; `PLUGINPLATFORM-FO.md` (boekhouderv3: PLUGINPLATFORM-FO.md) §8.1: "geen verdeling per ster" | een bouwer kan een verboden weergave overnemen | MEDIUM | REPORTED | de variant markeren als 'niet voor het product' of vervangen; `beoordelingssamenvatting` toont alleen gemiddelde en aantal |
| R3-3. Twee focusstijlen naast elkaar | `outline-2 outline-secondary` (onder meer `Statusitems.tsx`, `LokaleAi.tsx`) en `ring-2 ring-primary` (`Bovenbalk.tsx`) | ongelijke focus tussen onderdelen van dezelfde balk (WCAG 2.4.7 wel gehaald, samenhang niet) | LOW | REPORTED | één stijl vastleggen in `focusring` |
| R3-4. `BannerCarrousel` heeft geen gebruikers | export in [`BannerKaart.tsx`](../packages/ui/src/componenten/BannerKaart.tsx) regel 224; 0 keer `<BannerCarrousel` buiten `packages/ui` | dode code of onafgemaakte adoptie | LOW | REPORTED | gebruiken bij partnertips of verwijderen (besluit regisseur) |
| R3-5. Recensies van uitbreidingen: de server is er, de client niet | `ExtensionReviewController.php` (boekhouderv3: ../server/chat/app/Http/Controllers/Api/ExtensionReviewController.php) (sterren, reacties met `parent_id`, melden); in de client alleen de uitleg `winkel.recensiesTekst` en geen aanroep in `packages/chat-client` | `recensie` en `reactiedraad` zijn voor de winkel een nieuw patroon; de functie uit PLUGINPLATFORM-FO §8.5 is onvolledig | MEDIUM | REPORTED | client-aansluiting als eigen taak op `VOORTGANG.md`; de secties tonen het patroon, niet een werkende functie |
| R3-6. Geen sync-item in de statusbalk | geen treffer in `Statusbalk.tsx` en `App.tsx`; de stand staat alleen op `SynchronisatiePagina.tsx` (boekhouderv3: ../apps/web/src/paginas/SynchronisatiePagina.tsx) | de operator verwacht het; het bestaat niet | INFORMATIONAL | REPORTED | `syncstatus` als nieuw patroon; plaatsen in de balk pas na een besluit, sync staat standaard uit |
| R3-7. Negen lokale schakelaarhulpen | `function …Schakelaar` in 8 bestanden (eigen telling), onder meer `AiGeheugenPagina.tsx`, `AnimatiesKaart.tsx`, `BankmapKaart.tsx` | dezelfde markup negen keer | LOW | REPORTED | `instellingenrij` bouwen en de hulpen vervangen |
| R3-8. 'Uitloggen' in de statusbalk is een `button` om een `Statusitem` | `App.tsx` (boekhouderv3: ../apps/web/src/app/App.tsx) rond regel 655 | het item heeft zelf al een knopvorm (`onClick`); twee stijlen voor hetzelfde | LOW | REPORTED | `Statusitem` met `onClick`, of naar het `gebruikersmenu` |

### 9.8 Open punten voor de operator

1. **Volgorde van de bouw.** Aanbeveling: eerst de onderdelen van de statusbalk (`statusitem`, `verbindingsstatus`,
   `bewaarstatus`, `ai-statusitem`) samen met de bestaande sectie `statusbalk`, dan `appschil` en `commandobalk`,
   daarna de AI-taken (`ai-ronde`, `ai-taakregel`), de winkel en Experthulp, en de hulpstukken (`raster`,
   `hulpklassen`, `focusring`, `ontwerpschaal`) als laatste. Standaard: deze volgorde. Ernst MEDIUM.
2. **Syncstatus in de balk.** Aanbeveling: de sectie als patroon bouwen, maar het item pas in de echte statusbalk
   zetten na een besluit, omdat sync standaard uit staat (§0.4 rij *Sync*). Standaard: niet in de balk. Ernst LOW.
3. **Gebruikersmenu.** Aanbeveling: als patroon tonen met alleen wat er nu is (wie, waar, afmelden in de cloud,
   vergrendelen op de desktop); geen nieuwe functies. Standaard: zo. Ernst LOW.
4. **Variant 'Gemiddelde met verdeling'** (bevinding R3-2). Aanbeveling: in de catalogus markeren als niet voor het
   product, omdat het functioneel ontwerp het verbiedt. Standaard: markeren. Ernst MEDIUM.
5. **Tailwind Plus en Material 3 nalezen.** De bronnen waren in deze sessie niet volledig te lezen (§9.5).
   Aanbeveling: de tabel van §9.5 laten nakijken door iemand met een Tailwind Plus-account of na het openen van
   m3.material.io in een browser. Standaard: de tabel geldt met deze kanttekening. Ernst LOW.
6. **Stitch.** Net als in ronde 2 heeft elke kandidaat vóór de bouw in `packages/ui` een geaccepteerd Stitch-ontwerp
   nodig (§4.12); de catalogussecties zijn ontwerpvoorbeelden. Aanbeveling: per groep (statusbalk, winkel,
   Experthulp, AI-taken, hulpstukken) één Stitch-project. Standaard: geen bouw in `packages/ui` zonder ontwerp.
   Ernst MEDIUM.
