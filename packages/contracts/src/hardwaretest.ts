/**
 * De computertest voor lokale AI (besluit AI-HW-1, `docs/BESLUITEN.md`). De desktop meet met de
 * crate `boekhoud-hardwaretest` hoe snel deze computer het werkgeheugen leest en, als er al een
 * model is geïnstalleerd, hoe snel dat model echt schrijft; daaruit volgt per model een verwachte
 * snelheid en het label "Aanbevolen voor dit apparaat". Veldnamen volgen de serde-uitvoer van
 * `apps/desktop/src-tauri/src/hardwaretest.rs` (camelCase).
 */

export type Teststap = "onderdelen" | "klaarzetten" | "geheugensnelheid" | "proefzin";

export type TeststapStatus = "wachten" | "bezig" | "klaar" | "overgeslagen" | "mislukt";

export interface TeststapStand {
  stap: Teststap;
  titel: string;
  status: TeststapStatus;
  toelichting: string | null;
}

/** Vlot houdt een lezer bij; bruikbaar is minstens de helft; te traag wordt niet aangeraden. */
export type ModelSnelheid = "vlot" | "bruikbaar" | "traag" | "teTraag";

/** Hoe het geladen model in het werkgeheugen past (≤ 60 %, ≤ 85 %, ≤ 98 %, meer). */
export type ModelRuimte = "ruim" | "goed" | "krap" | "pastNiet";

export interface Modeluitslag {
  model: string;
  tokensPerSeconde: number;
  tokensPerSecondeLaag: number;
  tokensPerSecondeHoog: number;
  woordenPerSeconde: number;
  snelheid: ModelSnelheid;
  ruimte: ModelRuimte;
  werkgeheugenBytes: number;
  videokaartKanHelpen: boolean;
  /** `true` als deze snelheid echt gemeten is (de proefzin), niet geschat. */
  gemeten: boolean;
}

export interface Videokaart {
  naam: string;
  geheugenBytes: number | null;
}

export interface Hardwareuitslag {
  /** De versie van `ai/lokale-modellen-ijking.json`; een uitslag met een andere ijking toont de desktop niet. */
  ijkingVersie: number;
  /** UTC, RFC 3339. */
  gemetenOp: string;
  duurSeconden: number;
  werkgeheugenBytes: number | null;
  processor: string | null;
  logischeKernen: number;
  fysiekeKernen: number | null;
  videokaarten: readonly Videokaart[];
  geheugensnelheidBytesPerSeconde: number;
  proefmeting: { model: string; tokensPerSeconde: number } | null;
  /** Het model met het label "Aanbevolen voor dit apparaat", of `null` als lokaal niets past. */
  aanbevolen: string | null;
  /** In de volgorde van `ai/lokale-modellen.json`. */
  modellen: readonly Modeluitslag[];
}

/** De stand van de test (gebeurtenis `ai-hardwaretest`). */
export interface Teststatus {
  stappen: readonly TeststapStand[];
  /** 0-100, loopt nooit terug. */
  percentage: number;
  /** De proefzin: Ollama meldt geen tussenstand, dus de balk beweegt zonder percentage. */
  onbepaald: boolean;
  statusregel: string;
  detail: string | null;
  resterendSeconden: number | null;
  verstrekenSeconden: number;
  klaar: boolean;
  fout: string | null;
  uitslag: Hardwareuitslag | null;
}

export interface Hardwareteststand {
  /** De lopende of laatste test in deze sessie. */
  status: Teststatus | null;
  /** De laatst bewaarde uitslag, ook van een eerdere sessie. */
  uitslag: Hardwareuitslag | null;
}

/** Werkgeheugen zoals Windows het noemt: hele GB van 2^30 bytes ("16 GB"). */
export function formatWerkgeheugen(bytes: number): string {
  return `${Math.round(bytes / 2 ** 30)} GB`;
}

/** Een getal met één decimaal en een komma ("38,2"). */
export function formatEenDecimaal(waarde: number): string {
  return new Intl.NumberFormat("nl-NL", { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(waarde);
}
