// AI zet een memoriaalboeking klaar uit een post die de rekenkern al heeft uitgerekend (A136;
// `docs/AI-UITVOERING-FO.md` §11, besluiten AI-MEMO-1 t/m AI-MEMO-6). Het bedrag komt altijd uit de
// rekenkern (I5); de AI kiest de termijn, de rekening en de omschrijving. Boeken doet de gebruiker
// (I6); de autopilot maakt alleen een memoriaalconcept (AI-UITVOER-12).

import type { AiActieZekerheid } from "./ai-uitvoering";

/**
 * `klaar`/`hulp_nodig`: klaargezet, niets geboekt. `concept`: memoriaalconcept van de autopilot, niets
 * geboekt. `geboekt`: door de gebruiker. `afgewezen`: niets geboekt. `teruggedraaid`: met een tegenboeking.
 */
export type AiMemoriaalactieStatus = "klaar" | "hulp_nodig" | "concept" | "geboekt" | "afgewezen" | "teruggedraaid";

/** Eén termijn die de kern berekende; de invoer van de prompt. */
export interface AiMemoriaalKandidaat {
  post: number;
  termijn: number;
  omschrijving: string;
  /** ISO-datum. */
  boekdatum: string;
  /** Het bedrag volgens de rekenkern (decimale tekst); gaat niet naar het model. */
  bedrag: string;
  rekeningResultaat: string;
  rekeningResultaatNaam: string;
  rekeningBalans: string;
}

/** Wat de webkant na het lezen van het A136-antwoord aan de desktop geeft. */
export interface AiMemoriaalactieInvoer {
  verzendingId: number;
  post: number;
  termijn: number;
  rekening: string;
  omschrijving: string;
  /** Een bedrag dat het model toch noemde; de desktop vergelijkt het met de kern (anders *hulp nodig*). */
  bedrag?: string | null;
  zekerheid: AiActieZekerheid;
  reden: string;
  /** Redenen die de lezer al vond; elke reden maakt het voorstel *hulp nodig*. */
  hulpredenen: string[];
}

export interface AiMemoriaalactie {
  id: string;
  functie: string;
  post: number;
  termijn: number;
  /** Het bedrag uit de rekenkern (decimale tekst). */
  bedrag: string;
  rekening: string;
  omschrijving: string;
  /** `hoog`, `midden` of `laag` (Rust: tekst). */
  zekerheid: string;
  reden: string;
  aanbieder: string;
  model: string | null;
  status: AiMemoriaalactieStatus;
  autopilotConcept: boolean;
  /**
   * De autopilot boekte deze memoriaalboeking zelf definitief (AUTOPILOT-BOEKT-1). Optioneel: een
   * oudere desktop kent het veld niet; ontbreekt het, dan geldt `false`.
   */
  doorAutopilotGeboekt?: boolean;
  conceptId: number | null;
  boekingId: number | null;
  tegenboekingId: number | null;
  afhandelreden: string | null;
  aangemaaktOp: string;
}
