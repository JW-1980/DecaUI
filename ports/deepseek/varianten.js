/* Gegenereerd door ports/tools/bouw-deepseek.mjs. Niet met de hand bewerken. */
window.DEEPSEEK_VARIANTEN = {
  "neu": [
    {
      "id": 1,
      "naam": "Zonverhoogd",
      "ondertitel": "Opkomende zon",
      "beschrijving": "Zachte verhoging met licht uit het noordwesten: de bovenrand vangt licht, de schaduw zakt weg in de onderhoek."
    },
    {
      "id": 2,
      "naam": "Zonverdiept",
      "ondertitel": "Middagrust",
      "beschrijving": "Alles ligt in de plaat gedrukt. Velden, knoppen en de kaart zelf krijgen een binnenschaduw, alsof de zon er pal op staat."
    },
    {
      "id": 3,
      "naam": "Dubbele inkeping",
      "ondertitel": "Ring van licht",
      "beschrijving": "Een dubbele binnenring plus een verhoogde buitenrand, als een diep uitgesneden instrumentpaneel."
    },
    {
      "id": 4,
      "naam": "Zonklei",
      "ondertitel": "Warme klei",
      "beschrijving": "Diepe, gekleurde schaduwen en een perzikachtige gradient; ronde vormen als gedroogde klei in de zon."
    },
    {
      "id": 5,
      "naam": "Zonring",
      "ondertitel": "Amberen rand",
      "beschrijving": "Een neumorfistisch vlak met een amberen ring die bij focus en hover oplicht, voor wie meer contrast wil."
    }
  ],
  "obj": [
    {
      "id": "hardware",
      "nummer": 1,
      "naam": "Geborsteld metaal",
      "kort": "Hardware",
      "beschrijving": "Geborsteld aluminium, kroonkopschroeven en een gegraveerd naamplaatje."
    },
    {
      "id": "papier",
      "nummer": 2,
      "naam": "Papier en inkt",
      "kort": "Papier",
      "beschrijving": "Geschept papier, inktdruk, een omgevouwen hoek en een papieren label."
    },
    {
      "id": "hout",
      "nummer": 3,
      "naam": "Gelakt hout",
      "kort": "Hout",
      "beschrijving": "Gelakt eiken met zichtbare nerf, een uitgefreesde rand en een houten naamplaat."
    },
    {
      "id": "textiel",
      "nummer": 4,
      "naam": "Geweven textiel",
      "kort": "Textiel",
      "beschrijving": "Geweven stof met een stikselrand en een geweven label."
    },
    {
      "id": "keramiek",
      "nummer": 5,
      "naam": "Geglazuurd keramiek",
      "kort": "Keramiek",
      "beschrijving": "Geglazuurd aardewerk met craquelé, een dikke rand en een glazuurmerk."
    }
  ],
  "componenten": [
    {
      "id": "knop",
      "naam": "Knop",
      "categorie": "Basisbediening",
      "wat": "Commandoknop met vier varianten, optioneel icoon en 44 px-minimum. De hoekafronding volgt het token --knop-radius (standaard 0.5rem; pil in het thema Loop, LOOP-PIL-1).",
      "standaard": "Fysieke druk",
      "objecten": {
        "hardware": "Deurbel",
        "papier": "Stempel",
        "hout": "Rekenmachinetoets",
        "textiel": "Drukknoop",
        "keramiek": "Lichtschakelaar"
      }
    },
    {
      "id": "kbd",
      "naam": "Kbd",
      "categorie": "Basisbediening",
      "wat": "Toets of sneltoets als semantisch <kbd> (KBD-1, 30-11-2026); voor het commandopalet, het overzicht van sneltoetsen, de bovenbalk en het menu Bestand. Tests: packages/ui/src/componenten/Kbd.test.tsx.",
      "standaard": "Rustige toets",
      "objecten": {
        "hardware": "Toetsenbordtoets",
        "papier": "Letterstempel",
        "hout": "Houten toets",
        "textiel": "Geborduurde letter",
        "keramiek": "Porseleinen tegel"
      }
    },
    {
      "id": "kaart",
      "naam": "Kaart",
      "categorie": "Basisbediening",
      "wat": "Container met kop, icoon, acties en instelbare padding; diepte via tint en rand.",
      "standaard": "Hoogteniveaus",
      "objecten": {
        "hardware": "Bedieningspaneel",
        "papier": "Ansichtkaart",
        "hout": "Houten bord",
        "textiel": "Geweven wenskaart",
        "keramiek": "Tegeltableau"
      }
    },
    {
      "id": "paginakop",
      "naam": "Paginakop",
      "categorie": "Basisbediening",
      "wat": "Paginakop met één titel, korte intro, acties en optionele hulp.",
      "standaard": "Kop die bij scrollen loskomt",
      "objecten": {
        "hardware": "Dashboardbalk",
        "papier": "Briefhoofd",
        "hout": "Uithangbord",
        "textiel": "Vaandel",
        "keramiek": "Naamplaat"
      }
    },
    {
      "id": "sectiekop-met-acties",
      "naam": "Sectiekop",
      "categorie": "Basisbediening",
      "wat": "Kop van een sectie binnen een pagina: titel in een echt kopniveau links, acties of status rechts; op een smal scherm lopen de acties door en breekt een lange titel af (COMPONENT-STANDAARD-1, 30-11-2026). Tests: packages/ui/src/componenten/MeerUitleg.test.tsx (samen met MeerUitleg).",
      "standaard": "Inklapbare sectie",
      "objecten": {
        "hardware": "Schakelpaneel",
        "papier": "Ordnerrug",
        "hout": "Houten balk",
        "textiel": "Titelband",
        "keramiek": "Tegelrand"
      }
    },
    {
      "id": "meer-uitleg",
      "naam": "MeerUitleg",
      "categorie": "Basisbediening",
      "wat": "Eén korte zin met de link ‘meer…’ (Knop variant=\"link\") die de rest ter plaatse uitklapt; ‘minder’ klapt in; aria-expanded/aria-controls (CLAUDE.md §4.14; COMPONENT-STANDAARD-1, 30-11-2026). Tests: packages/ui/src/componenten/MeerUitleg.test.tsx.",
      "standaard": "Pijltje dat meedraait",
      "objecten": {
        "hardware": "Handleiding",
        "papier": "Voetnoot",
        "hout": "Houten kaart",
        "textiel": "Stofetiket",
        "keramiek": "Glazuurrand"
      }
    },
    {
      "id": "uitklapper",
      "naam": "Uitklapper",
      "categorie": "Basisbediening",
      "wat": "Uitklapkop met het paneel eronder, gecontroleerd (open, onOpenChange) of ongecontroleerd (standaardOpen), optioneel als Kaart; een dicht paneel staat niet in de pagina (COMPONENT-STANDAARD-1, 30-11-2026). Tests: packages/ui/src/componenten/Uitklapper.test.tsx.",
      "standaard": "Zachte hoogte",
      "objecten": {
        "hardware": "Luik",
        "papier": "Vouwkaart",
        "hout": "Lade",
        "textiel": "Gordijnplooi",
        "keramiek": "Deksel"
      }
    },
    {
      "id": "formulierwerkvlak",
      "naam": "Formulierwerkvlak / FormulierSectie",
      "categorie": "Basisbediening",
      "wat": "Werkvlak van een gewoon invoerformulier (geen wizard, geen venster): wit vlak met rand, accentbalk links, getinte kopband met icoontegel, secties in twee kolommen en een vaste actiebalk. De sectie met focus krijgt een lichte tint.",
      "standaard": "Sectie met focus tint zacht",
      "objecten": {
        "hardware": "Machinepaneel",
        "papier": "Formuliervel",
        "hout": "Werkbank",
        "textiel": "Schort",
        "keramiek": "Tafelblad"
      }
    },
    {
      "id": "formuliervoet",
      "naam": "FormulierVoet",
      "categorie": "Basisbediening",
      "wat": "Vaste actiebalk: links secundair, rechts primair.",
      "standaard": "Opslaan wordt bevestiging",
      "objecten": {
        "hardware": "Bedieningsbalk",
        "papier": "Ondertekening",
        "hout": "Voetplint",
        "textiel": "Zoom",
        "keramiek": "Sokkel"
      }
    },
    {
      "id": "invoerveld",
      "naam": "Invoerveld",
      "categorie": "Formulieren en invoer",
      "wat": "Tekstveld met label, hulptekst, fout en invoergroep voor voor-/achtervoegsel.",
      "standaard": "Groeiende onderlijn",
      "objecten": {
        "hardware": "Sleuf",
        "papier": "Invulregel",
        "hout": "Groef",
        "textiel": "Stikselrand",
        "keramiek": "Gleuf"
      }
    },
    {
      "id": "keuzelijst",
      "naam": "Keuzelijst",
      "categorie": "Formulieren en invoer",
      "wat": "Native select met label, hulp, fout en optgroups.",
      "standaard": "Draaiende pijl",
      "objecten": {
        "hardware": "Kiesschijf",
        "papier": "Kaartenbak",
        "hout": "Lade",
        "textiel": "Waaiervouw",
        "keramiek": "Serveerschaal"
      }
    },
    {
      "id": "veldfout",
      "naam": "VeldFout",
      "categorie": "Formulieren en invoer",
      "wat": "Gedeelde foutweergave: badge Ongeldige invoer, inline melding (role=\"alert\") met foutpictogram en uitleg-popover met hover, focus, klik en Escape.",
      "standaard": "Rustig controleren",
      "objecten": {
        "hardware": "Storingslampje",
        "papier": "Rode inkt",
        "hout": "Knoest",
        "textiel": "Rode draad",
        "keramiek": "Barst"
      }
    },
    {
      "id": "bedragveld",
      "naam": "Bedragveld",
      "categorie": "Formulieren en invoer",
      "wat": "Bedrag in NL-notatie met niet-bewerkbaar €; normaliseert een ondubbelzinnige punt bij blur.",
      "standaard": "Duizendtallen tijdens typen",
      "objecten": {
        "hardware": "Kassalade",
        "papier": "Bedragregel",
        "hout": "Telraam",
        "textiel": "Beurs",
        "keramiek": "Muntschaal"
      }
    },
    {
      "id": "getalveld",
      "naam": "Getalveld",
      "categorie": "Formulieren en invoer",
      "wat": "Getal zonder valuta, met dezelfde normalisatie; voor percentages, aantallen, uren en koersen.",
      "standaard": "Pijltoetsen met tik",
      "objecten": {
        "hardware": "Teller",
        "papier": "Cijferstempel",
        "hout": "Kerfstok",
        "textiel": "Kralen",
        "keramiek": "Dobbelsteen"
      }
    },
    {
      "id": "zoekkeuze",
      "naam": "Zoekkeuze",
      "categorie": "Formulieren en invoer",
      "wat": "Combobox met zoeken: typen filtert, pijltjes kiezen, Enter bevestigt, Esc sluit.",
      "standaard": "Zwevende lijst met contactschaduw",
      "objecten": {
        "hardware": "Toetsenpaneel",
        "papier": "Kaartenbak",
        "hout": "Duivenhok",
        "textiel": "Stofmonster",
        "keramiek": "Letterbak"
      }
    },
    {
      "id": "keuzekaarten",
      "naam": "Keuzekaarten",
      "categorie": "Formulieren en invoer",
      "wat": "Radiogroep als kaarten, met fieldset/legend en native radio's.",
      "standaard": "Vinkje dat zich tekent",
      "objecten": {
        "hardware": "Schakelblokken",
        "papier": "Invulvakjes",
        "hout": "Houten blokken",
        "textiel": "Lapjes",
        "keramiek": "Tegels"
      }
    },
    {
      "id": "datumveld",
      "naam": "Datumveld",
      "categorie": "Formulieren en invoer",
      "wat": "Datum in dd-mm-jjjj met masker, controle bij verlaten en (besluit KEUZE-1-C8) een kalenderknop die een datumkiezer-dialoog opent; Escape en Annuleren sluiten zonder wijziging.",
      "standaard": "Lezing in gewone taal",
      "objecten": {
        "hardware": "Datumklok",
        "papier": "Stempeldatum",
        "hout": "Kalenderhout",
        "textiel": "Datumstiksel",
        "keramiek": "Datumtegel"
      }
    },
    {
      "id": "kalender",
      "naam": "Kalender",
      "categorie": "Formulieren en invoer",
      "wat": "Maandraster met roosternavigatie (pijltjes, Home/End, Page Up/Down, Shift voor een jaar), één tabstop, aria-selected, aria-current=\"date\", grenzen met aria-disabled, termijnen in de toegankelijke naam. Variant Gekozen dag groeit in.",
      "standaard": "Gekozen dag groeit in",
      "objecten": {
        "hardware": "Agenda",
        "papier": "Scheurkalender",
        "hout": "Houten kalender",
        "textiel": "Wandkleed",
        "keramiek": "Tegeltableau"
      }
    },
    {
      "id": "selectievakje",
      "naam": "Selectievakje",
      "categorie": "Formulieren en invoer",
      "wat": "Echt <input type=\"checkbox\"> met label als 44px-klikzone, hulptekst, fout en onbepaalde stand; SelectievakjeGroep met Alles selecteren en telling. Variant Tekenend vinkje.",
      "standaard": "Tekenend vinkje",
      "objecten": {
        "hardware": "Schakelaar",
        "papier": "Aanvinkvakje",
        "hout": "Houten vinkje",
        "textiel": "Stikselkruisje",
        "keramiek": "Glazuurvink"
      }
    },
    {
      "id": "kleurveld",
      "naam": "Kleurveld",
      "categorie": "Formulieren en invoer",
      "wat": "Kleurcode als tekst met de systeemkleurkiezer ervoor; alleen een geldige #rrggbb gaat naar de aanroeper (ronde 4, §12e).",
      "standaard": "Rustig kiezer en code",
      "objecten": {
        "hardware": "Kleurenkiezer",
        "papier": "Palet",
        "hout": "Houtbeits",
        "textiel": "Verfstaal",
        "keramiek": "Glazuurstaal"
      }
    },
    {
      "id": "schakelaar",
      "naam": "Schakelaar",
      "categorie": "Formulieren en invoer",
      "wat": "<button role=\"switch\"> met aria-checked; de hele rij is de knop (44px), stand ook als tekst Aan/Uit. Variant Standtekst die meeschuift.",
      "standaard": "Standtekst die meeschuift",
      "objecten": {
        "hardware": "Tuimelschakelaar",
        "papier": "Aan-uitstrook",
        "hout": "Trekkoord",
        "textiel": "Veter",
        "keramiek": "Draaiknop"
      }
    },
    {
      "id": "zoekveld",
      "naam": "Zoekveld",
      "categorie": "Formulieren en invoer",
      "wat": "<input type=\"search\"> in role=\"search\", wisknop, Escape wist, optionele sneltoets, wachttijd voor onZoek, aantal in een statusregel en als pil. Variant Aantal als pil in het veld.",
      "standaard": "Aantal als pil in het veld",
      "objecten": {
        "hardware": "Zoeksleuf",
        "papier": "Kaartcatalogus",
        "hout": "Houten loep",
        "textiel": "Vergrootglas",
        "keramiek": "Zeef"
      }
    },
    {
      "id": "bestandskiezer",
      "naam": "Bestandskiezer",
      "categorie": "Formulieren en invoer",
      "wat": "Een Knop die een verborgen bestandsveld opent (COMPONENT-STANDAARD-1, 30-11-2026): alleen de knop is focusbaar, het veld zit buiten de tabvolgorde en wordt na elke keuze geleegd, zodat hetzelfde bestand opnieuw gekozen kan worden. Alle Knop-props gelden. Controle op type en grootte blijft bij de aanroeper; sleepgebied en lijst met gekozen bestanden zijn nog kandidaat.",
      "standaard": "Voortgangsring om het bestandsicoon",
      "objecten": {
        "hardware": "Insteekla",
        "papier": "Documentenmap",
        "hout": "Archiefkast",
        "textiel": "Aktetas",
        "keramiek": "Lade"
      }
    },
    {
      "id": "codeveld",
      "naam": "Codeveld",
      "categorie": "Formulieren en invoer",
      "wat": "Invoer voor een code (tweede factor, verse code, herstelsleutel). Standaard één cijferveld met cijfertoetsenbord en one-time-code; met tekenset=\"crockford\" cijfers en letters (hoofdletterongevoelig; O telt als 0 en I en L als 1 zoals Crockford-base32 en de lezer van de herstelsleutel, U valt weg, 01-12-2026); met tekenset=\"koppelcode\" de uitnodigingscode: A–Z zonder I en O en 2–9, in groepen={{ aantal: 3, grootte: 4 }} (ONTWERP-CIJFERVELD-B); met tekenset=\"hex\" cijfers en A–F (hoofdletterongevoelig, 02-12-2026, voor de werkomgevingscode in 16 groepen van 4, vier per regel); met groepen een rooster van vakjes per groep met een controlegroep (hele code plakken verdeelt hem, een vol vakje geeft de focus door, Backspace gaat terug). De foutstand van de groepen is alleen rode rand en aria-invalid, zonder eigen tekst.",
      "standaard": "Controle met status",
      "objecten": {
        "hardware": "Toetsenblok",
        "papier": "Cijferstempel",
        "hout": "Brandmerk",
        "textiel": "Borduurcode",
        "keramiek": "Glazuurcode"
      }
    },
    {
      "id": "lijstregel",
      "naam": "Lijstregel",
      "categorie": "Formulieren en invoer",
      "wat": "Eén regel in een kaartlijst: label (met optionele subtekst) links, statuslabel of getal rechts, scheidingslijn tussen regels en optioneel een voortgangsbalk. Voor de werkomgevingsdashboards (ONTWERP-CIJFERVELD-B). Rekent niets.",
      "standaard": null,
      "objecten": {
        "hardware": "Inventarisregel",
        "papier": "Regelpapier",
        "hout": "Plank",
        "textiel": "Zoom",
        "keramiek": "Lijst"
      }
    },
    {
      "id": "periodekiezer",
      "naam": "Periodekiezer",
      "categorie": "Formulieren en invoer",
      "wat": "Kiest een boekjaar, maand of btw-tijdvak uit de jaren die de aanroeper aanlevert; toont de stand van het jaar (lopend, open, afgesloten) als tekst en pictogram. Rekent geen boekjaren of tijdvakken uit.",
      "standaard": "Stapper met glijdend jaartal",
      "objecten": {
        "hardware": "Periodeklok",
        "papier": "Kalenderstrook",
        "hout": "Jaarring",
        "textiel": "Seizoensband",
        "keramiek": "Tijdtegel"
      }
    },
    {
      "id": "datumbereik",
      "naam": "Datumbereik",
      "categorie": "Formulieren en invoer",
      "wat": "Twee vrije datums (van en tot en met) met één controle dat de einddatum niet vóór de begindatum ligt; de fout staat bij het tweede veld. Voorinstellingen komen als volledige { van, tot }-paren van de aanroeper.",
      "standaard": "Dagenteller met periode in woorden",
      "objecten": {
        "hardware": "Tijdbalk",
        "papier": "Datumstrook",
        "hout": "Datumlat",
        "textiel": "Stiklijn",
        "keramiek": "Fresco"
      }
    },
    {
      "id": "adresveld",
      "naam": "Adresveld",
      "categorie": "Formulieren en invoer",
      "wat": "Samengestelde invoer voor een Nederlands adres: postcode, huisnummer, toevoeging, straat en plaats. Geen eigen postcodevalidatie en geen buitenlandse adreslogica; fouten per deel of voor de groep.",
      "standaard": "Live envelopvoorbeeld",
      "objecten": {
        "hardware": "Adresplaatje",
        "papier": "Adresetiket",
        "hout": "Huisnummerbord",
        "textiel": "Naamlabel",
        "keramiek": "Deurbelplaat"
      }
    },
    {
      "id": "invoerraster",
      "naam": "Invoerraster",
      "categorie": "Formulieren en invoer",
      "wat": "Bewerkbare regels in de bestaande Tabel: kolomdefinities kiezen tekst, aantal, bedrag, keuze of alleen tonen. Met toevoegen, verwijderen, fout per cel, lege toestand, laden, fout, alleen-lezen en de kaartvariant op 320 px. Rekent niets zelf; de totaalregel komt uit de rekenkern.",
      "standaard": "Focusrij en kolomlicht",
      "objecten": {
        "hardware": "Toetsenraster",
        "papier": "Rasterpapier",
        "hout": "Houtraster",
        "textiel": "Weefraster",
        "keramiek": "Mozaïek"
      }
    },
    {
      "id": "ibanveld",
      "naam": "IbanVeld / IbanWeergave",
      "categorie": "Formulieren en invoer",
      "wat": "IBAN-invoer die spaties en kleine letters toestaat en bij het verlaten in groepen van vier zet; het veld toont zelf geen fout, de aanroeper geeft ibanFout(waarde) als fout (Nederlandse tekst per reden uit IBAN_FOUTTEKSTEN, of eigen teksten). Alleen een voorcontrole: de kern controleert opnieuw. IbanWeergave toont een IBAN in groepen die niet afbreken (COMPONENT-STANDAARD-1, 30-11-2026). Tests: packages/ui/src/componenten/IbanVeld.test.tsx.",
      "standaard": "Plakken en opschonen",
      "objecten": {
        "hardware": "Pinautomaat",
        "papier": "Bankformulier",
        "hout": "Geldkist",
        "textiel": "Portemonnee",
        "keramiek": "Muntschaal"
      }
    },
    {
      "id": "bedrag",
      "naam": "Bedrag",
      "categorie": "Weergave van getallen",
      "wat": "Exacte bedragweergave die nooit afbreekt; EUR of vreemde valuta, drie typografieën.",
      "standaard": "Oplichten bij wijziging",
      "objecten": {
        "hardware": "Kassa",
        "papier": "Factuur",
        "hout": "Telraam",
        "textiel": "Beurs",
        "keramiek": "Muntschaal"
      }
    },
    {
      "id": "aantal",
      "naam": "Aantal",
      "categorie": "Weergave van getallen",
      "wat": "Aantal in NL-notatie met duizendtallen; rondt nooit af.",
      "standaard": "Plus één",
      "objecten": {
        "hardware": "Teller",
        "papier": "Turflijst",
        "hout": "Kerfstok",
        "textiel": "Kralen",
        "keramiek": "Dobbelsteen"
      }
    },
    {
      "id": "percentage",
      "naam": "Percentage",
      "categorie": "Weergave van getallen",
      "wat": "Percentage met komma, duizendtallen en procentteken; verwijdert eindnullen.",
      "standaard": "Met minibalk",
      "objecten": {
        "hardware": "Meter",
        "papier": "Grafiekpapier",
        "hout": "Weerstation",
        "textiel": "Breiwerk",
        "keramiek": "Mozaïek"
      }
    },
    {
      "id": "statuslabel",
      "naam": "Statuslabel",
      "categorie": "Status, meldingen en toestanden",
      "wat": "Label met pictogram, tekst en kleur; kleur is nooit de enige drager. Met onKlik is het hele label een knop met pijltje (aanraakdoel 44 px) die iets opent, zoals de uitleg van de vertrouwensscore (ontwerp design/ontwerp-vertrouwensscore/, besluit operator 02-12-2026); niet samen met verwijderbaar.",
      "standaard": "Statuswissel",
      "objecten": {
        "hardware": "Statuslamp",
        "papier": "Stempel",
        "hout": "Uithangbord",
        "textiel": "Weeflabel",
        "keramiek": "Glazuurmerk"
      }
    },
    {
      "id": "melding",
      "naam": "Melding",
      "categorie": "Status, meldingen en toestanden",
      "wat": "Banner voor succes, aandacht, kritiek of info, met uitleg en acties.",
      "standaard": "Stil bijwerkend",
      "objecten": {
        "hardware": "Storingsbord",
        "papier": "Briefje",
        "hout": "Houtbord",
        "textiel": "Speldje",
        "keramiek": "Waarschuwingsbord"
      }
    },
    {
      "id": "toestanden",
      "naam": "LegeToestand / Skelet / Laden / LaadSkelet",
      "categorie": "Status, meldingen en toestanden",
      "wat": "De vaste schermtoestanden: leeg met actie, laden met skelet, live-regio en een kant-en-klare laadtoestand.",
      "standaard": "Skelet naar inhoud",
      "objecten": {
        "hardware": "Leeg display",
        "papier": "Leeg papier",
        "hout": "Lege plank",
        "textiel": "Lege hanger",
        "keramiek": "Lege schaal"
      }
    },
    {
      "id": "tabel",
      "naam": "Tabel / TabelKop / TabelRij / TabelCel / TabelScroller / TabelSkelet",
      "categorie": "Lijsten, tabellen en paginering",
      "wat": "Standaard voor handgebouwde tabellen: caption, semantische koppen, zebra, scrollgebied en skeletregels.",
      "standaard": "Rij en kolom lichten op",
      "objecten": {
        "hardware": "Rekentabel",
        "papier": "Kolommenpapier",
        "hout": "Houttafel",
        "textiel": "Tafelkleed",
        "keramiek": "Mozaïek"
      }
    },
    {
      "id": "regeltabel",
      "naam": "Regeltabel / regelLabel",
      "categorie": "Lijsten, tabellen en paginering",
      "wat": "Tabel waaraan de gebruiker regels toevoegt: kolomkoppen één keer bovenaan als zichtbaar label, velden zonder zichtbaar label maar met een unieke verborgen naam (Omschrijving, regel 4), regelnummer één keer in een smalle kolom #, verwijderknop met tooltip, gestippelde toevoegregel, optionele totaalregel en op een telefoon kaarten met de kop Regel 4. Een kolom met uitleg (ZES-B10) krijgt één i-icoon bij de kolomkop (op een telefoon bij de kolomnaam van de eerste regel); de naam van de kolomkop blijft de kop zelf.",
      "standaard": "Nieuwe regel schuift in",
      "objecten": {
        "hardware": "Kassabon",
        "papier": "Rekenregel",
        "hout": "Meetlat",
        "textiel": "Stiklijn",
        "keramiek": "Lijst"
      }
    },
    {
      "id": "tabelhulp",
      "naam": "SorteerKop / TabelWerkbalk / TabelGeenResultaat",
      "categorie": "Lijsten, tabellen en paginering",
      "wat": "Sorteerbare kop met aria-sort, filterpaneel en afdrukken, lege filtertoestand.",
      "standaard": "Sorteerkop in drie standen",
      "objecten": {
        "hardware": "Sorteerpaneel",
        "papier": "Filterstrook",
        "hout": "Sorteerlade",
        "textiel": "Labelstrook",
        "keramiek": "Zeef"
      }
    },
    {
      "id": "sorteerbaar",
      "naam": "Sorteerbaar",
      "categorie": "Lijsten, tabellen en paginering",
      "wat": "Hangt sortering en een optioneel zoekfilter aan één tabel; zonder zoek geen werkbalk.",
      "standaard": "FLIP-sortering",
      "objecten": {
        "hardware": "Sorteerlade",
        "papier": "Kaartenbak",
        "hout": "Houtstapel",
        "textiel": "Waslijn",
        "keramiek": "Stapel"
      }
    },
    {
      "id": "paginering",
      "naam": "Paginering",
      "categorie": "Lijsten, tabellen en paginering",
      "wat": "Eén pagineringsbalk: Vorige, teller, Volgende, optioneel pagina-grootte.",
      "standaard": "Verschuivende pil",
      "objecten": {
        "hardware": "Bladwijzer",
        "papier": "Paginanummer",
        "hout": "Houtklip",
        "textiel": "Lint",
        "keramiek": "Tegelrand"
      }
    },
    {
      "id": "datatabel",
      "naam": "DataTabel",
      "categorie": "Lijsten, tabellen en paginering",
      "wat": "Volledig geconfigureerde rapporttabel: kolomkeuze, sorteren, filters, paginering, zebra.",
      "standaard": "Selectie met lopende som",
      "objecten": {
        "hardware": "Datarek",
        "papier": "Spreadsheet",
        "hout": "Meetlat",
        "textiel": "Weefgetouw",
        "keramiek": "Mozaïek"
      }
    },
    {
      "id": "takenlijst",
      "naam": "Takenlijst / Taak",
      "categorie": "Lijsten, tabellen en paginering",
      "wat": "To-do of checklist met selectievakje, titel, status, uitleg en actie.",
      "standaard": "Afvinken met getekend vinkje",
      "objecten": {
        "hardware": "Takenbord",
        "papier": "Boodschappenlijst",
        "hout": "Prikbord",
        "textiel": "Waslijn",
        "keramiek": "To-do-tegel"
      }
    },
    {
      "id": "reactiedraad",
      "naam": "Reactiedraad",
      "categorie": "Lijsten, tabellen en paginering",
      "wat": "Gesprek als boom van reacties (feature REACTIEDRAAD-1, docs/BRONNENFORUM-FO.md §5): type en status als pil met pictogram en woord, herkomstlabel, hoogstens drie niveaus inspringing en daarna plat met Antwoord op …, verwijderd door de schrijver, schrijfveld met soort bijdrage. Toestanden leeg (met Nieuw gesprek), laden, fout (Opnieuw proberen), alleen-lezen (slot met Inloggen en Account maken) en schrijven (tekst blijft staan bij een fout, alles uit tijdens het plaatsen). Haalt niets op. Varianten Antwoordveld klapt uit (standaard) en Telefoon: draad als volgend scherm (volgendScherm).",
      "standaard": "Antwoordveld klapt uit",
      "objecten": {
        "hardware": "Antwoordapparaat",
        "papier": "Briefwisseling",
        "hout": "Brievenstandaard",
        "textiel": "Gesprek",
        "keramiek": "Schrijfplank"
      }
    },
    {
      "id": "gegevenslijst",
      "naam": "Gegevenslijst",
      "categorie": "Lijsten, tabellen en paginering",
      "wat": "Sleutel-waardelijst met echte dl/dt/dd; per regel optioneel een Statuslabel en een actie; lege waarde als streepje met spraaktekst (VERVOLG-30-11-2). Gebruikt in Wat de app las (web en mobiel).",
      "standaard": "Meer tonen",
      "objecten": {
        "hardware": "Kaartenbak",
        "papier": "Adresboek",
        "hout": "Lade",
        "textiel": "Rolodex",
        "keramiek": "Tegelwand"
      }
    },
    {
      "id": "wizard",
      "naam": "Wizard",
      "categorie": "Meerstapsformulieren",
      "wat": "Omhulsel voor een meerstapsformulier: stapper, voortgang, inhoud en voet. Opent standaard als modaal venster (WizardVenster); weergave=\"ingebed\" alleen voor een gedocumenteerde uitzondering.",
      "standaard": "Panelen schuiven met de richting",
      "objecten": {
        "hardware": "Stappenkast",
        "papier": "Folders",
        "hout": "Houttrap",
        "textiel": "Traploper",
        "keramiek": "Treden"
      }
    },
    {
      "id": "stapper",
      "naam": "Stapper",
      "categorie": "Meerstapsformulieren",
      "wat": "Stapnavigatie met aria-current, vinkjes en drie varianten.",
      "standaard": "Vloeiende verbindingslijn",
      "objecten": {
        "hardware": "Stappenmotor",
        "papier": "Voortgangsstrook",
        "hout": "Houttrap",
        "textiel": "Stiklijn",
        "keramiek": "Treden"
      }
    },
    {
      "id": "trendlijn",
      "naam": "Trendlijn",
      "categorie": "Meerstapsformulieren",
      "wat": "Het verloop van één cijfer als zachte lijn met verloop en eindpunt, zonder assen; een tabel voor schermlezers. Rekent niets uit en toont niets bij minder dan twee geldige punten.",
      "standaard": "Rustig met focusrand",
      "objecten": {
        "hardware": "Meetklok",
        "papier": "Grafiekpapier",
        "hout": "Weerstation",
        "textiel": "Breiwerk",
        "keramiek": "Mozaïek"
      }
    },
    {
      "id": "kerncijfer",
      "naam": "Kerncijfer / Kerncijfers",
      "categorie": "Meerstapsformulieren",
      "wat": "Eén getal dat telt, met label, verandering en een korte lijn; een rij van vier voor het dashboard en de bovenkant van lijsten. Rekent niets uit: het getal komt van de rekenkern.",
      "standaard": "Tegels die optillen",
      "objecten": {
        "hardware": "Meterkast",
        "papier": "Cijferkaart",
        "hout": "Houtbord",
        "textiel": "Borduring",
        "keramiek": "Tegel"
      }
    },
    {
      "id": "herstelsleutel",
      "naam": "HerstelsleutelBlok",
      "categorie": "Meerstapsformulieren",
      "wat": "De herstelsleutel van een werkomgeving op het herstelblad: acht genummerde groepen van vier tekens en een gemarkeerde controlegroep, drie per regel (VINGERAFDRUK-1j). Toont alleen; met herstelsleutelGroepen. Gebruikt in het venster Herstelblad bewaren van Apparaten en versleuteling.",
      "standaard": "Rustig met focusrand",
      "objecten": {
        "hardware": "Sleutelpaneel",
        "papier": "Herstelbon",
        "hout": "Houtsleutel",
        "textiel": "Sleutelkoord",
        "keramiek": "Glazuursleutel"
      }
    },
    {
      "id": "vingerafdruk",
      "naam": "VingerafdrukBlok",
      "categorie": "Meerstapsformulieren",
      "wat": "De vingerafdruk van een publieke sleutel om op twee schermen te vergelijken: 64 hextekens in 16 groepen van vier, breed twee regels van acht en op een smal scherm vier regels van vier (VINGERAFDRUK-1). Toont alleen; met vingerafdrukGroepen, vingerafdrukRegels, vingerafdrukEenRegel en base64urlNaarHex. Gebruikt in het medewerkerportaal en bij Apparaten en versleuteling.",
      "standaard": "Rustig met focusrand",
      "objecten": {
        "hardware": "Scanner",
        "papier": "Inktkaart",
        "hout": "Houten stempel",
        "textiel": "Stofafdruk",
        "keramiek": "Glazuurafdruk"
      }
    },
    {
      "id": "qr-code",
      "naam": "QrCode",
      "categorie": "Meerstapsformulieren",
      "wat": "Een echte QR-code als SVG uit een tekst (qrcode-generator, in de browser gemaakt), altijd zwart op wit met een witte stille zone van vier modules, ook in het donkere thema. Beschrijvende naam voor een schermlezer; past de tekst niet (meer dan 2.331 bytes), dan staat er een melding. Gebouwd voor het sleutelscherm (ONTWERP-REGIE-1, 30-11-2026).",
      "standaard": "Koppelverloop met stappen",
      "objecten": {
        "hardware": "Scanplaat",
        "papier": "Stempelcode",
        "hout": "Brandmerk",
        "textiel": "Borduurcode",
        "keramiek": "Mozaïekcode"
      }
    },
    {
      "id": "vergelijkcode",
      "naam": "Vergelijkcode",
      "categorie": "Meerstapsformulieren",
      "wat": "Een code die twee schermen met elkaar vergelijken, in groepen in een raster: breed drie rijen van vier, smal zes rijen van twee, gewone lettertype met tabelcijfers. Voor een schermlezer één tekst met spaties tussen de groepen; het raster zelf is verborgen. Toont alleen.",
      "standaard": "Rustig raster",
      "objecten": {
        "hardware": "Vergelijkpaneel",
        "papier": "Codekaart",
        "hout": "Houtblok",
        "textiel": "Weefcode",
        "keramiek": "Tegelcode"
      }
    },
    {
      "id": "codeblok",
      "naam": "Codeblok",
      "categorie": "Meerstapsformulieren",
      "wat": "Één code in vaste-breedteletter met een kopieerknop, voor een waarde die de gebruiker moet bewaren of overtikken (herstelcode). Selecteerbaar met één klik; kopieert altijd de exacte code; meldt eerlijk Gekopieerd of Kopiëren mislukt in de knop en via een statusregio. Toont en kopieert alleen.",
      "standaard": "Rustig met focusrand",
      "objecten": {
        "hardware": "Toetsenpaneel",
        "papier": "Codeblad",
        "hout": "Houtblok",
        "textiel": "Borduurwerk",
        "keramiek": "Glazuurblad"
      }
    },
    {
      "id": "aftelling",
      "naam": "Aftelling",
      "categorie": "Meerstapsformulieren",
      "wat": "Telt zelf af tot een eindtijd: Nog mm:ss geldig met een aflopende balk (Voortgangsbalk). Rekent op de klok, stopt na verlopen en bij verwijderen, roept onVerlopen één keer aan en meldt zich bij een schermlezer alleen bij nog één minuut en bij verlopen (aria-live=\"polite\").",
      "standaard": "Laatste minuut in aandacht",
      "objecten": {
        "hardware": "Klok",
        "papier": "Zandloper",
        "hout": "Houtklok",
        "textiel": "Draadklok",
        "keramiek": "Zonnewijzer"
      }
    },
    {
      "id": "voortgangsbalk",
      "naam": "Voortgangsbalk",
      "categorie": "Meerstapsformulieren",
      "wat": "Voortgang met role=progressbar; onbepaald zonder totaal.",
      "standaard": "Aandacht bij bijna vol",
      "objecten": {
        "hardware": "Voortgangsmeter",
        "papier": "Streepjeslijst",
        "hout": "Houtlat",
        "textiel": "Stiklijn",
        "keramiek": "Lijn"
      }
    },
    {
      "id": "dialoog",
      "naam": "Dialoog",
      "categorie": "Vensters en context",
      "wat": "Modaal venster op Radix met focusval, Esc en focusherstel; variant kiest venster, zijpaneel of de lade die van onderen omhoog schuift.",
      "standaard": "Schalen vanuit de knop",
      "objecten": {
        "hardware": "Luik",
        "papier": "Envelop",
        "hout": "Kastdeur",
        "textiel": "Gordijn",
        "keramiek": "Etalage"
      }
    },
    {
      "id": "hulp",
      "naam": "HulpPaneel",
      "categorie": "Vensters en context",
      "wat": "Niet-modaal zijpaneel met korte uitleg en uitklapbare lange uitleg; onderaan versie en status van de tekst, hoogstens drie gerelateerde pagina's en Was deze uitleg nuttig? (HULP-8).",
      "standaard": "Paneel dat inschuift",
      "objecten": {
        "hardware": "Handleiding",
        "papier": "Hulpkaart",
        "hout": "Houtbord",
        "textiel": "Spiekbriefje",
        "keramiek": "Tegel"
      }
    },
    {
      "id": "hulpknop",
      "naam": "HulpKnop",
      "categorie": "Vensters en context",
      "wat": "Het standaard help-icoon met label; opent het hulppaneel en geeft de focus terug. Zonder hulpId kiest de app de uitleg van de huidige route uit de gebruikershandleiding.",
      "standaard": "Vraagteken wordt sluitkruis",
      "objecten": {
        "hardware": "Vraagteken",
        "papier": "Hulpstempel",
        "hout": "Houtknoop",
        "textiel": "Knoopsgat",
        "keramiek": "Porseleinen knop"
      }
    },
    {
      "id": "velduitleg",
      "naam": "VeldUitleg",
      "categorie": "Vensters en context",
      "wat": "Het i-icoon naast een veldlabel (HULP-3): korte uitleg in een niet-modale popover, Meer uitleg opent het hulppaneel bij de alinea van het veld. Elk standaardveld krijgt het met de prop uitleg; de app bouwt die prop met veldUitleg(route, element) uit apps/web/src/hulp/veldhulp.ts. Ontwerp ZES-B9 (operator-opdracht, zonder Stitch): design/verkenning-premium/hulp-herkomst.html — pictogram 16 px in een rond vlak van 28 px (aanraakdoel 44 px), indigo bij aanwijzen en open, popover dekkend met dunne rand en zachte schaduw. In een Keuzerondjegroep staat het icoon buiten de legend, zodat de groepsnaam alleen het label is.",
      "standaard": "Rustig met focusrand",
      "objecten": {
        "hardware": "Handleiding",
        "papier": "Voetnoot",
        "hout": "Houtbordje",
        "textiel": "Stiklijn",
        "keramiek": "Onderschrift"
      }
    },
    {
      "id": "actiedialoog",
      "naam": "Actiedialoog",
      "categorie": "Vensters en context",
      "wat": "Dialoog voor één handeling (bevestigen of bewaren) op Dialoog: Annuleren en een primaire of gevaar-knop; tijdens bezig knoppen uit en niet te sluiten; fout als Melding (kritiek, of aandacht bij een weigering). Een promise uit onBevestig laat de dialoog zelf bezig en fout beheren (COMPONENT-STANDAARD-1, 30-11-2026). Tests: packages/ui/src/componenten/Actiedialoog.test.tsx.",
      "standaard": "Venster uit zijn knop",
      "objecten": {
        "hardware": "Bevestigingspaneel",
        "papier": "Handtekening",
        "hout": "Deurtje",
        "textiel": "Slot",
        "keramiek": "Zegel"
      }
    },
    {
      "id": "ai-knoppen",
      "naam": "AiKnop",
      "categorie": "AI en begeleiding",
      "wat": "Algemene AI-knop met popover, reden en lokale terugval.",
      "standaard": "Glinsterend pictogram",
      "objecten": {
        "hardware": "Robotpaneel",
        "papier": "Toverstaf",
        "hout": "Houtpop",
        "textiel": "Marionet",
        "keramiek": "Amulet"
      }
    },
    {
      "id": "tipprompt",
      "naam": "TipPromptKaart",
      "categorie": "AI en begeleiding",
      "wat": "Onopvallende tip-/partnerkaart met actie en uitklapbare uitleg.",
      "standaard": "Waarom zie ik dit, vloeiend",
      "objecten": {
        "hardware": "Adviesbord",
        "papier": "Briefje",
        "hout": "Houtbord",
        "textiel": "Speldje",
        "keramiek": "Tegel"
      }
    },
    {
      "id": "bannerkaart",
      "naam": "BannerKaart",
      "categorie": "AI en begeleiding",
      "wat": "Advertentiekaart met plaatshouderbeeld, actie en uitleg.",
      "standaard": "Uitleg die openvouwt",
      "objecten": {
        "hardware": "Reclamebord",
        "papier": "Affiche",
        "hout": "Houtbord",
        "textiel": "Banier",
        "keramiek": "Tegel"
      }
    },
    {
      "id": "rapportcontainer",
      "naam": "RapportContainer",
      "categorie": "Documenten en rapporten",
      "wat": "A4-achtige container voor rapporten en afdrukbare overzichten.",
      "standaard": "Leesliniaal",
      "objecten": {
        "hardware": "Rapportmap",
        "papier": "Document",
        "hout": "Houtdoos",
        "textiel": "Aktetas",
        "keramiek": "Portefeuille"
      }
    },
    {
      "id": "watermerk",
      "naam": "Watermerk",
      "categorie": "Documenten en rapporten",
      "wat": "Diagonaal watermerk over een document of scherm.",
      "standaard": "Conceptwatermerk",
      "objecten": {
        "hardware": "Stempel",
        "papier": "Watermerk",
        "hout": "Brandmerk",
        "textiel": "Weefmerk",
        "keramiek": "Glazuurmerk"
      }
    },
    {
      "id": "briefdocument",
      "naam": "BriefDocument",
      "categorie": "Documenten en rapporten",
      "wat": "Brief of memo met afzender, geadresseerde, datum en body.",
      "standaard": "Verzenden vraagt bevestiging",
      "objecten": {
        "hardware": "Brief",
        "papier": "Envelop",
        "hout": "Houtdoos",
        "textiel": "Postzak",
        "keramiek": "Document"
      }
    },
    {
      "id": "documentviewer",
      "naam": "Documentviewer",
      "categorie": "Documenten en rapporten",
      "wat": "Toont een afbeelding of pdf met uitzoomen, percentage, inzoomen en draaien (Knop alleenIcoon; toetsen + - 0 r in het documentvlak), laden en fout, en optioneel markeringen (VERVOLG-30-11-2). Gebruikt voor het scanbeeld in InkoopScanPagina. markeringen: { x, y, breedte, hoogte, soort: 'gevonden' | 'hulp', label }[] in relatieve coördinaten 0–1 van de pagina (oorsprong linksboven), begrensd tot de pagina, schalen mee met zoom en draaien; zonder prop niets. De posities komen van de OCR (woordposities), nooit van een taalmodel; de viewer rekent en leest niets.",
      "standaard": "Herkomst van de velden",
      "objecten": {
        "hardware": "Lezer",
        "papier": "Leesplank",
        "hout": "Houttafel",
        "textiel": "Leeslamp",
        "keramiek": "Lessenaar"
      }
    },
    {
      "id": "grafiek",
      "naam": "Grafiek",
      "categorie": "Visualisatie en indeling",
      "wat": "Staaf-, lijn-, taart- of metergrafiek met tekstalternatief.",
      "standaard": "Groeiende staven",
      "objecten": {
        "hardware": "Meetklok",
        "papier": "Grafiekpapier",
        "hout": "Weerstation",
        "textiel": "Borduurkaart",
        "keramiek": "Mozaïek"
      }
    },
    {
      "id": "kleurkiezer",
      "naam": "KleurKiezer",
      "categorie": "Visualisatie en indeling",
      "wat": "Kleur per reeks of segment, met contrastmeting en eerlijke waarschuwing.",
      "standaard": "Contrast dat meerekent",
      "objecten": {
        "hardware": "Verfstation",
        "papier": "Palet",
        "hout": "Beits",
        "textiel": "Verfstaal",
        "keramiek": "Glazuurstaal"
      }
    },
    {
      "id": "sleepzones",
      "naam": "SleepZones",
      "categorie": "Visualisatie en indeling",
      "wat": "Twee sleepgebieden met maxima en een toetsenbordalternatief.",
      "standaard": "Oppakken en verzinken",
      "objecten": {
        "hardware": "Sorteerlade",
        "papier": "Kaartenbak",
        "hout": "Houtbak",
        "textiel": "Wasmand",
        "keramiek": "Bak"
      }
    },
    {
      "id": "revisiehistorie",
      "naam": "Revisiehistorie",
      "categorie": "Revisiehistorie",
      "wat": "Bewaarde versies met wie, wanneer, diff en herstelknop; herstellen schrijft een nieuwe versie.",
      "standaard": "Tijdlijn met uitklapbare versies",
      "objecten": {
        "hardware": "Logboek",
        "papier": "Archief",
        "hout": "Houtstapel",
        "textiel": "Rol",
        "keramiek": "Tegel"
      }
    },
    {
      "id": "statusitem",
      "naam": "Statusitem",
      "categorie": "Statusbalkonderdelen",
      "wat": "Eén item in de statusbalk: pictogram en korte tekst in de kleur van de toon; span, knop (onClick, met aria-haspopup=\"dialog\") of koppeling (href).",
      "standaard": "Toestand vloeit over",
      "objecten": {
        "hardware": "Statuslamp",
        "papier": "Stempel",
        "hout": "Bordje",
        "textiel": "Weeflabel",
        "keramiek": "Glazuur"
      }
    },
    {
      "id": "verbindingsstatus",
      "naam": "Verbindingsstatus",
      "categorie": "Statusbalkonderdelen",
      "wat": "Online of offline (netwerkmelding van de browser) en de vier standen van de Hub-verbinding.",
      "standaard": "Toestand vloeit over",
      "objecten": {
        "hardware": "Verbindingspaneel",
        "papier": "Stempel",
        "hout": "Houtbord",
        "textiel": "Weeflabel",
        "keramiek": "Lamp"
      }
    },
    {
      "id": "bewaarstatus",
      "naam": "Bewaarstatus",
      "categorie": "Statusbalkonderdelen",
      "wat": "Automatisch bewaren met de lade Bewaargeschiedenis; alleen een mislukte opslag is een live-regio.",
      "standaard": "Stand vloeit over",
      "objecten": {
        "hardware": "Bewaarindicatie",
        "papier": "Opbergvak",
        "hout": "Houtkist",
        "textiel": "Etui",
        "keramiek": "Doos"
      }
    },
    {
      "id": "ai-statusitem",
      "naam": "AiStatusitem",
      "categorie": "Statusbalkonderdelen",
      "wat": "De AI-samenvatting als koppeling en de voortgangschip met vulling tijdens het installeren (Vullende chip).",
      "standaard": "Vullende chip",
      "objecten": {
        "hardware": "AI-paneel",
        "papier": "Toverkaart",
        "hout": "Houtpop",
        "textiel": "Amulet",
        "keramiek": "Robot"
      }
    },
    {
      "id": "syncstatus",
      "naam": "Syncstatus",
      "categorie": "Statusbalkonderdelen",
      "wat": "De stand van de sync uit SyncStatus (uit, wacht, verstuurd, geweigerd, conflict) als koppeling; alleen als component, niet in de balk van het product (C7).",
      "standaard": "Stand vloeit over",
      "objecten": {
        "hardware": "Syncpaneel",
        "papier": "Stempel",
        "hout": "Houtbord",
        "textiel": "Weeflabel",
        "keramiek": "Lamp"
      }
    },
    {
      "id": "knoppengroep",
      "naam": "Knoppengroep / Knoppenrij",
      "categorie": "Formulier- en weergavebouwstenen",
      "wat": "Segmentknop: één keuze (role=\"radiogroup\", één tabstop, pijltoetsen, Home/End) of meerdere (aria-pressed); Knoppenrij is een benoemde groep losse knoppen.",
      "standaard": "Glijdende pil",
      "objecten": {
        "hardware": "Schakelblok",
        "papier": "Stempelrij",
        "hout": "Houten knoppenrij",
        "textiel": "Knoopsgat",
        "keramiek": "Tegelrij"
      }
    },
    {
      "id": "veldgroep",
      "naam": "Veldgroep",
      "categorie": "Formulier- en weergavebouwstenen",
      "wat": "fieldset met legend, hulptekst en groepsfout (VeldFout), beide via aria-describedby; kolommen per containerbreedte.",
      "standaard": "Inklapbare groep",
      "objecten": {
        "hardware": "Schakelgroep",
        "papier": "Formulierblok",
        "hout": "Houtblok",
        "textiel": "Stofgroep",
        "keramiek": "Tegelgroep"
      }
    },
    {
      "id": "laadindicator",
      "naam": "Laadindicator",
      "categorie": "Formulier- en weergavebouwstenen",
      "wat": "Ring met role=\"status\" en label; verschijnt na 400 ms; stil bij prefers-reduced-motion en html.animaties-uit.",
      "standaard": "Zachte staart",
      "objecten": {
        "hardware": "Voortgangsring",
        "papier": "Spiraal",
        "hout": "Houtdraaier",
        "textiel": "Draad",
        "keramiek": "Glazuurspiraal"
      }
    },
    {
      "id": "tijdveld",
      "naam": "Tijdveld",
      "categorie": "Formulier- en weergavebouwstenen",
      "wat": "uu:mm in 24-uursnotatie met masker, normaliseren bij verlaten, min/max en stappen met pijltoetsen; hulpbron tijd-invoer.ts.",
      "standaard": "Uitgesproken tijd",
      "objecten": {
        "hardware": "Klok",
        "papier": "Tijdstempel",
        "hout": "Houtklok",
        "textiel": "Borduurklok",
        "keramiek": "Zonnewijzer"
      }
    },
    {
      "id": "afbeelding",
      "naam": "Afbeelding",
      "categorie": "Formulier- en weergavebouwstenen",
      "wat": "Vast kader met verhouding en object-fit; verplichte alt of expliciet decoratief; terugval met Opnieuw proberen; met bijschrift een figure.",
      "standaard": "Terugval met herstel",
      "objecten": {
        "hardware": "Scherm",
        "papier": "Foto",
        "hout": "Houtlijst",
        "textiel": "Wandkleed",
        "keramiek": "Tegel"
      }
    },
    {
      "id": "maskerveld",
      "naam": "Maskerveld",
      "categorie": "Formulier- en weergavebouwstenen",
      "wat": "Nummerveld met vaste notatie voor btw-id (NL), KvK en BSN; regels en bronnen in nummer-notatie.ts (KEUZE-1-C6 in BESLUITEN-FISCAAL.md); VIES alleen via de aanroeper.",
      "standaard": "Spookmasker met resterende tekens",
      "objecten": {
        "hardware": "Masker",
        "papier": "Invulmasker",
        "hout": "Houtmal",
        "textiel": "Sjabloon",
        "keramiek": "Glazuurmal"
      }
    },
    {
      "id": "herkomstlabel",
      "naam": "Herkomstlabel",
      "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
      "wat": "De bron van een handeling met vast pictogram; AI, MCP-server en MCP-client met gestippelde paarse rand; klapt de herkomst uit (standaard Herkomst die uitklapt).",
      "standaard": "Herkomst die uitklapt",
      "objecten": {
        "hardware": "Herkomstplaatje",
        "papier": "Stempel",
        "hout": "Brandmerk",
        "textiel": "Weeflabel",
        "keramiek": "Glazuurmerk"
      }
    },
    {
      "id": "handelingregel",
      "naam": "Handelingregel",
      "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
      "wat": "Eén handeling: bron, wat, wanneer, status, terugdraaiklasse, hangt af van, Ongedaan maken/Compenseren/Opnieuw doen; op een grens geen knop maar de route; revisie-diff via Revisiehistorie (standaard Regel die openklapt, accent Compensatie schuift onder de handeling).",
      "standaard": "Regel die openklapt",
      "objecten": {
        "hardware": "Logregel",
        "papier": "Journaal",
        "hout": "Houtregel",
        "textiel": "Stiklijn",
        "keramiek": "Lijst"
      }
    },
    {
      "id": "terugdraaidialoog",
      "naam": "Terugdraaidialoog",
      "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
      "wat": "Terugdraaien per handeling, sessie, bron of alles sinds datum, alles of niets: toont vooraf wat teruggaat en wat een grens raakt, met route; afhankelijke handelingen van anderen alleen na aanvinken en een verplichte reden (1–500 tekens), onBevestig(ids, { reden, afhankelijk }); ids in uitvoervolgorde (afhankelijke handeling vóór haar basis, verder nieuwste eerst); alleHandelingen verplicht. Termen: Terugdraaien op een handeling, Ongedaan maken alleen in de toast direct na een handeling (minstens 10 s, F6 naar de melding) (standaard Bevestiging noemt elke handeling). terugdraaiPlan rekent de blokkades (grens, onomkeerbaar, afhankelijke handeling buiten het bereik).",
      "standaard": "Bevestiging noemt elke handeling",
      "objecten": {
        "hardware": "Bevestigingspaneel",
        "papier": "Handtekening",
        "hout": "Deurtje",
        "textiel": "Slot",
        "keramiek": "Zegel"
      }
    },
    {
      "id": "bronfilter",
      "naam": "Bronfilter",
      "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
      "wat": "Tabs (pil) per bron met teller, boven het register (standaard Markering glijdt naar de bron).",
      "standaard": "Markering glijdt naar de bron",
      "objecten": {
        "hardware": "Filterpaneel",
        "papier": "Register",
        "hout": "Houtzeef",
        "textiel": "Filterdoek",
        "keramiek": "Filtertegel"
      }
    },
    {
      "id": "tijdlijn",
      "naam": "Tijdlijn",
      "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
      "wat": "Gebeurtenissen in tijdsvolgorde met uitklapbare details (standaard Uitklapbare details).",
      "standaard": "Uitklapbare details",
      "objecten": {
        "hardware": "Filmstrook",
        "papier": "Archiefmap",
        "hout": "Jaarring",
        "textiel": "Lint",
        "keramiek": "Mozaïek"
      }
    }
  ],
  "materialen": {
    "hardware": {
      "naam": "Geborsteld metaal",
      "kort": "Hardware",
      "beschrijving": "Geborsteld aluminium, kroonkopschroeven en een gegraveerd naamplaatje."
    },
    "papier": {
      "naam": "Papier en inkt",
      "kort": "Papier",
      "beschrijving": "Geschept papier, inktdruk, een omgevouwen hoek en een papieren label."
    },
    "hout": {
      "naam": "Gelakt hout",
      "kort": "Hout",
      "beschrijving": "Gelakt eiken met zichtbare nerf, een uitgefreesde rand en een houten naamplaat."
    },
    "textiel": {
      "naam": "Geweven textiel",
      "kort": "Textiel",
      "beschrijving": "Geweven stof met een stikselrand en een geweven label."
    },
    "keramiek": {
      "naam": "Geglazuurd keramiek",
      "kort": "Keramiek",
      "beschrijving": "Geglazuurd aardewerk met craquelé, een dikke rand en een glazuurmerk."
    }
  }
};
