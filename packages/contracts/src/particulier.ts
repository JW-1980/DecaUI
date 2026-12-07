/** Rekenhulpen voor de particulier (besluiten PART-4, PART-5, PART-13). Bedragen als decimale tekst. */

export interface OpvangKindInvoer {
  /** `dagopvang`, `bso` of `gastouder`. */
  soort: "dagopvang" | "bso" | "gastouder";
  urenPerMaand: string;
  uurtarief: string;
}

export interface ToeslagenInvoer {
  /** Het berekeningsjaar (2025 of 2026); ontbrekend is 2026 (TOESLAG-JAAR-1). */
  jaar?: number;
  toetsingsinkomen: string;
  /** Ontvangen partneralimentatie (ook een afkoopsom) die nog niet in het toetsingsinkomen zit. */
  ontvangenPartneralimentatie?: string;
  /** Betaalde partneralimentatie (ook een afkoopsom) die nog niet is afgetrokken. */
  betaaldePartneralimentatie?: string;
  toetsingsinkomenPartner?: string;
  metPartner?: boolean;
  partnerNietVerzekerd?: boolean;
  vermogen?: string;
  kinderenTot12?: number;
  kinderen1215?: number;
  kinderen1617?: number;
  /** Kale huur per maand; leeg = geen huurwoning. */
  kaleHuur?: string;
  personen?: number;
  /**
   * Iedereen in het huishouden is jonger dan de jongerengrens van het gekozen `jaar`: 23 jaar in
   * 2025, 21 jaar in 2026. De naam `allenOnder21` blijft voor compatibiliteit; hij betekent dus
   * niet altijd "onder de 21".
   */
  allenOnder21?: boolean;
  /** Servicekosten per maand per soort (hoogstens vier); telt alleen in 2025. */
  servicekosten?: string[];
  inkomensMedebewoners?: string[];
  kinderinkomens?: string[];
  opvang?: OpvangKindInvoer[];
}

export interface ToeslagRegel {
  naam: string;
  perJaar: string;
  perMaand: string;
  uitleg: string;
  geenRecht: string | null;
}

export interface ToeslagenUitkomst {
  jaar: number;
  toeslagen: ToeslagRegel[];
  letOp: string;
}

export interface PartnerGegevens {
  naam: string;
  arbeidsinkomen: string;
  overigBox1?: string;
  box2Inkomen?: string;
  heeftKind?: boolean;
  aowLeeftijd?: boolean;
  /** Negatief is aftrek (eigen woning, giften). */
  verdeelbaarSaldoBox1?: string;
  banktegoeden?: string;
  overigeBezittingen?: string;
  schulden?: string;
}

export interface VerdelingTekst {
  procentBox1: string;
  procentBox3: string;
  belastingEigen: string;
  belastingPartner: string;
  totaal: string;
}

export interface PartnerAdvies {
  beste: VerdelingTekst;
  gelijk: VerdelingTekst;
  besparing: string;
  uitleg: string;
}

export type ErfRelatie =
  | "partner"
  | "kind"
  | "kind_beperking"
  | "kleinkind"
  | "achterkleinkind"
  | "ouder"
  | "beide_ouders"
  | "overig";

export type SchenkRelatie =
  | "kind"
  | "kind_eenmalig_vrij"
  | "kind_eenmalig_studie"
  | "kleinkind"
  | "overig";

export interface ErfSchenkInvoer {
  soort: "erfenis" | "schenking";
  relatie: ErfRelatie | SchenkRelatie;
  waarde: string;
  /** Alleen bij `beide_ouders`. */
  waardeTweede?: string;
}

export interface ErfSchenkTekst {
  vrijstelling: string;
  belast: string;
  belasting: string;
  perOuder: [string, string] | null;
  stappen: string[];
}

// ------------------------------------------------------------------ huishoudboekje (P3)

/** Vaste waarden van het huishoudboekje en de partnerkoppeling (serde-enums in Rust, besluit S1-3). */
export type HuishoudCategoriesoort = "inkomen" | "uitgave";
export type HuishoudRichting = "bij" | "af";
export type HuishoudToewijzingsstatus = "hulp_nodig" | "voorstel" | "akkoord";
export type HuishoudRegelbron = "gebruiker" | "geleerd";
export type HuishoudRegelveld = "tegenpartij" | "omschrijving";
export type HuishoudVergelijking = "exact" | "bevat";
export type Partnerrol = "starter" | "volger";
export type Partnerstatus = "wacht_op_antwoord" | "wacht_op_onthulling" | "wacht_op_bevestiging" | "actief";

/** Een huishoudcategorie. */
export interface HuishoudCategorie {
  id: number;
  naam: string;
  /** Rust levert tekst: `inkomen`, `uitgave`. */
  soort: HuishoudCategoriesoort;
  /** Gekoppelde grootboekrekening, of `null`. */
  rekening: string | null;
  actief: boolean;
  /** Gebruikt door een mutatie, budget of regel: dan niet te verwijderen, wel op inactief te zetten. */
  inGebruik: boolean;
}

/** Invoer voor een huishoudcategorie. */
export interface HuishoudCategorieInvoer {
  naam: string;
  /** Rust levert tekst: `inkomen`, `uitgave`. */
  soort: HuishoudCategoriesoort;
  rekening?: string | null;
  /** Standaard `true`. */
  actief?: boolean;
}

/** Een categoriseringsregel. */
export interface HuishoudRegel {
  id: number;
  /** Rust levert tekst: `tegenpartij`, `omschrijving`. */
  veld: HuishoudRegelveld;
  /** Rust levert tekst: `exact`, `bevat`. */
  vergelijking: HuishoudVergelijking;
  /** Genormaliseerd: kleine letters, enkele spaties. */
  patroon: string;
  categorie: number;
  categorieNaam: string;
  /** Rust levert tekst: `gebruiker`, `geleerd`. */
  bron: HuishoudRegelbron;
}

/** Invoer voor een eigen regel. */
export interface HuishoudRegelInvoer {
  /** Rust levert tekst: `tegenpartij`, `omschrijving`. */
  veld: HuishoudRegelveld;
  /** Rust levert tekst: `exact`, `bevat`. */
  vergelijking: HuishoudVergelijking;
  patroon: string;
  categorie: number;
}

/** Een bankmutatie met haar categorie. Een voorstel telt pas mee na akkoord (I6). */
export interface HuishoudMutatie {
  mutatieId: number;
  bankrekeningId: number;
  boekdatum: string;
  /** Rust levert tekst: `bij`, `af`. */
  richting: HuishoudRichting;
  bedrag: string;
  tegenpartij: string | null;
  omschrijving: string | null;
  categorie: number | null;
  /** Rust levert tekst: `hulp_nodig`, `voorstel`, `akkoord`. */
  status: HuishoudToewijzingsstatus;
  /** Uitleg in gewone taal bij een voorstel. */
  uitleg: string | null;
  akkoordDoor: number | null;
  akkoordOp: string | null;
}

/** De mutaties van één maand. */
export interface HuishoudMaand {
  /** `JJJJ-MM`. */
  maand: string;
  mutaties: HuishoudMutatie[];
  /** Mutaties zonder categorie met akkoord. */
  open: number;
}

/** De uitkomst van het voorstellen van categorieën. */
export interface HuishoudVoorstelUitkomst {
  voorgesteld: number;
  zonderVoorstel: number;
}

/** De budgetvoortgang van één categorie in een maand. */
export interface HuishoudBudgetregel {
  categorie: number;
  naam: string;
  /** Rust levert tekst: `inkomen`, `uitgave`. */
  soort: HuishoudCategoriesoort;
  budget: string | null;
  besteed: string;
  resterend: string | null;
  overschrijding: string | null;
  overschreden: boolean;
}

/** Het budgetoverzicht van een maand (alleen mutaties met akkoord). */
export interface HuishoudBudgetoverzicht {
  maand: string;
  regels: HuishoudBudgetregel[];
  inkomen: string;
  uitgaven: string;
  besparing: string;
  open: number;
}

/** Een spaardoel met voortgang; zonder bekend saldo zijn de voortgangsvelden `null`, nooit nul. */
export interface Spaardoel {
  id: number;
  naam: string;
  doelbedrag: string;
  streefdatum: string | null;
  bankrekeningId: number | null;
  gespaard: string | null;
  saldoDatum: string | null;
  resterend: string | null;
  percentage: string | null;
  bereikt: boolean | null;
}

/** Invoer voor een spaardoel. */
export interface SpaardoelInvoer {
  naam: string;
  doelbedrag: string;
  streefdatum?: string | null;
  bankrekeningId?: number | null;
}

// ------------------------------------------------- vaste lasten en jaaroverzicht (§4.212)

/** Hoe vaak een vaste last terugkomt (serde-enum in Rust). */
export type HuishoudFrequentie = "wekelijks" | "maandelijks" | "kwartaal" | "halfjaar" | "jaarlijks";
/** De stand van een vaste last; een voorstel telt pas na akkoord (I6). */
export type HuishoudVasteLastStatus = "voorstel" | "akkoord" | "afgewezen";

/** Een vaste last van het huishouden; alle bedragen komen van de rekenkern. */
export interface HuishoudVasteLast {
  id: number;
  naam: string;
  soort: HuishoudCategoriesoort;
  categorie: number;
  categorieNaam: string;
  /** Per voorval. */
  bedrag: string;
  frequentie: HuishoudFrequentie;
  /** Het eerstvolgende voorval op of na vandaag (ISO), berekend uit het anker. */
  volgendeDatum: string;
  /** Het opgeslagen anker van de herhaling (ISO); stuur dit terug bij wijzigen, niet `volgendeDatum`. */
  anker: string;
  perJaar: string;
  /** Gemiddeld per maand (HALF_UP). */
  perMaand: string;
  actief: boolean;
  status: HuishoudVasteLastStatus;
  /** Uitleg in gewone taal bij een voorstel. */
  uitleg: string | null;
  akkoordDoor: number | null;
  akkoordOp: string | null;
}

/** De totalen van de vaste lasten met akkoord die lopen. */
export interface HuishoudVasteLastenTotaal {
  inkomenPerMaand: string;
  uitgavenPerMaand: string;
  inkomenPerJaar: string;
  uitgavenPerJaar: string;
  aantal: number;
}

/** De vaste lasten (zonder afgewezen voorstellen) met totalen. */
export interface HuishoudVasteLasten {
  lasten: HuishoudVasteLast[];
  totaal: HuishoudVasteLastenTotaal;
}

/** Invoer voor een vaste last die de gebruiker zelf vastlegt of wijzigt. */
export interface HuishoudVasteLastInvoer {
  naam: string;
  soort: HuishoudCategoriesoort;
  categorie: number;
  /** Per voorval, groter dan nul, met een punt als decimaalteken. */
  bedrag: string;
  frequentie: HuishoudFrequentie;
  /** ISO-datum. */
  volgendeDatum: string;
  tegenpartij?: string | null;
  /** Standaard `true`. */
  actief?: boolean;
}

/** De uitkomst van het herkennen van vaste lasten. */
export interface HuishoudVasteLastVoorstelUitkomst {
  voorgesteld: number;
}

/** Eén categorie in het jaaroverzicht; `perMaand` heeft twaalf bedragen, januari eerst. */
export interface HuishoudJaarregel {
  categorie: number;
  naam: string;
  soort: HuishoudCategoriesoort;
  perMaand: string[];
  totaal: string;
  aantal: number;
  /** Mutaties per maand (twaalf getallen): 0 is geen mutaties, ook als het bedrag 0,00 is. */
  aantalPerMaand: number[];
}

/** Het jaaroverzicht per categorie en per maand (alleen mutaties met akkoord). */
export interface HuishoudJaaroverzicht {
  jaar: number;
  regels: HuishoudJaarregel[];
  /** Mutaties per maand over alle categorieën (twaalf getallen). */
  aantalPerMaand: number[];
  inkomenPerMaand: string[];
  uitgavenPerMaand: string[];
  overPerMaand: string[];
  inkomen: string;
  uitgaven: string;
  over: string;
  /** Mutaties van het jaar zonder akkoord; zij tellen niet mee. */
  open: number;
}

// ------------------------------------------- uitwisselen met een fiscale partner (PART-10, PART-11)

/** De stand van de koppeling met een fiscale partner op een eigen computer. */
export interface PartnerKoppeling {
  koppelingId: string;
  /** `starter`: u begon; `volger`: u voerde de code van uw partner in. */
  /** Rust levert tekst: `starter`, `volger`. */
  rol: Partnerrol;
  /** Rust levert tekst: `wacht_op_antwoord`, `wacht_op_onthulling`, `wacht_op_bevestiging`, `actief`. */
  status: Partnerstatus;
  eigenNaam: string;
  partnerNaam: string | null;
  /** Korte vingerafdruk van de sleutel van de partner. */
  partnerVingerafdruk: string | null;
  /** De zes cijfers die beide partners vergelijken. */
  verificatiecode: string | null;
  verzondenVolgnummer: number;
  ontvangenVolgnummer: number;
  ontvangenJaren: number[];
  aangemaaktUtc: string;
  bevestigdUtc: string | null;
}

/** Een bericht voor de partner (als code; ook als bestand op te slaan). */
export interface PartnerBericht {
  koppeling: PartnerKoppeling;
  /** `BHC1:`-code; `null` als er niets te versturen is. */
  code: string | null;
  bestandsnaam: string;
}

/** Of de koppeldienst (korte code van 8 tekens) is ingesteld, en zo niet waarom. */
export interface KoppeldienstStand {
  ingesteld: boolean;
  reden: string | null;
}

/** Een lopende koppeling met een korte code via de koppeldienst (`server/koppel`). */
export interface PartnerKortStand {
  /** De korte code van 8 tekens. */
  code: string;
  /** `host`: u maakte de code; `deelnemer`: u voerde haar in. */
  kant: "host" | "deelnemer";
  /** Stand bij de koppeldienst. */
  status: "wacht" | "gejoind" | "goedgekeurd" | "geweigerd";
  /** De naam die de wederpartij opgaf (niet geverifieerd; de zes cijfers zijn de controle). */
  partnerNaam: string | null;
  /** Unix-tijd in seconden waarop de code verloopt. */
  verlooptOp: number;
  /** De koppeling op deze computer. */
  koppeling: PartnerKoppeling | null;
}

/** De invoer om eigen gegevens te delen of het voorstel te berekenen. */
export interface PartnerDeelInvoer {
  jaar: number;
  gegevens: PartnerGegevens;
}

/** Eén van de twaalf velden van het partnerpakket, in gewone taal. */
export interface PartnerVeld {
  label: string;
  waarde: string;
}

/** Precies wat er wordt gedeeld; `vingerafdruk` gaat terug bij het delen (I7). */
export interface PartnerDeelVoorbeeld {
  jaar: number;
  velden: PartnerVeld[];
  vingerafdruk: string;
}

/** De uitkomst van het inlezen van een partnerpakket. */
export interface PartnerOntvangst {
  jaar: number;
  naam: string;
  volgnummer: number;
  velden: PartnerVeld[];
}
