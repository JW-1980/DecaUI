// Terugkerende kosten herkennen en als contract toevoegen (A135; besluit AI-RELBANKAB-4,
// `docs/AI-RELATIES-BANK-ABONNEMENT-FO.md` §4). De kern vindt de reeks en levert bedragen, periode en
// datums; de AI geeft alleen een naam, soort en uitleg. Toevoegen is een klik van een mens.

import type { AiActieZekerheid, AiOngedaan } from "./ai-uitvoering";

export type TerugkerendePeriode = "maand" | "kwartaal" | "jaar";
export type TerugkerendeSoort = "abonnement" | "contract" | "onbekend";
/** `klaar`/`hulp_nodig`: niets toegevoegd. `toegevoegd`: contract aangemaakt na een klik. `afgewezen`. */
export type AiTerugkerendStatus = "klaar" | "hulp_nodig" | "toegevoegd" | "afgewezen";

export interface AiTerugkerendVoorstel {
  id: string;
  sleutel: string;
  naam: string;
  soort: TerugkerendeSoort;
  /** Uitleg van de AI, of de redenen van *hulp nodig*. */
  uitleg: string;
  zekerheid: AiActieZekerheid;
  aanbieder: string;
  model: string | null;
  status: AiTerugkerendStatus;
  contract: number | null;
  /** Of en hoe het toevoegen ongedaan is gemaakt (AI-ONGEDAAN-1). */
  ongedaan?: AiOngedaan | null;
}

/** Een reeks terugkerende kosten zoals de kern haar vond. */
export interface TerugkerendeReeks {
  sleutel: string;
  bron: "inkoop" | "bank";
  relatie: number | null;
  naam: string;
  periode: TerugkerendePeriode;
  aantal: number;
  /** Decimale tekst; bij de inkoop exclusief btw. */
  laatsteBedrag: string;
  gemiddeldBedrag: string;
  eersteDatum: string;
  laatsteDatum: string;
  volgendeVerwacht: string;
  posten: string[];
  /** De tekst die naar de AI gaat (zonder bedragen en cijfers). */
  beschrijving: string;
  /** Alleen een reeks met een leverancier kan als contract worden toegevoegd. */
  toeTeVoegen: boolean;
  voorstel: AiTerugkerendVoorstel | null;
}

/** Wat de webkant na het lezen van het A135-antwoord aan de desktop geeft. */
export interface AiTerugkerendInvoer {
  sleutel: string;
  verzendingId: number;
  naam: string;
  soort: string;
  uitleg: string;
  zekerheid: AiActieZekerheid;
  hulpredenen: string[];
}
