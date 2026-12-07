import catalogusJson from "../../../data/sjablonen/catalogus.json" with { type: "json" };
import type { AiGegevensklasse, AiNiveau, AiVerzendvoorbeeld } from "./ai-centrum";
import { contrastVerhouding, WCAG_AA_TEKST, WIT_ACHTERGROND } from "./kleur";
import type { SjabloonBlok } from "./sjabloon-blokken";
import type { DrukwerkIndeling, DrukwerkSoort } from "./sjabloon-drukwerk";
import type { BriefIndeling } from "./sjabloon-brief";
import { valideerBriefIndeling } from "./sjabloon-brief";
import type { LoonstrookIndeling } from "./sjabloon-loonstrook";

export const SJABLOON_REGIOS = ["NL", "BE", "DE", "EU"] as const;
export type SjabloonRegio = (typeof SJABLOON_REGIOS)[number];

export const SJABLOON_DOCUMENT_TYPEN = [
  "factuur",
  "creditnota",
  "offerte",
  "herinnering",
  "proforma",
  "termijnfactuur",
  "brief",
] as const;
export type SjabloonDocumentType = (typeof SJABLOON_DOCUMENT_TYPEN)[number];

export const SJABLOON_SECTOREN = [
  "bouw",
  "consulting",
  "zorg",
  "detailhandel",
  "transport",
  "vastgoed",
  "ict",
  "horeca",
  "landbouw",
  "energie",
  "creatief",
  "juridisch",
  "financieel",
  "onderwijs",
  "automotive",
  "industrie",
  "non_profit",
  "e_commerce",
  "freelance",
  "installatie",
  "schoonmaak",
  "beveiliging",
  "recycling",
  "cultuur",
  "persoonlijke_verzorging",
  "notaris",
  "catering",
  "uitzend",
] as const;
export type SjabloonSector = (typeof SJABLOON_SECTOREN)[number];

export type SjabloonValidatieStatus = "geverifieerd" | "te-valideren";
export type SjabloonVerificatieStatus = SjabloonValidatieStatus;

export interface SjabloonJsonSchemaProperty {
  type: "string" | "number" | "boolean" | "array" | "object";
  title?: string;
  description?: string;
  default?: unknown;
  enum?: unknown[];
  minimum?: number;
  maximum?: number;
  pattern?: string;
  items?: SjabloonJsonSchemaProperty;
}

export interface SjabloonJsonSchema {
  type: "object";
  title: string;
  description?: string;
  properties: Record<string, SjabloonJsonSchemaProperty>;
  required: string[];
}

export interface SjabloonLayoutConfig {
  primaireKleur: string;
  accentKleur: string;
  lettertype: "sans" | "serif" | "mono";
  hoofdingStijl: "standaard" | "modern" | "klassiek" | "compact";
  margeMm: number;
  lettergroottePt: number;
  toonGAccount: boolean;
  toonViesVerificatie: boolean;
  toonKvk: boolean;
  toonIban: boolean;
  toonQrBetaalcode: boolean;
  statutairePositie: "onder_totalen" | "voet" | "zijpaneel";
  pagineringModus: "A4_strict" | "A4_multi_page";
  /**
   * De indeling in zones (SJ-11, SJ-12). Optioneel: een versie zonder blokken toont de
   * standaardindeling. Zijn er blokken, dan bepalen zij de plaats van de wettelijke gegevens en de
   * vermeldingen; `statutairePositie` geldt dan niet meer (review 07-11-2026, MEDIUM 9).
   */
  blokken?: SjabloonBlok[];
  /** Het logo als SHA-256 van de opgeslagen PNG, of `null` (SJ-13). */
  logoSha256?: string | null;
  /**
   * De vrije indeling van drukwerk (SJ-12, SJ-17): per soort de elementen met positie en maat in
   * tienden van mm. Ontbreekt een soort, dan geldt de standaardindeling.
   */
  drukwerk?: Partial<Record<DrukwerkSoort, DrukwerkIndeling>>;
  /**
   * De indeling van de loonstrook: zichtbaarheid en volgorde van de onderdelen. Ontbreekt zij, dan
   * geldt de standaardindeling (`standaardLoonstrook`).
   */
  loonstrook?: LoonstrookIndeling;
  /**
   * De indeling van een zakelijke brief conform DIN 5008: zichtbaarheid en volgorde van de
   * briefonderdelen. Ontbreekt zij, dan geldt `standaardBriefIndeling()`.
   */
  brief?: BriefIndeling;
}

export interface PeppolUblMapping {
  btwCategorieCode: "S" | "Z" | "E" | "AE" | "K" | "G" | "O";
  btwSchemeId: string;
  vrijstellingRedenCode?: string;
  vrijstellingRedenTekst?: string;
  betaalwijzeCode: string;
}

/** Inhoud van een zakelijke brief in de sjablonencatalogus. */
export interface CatalogusBriefInhoud {
  categorie: string;
  onderwerp: string;
  aanhef: string;
  inhoud: string;
  sluiting: string;
  ondertekening: string;
}

export interface DocumentSjabloon {
  id: string;
  naam: string;
  sector: SjabloonSector;
  regio: SjabloonRegio;
  documentType: SjabloonDocumentType;
  versie: string;
  omschrijving: string;
  /** Bron- en regelverwijzing van het statische sjabloon conform regel D8. */
  herkomst?: string;
  /** Verificatiestatus van de statutaire teksten en fiscale mapping (`geverifieerd` of `te-valideren`). */
  status?: SjabloonValidatieStatus;
  /** Alias van `status` voor achterwaartse compatibiliteit binnen TS-aanroepers. */
  verificatieStatus?: SjabloonVerificatieStatus;
  schema: SjabloonJsonSchema;
  layout: SjabloonLayoutConfig;
  statutaireMededelingen: string[];
  /** Optioneel voor zakelijke brieven (`documentType === "brief"`), verplicht voor factuurdocumenten. */
  peppolMapping?: PeppolUblMapping;
  /** Optionele brieftekst met `{variabele}`-invulvelden bij `documentType === "brief"`. */
  briefInhoud?: CatalogusBriefInhoud;
}

export interface SjabloonCatalogusManifest {
  catalogusVersie: string;
  laatstBijgewerkt: string;
  aantalSjablonen: number;
  sjablonen: DocumentSjabloon[];
}

export interface SjabloonFilter {
  sector?: SjabloonSector | "alle";
  regio?: SjabloonRegio | "alle";
  documentType?: SjabloonDocumentType | "alle";
  zoektekst?: string;
}

export interface SjabloonValidatieResultaat {
  geldig: boolean;
  fouten: string[];
  waarschuwingen: string[];
}

/**
 * De stand van de eigen Stitch-sleutel (besluit STITCH-BYOK-1). Nooit de sleutel zelf.
 */
export interface StitchSleutelstatus {
  /** Of er een sleutel in Referentiebeheer staat. */
  ingesteld: boolean;
  /** De laatste vier tekens bij een sleutel van twaalf tekens of meer. */
  laatsteVier: string | null;
  /** De vermelding bestaat maar is niet leesbaar: opnieuw instellen of verwijderen. */
  onleesbaar: boolean;
}

/** De stand van het Stitch-experiment en van de sleutel. */
export interface StitchStatus {
  /** Of de gebruiker het experiment heeft aangezet. Standaard uit. */
  ingeschakeld: boolean;
  /** De stand van de sleutel. */
  sleutel: StitchSleutelstatus;
}

/**
 * De enige velden die naar Google Stitch mogen. Geen bedragen, klanten, btw-nummers of andere
 * boekhoudinhoud (besluit STITCH-BYOK-1).
 */
export interface StitchOntwerpInvoer {
  /** Naam van het bedrijf; mag leeg zijn. */
  bedrijfsnaam: string;
  /** De branche uit de vaste lijst, of een eigen branche. */
  branche: string;
  /** Primaire kleur als `#rrggbb`. */
  primaireKleur: string;
  /** Accentkleur als `#rrggbb`. */
  accentKleur: string;
  /** `standaard`, `modern`, `klassiek` of `compact`. */
  stijl: "standaard" | "modern" | "klassiek" | "compact";
  /** Vrije tekst van de gebruiker (maximaal 300 tekens). */
  vrijeTekst: string;
  /** Optionele voettekst. */
  voettekst: string;
}

/** Een sjabloonvoorstel uit Stitch-HTML: alleen vorm, nooit een bedrag of fiscaal veld. */
export interface SjabloonOntwerp {
  primaireKleur: string;
  accentKleur: string;
  lettertype: "sans" | "serif" | "mono";
  hoofdingStijl: SjabloonLayoutConfig["hoofdingStijl"];
  margeMm: number;
  lettergroottePt: number;
  toonKvk: boolean;
  toonIban: boolean;
  toonViesVerificatie: boolean;
  toonGAccount: boolean;
  toonQrBetaalcode: boolean;
  statutairePositie: SjabloonLayoutConfig["statutairePositie"];
  pagineringModus: SjabloonLayoutConfig["pagineringModus"];
  kopregel: string | null;
  voettekst: string | null;
  /** Wat niet betrouwbaar uit de HTML kwam, in gewone taal. */
  beperkingen: string[];
}

/** Eén ontwerp van Stitch, met het screenshot als `data:`-URL. */
export interface StitchOntwerp {
  projectId: string;
  schermId: string;
  afbeeldingDataUrl: string | null;
  /** Alleen invoer voor de parser; nooit om te renderen. */
  html: string | null;
  /** `null` als Stitch alleen een afbeelding teruggaf: dan is er geen exact sjabloon. */
  voorstel: SjabloonOntwerp | null;
  beperkingen: string[];
}

/** De soort uitkomst van de AI-knop voor een factuursjabloon (functie A57, besluit AI-SJABLOON-1). */
export type AiOntwerpSoort = "ontwerp" | "hulp_nodig" | "toestemming_nodig" | "bevestiging_nodig";

/**
 * Een voorstel van een AI-aanbieder voor een factuursjabloon. `ontwerp` is alleen gevuld bij
 * `soort === "ontwerp"`; bij elke andere uitkomst maakt de app geen voorstel en verzint zij niets.
 */
export interface AiOntwerpUitkomst {
  soort: AiOntwerpSoort;
  uitleg: string;
  ontwerp: SjabloonOntwerp | null;
  niveau: AiNiveau | null;
  aanbieder: string | null;
  /** De naam van de aanbieder uit de catalogus, als die bekend is. */
  aanbiederNaam: string | null;
  /** Het land of de regio van de aanbieder, als dat bekend is. */
  land: string | null;
  /** De gegevensklasse van deze taak. */
  klasse: AiGegevensklasse;
  model: string | null;
  promptversie: string;
  verzendingId: number | null;
  duurMs: number;
  /**
   * Alleen bij een bestemmingswaarschuwing (`bevestiging_nodig`): wat er precies zou worden
   * verstuurd. De client stuurt `voorbeeld.bevestigId` terug als bevestiging.
   */
  voorbeeld: AiVerzendvoorbeeld | null;
}

/** Een bewaarde huisstijl- of sjabloonversie (migratie 195). */
export interface HuisstijlVersie {
  id: number;
  versienummer: number;
  naam: string;
  /** `handmatig` of `stitch`; als tekst, zodat een nieuwe herkomst geen contractbreuk is. */
  herkomst: string;
  stitchProjectId: string | null;
  stitchScreenId: string | null;
  /** De layout als JSON (camelCase, gelijk aan `SjabloonLayoutConfig`). */
  layoutJson: string;
  kopregel: string | null;
  voettekst: string | null;
  voorbeeldAfbeelding: string | null;
  aangemaaktOp: string;
}

/** Laadt het ingebouwde JSON-schema catalogusmanifest met alle 100+ document templates. */
export function laadSjablonenCatalogus(): SjabloonCatalogusManifest {
  return catalogusJson as unknown as SjabloonCatalogusManifest;
}

const GELDIGE_SECTOREN: ReadonlySet<SjabloonSector> = new Set<SjabloonSector>([
  "bouw",
  "consulting",
  "zorg",
  "detailhandel",
  "transport",
  "vastgoed",
  "ict",
  "horeca",
  "landbouw",
  "energie",
  "creatief",
  "juridisch",
  "financieel",
  "onderwijs",
  "automotive",
  "industrie",
  "non_profit",
  "e_commerce",
  "freelance",
  "installatie",
  "schoonmaak",
  "beveiliging",
  "recycling",
  "cultuur",
  "persoonlijke_verzorging",
  "notaris",
  "catering",
  "uitzend",
]);

/** Geeft de effectieve D8-validatiestatus van een sjabloon (`status` of `verificatieStatus`). */
export function sjabloonStatus(
  s: Pick<DocumentSjabloon, "status" | "verificatieStatus">,
): SjabloonValidatieStatus | undefined {
  return s.status ?? s.verificatieStatus;
}

/** Valideert een enkele sjabloondefinitie tegen de kwaliteitseisen. */
export function valideerSjabloon(s: DocumentSjabloon): SjabloonValidatieResultaat {
  const fouten: string[] = [];
  const waarschuwingen: string[] = [];

  if (!s.id || typeof s.id !== "string" || !s.id.trim()) {
    fouten.push("Sjabloon ID ontbreekt of is leeg.");
  }
  if (!s.naam || typeof s.naam !== "string" || !s.naam.trim()) {
    fouten.push("Sjabloon naam ontbreekt of is leeg.");
  }
  if (!s.sector || typeof s.sector !== "string" || !GELDIGE_SECTOREN.has(s.sector)) {
    fouten.push(`Sjabloon sector '${s.sector}' ontbreekt of is ongeldig.`);
  }
  if (!s.regio || !(SJABLOON_REGIOS as readonly string[]).includes(s.regio)) {
    fouten.push(`Ongeldige regio '${s.regio}' op sjabloon '${s.id}'.`);
  }
  if (
    !s.documentType ||
    !(SJABLOON_DOCUMENT_TYPEN as readonly string[]).includes(
      s.documentType,
    )
  ) {
    fouten.push(`Ongeldig documentType '${s.documentType}' op sjabloon '${s.id}'.`);
  }
  if (!s.herkomst || typeof s.herkomst !== "string" || !s.herkomst.trim()) {
    fouten.push(`Herkomstvermelding (D8) ontbreekt op sjabloon '${s.id}'.`);
  }
  const effectieveStatus = sjabloonStatus(s);
  if (!effectieveStatus || !["geverifieerd", "te-valideren"].includes(effectieveStatus)) {
    fouten.push(`Ongeldige of ontbrekende validatiestatus '${effectieveStatus}' op sjabloon '${s.id}'.`);
  }

  // Layout legibility rules (Guardrail 4: 8pt - 14pt)
  if (s.layout) {
    if (s.layout.lettergroottePt < 8 || s.layout.lettergroottePt > 14) {
      fouten.push(`Lettergrootte ${s.layout.lettergroottePt}pt valt buiten de leesbaarheidsnorm (8pt - 14pt).`);
    }
    if (!s.layout.primaireKleur || !/^#[0-9A-Fa-f]{6}$/.test(s.layout.primaireKleur)) {
      fouten.push(`Primaire kleur '${s.layout.primaireKleur}' is geen geldige hex-kleur.`);
    } else if (contrastVerhouding(s.layout.primaireKleur, WIT_ACHTERGROND) < WCAG_AA_TEKST) {
      fouten.push(
        `Primaire kleur '${s.layout.primaireKleur}' op sjabloon '${s.id}' haalt het minimale tekstcontrast van 4,5:1 op wit niet.`,
      );
    }
    if (s.layout.brief !== undefined) {
      const briefFouten = valideerBriefIndeling(s.layout.brief);
      if (briefFouten.length > 0) {
        fouten.push(...briefFouten);
      }
    }
  } else {
    fouten.push("Layoutconfiguratie ontbreekt.");
  }

  // Peppol UBL Mapping check (Requirement 5; optioneel bij documentType === "brief")
  if (s.peppolMapping) {
    const geldigeCategorieen = ["S", "Z", "E", "AE", "K", "G", "O"];
    if (!geldigeCategorieen.includes(s.peppolMapping.btwCategorieCode)) {
      fouten.push(`Ongeldige Peppol btwCategorieCode '${s.peppolMapping.btwCategorieCode}'.`);
    }
    if (s.peppolMapping.btwCategorieCode === "O") {
      // Peppol BIS 3.0 BR-O-02 / BR-O-10 / BR-O-11 (docs/STICHTING-VERENIGING-FO.md §12):
      // Buiten-de-btw-sfeer mag nooit gecombineerd worden met btw-nummers/VIES en vereist VATEX-EU-O of een reden.
      if (Boolean(s.peppolMapping.btwSchemeId?.trim()) || Boolean(s.layout?.toonViesVerificatie)) {
        fouten.push("Peppol btwCategorieCode 'O' mag nooit gecombineerd worden met btw-nummers (BR-O-02 / BR-O-11).");
      }
      const heeftReden =
        s.peppolMapping.vrijstellingRedenCode === "VATEX-EU-O" ||
        Boolean(s.peppolMapping.vrijstellingRedenTekst && s.peppolMapping.vrijstellingRedenTekst.trim());
      if (!heeftReden) {
        fouten.push(
          "Peppol btwCategorieCode 'O' vereist vrijstellingRedenCode 'VATEX-EU-O' of een vrijstellingRedenTekst (BR-O-10)."
        );
      }
      if (
        s.peppolMapping.vrijstellingRedenCode &&
        s.peppolMapping.vrijstellingRedenCode !== "VATEX-EU-O"
      ) {
        fouten.push(
          `Peppol btwCategorieCode 'O' mag alleen vrijstellingRedenCode 'VATEX-EU-O' dragen, niet '${s.peppolMapping.vrijstellingRedenCode}'.`
        );
      }
    }
  } else if (s.documentType !== "brief") {
    fouten.push("Peppol UBL-mapping ontbreekt.");
  }

  // Schema properties validation
  if (!s.schema || s.schema.type !== "object" || !s.schema.properties) {
    fouten.push("JSON Schema ontbreekt of is ongeldig.");
  }

  // Statutory disclosures check
  if (!Array.isArray(s.statutaireMededelingen) || s.statutaireMededelingen.length === 0) {
    waarschuwingen.push("Geen statutaire mededelingen gedefinieerd voor dit sjabloon.");
  }

  return {
    geldig: fouten.length === 0,
    fouten,
    waarschuwingen,
  };
}

/** Valideert een documentinvoer/instantie tegen het JSON Schema van een gekozen sjabloon. */
export function valideerDocumentMetSjabloon(
  s: DocumentSjabloon,
  data: Record<string, unknown>
): SjabloonValidatieResultaat {
  const fouten: string[] = [];
  const waarschuwingen: string[] = [];

  const requiredProps = s.schema?.required || [];
  for (const req of requiredProps) {
    const val = data[req];
    if (val === undefined || val === null || val === "") {
      fouten.push(`Verplicht veld '${req}' (${s.schema?.properties[req]?.title ?? req}) ontbreekt.`);
    }
  }

  for (const [propKey, propDef] of Object.entries(s.schema?.properties || {})) {
    const val = data[propKey];
    if (val === undefined || val === null || val === "") continue;

    if (propDef.type === "string" && typeof val !== "string") {
      fouten.push(`Veld '${propKey}' moet van type tekst zijn.`);
    } else if (propDef.type === "number" && typeof val !== "number") {
      fouten.push(`Veld '${propKey}' moet van type getal zijn.`);
    } else if (propDef.type === "boolean" && typeof val !== "boolean") {
      fouten.push(`Veld '${propKey}' moet een ja/nee-waarde zijn.`);
    }

    if (typeof val === "string" && propDef.pattern) {
      const reg = new RegExp(propDef.pattern);
      if (!reg.test(val)) {
        fouten.push(`Veld '${propKey}' voldoet niet aan het vereiste formaat (${propDef.pattern}).`);
      }
    }

    if (typeof val === "number") {
      if (propDef.minimum !== undefined && val < propDef.minimum) {
        fouten.push(`Veld '${propKey}' mag niet lager zijn dan ${propDef.minimum}.`);
      }
      if (propDef.maximum !== undefined && val > propDef.maximum) {
        fouten.push(`Veld '${propKey}' mag niet hoger zijn dan ${propDef.maximum}.`);
      }
    }
  }

  return {
    geldig: fouten.length === 0,
    fouten,
    waarschuwingen,
  };
}

/** Filtert de sjablonencatalogus op sector, regio, documenttype en zoektekst. */
export function filterSjablonen(
  catalogus: SjabloonCatalogusManifest,
  filter: SjabloonFilter
): DocumentSjabloon[] {
  let resultaten = catalogus.sjablonen;

  if (filter.sector && filter.sector !== "alle") {
    resultaten = resultaten.filter((s) => s.sector === filter.sector);
  }

  if (filter.regio && filter.regio !== "alle") {
    resultaten = resultaten.filter((s) => s.regio === filter.regio);
  }

  if (filter.documentType && filter.documentType !== "alle") {
    resultaten = resultaten.filter((s) => s.documentType === filter.documentType);
  }

  if (filter.zoektekst && filter.zoektekst.trim()) {
    const zoek = filter.zoektekst.toLowerCase().trim();
    resultaten = resultaten.filter(
      (s) =>
        s.naam.toLowerCase().includes(zoek) ||
        s.id.toLowerCase().includes(zoek) ||
        s.omschrijving.toLowerCase().includes(zoek) ||
        s.sector.toLowerCase().includes(zoek) ||
        s.regio.toLowerCase().includes(zoek) ||
        s.statutaireMededelingen.some((m) => m.toLowerCase().includes(zoek))
    );
  }

  return resultaten;
}

export interface SjabloonFilterTellingen {
  perSector: Record<SjabloonSector | "alle", number>;
  perRegio: Record<SjabloonRegio | "alle", number>;
  perDocumentType: Record<SjabloonDocumentType | "alle", number>;
}

/**
 * Berekent het aantal passende sjablonen per filteroptie (sector, regio, documenttype),
 * waarbij de overige actieve filters en de zoektekst constant worden gehouden.
 */
export function telSjabloonFilterOpties(
  catalogus: SjabloonCatalogusManifest,
  filter: SjabloonFilter
): SjabloonFilterTellingen {
  const zonderSector = filterSjablonen(catalogus, { ...filter, sector: "alle" });
  const perSector = { alle: zonderSector.length } as Record<SjabloonSector | "alle", number>;
  for (const sector of SJABLOON_SECTOREN) {
    perSector[sector] = 0;
  }
  for (const s of zonderSector) {
    perSector[s.sector] = (perSector[s.sector] ?? 0) + 1;
  }

  const zonderRegio = filterSjablonen(catalogus, { ...filter, regio: "alle" });
  const perRegio = { alle: zonderRegio.length } as Record<SjabloonRegio | "alle", number>;
  for (const regio of SJABLOON_REGIOS) {
    perRegio[regio] = 0;
  }
  for (const s of zonderRegio) {
    perRegio[s.regio] = (perRegio[s.regio] ?? 0) + 1;
  }

  const zonderType = filterSjablonen(catalogus, { ...filter, documentType: "alle" });
  const perDocumentType = { alle: zonderType.length } as Record<SjabloonDocumentType | "alle", number>;
  for (const dt of SJABLOON_DOCUMENT_TYPEN) {
    perDocumentType[dt] = 0;
  }
  for (const s of zonderType) {
    perDocumentType[s.documentType] = (perDocumentType[s.documentType] ?? 0) + 1;
  }

  return { perSector, perRegio, perDocumentType };
}

const VOORKEUR_BASIS_IDS: Partial<Record<SjabloonRegio, readonly string[]>> = {
  NL: ["nl-freelance-019", "nl-ict-007", "nl-financieel-013"],
  BE: ["be-juridisch-037", "be-vastgoed-031", "be-e-commerce-043"],
  DE: ["de-creatief-061", "de-transport-055"],
  EU: ["eu-intra-community-supply-104", "eu-detailhandel-079"],
};

function isGeneriekBasissjabloon(s: DocumentSjabloon): boolean {
  if (s.layout.toonGAccount) return false;
  const code = s.peppolMapping?.btwCategorieCode;
  if (code === "AE" || code === "E" || code === "O") return false;
  return true;
}

function kiesUitGroep(groep: DocumentSjabloon[], regio: SjabloonRegio): DocumentSjabloon | null {
  if (groep.length === 0) return null;
  const voorkeurIds = VOORKEUR_BASIS_IDS[regio] ?? [];
  for (const id of voorkeurIds) {
    const gevonden = groep.find((s) => s.id === id);
    if (gevonden) return gevonden;
  }
  const generiek = groep.find(isGeneriekBasissjabloon);
  return generiek ?? groep[0] ?? null;
}

function kiesBesteKandidaat(kandidaten: DocumentSjabloon[], regio: SjabloonRegio): DocumentSjabloon | null {
  const geverifieerd = kandidaten.filter((s) => sjabloonStatus(s) === "geverifieerd");
  if (geverifieerd.length > 0) {
    return kiesUitGroep(geverifieerd, regio);
  }
  return kiesUitGroep(kandidaten, regio);
}

/**
 * Zoekt bij een lege filtercombinatie (bijv. een buitenlandse regio, documenttype of zoekopdracht
 * waarvoor geen sectorspecifieke match bestaat, G3/G4) een regionaal basissjabloon (bij voorkeur `geverifieerd`).
 * Geeft `null` terug als er wél exacte resultaten zijn of als een vrije zoektekst nergens in de regio past.
 */
export function zoekRegioBasissjabloon(
  catalogus: SjabloonCatalogusManifest,
  filter: SjabloonFilter
): DocumentSjabloon | null {
  if (filterSjablonen(catalogus, filter).length > 0) return null;

  const doelRegio: SjabloonRegio = filter.regio && filter.regio !== "alle" ? filter.regio : "NL";
  const zoektekst = filter.zoektekst?.trim() ?? "";

  if (filter.documentType && filter.documentType !== "alle") {
    const zelfdeTypeInRegio = filterSjablonen(catalogus, {
      sector: "alle",
      regio: doelRegio,
      documentType: filter.documentType,
      zoektekst,
    });
    const gekozenType = kiesBesteKandidaat(zelfdeTypeInRegio, doelRegio);
    if (gekozenType) return gekozenType;
  }

  const factuurInRegio = filterSjablonen(catalogus, {
    sector: "alle",
    regio: doelRegio,
    documentType: "factuur",
    zoektekst,
  });
  return kiesBesteKandidaat(factuurInRegio, doelRegio);
}

/**
 * Kiest het gecureerde Nederlandse factuursjabloon voor de opgegeven sector (bijv. voor
 * huisstijlvoorbeelden in StitchHuisstijlWizard), met terugval naar een ander NL-factuursjabloon
 * of het eerste beschikbare sjabloon.
 */
export function kiesSectorFactuurSjabloon(
  sjablonen: readonly DocumentSjabloon[],
  sector?: string | null
): DocumentSjabloon | null {
  if (sjablonen.length === 0) return null;
  const schoon = sector?.trim() ?? "";
  if (schoon) {
    const nlSectorFacturen = sjablonen.filter(
      (s) => s.regio === "NL" && s.documentType === "factuur" && s.sector === schoon
    );
    const geverifieerd = nlSectorFacturen.filter((s) => sjabloonStatus(s) === "geverifieerd");
    const standaardBtw = geverifieerd.find((s) => s.peppolMapping?.btwCategorieCode === "S");
    if (standaardBtw) return standaardBtw;
    if (geverifieerd[0]) return geverifieerd[0];
    if (nlSectorFacturen[0]) return nlSectorFacturen[0];

    const elkeSectorFactuur = sjablonen.find((s) => s.documentType === "factuur" && s.sector === schoon);
    if (elkeSectorFactuur) return elkeSectorFactuur;
  }
  return (
    sjablonen.find((s) => s.regio === "NL" && s.documentType === "factuur") ??
    sjablonen[0] ??
    null
  );
}

