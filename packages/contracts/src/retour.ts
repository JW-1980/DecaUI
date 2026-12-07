// Retouren en garantie (F20-07, `docs/RETOUREN-FO.md`). De bovengrens (ook over order en factuur
// samen), de status na de beoordeling, de ontvangstgrens, het creditvoorstel en de garantie-uitkomst
// rekent `boekhoud_core::retour`; de client toont alleen. Een retour boekt niets, verzendt niets en
// maakt zelf geen creditnota. Aantallen zijn tekst in Nederlandse notatie (decimale komma).

export type RetourBronsoort = "factuur" | "order";
export type RetourStatus = "aangevraagd" | "goedgekeurd" | "deels_goedgekeurd" | "afgewezen" | "afgehandeld" | "ingetrokken";
export type RetourReden = "defect" | "beschadigd" | "verkeerd_geleverd" | "wijkt_af" | "niet_meer_nodig" | "overig";
export type RetourConditie = "voorraad" | "afgekeurd";

/** De bron van een retour: het interne factuurnummer of het id van de verkooporder. */
export interface RetourBronInvoer {
  soort: RetourBronsoort;
  id: number;
}

/** Eén regel van een retourverzoek. */
export interface RetourregelInvoer {
  bronregel: number;
  aantal: string;
  reden: RetourReden;
  /** Verplicht bij de reden Overig. */
  toelichting: string;
  /** Het gekozen artikel, waar het niet uit de orderregel volgt. */
  artikel: number | null;
  /** De reden waarmee de gebruiker bevestigt dat er geen dubbele retour is (koppeling onbekend). */
  bevestiging: string;
}

export interface RetourInvoer {
  bron: RetourBronInvoer;
  /** ISO-datum van het verzoek. */
  datum: string;
  toelichting: string;
  regels: RetourregelInvoer[];
}

export interface RetourbeoordelingInvoer {
  regel: number;
  goedgekeurd: string;
  /** Verplicht als er minder wordt goedgekeurd dan gevraagd. */
  afwijsreden: string;
}

export interface RetourontvangstInvoer {
  regel: number;
  datum: string;
  conditie: RetourConditie;
  aantal: string;
  toelichting: string;
  /**
   * De stukprijs waartegen het aantal terug in de voorraad komt. Met een stukprijs wordt de
   * voorraadontvangst in dezelfde handeling vastgelegd; zonder alleen de retourontvangst. De app
   * vult deze prijs niet in.
   */
  stukprijs: string | null;
}

/** De garantie-uitkomst; `tekst` is altijd gevuld (nooit alleen kleur). */
export interface RetourGarantie {
  uitkomst: "geen_termijn" | "binnen" | "buiten" | "onbekend";
  totEnMet: string | null;
  tekst: string;
}

export interface RetourBronregel {
  regel: number;
  omschrijving: string;
  eenheid: string;
  /** Gefactureerd (factuur) of geleverd (order). */
  aantal: string;
  eerder: string;
  beschikbaar: string;
  /** `onbekend`: koppelen of bevestigen met een reden. */
  koppeling: "geen" | "gekoppeld" | "onbekend";
  gekoppeldeOrder: number | null;
  gekoppeldeOrderregel: number | null;
  /** Het artikel dat uit de orderregel volgt. */
  artikel: number | null;
  leverdatum: string | null;
}

export interface RetourBron {
  soort: RetourBronsoort;
  id: number;
  nummer: string;
  relatie: number;
  klant: string;
  datum: string;
  regels: RetourBronregel[];
}

export interface Retourregel {
  regel: number;
  bronregel: number;
  omschrijving: string;
  eenheid: string;
  bronaantal: string;
  eerder: string;
  artikel: number | null;
  artikelHerkomst: "order" | "gekozen" | null;
  aantal: string;
  reden: RetourReden;
  redennaam: string;
  toelichting: string;
  goedgekeurd: string | null;
  afwijsreden: string;
  koppeling: "geen" | "gekoppeld" | "bevestigd";
  koppelingReden: string;
  terugInVoorraad: string;
  afgekeurd: string;
  nogTeOntvangen: string;
  garantie: RetourGarantie;
}

export interface Retourontvangst {
  nummer: number;
  regel: number;
  datum: string;
  conditie: RetourConditie;
  aantal: string;
  voorraadmutatie: boolean;
  toelichting: string;
}

/** Een retour. Wordt nooit verwijderd; intrekken is een status. */
export interface Retour {
  id: number;
  bron: RetourBronsoort;
  bronId: number;
  bronnummer: string;
  relatie: number;
  klant: string;
  datum: string;
  status: RetourStatus;
  statusnaam: string;
  beoordeeldOp: string | null;
  toelichting: string;
  /** Het interne nummer van de gekoppelde creditnota. */
  creditnota: number | null;
  /** De garantie in één regel voor de lijst. */
  garantie: string;
  regels: Retourregel[];
  ontvangsten: Retourontvangst[];
  gewijzigd: string;
}

/** De regels en aantallen voor de bestaande gedeeltelijke creditnota. Schrijft niets. */
export interface RetourCreditvoorstel {
  retour: number;
  factuur: number;
  factuurnummer: string;
  regels: { regelnummer: number; omschrijving: string; aantal: string }[];
}

export interface RetourOverzichtregel {
  sleutel: string;
  naam: string;
  regels: number;
  gevraagd: string;
  goedgekeurd: string;
  terugInVoorraad: string;
  afgekeurd: string;
}

export interface RetourOverzicht {
  van: string;
  tot: string;
  perReden: RetourOverzichtregel[];
  perArtikel: RetourOverzichtregel[];
}

/** De garantietermijn van een artikel; `maanden` null is "geen termijn ingesteld". */
export interface Artikelgarantie {
  artikel: number;
  code: string;
  naam: string;
  maanden: number | null;
}
