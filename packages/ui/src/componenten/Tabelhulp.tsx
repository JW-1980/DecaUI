import { ArrowDown, ArrowUp, ArrowUpDown, Columns3, Download, Filter, Printer, Search as SearchIcon, SearchX } from "lucide-react";
import { useCallback, useEffect, useId, useMemo, useState, type ReactNode, type ThHTMLAttributes } from "react";
import { filterOpTekst, sorteerRijen, type SorteerRichting, type SorteerType, type SorteerWaarde } from "../sortering";
import { Keuzelijst } from "./Invoer";
import { Knop } from "./Knop";
import { LegeToestand } from "./Toestanden";

/** Gedeeld patroon voor sorteerbare en filterbare tabellen (besluit K12-1, UI-T1, UI-T2). */

export interface KolomDefinitie<T> {
  waarde: (rij: T) => SorteerWaarde;
  /** Standaard `tekst`. Bedragen blijven decimale tekst uit de kern en worden exact vergeleken. */
  type?: SorteerType;
}

export interface SorteerStaat {
  kolom: string;
  richting: SorteerRichting;
}

export interface SorteerKopProps {
  /** `null` = deze kolom is niet gesorteerd. */
  richting: SorteerRichting | null;
  onSorteer: () => void;
}

/**
 * Alleen de sorteerstand van een tabel, los van de rijen (UI-T1-REST). Voor een hiërarchische staat
 * (balans, winst-en-verliesrekening, btw-rubrieken) waar één kolomkop meerdere groepen bestuurt:
 * `sorteer(rijen)` sorteert de rijen van één groep, zodat elke groep haar eigen rijen houdt en
 * subtotalen, totalen en voetrijen (die niet door `sorteer` gaan) op hun vaste plaats blijven.
 * Klikken (of Enter/spatie op de kolomknop) gaat van geen via oplopend naar aflopend en terug.
 * Met `onWijzig` kan de aanroeper de stand bewaren (bijvoorbeeld in de URL).
 */
export function useSorteerStaat<T>(
  kolommen: Readonly<Record<string, KolomDefinitie<T>>>,
  begin: SorteerStaat | null = null,
  onWijzig?: (staat: SorteerStaat | null) => void,
) {
  const [staat, setStaat] = useState<SorteerStaat | null>(begin);
  useEffect(() => {
    onWijzig?.(staat);
    // Alleen de stand is een reden om de bewaarfunctie aan te roepen.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [staat]);
  const def = staat ? kolommen[staat.kolom] : undefined;
  const sorteer = useCallback(
    (rijen: readonly T[]): T[] => (staat && def ? sorteerRijen(rijen, def.waarde, def.type ?? "tekst", staat.richting) : [...rijen]),
    // `kolommen` is per render een nieuw object; de definitie is functioneel gelijk.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [staat],
  );
  const kop = useCallback(
    (kolom: string): SorteerKopProps => ({
      richting: staat?.kolom === kolom ? staat.richting : null,
      onSorteer: () =>
        setStaat((huidig) =>
          huidig?.kolom !== kolom
            ? { kolom, richting: "oplopend" }
            : huidig.richting === "oplopend"
              ? { kolom, richting: "aflopend" }
              : null,
        ),
    }),
    [staat],
  );
  return { staat, kop, sorteer, zetStaat: setStaat };
}

/**
 * Sortering van een platte tabel: klikken (of Enter/spatie op de kolomknop) gaat van geen via
 * oplopend naar aflopend en weer terug naar de oorspronkelijke volgorde.
 */
export function useTabelSortering<T>(
  rijen: readonly T[],
  kolommen: Readonly<Record<string, KolomDefinitie<T>>>,
  begin: SorteerStaat | null = null,
  onWijzig?: (staat: SorteerStaat | null) => void,
) {
  const { staat, kop, sorteer, zetStaat } = useSorteerStaat(kolommen, begin, onWijzig);
  const gesorteerd = useMemo(() => sorteer(rijen), [rijen, sorteer]);
  return { rijen: gesorteerd, kop, staat, zetStaat };
}

const KOP = "border-b border-outline-variant px-3 py-2 text-label-md text-on-surface";

const ARIA: Record<SorteerRichting, "ascending" | "descending"> = { oplopend: "ascending", aflopend: "descending" };
const LABEL: Record<SorteerRichting, string> = { oplopend: "oplopend", aflopend: "aflopend" };

/**
 * Kolomkop als knop met `aria-sort` (oplopend, aflopend of geen). Het pictogram is decoratief; de
 * richting staat ook in tekst voor schermlezers. Bij afdrukken verdwijnt het pictogram.
 */
export function SorteerKop({
  richting,
  onSorteer,
  bedrag = false,
  className = "",
  children,
  ...props
}: SorteerKopProps & { bedrag?: boolean; children?: ReactNode } & Omit<ThHTMLAttributes<HTMLTableCellElement>, "children">) {
  const Pijl = richting === "oplopend" ? ArrowUp : richting === "aflopend" ? ArrowDown : ArrowUpDown;
  return (
    <th
      scope="col"
      aria-sort={richting ? ARIA[richting] : "none"}
      data-gesorteerd={richting ? "" : undefined}
      className={`${KOP} ${bedrag ? "text-right" : "text-left"} ${richting ? "border-b-2 border-b-primary bg-surface-container-low" : ""} ${className}`.trim()}
      {...props}
    >
      <button
        type="button"
        onClick={onSorteer}
        className={`inline-flex min-h-11 items-center gap-1 rounded-sm font-[inherit] text-[length:inherit] hover:text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${bedrag ? "flex-row-reverse" : ""}`}
      >
        <span>{children}</span>
        <Pijl size={14} aria-hidden="true" className={`shrink-0 print:hidden ${richting ? "text-primary" : "opacity-50"}`} />
        {richting ? <span className="sr-only">{`, ${LABEL[richting]} gesorteerd`}</span> : null}
      </button>
    </th>
  );
}

export interface TabelWerkbalkProps {
  /**
   * Het zoekveld dat altijd op de ene regel van de filterbalk staat (PODIUMNEXT-1, stijlgids §8 recept B). Met een
   * zoekveld heet de knop voor de overige filters *Meer filters*.
   */
  zoek?: ReactNode;
  /** Het filterpaneel; standaard dicht (compacte filters, besluit operator 28-10-2026). Zonder filters geen filterknop. */
  filters?: ReactNode;
  /** Aantal actieve filters, getoond op de knop. */
  actieveFilters?: number;
  /** Zet een afdrukknop in de balk (standaard aan). */
  afdrukken?: boolean;
  /** Extra acties rechts naast Afdrukken. */
  acties?: ReactNode;
  /** Een exportactie (bijvoorbeeld CSV) in de balk. */
  onExporteren?: () => void;
  exporteerLabel?: string;
  /** Een kolomkeuze-knop met hetzelfde uiterlijk als Filters; de inhoud komt in een uitklappaneel. */
  kolomkeuze?: ReactNode;
  kolomkeuzeLabel?: string;
  className?: string;
}

/** Werkbalk boven een tabel: Filters (dicht), Kolommen, Exporteren en Afdrukken. Zelf verborgen bij afdrukken. */
export function TabelWerkbalk({
  zoek,
  filters,
  actieveFilters = 0,
  afdrukken = true,
  acties,
  onExporteren,
  exporteerLabel = "Exporteren",
  kolomkeuze,
  kolomkeuzeLabel = "Kolommen",
  className = "",
}: TabelWerkbalkProps) {
  const [open, setOpen] = useState(false);
  const [kolommenOpen, setKolommenOpen] = useState(false);
  const paneelId = useId();
  const kolommenId = useId();
  if (!zoek && !filters && !afdrukken && !acties && !onExporteren && !kolomkeuze) return null;
  const filterLabel = zoek ? "Meer filters" : "Filters";
  return (
    <div data-tabel-filterbalk="" className={`mb-2 print:hidden ${className}`.trim()}>
      <div className="flex flex-wrap items-center gap-2">
        {zoek}
        {filters ? (
          <Knop
            variant="secundair"
            icoon={<Filter size={16} />}
            aria-expanded={open}
            aria-controls={paneelId}
            onClick={() => setOpen((o) => !o)}
          >
            {actieveFilters > 0 ? `${filterLabel} (${actieveFilters})` : filterLabel}
          </Knop>
        ) : null}
        {kolomkeuze ? (
          <Knop
            variant="secundair"
            icoon={<Columns3 size={16} />}
            aria-expanded={kolommenOpen}
            aria-controls={kolommenId}
            onClick={() => setKolommenOpen((o) => !o)}
          >
            {kolomkeuzeLabel}
          </Knop>
        ) : null}
        <div className="ml-auto flex flex-wrap items-center gap-2">
          {acties}
          {onExporteren ? (
            <Knop variant="tekst" icoon={<Download size={16} />} onClick={onExporteren}>
              {exporteerLabel}
            </Knop>
          ) : null}
          {afdrukken ? (
            <Knop variant="tekst" icoon={<Printer size={16} />} onClick={() => window.print()}>
              Afdrukken
            </Knop>
          ) : null}
        </div>
      </div>
      {filters ? (
        <div
          id={paneelId}
          hidden={!open}
          className="mt-2 flex flex-wrap items-end gap-3 rounded-md border border-outline-variant bg-surface-container-low p-3"
        >
          {filters}
        </div>
      ) : null}
      {kolomkeuze ? (
        <div
          id={kolommenId}
          hidden={!kolommenOpen}
          className="mt-2 rounded-md border border-outline-variant bg-surface-container-low p-3"
        >
          {kolomkeuze}
        </div>
      ) : null}
    </div>
  );
}

/** Lege toestand voor een tabel waar de filters niets van overlaten. */
export function TabelGeenResultaat({
  onWis,
  filters,
}: {
  onWis: () => void;
  /** De actieve filters, zodat de gebruiker ziet wat de tabel leegmaakt. */
  filters?: readonly { label: string; waarde: string }[];
}) {
  return (
    <div>
      {filters && filters.length > 0 ? (
        <ul aria-label="Actieve filters" className="mb-2 flex flex-wrap gap-2">
          {filters.map((f) => (
            <li key={`${f.label}-${f.waarde}`} className="rounded-md border border-outline-variant bg-surface-container-low px-2 py-1 text-body-sm text-on-surface">
              <span className="text-on-surface-variant">{f.label}: </span>
              {f.waarde}
            </li>
          ))}
        </ul>
      ) : null}
      <LegeToestand
        icoon={<SearchX size={22} />}
        titel="Geen rijen gevonden"
        actie={
          <Knop variant="secundair" onClick={onWis}>
            Filters wissen
          </Knop>
        }
      >
        Pas de filters aan of wis ze.
      </LegeToestand>
    </div>
  );
}

export interface SorteerbaarWeergave<T> {
  rijen: T[];
  kop: (kolom: string) => SorteerKopProps;
  /** De huidige sorteerstand; `null` = oorspronkelijke volgorde. */
  staat: SorteerStaat | null;
  /** Zet de sorteerstand, bijvoorbeeld vanuit `SorteerKeuze` op telefoonbreedte. */
  zetSortering: (staat: SorteerStaat | null) => void;
}

/**
 * Zichtbare sorteerbediening voor `Tabel variant="kaarten"` (prop `sorteerKeuze`): op telefoonbreedte is de kopregel
 * met de sorteerknoppen verborgen, dus kiest de gebruiker hier kolom en richting. Gebruikt de standaard `Keuzelijst`.
 */
export function SorteerKeuze({
  kolommen,
  staat,
  onWijzig,
  label = "Sorteren",
  standaardLabel = "Standaardvolgorde",
}: {
  /** De sorteerbare kolommen met hun zichtbare naam, in de volgorde van de tabel. */
  kolommen: ReadonlyArray<{ id: string; label: string }>;
  staat: SorteerStaat | null;
  onWijzig: (staat: SorteerStaat | null) => void;
  label?: string;
  standaardLabel?: string;
}) {
  return (
    <Keuzelijst
      label={label}
      value={staat ? `${staat.kolom}:${staat.richting}` : ""}
      onChange={(e) => {
        const [kolom, richting] = e.target.value.split(":");
        onWijzig(e.target.value === "" || !kolom ? null : { kolom, richting: richting === "aflopend" ? "aflopend" : "oplopend" });
      }}
      opties={[
        { waarde: "", label: standaardLabel },
        ...kolommen.flatMap((k) => [
          { waarde: `${k.id}:oplopend`, label: `${k.label} oplopend` },
          { waarde: `${k.id}:aflopend`, label: `${k.label} aflopend` },
        ]),
      ]}
    />
  );
}

/** Leest `?<sleutel>=kolom:richting`; ongeldige waarden negeren. */
export function leesSorteerUrl<T>(sleutel: string, kolommen: Readonly<Record<string, KolomDefinitie<T>>>): SorteerStaat | null {
  if (typeof window === "undefined") return null;
  const waarde = new URLSearchParams(window.location.search).get(sleutel);
  if (!waarde) return null;
  const [kolom, richting] = waarde.split(":");
  if (!kolom || (richting !== "oplopend" && richting !== "aflopend") || !kolommen[kolom]) return null;
  return { kolom, richting };
}

/** Schrijft de sorteerstand naar de URL zonder een nieuwe historie-entry te maken. */
export function schrijfSorteerUrl(sleutel: string, staat: SorteerStaat | null): void {
  if (typeof window === "undefined") return;
  const url = new URL(window.location.href);
  if (staat) url.searchParams.set(sleutel, `${staat.kolom}:${staat.richting}`);
  else url.searchParams.delete(sleutel);
  window.history.replaceState(window.history.state, "", `${url.pathname}${url.search}${url.hash}`);
}

/**
 * Hangt sortering en (optioneel) een zoekfilter aan één tabel, zodat het in een voorwaardelijke
 * tak kan staan waar een hook niet mag. Het zoekfilter zit achter de filterknop (standaard dicht).
 * Zonder `zoek` verschijnt er geen werkbalk. Heeft het filter alles weggehaald, dan komt de lege
 * toestand in de plaats van de tabel.
 */
export function Sorteerbaar<T>({
  rijen,
  kolommen,
  begin = null,
  zoek,
  zoekLabel = "Zoeken in de tabel",
  filters,
  actieveFilters,
  afdrukken = false,
  onExporteren,
  exporteerLabel,
  kolomkeuze,
  leeg,
  urlSleutel,
  children,
}: {
  rijen: readonly T[];
  kolommen: Readonly<Record<string, KolomDefinitie<T>>>;
  begin?: SorteerStaat | null;
  /** De teksten per rij waarin het zoekveld zoekt. */
  zoek?: (rij: T) => ReadonlyArray<string | number | null | undefined>;
  zoekLabel?: string;
  /** Eigen filtervelden; ze verschijnen in hetzelfde uitklapbare paneel als het zoekveld. */
  filters?: ReactNode;
  /** Aantal actieve eigen filters, getoond op de knop. */
  actieveFilters?: number;
  afdrukken?: boolean;
  /** Een exportactie in de werkbalk. */
  onExporteren?: () => void;
  exporteerLabel?: string;
  /** Een kolomkeuze-knop naast Filters. */
  kolomkeuze?: ReactNode;
  /** Eigen lege toestand; krijgt de zoekterm en een functie om die te wissen. */
  leeg?: (context: { term: string; wis: () => void }) => ReactNode;
  /** Bewaart de sorteerstand in de URL onder deze parametersleutel (bijvoorbeeld `sorteer`). */
  urlSleutel?: string;
  children: (weergave: SorteerbaarWeergave<T>) => ReactNode;
}) {
  const [term, setTerm] = useState("");
  const start = useMemo(
    () => (urlSleutel ? (leesSorteerUrl(urlSleutel, kolommen) ?? begin) : begin),
    // Alleen de eerste render lezen; daarna is de staat van de gebruiker leidend.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );
  const gefilterd = useMemo(
    () => (zoek && term.trim() !== "" ? filterOpTekst(rijen, term, zoek) : rijen),
    // `zoek` is per render een nieuwe functie; de uitkomst hangt alleen van rijen en term af.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [rijen, term],
  );
  const bewaar = useCallback(
    (staat: SorteerStaat | null) => {
      if (urlSleutel) schrijfSorteerUrl(urlSleutel, staat);
    },
    [urlSleutel],
  );
  const s = useTabelSortering(gefilterd, kolommen, start, bewaar);
  const zoekId = useId();
  const leegGefilterd = rijen.length > 0 && gefilterd.length === 0;
  // PODIUMNEXT-1 (stijlgids §8 recept B): het zoekveld staat altijd op de filterregel; de eigen filtervelden
  // staan achter *Meer filters*.
  const zoekveld = zoek ? (
    <div data-immersief="zoekveld" className="relative min-w-0 flex-1 basis-56 sm:max-w-[26rem]">
      <SearchIcon size={16} aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-on-surface-variant" />
      <input
        id={zoekId}
        type="search"
        value={term}
        aria-label={zoekLabel}
        placeholder={zoekLabel}
        onChange={(e) => setTerm(e.target.value)}
        className="min-h-11 w-full rounded-[var(--pn-r-m,0.375rem)] border border-outline bg-surface-container-lowest pr-3 pl-9 text-body-md text-on-surface placeholder:text-placeholder focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
      />
    </div>
  ) : null;
  return (
    <>
      {zoekveld || filters || afdrukken || onExporteren || kolomkeuze ? (
        <TabelWerkbalk
          afdrukken={afdrukken}
          actieveFilters={actieveFilters ?? 0}
          zoek={zoekveld ?? undefined}
          filters={filters}
          onExporteren={onExporteren}
          exporteerLabel={exporteerLabel}
          kolomkeuze={kolomkeuze}
        />
      ) : null}
      {leegGefilterd
        ? leeg
          ? leeg({ term, wis: () => setTerm("") })
          : <TabelGeenResultaat onWis={() => setTerm("")} filters={term.trim() === "" ? undefined : [{ label: "Zoeken", waarde: term }]} />
        : children({ rijen: s.rijen, kop: s.kop, staat: s.staat, zetSortering: s.zetStaat })}
    </>
  );
}
