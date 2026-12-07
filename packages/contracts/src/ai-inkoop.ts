// AI zet een inkoopfactuur klaar uit een scan (A130; `docs/AI-UITVOERING-FO.md` §10, besluit
// AI-INKOOP-SCAN-1). Het concept bevat bedragen, maar alleen bedragen die letterlijk in de OCR-tekst
// van de scan staan; de desktop controleert dat tegen zijn eigen tekstherkenning en laat de rekenkern
// het totaal narekenen. Boeken doet de gebruiker; afwijzen laat niets achter in het grootboek.

import type { AiActieZekerheid, AiOngedaan } from "./ai-uitvoering";
import type { InkoopfactuurInvoer, InkoopregelInvoer } from "./index";

/** `klaar`/`hulp_nodig`: klaargezet, niets geboekt. `geboekt`: door de gebruiker. `afgewezen`: niets geboekt. */
export type AiInkoopactieStatus = "klaar" | "hulp_nodig" | "geboekt" | "afgewezen";

/** Wat de webkant na het lezen van het A130-antwoord aan de desktop geeft. */
export interface AiInkoopactieInvoer {
  /** De scan in de inbox. */
  scanId: number;
  /** De verzending in de verzendgeschiedenis; de herkomst komt daaruit. */
  verzendingId: number;
  /** Het concept in de vorm van het inkoopformulier. */
  concept: InkoopfactuurInvoer;
  /** De naam van de leverancier zoals de AI die las. */
  leverancier: string;
  zekerheid: AiActieZekerheid;
  /** Toelichting van de AI. */
  reden: string;
  /** Redenen die de lezer al vond; elke reden maakt het concept *hulp nodig*. */
  hulpredenen: string[];
}

export interface AiInkoopactie {
  id: string;
  functie: string;
  scanId: number;
  /** Het bewaarde concept; de desktop vult de optionele velden van het formulier altijd in. */
  concept: AiInkoopConcept;
  leverancier: string;
  /** Totaal inclusief btw (decimale tekst, letterlijk uit de scan). */
  totaal: string;
  zekerheid: AiActieZekerheid;
  reden: string;
  aanbieder: string;
  model: string | null;
  status: AiInkoopactieStatus;
  inkoopfactuurId: number | null;
  afhandelreden: string | null;
  aangemaaktOp: string;
  /** De autopilot zette dit concept klaar (AI-INKOOP-AUTO-1). */
  autopilotConcept: boolean;
  /**
   * De autopilot boekte dit concept zelf definitief (AUTOPILOT-BOEKT-1). Optioneel: een oudere
   * desktop kent het veld niet; ontbreekt het, dan geldt `false`.
   */
  doorAutopilotGeboekt?: boolean;
  /** Of en hoe een geboekt concept ongedaan is gemaakt (AI-ONGEDAAN-1). */
  ongedaan?: AiOngedaan | null;
}

/** Het bewaarde concept: de vorm van `InkoopfactuurInvoer`, met elk veld ingevuld zoals de desktop het teruggeeft. */
export interface AiInkoopConcept {
  relatie: number | null;
  /** `factuur` of `bon` (tekst, zoals de desktop het bewaarde). */
  soort: string;
  nummer: string;
  factuurdatum: string;
  leverdatum: string;
  tariefpeil: string;
  /** Datum van ontvangst (ISO) of leeg (D-01.1); de desktop stuurt het veld altijd. */
  ontvangenOp: string;
  vervaldatum: string;
  crediteurenrekening: string;
  voorbelastingrekening: string;
  verlegdebtwrekening: string;
  totaal: string;
  regels: InkoopregelInvoer[];
}
