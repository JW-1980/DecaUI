import { eenheidDelen } from "../eenheden";
import { formatGetal, formatPercentageDecimaal, NBSP } from "../format";

export interface AantalProps {
  /** Exacte decimale tekst uit de kern (`"12.5"`) of een gewoon getal. */
  waarde: string | number;
  /** Maximum aantal decimalen; meer decimalen in de waarde worden nooit afgerond of afgekapt. */
  decimalen?: number;
  /** Eenheid (uur, stuk, kg) met een vaste spatie en de juiste spraaktekst. */
  eenheid?: string;
  /** Compacte variant voor in een tabel. */
  compact?: boolean;
  /** Eigen uitgesproken waarde; zonder dit leest de schermlezer de waarde met eenheid voor. */
  spraak?: string;
  className?: string;
}

/** Een aantal in Nederlandse notatie (`1.234`), met tabulaire cijfers. */
export function Aantal({ waarde, decimalen = 0, eenheid, compact = false, spraak, className = "" }: AantalProps) {
  const tekst = getal(waarde, decimalen, false);
  const delen = eenheid ? eenheidDelen(eenheid) : null;
  const metEenheid =
    delen && tekst !== "—"
      ? `${tekst}${delen.spatie ? NBSP : ""}${delen.nasuffix ?? ""}`
      : tekst;
  return (
    <span
      className={`tabular-nums ${compact ? "text-body-sm" : ""} ${className}`.trim()}
      data-aantal={String(waarde)}
      aria-label={spraak ?? (delen ? `${tekst} ${delen.spraak}` : undefined)}
    >
      {metEenheid}
    </span>
  );
}

export interface PercentageProps {
  /** Percentage als decimale tekst (`"21"`, `"1.5"`) of als gewoon getal. */
  waarde: string | number;
  /** Maximum aantal decimalen; meer decimalen worden nooit afgerond of afgekapt. */
  decimalen?: number;
  /** `tabel` lijnt rechts uit, voor gebruik in een tabelkolom. */
  variant?: "tekst" | "tabel";
  /** Laat het minteken weg (voor een vergelijking waarin de richting al elders staat). */
  zonderTeken?: boolean;
  /**
   * `percentage` (standaard): de waarde is al 0–100. `fractie`: de waarde is 0–1 en wordt exact met
   * twee decimalen verschoven voordat zij wordt getoond.
   */
  basis?: "percentage" | "fractie";
  className?: string;
}

/** Een percentage in Nederlandse notatie (`1.234,5%`), nooit `1234,5%`. */
export function Percentage({
  waarde,
  decimalen = 2,
  variant = "tekst",
  zonderTeken = false,
  basis = "percentage",
  className = "",
}: PercentageProps) {
  const ruw = typeof waarde === "number" ? String(waarde) : waarde;
  const genormaliseerd = basis === "fractie" ? verschuifDecimaal(ruw, 2) : ruw;
  const getoond = zonderTeken ? genormaliseerd.replace(/^-/, "") : genormaliseerd;
  const tekst = getal(getoond, decimalen, true);
  return (
    <span
      className={`tabular-nums ${variant === "tabel" ? "block text-right" : ""} ${className}`.trim()}
      data-percentage={String(waarde)}
      data-basis={basis}
      aria-label={zonderTeken && genormaliseerd.startsWith("-") ? `${getal(genormaliseerd, decimalen, true)}, zonder teken` : undefined}
    >
      {tekst}
    </span>
  );
}

function getal(waarde: string | number, decimalen: number, procent: boolean): string {
  try {
    const tekst = typeof waarde === "number" ? String(waarde) : waarde;
    return procent ? formatPercentageDecimaal(tekst, decimalen) : formatGetal(tekst, { maximumFractionDigits: decimalen });
  } catch {
    return "—";
  }
}

/** Verschuift de komma in een exacte decimale tekst; alleen tekstbewerking, geen float. */
function verschuifDecimaal(tekst: string, plaatsen: number): string {
  const m = /^(-?)(\d+)(?:\.(\d+))?$/.exec(tekst.trim());
  if (!m) return tekst;
  const [, teken = "", geheel = "", fractie = ""] = m;
  const cijfers = `${geheel}${fractie}`;
  const nieuweFractie = fractie.length - plaatsen;
  if (nieuweFractie <= 0) return `${teken}${cijfers}${"0".repeat(-nieuweFractie)}`;
  const punt = cijfers.length - nieuweFractie;
  return `${teken}${cijfers.slice(0, punt)}.${cijfers.slice(punt)}`;
}
