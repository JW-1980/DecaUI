// A132: een betaalverzoek of herinnering uit een scan als voorstel (docs/A132-BETAALVERZOEK-FO.md).
// De app betaalt en boekt niets; de gebruiker handelt het zelf af. De bedragen zijn exacte decimale
// strings met een punt; `bedragInTekst` bewaart de letterlijke OCR-vorm voor de controle.

export type AiBetaalverzoekStatus = "klaar" | "hulp_nodig" | "afgehandeld" | "afgewezen";
export type AiBetaalverzoekZekerheid = "hoog" | "midden" | "laag";
export type AiBetaalverzoekDocumenttype = "betaalverzoek" | "herinnering";

export interface AiBetaalverzoekInvoer {
  scanId: number;
  verzendingId: number;
  documenttype: AiBetaalverzoekDocumenttype;
  tegenpartij: string;
  iban: string;
  /** Genormaliseerde decimale tekst met een punt (`121.00`). */
  bedrag: string;
  /** Zoals het in de OCR staat (`121,00`). */
  bedragInTekst: string;
  vervaldatum: string | null;
  referentie: string;
  kandidaatInkoopfactuurId: number | null;
  zekerheid: AiBetaalverzoekZekerheid;
  toelichting: string;
  hulpredenen: string[];
}

export interface AiBetaalverzoek {
  id: string;
  administratieId: number;
  scanId: number;
  documenttype: AiBetaalverzoekDocumenttype;
  tegenpartij: string;
  iban: string;
  bedrag: string;
  bedragInTekst: string;
  vervaldatum: string | null;
  referentie: string;
  kandidaatInkoopfactuurId: number | null;
  kandidaatLeverancier: string | null;
  kandidaatNummer: string | null;
  zekerheid: AiBetaalverzoekZekerheid;
  reden: string;
  status: AiBetaalverzoekStatus;
  afhandelreden: string | null;
  aangemaaktOp: string;
  afgehandeldOp: string | null;
  heropendOp: string | null;
  heropenReden: string | null;
}
