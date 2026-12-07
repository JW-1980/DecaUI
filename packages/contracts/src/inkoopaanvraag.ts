// Inkoopaanvragen en offerteaanvragen (F20-06; INKAANV-1 t/m INKAANV-9, `docs/INKOOPAANVRAAG-FO.md`).
// Spiegel van `boekhoud_app::inkoopaanvraag` (camelCase). Bedragen zijn decimale tekst met een punt; datums zijn
// ISO (jjjj-mm-dd). Alle rekenregels staan in `boekhoud_core::inkoopaanvraag`: de client rekent niets. Een
// inkoopaanvraag boekt niets, bestelt niets en verstuurt niets. Prijzen zijn stukprijzen exclusief btw; de app
// rekent geen btw over een offerte.

/** De status van een aanvraag. */
export type InkoopaanvraagStatus = "concept" | "ingediend" | "gekozen" | "doorgezet" | "vervallen";

/** De status van een offerteaanvraag aan één leverancier. */
export type InkoopofferteStatus = "gevraagd" | "ontvangen" | "afgezien";

/** Eén aanvraagregel (invoer). */
export interface InkoopaanvraagRegelInvoer {
  /** 1 tot en met 200 tekens, uniek binnen de aanvraag; "Bijkomende kosten" is gereserveerd. */
  omschrijving: string;
  /** Decimale tekst, groter dan nul, hoogstens vier decimalen. */
  aantal: string;
  gewensteDatum: string | null;
}

/** Een nieuw of gewijzigd concept; de regels worden in hun geheel vervangen. */
export interface InkoopaanvraagInvoer {
  onderwerp: string;
  reden: string;
  kostenplaats: number | null;
  project: number | null;
  /** Leeg: de dag van vastleggen. */
  aanvraagdatum: string | null;
  regels: InkoopaanvraagRegelInvoer[];
}

/** De uitnodiging van een leverancier. De app verstuurt niets. */
export interface InkoopuitnodigingInvoer {
  leverancier: number;
  reactieUiterlijk: string | null;
}

/** De prijs voor één aanvraagregel; een lege stukprijs betekent dat de leverancier voor die regel geen prijs gaf. */
export interface InkoopofferteprijsInvoer {
  regel: number;
  stukprijs: string;
}

/** Een offerte (invoer); de prijzen worden in hun geheel vervangen. Lege velden blijven onbekend. */
export interface InkoopofferteInvoer {
  status: InkoopofferteStatus;
  /** Leeg bij `ontvangen`: de dag van vastleggen. */
  ontvangen: string | null;
  kenmerk: string | null;
  bijkomendeKosten: string | null;
  levertijdDagen: number | null;
  geldigTot: string | null;
  voorwaarden: string | null;
  prijzen: InkoopofferteprijsInvoer[];
}

/** De gegevens voor het doorzetten naar een inkooporder; lege velden krijgen de waarde uit het ontwerp. */
export interface InkoopdoorzettenInvoer {
  /** Leeg: vandaag. */
  besteld: string | null;
  /** Leeg: `Aanvraag <nr> — <onderwerp>`. */
  referentie: string | null;
  afgesprokenLeverdatum: string | null;
  /** Leeg: nul. */
  tolerantieAantal: string | null;
  /** Leeg: nul. */
  tolerantieBedrag: string | null;
}

/** Eén aanvraagregel. */
export interface InkoopaanvraagRegel {
  nr: number;
  omschrijving: string;
  aantal: string;
  gewensteDatum: string | null;
}

/** De prijs en het regelbedrag van één offerte voor één aanvraagregel. */
export interface InkoopoffertecelWeergave {
  regel: number;
  /** `null`: voor deze regel is geen prijs gegeven. */
  stukprijs: string | null;
  /** `aantal × stukprijs`, per regel afgerond; `null` zonder prijs. */
  bedrag: string | null;
}

/** Eén offerte in de vergelijking. */
export interface Inkoopofferte {
  nr: number;
  leverancierId: number;
  leverancier: string;
  status: InkoopofferteStatus;
  gevraagd: string;
  reactieUiterlijk: string | null;
  ontvangen: string | null;
  kenmerk: string | null;
  bijkomendeKosten: string;
  /** `null`: onbekend. */
  levertijdDagen: number | null;
  /** `null`: onbekend. */
  geldigTot: string | null;
  voorwaarden: string;
  /** In de volgorde van de aanvraagregels; leeg bij een aanvraag zonder regels. */
  regels: InkoopoffertecelWeergave[];
  /** Totaal exclusief btw; bij een niet-vergelijkbare offerte een deeltotaal dat nergens in meetelt. */
  totaal: string;
  vergelijkbaar: boolean;
  /** Waarom de offerte niet meedoet; leeg als zij vergelijkbaar is. */
  nietVergelijkbaar: string[];
  laagstePrijs: boolean;
  kortsteLevertijd: boolean;
  verschilMetLaagste: string | null;
  /** Welke bestaande goedkeuringsregel bij de inkoopfactuur ten minste geldt (ter informatie). */
  goedkeuring: string | null;
}

/** Een inkoopaanvraag met de vergelijking van haar offertes op de peildatum. */
export interface Inkoopaanvraag {
  id: number;
  onderwerp: string;
  reden: string;
  aanvrager: string;
  kostenplaatsId: number | null;
  kostenplaats: string | null;
  projectId: number | null;
  project: string | null;
  aanvraagdatum: string;
  status: InkoopaanvraagStatus;
  statusNaam: string;
  regels: InkoopaanvraagRegel[];
  offertes: Inkoopofferte[];
  aantalVergelijkbaar: number;
  laagsteTotaal: string | null;
  gekozenOfferte: number | null;
  keuzeReden: string | null;
  keuzeMeerprijs: string | null;
  gekozenDoor: string | null;
  gekozenOp: string | null;
  /** Waarschuwing als de gekozen offerte intussen is verlopen; geen blokkade. */
  verlopenWaarschuwing: string | null;
  inkooporder: number | null;
  vervallenReden: string | null;
}

/** Een keuzemogelijkheid in een keuzelijst. */
export interface InkoopaanvraagKeuze {
  id: number;
  naam: string;
}

/** Het overzicht met de keuzelijsten. */
export interface InkoopaanvraagOverzicht {
  peildatum: string;
  /** Nieuwste eerst. */
  aanvragen: Inkoopaanvraag[];
  leveranciers: InkoopaanvraagKeuze[];
  kostenplaatsen: InkoopaanvraagKeuze[];
  projecten: InkoopaanvraagKeuze[];
}

/** Het resultaat van doorzetten. */
export interface InkoopaanvraagDoorgezet {
  aanvraag: Inkoopaanvraag;
  inkooporder: number;
  /** Gelijk aan het totaal van de gekozen offerte. */
  ordertotaal: string;
}

/** Naam en adres op het document. */
export interface InkoopdocumentPartij {
  naam: string;
  adres: string;
  postcode: string;
  plaats: string;
}

/** De gegevens voor het document Offerteaanvraag aan één leverancier. Bevat geen andere leveranciers, prijzen, interne reden of kostenplaats. */
export interface OfferteaanvraagDocument {
  aanvraag: number;
  onderwerp: string;
  datum: string;
  reactieUiterlijk: string | null;
  /** `null`: de bedrijfsgegevens zijn niet ingevuld. */
  afzender: InkoopdocumentPartij | null;
  leverancier: InkoopdocumentPartij;
  regels: InkoopaanvraagRegel[];
}

/** De herkomst van een inkooporder uit een aanvraag, voor het goedkeuringsscherm van de inkoopfactuur. */
export interface InkoopaanvraagHerkomst {
  aanvraag: number;
  onderwerp: string;
  aanvrager: string;
  kostenplaats: string | null;
  gekozenOfferte: number | null;
  meerprijs: string | null;
  reden: string | null;
}
