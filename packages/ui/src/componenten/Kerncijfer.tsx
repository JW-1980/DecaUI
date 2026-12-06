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
   * `tegel` (standaard) voor een rij kerncijfers; `hero` voor het ene getal bovenaan een scherm: groter getal, ruimere
   * kaart met de gloed van het thema, en ruimte voor `onder` (bijvoorbeeld een `Trendlijn` en een link). Een hero is
   * nooit zelf een link: de links staan in `onder`, zodat de lijn en de tabel ernaast bedienbaar blijven.
   */
  formaat?: "tegel" | "hero";
  /** Inhoud onder het getal, alleen bij `formaat="hero"`. */
  onder?: ReactNode;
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
export function Kerncijfer({ label, icoon, waarde, context, trend, reeks, href, formaat = "tegel", onder, niveau, className = "" }: KerncijferProps) {
  const hero = formaat === "hero";
  // Een hero is een eigen blok op de pagina en krijgt een kop; een tegel in een rij is een getal met een label.
  const Label = niveau === 3 ? "h3" : niveau === 2 || hero ? "h2" : "p";
  const labelId = useId();
  const TrendIcoon = trend ? ICOON[trend.richting] : null;
  const punten = reeks && reeks.length >= 2 && reeks.every(Number.isFinite) ? reeks : null;
  const inhoud = (
    <>
      <Label id={labelId} className={`flex items-center gap-1.5 font-medium text-on-surface-variant ${hero ? "text-body-lg" : "text-body-md"}`}>
        {icoon ? (
          <span aria-hidden="true" className="inline-flex shrink-0 text-on-surface-variant">
            {icoon}
          </span>
        ) : null}
        {label}
      </Label>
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
      {punten ? (
        <svg aria-hidden="true" data-kerncijfer-reeks="" viewBox="0 0 92 34" className="pointer-events-none absolute right-4 top-4 h-8 w-[5.75rem] text-primary-container" fill="none">
          <path d={lijn(punten)} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : null}
      {hero && onder ? <div className="mt-4">{onder}</div> : null}
    </>
  );
  const klassen = hero
    ? `kerncijfer-hero relative block rounded-2xl border border-outline-variant/70 p-5 sm:p-6 ${className}`.trim()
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

/** Een rij kerncijfers: vier naast elkaar op een breed scherm, twee op een tablet, één op een telefoon. */
export function Kerncijfers({ children, label, className = "" }: { children: ReactNode; label: string; className?: string }) {
  return (
    <section aria-label={label} className={`grid gap-3 sm:grid-cols-2 xl:grid-cols-4 ${className}`.trim()}>
      {children}
    </section>
  );
}
