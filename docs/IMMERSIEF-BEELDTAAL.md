# Beeldtaal van de immersieve varianten: familieregels, bewegingsbudget en een keuze per component

Status: `VOORSTEL` (ontwerp, 25-11-2026). De regels en de keuze zijn een voorstel aan de operator en zijn niet in het
product gebouwd. Wel gebouwd (25-11-2026): de catalogus toont de keuze per variant en bewaakt haar met een test (§13,
punten 12 en 13); de beslispunten staan ook op een beslispagina voor de operator.
Gegevensbestand: [`tools/componenten/immersief/keuze.json`](../tools/componenten/immersief/keuze.json). Achtergrond:
[`IMMERSIEF-HANDLEIDING.md`](IMMERSIEF-HANDLEIDING.md), [`ANIMATIES-FO.md`](ANIMATIES-FO.md),
[`THEMA-IMMERSIEF-FO.md`](THEMA-IMMERSIEF-FO.md), [`tools/componenten/immersief/README.md`](../tools/componenten/immersief/README.md).

## 1. Het probleem

De catalogus [`componenten.html`](componenten.html) toont 106 componenten met elk acht immersieve varianten (848) en bij
32 componenten twee varianten met diepte (64): 912 varianten. De operator (25-11-2026): het is voor een mens moeilijk
te beslissen welk element waar hoort, er mag niet te veel beweging komen, maar de varianten zijn vaak wel nuttig.

Wie per component kiest, maakt 106 losse smaakbeslissingen. Dan krijgt het invoerveld een andere focus dan het
tekstvak, tilt de ene kaart op en de andere niet, en komt het menu anders binnen dan de tooltip. Bovendien zegt een
keuze per component niets over wat er **samen** op een scherm gebeurt: tien goede effecten tegelijk zijn samen te veel.

**Voorstel.** Een mens beslist een handvol regels, niet 912 varianten:

1. **Families**: 21 situaties (focus, optillen, overlay, bezig …) die door het hele product hetzelfde doen. Elke
   variant hoort bij precies één familie.
2. **Rol en sterkte** per variant: wat het effect vertelt (functioneel, ondersteunend, decoratief) en hoe sterk het is.
3. **Bewegingsbudget**: twaalf toetsbare regels voor wat er tegelijk mag.
4. **Plaats bepaalt de rijkdom**: een matrix van schermsoorten met het niveau Rustig, Standaard of Rijk.
5. **Een keuze per component** die volgt uit de familieregel: één `standaard`, hoogstens één `accent`, de rest
   `alternatief` (blijft in de catalogus als verkenning).

De keuze per component staat in `keuze.json`; §15 zegt waar het overzicht staat. Het bestand is gecontroleerd tegen de
catalogusbronnen (§12).

## 2. De families

Elke familie heeft één regel. De kolom *Uitwerking* in §2.1 noemt de variant die de regel al toont; die variant is de
standaard van het component in die rij, en gelijke componenten erven hem (zie `gelijktrekken` in `keuze.json`).

| id | Etiket | Regel |
|---|---|---|
| `focus` | Focus invoer | Een invoerveld met focus krijgt overal dezelfde groeiende onderlijn naast de verplichte focusrand, en niets anders. |
| `aanwijzen` | Aanwijzen en indrukken | Aanwijzen verandert kleur of hoogte en indrukken geeft een korte indruk van hoogstens 120 ms; niets volgt de aanwijzer. |
| `optillen` | Optillen en diepte | In rust ligt een vlak stil op zijn niveau; alleen een klikbaar of gekozen vlak tilt één stap op, en een vaste balk komt pas bij scrollen los. |
| `overlay` | Overlay komt binnen | Venster, lade, menu en tooltip komen uit hun oorsprong (knop of rand) met vervagen en een kleine schaal of verschuiving in 200 tot 300 ms; alleen een modaal venster zet de pagina achter een sluier. |
| `bezig` | Laden en bezig | Bezig staat op de plek waar het wacht (skelet in de maat van de inhoud, ring in de knop), met tekst, en beweegt alleen zolang het duurt. |
| `vulling` | Waarde als vulling | Een balk of ring groeit eenmaal tot de waarde en beweegt daarna alleen als de waarde verandert; geen golf, stroom of glans erin. |
| `geslaagd` | Geslaagd en bevestigd | Een geslaagde handeling tekent op de plek van de handeling een vinkje met tekst en keert na enkele seconden terug; vonkjes alleen bij een echte afronding. |
| `fout` | Fout en herstel | Een fout verschijnt pas na het verlaten van het veld of bij een geblokkeerde handeling, valt zacht in met tekst, en een herstel bevestigt met een klein vinkje; schudden alleen bij een geweigerde handeling. |
| `toestand` | Toestand wisselt | Een label, melding of balk die van toestand verandert, vloeit op dezelfde plek over in kleur, pictogram en tekst in plaats van te verdwijnen en terug te komen. |
| `getal` | Getal verandert | Een teller of aantal dat verandert rolt kort in de richting van de wijziging; een bedrag licht kort op en rolt niet; optellen alleen bij het eerste tonen van een kerncijfer. |
| `selecteren` | Selecteren en afvinken | Kiezen of afvinken toont de keuze in het element zelf (vinkje tekent zich of punt groeit, hoogstens 200 ms), zonder effect buiten het element. |
| `actieve-plek` | Actieve plek | De markering van de actieve plek (tab, menu-item, pagina, segment, stap) glijdt naar de nieuwe plek, zodat zichtbaar is waar men naartoe ging. |
| `ordenen` | Sorteren en verplaatsen | Bij sorteren, filteren, toevoegen, verwijderen of slepen glijden de items naar hun nieuwe plek; een verwijderd item krimpt weg met ongedaan maken. |
| `uitklappen` | Uitklappen | Uitklappen laat de hoogte en de doorzichtigheid in één vloeiende beweging veranderen en draait de pijl; geen extra lijnen, glans of omdraaien. |
| `ai-voorstel` | AI-voorstel | Een AI-voorstel herkent men aan het vaste pictogram, het herkomstlabel en een gestippelde of paarse rand, niet aan beweging; beweging alleen voor bezig en eenmalig voor een nieuw voorstel. |
| `lege-toestand` | Lege toestand | Een lege toestand en het eerste gebruik tonen stil wat er ontbreekt en één actie; niets zweeft of deint. |
| `aandacht` | Aandacht vragen | Aandacht voor iets nieuws (melding, tip, deadline) speelt hoogstens twee rustige cycli bij het verschijnen en staat daarna stil; nooit een slingerende bel of eindeloze puls. |
| `inhoud-verschijnt` | Inhoud verschijnt | Grafieken, tijdlijnen en lijsten bouwen zich alleen bij het eerste tonen van het scherm eenmaal op, samen hoogstens 600 ms, en nooit bij filteren of bladeren. |
| `zware-handeling` | Zware handeling | Een onomkeerbare of verzendende handeling vraagt een expliciete bevestiging van precies wat er gebeurt (I7); vasthouden alleen voor verwijderen van niet-fiscale gegevens, nooit voor verzenden. |
| `invoerhulp` | Invoerhulp | Invoerhulp (masker, live voorbeeld, uitleg in gewone taal, opschonen) helpt zonder of met nauwelijks beweging en verandert alleen mee met de invoer. |
| `sfeer` | Sfeer en glans | Glans, aurora, draaiende randen en tekenende decoraties zijn puur decoratief en mogen alleen als accent binnen het bewegingsbudget. |

### 2.1 Gekozen uitwerking per familie en waarom

| Familie | Uitwerking (component: variant) | Waarom deze |
|---|---|---|
| Focus invoer | Invoerveld: *Groeiende onderlijn*; tekstvak *Groeiende focuslijn* wordt gelijkgetrokken | De rustigste vorm die naast de verplichte focusrand (`.anim-focus`, WCAG 2.4.7) past; lange formulieren en boekschermen verdragen niet meer. *Verloopring bij focus* blijft als accent voor één veld bij het eerste gebruik |
| Aanwijzen en indrukken | Knop: *Fysieke druk*; links: Koppeling *Uitgroeiende streep*, Broodkruimels *Groeiende lijn* | Sluit aan op de bestaande `.anim-druk` (schaal 0,97, 120 ms); effecten die de aanwijzer volgen zijn in de inventaris al verworpen (ANIMATIES-FO §7.1 #25) |
| Optillen en diepte | Kaart: *Hoogteniveaus*; Kerncijfer: *Tegels die optillen*; Paginakop en Bovenbalk: *… die bij scrollen loskomt* | De diepte waar de operator om vroeg, maar alleen waar zij iets betekent: klikbaar, gekozen of losgekomen bij scrollen |
| Overlay komt binnen | Dialoog: *Schalen vanuit de knop*; Actiedialoog: *Venster uit zijn knop*; Menu: *Ontvouwen vanuit de knop*; Tooltip: *Uitgroeien uit de trigger*; Toast: *Gestapelde toasts*; Hulp: *Paneel dat inschuift* | Eén principe voor alle overlays: komen uit hun oorsprong (Fluent: *Consistent*, gelijke ingangen gelijk openen en sluiten) |
| Laden en bezig | Toestanden: *Skelet naar inhoud*; Laadindicator: *Zachte staart*; Statusregel: *Bezig wordt klaar* | Op de plek waar het wacht, met tekst; voorkomt verspringen (ANIMATIES-FO §7.2 #4) |
| Waarde als vulling | Percentage: *Met minibalk*; Voortgangsbalk: *Aandacht bij bijna vol*; Bestandskiezer en -tegel: *Voortgangsring …* | Groeit eenmaal en vertelt de waarde; golven en glans (*Vloeibaar*, *Vullen met glans*) voegen niets toe |
| Geslaagd en bevestigd | Kopieerknop: *Vinkje tekenen*; Formuliervoet: *Opslaan wordt bevestiging* | Eén vorm (vinkje dat zich tekent, `SuccesVinkje`) op de plek van de handeling, geen aparte toast |
| Fout en herstel | Veldfout: *Rustig controleren*, met de melding bij verlaten van het veld en het vinkje van *Opgelost* | Geen fout tijdens het typen; schudden alleen bij een geweigerde handeling (ANIMATIES-FO §7.1 #38: *beperkt*) |
| Toestand wisselt | Statuslabel: *Statuswissel*; Melding: *Stil bijwerkend*; Systeembalk: *Toonwissel*; Statusbalk: *Offline-overgang* | Op dezelfde plek overvloeien in plaats van verdwijnen en terugkomen |
| Getal verandert | Bedrag: *Oplichten bij wijziging*; Aantal: *Plus één*; Teller: *Rollend getal* | Bedragen rollen niet (de cijfers zijn heilig, UI-spec U6); tellers mogen de richting tonen |
| Selecteren en afvinken | Selectievakje: *Tekenend vinkje*; Keuzekaarten: *Vinkje dat zich tekent*; Chip: *Vinkje dat inspringt* | Dezelfde vinkvorm als *geslaagd*, alleen in het element zelf |
| Actieve plek | Tabbladen: *Glijdende onderstreping*; Zijmenu en Lijst-detail: *Glijdende markering*; Paginering: *Verschuivende pil* | Sluit aan op `.anim-tab-indicator` en `.anim-nav`; laat zien waar men naartoe ging (Fluent: *Connected*) |
| Sorteren en verplaatsen | Sorteerbaar: *FLIP-sortering*; Sleepzones: *Oppakken en verzinken*; Tagveld: *Chips glijden in en krimpen weg* | Zichtbaar wat verschoof; alleen na een eigen handeling |
| Uitklappen | Uitklapper: *Zachte hoogte*; Meer-uitleg: *Pijltje dat meedraait* | Eén vloeiende beweging; omdraaien en vouwen (*Brief vouwt open*, *Omdraaien voor toelichting*) zijn decor |
| AI-voorstel | AI-knoppen: *Glinsterend pictogram*; AI-label: *Herkomst die uitklapt*; AI-voorstel: *Verschil: nu en voorstel* | Herkenbaar aan pictogram en herkomst, niet aan beweging; het diff-patroon staat al in de UI-spec (§5.8) |
| Lege toestand | Toestanden: *Lege tabel* als vorm (de zwevende map van *Lege toestand* vervalt) | Een zwevende illustratie is in de inventaris al afgewezen (ANIMATIES-FO §7.1 #60) |
| Aandacht vragen | Geen standaard; de tip verschijnt met de bestaande `.anim-tip` | Aandacht is per definitie uitzondering; slingerende bellen zijn afgewezen (§7.1 #71) |
| Inhoud verschijnt | Grafiek: *Groeiende staven*; Lijst: *Gestaffeld inschuiven* (`.anim-lijst-in`) | Alleen bij het eerste tonen, één keer (NN/g: herhaalde animatie wordt een drempel) |
| Zware handeling | Controleoverzicht: *Vingerafdruk en verse code*; Briefdocument: *Verzenden vraagt bevestiging* | I7: bevestigen van precies wat er gaat; vasthouden nooit voor verzenden (§7.1 #64) |
| Invoerhulp | Datumveld: *Lezing in gewone taal*; Tijdveld: *Uitgesproken tijd*; Adresveld: *Live envelopvoorbeeld* | Helpt zonder beweging; vangt tikfouten |
| Sfeer en glans | Geen standaard; hoogstens als accent binnen budgetregel 3 | Puur decoratief |

## 3. Rol en sterkte

| Rol | Betekenis | Voorbeelden |
|---|---|---|
| `functioneel` | Vertelt de gebruiker iets: toestand, terugkoppeling, fout, voortgang, oriëntatie | focus, vinkje, fout, bezig, vulling, teller |
| `ondersteunend` | Maakt een verband duidelijk: diepte, hiërarchie, herkomst, richting | optillen, overlay uit de knop, glijdende markering, uitklappen |
| `decoratief` | Plezier en merkgevoel; vertelt niets dat er zonder niet ook staat | glans, aurora, kanteling, lichtvlek, vonkjes, draaiende rand |

| Sterkte | Betekenis |
|---|---|
| `geen` | Geen beweging; het effect is vorm, kleur of tekst (bijvoorbeeld *Conceptwatermerk*, *Afsluitlijnen*) |
| `subtiel` | Kort (hoogstens 300 ms), klein (hoogstens enkele pixels of 4% schaal), op één element |
| `duidelijk` | Groter, langer of over meerdere elementen; trekt de blik |

De rol en sterkte per variant staan in `keuze.json`. Over alle 912 varianten: 473 functioneel, 311 ondersteunend,
128 decoratief. De indeling is een oordeel op de titel en de noot van elke variant, niet gemeten in de browser
(§12).

## 4. Het bewegingsbudget

Deze regels gelden per scherm, voor alles wat tegelijk in beeld is. Ze staan in dezelfde volgorde in `keuze.json`
(`budget`).

1. Functionele terugkoppeling op een handeling van de gebruiker (focus, indrukken, kiezen, geslaagd, fout, bezig) mag altijd, met hoogstens één effect per element per handeling.
2. Ondersteunende beweging (optillen, uitklappen, glijdende markering, binnenkomst van een overlay) speelt alleen op het element waarmee de gebruiker bezig is of dat door zijn handeling verschijnt.
3. Hoogstens één decoratief effect tegelijk in beeld, alleen op een plek die in de matrix het niveau Rijk heeft, en het speelt hoogstens één keer per opening van het scherm.
4. Eindeloze beweging alleen voor bezig of live, hoogstens twee tegelijk in beeld, en zij stopt zodra die toestand voorbij is.
5. Beweging die zonder handeling start (inhoud verschijnt, aandacht, optellen) speelt alleen bij het eerste tonen van het scherm, hoogstens twee cycli en samen hoogstens 600 ms, en nooit bij filteren, sorteren of bladeren.
6. Duur: reacties 100 tot 200 ms, overlays en uitklappen 200 tot 300 ms, inhoud die verschijnt samen hoogstens 600 ms; langer alleen voor bezig en voor vasthouden.
7. Zolang de focus in een invoerveld staat, start buiten dat veld geen nieuwe beweging, behalve de directe terugkoppeling van die invoer (een afhankelijk totaal dat kort oplicht) en een bezig-indicator die al liep.
8. Effecten die de aanwijzer volgen (lichtvlek, kanteling, magneet) zijn nooit een standaard en komen nooit in tabellen, lijsten of invoer- en boekschermen.
9. Bedragen tellen alleen op bij het eerste tonen van een kerncijfer buiten invoer- en boekschermen; een bedrag dat verandert licht kort op, en de eindwaarde staat altijd exact en direct voorleesbaar in de tekst.
10. Een element dat de gebruiker vele keren per dag ziet of bedient (lijstrij, tab, menu, commandopalet, vergrendelscherm) krijgt hoogstens subtiele beweging.
11. Geen informatie hangt alleen aan beweging: met `Alle animaties uit` staat direct de eindtoestand en blijft alles begrijpelijk.
12. Alleen `transform`, `opacity`, `filter` of een `@property`-waarde beweegt, en elk effect valt onder de animatiecategorie van zijn rol, zodat de bestaande schakelaars het kunnen uitzetten.

**Vastgelegde uitzonderingen op regel 12 (BUDGET-R12-1, besluit operator 14-12-2026).** Alleen deze vier eigenschappen
mogen daarnaast bewegen, en alleen binnen deze grenzen: het effect speelt één keer op een eigen handeling van de
gebruiker (focus, openen, aanvinken, naar een andere pagina gaan), de duur blijft binnen de banden van regel 6, en met
minder beweging of `Alle animaties uit` staat direct de eindtoestand (regel 11).

| # | Eigenschap | Component(en) | Waarom geen `transform` of `opacity` | Herkomst |
|---|---|---|---|---|
| 1 | `background-size` | focuslijn van `invoerveld` | Een `<input>` heeft geen pseudo-element; een lijn met `transform` vraagt een extra element om het veld | De catalogusbron (`deel-a.mjs`, *Groeiende onderlijn*) schaalt een `::after` van een omhullend element; de uitzondering geldt voor een port zonder dat element |
| 2 | hoogte (`height` of `block-size`), met `overflow` of `content-visibility` als discrete overgang | `uitklapper` (en daarmee `uitklapkop` en de details van `tijdlijn`) en het antwoordveld van `reactiedraad` | De familie *uitklappen* vraagt hoogte en doorzichtigheid in één beweging; een `transform` kan inhoud niet openen zonder de tekst te persen of de ruimte eronder te laten springen | Catalogusbron: `nieuw/uitklapper.mjs` (*Zachte hoogte*, `block-size` via `::details-content` en `interpolate-size`) en `nieuw/reactiedraad.mjs` (*Antwoordveld klapt uit*, dezelfde beweging met `grid-template-rows`). De 420 ms van de uitklapper in de bron valt buiten regel 6; de uitzondering geldt alleen binnen de band van 200 tot 300 ms |
| 3 | `stroke-dashoffset` | het vinkje van `selectievakje`, `keuzekaarten`, `takenlijst` en `kopieerknop` | Een vinkje dat zich tekent, is een pad dat langer wordt; `transform` en `opacity` kunnen een pad niet tekenen | Catalogusbron: *Tekenend vinkje* (`nieuw/selectievakje.mjs`), *Vinkje dat zich tekent* (`extra/keuzekaarten.mjs`), *Afvinken met getekend vinkje* (`deel-b.mjs`) en *Vinkje tekenen* (`nieuw/kopieerknop.mjs`); de 350 ms van het vinkje in `deel-b.mjs` valt buiten regel 6, de uitzondering geldt alleen binnen de band van 100 tot 200 ms |
| 4 | `width` en `height` van `::view-transition-group` | `tabbladen` (links naar een andere pagina) en `stapper` | Bij een view transition tussen pagina's animeert de browser zelf positie en maat van de groep; de auteur kiest die eigenschappen niet | Niet in de catalogusbron: die schuift de markering binnen één pagina met `transform`. De uitzondering geldt voor een port die de markering naar een andere pagina laat meegaan |

Elke andere eigenschap die beweegt, ook een kleur, schaduw, rand of maat in een catalogusvariant zelf, valt niet onder
deze uitzonderingen en vraagt een besluit van de operator.

**Toetsbaar maken (voorstel, `ONTWERP`).** Bij de overname krijgt elk effect een attribuut met zijn rol (bijvoorbeeld
`data-im-rol="decoratief"`) en een categorie (§6). Een Playwright-test opent een scherm, wacht een seconde zonder
invoer en telt met `document.getAnimations()` de lopende animaties: eindeloze alleen met rol bezig of live en hoogstens
twee (regel 4), decoratieve hoogstens één (regel 3), en niets in de eerste 600 ms dat na 600 ms nog loopt behalve
bezig (regel 5). Regel 11 is de bestaande controle met `animaties-uit`. Regels 7 en 8 zijn te toetsen met een test die
een veld focust en daarna dezelfde telling doet. Dit is niet gebouwd.

**Grondslag.** NN/g (*The Role of Animation and Motion in UX*): beweging in de periferie trekt de aandacht van de taak
af en herhaalde animatie wordt een drempel (regels 5, 7, 10). NN/g (*Executing UX Animations: Duration and Motion
Characteristics*): de meeste animaties 100–500 ms, eenvoudige terugkoppeling ongeveer 100 ms, een venster 200–300 ms,
hoe vaker hoe korter (regels 6, 10). Fluent 2 en Windows Motion: beweging met doel, *Consistent* (gelijke ingangen
openen en sluiten gelijk), beweging elders op het scherm leidt af, plezier is *kort en vluchtig* (regels 2, 3).
WCAG 2.2.2: automatisch bewegende inhoud van meer dan vijf seconden moet te pauzeren zijn (regel 4: alleen bezig en
live, die ophouden). WCAG 2.3.3: beweging door interactie moet uit te zetten zijn (regels 11, 12). De productkeuze van
120–220 ms (ANIMATIES-FO §1, UI-spec §2.4) valt binnen de bandbreedte van NN/g.

## 5. Plaats bepaalt de rijkdom

Het niveau van een plek is een **plafond**: daar mag hoogstens dit niveau. Een gebruiker kan het met de bestaande
schakelaars alleen verlagen (§6).

| Schermsoort (voorbeelden) | Niveau | Functioneel | Ondersteunend | Inhoud verschijnt, aandacht, optellen | Decoratief | Aanwijzer volgt |
|---|---|---|---|---|---|---|
| Invoer en boeken: bank, journaal en memoriaal, btw-aangifte, factuur, inkoop, salaris | Rustig | ja | alleen na een handeling | nee | nee | nee |
| Lijsten en tabellen: facturen, mutaties, relaties, auditlog | Rustig | ja | alleen na een handeling | nee | nee | nee |
| Rapporten en documenten: balans, W&V, brief, documentviewer | Rustig | ja | alleen na een handeling | nee | nee | nee |
| Aanmelden en vergrendelen (komt elke 15 minuten terug, LOCK-2) | Rustig | ja | alleen na een handeling | nee | nee | nee |
| Instellingen | Standaard | ja | ja | eenmaal bij openen | nee | nee |
| Dashboard | Standaard | ja | ja | eenmaal bij openen (kerncijfers, grafiek, activiteit) | nee | nee |
| AI-functies: AI-centrum, werkvoorraad, voorstellen | Standaard | ja | ja | eenmaal; *nieuw voorstel* eenmalig | nee | nee |
| Hub en chat | Standaard | ja | ja; live en typt mogen eindeloos zolang zij gelden | eenmaal | nee | nee |
| Mobiele app (metgezel) | Standaard | ja | ja | eenmaal | nee | n.v.t. (geen aanwijzer) |
| Onboarding, eerste gebruik, lege toestanden | Rijk | ja | ja | eenmaal | hoogstens één accent | alleen als dat accent |
| Afronden en succes: aangifte ingediend, jaar afgesloten, wizard voltooid | Rijk | ja | ja | eenmaal | hoogstens één accent (bijvoorbeeld *Succes met vonkjes*) | nee |

De schermsoorten komen uit UI-spec §5 (dashboard, lijst, detail en formulier, document, rapport, wizard,
meldingscentrum, AI-interactie) en §7b (mobiel). *Rustig* voor invoer en boeken volgt uit U7 (rustige,
vertrouwenwekkende taal), U5 (toetsenbord eerst, snel) en budgetregel 7; *Rustig* voor aanmelden volgt uit regel 10.

## 6. Belevingsniveaus en de ene schakelaar

Er komt **geen nieuwe instelling**. Sinds besluit operator KEUZE-1-A6/B2 (25-11-2026) heeft de kaart *Animaties en
effecten* (ANIMATIES-FO §4) nog maar één schakelaar, *Animaties* (standaard aan); de categorieën `micro`, `pagina`,
`grafieken`, `tips` en `premium` en de extra *premiumEffecten* zijn vervallen. De gebruiker kiest dus alleen tussen
twee toestanden:

| Niveau | Wat mag | Zo stelt de gebruiker het in |
|---|---|---|
| Geen | niets beweegt; eindtoestand direct, ook in de immersieve laag | *Animaties* uit (`html.animaties-uit`) |
| Volgens de plek | wat de plek toestaat (Rustig, Standaard of Rijk, §5) | *Animaties* aan (de fabrieksinstelling) |

Rustig, Standaard en Rijk blijven een **ontwerpregel per plek** (§5), geen keuze van de gebruiker. Een effect krijgt bij
de overname geen categorie meer. De eerdere afwijking rond *Premium uit* (THEMA-IMMERSIEF-FO §5, vraag Q2) en
beslispunt 5 zijn met KEUZE-1-A6/B2 vervallen. De eerder voorgestelde instelling *Immersie* (THEMA-IMMERSIEF-FO §8)
blijft `ONTWERP` en is niet nodig. Een nieuwe instelling vraagt eerst een Stitch-ontwerp (CLAUDE.md §4.12).

## 7. Kiezen in drie stappen

Voor een ontwikkelaar of agent (staat ook in `keuze.json` onder `kiezen`):

1. Zoek het component op in `tools/componenten/immersief/keuze.json` en neem de variant onder `standaard`: dat is het gedrag van dat component op elke plek.
2. Gebruik de variant onder `accent` alleen op de plek of het moment dat de reden noemt; is het accent decoratief, dan alleen op een plek met het niveau Rijk in de matrix van `docs/IMMERSIEF-BEELDTAAL.md` en als er op dat scherm nog geen ander decoratief effect staat.
3. Tel vóór oplevering de bewegingen op het scherm tegen het bewegingsbudget; past het niet, ga terug naar de standaard of naar geen beweging, nooit naar meer.

Een effect dat in geen variant van het component staat, wordt niet verzonnen: dan geldt de familieregel en wordt de
afwijking gemeld.

## 8. Varianten met diepte

Van de 32 componenten met diepte wordt bij 11 een dieptevariant de standaard (Knop, Kaart, Paginakop, Zoekkeuze,
Sleepzones, Actiedialoog, Avatar, Bovenbalk, Kerncijfer, Schermvullende kaartpagina, Toast) en bij 4 het accent (Knop,
Dialoog, Keuzekaarten, Kerncijfer). Bij de overige 19 blijft de dieptevariant alternatief, omdat een gewone variant de
familieregel beter toont (bijvoorbeeld Menu: *Ontvouwen vanuit de knop*) of omdat de diepte daar alleen sfeer geeft
(Rapportcontainer, Briefdocument). Hun hoogteniveaus (1 rust, 2 opgetild, 3 zwevend, 4 venster) worden niet per
component overgenomen maar één keer als schaduwtokens vastgelegd bij de eerste overname (beslispunt 10); daarna
gebruiken alle overlays en kaarten dezelfde niveaus.

## 9. Toets op drie echte schermen

Gelezen in `apps/web/src/paginas/`: welke componenten er samen op staan, met de standaardkeuzes uit `keuze.json`.

**Dashboard** (`DashboardPagina.tsx`, niveau Standaard). Op het scherm: Kaart, Knop, Melding (8×), Skelet, Laden,
LegeToestand, TipPromptKaart, BannerKaart, de *Ik wil*-tegels (`app/IkWil.tsx`, met Statuslabel), de widgets
(`widgets/WidgetGrid.tsx`, met Grafiek en Bedrag), VolgendeStapKaart en SignaleringenKaart; daaromheen Zijmenu en
Statusbalk (`app/Frame.tsx`).
- Bij openen, zonder handeling: kerncijfers tellen op (600 ms, bestaand `TelCijfer`), de staven van een widget groeien,
  de activiteitenlijst schuift gestaffeld binnen, de tip verschijnt (`.anim-tip`). **Correctie 25-11-2026:** de
  eerdere afleiding dat de kerncijfers gestaffeld verschijnen (ongeveer 720 ms) klopte niet met de code. De widgets
  verschijnen samen (`widget-verschijn`, 400 ms, zonder vertraging) en tellen in 600 ms (`KERNCIJFER_TELDUUR_MS`,
  `useTelAnimatie`); `.anim-lijst-in` staat alleen op de meldingenpagina. Regel 5 wordt dus gehaald; tests in
  `packages/ui/src/animaties.test.tsx` en `apps/web/src/widgets/widgets.test.tsx` bewaken dat (KEUZE-1-A7).
- Decoratief: 0 (de banner krijgt geen glans: het dashboard is geen Rijk-plek). Eindeloos: hoogstens de synclijn van de
  statusbalk en één laadindicator; regel 4 gehaald. Aanwijzer volgt: niets; regel 8 gehaald.

**Bankmutaties** (`BankMutatiesPagina.tsx`, niveau Rustig). Op het scherm: Paginakop, Kaart, Keuzelijst (3×),
Invoerveld (2×), Tabel met TabelRij en TabelCel, Sorteerbaar, Paginering, Statuslabel, LegeToestand, LaadSkelet,
Melding.
- Bij openen alleen *Skelet naar inhoud*. Na handelingen: rij-tint bij aanwijzen, FLIP bij een zelfgekozen sortering,
  de pil van de paginering, de focuslijn in het zoekveld. Filteren tijdens het typen laat rijen direct verdwijnen zonder
  beweging (regels 5 en 7). Geen optellen, geen decor, geen aanwijzer-effect. Budget gehaald zonder aanpassing.

**Factuurformulier** (`FactuurEditor.tsx`, niveau Rustig). Op het scherm: Paginakop, Kaart (4×), Invoerveld (7×),
Keuzelijst (4×), Zoekkeuze (3×), Bedrag (6×), Knop (21×), Melding (8×), Statuslabel, Dialoog en de AI-regel voor de
btw-code.
- Typen in een prijs: de onderlijn van dat veld en het kort oplichten van subtotaal, btw en totaal (drie elementen, elk
  één effect). Dat is directe terugkoppeling van die invoer en daarom toegestaan door regel 7; zonder die uitzondering
  zou regel 7 het oplichten verbieden. De zoekkeuze voor de relatie zweeft als overlay; opslaan wordt in de voet een
  bevestiging. Decor: 0. Budget gehaald.

**Sceptische eigen toets.** Van de 106 standaardvarianten is er **geen** decoratief (65 functioneel, 41
ondersteunend; 99 subtiel, 7 geen beweging, 0 duidelijk). Van de 13 accenten zijn er 3 decoratief (*Verloopring bij
focus*, *Succes met vonkjes*, *Verloop in de tekst*; de laatste beweegt niet). Gelijke componenten zijn gelijk
behandeld: alle invoervelden erven één focus, alle overlays komen uit hun oorsprong, alle vinkjes tekenen zich, alle
actieve plekken glijden. Waar de beste variant van een component net anders is, staat bij 67 componenten in
`gelijktrekken` wat aan te passen. Zwakke plekken: de indeling is gemaakt op titel en noot, niet op een meting; enkele
standaarden zijn een functie meer dan een effect (bijvoorbeeld *Plakken en opschonen*), omdat het component geen
effectvariant had die bij de familie past.

## 10. Verworpen alternatieven

| Alternatief | Waarom niet |
|---|---|
| Alles vrij laten (elke ontwikkelaar kiest per scherm) | 912 keuzes zonder regel; gelijke componenten gaan verschillen (Fluent *Consistent* geschonden) en niemand bewaakt wat er samen op een scherm gebeurt |
| Alles uit (alleen het sobere component) | Gooit ook de functionele terugkoppeling weg (vinkje, fout, bezig, richting) die volgens NN/g wel helpt; de operator wil de varianten juist gebruiken |
| Per component laten kiezen door een mens | 106 beslissingen op smaak, zonder samenhang tussen componenten en zonder budget per scherm; de vraag van de operator was juist dat dit te moeilijk is |
| Een nieuwe instelling *Immersie* bouwen | Niet nodig (§6) en vraagt eerst een Stitch-ontwerp |
| Rijk als standaard voor het hele product | In strijd met U7 en met NN/g over herhaling; boekschermen worden dagelijks urenlang gebruikt |

## 11. Bevindingen

| Beschrijving | Bewijs | Impact | Ernst | Status | Voorgestelde actie |
|---|---|---|---|---|---|
| *Vasthouden om te bevestigen* gebruikt vasthouden voor verzenden | Controleoverzicht variant 1; ANIMATIES-FO §7.1 #64 (*nooit voor verzenden, I7*) | Wie hem overneemt, schendt een vastgelegde regel | MEDIUM | RESOLVED | Herschreven op 25-11-2026 naar *Totaal overtypen om te bevestigen* (`immersief/nieuw/controleoverzicht.mjs`), door een sceptische reviewer akkoord bevonden |
| Bellen die slingeren of zwaaien | Meldingencentrum *Slingerbel*, Bovenbalk *Meldingenbel die zacht schommelt*, Teller *Pop en zwaaiende bel*; ANIMATIES-FO §7.1 #71 (*afleidend*) | Idem | LOW | RESOLVED | In `keuze.json` gemarkeerd met `let_op`: de catalogus toont *Niet overnemen* en een test weigert zo'n variant als standaard of accent |
| Magneet-effecten | Knop *Spotlight en magneet*, Hulpknop *Magnetische hulp*, Schakelaar *Magneetrij*, Koppeling *Magneetknop*; ANIMATIES-FO §7.1 #25 (*nee*) | Idem | LOW | RESOLVED | Idem (`let_op`) |
| Zwevende illustratie in een lege toestand | Toestanden *Lege toestand*; ANIMATIES-FO §7.1 #60 (*afleidend*) | Idem | LOW | RESOLVED | Idem (`let_op`) |
| Duur in de catalogusregels wijkt af van het product | README immersief regel 4 (200–600 ms voor reacties) tegenover ANIMATIES-FO §1 en UI-spec §2.4 (120–220 ms) | Varianten voelen trager dan het product; overname moet de duur aanpassen | MEDIUM | REPORTED | Beslispunt 3 |
| De UI-spec zegt dat beweging de systeeminstelling volgt | UI-spec §2.1 (*Respecteert de systeeminstelling reduceer beweging*) tegenover ANIM-1 (09-11-2026, alleen de eigen schakelaars) | Tegenstrijdige documentatie | LOW | REPORTED | UI-spec §2.1 laten corrigeren naar ANIM-1 |
| De noot van de zoekveldvarianten bevat tekst uit de variant zelf | `nootVan` in `genereer-handleiding.mjs` geeft voor alle acht zoekveldvarianten tekst die begint met *Er is niets voor …*; zichtbaar in IMMERSIEF-HANDLEIDING.md | De handleiding toont een verminkte uitleg | LOW | RESOLVED | `nootVan` neemt sinds 25-11-2026 de laatste noot in de figuur; geen van de 848 varianten heeft nog een lege of verkeerde noot |
| Statusbalk *Periodeschakelaar (verkenning)* is volgens de eigen titel geen productgedrag | `immersief/` (statusbalk variant 3) | Kan per vergissing worden overgenomen | INFORMATIONAL | REPORTED | Alternatief laten |

## 12. Wat niet is vastgesteld

- **Wel vastgesteld** (script in deze sessie, met `laadCatalogus()` en `titelVan()` uit `genereer-handleiding.mjs`): `keuze.json` bevat alle 106 componenten en alle 912 varianten precies één keer, met titels gelijk aan de `<figcaption>`, en elke `standaard` en `accent` is een bestaande titel van dat component.
- De rol en sterkte per variant zijn een oordeel op titel en noot; de werkelijke duur en het aantal cycli van elke
  variant zijn niet in de browser gemeten. Status: `TE VALIDEREN` per variant bij de overname.
- De pagina's van Material 3 en Apple HIG over beweging konden in deze sessie niet worden gelezen (de pagina gaf geen
  tekst terug); zij staan daarom niet als bron in §14. ANIMATIES-FO §7 verwijst er wel naar.
- Of de dashboardtelling in de praktijk boven 600 ms uitkomt, is uit de code afgeleid, niet gemeten.
- De toetsing van §4 bestaat niet; het budget is nu een ontwerpregel.

## 13. Beslispunten voor de operator

Bij elk punt de aanbeveling en de standaardkeuze; zolang de operator niet beslist, geldt de standaardkeuze. Dertien
punten; de punten 12 en 13 zijn inmiddels gebouwd en punt 7 grotendeels. De open punten staan sinds 25-11-2026 ook op een
beslispagina voor de operator (CLAUDE.md §4.14), samen met de open vragen van `THEMA-IMMERSIEF-FO.md` §10.

| # | Beslissing | Aanbeveling en waarom | Standaardkeuze | Gevolg |
|---|---|---|---|---|
| 1 | De 21 families met hun regel als productbreed gedrag aannemen | Ja: één regel per situatie maakt de keuze per component afleidbaar en houdt gelijke componenten gelijk | Voorstel geldt als richting voor de overname; niets gebouwd | Bij elke overname is de familieregel bindend; afwijken vraagt een besluit |
| 2 | Het bewegingsbudget (12 regels) bindend maken voor elk scherm met een overgenomen variant | Ja: het is het enige dat bewaakt wat er samen gebeurt | Richtlijn, niet bindend | Een scherm dat het budget overschrijdt, wordt niet opgeleverd |
| 3 | Duur: reacties 100–200 ms en overlays 200–300 ms (product en NN/g) in plaats van 200–600 ms uit de catalogusregels | Ja: het product en NN/g zijn het eens; trage reacties voelen stroperig in een boekscherm | Productduur (`--anim-*`) geldt bij de overname | README immersief regel 4 aanpassen; varianten worden bij overname korter |
| 4 | Niveaus per plek als plafond (§5), te verlagen met de bestaande schakelaars; geen nieuwe instelling | Ja: dekt Rustig, Standaard en Rijk zonder nieuw scherm | Geen nieuwe instelling (THEMA-IMMERSIEF-FO Q5 blijft *nu niet*) | Elk scherm krijgt een niveau in zijn ontwerp |
| 5 | **Vervallen door KEUZE-1-A6/B2 (één schakelaar *Animaties*).** Elk effect krijgt bij de overname de categorie van zijn rol; *Premium uit* zet dan alleen decor stil | Ja: nu staat ook een spinner stil bij *Premium uit*, wat functionele informatie wegneemt | THEMA-IMMERSIEF-FO §5 blijft gelden (Premium = alle beweging) | Verfijnt vraag Q2; een regel in `tokens.css` en een attribuut voor de rol |
| 6 | Dashboardtelling binnen 600 ms brengen | Telling niet meer staffelen (kerncijfers verschijnen samen, tellen 600 ms) | Zoals nu (de code telt al samen in 600 ms; de 720 ms was een onjuiste afleiding, gecorrigeerd 25-11-2026) | Kleine wijziging in het dashboard |
| 7 | Varianten in strijd met de inventaris (§11) | Laten staan als alternatief met het etiket *Niet overnemen* (gebouwd op 25-11-2026 met `let_op` in `keuze.json`); *Vasthouden om te bevestigen* is herschreven | Alternatief, nooit standaard of accent | De catalogus blijft volledig; niemand neemt ze per vergissing over. Open blijft alleen of de operator ze liever laat vervangen |
| 8 | Decoratieve accenten beperken tot de drie in `keuze.json` | Ja: decor blijft zeldzaam en hoort bij een moment | Zoals `keuze.json` | Andere decoratieve varianten blijven verkenning |
| 9 | Dashboard op Standaard, niet Rijk (de banner zonder glans) | Ja: het dashboard is de dagelijkse startpagina (regel 10) | Standaard | De bannerkaart krijgt geen accent |
| 10 | Hoogteniveaus 1–4 één keer als schaduwtokens vastleggen | Ja, bij de eerste overname van een dieptevariant | `ONTWERP` | Alle kaarten en overlays dezelfde diepte |
| 11 | Toetsing van het budget met Playwright en `document.getAnimations()` bouwen | Ja, met de eerste overname | `ONTWERP` | Het budget wordt een poort in plaats van een afspraak |
| 12 | De catalogus toont bij elke variant het etiket van de familie, de rol en *standaard* of *accent* | Gebouwd op 25-11-2026 (`tools/componenten/keuze.mjs`): etiket per variant, de schakelaar *Alleen de keuze* en het blok *Keuzehulp* bovenaan | Gebouwd | De keuze is zichtbaar waar men kijkt |
| 13 | Nieuwe componenten krijgen bij toevoegen meteen een regel in `keuze.json` | Gebouwd op 25-11-2026: `catalogus.test.mjs` faalt op een component zonder keuze, op een titel die niet bestaat en op een gekozen variant met `let_op` | Gebouwd | `keuze.json` raakt niet achter |

## 14. Bronnen (in deze sessie gelezen, 25-11-2026)

- NN/g, *The Role of Animation and Motion in UX*: <https://www.nngroup.com/articles/animation-usability/>
- NN/g, *Executing UX Animations: Duration and Motion Characteristics*: <https://www.nngroup.com/articles/animation-duration/>
- Microsoft Fluent 2, *Motion*: <https://fluent2.microsoft.design/motion>
- Microsoft Learn, *Motion in Windows*: <https://learn.microsoft.com/en-us/windows/apps/design/motion/>
- W3C, *Understanding SC 2.2.2 Pause, Stop, Hide*: <https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html>
- W3C, *Understanding SC 2.3.3 Animation from Interactions*: <https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html>
- In de repository: [`ANIMATIES-FO.md`](ANIMATIES-FO.md) §1, §4 en §7; [`THEMA-IMMERSIEF-FO.md`](THEMA-IMMERSIEF-FO.md) §5, §8 en §10;
  [`UI-UX-ONTWERPSPECIFICATIE.md`](../ui-ux/UI-UX-ONTWERPSPECIFICATIE.md) §1, §2 en §5;
  `packages/ui/src/animaties/voorkeur.ts` en `packages/ui/src/animaties.css`.

## 15. Keuze per component

De actuele keuze staat op één plek: [`tools/componenten/immersief/keuze.json`](../tools/componenten/immersief/keuze.json).
Daaruit worden gegenereerd:

- de tabel *Overzicht* in [`IMMERSIEF-HANDLEIDING.md`](IMMERSIEF-HANDLEIDING.md) (kolommen *Standaard* en *Accent* per
  component) en de regel *Keuze* bij elk component daar;
- de etiketten en het blok *Keuzehulp* in [`componenten.html`](componenten.html#keuzehulp).

Een eigen tabel in dit document zou bij elke nieuwe of hernoemde variant achterlopen; daarom staat zij hier niet meer
(de eerste versie van 25-11-2026 had haar wel). Stand bij het schrijven: 106 componenten met een standaard, 13 met een
accent; geen standaard is decoratief.
