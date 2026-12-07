// De kwaliteitsmonitor (docs/KWALITEITSMONITOR-FO.md, KM-1 t/m KM-12): zeven indicatoren met een score
// en hun aandachtspunten. Een aandachtspunt is een signaal, geen oordeel; de monitor boekt, wijzigt en
// verzendt niets. Een score is een heel getal van 0 tot en met 100; `null` betekent dat er niets te
// beoordelen was of dat de indicator niet is berekend, nooit nul.

/** De invoer van de kwaliteitsmonitor: een periode van hoogstens een jaar. */
export interface KwaliteitInvoer {
  van: string;
  tot: string;
}

export type KwaliteitIndicatorCode = "bijlagen" | "bank" | "relaties" | "btw_tijdvak" | "controles" | "debiteuren_oud" | "crediteuren_oud";

export type KwaliteitStand = "op_orde" | "aandacht" | "geen_gegevens" | "niet_berekend";

/** Eén aandachtspunt van een indicator. */
export interface Kwaliteitspunt {
  omschrijving: string;
  /** Wat eraan ontbreekt of afwijkt. */
  detail: string;
  /** ISO-datum; `null` als het onderdeel geen datum heeft. */
  datum: string | null;
  /** Exacte decimale tekst; `null` als het onderdeel geen bedrag heeft. */
  bedrag: string | null;
}

/** Eén indicator van de monitor. */
export interface Kwaliteitsindicator {
  code: KwaliteitIndicatorCode;
  titel: string;
  uitleg: string;
  berekend: boolean;
  /** Waarom de indicator niet is berekend; leeg als hij is berekend. */
  reden: string;
  beoordeeld: number;
  aandachtspunten: number;
  score: number | null;
  stand: KwaliteitStand;
  /** Hoogstens honderd aandachtspunten; de rest staat in `aantalNietGetoond`. */
  punten: Kwaliteitspunt[];
  aantalNietGetoond: number;
  /** De route (`#/…`) van het scherm waar de gebruiker de aandachtspunten oplost. */
  verwijzing: string;
}

/** De kwaliteitsmonitor. */
export interface Kwaliteitsmonitor {
  van: string;
  tot: string;
  /** De datum waarop de ouderdom van de openstaande posten is bepaald. */
  peildatum: string;
  /** Het ongewogen gemiddelde van de indicatoren met een score; `null` als er geen is. */
  totaalscore: number | null;
  aantalAandacht: number;
  aantalNietBerekend: number;
  indicatoren: Kwaliteitsindicator[];
}

/** De uitkomst van het melden van de aandachtspunten in het meldingscentrum. */
export interface KwaliteitMeldingen {
  gemeld: number;
  opgelost: number;
  monitor: Kwaliteitsmonitor;
}
