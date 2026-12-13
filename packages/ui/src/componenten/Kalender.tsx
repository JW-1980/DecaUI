import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { dagenInMaand } from "../datum-invoer";
import { useWisselAnimatie, WISSEL_FRAMES } from "../animaties/hooks";

/**
 * Kalender (catalogus `kalender`, besluiten STITCH-CATALOGUS-2 en KEUZE-1-C8): een maandraster om een
 * dag te kiezen, met roosternavigatie volgens het WAI-ARIA-patroon *Date Picker Dialog*: pijltjes per
 * dag en week, Home en End naar het begin en eind van de week, Page Up en Page Down per maand (met Shift
 * per jaar), Enter of spatie kiest. Eén tabstop in het raster (roving tabindex). Weken beginnen op
 * maandag; namen in nl-NL. Rekent op ISO-tekst en `Date.UTC` (geen lokale tijdzone, ADR-0005).
 * Standaardvariant *Gekozen dag groeit in* (keuze.json): de keuze verschijnt in de cel in 160 ms.
 */

interface Delen {
  j: number;
  m: number;
  d: number;
}

function delen(iso: string): Delen | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return null;
  const j = Number(m[1]);
  const mnd = Number(m[2]);
  const d = Number(m[3]);
  if (mnd < 1 || mnd > 12 || d < 1 || d > dagenInMaand(j, mnd)) return null;
  return { j, m: mnd, d };
}

function iso(j: number, m: number, d: number): string {
  return `${String(j).padStart(4, "0")}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

const DAG_MS = 86_400_000;

function epoch(p: Delen): number {
  return Date.UTC(p.j, p.m - 1, p.d) / DAG_MS;
}

function uitEpoch(dagen: number): string {
  const t = new Date(dagen * DAG_MS);
  return iso(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate());
}

/** Weekdag met maandag = 0 … zondag = 6. */
export function weekdagVan(datum: string): number {
  const p = delen(datum);
  if (!p) throw new Error(`Ongeldige ISO-datum: ${datum}`);
  return (new Date(epoch(p) * DAG_MS).getUTCDay() + 6) % 7;
}

/** Verschuift een ISO-datum met een aantal dagen. */
export function verschuifDagen(datum: string, dagen: number): string {
  const p = delen(datum);
  if (!p) throw new Error(`Ongeldige ISO-datum: ${datum}`);
  return uitEpoch(epoch(p) + dagen);
}

/** Verschuift met maanden; de dag wordt begrensd op de laatste dag van de doelmaand (31-01 + 1 = 28/29-02). */
export function verschuifMaanden(datum: string, maanden: number): string {
  const p = delen(datum);
  if (!p) throw new Error(`Ongeldige ISO-datum: ${datum}`);
  const totaal = p.j * 12 + (p.m - 1) + maanden;
  const j = Math.floor(totaal / 12);
  const m = (totaal % 12) + 1;
  return iso(j, m, Math.min(p.d, dagenInMaand(j, m)));
}

/** ISO-weeknummer (week met de eerste donderdag is week 1). */
export function isoWeeknummer(datum: string): number {
  const p = delen(datum);
  if (!p) throw new Error(`Ongeldige ISO-datum: ${datum}`);
  const donderdag = epoch(p) - weekdagVan(datum) + 3;
  const jaar = new Date(donderdag * DAG_MS).getUTCFullYear();
  const eersteJan = Date.UTC(jaar, 0, 1) / DAG_MS;
  return Math.floor((donderdag - eersteJan) / 7) + 1;
}

/** Vandaag in Europe/Amsterdam als ISO-datum. */
export function vandaagIso(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Amsterdam", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}

const maandFormaat = new Intl.DateTimeFormat("nl-NL", { month: "long", year: "numeric", timeZone: "UTC" });
const dagFormaat = new Intl.DateTimeFormat("nl-NL", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** `maandag 23 november 2026`. */
export function datumVoluit(datum: string): string {
  const p = delen(datum);
  return p ? dagFormaat.format(new Date(epoch(p) * DAG_MS)) : datum;
}

function maandTitel(j: number, m: number): string {
  return maandFormaat.format(new Date(Date.UTC(j, m - 1, 1)));
}

function titelVan(datum: string): string {
  const p = delen(datum);
  return p ? maandTitel(p.j, p.m) : datum;
}

const WEEKDAGEN: readonly [string, string][] = [
  ["ma", "maandag"],
  ["di", "dinsdag"],
  ["wo", "woensdag"],
  ["do", "donderdag"],
  ["vr", "vrijdag"],
  ["za", "zaterdag"],
  ["zo", "zondag"],
];

function binnen(datum: string, min?: string, max?: string): boolean {
  return (min === undefined || datum >= min) && (max === undefined || datum <= max);
}

export interface KalenderProps {
  /** Gekozen dag als ISO-datum; `null` als er niets is gekozen. */
  waarde: string | null;
  onKies: (iso: string) => void;
  /** ISO-grenzen; dagen erbuiten dragen `aria-disabled` en zijn niet te kiezen. */
  min?: string;
  max?: string;
  /** Omschrijvingen per ISO-datum; een stip in de cel en altijd in de toegankelijke naam. */
  termijnen?: Readonly<Record<string, readonly string[]>>;
  weeknummers?: boolean;
  /** ISO-datum van vandaag; standaard vandaag in Europe/Amsterdam. */
  vandaag?: string;
  /** Toegankelijke naam van het raster, naast de maandtitel. */
  label?: string;
  /** Zet bij het tonen de focus op de actieve dag (in de datumkiezer-dialoog). */
  autoFocus?: boolean;
  className?: string;
}

export function Kalender({ waarde, onKies, min, max, termijnen, weeknummers = false, vandaag, label = "Kalender", autoFocus = false, className = "" }: KalenderProps) {
  const id = useId();
  const vandaagWaarde = vandaag ?? vandaagIso();
  const begin = (waarde && delen(waarde) ? waarde : null) ?? vandaagWaarde;
  const [focusDag, setFocusDag] = useState(begin);
  const moetFocus = useRef(autoFocus);
  const raster = useRef<HTMLTableElement>(null);

  // Een nieuwe waarde van buiten verplaatst de actieve dag (afgeleide toestand tijdens het renderen).
  const [vorigeWaarde, setVorigeWaarde] = useState(waarde);
  if (waarde !== vorigeWaarde) {
    setVorigeWaarde(waarde);
    if (waarde && delen(waarde)) setFocusDag(waarde);
  }

  useEffect(() => {
    if (!moetFocus.current) return;
    moetFocus.current = false;
    raster.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus();
  }, [focusDag]);

  const p = delen(focusDag) ?? (delen(vandaagWaarde) as Delen);
  // Datumkiezer schuift maand (ANIMATIES-FO §7.1 #72): de dagen schuiven in vanuit de richting van de wissel.
  const maandRef = useWisselAnimatie<HTMLTableSectionElement, number>(p.j * 12 + p.m, (vorig, nu) => WISSEL_FRAMES.schuiven(nu - vorig));
  const eersteWeekdag = weekdagVan(iso(p.j, p.m, 1));
  const aantal = dagenInMaand(p.j, p.m);
  const cellen: (string | null)[] = [...Array<null>(eersteWeekdag).fill(null), ...Array.from({ length: aantal }, (_, i) => iso(p.j, p.m, i + 1))];
  while (cellen.length % 7 !== 0) cellen.push(null);
  const weken: (string | null)[][] = [];
  for (let i = 0; i < cellen.length; i += 7) weken.push(cellen.slice(i, i + 7));

  const ga = (nieuw: string, focus = true) => {
    moetFocus.current = focus;
    setFocusDag(nieuw);
  };
  const vorigeMaand = verschuifMaanden(focusDag, -1);
  const volgendeMaand = verschuifMaanden(focusDag, 1);

  const opToets = (e: KeyboardEvent<HTMLTableElement>) => {
    let nieuw: string;
    switch (e.key) {
      case "ArrowLeft":
        nieuw = verschuifDagen(focusDag, -1);
        break;
      case "ArrowRight":
        nieuw = verschuifDagen(focusDag, 1);
        break;
      case "ArrowUp":
        nieuw = verschuifDagen(focusDag, -7);
        break;
      case "ArrowDown":
        nieuw = verschuifDagen(focusDag, 7);
        break;
      case "Home":
        nieuw = verschuifDagen(focusDag, -weekdagVan(focusDag));
        break;
      case "End":
        nieuw = verschuifDagen(focusDag, 6 - weekdagVan(focusDag));
        break;
      case "PageUp":
        nieuw = verschuifMaanden(focusDag, e.shiftKey ? -12 : -1);
        break;
      case "PageDown":
        nieuw = verschuifMaanden(focusDag, e.shiftKey ? 12 : 1);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        if (binnen(focusDag, min, max)) onKies(focusDag);
        return;
      default:
        return;
    }
    e.preventDefault();
    ga(nieuw);
  };

  const navKnop =
    "grid size-11 place-items-center rounded-md text-on-surface hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-secondary";

  return (
    <div className={`w-full max-w-sm min-w-0 ${className}`} data-immersief="selecteren">
      <div className="mb-1 flex items-center justify-between gap-2">
        <button type="button" data-kalender-nav="" className={navKnop} aria-label={`Vorige maand, ${titelVan(vorigeMaand)}`} onClick={() => ga(vorigeMaand, false)}>
          <ChevronLeft size={18} aria-hidden="true" />
        </button>
        <p id={`${id}-titel`} aria-live="polite" className="m-0 text-title-sm font-semibold text-on-surface first-letter:uppercase">
          {maandTitel(p.j, p.m)}
        </p>
        <button type="button" data-kalender-nav="" className={navKnop} aria-label={`Volgende maand, ${titelVan(volgendeMaand)}`} onClick={() => ga(volgendeMaand, false)}>
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </div>
      <table ref={raster} role="grid" aria-labelledby={`${id}-label ${id}-titel`} className="w-full table-fixed border-collapse text-center" onKeyDown={opToets}>
        <caption id={`${id}-label`} className="sr-only">
          {label}
        </caption>
        <thead>
          <tr>
            {weeknummers ? (
              <th scope="col" abbr="Weeknummer" className="w-8 pb-1 text-label-sm font-normal text-on-surface-variant">
                wk
              </th>
            ) : null}
            {WEEKDAGEN.map(([kort, lang]) => (
              <th key={kort} scope="col" abbr={lang} className="pb-1 text-label-sm font-normal text-on-surface-variant">
                {kort}
              </th>
            ))}
          </tr>
        </thead>
        <tbody ref={maandRef}>
          {weken.map((week, w) => {
            const eerste = week.find((d): d is string => d !== null) as string;
            return (
              <tr key={w}>
                {weeknummers ? (
                  <th scope="row" className="text-label-sm font-normal text-on-surface-variant">
                    {isoWeeknummer(eerste)}
                  </th>
                ) : null}
                {week.map((dag, i) => {
                  if (dag === null) return <td key={`leeg-${i}`} role="gridcell" aria-hidden="true" />;
                  const gekozen = dag === waarde;
                  const toegestaan = binnen(dag, min, max);
                  const lijst = termijnen?.[dag] ?? [];
                  const naam = [datumVoluit(dag), dag === vandaagWaarde ? "vandaag" : null, lijst.length ? `${lijst.length === 1 ? "1 termijn" : `${lijst.length} termijnen`}: ${lijst.join(", ")}` : null]
                    .filter(Boolean)
                    .join(", ");
                  return (
                    <td
                      key={dag}
                      role="gridcell"
                      tabIndex={dag === focusDag ? 0 : -1}
                      aria-selected={gekozen}
                      aria-disabled={toegestaan ? undefined : true}
                      aria-current={dag === vandaagWaarde ? "date" : undefined}
                      aria-label={naam}
                      data-datum={dag}
                      onClick={() => {
                        moetFocus.current = true;
                        setFocusDag(dag);
                        if (toegestaan) onKies(dag);
                      }}
                      className={`relative h-11 p-0 align-middle text-body-md focus-visible:outline-none ${toegestaan ? "cursor-pointer" : "cursor-not-allowed text-on-disabled"} [&:focus-visible>span]:outline-2 [&:focus-visible>span]:outline-offset-1 [&:focus-visible>span]:outline-secondary`}
                    >
                      <span
                        aria-hidden="true"
                        data-kalender-dag=""
                        className={`relative mx-auto grid size-10 place-items-center rounded-full ${
                          dag === vandaagWaarde && !gekozen ? "border border-primary" : ""
                        } ${toegestaan && !gekozen ? "hover:bg-surface-container" : ""}`}
                      >
                        {gekozen ? <span key={dag} className="anim-dag-gekozen absolute inset-0 rounded-full bg-primary" /> : null}
                        <span className={`relative ${gekozen ? "font-semibold text-on-primary" : ""}`}>{Number(dag.slice(8))}</span>
                        {lijst.length ? <span className={`absolute bottom-1 size-1 rounded-full ${gekozen ? "bg-on-primary" : "bg-primary"}`} /> : null}
                      </span>
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
