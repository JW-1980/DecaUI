import { useState, type ReactNode } from "react";
import { Tip } from "../animaties/premium";

/** De toon van een statusitem: kiest de tekstkleur; pictogram en tekst dragen de stand, kleur is een extra. */
export type StatusitemToon = "succes" | "aandacht" | "kritiek" | "info" | "neutraal";

export interface StatusitemProps {
  /** Het pictogram (in de app lucide, 14 px); staat altijd achter `aria-hidden`. */
  icoon: ReactNode;
  /** De korte tekst, bijvoorbeeld *Online* of *Versie 3.4.1*. */
  children: ReactNode;
  toon?: StatusitemToon;
  /** De tooltip van het item (via `Tip`). */
  titel?: string;
  /** `role="status"` met `aria-live="polite"`: alleen voor een stand die zelden wisselt en aangekondigd moet worden. */
  live?: boolean;
  /** Maakt van het item een knop met `aria-haspopup="dialog"` en `aria-expanded`. */
  onClick?: () => void;
  /** `aria-expanded` van de knop. */
  uitgeklapt?: boolean;
  /** Maakt van het item een koppeling (bijvoorbeeld naar Instellingen → AI). Gaat niet samen met `onClick`. */
  href?: string;
  /** Toegankelijke naam van de knop of koppeling, als die meer zegt dan de zichtbare tekst (begint ermee, WCAG 2.5.3). */
  label?: string;
  /**
   * Sleutel van de stand (bijvoorbeeld `online`/`offline`). Wisselt hij, dan vloeien pictogram en tekst op
   * dezelfde plek over (standaardvariant *Toestand vloeit over*, familie `toestand`, KEUZE-1): alleen opacity
   * en transform, in `--anim-normaal`; bij het eerste tonen beweegt niets, met `html.animaties-uit` direct klaar.
   */
  stand?: string;
  className?: string;
}

const KLEUR: Record<StatusitemToon, string> = {
  succes: "text-status-succes-tekst",
  aandacht: "text-status-aandacht-tekst",
  kritiek: "text-status-kritiek-tekst",
  info: "text-status-info-tekst",
  neutraal: "text-on-surface-variant",
};

/**
 * Eén item in de statusbalk: pictogram en korte tekst in de kleur van de toestand. Zonder `onClick` of `href`
 * een `span`; met `onClick` een knop die een laag opent; met `href` een koppeling.
 */
export function Statusitem({
  icoon,
  children,
  toon = "neutraal",
  titel,
  live = false,
  onClick,
  uitgeklapt,
  href,
  label,
  stand,
  className = "",
}: StatusitemProps) {
  // Alleen een wisseling animeert: bij het eerste tonen staat het item er meteen.
  // (React: "informatie uit een vorige render bewaren" met state, niet met een ref.)
  const [vorigeStand, setVorigeStand] = useState(stand);
  const [gewisseld, setGewisseld] = useState(false);
  if (stand !== vorigeStand) {
    setVorigeStand(stand);
    setGewisseld(true);
  }
  const inhoud = (
    <>
      <span
        key={`i-${stand ?? ""}`}
        aria-hidden="true"
        className={`inline-flex ${gewisseld ? "anim-statusitem-icoon" : ""}`.trim()}
      >
        {icoon}
      </span>
      <span key={`t-${stand ?? ""}`} className={`inline-flex items-center gap-1.5 ${gewisseld ? "anim-statusitem-tekst" : ""}`.trim()}>
        {children}
      </span>
    </>
  );
  const gemeen = {
    "data-immersief": "toestand",
    "data-toon": toon,
    "data-stand": stand,
  } as const;
  const metTip = (el: ReactNode, focusbaar = false) => (
    <Tip tekst={titel} plaats="boven" className="inline-flex" focusbaar={focusbaar}>
      {el}
    </Tip>
  );
  if (onClick) {
    return metTip(
      <button
        type="button"
        onClick={onClick}
        aria-haspopup="dialog"
        aria-expanded={uitgeklapt}
        aria-label={label}
        {...gemeen}
        className={`-mx-1 flex min-h-7 items-center gap-1.5 whitespace-nowrap rounded-md border border-outline-variant px-2 py-0.5 text-primary hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary aria-expanded:bg-surface-container ${className}`.trim()}
      >
        {inhoud}
      </button>,
    );
  }
  if (href !== undefined) {
    return metTip(
      <a
        href={href}
        aria-label={label}
        {...gemeen}
        className={`inline-flex min-h-6 items-center gap-1.5 whitespace-nowrap rounded-md px-2 py-0.5 hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary ${KLEUR[toon]} ${className}`.trim()}
      >
        {inhoud}
      </a>,
    );
  }
  return metTip(
    <span
      {...gemeen}
      className={`flex items-center gap-1.5 whitespace-nowrap ${KLEUR[toon]} ${className}`.trim()}
      role={live ? "status" : undefined}
      aria-live={live ? "polite" : undefined}
    >
      {inhoud}
    </span>,
    true,
  );
}
