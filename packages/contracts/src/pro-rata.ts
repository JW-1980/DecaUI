// Pro-rata-aftrek van voorbelasting (docs/PRO-RATA-FO.md, PRORATA-1 t/m PRORATA-12): het register van
// gemengde kosten en de jaarherziening van art. 12 lid 3 Uitvoeringsbeschikking OB 1968. De app boekt
// niets en dient niets in; de gebruiker voert de verdeelsleutel in en bevestigt de uitkomst.
// Bedragen en percentages zijn exacte decimale tekst met een punt als decimaalteken.

/** De invoer van een gemengde post. */
export interface ProRataPostNieuw {
  /** De factuurdatum (ISO); bepaalt het boekjaar. */
  datum: string;
  omschrijving: string;
  /** Het factuur- of documentnummer; mag leeg zijn. */
  document: string;
  /** Het btw-tarief in procenten, bijvoorbeeld `21` of `9`. */
  tarief: string;
  /** De in rekening gebrachte btw; negatief bij een creditnota. */
  voorbelasting: string;
  /** Het in het tijdvak afgetrokken deel. */
  afgetrokken: string;
}

export type ProRataMethode = "omzetverhouding" | "werkelijk_gebruik";

/** De verdeelsleutel van het hele boekjaar. */
export interface ProRataVerdeelsleutel {
  methode: ProRataMethode;
  /** Omzetverhouding: de vergoedingen (exclusief btw) met recht op aftrek. */
  metAftrek: string | null;
  /** Omzetverhouding: de vergoedingen zonder recht op aftrek. */
  zonderAftrek: string | null;
  /** Werkelijk gebruik: het percentage met recht op aftrek (0–100, hoogstens twee decimalen). */
  werkelijkProcent: string | null;
  /** Verplicht bij werkelijk gebruik. */
  motivering: string;
}

export interface ProRataHerzieningAanvraag {
  /** Een datum in het boekjaar (ISO). */
  peildatum: string;
  sleutel: ProRataVerdeelsleutel;
  /** Alleen met `true` wordt de herziening vastgelegd. */
  bevestiging: boolean;
}

export interface ProRataIntrekkingInvoer {
  id: number;
  reden: string;
}

export interface ProRataPost {
  id: number;
  datum: string;
  omschrijving: string;
  document: string;
  tarief: string;
  voorbelasting: string;
  afgetrokken: string;
  /** Een ingetrokken post telt niet mee. */
  ingetrokken: boolean;
  intrekreden: string | null;
}

/** De herziening van één tarief. */
export interface ProRataTariefpost {
  tarief: string;
  voorbelasting: string;
  /** De definitieve aftrek met de verdeelsleutel van het boekjaar. */
  definitief: string;
  afgetrokken: string;
  /** Positief is extra aftrek, negatief is te veel afgetrokken. */
  verschil: string;
  rubriek: "5b" | "1a" | "1b" | "geen";
  /** De herzieningscode; `null` zonder verschil. */
  herzieningscode: string | null;
  waarschuwing: string | null;
}

export interface ProRataVoorstel {
  boekjaarBegin: string;
  boekjaarEinde: string;
  sleutel: ProRataVerdeelsleutel;
  /** Het aftrekbare deel in procenten met twee decimalen; alleen voor weergave. */
  percentage: string;
  /** De posten die meetellen. */
  posten: ProRataPost[];
  tarieven: ProRataTariefpost[];
  totaalVerschil: string;
  /** Zolang het boekjaar loopt kan de herziening niet worden bevestigd. */
  boekjaarLooptNog: boolean;
}

export interface ProRataHerziening {
  id: number;
  bevestigdOp: string;
  bevestigdDoor: number;
  voorstel: ProRataVoorstel;
  ingetrokken: boolean;
  intrekreden: string | null;
}

export interface ProRataOverzicht {
  boekjaarBegin: string;
  boekjaarEinde: string;
  boekjaarLooptNog: boolean;
  /** Alle posten, ook de ingetrokken. */
  posten: ProRataPost[];
  totaalVoorbelasting: string;
  totaalAfgetrokken: string;
  /** De geldende jaarherziening; zolang zij geldt, ligt het register vast. */
  herziening: ProRataHerziening | null;
  ingetrokkenHerzieningen: ProRataHerziening[];
  magSchrijven: boolean;
  gearchiveerd: boolean;
}
