// Pakbonnen, deelleveringen en backorders (F20-05, `docs/LEVERINGEN-FO.md`). De regels (niet meer
// dan besteld, statusovergangen, backorder, te factureren) rekent `boekhoud_core::levering`; de client
// toont alleen. Aantallen zijn tekst in Nederlandse notatie (decimale komma).

/** De status van een levering. Een concept heeft geen pakbonnummer. */
export type LeveringStatus = "concept" | "verzonden" | "geleverd" | "geannuleerd";

/** Eén regel van een levering zoals de client hem aanlevert. */
export interface LeveringregelInvoer {
  /** Regelnummer op de order, vanaf 1. */
  regel: number;
  aantal: string;
}

/** Een (concept)levering zoals de client haar aanlevert. */
export interface LeveringInvoer {
  verkooporder: number;
  /** ISO-datum. */
  leverdatum: string;
  opmerking: string;
  regels: LeveringregelInvoer[];
}

/** Eén regel van een levering. */
export interface Leveringregel {
  regel: number;
  omschrijving: string;
  eenheid: string;
  besteld: string;
  /** Geleverd in andere leveringen. */
  alGeleverd: string;
  aantal: string;
  /** Wat na deze levering nog te leveren is. */
  restant: string;
  artikel: number | null;
}

/** Een levering; met een pakbonnummer zodra zij verzonden is. Boekt niets (I6). */
export interface Levering {
  id: number;
  verkooporder: number;
  ordernummer: string;
  relatie: number;
  klant: string;
  status: LeveringStatus;
  statusnaam: string;
  leverdatum: string;
  pakbonnummer: string | null;
  opmerking: string;
  annuleerreden: string | null;
  regels: Leveringregel[];
  gewijzigd: string;
}

/** Eén regel van het backorderoverzicht. */
export interface Backorderregel {
  verkooporder: number;
  ordernummer: string;
  klant: string;
  orderdatum: string;
  regel: number;
  omschrijving: string;
  eenheid: string;
  besteld: string;
  geleverd: string;
  inVoorbereiding: string;
  backorder: string;
  nogInTePlannen: string;
  dagenOpen: number;
  /** Het voorraadartikel van de orderregel. */
  artikel: number | null;
}

/** Wat van één order geleverd en nog niet gefactureerd is. */
export interface LeveringTeFactureren {
  verkooporder: number;
  ordernummer: string;
  klant: string;
  regels: number;
  /** Per regel HALF_UP afgerond en daarna opgeteld door de rekenkern. */
  netto: string;
  pakbonnen: string[];
}

/** Een levering van vóór de pakbonnen: telt mee als geleverd, kan niet worden geannuleerd. */
export interface LeveringZonderPakbon {
  verkooporder: number;
  ordernummer: string;
  klant: string;
  leverdatum: string;
  regel: number;
  omschrijving: string;
  aantal: string;
}

/** Een bevestigde order met per regel wat nog in te plannen is. */
export interface LeverbareOrder {
  verkooporder: number;
  ordernummer: string;
  klant: string;
  regels: Backorderregel[];
}

/** Het scherm Leveringen. */
export interface LeveringenOverzicht {
  backorders: Backorderregel[];
  ordersMetBackorder: number;
  leveringen: Levering[];
  zonderPakbon: LeveringZonderPakbon[];
  teFactureren: LeveringTeFactureren[];
}
