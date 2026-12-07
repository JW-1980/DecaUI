// Voorschot- en termijnfacturen (TERMIJN-1 t/m TERMIJN-10, `docs/TERMIJNFACTUREN-FO.md`).
// Spiegel van `boekhoud_app::termijnschema` (camelCase). Bedragen zijn decimale tekst met een punt en
// twee decimalen; percentages zijn tekst in Nederlandse notatie zonder procentteken. Alle rekenregels
// staan in `boekhoud_core::termijnschema`: de client rekent niets. Een schema boekt niets en verzendt
// niets; elke termijn wordt een conceptfactuur.

/** De soort van een termijn. De laatste termijn is altijd de slottermijn. */
export type Termijnsoort = "voorschot" | "termijn" | "slot";

/** De stand van een termijn. */
export type TermijnStand = "open" | "concept" | "gefactureerd";

/** De stand van een termijnschema. */
export type TermijnschemaStand = "lopend" | "afgerond" | "ingetrokken";

/** Een regel van een los schema (zonder offerte). */
export interface TermijnschemaRegelInvoer {
  omschrijving: string;
  /** Bedrag exclusief btw als decimale tekst. */
  bedrag: string;
  btwCode: string;
  omzetrekening: string;
  soort: "levering" | "dienst";
}

/** Een termijn zoals het formulier hem aanlevert. */
export interface TermijnInvoer {
  soort: Termijnsoort;
  /** Percentage als tekst, hooguit twee decimalen (komma of punt). */
  percentage: string;
  omschrijving: string;
}

/** Een nieuw termijnschema: van een geaccepteerde offerte, of los met eigen regels. */
export interface TermijnschemaNieuw {
  offerte: number | null;
  /** Alleen bij een los schema. */
  relatie: number | null;
  omschrijving: string;
  /** Alleen bij een los schema; bij een offerte komen de regels uit de offerte. */
  regels: TermijnschemaRegelInvoer[];
  termijnen: TermijnInvoer[];
}

/** Een regel van een schema. */
export interface TermijnschemaRegel {
  nummer: number;
  omschrijving: string;
  bedrag: string;
  btwCode: string;
  omzetrekening: string;
}

/** Een termijn met bedrag en stand. */
export interface Termijn {
  nummer: number;
  soort: Termijnsoort;
  /** De kop zoals die op de factuurregels komt, bijvoorbeeld "Termijn 2 van 3 (40%)". */
  kop: string;
  percentage: string;
  omschrijving: string;
  /** Het bedrag exclusief btw van de termijn. */
  bedrag: string;
  /** Het bedrag per regel, in de volgorde van de regels. */
  bedragen: string[];
  stand: TermijnStand;
  /** De conceptfactuur zolang die nog niet definitief is. */
  concept: number | null;
  /** Het nummer van de definitieve factuur. */
  factuurNummer: number | null;
  /** Of deze termijn nu als conceptfactuur kan worden klaargezet. */
  factureerbaar: boolean;
}

/** Een vastgelegd termijnschema. */
export interface Termijnschema {
  id: number;
  relatie: number;
  afnemer: string | null;
  offerte: number | null;
  offerteNummer: string | null;
  omschrijving: string;
  stand: TermijnschemaStand;
  /** Totaal exclusief btw. */
  totaal: string;
  /** Wat al definitief is gefactureerd, exclusief btw, volgens het schema. */
  gefactureerd: string;
  /** Wat nog te factureren is, exclusief btw; nul bij een ingetrokken schema. */
  nogTeFactureren: string;
  regels: TermijnschemaRegel[];
  termijnen: Termijn[];
  ingetrokkenReden: string | null;
  aangemaakt: string;
}

/** Het voorstel van de kern voor een nog niet vastgelegd schema. */
export interface TermijnschemaVoorstel {
  regels: TermijnschemaRegel[];
  termijnen: Termijn[];
  totaal: string;
}
