// Contract van de werkbonplanning (docs/WERKBON-ROUTEPLANNING-FO.md §6 en §7; besluiten
// WERKBON-ROUTE-1 t/m 18). Het draadformaat van de cloud-API is camelCase; datums zijn ISO-datums en
// tijdstippen RFC 3339 in UTC. De financiële werkbon blijft lokaal: hier staan alleen planningsvelden en
// het werkbonnummer als verwijzing.

/** De statussen van een bezoek; dezelfde volgorde als de server (FO §6.4). */
export type WerkbonplanningStatus = "gepland" | "onderweg" | "aangekomen" | "bezig" | "klaar" | "geannuleerd";

/** De bron van een statuswijziging of locatiemelding (WERKBON-ROUTE-4). */
export type WerkbonplanningBron = "desktop" | "browser" | "mobiel" | "handmatig";

/** Eén bezoek in de planning. Bevat de klantgegevens die de server ontsleutelt voor deze gebruiker. */
export interface WerkbonplanningBezoek {
  /** Stabiele bezoek-UUID. */
  id: string;
  klantNaam: string;
  klantEmail: string | null;
  adres: string;
  postcode: string;
  plaats: string;
  /** ISO 3166-1 alpha-2; Nederland is `NL`. */
  land: string;
  /** ISO-datum (`2026-11-29`). */
  datum: string;
  tijdVan: string;
  tijdTot: string;
  duurMinuten: number;
  volgorde: number;
  status: WerkbonplanningStatus;
  trackingAan: boolean;
  werkbonNummer: number | null;
  relatieId: number | null;
  annuleerReden: string | null;
  gepubliceerdOp: string | null;
  /** Optimistische vergrendeling; stuur deze mee bij wijzigen en status. */
  versie: number;
}

export interface WerkbonplanningLijst {
  items: WerkbonplanningBezoek[];
}

/** De invoer voor een nieuw bezoek of een wijziging (zonder `versie` bij aanmaken). */
export interface WerkbonplanningInvoer {
  klantNaam: string;
  klantEmail: string | null;
  adres: string;
  postcode: string;
  plaats: string;
  land: string;
  datum: string;
  tijdVan: string;
  tijdTot: string;
  duurMinuten: number;
  volgorde: number;
  werkbonNummer: number | null;
  relatieId: number | null;
  trackingAan: boolean;
}

/** De administratiebrede planningsinstellingen (WERKBON-ROUTE-9/17). Tijden zijn minuten na middernacht. */
export interface WerkbonplanningInstellingen {
  werkdagVan: number;
  werkdagTot: number;
  pauzeVan: number | null;
  pauzeMinuten: number;
  snelheidKmU: number;
  omwegfactor: number;
  horizonDagen: number;
  kaartAan: boolean;
  liveLocatieAan: boolean;
  gewijzigdOp: string | null;
}

/** De afgeronde locatie, ETA en teller die de app naar de cloud stuurt (WERKBON-ROUTE-12). */
export interface WerkbonplanningTrackingInvoer {
  /** Geohash-6 van de afgeronde locatie; `null` wist de locatie. */
  geohash: string | null;
  etaVan: string | null;
  etaTot: string | null;
  resterend: number;
  bron: WerkbonplanningBron;
}

/** Het resultaat van publiceren. De link zelf gaat alleen per e-mail; de app krijgt hem niet terug. */
export interface WerkbonplanningPublicatie {
  status: "verzonden" | "mislukt";
  link: null;
}

/** Een bezoek met het publicatieresultaat. */
export interface WerkbonplanningGepubliceerd extends WerkbonplanningBezoek {
  publicatie: WerkbonplanningPublicatie;
}

/** `POST /v1/volg/link` — het bedrijf achter een geldige volglink. */
export interface VolgLink {
  bedrijf: string;
  codeNodig: boolean;
}

/** `POST /v1/volg/sessies` — de korte sessie voor de volgpagina. */
export interface VolgSessie {
  token: string;
  verlooptOp: string;
}

/** De locatie-indicatie: een geohash-cel en de bewuste onnauwkeurigheid in meters. */
export interface VolgLocatie {
  geohash: string;
  nauwkeurigheidM: number;
}

/** `GET /v1/volg/status` — wat de klant mag zien (WERKBON-ROUTE-7 en 12). */
export interface VolgStatus {
  bedrijf: string;
  /** ISO-datum. */
  datum: string;
  tijdVan: string;
  tijdTot: string;
  status: WerkbonplanningStatus;
  etaVan: string | null;
  etaTot: string | null;
  /** Het aantal klanten vóór deze klant; alleen op de bezoekdag, nooit namen of adressen van anderen. */
  resterend: number | null;
  locatie: VolgLocatie | null;
  /** `live` als er recent een locatie binnenkwam, `laatst_gezien` daarna en `handmatig` zonder live. */
  bron: "live" | "laatst_gezien" | "handmatig";
  laatstGezienOp: string;
  verlooptOp: string;
}
