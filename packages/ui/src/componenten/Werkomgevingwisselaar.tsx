import { Building2, ChevronDown } from "lucide-react";
import { useId } from "react";
import { Statuslabel } from "./Status";

/**
 * Werkomgevingwisselaar (besluit MK-2, ontwerp `design/ontwerpen/mk-2/`, akkoord operator 07-12-2026): de
 * compacte knop in de bovenbalk met de naam van de gekozen werkomgeving en de rol van het account daarin.
 * Een klik opent het wisselscherm van de app (`onWissel`); het component kiest zelf niets en kent de API niet.
 *
 * Toestanden: `laden` (nog geen naam, `aria-busy`), `enkel` (één werkomgeving: alleen tonen, geen knop),
 * `wisselbaar` (knop met pijltje) en `uitgeschakeld`. Alleen tokens (ook onder Podium, dat de tokens
 * herdefinieert); doelgrootte minimaal 44 px; de toegankelijke naam noemt label én huidige naam.
 */
export interface WerkomgevingwisselaarProps {
  /** De naam van de gekozen werkomgeving; `null` tijdens laden. */
  naam: string | null;
  /** Het leesbare rollabel (bijvoorbeeld "Eigenaar"); zonder rol geen label. */
  rol?: string | null;
  /** Toon van het rollabel; standaard `info`. */
  rolToon?: "succes" | "info" | "neutraal";
  /** Of er iets te wisselen valt (meer dan één werkomgeving). */
  kanWisselen: boolean;
  /** Opent het wisselscherm. */
  onWissel?: () => void;
  /** Knop tijdelijk uit (bijvoorbeeld tijdens bewaren). */
  uitgeschakeld?: boolean;
  /** Het label vóór de naam; standaard "Werkomgeving". */
  label?: string;
  /** Tekst tijdens laden; standaard "Werkomgeving laden…". */
  ladenTekst?: string;
  /** Standaard worden label en rol onder 640 px visueel verborgen (blijven voor schermlezers). */
  altijdVolledig?: boolean;
  className?: string;
}

export function Werkomgevingwisselaar({
  naam,
  rol = null,
  rolToon = "info",
  kanWisselen,
  onWissel,
  uitgeschakeld = false,
  label = "Werkomgeving",
  ladenTekst = "Werkomgeving laden…",
  altijdVolledig = false,
  className = "",
}: WerkomgevingwisselaarProps) {
  const rolId = useId();
  const verbergSmal = altijdVolledig ? "" : "max-sm:sr-only";
  const basis = `inline-flex min-h-11 min-w-0 max-w-full items-center gap-2 rounded-md px-2 py-1 text-body-md ${className}`;

  if (naam === null) {
    return (
      <span data-weergave="werkomgevingwisselaar" data-toestand="laden" aria-busy="true" className={`${basis} text-on-surface-variant`}>
        <Building2 size={16} aria-hidden="true" className="shrink-0" />
        <span role="status">{ladenTekst}</span>
      </span>
    );
  }

  const inhoud = (
    <>
      <Building2 size={16} aria-hidden="true" className="shrink-0 text-primary" />
      <span className={`text-on-surface-variant ${verbergSmal}`}>{label}:</span>
      <span className="min-w-0 truncate font-semibold text-on-surface" title={naam}>
        {naam}
      </span>
      {rol ? (
        <span id={rolId} className={verbergSmal}>
          <Statuslabel toon={rolToon}>{rol}</Statuslabel>
        </span>
      ) : null}
    </>
  );

  if (!kanWisselen || !onWissel) {
    return (
      <span data-weergave="werkomgevingwisselaar" data-toestand="enkel" className={basis}>
        {inhoud}
      </span>
    );
  }

  return (
    <button
      type="button"
      data-weergave="werkomgevingwisselaar"
      data-toestand={uitgeschakeld ? "uitgeschakeld" : "wisselbaar"}
      disabled={uitgeschakeld}
      aria-haspopup="dialog"
      aria-label={`${label}: ${naam}. Wisselen`}
      aria-describedby={rol ? rolId : undefined}
      onClick={onWissel}
      className={`${basis} border border-outline-variant bg-surface-container-lowest hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary disabled:cursor-not-allowed disabled:bg-disabled-vlak disabled:text-on-disabled`}
    >
      {inhoud}
      <ChevronDown size={16} aria-hidden="true" className="shrink-0 text-on-surface-variant" />
    </button>
  );
}
