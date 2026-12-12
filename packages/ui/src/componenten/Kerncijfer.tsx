import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import { useId, type ReactNode } from "react";
import { Statuslabel } from "./Status";

/** Hoe een verandering is: omhoog, omlaag of gelijk. */
export type KerncijferRichting = "op" | "neer" | "gelijk";

export interface KerncijferTrend {
  /** De tekst in het label, bijvoorbeeld "12,4% t.o.v. oktober". De rekenkern levert het getal. */
  tekst: string;
  richting: KerncijferRichting;
  /** Is deze verandering goed (groen), slecht (rood) of neutraal? Een stijgende kostenpost is bijvoorbeeld slecht. */
  beoordeling?: "goed" | "slecht" | "neutraal";
}

export interface KerncijferProps {
  /** Wat het getal is, bijvoorbeeld "Resultaat november". */
  label: string;
  icoon?: ReactNode;
  /** Het getal zelf, meestal een `Bedrag` met variant `kerncijfer`. Dit onderdeel rekent niets uit. */
  waarde: ReactNode;
  /** Een regel eronder: de periode, het aantal facturen, de toelichting. */
  context?: ReactNode;
  trend?: KerncijferTrend;
  /**
   * Een korte lijn rechtsboven met het verloop. Alleen versiering: de waarde en de trend staan al in tekst,
   * dus de lijn is `aria-hidden`. Minstens twee eindige getallen, anders staat er niets. De getallen bepalen alleen de
   * hoogte van de lijn: geef nooit een som of afgeronde waarde door die ergens als bedrag wordt getoond.
   */
  reeks?: readonly number[];
  /** Maakt het kerncijfer een link naar het scherm erachter. Alleen een interne route (`hrefVoor(...)`, `#/…`): geef nooit tekst uit gegevens of van de gebruiker door. */
  href?: string;
  /**
   * `tegel` (standaard) voor een rij kerncijfers; `compact` voor een smalle horizontale samenvattingsstrook boven
   * rapporten; `hero` voor het ene getal bovenaan een scherm: groter getal, ruimere kaart met de gloed van het thema,
   * en ruimte voor `onder` (bijvoorbeeld een `Trendlijn` en een link). Een hero is nooit zelf een link: de links staan
   * in `onder`, zodat de lijn en de tabel ernaast bedienbaar blijven.
   */
  formaat?: "tegel" | "hero" | "compact";
  /** Inhoud onder het getal, alleen bij `formaat="hero"`. */
  onder?: ReactNode;
  /** Optionele besturing rechtsboven naast de kop en het bedrag, alleen bij `formaat="hero"`. */
  kopActie?: ReactNode;
  /** Kopniveau van het label. Standaard is een hero een `h2` en een tegel geen kop; geef `3` in een raster van kaarten met koppen. */
  niveau?: 2 | 3;
  className?: string;
}

const TOON = { goed: "succes", slecht: "kritiek", neutraal: "neutraal" } as const;
const ICOON = { op: ArrowUpRight, neer: ArrowDownRight, gelijk: Minus } as const;

/** De lijn door de punten, in een vak van 92 bij 34; hoogste waarde bovenaan. */
function lijn(reeks: readonly number[]): string {
  const min = Math.min(...reeks);
  const max = Math.max(...reeks);
  const span = max - min || 1;
  return reeks
    .map((v, i) => `${i === 0 ? "M" : "L"}${((i / (reeks.length - 1)) * 92).toFixed(1)} ${(30 - ((v - min) / span) * 26).toFixed(1)}`)
    .join(" ");
}

/**
 * Kerncijfer: één getal dat telt, met label, verandering en een korte lijn. Voor het dashboard en de bovenkant van
 * lijstschermen. De kaart is vlak (dunne rand, geen schaduw) en gebruikt het gewone lettertype met tabelcijfers.
 */
export function Kerncijfer({ label, icoon, waarde, context, trend, reeks, href, formaat = "tegel", onder, kopActie, niveau, className = "" }: KerncijferProps) {
  const hero = formaat === "hero";
  const compact = formaat === "compact";
  // Een hero is een eigen blok op de pagina en krijgt een kop; een tegel in een rij is een getal met een label.
  const Label = niveau === 3 ? "h3" : niveau === 2 || hero ? "h2" : "p";
  const labelId = useId();
  const TrendIcoon = trend ? ICOON[trend.richting] : null;
  const punten = !compact && reeks && reeks.length >= 2 && reeks.every(Number.isFinite) ? reeks : null;
  const reeksGrafiek = punten ? (
    <svg
      aria-hidden="true"
      data-kerncijfer-reeks=""
      data-vector-indicator="kerncijfer"
      data-vector-grafiek="reeks"
      viewBox="0 0 92 34"
      className="pointer-events-none h-8 w-[5.75rem] shrink-0 text-primary-container"
      fill="none"
    >
      <path
        d={lijn(punten)}
        data-vector-lijn=""
        data-toon="primair"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  ) : null;
  const kopBlok = compact ? (
    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
      <Label id={labelId} className="flex min-w-0 items-center gap-1.5 break-words text-body-sm font-medium text-on-surface-variant">
        {icoon ? (
          <span aria-hidden="true" className="inline-flex shrink-0 text-on-surface-variant">
            {icoon}
          </span>
        ) : null}
        <span>{label}</span>
      </Label>
      <div className="shrink-0 text-title-md font-semibold tabular-nums text-on-surface">{waarde}</div>
    </div>
  ) : (
    <>
      <div className="flex items-start justify-between gap-2">
        <Label id={labelId} className={`flex min-w-0 items-center gap-1.5 font-medium text-on-surface-variant ${hero ? "text-body-lg" : "text-body-md"}`}>
          {icoon ? (
            <span aria-hidden="true" className="inline-flex shrink-0 text-on-surface-variant">
              {icoon}
            </span>
          ) : null}
          <span className="min-w-0">{label}</span>
        </Label>
        {reeksGrafiek}
      </div>
      <div className={hero ? "kerncijfer-hero-waarde mt-1 text-on-surface" : "mt-1 text-numeric-stat text-on-surface"}>{waarde}</div>
      {trend || context ? (
        <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-body-md text-on-surface-variant">
          {trend && TrendIcoon ? (
            <Statuslabel toon={TOON[trend.beoordeling ?? "neutraal"]} icoon={<TrendIcoon size={14} />}>
              {trend.tekst}
            </Statuslabel>
          ) : null}
          {context ? <span>{context}</span> : null}
        </div>
      ) : null}
    </>
  );
  const inhoud = (
    <>
      {hero && kopActie ? (
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 flex-[1_1_14rem]">{kopBlok}</div>
          <div className="shrink-0">{kopActie}</div>
        </div>
      ) : (
        kopBlok
      )}
      {hero && onder ? <div className="mt-4">{onder}</div> : null}
    </>
  );
  const klassen = hero
    ? `kerncijfer-hero relative block rounded-2xl border border-outline-variant/70 p-5 sm:p-6 ${className}`.trim()
    : compact
      ? `relative block rounded-lg border border-outline-variant bg-surface-container-lowest px-3.5 py-2 ${className}`.trim()
      : `relative block rounded-lg border border-outline-variant bg-surface-container-lowest p-4 ${className}`.trim();
  return href && !hero ? (
    <a data-kerncijfer="tegel" href={href} aria-labelledby={labelId} className={`${klassen} transition-colors duration-150 hover:border-outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary`}>
      {inhoud}
    </a>
  ) : (
    <article data-kerncijfer={formaat} data-kaart="" aria-labelledby={labelId} className={klassen}>
      {inhoud}
    </article>
  );
}

/** Een rij kerncijfers: vier naast elkaar in een brede houder, twee in een smalle, één op een telefoon. */
export function Kerncijfers({ children, label, className = "" }: { children: ReactNode; label: string; className?: string }) {
  const verbergAfdruk = /\bprint:hidden\b/.test(className);
  return (
    <section aria-label={label} data-kerncijferstrook="" className={`@container${verbergAfdruk ? " print:hidden" : ""}`}>
      <div data-kerncijferstrook-raster="" className={`grid gap-3 @[32rem]:grid-cols-2 @[60rem]:grid-cols-4 ${className}`.trim()}>
        {children}
      </div>
    </section>
  );
}
