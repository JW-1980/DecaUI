// Handmatige koppeling van een catalogus-id (docs/componenten.html) aan de bron in packages/ui.
// Per id: een lijst { bestand, exports } (pad vanaf de repositorywortel; exportnamen zoals ze uit
// @boekhouder/ui komen) en een optionele noot. `null` = er is geen bron in packages/ui (kandidaat).
// genereer-handleiding.mjs controleert elk pad, elke exportnaam en de heruitvoer in packages/ui/src/index.ts;
// wat niet klopt, schrijft hij als "niet gevonden". Een id die hier ontbreekt, geldt ook als "niet gevonden".
const c = (naam) => `packages/ui/src/componenten/${naam}.tsx`;

export const koppeling = {
  regeltabel: [{ bestand: c("Regeltabel"), exports: ["Regeltabel", "regelLabel"] }],
  formulierwerkvlak: [{ bestand: c("Formulierwerkvlak"), exports: ["Formulierwerkvlak", "FormulierSectie"] }],
  "knop-varianten": [{ bestand: c("Knop"), exports: ["Knop"] }],
  uitklapkop: [{ bestand: c("Uitklapkop"), exports: ["Uitklapkop"] }],
  keuzevelden: [
    { bestand: c("Selectievakje"), exports: ["Selectievakje"] },
    { bestand: c("Keuzevelden"), exports: ["Keuzerondje", "Keuzerondjegroep"] },
    { bestand: c("Schakelaar"), exports: ["Schakelaar"] },
  ],
  tabs: [{ bestand: c("Tabs"), exports: ["Tabs"] }],
  "uitbreidingen-ronde2": [
    { bestand: c("Status"), exports: ["Melding"] },
    { bestand: c("Tabel"), exports: ["Tabel", "TabelKop", "TabelScroller"] },
    { bestand: c("Invoer"), exports: ["Invoerveld", "Tekstvak", "Keuzelijst"] },
  ],
  kleurveld: [{ bestand: c("Kleurveld"), exports: ["Kleurveld", "leesKleur"] }],
  "uitbreidingen-ronde4": [
    { bestand: c("Invoer"), exports: ["Datumveld"] },
    { bestand: c("Tabs"), exports: ["Tabs", "Tabpaneel"] },
    { bestand: c("MeerUitleg"), exports: ["MeerUitleg"] },
    { bestand: c("Uitklapper"), exports: ["Uitklapper"] },
    { bestand: c("Keuzevelden"), exports: ["Keuzerondjegroep"] },
    { bestand: c("Selectievakje"), exports: ["SelectievakjeGroep"] },
    { bestand: c("Schakelaar"), exports: ["Schakelaar"] },
    { bestand: c("Gegevenslijst"), exports: ["Gegevenslijst"] },
    { bestand: c("Wachtwoordveld"), exports: ["Wachtwoordveld"] },
    { bestand: c("Paginakop"), exports: ["Paginakop"] },
    { bestand: c("Knop"), exports: ["KnopLink"] },
    { bestand: c("Documentviewer"), exports: ["Documentviewer"] },
  ],
  "uitbreidingen-ronde5": [
    { bestand: c("Keuzevelden"), exports: ["Keuzerondjegroep"] },
    { bestand: c("Keuzekaarten"), exports: ["Keuzekaarten"] },
    { bestand: c("Tabs"), exports: ["Tabs"] },
    { bestand: c("Gegevenslijst"), exports: ["Gegevenslijst"] },
    { bestand: c("Invoer"), exports: ["Datumveld"] },
    { bestand: c("Afbeelding"), exports: ["Afbeelding"] },
    { bestand: c("Veldgroep"), exports: ["Veldgroep"] },
    { bestand: c("Bestandskiezer"), exports: ["Bestandskiezer"] },
    { bestand: c("Zoekveld"), exports: ["Zoekveld"] },
    { bestand: c("Knop"), exports: ["Knop"] },
    { bestand: c("Kleurveld"), exports: ["Kleurveld"] },
    { bestand: c("Dialoog"), exports: ["Dialoog"] },
  ],
  knop: [{ bestand: c("Knop"), exports: ["Knop"] }],
  kaart: [{ bestand: c("Kaart"), exports: ["Kaart"] }],
  invoerveld: [{ bestand: c("Invoer"), exports: ["Invoerveld", "Tekstvak", "Datumveld"] }],
  keuzelijst: [{ bestand: c("Invoer"), exports: ["Keuzelijst", "MeervoudigeKeuzelijst"] }],
  veldfout: [{ bestand: c("VeldFout"), exports: ["VeldFout", "VeldFoutBadge"] }],
  bedragveld: [{ bestand: c("Bedragveld"), exports: ["Bedragveld"] }],
  getalveld: [{ bestand: c("Bedragveld"), exports: ["Getalveld"] }],
  bedrag: [{ bestand: c("Bedrag"), exports: ["Bedrag"] }],
  aantal: [{ bestand: c("Getal"), exports: ["Aantal"] }],
  percentage: [{ bestand: c("Getal"), exports: ["Percentage"] }],
  statuslabel: [{ bestand: c("Status"), exports: ["Statuslabel", "Domeinstatus"] }],
  melding: [{ bestand: c("Status"), exports: ["Melding"] }],
  toestanden: [
    { bestand: c("Toestanden"), exports: ["LegeToestand", "TabelLeeg", "FoutToestand", "Skelet", "Laden"] },
    { bestand: c("LaadSkelet"), exports: ["LaadSkelet"] },
    { bestand: c("Laadwissel"), exports: ["Laadwissel"] },
  ],
  // FLYOUT-1: Flyout heeft nog geen eigen catalogussectie met acht immersieve varianten; `menu` is een kandidaat en
  // kan geen koppeling krijgen. Tot die sectie er is (ontwerpopdracht, zie VOORTGANG.md) staat Flyout hier niet.
  paginakop: [{ bestand: c("Paginakop"), exports: ["Paginakop"] }],
  tabel: [{ bestand: c("Tabel"), exports: ["Tabel", "TabelKop", "TabelRij", "TabelCel", "TabelScroller", "TabelSkelet"] }],
  tabelhulp: [{ bestand: c("Tabelhulp"), exports: ["SorteerKop", "TabelWerkbalk", "TabelGeenResultaat"] }],
  paginering: [{ bestand: c("Paginering"), exports: ["Paginering"] }],
  sorteerbaar: [{ bestand: c("Tabelhulp"), exports: ["Sorteerbaar"] }],
  datatabel: [{ bestand: "packages/ui/src/tabel/DataTabel.tsx", exports: ["DataTabel"] }],
  takenlijst: {
    bronnen: [{ bestand: c("Takenlijst"), exports: ["Takenlijst"] }],
    noot: "`Taak` is een interne functie in `Takenlijst.tsx` en wordt niet uit `@boekhouder/ui` uitgevoerd; een taak komt binnen als `TaakItem` in de prop `taken`.",
  },
  revisiehistorie: [{ bestand: c("Revisiehistorie"), exports: ["Revisiehistorie"] }],
  wizard: [{ bestand: c("Wizard"), exports: ["Wizard", "FormulierVoet"] }],
  stapper: [{ bestand: c("Stapper"), exports: ["Stapper"] }],
  trendlijn: [{ bestand: c("Trendlijn"), exports: ["Trendlijn"] }],
  kbd: [{ bestand: c("Kbd"), exports: ["Kbd"] }],
  kerncijfer: [{ bestand: c("Kerncijfer"), exports: ["Kerncijfer", "Kerncijfers"] }],
  lijstregel: [{ bestand: c("Lijstregel"), exports: ["Lijstregel"] }],
  onderbalk: [{ bestand: c("Onderbalk"), exports: ["Onderbalk"] }],
  herstelsleutel: [{ bestand: c("Herstelsleutel"), exports: ["HerstelsleutelBlok", "herstelsleutelGroepen"] }],
  vingerafdruk: [{ bestand: c("Vingerafdruk"), exports: ["VingerafdrukBlok", "vingerafdrukGroepen", "vingerafdrukRegels", "vingerafdrukEenRegel", "base64urlNaarHex"] }],
  voortgangsbalk: [{ bestand: c("Voortgangsbalk"), exports: ["Voortgangsbalk", "Downloadvoortgang"] }],
  formuliervoet: [{ bestand: c("Wizard"), exports: ["FormulierVoet"] }],
  dialoog: [{ bestand: c("Dialoog"), exports: ["Dialoog", "useBevestigDialoog", "Afschermlaag"] }],
  deklaag: [{ bestand: c("Deklaag"), exports: ["Deklaag", "deklaagKlassen"] }],
  werkomgevingwisselaar: [{ bestand: c("Werkomgevingwisselaar"), exports: ["Werkomgevingwisselaar"] }],
  zoekkeuze: [{ bestand: c("Zoekkeuze"), exports: ["Zoekkeuze"] }],
  keuzekaarten: [{ bestand: c("Keuzekaarten"), exports: ["Keuzekaarten"] }],
  "ai-knoppen": [
    { bestand: c("AiKnop"), exports: ["AiKnop"] },
    { bestand: c("AiToverknop"), exports: ["AiToverknop"] },
  ],
  tipprompt: [{ bestand: c("TipPromptKaart"), exports: ["TipPromptKaart"] }],
  bannerkaart: [{ bestand: c("BannerKaart"), exports: ["BannerKaart", "BannerCarrousel"] }],
  hulp: [
    { bestand: c("HulpPaneel"), exports: ["HulpPaneel"] },
    { bestand: c("Schermhulp"), exports: ["Schermhulp"] },
  ],
  hulpknop: [{ bestand: c("HulpKnop"), exports: ["HulpKnop"] }],
  velduitleg: [{ bestand: c("VeldUitleg"), exports: ["VeldUitlegKnop"] }],
  rapportcontainer: [{ bestand: c("RapportContainer"), exports: ["RapportContainer"] }],
  watermerk: [{ bestand: c("Watermerk"), exports: ["Watermerk"] }],
  briefdocument: [{ bestand: c("BriefDocument"), exports: ["BriefDocument", "Adresblok"] }],
  grafiek: [{ bestand: "packages/ui/src/grafiek/Grafiek.tsx", exports: ["Grafiek"] }],
  kleurkiezer: [{ bestand: "packages/ui/src/grafiek/KleurKiezer.tsx", exports: ["KleurKiezer"] }],
  sleepzones: [{ bestand: c("SleepZones"), exports: ["SleepZones"] }],
  kbd: [{ bestand: c("Kbd"), exports: ["Kbd"] }],
};

/** Geeft { bronnen, noot } voor een id, of null als er geen koppeling is. */
export function bronnenVan(id) {
  const k = koppeling[id];
  if (!k) return null;
  return Array.isArray(k) ? { bronnen: k, noot: "" } : { bronnen: k.bronnen, noot: k.noot ?? "" };
}
