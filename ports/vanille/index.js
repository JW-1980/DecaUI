/* Gegenereerd: index van alle poortcomponenten. */
window.DECA_PORT_INDEX = [
  {
    "id": "aantal",
    "naam": "Aantal",
    "categorie": "Weergave van getallen",
    "wat": "Aantal in NL-notatie met duizendtallen; rondt nooit af.",
    "props": "waarde, decimalen",
    "standaard": "Plus één",
    "accent": null,
    "heeftGedrag": false
  },
  {
    "id": "actiedialoog",
    "naam": "Actiedialoog",
    "categorie": "Vensters en context",
    "wat": "Dialoog voor één handeling (bevestigen of bewaren) op Dialoog: Annuleren en een primaire of gevaar-knop; tijdens bezig knoppen uit en niet te sluiten; fout als Melding (kritiek, of aandacht bij een weigering). Een promise uit onBevestig laat de dialoog zelf bezig en fout beheren (COMPONENT-STANDAARD-1, 30-11-2026). Tests: packages/ui/src/componenten/Actiedialoog.test.tsx.",
    "props": "open, titel, tekst, bevestigLabel, annuleerLabel, bevestigIcoon, gevaar, kanBevestigen, onBevestig, onSluit, onKlaar, bezig, fout, foutTitel, foutTekst, children",
    "standaard": "Venster uit zijn knop",
    "accent": null,
    "heeftGedrag": true
  },
  {
    "id": "adresveld",
    "naam": "Adresveld",
    "categorie": "Formulieren en invoer",
    "wat": "Samengestelde invoer voor een Nederlands adres: postcode, huisnummer, toevoeging, straat en plaats. Geen eigen postcodevalidatie en geen buitenlandse adreslogica; fouten per deel of voor de groep.",
    "props": "waarde, onWijzig, label, hulptekst, fout, fouten, alleenLezen, uitgeschakeld",
    "standaard": "Live envelopvoorbeeld",
    "accent": null,
    "heeftGedrag": false
  },
  {
    "id": "afbeelding",
    "naam": "Afbeelding",
    "categorie": "Formulier- en weergavebouwstenen",
    "wat": "Vast kader met verhouding en object-fit; verplichte alt of expliciet decoratief; terugval met Opnieuw proberen; met bijschrift een figure.",
    "props": "src, alt/decoratief, verhouding, pasIn, terugval, bijschrift",
    "standaard": "Terugval met herstel",
    "accent": null,
    "heeftGedrag": false
  },
  {
    "id": "aftelling",
    "naam": "Aftelling",
    "categorie": "Meerstapsformulieren",
    "wat": "Telt zelf af tot een eindtijd: Nog mm:ss geldig met een aflopende balk (Voortgangsbalk). Rekent op de klok, stopt na verlopen en bij verwijderen, roept onVerlopen één keer aan en meldt zich bij een schermlezer alleen bij nog één minuut en bij verlopen (aria-live=\"polite\").",
    "props": "tot (Date), onVerlopen, label, duur, className; hulpfunctie formatAftelling",
    "standaard": "Laatste minuut in aandacht",
    "accent": null,
    "heeftGedrag": true
  },
  {
    "id": "ai-knoppen",
    "naam": "AiKnop",
    "categorie": "AI en begeleiding",
    "wat": "Algemene AI-knop met popover, reden en lokale terugval.",
    "props": "label, uitleg, beschikbaar, redenUit, instellenHref, bezig, lokaal",
    "standaard": "Glinsterend pictogram",
    "accent": "Voorstel klaar met teller",
    "heeftGedrag": true
  },
  {
    "id": "ai-statusitem",
    "naam": "AiStatusitem",
    "categorie": "Statusbalkonderdelen",
    "wat": "De AI-samenvatting als koppeling en de voortgangschip met vulling tijdens het installeren (Vullende chip).",
    "props": "samenvatting, voortgang",
    "standaard": "Vullende chip",
    "accent": "Klaar-moment",
    "heeftGedrag": false
  },
  {
    "id": "bannerkaart",
    "naam": "BannerKaart",
    "categorie": "AI en begeleiding",
    "wat": "Advertentiekaart met plaatshouderbeeld, actie en uitleg.",
    "props": "id, label, titel, afbeelding, actie*, uitleg, onDismiss",
    "standaard": "Uitleg die openvouwt",
    "accent": null,
    "heeftGedrag": false
  },
  {
    "id": "bedrag",
    "naam": "Bedrag",
    "categorie": "Weergave van getallen",
    "wat": "Exacte bedragweergave die nooit afbreekt; EUR of vreemde valuta, drie typografieën.",
    "props": "waarde, teken, variant, valuta",
    "standaard": "Oplichten bij wijziging",
    "accent": null,
    "heeftGedrag": false
  },
  {
    "id": "bedragveld",
    "naam": "Bedragveld",
    "categorie": "Formulieren en invoer",
    "wat": "Bedrag in NL-notatie met niet-bewerkbaar €; normaliseert een ondubbelzinnige punt bij blur.",
    "props": "waarde, onWijzig, onGelezen, decimalen, valuta",
    "standaard": "Duizendtallen tijdens typen",
    "accent": null,
    "heeftGedrag": true
  },
  {
    "id": "bestandskiezer",
    "naam": "Bestandskiezer",
    "categorie": "Formulieren en invoer",
    "wat": "Een Knop die een verborgen bestandsveld opent (COMPONENT-STANDAARD-1, 30-11-2026): alleen de knop is focusbaar, het veld zit buiten de tabvolgorde en wordt na elke keuze geleegd, zodat hetzelfde bestand opnieuw gekozen kan worden. Alle Knop-props gelden. Controle op type en grootte blijft bij de aanroeper; sleepgebied en lijst met gekozen bestanden zijn nog kandidaat.",
    "props": "onKies(bestanden), accept, capture, multiple, disabled, bezig, alle Knop-props, ref (knop, open())",
    "standaard": "Voortgangsring om het bestandsicoon",
    "accent": null,
    "heeftGedrag": true
  },
  {
    "id": "bewaarstatus",
    "naam": "Bewaarstatus",
    "categorie": "Statusbalkonderdelen",
    "wat": "Automatisch bewaren met de lade Bewaargeschiedenis; alleen een mislukte opslag is een live-regio.",
    "props": "stand, laatsteBewaard, momenten, opnieuw, onNegeer, teksten",
    "standaard": "Stand vloeit over",
    "accent": "Vinkje na opslaan",
    "heeftGedrag": true
  },
  {
    "id": "briefdocument",
    "naam": "BriefDocument",
    "categorie": "Documenten en rapporten",
    "wat": "Brief of memo met afzender, geadresseerde, datum en body.",
    "props": "afzender, geadresseerde, datum, onderwerp, logo, voet",
    "standaard": "Verzenden vraagt bevestiging",
    "accent": null,
    "heeftGedrag": false
  },
  {
    "id": "bronfilter",
    "naam": "Bronfilter",
    "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
    "wat": "Tabs (pil) per bron met teller, boven het register (standaard Markering glijdt naar de bron).",
    "props": "actief, onWijzig, tellers, paneelId",
    "standaard": "Markering glijdt naar de bron",
    "accent": null,
    "heeftGedrag": true
  },
  {
    "id": "codeblok",
    "naam": "Codeblok",
    "categorie": "Meerstapsformulieren",
    "wat": "Één code in vaste-breedteletter met een kopieerknop, voor een waarde die de gebruiker moet bewaren of overtikken (herstelcode). Selecteerbaar met één klik; kopieert altijd de exacte code; meldt eerlijk Gekopieerd of Kopiëren mislukt in de knop en via een statusregio. Toont en kopieert alleen.",
    "props": "code, label, weergave, compact, groot, kopieerTekst, gekopieerdTekst, kopieerFoutTekst",
    "standaard": "Rustig met focusrand",
    "accent": "Groep onder de aanwijzer",
    "heeftGedrag": false
  },
  {
    "id": "codeveld",
    "naam": "Codeveld",
    "categorie": "Formulieren en invoer",
    "wat": "Invoer voor een code (tweede factor, verse code, herstelsleutel). Standaard één cijferveld met cijfertoetsenbord en one-time-code; met tekenset=\"crockford\" cijfers en letters (hoofdletterongevoelig; O telt als 0 en I en L als 1 zoals Crockford-base32 en de lezer van de herstelsleutel, U valt weg, 01-12-2026); met tekenset=\"koppelcode\" de uitnodigingscode: A–Z zonder I en O en 2–9, in groepen={{ aantal: 3, grootte: 4 }} (ONTWERP-CIJFERVELD-B); met tekenset=\"hex\" cijfers en A–F (hoofdletterongevoelig, 02-12-2026, voor de werkomgevingscode in 16 groepen van 4, vier per regel); met groepen een rooster van vakjes per groep met een controlegroep (hele code plakken verdeelt hem, een vol vakje geeft de focus door, Backspace gaat terug). De foutstand van de groepen is alleen rode rand en aria-invalid, zonder eigen tekst.",
    "props": "label, labelMeta, value, onWaarde, lengte, tekenset, groepen (aantal, grootte, controle), groepLabel, controleLabel, ongeldig, onVolledig, hulptekst, fout, ref",
    "standaard": "Controle met status",
    "accent": null,
    "heeftGedrag": true
  },
  {
    "id": "datatabel",
    "naam": "DataTabel",
    "categorie": "Lijsten, tabellen en paginering",
    "wat": "Volledig geconfigureerde rapporttabel: kolomkeuze, sorteren, filters, paginering, zebra.",
    "props": "titel, kolommen, rijen, instellingen, onWijzig",
    "standaard": "Selectie met lopende som",
    "accent": null,
    "heeftGedrag": false
  },
  {
    "id": "datumbereik",
    "naam": "Datumbereik",
    "categorie": "Formulieren en invoer",
    "wat": "Twee vrije datums (van en tot en met) met één controle dat de einddatum niet vóór de begindatum ligt; de fout staat bij het tweede veld. Voorinstellingen komen als volledige { van, tot }-paren van de aanroeper.",
    "props": "van, tot, onWijzig, label, vanLabel, totLabel, min, max, voorinstellingen, hulptekst, fout, uitgeschakeld",
    "standaard": "Dagenteller met periode in woorden",
    "accent": null,
    "heeftGedrag": false
  },
  {
    "id": "datumveld",
    "naam": "Datumveld",
    "categorie": "Formulieren en invoer",
    "wat": "Datum in dd-mm-jjjj met masker, controle bij verlaten en (besluit KEUZE-1-C8) een kalenderknop die een datumkiezer-dialoog opent; Escape en Annuleren sluiten zonder wijziging.",
    "props": "waarde, onWijzig, onGelezen of ISO-modus iso, onIso (§12e), min, max, kalender (standaard aan)",
    "standaard": "Lezing in gewone taal",
    "accent": null,
    "heeftGedrag": true
  },
  {
    "id": "dialoog",
    "naam": "Dialoog",
    "categorie": "Vensters en context",
    "wat": "Modaal venster op Radix met focusval, Esc en focusherstel; variant kiest venster, zijpaneel of de lade die van onderen omhoog schuift.",
    "props": "open, onOpenChange, titel, ondertitel, voet, formaat, variant, focusOpTitel",
    "standaard": "Schalen vanuit de knop",
    "accent": "Gestapelde vensters",
    "heeftGedrag": true
  },
  {
    "id": "documentviewer",
    "naam": "Documentviewer",
    "categorie": "Documenten en rapporten",
    "wat": "Toont een afbeelding of pdf met uitzoomen, percentage, inzoomen en draaien (Knop alleenIcoon; toetsen + - 0 r in het documentvlak), laden en fout, en optioneel markeringen (VERVOLG-30-11-2). Gebruikt voor het scanbeeld in InkoopScanPagina. markeringen: { x, y, breedte, hoogte, soort: 'gevonden' | 'hulp', label }[] in relatieve coördinaten 0–1 van de pagina (oorsprong linksboven), begrensd tot de pagina, schalen mee met zoom en draaien; zonder prop niets. De posities komen van de OCR (woordposities), nooit van een taalmodel; de viewer rekent en leest niets.",
    "props": "bron (soort, url; of soort: \"html\" met srcDoc, sandbox, §12e), titel, status, laadTekst, foutTekst, markeringen, hoogte",
    "standaard": "Herkomst van de velden",
    "accent": null,
    "heeftGedrag": true
  },
  {
    "id": "formuliervoet",
    "naam": "FormulierVoet",
    "categorie": "Basisbediening",
    "wat": "Vaste actiebalk: links secundair, rechts primair.",
    "props": "links, rechts, className",
    "standaard": "Opslaan wordt bevestiging",
    "accent": null,
    "heeftGedrag": false
  },
  {
    "id": "formulierwerkvlak",
    "naam": "Formulierwerkvlak / FormulierSectie",
    "categorie": "Basisbediening",
    "wat": "Werkvlak van een gewoon invoerformulier (geen wizard, geen venster): wit vlak met rand, accentbalk links, getinte kopband met icoontegel, secties in twee kolommen en een vaste actiebalk. De sectie met focus krijgt een lichte tint.",
    "props": "titel, omschrijving, icoon, kopActies, onSubmit, noValidate, links, rechts, uitleg, bezig; sectie: titel, uitleg, kolommen",
    "standaard": "Sectie met focus tint zacht",
    "accent": null,
    "heeftGedrag": false
  },
  {
    "id": "gegevenslijst",
    "naam": "Gegevenslijst",
    "categorie": "Lijsten, tabellen en paginering",
    "wat": "Sleutel-waardelijst met echte dl/dt/dd; per regel optioneel een Statuslabel en een actie; lege waarde als streepje met spraaktekst (VERVOLG-30-11-2). Gebruikt in Wat de app las (web en mobiel).",
    "props": "items (sleutel, term, waarde, leeg, bedrag, status, actie als element of { label, onKlik }), variant (standaard/dicht), uitlijning, scheiding, kolommen, totaal, laden, label, legeTekst",
    "standaard": "Meer tonen",
    "accent": null,
    "heeftGedrag": false
  },
  {
    "id": "getalveld",
    "naam": "Getalveld",
    "categorie": "Formulieren en invoer",
    "wat": "Getal zonder valuta, met dezelfde normalisatie; voor percentages, aantallen, uren en koersen.",
    "props": "waarde, onWijzig, decimalen, voorvoegsel, nasuffix",
    "standaard": "Pijltoetsen met tik",
    "accent": null,
    "heeftGedrag": true
  },
  {
    "id": "grafiek",
    "naam": "Grafiek",
    "categorie": "Visualisatie en indeling",
    "wat": "Staaf-, lijn-, taart- of metergrafiek met tekstalternatief.",
    "props": "soort, gegevens, titel, eenheid, kleuren, beweging, hoogte, meterMaximum, onKies, band (gevuld vlak tussen twee reeksen, LIQ90-BAND)",
    "standaard": "Groeiende staven",
    "accent": null,
    "heeftGedrag": false
  },
  {
    "id": "handelingregel",
    "naam": "Handelingregel",
    "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
    "wat": "Eén handeling: bron, wat, wanneer, status, terugdraaiklasse, hangt af van, Ongedaan maken/Compenseren/Opnieuw doen; op een grens geen knop maar de route; revisie-diff via Revisiehistorie (standaard Regel die openklapt, accent Compensatie schuift onder de handeling).",
    "props": "handeling, onOngedaanMaken, onOpnieuwDoen, onRoute, afhankelijkheidNamen, revisies, veldLabels, details, bezig",
    "standaard": "Regel die openklapt",
    "accent": "Compensatie schuift onder de handeling",
    "heeftGedrag": true
  },
  {
    "id": "herkomstlabel",
    "naam": "Herkomstlabel",
    "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
    "wat": "De bron van een handeling met vast pictogram; AI, MCP-server en MCP-client met gestippelde paarse rand; klapt de herkomst uit (standaard Herkomst die uitklapt).",
    "props": "bron, details, uitklapbaar, kort",
    "standaard": "Herkomst die uitklapt",
    "accent": null,
    "heeftGedrag": false
  },
  {
    "id": "herstelsleutel",
    "naam": "HerstelsleutelBlok",
    "categorie": "Meerstapsformulieren",
    "wat": "De herstelsleutel van een werkomgeving op het herstelblad: acht genummerde groepen van vier tekens en een gemarkeerde controlegroep, drie per regel (VINGERAFDRUK-1j). Toont alleen; met herstelsleutelGroepen. Gebruikt in het venster Herstelblad bewaren van Apparaten en versleuteling.",
    "props": "waarde, label, groepWoord, controleWoord, className",
    "standaard": "Rustig met focusrand",
    "accent": "Groep onder de aanwijzer",
    "heeftGedrag": false
  },
  {
    "id": "hulp",
    "naam": "HulpPaneel",
    "categorie": "Vensters en context",
    "wat": "Niet-modaal zijpaneel met korte uitleg en uitklapbare lange uitleg; onderaan versie en status van de tekst, hoogstens drie gerelateerde pagina's en Was deze uitleg nuttig? (HULP-8).",
    "props": "open, onOpenChange, titel, kort, uitgebreid, terugNaar, meta, gerelateerd, terugkoppeling",
    "standaard": "Paneel dat inschuift",
    "accent": null,
    "heeftGedrag": false
  },
  {
    "id": "hulpknop",
    "naam": "HulpKnop",
    "categorie": "Vensters en context",
    "wat": "Het standaard help-icoon met label; opent het hulppaneel en geeft de focus terug. Zonder hulpId kiest de app de uitleg van de huidige route uit de gebruikershandleiding.",
    "props": "titel, kort, uitgebreid, label, ariaLabel, compact, icoon",
    "standaard": "Vraagteken wordt sluitkruis",
    "accent": null,
    "heeftGedrag": true
  },
  {
    "id": "ibanveld",
    "naam": "IbanVeld / IbanWeergave",
    "categorie": "Formulieren en invoer",
    "wat": "IBAN-invoer die spaties en kleine letters toestaat en bij het verlaten in groepen van vier zet; het veld toont zelf geen fout, de aanroeper geeft ibanFout(waarde) als fout (Nederlandse tekst per reden uit IBAN_FOUTTEKSTEN, of eigen teksten). Alleen een voorcontrole: de kern controleert opnieuw. IbanWeergave toont een IBAN in groepen die niet afbreken (COMPONENT-STANDAARD-1, 30-11-2026). Tests: packages/ui/src/componenten/IbanVeld.test.tsx.",
    "props": "waarde, onWaarde, alle Invoerveld-props; ibanFout(invoer, teksten?); IbanWeergave iban",
    "standaard": "Plakken en opschonen",
    "accent": "Vergelijken met de administratie",
    "heeftGedrag": false
  },
  {
    "id": "invoerraster",
    "naam": "Invoerraster",
    "categorie": "Formulieren en invoer",
    "wat": "Bewerkbare regels in de bestaande Tabel: kolomdefinities kiezen tekst, aantal, bedrag, keuze of alleen tonen. Met toevoegen, verwijderen, fout per cel, lege toestand, laden, fout, alleen-lezen en de kaartvariant op 320 px. Rekent niets zelf; de totaalregel komt uit de rekenkern.",
    "props": "caption, kolommen, regels, onWijzig, onToevoegen, onVerwijderen, fouten, totaal, alleenLezen, uitgeschakeld, laden, fout",
    "standaard": "Focusrij en kolomlicht",
    "accent": null,
    "heeftGedrag": false
  },
  {
    "id": "invoerveld",
    "naam": "Invoerveld",
    "categorie": "Formulieren en invoer",
    "wat": "Tekstveld met label, hulptekst, fout en invoergroep voor voor-/achtervoegsel.",
    "props": "label, hulptekst, fout, voorvoegsel, nasuffix",
    "standaard": "Groeiende onderlijn",
    "accent": "Verloopring bij focus",
    "heeftGedrag": false
  },
  {
    "id": "kaart",
    "naam": "Kaart",
    "categorie": "Basisbediening",
    "wat": "Container met kop, icoon, acties en instelbare padding; diepte via tint en rand.",
    "props": "titel, niveau, icoon, acties, as, padding",
    "standaard": "Hoogteniveaus",
    "accent": null,
    "heeftGedrag": false
  },
  {
    "id": "kalender",
    "naam": "Kalender",
    "categorie": "Formulieren en invoer",
    "wat": "Maandraster met roosternavigatie (pijltjes, Home/End, Page Up/Down, Shift voor een jaar), één tabstop, aria-selected, aria-current=\"date\", grenzen met aria-disabled, termijnen in de toegankelijke naam. Variant Gekozen dag groeit in.",
    "props": "waarde, onKies, min, max, termijnen, weeknummers, vandaag, autoFocus",
    "standaard": "Gekozen dag groeit in",
    "accent": "Maand schuift in de bladerrichting",
    "heeftGedrag": true
  },
  {
    "id": "kbd",
    "naam": "Kbd",
    "categorie": "Basisbediening",
    "wat": "Toets of sneltoets als semantisch <kbd> (KBD-1, 30-11-2026); voor het commandopalet, het overzicht van sneltoetsen, de bovenbalk en het menu Bestand. Tests: packages/ui/src/componenten/Kbd.test.tsx.",
    "props": "grootte (sm, md), variant (toets, tekst), aria-hidden, className",
    "standaard": "Rustige toets",
    "accent": null,
    "heeftGedrag": false
  },
  {
    "id": "kerncijfer",
    "naam": "Kerncijfer / Kerncijfers",
    "categorie": "Meerstapsformulieren",
    "wat": "Eén getal dat telt, met label, verandering en een korte lijn; een rij van vier voor het dashboard en de bovenkant van lijsten. Rekent niets uit: het getal komt van de rekenkern.",
    "props": "label, icoon, waarde, context, trend (tekst, richting, beoordeling), reeks, href, formaat (tegel/hero), onder, niveau",
    "standaard": "Tegels die optillen",
    "accent": "Uitgelichte tegel",
    "heeftGedrag": false
  },
  {
    "id": "keuzekaarten",
    "naam": "Keuzekaarten",
    "categorie": "Formulieren en invoer",
    "wat": "Radiogroep als kaarten, met fieldset/legend en native radio's.",
    "props": "legenda, naam, keuzes, waarde, onChange, kolommen",
    "standaard": "Vinkje dat zich tekent",
    "accent": "Gekozen kaart naar voren",
    "heeftGedrag": false
  },
  {
    "id": "keuzelijst",
    "naam": "Keuzelijst",
    "categorie": "Formulieren en invoer",
    "wat": "Native select met label, hulp, fout en optgroups.",
    "props": "opties (waarde, label, uitgeschakeld, groep), native selectattributen",
    "standaard": "Draaiende pijl",
    "accent": null,
    "heeftGedrag": false
  },
  {
    "id": "kleurkiezer",
    "naam": "KleurKiezer",
    "categorie": "Visualisatie en indeling",
    "wat": "Kleur per reeks of segment, met contrastmeting en eerlijke waarschuwing.",
    "props": "items, kleuren, onWijzig",
    "standaard": "Contrast dat meerekent",
    "accent": null,
    "heeftGedrag": true
  },
  {
    "id": "kleurveld",
    "naam": "Kleurveld",
    "categorie": "Formulieren en invoer",
    "wat": "Kleurcode als tekst met de systeemkleurkiezer ervoor; alleen een geldige #rrggbb gaat naar de aanroeper (ronde 4, §12e).",
    "props": "label, waarde, onWijzig, hulptekst, fout, uitleg, disabled, required",
    "standaard": "Rustig kiezer en code",
    "accent": "Met vaste keuzes",
    "heeftGedrag": true
  },
  {
    "id": "knop",
    "naam": "Knop",
    "categorie": "Basisbediening",
    "wat": "Commandoknop met vier varianten, optioneel icoon en 44 px-minimum. De hoekafronding volgt het token --knop-radius (standaard 0.5rem; pil in het thema Loop, LOOP-PIL-1).",
    "props": "variant, icoon, breed, native knopattributen; als link: KnopLink (href, extern, §12e)",
    "standaard": "Fysieke druk",
    "accent": "Zwevende primaire actie",
    "heeftGedrag": true
  },
  {
    "id": "knoppengroep",
    "naam": "Knoppengroep / Knoppenrij",
    "categorie": "Formulier- en weergavebouwstenen",
    "wat": "Segmentknop: één keuze (role=\"radiogroup\", één tabstop, pijltoetsen, Home/End) of meerdere (aria-pressed); Knoppenrij is een benoemde groep losse knoppen.",
    "props": "label, opties, waarde, onWijzig, meervoudig, grootte, volleBreedte; uitlijning",
    "standaard": "Glijdende pil",
    "accent": null,
    "heeftGedrag": true
  },
  {
    "id": "laadindicator",
    "naam": "Laadindicator",
    "categorie": "Formulier- en weergavebouwstenen",
    "wat": "Ring met role=\"status\" en label; verschijnt na 400 ms; stil bij prefers-reduced-motion en html.animaties-uit.",
    "props": "label, grootte, inline, toon, zichtbaarLabel, vertraging, blok",
    "standaard": "Zachte staart",
    "accent": null,
    "heeftGedrag": false
  },
  {
    "id": "lijstregel",
    "naam": "Lijstregel",
    "categorie": "Formulieren en invoer",
    "wat": "Eén regel in een kaartlijst: label (met optionele subtekst) links, statuslabel of getal rechts, scheidingslijn tussen regels en optioneel een voortgangsbalk. Voor de werkomgevingsdashboards (ONTWERP-CIJFERVELD-B). Rekent niets.",
    "props": "label, subtekst, getal, badge (toon, tekst), voortgang, voortgangLabel, element",
    "standaard": null,
    "accent": null,
    "heeftGedrag": false
  },
  {
    "id": "maskerveld",
    "naam": "Maskerveld",
    "categorie": "Formulier- en weergavebouwstenen",
    "wat": "Nummerveld met vaste notatie voor btw-id (NL), KvK en BSN; regels en bronnen in nummer-notatie.ts (KEUZE-1-C6 in BESLUITEN-FISCAAL.md); VIES alleen via de aanroeper.",
    "props": "soort, waarde, onWaarde, vies, onControleerVies",
    "standaard": "Spookmasker met resterende tekens",
    "accent": null,
    "heeftGedrag": true
  },
  {
    "id": "meer-uitleg",
    "naam": "MeerUitleg",
    "categorie": "Basisbediening",
    "wat": "Eén korte zin met de link ‘meer…’ (Knop variant=\"link\") die de rest ter plaatse uitklapt; ‘minder’ klapt in; aria-expanded/aria-controls (CLAUDE.md §4.14; COMPONENT-STANDAARD-1, 30-11-2026). Tests: packages/ui/src/componenten/MeerUitleg.test.tsx.",
    "props": "kort, meer, meerLabel, minderLabel, grootte (klein, inleiding), standaardOpen, id, dichtInDom (§12e)",
    "standaard": "Pijltje dat meedraait",
    "accent": null,
    "heeftGedrag": true
  },
  {
    "id": "melding",
    "naam": "Melding",
    "categorie": "Status, meldingen en toestanden",
    "wat": "Banner voor succes, aandacht, kritiek of info, met uitleg en acties.",
    "props": "toon, titel, label, acties, stil",
    "standaard": "Stil bijwerkend",
    "accent": "Succes met vonkjes",
    "heeftGedrag": true
  },
  {
    "id": "paginakop",
    "naam": "Paginakop",
    "categorie": "Basisbediening",
    "wat": "Paginakop met één titel, korte intro, acties en optionele hulp.",
    "props": "titel, intro, introMeer (§12e), acties, hulp",
    "standaard": "Kop die bij scrollen loskomt",
    "accent": null,
    "heeftGedrag": false
  },
  {
    "id": "paginering",
    "naam": "Paginering",
    "categorie": "Lijsten, tabellen en paginering",
    "wat": "Eén pagineringsbalk: Vorige, teller, Volgende, optioneel pagina-grootte.",
    "props": "pagina, aantalPaginas, onPagina, tekst, samenvatting, grootte, groottes",
    "standaard": "Verschuivende pil",
    "accent": null,
    "heeftGedrag": true
  },
  {
    "id": "percentage",
    "naam": "Percentage",
    "categorie": "Weergave van getallen",
    "wat": "Percentage met komma, duizendtallen en procentteken; verwijdert eindnullen.",
    "props": "waarde, decimalen",
    "standaard": "Met minibalk",
    "accent": null,
    "heeftGedrag": false
  },
  {
    "id": "periodekiezer",
    "naam": "Periodekiezer",
    "categorie": "Formulieren en invoer",
    "wat": "Kiest een boekjaar, maand of btw-tijdvak uit de jaren die de aanroeper aanlevert; toont de stand van het jaar (lopend, open, afgesloten) als tekst en pictogram. Rekent geen boekjaren of tijdvakken uit.",
    "props": "soort, waarde, onWijzig, jaren, label, hulptekst, fout, uitgeschakeld, toonStatus, tijdvakSoorten",
    "standaard": "Stapper met glijdend jaartal",
    "accent": null,
    "heeftGedrag": true
  },
  {
    "id": "qr-code",
    "naam": "QrCode",
    "categorie": "Meerstapsformulieren",
    "wat": "Een echte QR-code als SVG uit een tekst (qrcode-generator, in de browser gemaakt), altijd zwart op wit met een witte stille zone van vier modules, ook in het donkere thema. Beschrijvende naam voor een schermlezer; past de tekst niet (meer dan 2.331 bytes), dan staat er een melding. Gebouwd voor het sleutelscherm (ONTWERP-REGIE-1, 30-11-2026).",
    "props": "waarde, label, grootte, className; hulpfuncties maakQrModules, qrPad",
    "standaard": "Koppelverloop met stappen",
    "accent": null,
    "heeftGedrag": true
  },
  {
    "id": "rapportcontainer",
    "naam": "RapportContainer",
    "categorie": "Documenten en rapporten",
    "wat": "A4-achtige container voor rapporten en afdrukbare overzichten.",
    "props": "titel, ondertitel, voet, breed",
    "standaard": "Leesliniaal",
    "accent": null,
    "heeftGedrag": false
  },
  {
    "id": "reactiedraad",
    "naam": "Reactiedraad",
    "categorie": "Lijsten, tabellen en paginering",
    "wat": "Gesprek als boom van reacties (feature REACTIEDRAAD-1, docs/BRONNENFORUM-FO.md §5): type en status als pil met pictogram en woord, herkomstlabel, hoogstens drie niveaus inspringing en daarna plat met Antwoord op …, verwijderd door de schrijver, schrijfveld met soort bijdrage. Toestanden leeg (met Nieuw gesprek), laden, fout (Opnieuw proberen), alleen-lezen (slot met Inloggen en Account maken) en schrijven (tekst blijft staan bij een fout, alles uit tijdens het plaatsen). Haalt niets op. Varianten Antwoordveld klapt uit (standaard) en Telefoon: draad als volgend scherm (volgendScherm).",
    "props": "reacties (id, ouderId, auteur, op, tekst, type, status, label, verwijderd), laden, fout, onOpnieuw, alleenLezen, alleenLezenSlot, onPlaatsen, onBeantwoorden, onOplossen, onMelden, onMarkeerAlsAntwoord, onNieuwGesprek, volgendScherm",
    "standaard": "Antwoordveld klapt uit",
    "accent": "Telefoon: draad als volgend scherm",
    "heeftGedrag": true
  },
  {
    "id": "regeltabel",
    "naam": "Regeltabel / regelLabel",
    "categorie": "Lijsten, tabellen en paginering",
    "wat": "Tabel waaraan de gebruiker regels toevoegt: kolomkoppen één keer bovenaan als zichtbaar label, velden zonder zichtbaar label maar met een unieke verborgen naam (Omschrijving, regel 4), regelnummer één keer in een smalle kolom #, verwijderknop met tooltip, gestippelde toevoegregel, optionele totaalregel en op een telefoon kaarten met de kop Regel 4. Een kolom met uitleg (ZES-B10) krijgt één i-icoon bij de kolomkop (op een telefoon bij de kolomnaam van de eerste regel); de naam van de kolomkop blijft de kop zelf.",
    "props": "caption, kolommen, regels, onToevoegen, onVerwijderen, kanVerwijderen, detail, totalen, minBreedte; regelLabel(kolom, n); kolom: uitleg",
    "standaard": "Nieuwe regel schuift in",
    "accent": null,
    "heeftGedrag": false
  },
  {
    "id": "revisiehistorie",
    "naam": "Revisiehistorie",
    "categorie": "Revisiehistorie",
    "wat": "Bewaarde versies met wie, wanneer, diff en herstelknop; herstellen schrijft een nieuwe versie.",
    "props": "revisies, veldLabels, magHerstellen, onHerstel, onOpnieuw, fout",
    "standaard": "Tijdlijn met uitklapbare versies",
    "accent": null,
    "heeftGedrag": false
  },
  {
    "id": "schakelaar",
    "naam": "Schakelaar",
    "categorie": "Formulieren en invoer",
    "wat": "<button role=\"switch\"> met aria-checked; de hele rij is de knop (44px), stand ook als tekst Aan/Uit. Variant Standtekst die meeschuift.",
    "props": "label, aan, onWijzig, uitleg, standTekst, disabled, bezig, indeling",
    "standaard": "Standtekst die meeschuift",
    "accent": null,
    "heeftGedrag": true
  },
  {
    "id": "sectiekop-met-acties",
    "naam": "Sectiekop",
    "categorie": "Basisbediening",
    "wat": "Kop van een sectie binnen een pagina: titel in een echt kopniveau links, acties of status rechts; op een smal scherm lopen de acties door en breekt een lange titel af (COMPONENT-STANDAARD-1, 30-11-2026). Tests: packages/ui/src/componenten/MeerUitleg.test.tsx (samen met MeerUitleg).",
    "props": "titel, kopNiveau (2, 3, 4), acties, id",
    "standaard": "Inklapbare sectie",
    "accent": null,
    "heeftGedrag": false
  },
  {
    "id": "selectievakje",
    "naam": "Selectievakje",
    "categorie": "Formulieren en invoer",
    "wat": "Echt <input type=\"checkbox\"> met label als 44px-klikzone, hulptekst, fout en onbepaalde stand; SelectievakjeGroep met Alles selecteren en telling. Variant Tekenend vinkje.",
    "props": "label, beschrijving, fout, onbepaald, labelZichtbaar; groep: legenda, opties, waarden, onWijzig, alles",
    "standaard": "Tekenend vinkje",
    "accent": null,
    "heeftGedrag": true
  },
  {
    "id": "sleepzones",
    "naam": "SleepZones",
    "categorie": "Visualisatie en indeling",
    "wat": "Twee sleepgebieden met maxima en een toetsenbordalternatief.",
    "props": "items, geplaatst, max, onWijzig, renderItem",
    "standaard": "Oppakken en verzinken",
    "accent": null,
    "heeftGedrag": true
  },
  {
    "id": "sorteerbaar",
    "naam": "Sorteerbaar",
    "categorie": "Lijsten, tabellen en paginering",
    "wat": "Hangt sortering en een optioneel zoekfilter aan één tabel; zonder zoek geen werkbalk.",
    "props": "rijen, kolommen, begin, zoek, zoekLabel, filters, actieveFilters, afdrukken",
    "standaard": "FLIP-sortering",
    "accent": null,
    "heeftGedrag": true
  },
  {
    "id": "stapper",
    "naam": "Stapper",
    "categorie": "Meerstapsformulieren",
    "wat": "Stapnavigatie met aria-current, vinkjes en drie varianten.",
    "props": "stappen, huidig, label, onKies, vrijKiesbaar, afgerond, variatie",
    "standaard": "Vloeiende verbindingslijn",
    "accent": null,
    "heeftGedrag": false
  },
  {
    "id": "statusitem",
    "naam": "Statusitem",
    "categorie": "Statusbalkonderdelen",
    "wat": "Eén item in de statusbalk: pictogram en korte tekst in de kleur van de toon; span, knop (onClick, met aria-haspopup=\"dialog\") of koppeling (href).",
    "props": "icoon, toon (succes, aandacht, kritiek, info, neutraal), titel, live, onClick, uitgeklapt, href, label, stand",
    "standaard": "Toestand vloeit over",
    "accent": null,
    "heeftGedrag": false
  },
  {
    "id": "statuslabel",
    "naam": "Statuslabel",
    "categorie": "Status, meldingen en toestanden",
    "wat": "Label met pictogram, tekst en kleur; kleur is nooit de enige drager. Met onKlik is het hele label een knop met pijltje (aanraakdoel 44 px) die iets opent, zoals de uitleg van de vertrouwensscore (ontwerp design/ontwerp-vertrouwensscore/, besluit operator 02-12-2026); niet samen met verwijderbaar.",
    "props": "toon, icoon, afbreken, live, onKlik, klikLabel, opent",
    "standaard": "Statuswissel",
    "accent": null,
    "heeftGedrag": false
  },
  {
    "id": "syncstatus",
    "naam": "Syncstatus",
    "categorie": "Statusbalkonderdelen",
    "wat": "De stand van de sync uit SyncStatus (uit, wacht, verstuurd, geweigerd, conflict) als koppeling; alleen als component, niet in de balk van het product (C7).",
    "props": "status, href, conflictHref, laatstVerstuurd, teksten; syncstand()",
    "standaard": "Stand vloeit over",
    "accent": "Aandacht, twee keer",
    "heeftGedrag": true
  },
  {
    "id": "tabel",
    "naam": "Tabel / TabelKop / TabelRij / TabelCel / TabelScroller / TabelSkelet",
    "categorie": "Lijsten, tabellen en paginering",
    "wat": "Standaard voor handgebouwde tabellen: caption, semantische koppen, zebra, scrollgebied en skeletregels.",
    "props": "caption, bedrag, sorteer, gemarkeerd, variant, label, regels, kolommen",
    "standaard": "Rij en kolom lichten op",
    "accent": null,
    "heeftGedrag": true
  },
  {
    "id": "tabelhulp",
    "naam": "SorteerKop / TabelWerkbalk / TabelGeenResultaat",
    "categorie": "Lijsten, tabellen en paginering",
    "wat": "Sorteerbare kop met aria-sort, filterpaneel en afdrukken, lege filtertoestand.",
    "props": "richting, onSorteer, filters, actieveFilters, afdrukken, acties",
    "standaard": "Sorteerkop in drie standen",
    "accent": null,
    "heeftGedrag": true
  },
  {
    "id": "takenlijst",
    "naam": "Takenlijst / Taak",
    "categorie": "Lijsten, tabellen en paginering",
    "wat": "To-do of checklist met selectievakje, titel, status, uitleg en actie.",
    "props": "taken, label, leegTekst, voet; per taak afgevinkt, onWissel, status, extra, actie",
    "standaard": "Afvinken met getekend vinkje",
    "accent": null,
    "heeftGedrag": true
  },
  {
    "id": "terugdraaidialoog",
    "naam": "Terugdraaidialoog",
    "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
    "wat": "Terugdraaien per handeling, sessie, bron of alles sinds datum, alles of niets: toont vooraf wat teruggaat en wat een grens raakt, met route; afhankelijke handelingen van anderen alleen na aanvinken en een verplichte reden (1–500 tekens), onBevestig(ids, { reden, afhankelijk }); ids in uitvoervolgorde (afhankelijke handeling vóór haar basis, verder nieuwste eerst); alleHandelingen verplicht. Termen: Terugdraaien op een handeling, Ongedaan maken alleen in de toast direct na een handeling (minstens 10 s, F6 naar de melding) (standaard Bevestiging noemt elke handeling). terugdraaiPlan rekent de blokkades (grens, onomkeerbaar, afhankelijke handeling buiten het bereik).",
    "props": "bereik, handelingen, alleHandelingen, onBevestig(ids), onRoute, onSluit",
    "standaard": "Bevestiging noemt elke handeling",
    "accent": null,
    "heeftGedrag": true
  },
  {
    "id": "tijdlijn",
    "naam": "Tijdlijn",
    "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
    "wat": "Gebeurtenissen in tijdsvolgorde met uitklapbare details (standaard Uitklapbare details).",
    "props": "gebeurtenissen, label, volgorde",
    "standaard": "Uitklapbare details",
    "accent": null,
    "heeftGedrag": false
  },
  {
    "id": "tijdveld",
    "naam": "Tijdveld",
    "categorie": "Formulier- en weergavebouwstenen",
    "wat": "uu:mm in 24-uursnotatie met masker, normaliseren bij verlaten, min/max en stappen met pijltoetsen; hulpbron tijd-invoer.ts.",
    "props": "waarde, onWijzig, onGelezen, min, max, stap",
    "standaard": "Uitgesproken tijd",
    "accent": null,
    "heeftGedrag": true
  },
  {
    "id": "tipprompt",
    "naam": "TipPromptKaart",
    "categorie": "AI en begeleiding",
    "wat": "Onopvallende tip-/partnerkaart met actie en uitklapbare uitleg.",
    "props": "id, label, titel, beschrijving, actie*, uitleg, onDismiss",
    "standaard": "Waarom zie ik dit, vloeiend",
    "accent": null,
    "heeftGedrag": true
  },
  {
    "id": "toestanden",
    "naam": "LegeToestand / Skelet / Laden / LaadSkelet",
    "categorie": "Status, meldingen en toestanden",
    "wat": "De vaste schermtoestanden: leeg met actie, laden met skelet, live-regio en een kant-en-klare laadtoestand.",
    "props": "icoon, titel, actie, niveau; className; label; regels",
    "standaard": "Skelet naar inhoud",
    "accent": "Gelukt",
    "heeftGedrag": false
  },
  {
    "id": "trendlijn",
    "naam": "Trendlijn",
    "categorie": "Meerstapsformulieren",
    "wat": "Het verloop van één cijfer als zachte lijn met verloop en eindpunt, zonder assen; een tabel voor schermlezers. Rekent niets uit en toont niets bij minder dan twee geldige punten.",
    "props": "punten (label, waarde, tekst), titel, hoogte",
    "standaard": "Rustig met focusrand",
    "accent": "Lijn die zichzelf tekent",
    "heeftGedrag": false
  },
  {
    "id": "uitklapper",
    "naam": "Uitklapper",
    "categorie": "Basisbediening",
    "wat": "Uitklapkop met het paneel eronder, gecontroleerd (open, onOpenChange) of ongecontroleerd (standaardOpen), optioneel als Kaart; een dicht paneel staat niet in de pagina (COMPONENT-STANDAARD-1, 30-11-2026). Tests: packages/ui/src/componenten/Uitklapper.test.tsx.",
    "props": "titel, meta, open, onOpenChange, standaardOpen, kopNiveau, alsKaart, paneelId, dichtInDom (§12e)",
    "standaard": "Zachte hoogte",
    "accent": null,
    "heeftGedrag": true
  },
  {
    "id": "veldfout",
    "naam": "VeldFout",
    "categorie": "Formulieren en invoer",
    "wat": "Gedeelde foutweergave: badge Ongeldige invoer, inline melding (role=\"alert\") met foutpictogram en uitleg-popover met hover, focus, klik en Escape.",
    "props": "id, fout; hulponderdedel VeldFoutBadge",
    "standaard": "Rustig controleren",
    "accent": null,
    "heeftGedrag": false
  },
  {
    "id": "veldgroep",
    "naam": "Veldgroep",
    "categorie": "Formulier- en weergavebouwstenen",
    "wat": "fieldset met legend, hulptekst en groepsfout (VeldFout), beide via aria-describedby; kolommen per containerbreedte.",
    "props": "legenda, verborgenLegenda, beschrijving, fout, kolommen, uitgeschakeld, variant",
    "standaard": "Inklapbare groep",
    "accent": null,
    "heeftGedrag": false
  },
  {
    "id": "velduitleg",
    "naam": "VeldUitleg",
    "categorie": "Vensters en context",
    "wat": "Het i-icoon naast een veldlabel (HULP-3): korte uitleg in een niet-modale popover, Meer uitleg opent het hulppaneel bij de alinea van het veld. Elk standaardveld krijgt het met de prop uitleg; de app bouwt die prop met veldUitleg(route, element) uit apps/web/src/hulp/veldhulp.ts. Ontwerp ZES-B9 (operator-opdracht, zonder Stitch): design/verkenning-premium/hulp-herkomst.html — pictogram 16 px in een rond vlak van 28 px (aanraakdoel 44 px), indigo bij aanwijzen en open, popover dekkend met dunne rand en zachte schaduw. In een Keuzerondjegroep staat het icoon buiten de legend, zodat de groepsnaam alleen het label is.",
    "props": "label, uitleg (kort, onMeer, anker, titel, meerLabel)",
    "standaard": "Rustig met focusrand",
    "accent": "Zachte opkomst",
    "heeftGedrag": true
  },
  {
    "id": "verbindingsstatus",
    "naam": "Verbindingsstatus",
    "categorie": "Statusbalkonderdelen",
    "wat": "Online of offline (netwerkmelding van de browser) en de vier standen van de Hub-verbinding.",
    "props": "stand, tekst, live",
    "standaard": "Toestand vloeit over",
    "accent": null,
    "heeftGedrag": true
  },
  {
    "id": "vergelijkcode",
    "naam": "Vergelijkcode",
    "categorie": "Meerstapsformulieren",
    "wat": "Een code die twee schermen met elkaar vergelijken, in groepen in een raster: breed drie rijen van vier, smal zes rijen van twee, gewone lettertype met tabelcijfers. Voor een schermlezer één tekst met spaties tussen de groepen; het raster zelf is verborgen. Toont alleen.",
    "props": "code, groepGrootte (5), label, className; hulpfunctie vergelijkcodeGroepen",
    "standaard": "Rustig raster",
    "accent": "Groep onder de aanwijzer",
    "heeftGedrag": false
  },
  {
    "id": "vingerafdruk",
    "naam": "VingerafdrukBlok",
    "categorie": "Meerstapsformulieren",
    "wat": "De vingerafdruk van een publieke sleutel om op twee schermen te vergelijken: 64 hextekens in 16 groepen van vier, breed twee regels van acht en op een smal scherm vier regels van vier (VINGERAFDRUK-1). Toont alleen; met vingerafdrukGroepen, vingerafdrukRegels, vingerafdrukEenRegel en base64urlNaarHex. Gebruikt in het medewerkerportaal en bij Apparaten en versleuteling.",
    "props": "waarde, label, className",
    "standaard": "Rustig met focusrand",
    "accent": "Groep onder de aanwijzer",
    "heeftGedrag": false
  },
  {
    "id": "voortgangsbalk",
    "naam": "Voortgangsbalk",
    "categorie": "Meerstapsformulieren",
    "wat": "Voortgang met role=progressbar; onbepaald zonder totaal.",
    "props": "label, percentage, waardetekst, grootte, streepjes, toon",
    "standaard": "Aandacht bij bijna vol",
    "accent": null,
    "heeftGedrag": true
  },
  {
    "id": "watermerk",
    "naam": "Watermerk",
    "categorie": "Documenten en rapporten",
    "wat": "Diagonaal watermerk over een document of scherm.",
    "props": "tekst, toon, grootte, dekking",
    "standaard": "Conceptwatermerk",
    "accent": "Van concept naar vastgesteld",
    "heeftGedrag": false
  },
  {
    "id": "wizard",
    "naam": "Wizard",
    "categorie": "Meerstapsformulieren",
    "wat": "Omhulsel voor een meerstapsformulier: stapper, voortgang, inhoud en voet. Opent standaard als modaal venster (WizardVenster); weergave=\"ingebed\" alleen voor een gedocumenteerde uitzondering.",
    "props": "stappen, huidig, onKies, vrijKiesbaar, afgerond, variatie, voortgang, voet, weergave, titel, ondertitel, icoon, onSluiten, breedte",
    "standaard": "Panelen schuiven met de richting",
    "accent": "Voltooien met bevestiging",
    "heeftGedrag": true
  },
  {
    "id": "zoekkeuze",
    "naam": "Zoekkeuze",
    "categorie": "Formulieren en invoer",
    "wat": "Combobox met zoeken: typen filtert, pijltjes kiezen, Enter bevestigt, Esc sluit.",
    "props": "label, opties, waarde, onChange, geenResultaat, max, onGetypt (vrije tekst naast suggesties; optie met vrij)",
    "standaard": "Zwevende lijst met contactschaduw",
    "accent": null,
    "heeftGedrag": true
  },
  {
    "id": "zoekveld",
    "naam": "Zoekveld",
    "categorie": "Formulieren en invoer",
    "wat": "<input type=\"search\"> in role=\"search\", wisknop, Escape wist, optionele sneltoets, wachttijd voor onZoek, aantal in een statusregel en als pil. Variant Aantal als pil in het veld.",
    "props": "label, waarde, onWijzig, onZoek, vertraging, bezig, aantalResultaten, sneltoets, als",
    "standaard": "Aantal als pil in het veld",
    "accent": null,
    "heeftGedrag": true
  }
];
