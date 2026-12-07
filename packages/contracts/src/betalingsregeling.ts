// Betalingsregelingen voor debiteuren (F20-10; BETREG-1 t/m BETREG-12, `docs/BETALINGSREGELING-FO.md`).
// Spiegel van `boekhoud_app::betalingsregeling` (camelCase). Bedragen zijn decimale tekst met een punt en
// twee decimalen; datums zijn ISO (jjjj-mm-dd). Alle rekenregels staan in `boekhoud_core::betalingsregeling`:
// de client rekent niets. Een regeling boekt niets en verzendt niets.

/** De tijd tussen twee termijnen. */
export type RegelingInterval = "week" | "twee_weken" | "vier_weken" | "maand" | "kwartaal";

/** Hoe het schema is gekozen. */
export type RegelingKeuze = "aantal" | "bedrag";

/** De status van een regeling. */
export type RegelingStatus = "lopend" | "voldaan" | "vervallen" | "ingetrokken";

/** De status van een termijn. */
export type TermijnStatus = "open" | "deels" | "betaald" | "te_laat" | "verminderd";

/** De afspraak van een nieuwe regeling. De afspraakdatum is de dag van vastleggen. */
export interface BetalingsregelingNieuw {
  relatie: number;
  /** Factuurnummers; het openstaande bedrag leest de app zelf. */
  facturen: number[];
  keuze: RegelingKeuze;
  /** Bij de keuze `aantal` (1 tot en met 120). */
  aantalTermijnen: number | null;
  /** Bij de keuze `bedrag`: decimale tekst. */
  termijnbedrag: string | null;
  eersteVervaldatum: string;
  interval: RegelingInterval;
  /** 0 tot en met 90. Er is geen standaard: leeg wordt geweigerd. */
  respijtDagen: number | null;
  toelichting: string;
}

/** Eén factuur in het voorstel of de regeling. */
export interface RegelingFactuur {
  nummer: number;
  documentnummer: string;
  /** Het openstaande bedrag op de afspraakdatum. */
  openstaand: string;
}

/** Eén termijn van het voorgestelde schema. */
export interface VoorstelTermijn {
  nummer: number;
  vervaldatum: string;
  bedrag: string;
}

/** Het schema dat de kern voorstelt, zonder iets te bewaren. */
export interface RegelingVoorstel {
  afspraakdatum: string;
  facturen: RegelingFactuur[];
  totaal: string;
  termijnen: VoorstelTermijn[];
  einddatum: string;
  /** De laatste termijn draagt het afrondingsverschil of is de rest. */
  laatsteTermijnWijktAf: boolean;
}

/** Het eenmalig vastgelegde einde van een regeling. */
export interface RegelingEinde {
  status: "voldaan" | "vervallen" | "ingetrokken";
  datum: string;
  reden: string;
}

/** De stand van één termijn. */
export interface RegelingTermijn {
  nummer: number;
  vervaldatum: string;
  /** Vervaldatum plus respijtdagen. */
  uitersteDatum: string;
  bedrag: string;
  verminderd: string;
  betaald: string;
  openstaand: string;
  status: TermijnStatus;
  voldaanOp: string | null;
}

/** De eerstvolgende termijn waarop nog iets te betalen is. */
export interface VolgendeTermijn {
  nummer: number;
  vervaldatum: string;
  openstaand: string;
}

/** Eén regeling met haar schema en stand. */
export interface Betalingsregeling {
  id: number;
  relatie: number;
  debiteur: string;
  afspraakdatum: string;
  eersteVervaldatum: string;
  interval: RegelingInterval;
  keuze: RegelingKeuze;
  aantalTermijnen: number;
  /** Bij de keuze `bedrag`. */
  termijnbedrag: string | null;
  respijtDagen: number;
  totaal: string;
  toelichting: string;
  status: RegelingStatus;
  statusSinds: string;
  /** De status is uit de betalingen afgeleid: er is nog geen einde vastgelegd. */
  statusAfgeleid: boolean;
  einde: RegelingEinde | null;
  /** Afgeleid voldaan of vervallen, nog zonder vastgelegd einde. */
  kanAfsluiten: boolean;
  ontvangen: string;
  verminderd: string;
  openstaand: string;
  achterstand: string;
  /** Ontvangen bedrag dat aan geen termijn meer kon worden toegerekend. */
  overschot: string;
  verminderingOver: string;
  volgendeTermijn: VolgendeTermijn | null;
  nagekomen: boolean;
  herinneringenOpgeschort: boolean;
  termijnen: RegelingTermijn[];
  facturen: RegelingFactuur[];
  /** Kanttekeningen die altijd getoond worden. */
  waarschuwingen: string[];
}

/** De regelingen op een peildatum. */
export interface BetalingsregelingenOverzicht {
  peildatum: string;
  regelingen: Betalingsregeling[];
  lopend: number;
  /** De ingestelde respijtdagen waarmee het formulier wordt voorgevuld; leeg als niets is ingesteld. */
  respijtDagenInstelling: number | null;
}

/** Waarom een factuur in een lopende regeling staat (veld `regeling` van het herinneringsvoorstel). */
export interface RegelingVerwijzing {
  regeling: number;
  status: "lopend";
  eerstvolgendeVervaldatum: string | null;
  termijnTeLaat: boolean;
}
