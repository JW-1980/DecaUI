import lijstJson from "../../../ai/lokale-modellen.json" with { type: "json" };

/**
 * Lokale AI zonder venster (besluiten AI-LOK-1/2/3 en UPD-2, `docs/BESLUITEN.md` §39 en §39).
 *
 * Eén bron: `ai/lokale-modellen.json`. De Rust-kant
 * (`crates/boekhoud-ai/src/lokale_modellen.rs`) leest hetzelfde bestand in.
 *
 * * `modellen` is de **keuze** uit LOKALE-AI-3: klein (`gemma3:1b`, standaard), middel
 *   (`gemma3:4b`) en groot (`gemma4:12b`), met de download- en schijfmaat en het geheugenadvies.
 *   De exacte bytes en een SHA-256 per variant zijn **ONBEKEND**; alleen de bovengrens voor de
 *   schijfcontrole staat vast.
 * * `catalogus` is de **gemeten** vergelijkingsset van AI-LOK-2 (registry-manifest, 25-10-2026).
 *   Die set heeft geen standaardkeuze meer; de standaard ligt bij de drie maten.
 */

/** De maat waarin de gebruiker kiest (LOKALE-AI-3). */
export type Modelmaat = "klein" | "middel" | "groot";

/** Eén keuzekaart van de drie maten (lai-01). */
export interface Profielkaart {
  /** De Ollama-naam met tag, bijvoorbeeld `gemma3:1b`. */
  model: string;
  /**
   * De SHA-256 van precies de bytes van het officiële registermanifest. Een spiegel wordt alleen
   * gebruikt als zijn manifest deze SHA-256 heeft; zonder waarde komt het model alleen van het
   * officiële register (`docs/AI-DOWNLOADBRONNEN.md`).
   */
  manifestSha256?: string;
  /** De maat: klein, middel of groot. */
  profiel: Modelmaat;
  naam: string;
  /** De downloadgrootte zoals het besluit en de bron die noemen (bijvoorbeeld "806 MB"). */
  downloadBereik: string;
  /** De schatting van de totale schijfruimte inclusief de engine en marge. */
  schijfBereik: string;
  /** Het geheugenadvies van het besluit. */
  geheugenAdvies: string;
  /** Het geadviseerde werkgeheugen in MB; daaronder waarschuwt de hardwarecontrole. */
  minimaleRamMb: number;
  /**
   * De naar boven afgeronde downloadmaat in bytes, alleen voor de schijfcontrole. De exacte
   * downloadgrootte is **ONBEKEND**; dit is de maat uit het besluit.
   */
  downloadBovengrensBytes: number;
  maker: string;
  land: string;
  licentie: string;
  licentieUrl: string;
  specialisme: string;
  /** De bron van de maat en het specialisme. */
  bron: string;
  voordelen: readonly string[];
  nadelen: readonly string[];
  standaard: boolean;
}

/** Eén gemeten modelkaart uit de vergelijkingsset (AI-LOK-2). */
export interface Modelkaart {
  /** De Ollama-naam met tag, bijvoorbeeld `gemma4:e4b`. */
  model: string;
  /**
   * De SHA-256 van precies de bytes van het officiële registermanifest. Een spiegel wordt alleen
   * gebruikt als zijn manifest deze SHA-256 heeft; zonder waarde komt het model alleen van het
   * officiële register (`docs/AI-DOWNLOADBRONNEN.md`).
   */
  manifestSha256?: string;
  naam: string;
  /** De gemeten downloadgrootte in bytes. */
  bytes: number;
  maker: string;
  land: string;
  licentie: string;
  licentieUrl: string;
  specialisme: string;
  /** De bron van het specialisme. */
  bron: string;
  voordelen: readonly string[];
  nadelen: readonly string[];
}

export interface Modellijst {
  versie: number;
  besluit: string;
  gemeten: string;
  methode: string;
  /** AI-LOK-2: de spreiding binnen de gemeten catalogus. */
  maxVerschilBytes: number;
  /** De vaste zin op elke kaart. */
  vasteZin: string;
  /** De drie maten van de keuze, klein eerst. */
  modellen: readonly Profielkaart[];
  /** De gemeten vergelijkingsset (AI-LOK-2), Gemma 4 E4B eerst. */
  catalogus: readonly Modelkaart[];
}

/** De lijst uit `ai/lokale-modellen.json`. */
// De JSON-import geeft `profiel` als `string`; de waarden zijn door de Rust- en TS-test bewaakt.
export const LOKALE_MODELLIJST: Modellijst = lijstJson as Modellijst;

/**
 * De proefvraag van de installatie, gelijk aan `boekhoud_ai::installatie::PROEFVRAAG` (een test in
 * de webclient bewaakt dat de twee gelijk blijven). De klaar-pagina toont haar naast het echte antwoord.
 */
export const LOKALE_PROEFVRAAG = "Zeg 'klaar' in één woord.";

/** De drie maten van de keuze (LOKALE-AI-3), klein eerst. */
export const LOKALE_PROFIELEN: readonly Profielkaart[] = LOKALE_MODELLIJST.modellen;

/** De gemeten vergelijkingsset (AI-LOK-2), Gemma 4 E4B eerst. */
export const LOKALE_MODELLEN: readonly Modelkaart[] = LOKALE_MODELLIJST.catalogus;

/** De standaardkeuze: de kleine maat `gemma3:1b`. */
export const STANDAARD_PROFIEL: Profielkaart =
  LOKALE_PROFIELEN.find((m) => m.standaard) ?? (LOKALE_PROFIELEN[0] as Profielkaart);

/** De keuzekaart van een model, of `undefined` voor een model buiten de drie maten. */
export function profiel(model: string | null | undefined): Profielkaart | undefined {
  const naam = model?.trim();
  return naam ? LOKALE_PROFIELEN.find((m) => m.model === naam) : undefined;
}

/** De gemeten kaart van een model, of `undefined` voor een model buiten de catalogus. */
export function modelkaart(model: string | null | undefined): Modelkaart | undefined {
  const naam = model?.trim();
  return naam ? LOKALE_MODELLEN.find((m) => m.model === naam) : undefined;
}

/** De naam van een model voor de gebruiker: uit de keuze of uit de catalogus. */
export function modelnaam(model: string | null | undefined): string | undefined {
  return profiel(model)?.naam ?? modelkaart(model)?.naam;
}

/** De bovengrens van de downloadgrootte in bytes (schijfcontrole), of `undefined`. */
export function downloadBovengrens(model: string | null | undefined): number | undefined {
  return profiel(model)?.downloadBovengrensBytes ?? modelkaart(model)?.bytes;
}

/**
 * Bytes als gigabytes met twee decimalen en een komma (10^9 bytes, half naar boven), zoals de
 * desktop (`boekhoud_ai::installatie::gb`): 6583656505 wordt "6,58 GB".
 */
export function formatGb(bytes: number): string {
  const honderdsten = Math.floor((bytes * 100 + 500_000_000) / 1_000_000_000);
  const heel = Math.floor(honderdsten / 100);
  const rest = String(honderdsten % 100).padStart(2, "0");
  return `${new Intl.NumberFormat("nl-NL").format(heel)},${rest} GB`;
}

/**
 * Een downloadsnelheid in megabytes per seconde (10^6 bytes) met één decimaal en een komma:
 * 12_345_678 wordt "12,3 MB/s". Onder 0,1 MB/s: "< 0,1 MB/s".
 */
export function formatSnelheid(bytesPerSeconde: number): string {
  const tienden = Math.round(bytesPerSeconde / 100_000);
  if (tienden < 1) return "< 0,1 MB/s";
  return `${new Intl.NumberFormat("nl-NL", { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(tienden / 10)} MB/s`;
}

/** Een geïnstalleerd model (`/api/tags`). */
export interface GeinstalleerdModel {
  naam: string;
  grootteBytes: number;
  /** `false` = "ander model" (buiten de drie maten en de catalogus); het blijft werken. */
  inLijst: boolean;
  actief: boolean;
}

export type LokaleStap =
  | "controle"
  | "engine_downloaden"
  | "echtheid"
  | "installeren"
  | "engine_starten"
  | "model_downloaden"
  | "model_laden"
  | "proefvraag";

export type LokaleStapstatus = "wachten" | "bezig" | "klaar" | "overgeslagen" | "mislukt";

export type LokaleFoutcode =
  | "geen_netwerk"
  | "onderbroken"
  | "schijf_vol"
  | "te_weinig_schijf"
  | "ongeschikt"
  | "handtekening_afgekeurd"
  | "handtekening_onbekend"
  | "installatie_mislukt"
  | "engine_start_mislukt"
  | "model_bestaat_niet"
  | "model_laden_mislukt"
  | "proefvraag_mislukt"
  | "bewaren_mislukt"
  | "geannuleerd"
  | "overig";

/** De stand van de doorlopende installatie of bijwerking (gebeurtenis `ai-lokaal`). */
export interface LokaleFlowstatus {
  soort: "installeren" | "engine_bijwerken" | "model_bijwerken";
  model: string;
  stappen: readonly { stap: LokaleStap; titel: string; status: LokaleStapstatus }[];
  huidige: LokaleStap | null;
  /** Gewogen over de stappen (0-100); overgeslagen stappen tellen niet mee. */
  totaalPercentage: number;
  stapPercentage: number | null;
  verwerktBytes: number | null;
  totaalBytes: number | null;
  /** Alleen als de desktop het betrouwbaar kan schatten. */
  resterendSeconden: number | null;
  /** Hoeveel seconden de laatste voortgang geleden is (bij het versturen). */
  stilSeconden: number;
  statusregel: string;
  melding: string | null;
  klaar: boolean;
  fout: { code: LokaleFoutcode; melding: string; herstel: string } | null;
  proefantwoord: string | null;
  /** Waar de lopende download vandaan komt; alleen tijdens een downloadstap, anders `null`. */
  downloadbron: LokaleDownloadbron | null;
  /** De desktop meet de snelheid van de downloadbronnen om de snelste te kiezen. */
  bronZoeken: boolean;
}

/** De bron van een lopende download (`boekhoud_ai::lokaal::Downloadbron`). */
export interface LokaleDownloadbron {
  /** De host, bijvoorbeeld `registry.ollama.ai` of `github.com`. */
  host: string;
  /** `true` bij een ingestelde spiegel, `false` bij de officiële bron. */
  spiegel: boolean;
  /** Gemeten bytes per seconde als de desktop tussen bronnen heeft gekozen; anders `null`. */
  gemetenBytesPerSeconde: number | null;
}

/** Alles voor de modelkeuze (lai-01) en het blok Bijwerken (upd-01). */
export interface LokaleAiOverzicht {
  kaarten: readonly Profielkaart[];
  vasteZin: string;
  engineDraait: boolean;
  engineVersie: string | null;
  /** De engine moet nog worden geïnstalleerd (draait niet en is niet gevonden). */
  engineNodig: boolean;
  /** De ruimte die de engine eenmalig vraagt. */
  engineBytes: number;
  margeBytes: number;
  vrijeSchijfBytes: number | null;
  geinstalleerd: readonly GeinstalleerdModel[];
  actiefModel: string | null;
  flow: LokaleFlowstatus | null;
}

export interface Enginestand {
  geinstalleerd: string | null;
  nieuwste: string | null;
  /** `null` als het niet vast te stellen is. */
  bijwerkenBeschikbaar: boolean | null;
  uitleg: string;
}

export type Modelupdate =
  | { soort: "actueel" }
  | { soort: "nieuwereVersie" }
  | { soort: "onbekend"; reden: string };

export interface Modelbijwerkstand {
  model: GeinstalleerdModel;
  update: Modelupdate;
}
