import { Calculator } from "lucide-react";
import { forwardRef, useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { eenheidDelen } from "../eenheden";
import { leesDecimaal } from "../grafiek/decimaal";
import { formatteerDuizendtallenLive, leesGetal, normaliseerGeplaktGetal, normaliseerGetalInvoer, type GelezenBedrag } from "../invoer-bedrag";
import { rekenUit, RekenFout } from "../rekenmachine";
import { Invoerveld, type InvoerveldProps } from "./Invoer";
import { Knop } from "./Knop";
import { useImmersieVariant } from "../animaties/immersie";
import { Tip } from "../animaties/premium";

type Basis = Omit<
  InvoerveldProps,
  "type" | "inputMode" | "value" | "defaultValue" | "onChange" | "voorvoegsel" | "nasuffix" | "achtervoegselActie" | "immersiefComponentId" | "min" | "max" | "step"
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
  /** Stap voor pijltoetsen omhoog/omlaag; standaard `1`. */
  stap?: number;
  min?: number;
  max?: number;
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
  /** De stap waarop de waarde moet passen; werkt ook na plakken en met pijltoetsen. */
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
      eenheidSpraak={valuta === "EUR" ? "euro" : valuta}
    />
  );
});

/** Een getalveld (aantal, percentage, koers) met dezelfde NL-normalisatie, zonder valutateken. */
export const Getalveld = forwardRef<HTMLInputElement, GetalveldProps>(function Getalveld(
  { waarde, onWijzig, onGelezen, decimalen = 2, voorvoegsel, nasuffix, eenheid, ...rest },
  ref,
) {
  const delen = eenheid ? eenheidDelen(eenheid) : null;
  const zichtbaarSuffix = nasuffix ?? delen?.nasuffix;
  const spraak = delen?.spraak ?? (typeof zichtbaarSuffix === "string" ? zichtbaarSuffix.trim() : undefined);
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
      nasuffix={zichtbaarSuffix}
      eenheidSpraak={spraak}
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
  eenheidSpraak?: string;
  rekenmachine?: boolean;
  toonContractvorm?: boolean;
  stap?: number;
  min?: number;
  max?: number;
}

/** Zet een vaste-komma-getal (schaal 10_000n uit `leesDecimaal`) terug naar Nederlandse invoertekst. */
function decimaalAlsInvoer(eenheden: bigint, soort: "bedrag" | "getal", maxDecimalen: number, vorigeTekst: string, stap?: number): string {
  const negatief = eenheden < 0n;
  const abs = negatief ? -eenheden : eenheden;
  const tekst = abs.toString().padStart(5, "0");
  const geheel = tekst.slice(0, -4).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  let frac = tekst.slice(-4).replace(/0+$/, "");
  const stapDec = stap !== undefined ? (String(stap).split(".")[1]?.length ?? 0) : 0;
  const vorigeDec = vorigeTekst.includes(",") ? (vorigeTekst.split(",")[1]?.length ?? 0) : 0;
  const minDec = soort === "bedrag" ? Math.min(2, maxDecimalen) : Math.min(maxDecimalen, Math.max(stapDec, vorigeDec));
  frac = frac.slice(0, maxDecimalen).padEnd(minDec, "0");
  return `${negatief && abs > 0n ? "-" : ""}${geheel}${frac.length > 0 ? `,${frac}` : ""}`;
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
    onKeyDown,
    rekenmachine = false,
    toonContractvorm = false,
    stap,
    min,
    max,
    nasuffix,
    voorvoegsel,
    eenheidSpraak,
    "aria-describedby": doorgegevenBeschrijving,
    ...rest
  },
  ref,
) {
  const immersieVariant = useImmersieVariant("bedragveld", rest.immersief);
  const [aangeraakt, setAangeraakt] = useState(false);
  const [rekenOpen, setRekenOpen] = useState(false);
  const [rekenInvoer, setRekenInvoer] = useState("");
  const [rekenFout, setRekenFout] = useState<string | null>(null);
  const [stapTik, setStapTik] = useState<"op" | "neer" | null>(null);
  const invoerRef = useRef<HTMLInputElement | null>(null);
  const volgendeCursor = useRef<number | null>(null);
  const tikWekker = useRef<number | null>(null);
  const rekenId = useId();

  useEffect(
    () => () => {
      if (tikWekker.current !== null) window.clearTimeout(tikWekker.current);
    },
    [],
  );

  useLayoutEffect(() => {
    const pos = volgendeCursor.current;
    if (pos === null) return;
    volgendeCursor.current = null;
    const el = invoerRef.current;
    if (el && document.activeElement === el) {
      try {
        el.setSelectionRange(pos, pos);
      } catch {
        // Sommige testomgevingen ondersteunen setSelectionRange beperkt.
      }
    }
  }, [waarde]);

  const gelezen = waarde.trim() === "" ? null : leesGetal(waarde, decimalen);
  const validatieFout = gelezen?.ok ? controleerBereik(gelezen.waarde, soort, min, max, stap) : null;
  const eigenFout = aangeraakt && gelezen && !gelezen.ok ? foutTekst(gelezen.reden, decimalen, soort) : aangeraakt ? validatieFout : null;

  const rekenvoud = rekenmachine ? (
    <Tip tekst="Rekenmachine" className="inline-flex shrink-0">
      <button
        type="button"
        aria-label="Rekenmachine"
        aria-expanded={rekenOpen}
        aria-controls={`${rekenId}-paneel`}
        onClick={() => {
          setRekenOpen((open) => !open);
          setRekenFout(null);
        }}
        className={`inline-flex size-11 shrink-0 items-center justify-center rounded-r-md border-l border-outline transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-secondary ${
          rekenOpen ? "bg-[var(--immersie-gloed)] text-[var(--immersie-accent-1)]" : "text-on-surface-variant hover:bg-[var(--immersie-gloed)] hover:text-[var(--immersie-accent-1)]"
        }`}
      >
        <Calculator size={16} aria-hidden="true" />
      </button>
    </Tip>
  ) : null;

  // Wanneer `rekenmachine` aan staat, wordt `nasuffix` een samengesteld React-element en valt een tekstuele
  // eenheid (`%`, `uur`) buiten de automatische tekstdetectie van `Invoerveld`. Bewaar de eenheid én meld
  // de rekenmachine in een eigen schermlezerbeschrijving.
  const rekenBeschrijvingTekst = rekenmachine
    ? [
        soort === "getal" ? (eenheidSpraak ?? (typeof nasuffix === "string" ? nasuffix.trim() : "")) : eenheidSpraak && typeof voorvoegsel !== "string" ? eenheidSpraak : "",
        "Rekenmachine beschikbaar",
      ]
        .filter(Boolean)
        .join(", ")
    : eenheidSpraak && soort === "getal" && eenheidSpraak !== nasuffix
      ? eenheidSpraak
      : null;
  const rekenBeschrijvingId = rekenBeschrijvingTekst ? `${rekenId}-reken-eenheid` : null;
  const samengesteldeBeschrijving = [doorgegevenBeschrijving, rekenBeschrijvingId].filter(Boolean).join(" ") || undefined;

  function bijToets(e: KeyboardEvent<HTMLInputElement>) {
    onKeyDown?.(e);
    if (e.defaultPrevented) return;
    if ((e.key !== "ArrowUp" && e.key !== "ArrowDown") || rest.readOnly || rest.disabled) return;
    const genormaliseerd = waarde.trim() === "" ? "" : normaliseerGetalInvoer(waarde, decimalen);
    const gelezenNu = genormaliseerd === "" ? null : leesGetal(genormaliseerd, decimalen);
    if (gelezenNu && !gelezenNu.ok) return;
    const basis = gelezenNu?.ok ? leesDecimaal(gelezenNu.waarde) : (leesDecimaal(String(min ?? 0)) ?? 0n);
    const stapGrootte = leesDecimaal(String(stap ?? 1));
    if (basis === null || stapGrootte === null || stapGrootte <= 0n) return;
    e.preventDefault();
    const richting = e.key === "ArrowUp" ? 1n : -1n;
    let nieuw = basis + richting * stapGrootte;
    if (min !== undefined) {
      const ondergrens = leesDecimaal(String(min));
      if (ondergrens !== null && nieuw < ondergrens) nieuw = ondergrens;
    }
    if (max !== undefined) {
      const bovengrens = leesDecimaal(String(max));
      if (bovengrens !== null && nieuw > bovengrens) nieuw = bovengrens;
    }
    const nieuweTekst = decimaalAlsInvoer(nieuw, soort, decimalen, waarde, stap);
    onWijzig(nieuweTekst);
    onGelezen?.(leesGetal(nieuweTekst, decimalen));
    setStapTik(e.key === "ArrowUp" ? "op" : "neer");
    if (tikWekker.current !== null) window.clearTimeout(tikWekker.current);
    tikWekker.current = window.setTimeout(() => setStapTik(null), 150);
  }

  return (
    <div
      data-getalveld={soort}
      data-immersief={rest.immersief === false ? undefined : (immersieVariant ?? "invoerhulp")}
      data-stap-tik={stapTik ?? undefined}
    >
      <div
        className={`transition-transform duration-150 [.animaties-uit_&]:transition-none ${
          stapTik === "op" ? "-translate-y-px" : stapTik === "neer" ? "translate-y-px" : ""
        }`}
      >
        <Invoerveld
          ref={(el) => {
            invoerRef.current = el;
            if (typeof ref === "function") ref(el);
            else if (ref) ref.current = el;
          }}
          {...rest}
          immersief={false}
          aria-describedby={samengesteldeBeschrijving}
          value={waarde}
          fout={fout ?? eigenFout}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          spellCheck={false}
          voorvoegsel={voorvoegsel}
          nasuffix={
            rekenvoud ? (
              <span className="-mx-3 inline-flex items-center">
                {nasuffix ? (
                  <span className="px-3" aria-hidden={typeof nasuffix === "string" ? true : undefined}>
                    {nasuffix}
                  </span>
                ) : null}
                {rekenvoud}
              </span>
            ) : (
              nasuffix
            )
          }
          onKeyDown={bijToets}
          onChange={(e) => {
            const geformatteerd = formatteerDuizendtallenLive(e.target.value, e.target.selectionStart, waarde);
            volgendeCursor.current = geformatteerd.cursor;
            onWijzig(geformatteerd.tekst);
          }}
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
      </div>
      {rekenBeschrijvingId ? (
        <span id={rekenBeschrijvingId} className="sr-only">
          {rekenBeschrijvingTekst}
        </span>
      ) : null}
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
          <div className="min-w-48 flex-1">
            <Invoerveld
              id={`${rekenId}-invoer`}
              label="Reken uit"
              grootte="compact"
              value={rekenInvoer}
              inputMode="text"
              autoComplete="off"
              placeholder="Bijvoorbeeld 12,50 * 3"
              fout={rekenFout}
              onChange={(e) => {
                setRekenInvoer(e.target.value);
                setRekenFout(null);
              }}
            />
          </div>
          <Knop
            variant="primair"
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
          </Knop>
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
