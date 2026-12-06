import { Calculator } from "lucide-react";
import { forwardRef, useId, useState, type ReactNode } from "react";
import { eenheidDelen } from "../eenheden";
import { leesDecimaal } from "../grafiek/decimaal";
import { leesGetal, normaliseerGeplaktGetal, normaliseerGetalInvoer, type GelezenBedrag } from "../invoer-bedrag";
import { rekenUit, RekenFout } from "../rekenmachine";
import { Invoerveld, type InvoerveldProps } from "./Invoer";
import { Tip } from "../animaties/premium";

type Basis = Omit<
  InvoerveldProps,
  "type" | "inputMode" | "value" | "defaultValue" | "onChange" | "voorvoegsel" | "nasuffix" | "min" | "max" | "step"
>;

export interface BedragveldProps extends Basis {
  /** Weergavetekst in NL-notatie (`"1.234,56"`); nooit de contractvorm. */
  waarde: string;
  /** Nieuwe weergavetekst, ook na normalisatie bij het verlaten van het veld. */
  onWijzig: (tekst: string) => void;
  /** De gelezen waarde bij blur; `ok` bepaalt of de invoer bruikbaar is. */
  onGelezen?: (uitkomst: GelezenBedrag) => void;
  /** Hoogstens zoveel decimalen (2 voor geld, 4-6 voor koersen). */
  decimalen?: number;
  /** `EUR` toont `€`; een andere code toont de code. */
  valuta?: string;
  /** Toont een rekenmachine in de invoergroep (UI-spec §6). */
  rekenmachine?: boolean;
  /** Ontwikkelhulp: toont de gelezen contractvorm naast het veld. */
  toonContractvorm?: boolean;
}

export interface GetalveldProps extends Basis {
  waarde: string;
  onWijzig: (tekst: string) => void;
  onGelezen?: (uitkomst: GelezenBedrag) => void;
  decimalen?: number;
  /** Decoratie vóór de waarde; nooit onderdeel van de invoerwaarde. */
  voorvoegsel?: ReactNode;
  /** Decoratie na de waarde (bijvoorbeeld `%`); nooit onderdeel van de invoerwaarde. */
  nasuffix?: ReactNode;
  /**
   * Eén eenheid zet voorvoegsel, suffix en de uitgesproken tekst in één keer goed. Een expliciete
   * `voorvoegsel` of `nasuffix` gaat vóór de eenheid.
   */
  eenheid?: string;
  /** Toont een rekenmachine in de invoergroep, gedeeld met `Bedragveld`. */
  rekenmachine?: boolean;
  /** Ontwikkelhulp: toont de gelezen contractvorm naast het veld. */
  toonContractvorm?: boolean;
  /** De stap waarop de waarde moet passen; werkt ook na plakken. */
  stap?: number;
  /** Ondergrens en bovengrens van de waarde. */
  min?: number;
  max?: number;
}

/**
 * Een bedragveld in Nederlandse notatie (UI-spec §6). Het valutasymbool is decoratie: het staat
 * `aria-hidden` vóór het veld en zit nooit in de waarde of in de contractvorm. Een punt wordt bij
 * blur alleen dan een komma als dat ondubbelzinnig is (`normaliseerGetalInvoer`).
 */
export const Bedragveld = forwardRef<HTMLInputElement, BedragveldProps>(function Bedragveld(
  { waarde, onWijzig, onGelezen, decimalen = 2, valuta = "EUR", ...rest },
  ref,
) {
  return (
    <GetalBasis
      ref={ref}
      {...rest}
      soort="bedrag"
      waarde={waarde}
      onWijzig={onWijzig}
      onGelezen={onGelezen}
      decimalen={decimalen}
      voorvoegsel={valuta === "EUR" ? "€" : valuta}
    />
  );
});

/** Een getalveld (aantal, percentage, koers) met dezelfde NL-normalisatie, zonder valutateken. */
export const Getalveld = forwardRef<HTMLInputElement, GetalveldProps>(function Getalveld(
  { waarde, onWijzig, onGelezen, decimalen = 2, voorvoegsel, nasuffix, eenheid, ...rest },
  ref,
) {
  const delen = eenheid ? eenheidDelen(eenheid) : null;
  return (
    <GetalBasis
      ref={ref}
      {...rest}
      soort="getal"
      waarde={waarde}
      onWijzig={onWijzig}
      onGelezen={onGelezen}
      decimalen={decimalen}
      voorvoegsel={voorvoegsel ?? delen?.voorvoegsel}
      nasuffix={nasuffix ?? delen?.nasuffix}
    />
  );
});

interface GetalBasisProps extends Basis {
  soort: "bedrag" | "getal";
  waarde: string;
  onWijzig: (tekst: string) => void;
  onGelezen?: (uitkomst: GelezenBedrag) => void;
  decimalen: number;
  voorvoegsel?: ReactNode;
  nasuffix?: ReactNode;
  rekenmachine?: boolean;
  toonContractvorm?: boolean;
  stap?: number;
  min?: number;
  max?: number;
}

const GetalBasis = forwardRef<HTMLInputElement, GetalBasisProps>(function GetalBasis(
  {
    soort,
    waarde,
    onWijzig,
    onGelezen,
    decimalen,
    fout,
    onBlur,
    onPaste,
    rekenmachine = false,
    toonContractvorm = false,
    stap,
    min,
    max,
    nasuffix,
    voorvoegsel,
    ...rest
  },
  ref,
) {
  const [aangeraakt, setAangeraakt] = useState(false);
  const [rekenOpen, setRekenOpen] = useState(false);
  const [rekenInvoer, setRekenInvoer] = useState("");
  const [rekenFout, setRekenFout] = useState<string | null>(null);
  const rekenId = useId();
  const gelezen = waarde.trim() === "" ? null : leesGetal(waarde, decimalen);
  const validatieFout = gelezen?.ok ? controleerBereik(gelezen.waarde, soort, min, max, stap) : null;
  const eigenFout = aangeraakt && gelezen && !gelezen.ok ? foutTekst(gelezen.reden, decimalen, soort) : aangeraakt ? validatieFout : null;
  const rekenvoud = rekenmachine ? (
    <Tip tekst={"Rekenmachine"} className="inline-flex shrink-0"><button
      type="button"
      aria-label="Rekenmachine"
      aria-expanded={rekenOpen}
      aria-controls={`${rekenId}-paneel`}
      onClick={() => {
        setRekenOpen((open) => !open);
        setRekenFout(null);
      }}
      className="inline-flex size-11 shrink-0 items-center justify-center rounded-r-md border-l border-outline text-on-surface-variant hover:bg-surface-container-high focus-visible:outline-2 focus-visible:outline-secondary"
    >
      <Calculator size={16} aria-hidden="true" />
    </button></Tip>
  ) : null;
  return (
    <div data-getalveld={soort}>
      <Invoerveld
        ref={ref}
        {...rest}
        value={waarde}
        fout={fout ?? eigenFout}
        type="text"
        inputMode="decimal"
        autoComplete="off"
        spellCheck={false}
        voorvoegsel={voorvoegsel}
        nasuffix={rekenvoud ? (
          <>
            {nasuffix}
            {rekenvoud}
          </>
        ) : nasuffix}
        onChange={(e) => onWijzig(e.target.value)}
        onPaste={(e) => {
          const geplakt = e.clipboardData?.getData("text") ?? "";
          const genormaliseerd = normaliseerGeplaktGetal(geplakt, decimalen);
          if (genormaliseerd !== geplakt) {
            e.preventDefault();
            onWijzig(genormaliseerd);
          }
          onPaste?.(e);
        }}
        onBlur={(e) => {
          setAangeraakt(true);
          const genormaliseerd = normaliseerGetalInvoer(e.target.value, decimalen);
          if (genormaliseerd !== e.target.value) onWijzig(genormaliseerd);
          onGelezen?.(leesGetal(genormaliseerd, decimalen));
          onBlur?.(e);
        }}
      />
      {toonContractvorm ? (
        <p className="mt-1 font-mono text-body-sm text-on-surface-variant" data-contractvorm="">
          {gelezen?.ok ? `Contractvorm: ${gelezen.waarde}` : "Contractvorm: ongeldig"}
        </p>
      ) : null}
      {rekenmachine && rekenOpen ? (
        <div
          id={`${rekenId}-paneel`}
          data-rekenmachine=""
          className="mt-2 flex flex-wrap items-end gap-2 rounded-md border border-outline-variant bg-surface-container-low p-3"
        >
          <label htmlFor={`${rekenId}-invoer`} className="flex min-w-48 flex-1 flex-col gap-1 text-label-md text-on-surface">
            Reken uit
            <input
              id={`${rekenId}-invoer`}
              value={rekenInvoer}
              inputMode="text"
              autoComplete="off"
              placeholder="Bijvoorbeeld 12,50 * 3"
              aria-describedby={rekenFout ? `${rekenId}-fout` : undefined}
              onChange={(e) => {
                setRekenInvoer(e.target.value);
                setRekenFout(null);
              }}
              className="min-h-11 rounded-md border border-outline bg-surface-container-lowest px-2 text-body-md text-on-surface"
            />
          </label>
          <button
            type="button"
            className="inline-flex min-h-11 items-center rounded-md bg-primary px-3 text-title-md text-on-primary"
            onClick={() => {
              try {
                const uitkomst = rekenUit(rekenInvoer, decimalen);
                onWijzig(uitkomst);
                setAangeraakt(true);
                setRekenFout(null);
                setRekenOpen(false);
                onGelezen?.(leesGetal(uitkomst, decimalen));
              } catch (e) {
                setRekenFout(rekenFoutTekst(e));
              }
            }}
          >
            Gebruik
          </button>
          {rekenFout ? (
            <p id={`${rekenId}-fout`} role="alert" className="w-full text-body-sm text-status-kritiek-tekst">
              {rekenFout}
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
});

/** Exacte bereik- en stapcontrole; `null` als de waarde past. */
function controleerBereik(
  contract: string,
  soort: "bedrag" | "getal",
  min?: number,
  max?: number,
  stap?: number,
): string | null {
  const waarde = leesDecimaal(contract);
  if (waarde === null) return null;
  const naam = soort === "bedrag" ? "bedrag" : "getal";
  if (min !== undefined) {
    const grens = leesDecimaal(String(min));
    if (grens !== null && waarde < grens) return `Het ${naam} moet minstens ${min.toString().replace(".", ",")} zijn.`;
  }
  if (max !== undefined) {
    const grens = leesDecimaal(String(max));
    if (grens !== null && waarde > grens) return `Het ${naam} mag hoogstens ${max.toString().replace(".", ",")} zijn.`;
  }
  if (stap !== undefined && stap > 0) {
    const stapDecimaal = leesDecimaal(String(stap));
    const basis = leesDecimaal(String(min ?? 0));
    if (stapDecimaal !== null && stapDecimaal > 0n && basis !== null && (waarde - basis) % stapDecimaal !== 0n) {
      return `Kies een ${naam} in stappen van ${stap.toString().replace(".", ",")}${min !== undefined ? ` vanaf ${min.toString().replace(".", ",")}` : ""}.`;
    }
  }
  // De decimalen zijn al door `leesGetal` bewaakt.
  return null;
}

function rekenFoutTekst(e: unknown): string {
  if (!(e instanceof RekenFout)) return "De berekening is niet gelukt.";
  switch (e.reden) {
    case "deling_door_nul":
      return "Delen door nul kan niet.";
    case "te_groot":
      return "De berekening is te groot.";
    case "leeg":
      return "Vul een berekening in.";
    default:
      return "Gebruik alleen getallen en de tekens +, -, * en / en haakjes.";
  }
}

function foutTekst(reden: "leeg" | "ongeldig" | "decimalen" | "groepering" | "te_groot", decimalen: number, soort: "bedrag" | "getal"): string {
  if (reden === "decimalen") return `Gebruik hoogstens ${decimalen} ${decimalen === 1 ? "decimaal" : "decimalen"}.`;
  if (reden === "te_groot") return soort === "bedrag" ? "Het bedrag is te groot." : "Het getal is te groot.";
  if (reden === "leeg") return soort === "bedrag" ? "Vul een bedrag in." : "Vul een getal in.";
  return "Gebruik een komma voor de decimalen, bijvoorbeeld 1.234,56.";
}
