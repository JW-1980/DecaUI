// Contracten die de componenten van deze bibliotheek nodig hebben.
//
// HERKOMST: overgenomen uit boekhouderv3, `packages/contracts` (commit 1ebc53c, 3 december 2026).
// Alleen wat de componenten en hun tests lezen staat hier: de AI-knopstatussen, de foutvorm
// (`AppFout`, `AppTekstFout`, `alsAppFout`), de revisievorm, de synchronisatiestatus, de zakelijke
// brief en de huisstijl. Zo blijft deze bibliotheek zelfstandig en hangt zij niet af van de
// boekhoudkern.
//
// BEWUSTE AFWIJKINGEN, alle drie gedocumenteerd in docs/HERKOMST.md:
// 1. De foutcatalogus van boekhouderv3 (3.455 regels gegenereerde fout-id's) is niet overgenomen.
//    `alsAppFout` vult daarom geen `id`; de componenten lezen alleen `melding`. Het veld blijft
//    optioneel, dus een afnemer die de id's wel gebruikt geeft zijn eigen `AppFout` mee.
// 2. `ActieveHuisstijl` is hier een subset van het gelijknamige type in de boekhoudkern: alleen de
//    velden die de brief leest.
// 3. De sjablooncatalogus van 2,4 MB (`data/sjablonen/catalogus.json`) hoort niet bij een
//    componentenbibliotheek en is niet overgenomen.

import type { DocumentTaal, RegioRegisterGegevens, SjabloonRegio } from "./regio";

export * from "./kleur";
export * from "./brief-indeling";
export * from "./regio";

/**
 * De naam en het logo van het product, voor de merkbalk van `PodiumSchil` en `PodiumKaartPagina`.
 * Overgenomen uit boekhouderv3 `packages/contracts/product.json` (alleen de velden die de componenten lezen);
 * een afnemer geeft zijn eigen `merkNaam` en `ondertitel` mee. `logo` is een data-URI of `null`.
 */
export const PRODUCT = {
  naam: "Boekhouder 360",
  ondertitel: "Boekhouding",
  logo: null as string | null,
} as const;

export type AiBestemmingLabel = "lokaal" | "europa" | "vs" | "china" | "eigen_server" | "onbekend";

export type AiFunctieCode =
  | "A01"
  | "A02"
  | "A03"
  | "A04"
  | "A05"
  | "A06"
  | "A07"
  | "A08"
  | "A09"
  | "A10"
  | "A11"
  | "A12"
  | "A13"
  | "A14"
  | "A15"
  | "A16"
  | "A17"
  | "A18"
  | "A19"
  | "A20"
  | "A21"
  | "A22"
  | "A23"
  | "A24"
  | "A25"
  | "A26"
  | "A27"
  | "A28"
  | "A29"
  | "A30"
  | "A31"
  | "A32"
  | "A33"
  | "A34"
  | "A35"
  | "A36"
  | "A37"
  | "A38"
  | "A39"
  | "A40"
  | "A41"
  | "A42"
  | "A43"
  | "A44"
  | "A45"
  | "A46"
  | "A47"
  | "A48"
  | "A49"
  | "A50"
  | "A51"
  | "A52"
  | "A53"
  | "A54"
  | "A55"
  | "A56"
  | "A57"
  | "A58"
  | "A62"
  | "A63"
  | "A64"
  | "A65"
  | "A66"
  | "A67"
  | "A68"
  | "A69"
  | "A70"
  | "A71"
  | "A72"
  | "A73"
  | "A74"
  | "A75"
  | "A76"
  | "A77"
  | "A78"
  | "A79"
  | "A80"
  | "A81"
  | "A82"
  | "A83"
  | "A84"
  | "A85"
  | "A86"
  | "A87"
  | "A88"
  | "A89"
  | "A90"
  | "A91"
  | "A92"
  | "A93"
  | "A94"
  | "A95"
  | "A96"
  | "A97"
  | "A98"
  | "A99"
  | "A100"
  | "A101"
  | "A102"
  | "A103"
  | "A104"
  | "A105"
  | "A106"
  | "A107"
  | "A108"
  | "A109"
  | "A110"
  | "A111"
  | "A112"
  | "A113"
  | "A114"
  | "A115"
  | "A116"
  | "A117"
  | "A118"
  | "A119"
  | "A121"
  | "A122"
  | "A123"
  | "A124"
  | "A125"
  | "A126"
  | "A128"
  | "A130"
  | "A131"
  | "A132"
  | "A135"
  | "A136"
  | "A232"
  | "A233"
  | "A240"
  | "A241"
  | "A242"
  | "A243"
  | "A244"
  | "A245";

export type AiKnopToestand =
  | "ingeschakeld"
  | "niet_ingesteld"
  | "niet_toegestaan"
  | "uit_voor_administratie"
  /** Deze functie staat met AI uit voor de rol van de gebruiker (besluit AI-RBAC-2). */
  | "uit_voor_rol"
  | "bezig"
  | "voorstel_klaar"
  | "hulp_nodig"
  | "fout"
  | "limiet_bereikt"
  | "offline";

export type BeveiligdeHandeling =
  | "grendel_beheren"
  | "gegevens_verwijderen"
  | "verse_code_instellingen"
  | "backup_terugzetten"
  | "volledige_export"
  | "gebruikers_beheren"
  | "ai_clients"
  | "uitbreiding_hoog"
  | "telefoon_koppelen"
  | "cloud_koppeling"
  | "iban_wijzigen"
  | "periode_afsluiten"
  | "btw_aangifte"
  | "jaarrekening_vaststellen"
  | "salaris_openen"
  | "ib_bsn_tonen"
  | "rechtsvorm_wijzigen"
  | "sleutels_beheren";

export interface AppFout {
  /**
   * Willekeurige, stabiele fout-id (`[A-Z0-9]{8}`) uit de catalogus. Optioneel in de types,
   * zodat bestaande testfixtures zonder id blijven werken; `alsAppFout` vult hem altijd.
   */
  id?: string;
  /** Stabiele code voor tests en diagnose. */
  code: string;
  /** Nederlandse melding voor de gebruiker: wat ging mis en wat nu. */
  melding: string;
  /**
   * De beveiligde handeling die een verse code vraagt, bij de codes `verse_code_nodig` en
   * `salaris_stap_omhoog_nodig` (besluit TOTP-HANDELING-1); anders afwezig.
   */
  handeling?: BeveiligdeHandeling;
  /**
   * Aanvullende gegevens die de client nodig heeft om de fout te tonen, zoals de apparaat-id's van de
   * code `apparaten_onbevestigd`; afwezig als er geen zijn (Rust `Fout.details`, leeg weggelaten).
   */
  details?: string[];
}

export class AppTekstFout extends Error {
  readonly code: string;
  readonly melding: string;

  constructor(melding: string, code = "onbekend") {
    super(melding);
    this.name = "AppTekstFout";
    this.code = code;
    this.melding = melding;
  }
}

export function alsAppFout(fout: unknown): AppFout {
  if (fout instanceof AppTekstFout) {
    return { code: fout.code, melding: fout.melding };
  }
  if (
    typeof fout === "object" &&
    fout !== null &&
    "code" in fout &&
    "melding" in fout &&
    typeof (fout as AppFout).code === "string" &&
    typeof (fout as AppFout).melding === "string"
  ) {
    const bekend = fout as AppFout;
    return { ...bekend };
  }
  if (typeof console !== "undefined") console.warn("Onverwachte fout zonder foutcode:", fout);
  return {
    code: "onbekend",
    // Geen technische tekst voor de gebruiker (die is vaak Engels, bijvoorbeeld een serde-fout):
    // een Nederlandse melding; de oorspronkelijke fout gaat naar de console voor diagnose.
    melding: ONBEKENDE_FOUT_MELDING,
  };
}

export const ONBEKENDE_FOUT_MELDING =
  "De bewerking is niet gelukt door een onverwachte fout. Probeer het opnieuw; lukt het dan nog niet, start de app opnieuw.";

export type RevisieEntiteit =
  | "bedrijfsgegevens"
  | "relatie"
  // UNDO-6 (Q-ZES-2-B): concepten en overige stamgegevens; alleen concepten zijn herstelbaar (I4).
  | "factuurconcept"
  | "offerte"
  | "memoriaalconcept"
  | "rekening"
  | "activum";

export interface Revisie {
  /** Een bijzonder persoonsgegeven is voor deze lezer vervangen door "gewijzigd" (ZES-B3); herstellen kan dan niet. */
  afgeschermd?: boolean;
  id: string;
  entiteit: RevisieEntiteit;
  entiteitId: string;
  /** Oplopend per entiteit; 1 is de eerste vastlegging. */
  versie: number;
  /** De volledige invoer als JSON-tekst (contractvorm, camelCase). */
  snapshot: string;
  gebruikerId: number;
  gebruikerNaam: string | null;
  rol: string | null;
  tijdstipUtc: string;
  /** De reden, bijvoorbeeld bij een herstel. */
  reden: string | null;
}

export interface SyncStatus {
  /** Of deze build een relayadres heeft. */
  ingesteld: boolean;
  relayAdres: string | null;
  /** Of deze administratie aan een relayapparaat is gekoppeld. */
  gekoppeld: boolean;
  apparaatUuid: string | null;
  cursor: number;
  ketenAaneengesloten: boolean;
  checkpoint: number | null;
  /** Wachtende outboxregels. */
  wachtend: number;
  /** Outboxregels die de relay met een stabiele code weigerde; zij worden niet automatisch herhaald. */
  geweigerd: number;
  /**
   * Outboxregels die bij een conflict horen. Dit is niet hetzelfde als {@link conflicten}: een
   * afgehandeld conflict laat de outboxregel op `conflict` staan.
   */
  conflict: number;
  /** Open conflicten in de inbox. */
  conflicten: number;
  /**
   * De beleidsstand van de rechtenset van deze administratie (OPSLAG-MULTIUSER-M0, O4):
   * `voorlopig`, `bevestigd` of `ingetrokken`. `null` als er geen accountkoppeling is.
   */
  rechtStatus: "voorlopig" | "bevestigd" | "ingetrokken" | null;
}

export interface BriefPartij {
  naam: string;
  terAttentieVan?: string | null;
  adres: string;
  postcode: string;
  plaats: string;
  land?: string | null;
  kvk?: string | null;
  btwId?: string | null;
  iban?: string | null;
  email?: string | null;
  telefoon?: string | null;
  /** Buitenlandse handelsregistergegevens (`KBO/BCE`, `RPR/RPM`, `HRB`, `Steuernummer`, enz.). */
  regioRegisters?: RegioRegisterGegevens | null;
}

export interface ZakelijkeBrief {
  afzender: BriefPartij;
  geadresseerde: BriefPartij;
  /** Optionele documenttaal (`nl`, `fr`, `de`, `en`). */
  taal?: DocumentTaal;
  /** ISO-datum (bijv. "2026-10-16"). */
  datum: string;
  /** Kenmerk / factuurnummer / referentie. */
  kenmerk: string;
  /** Onderwerp / betreft-regel. */
  betreft: string;
  /** Aanhef (bijv. "Geachte heer/mevrouw Jansen,"). */
  aanhef: string;
  /** Inhoud van de brief (paragrafen gescheiden door witregels). */
  inhoud: string;
  /** Sluiting (bijv. "Met vriendelijke groet,"). */
  sluiting: string;
  /** Ondertekening (bijv. "Onze Onderneming B.V."). */
  ondertekening: string;
  /** Optionele aanduiding van het herinneringsstadium. */
  herinneringsstadium?: "herinnering_1" | "herinnering_2" | "ingebrekestelling" | "algemeen";
  factuurNummer?: string;
  factuurDatum?: string;
  vervalDatum?: string;
  /** Opgemaakt bedrag (bijv. via `formatBedrag`), zoals het op de brief staat. */
  openstaandBedrag?: string;
  /** Opgemaakt bedrag; alleen meegeven als de kern het verschuldigd verklaart. */
  incassokostenBedrag?: string;
  /** Opgemaakt bedrag aan opgebouwde wettelijke (handels)rente; alleen meegeven als de kern dit berekent. */
  renteBedrag?: string;
}

/**
 * De huisstijl zoals een brief hem gebruikt: kleuren, lettertype, marge, koppositie, logo en
 * voettekst, plus het bevroren regioprofiel en de documenttaal. Een afnemer mag zijn eigen, rijkere
 * huisstijltype meegeven; dit is de kleinste vorm die de component leest (structureel gelijk).
 */
export interface ActieveHuisstijl {
  primaireKleur: string;
  accentKleur: string;
  lettertype: string;
  margeMm: number;
  kopLayout: "standaard" | "gecentreerd" | "links" | "samen";
  voetnoot: string | null;
  /** De kopregel boven het briefhoofd, als de gebruiker die meegaf. */
  kopregel?: string | null;
  logoDataUrl: string | null;
  toonKvk?: boolean;
  regioProfiel?: SjabloonRegio | null;
  documentTaal?: DocumentTaal | null;
  regioRegisters?: RegioRegisterGegevens | null;
}
