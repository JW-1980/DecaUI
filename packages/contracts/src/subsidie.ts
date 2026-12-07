// Subsidie- en projectverantwoording (F20-20; SUBSIDIE-1 t/m SUBSIDIE-12, `docs/SUBSIDIE-FO.md`).
// Spiegel van `boekhoud_app::subsidie` (camelCase). Bedragen, percentages en uren zijn decimale tekst met een
// punt; datums zijn ISO (jjjj-mm-dd). Alle rekenregels staan in `boekhoud_core::subsidie`: de client rekent niets.
// Een subsidiedossier boekt niets en verstuurt niets; de berekende subsidie is een rekenhulp en geen vaststelling.
// Percentage, maximum en uurtarieven zijn invoer van de gebruiker; er is geen standaardwaarde.

export type SubsidiedossierStatus = "open" | "afgesloten";
export type SubsidieSaldosoort = "nog_te_ontvangen" | "terug_te_betalen" | "in_evenwicht";
export type SubsidievoorschotSoort = "ontvangen" | "terugbetaald";

/** De beschikking (invoer). */
export interface SubsidiedossierInvoer {
  naam: string;
  verstrekker: string;
  kenmerk: string;
  van: string;
  tot: string;
  toegekend: string;
  /** 0.01 t/m 100.00. */
  percentage: string;
  maximum: string;
  project: number | null;
  kostenplaats: number | null;
}

export interface SubsidiebegrotingInvoer {
  kostensoort: number;
  bedrag: string;
}

/** Een kostentoerekening (invoer). Het bedrag rekent de kern uit. */
export interface SubsidiekostenInvoer {
  dossier: number;
  kostensoort: number;
  boeking: number;
  regel: number;
  /** 0.01 t/m 100.00. */
  aandeel: string;
  omschrijving: string | null;
}

/** Een urentoerekening (invoer). Tarief en bedrag bepaalt de kern. */
export interface SubsidieurenInvoer {
  dossier: number;
  kostensoort: number;
  medewerker: number;
  project: number;
  uurNr: number;
  uren: string;
}

export interface SubsidieuurtariefInvoer {
  medewerker: number;
  van: string;
  /** `null`: zonder einde. */
  tot: string | null;
  tarief: string;
}

export interface SubsidievoorschotInvoer {
  dossier: number;
  datum: string;
  soort: SubsidievoorschotSoort;
  bedrag: string;
  omschrijving: string | null;
  boeking: number | null;
}

export interface SubsidieKeuze {
  id: number;
  naam: string;
}

export interface Subsidiekostensoort {
  id: number;
  naam: string;
  actief: boolean;
}

export interface Subsidieuurtarief {
  id: number;
  medewerker: number;
  medewerkerNaam: string;
  van: string;
  tot: string | null;
  tarief: string;
}

export interface SubsidiedossierSamenvatting {
  id: number;
  naam: string;
  verstrekker: string;
  kenmerk: string;
  van: string;
  tot: string;
  status: SubsidiedossierStatus;
  berekendeSubsidie: string;
  /** Als positief bedrag; de soort zegt welke kant op. */
  saldo: string;
  saldosoort: SubsidieSaldosoort;
}

export interface SubsidiesOverzicht {
  /** Nieuwste eerst. */
  dossiers: SubsidiedossierSamenvatting[];
  kostensoorten: Subsidiekostensoort[];
  projecten: SubsidieKeuze[];
  kostenplaatsen: SubsidieKeuze[];
  medewerkers: SubsidieKeuze[];
  /** Leeg als de gebruiker ze niet mag zien. */
  uurtarieven: Subsidieuurtarief[];
  tarievenZichtbaar: boolean;
}

export interface Subsidieregel {
  kostensoort: number;
  naam: string;
  /** `null`: niet begroot. */
  begroot: string | null;
  gerealiseerdPeriode: string;
  gerealiseerdTotaal: string;
  verschil: string;
  bovenBegroting: boolean;
  nietBegroot: boolean;
}

export interface Subsidiekosten {
  id: number;
  kostensoort: number;
  kostensoortNaam: string;
  boeking: number;
  regel: number;
  datum: string;
  rekening: string;
  omschrijving: string;
  aandeel: string;
  bedrag: string;
  /** De boeking is later gestorneerd; verwijder de toerekening. */
  gestorneerd: boolean;
  /** Waar de rest van de regel is toegerekend. */
  elders: string[];
}

export interface Subsidieuren {
  id: number;
  kostensoort: number;
  kostensoortNaam: string;
  medewerker: number;
  medewerkerNaam: string;
  project: number;
  uurNr: number;
  datum: string;
  uren: string;
  /** `null`: niet zichtbaar voor deze gebruiker. */
  tarief: string | null;
  bedrag: string | null;
}

export interface Subsidievoorschot {
  id: number;
  datum: string;
  soort: SubsidievoorschotSoort;
  bedrag: string;
  omschrijving: string;
  boeking: number | null;
}

/** Eén dossier met de verantwoording over de gekozen periode. */
export interface Subsidiedossier {
  id: number;
  naam: string;
  verstrekker: string;
  kenmerk: string;
  van: string;
  tot: string;
  toegekend: string;
  percentage: string;
  maximum: string;
  project: number | null;
  projectNaam: string | null;
  kostenplaats: number | null;
  kostenplaatsNaam: string | null;
  status: SubsidiedossierStatus;
  periodeVan: string;
  periodeTot: string;
  regels: Subsidieregel[];
  begrootTotaal: string;
  subsidiabelPeriode: string;
  subsidiabelTotaal: string;
  subsidieVoorMaximum: string;
  berekendeSubsidie: string;
  maximumBereikt: boolean;
  ontvangenVoorschot: string;
  saldo: string;
  saldosoort: SubsidieSaldosoort;
  /** Signalen in gewone taal; geen blokkades. */
  signalen: string[];
  kosten: Subsidiekosten[];
  uren: Subsidieuren[];
  voorschotten: Subsidievoorschot[];
  tarievenZichtbaar: boolean;
}

export interface SubsidieKostenkandidaat {
  boeking: number;
  regel: number;
  datum: string;
  rekening: string;
  rekeningnaam: string;
  omschrijving: string;
  /** Exclusief btw: de btw staat op een eigen boekingsregel. */
  bedrag: string;
  toegerekendAandeel: string;
  vrijAandeel: string;
  vrijBedrag: string;
  inDitDossier: boolean;
}

export interface SubsidieUrenkandidaat {
  project: number;
  projectnaam: string;
  uurNr: number;
  datum: string;
  uren: string;
  taak: string;
  vrij: string;
  inDitDossier: boolean;
}
