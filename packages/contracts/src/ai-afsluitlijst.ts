// De afsluitlijst met AI (A131; `docs/AI-UITVOERING-FO.md` §NIEUW (nummer onbekend), besluit AI-AFSLUITLIJST-1). De
// punten en hun status komen uit de app (desktop); de AI ordent en legt uit zonder cijfers. Niets
// wordt bewaard, geboekt of afgesloten.

/** De punten in de vaste volgorde zonder AI. */
export type AfsluitpuntCode =
  | "perioden"
  | "debiteuren"
  | "crediteuren"
  | "afschrijvingen"
  | "overlopende_posten"
  | "voorraad"
  | "btw_suppletie"
  | "prive";

export const AFSLUITPUNT_CODES: readonly AfsluitpuntCode[] = [
  "perioden",
  "debiteuren",
  "crediteuren",
  "afschrijvingen",
  "overlopende_posten",
  "voorraad",
  "btw_suppletie",
  "prive",
];

/** Door de app vastgesteld; `onbekend` is nooit `in_orde` (niet berekend of geen leesrecht). */
export type AfsluitpuntStatus = "controleren" | "onbekend" | "in_orde";

export interface Afsluitpunt {
  code: AfsluitpuntCode;
  status: AfsluitpuntStatus;
  /** Het aantal dat de app telde; `null` als er niets te tellen valt. */
  aantal: number | null;
  /** De reden van de app, zonder cijfers. */
  reden: string;
}

export interface AfsluitlijstGegevens {
  boekjaar: number;
  /** Peildatum (ISO) voor open posten en voorraad. */
  peildatum: string;
  punten: Afsluitpunt[];
}

export interface AfsluitpuntMetUitleg extends Afsluitpunt {
  /** De uitleg van de AI; `null` bij Hulp nodig. */
  uitleg: string | null;
}

export interface AfsluitlijstUitkomst {
  boekjaar: number;
  peildatum: string;
  status: "klaar" | "hulp_nodig";
  punten: AfsluitpuntMetUitleg[];
  redenen: string[];
}
