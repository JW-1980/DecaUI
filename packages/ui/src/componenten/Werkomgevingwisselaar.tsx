import { Building2, ChevronDown } from "lucide-react";
import { useId } from "react";
import { immersieRolVoor, useImmersieVariant, type ImmersiefOptie } from "../animaties/immersie";
import { Statuslabel } from "./Status";

/**
 * Werkomgevingwisselaar (besluit MK-2, ontwerp `design/ontwerpen/mk-2/`, akkoord operator 07-12-2026): de
 * compacte knop in de bovenbalk met de naam van de gekozen werkomgeving en de rol van het account daarin.
 * Een klik opent het wisselscherm van de app (`onWissel`); het component kiest zelf niets en kent de API niet.
 *
 * Toestanden: `laden` (nog geen naam, `aria-busy`), `enkel` (één werkomgeving: alleen tonen, geen knop),
 * `wisselbaar` (knop met pijltje) en `uitgeschakeld`. Alleen tokens (ook onder Podium, dat de tokens
 * herdefinieert); doelgrootte minimaal 44 px; de toegankelijke naam noemt label én huidige naam.
 *
 * Immersief (IMMERSIEF-WISSELAAR-1): de wisselbare knop draagt standaard `werkomgevingwisselaar·1` *Rustige reactie op
 * aanwijzen* uit `keuze.json`: bij aanwijzen kleurt het vlak iets op; bij aanwijzen of focus wordt de rand sterker en kleurt
 * de pijl primair; indrukken zakt 1 px. Kleuren direct; alleen pijl (2 px omlaag) en indrukken bewegen, met `transform` in
 * `--anim-snel` (CSS in `animaties.css`). Uitgeschakeld zijn pictogram, label, naam, rollabel en pijl gedempt (`group-disabled`,
 * zonder toonwissel van het rollabel). `immersief={false}` laat hem statisch; een andere variant komt alleen via `scherm-keuze.json` of een
 * expliciete code.
 */
/**
 * Het rollabel dempt in een uitgeschakelde knop met CSS (`group-disabled`), niet met een andere toon: een toonwissel
 * zou bij aan- en uitzetten de Statuswissel van Statuslabel laten spelen. Tekst en pictogram worden `on-disabled`.
 */
const ROLLABEL_GEDEMPT =
  "group-disabled:[&_[data-statuslabel]]:text-on-disabled group-disabled:[&_[data-statuslabel]>span]:text-on-disabled";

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
  /** Immersieve variant: weglaten of `true` = standaard uit `keuze.json`, `false` = statisch, string = variantcode. */
  immersief?: ImmersiefOptie;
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
  immersief,
  className = "",
}: WerkomgevingwisselaarProps) {
  const rolId = useId();
  const immersieVariant = useImmersieVariant("werkomgevingwisselaar", immersief);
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
      <Building2 size={16} aria-hidden="true" className="shrink-0 text-primary group-disabled:text-on-disabled" />
      <span className={`text-on-surface-variant group-disabled:text-on-disabled ${verbergSmal}`}>{label}:</span>
      <span className="min-w-0 truncate font-semibold text-on-surface group-disabled:font-normal group-disabled:text-on-disabled" title={naam}>
        {naam}
      </span>
      {rol ? (
        <span id={rolId} className={`${verbergSmal} ${ROLLABEL_GEDEMPT}`}>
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
      data-immersief={immersieVariant}
      data-im-rol={immersief === false ? undefined : immersieRolVoor(immersieVariant)}
      disabled={uitgeschakeld}
      aria-haspopup="dialog"
      aria-label={`${label}: ${naam}. Wisselen`}
      aria-describedby={rol ? rolId : undefined}
      onClick={onWissel}
      className={`group ${basis} border border-outline-variant bg-surface-container-lowest enabled:hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary disabled:cursor-not-allowed disabled:bg-disabled-vlak disabled:text-on-disabled`}
    >
      {inhoud}
      <ChevronDown size={16} aria-hidden="true" data-wissel-pijl="" className="shrink-0 text-on-surface-variant group-disabled:text-on-disabled" />
    </button>
  );
}
