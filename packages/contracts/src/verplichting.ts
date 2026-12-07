// Verplichtingenadministratie (F20-18; VERPL-1 t/m VERPL-12, `docs/VERPLICHTINGEN-FO.md`).
// Spiegel van `boekhoud_app::verplichting` (camelCase). Bedragen zijn decimale tekst met een punt en
// twee decimalen; alle rekenregels staan in `boekhoud_core::verplichting`. Een verplichting is geen
// boeking: zij verandert het grootboek nooit.
import type { BudgetKop } from "./index";

/** De bron van een verplichting. */
export type VerplichtingBron = "handmatig" | "inkooporder" | "contract";

/** Hoever een verplichting is afgelopen. */
export type VerplichtingStatus = "open" | "deels_afgelopen" | "afgelopen";

/** Het signaal bij een post van het overzicht. */
export type VerplichtingSignaal = "binnen_budget" | "let_op" | "overschreden" | "niet_begroot";

/** Eén regel van het overzicht: een kostenplaats (of *Niet toegekend*) en een budgetpost. */
export interface VerplichtingPost {
  kostenplaats: number | null;
  kostenplaatsCode: string | null;
  kostenplaatsNaam: string | null;
  rekening: string;
  rekeningNaam: string;
  /** Leeg is *Niet begroot*. */
  budget: string | null;
  realisatie: string;
  openstaand: string;
  /** Budget min realisatie min openstaand; leeg zonder budget. */
  vrijeRuimte: string | null;
  /** Alleen weergave, één decimaal. */
  benutPercentage: string | null;
  signaal: VerplichtingSignaal;
  signaalNaam: string;
}

/** De vier kerncijfers en de totaalregel. */
export interface VerplichtingTotalen {
  budget: string;
  realisatie: string;
  openstaand: string;
  vrijeRuimte: string;
}

/** Een vastgelegde afloop (onwijzigbaar). */
export interface VerplichtingAfloop {
  volgnr: number;
  soort: "realisatie" | "vrijval";
  datum: string;
  bedrag: string;
  inkoopfactuur: number | null;
  boeking: number | null;
  reden: string | null;
}

/** Een verplichting met haar stand in het gekozen boekjaar. */
export interface Verplichting {
  id: number;
  bron: VerplichtingBron;
  bronNaam: string;
  omschrijving: string;
  rekening: string;
  rekeningNaam: string;
  kostenplaats: number | null;
  kostenplaatsCode: string | null;
  jaar: number | null;
  maand: number | null;
  aangegaanDatum: string | null;
  relatie: number | null;
  relatieNaam: string | null;
  inkooporder: number | null;
  orderregels: number[];
  contract: number | null;
  aangegaan: string;
  gerealiseerd: string;
  vrijgevallen: string;
  /** Gerealiseerd plus vrijgevallen, exact van de kern. */
  afgelopen: string;
  openstaand: string;
  status: VerplichtingStatus;
  statusNaam: string;
  /** Waar een afgeleid bedrag vandaan komt; leeg bij een handmatige verplichting. */
  uitleg: string | null;
  aflopen: VerplichtingAfloop[];
  kanAfloop: boolean;
  kanWijzigen: boolean;
}

/** Een orderregel die nog niet aan een verplichting is toegewezen. */
export interface NietToegewezenRegel {
  regelNr: number;
  artikel: string;
  aantal: string;
  openstaand: string;
}

/** Een open inkooporder met regels zonder toewijzing. */
export interface NietToegewezenOrder {
  id: number;
  referentie: string;
  leverancier: string;
  regels: NietToegewezenRegel[];
}

/** Een contract met een leverancier zonder toewijzing. */
export interface NietToegewezenContract {
  id: number;
  titel: string;
  leverancier: string;
  bedrag: string;
  periode: "maand" | "kwartaal" | "jaar";
}

/** Wat nog niet aan een budgetpost is toegewezen. */
export interface NietToegewezen {
  orders: NietToegewezenOrder[];
  contracten: NietToegewezenContract[];
}

export interface VerplichtingRekeningKeuze {
  nummer: string;
  naam: string;
}

export interface VerplichtingKostenplaatsKeuze {
  id: number;
  code: string;
  naam: string;
}

export interface VerplichtingRelatieKeuze {
  id: number;
  naam: string;
}

/** Een inkoopfactuur of boeking waarmee een verplichting kan aflopen. */
export interface VerplichtingBewijsKeuze {
  soort: "inkoopfactuur" | "boeking";
  id: number;
  label: string;
  rekeningen: string[];
}

export interface VerdelingDeel {
  kostenplaats: number;
  bedrag: string;
}

/** De verdeling van het jaarbudget van één budgetpost over kostenplaatsen. */
export interface Verdeling {
  rekening: string;
  rekeningNaam: string;
  budget: string;
  delen: VerdelingDeel[];
  nietToegekend: string;
}

/** Het overzicht van de verplichtingenadministratie. */
export interface VerplichtingenOverzicht {
  magSchrijven: boolean;
  magInstellen: boolean;
  gearchiveerd: boolean;
  jaar: number;
  peildatum: string;
  budgetten: BudgetKop[];
  gekozenBudget: number | null;
  /** Er is voor dit boekjaar geen budget: de pagina verwijst naar *Budget*. */
  geenBudget: boolean;
  /** Leeg zonder instelling (er is geen standaard). */
  signaalpercentage: string | null;
  totalen: VerplichtingTotalen;
  posten: VerplichtingPost[];
  verplichtingen: Verplichting[];
  nietToegewezen: NietToegewezen;
  rekeningen: VerplichtingRekeningKeuze[];
  kostenplaatsen: VerplichtingKostenplaatsKeuze[];
  leveranciers: VerplichtingRelatieKeuze[];
  bewijsstukken: VerplichtingBewijsKeuze[];
  verdelingen: Verdeling[];
  meldingen: string[];
}

/** Een nieuwe handmatige verplichting. */
export interface VerplichtingNieuw {
  omschrijving: string;
  rekening: string;
  kostenplaats: number | null;
  jaar: number;
  maand: number | null;
  bedrag: string;
  datum: string;
  relatie: number | null;
}

/** De wijziging van een verplichting; na een afloop liggen bedrag, budgetpost, kostenplaats en boekjaar vast. */
export interface VerplichtingWijziging {
  id: number;
  omschrijving: string;
  rekening: string;
  kostenplaats: number | null;
  jaar: number | null;
  maand: number | null;
  bedrag: string | null;
}

/** De toewijzing van orderregels aan een budgetpost; er is geen bedrag (VERPL-3). */
export interface VerplichtingOrderToewijzing {
  inkooporder: number;
  regels: number[];
  omschrijving: string;
  rekening: string;
  kostenplaats: number | null;
  jaar: number;
  maand: number | null;
}

/** De toewijzing van een contract aan een budgetpost; er is geen bedrag (VERPL-5). */
export interface VerplichtingContractToewijzing {
  contract: number;
  omschrijving: string;
  rekening: string;
  kostenplaats: number | null;
}

/** Een afloop: een realisatie met een inkoopfactuur of boeking, of de vrijval van het hele restant. */
export interface VerplichtingAfloopInvoer {
  soort: "realisatie" | "vrijval";
  datum: string;
  bedrag: string | null;
  inkoopfactuur: number | null;
  boeking: number | null;
  reden: string | null;
}

/** De verdeling van het jaarbudget van één budgetpost; een lege lijst heft haar op. */
export interface VerdelingInvoer {
  budget: number;
  rekening: string;
  delen: VerdelingDeel[];
}
