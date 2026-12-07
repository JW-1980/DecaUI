// De afsluitlijst van een tijdvak (maand of kwartaal: het btw-aangiftetijdvak) en de
// aangiftetermijnen, zonder AI (besluit AFSLUIT-TIJDVAK-1, voorgesteld). Spiegelt
// `boekhoud_app::periode_afsluitlijst`. Alles komt uit de app; onbekend is nooit in orde (G3).

/** Een punt van de lijst, in de vaste volgorde. */
export type TijdvakpuntCode = "perioden" | "bank" | "scans" | "inkoopgoedkeuring" | "btw_aangifte" | "icp" | "loonaangifte";

/** De status die de app vaststelde. */
export type TijdvakpuntStatus = "controleren" | "onbekend" | "niet_van_toepassing" | "in_orde";

export interface Tijdvakpunt {
  code: TijdvakpuntCode;
  status: TijdvakpuntStatus;
  /** Het aantal dat de app telde; `null` als er niets te tellen valt of het onbekend is. */
  aantal: number | null;
  /** De reden in het Nederlands. */
  reden: string;
  /** De uiterste datum die bij dit punt hoort (ISO). */
  uitersteDatum: string | null;
  /** De hash-route van het scherm. */
  route: string;
}

export type TermijnSoort = "btw_aangifte" | "inkomstenbelasting";
export type AfsluitTermijnStatus = "open" | "te_laat" | "lopend" | "onbekend";

export interface Aangiftetermijn {
  soort: TermijnSoort;
  /** Het tijdvak of belastingjaar (`3e kwartaal 2026`, `2026`). */
  tijdvak: string;
  /** ISO; `null` als de app de datum niet kent. */
  uitersteDatum: string | null;
  /** Dagen tot de uiterste datum, negatief als zij verstreken is. */
  dagen: number | null;
  status: AfsluitTermijnStatus;
  reden: string;
  route: string;
}

export interface TijdvakAfsluitlijst {
  /** Het tijdvak: `maand`, `kwartaal` of `jaar` (in Rust tekst). */
  soort: string;
  jaar: number;
  nummer: number | null;
  label: string;
  begin: string;
  eind: string;
  /** Zonder ingesteld btw-tijdvak is het tijdvak de vorige maand. */
  btwTijdvakIngesteld: boolean;
  peildatum: string;
  punten: Tijdvakpunt[];
  termijnen: Aangiftetermijn[];
}
