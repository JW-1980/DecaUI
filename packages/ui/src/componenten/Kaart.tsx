import { ChevronRight } from "lucide-react";
import { useId, type HTMLAttributes, type ReactNode } from "react";
import { immersieRolVoor, useImmersieVariant, type ImmersiefOptie } from "../animaties/immersie";

/** De accentkleur van de bovenrand van een kaart. `geen` laat de kaart rustig. */
export type KaartAccent = "primair" | "succes" | "aandacht" | "kritiek" | "neutraal" | "geen";

export interface KaartProps extends Omit<HTMLAttributes<HTMLElement>, "onClick"> {
  titel?: ReactNode;
  /** Kopniveau van de titel; standaard h2. */
  niveau?: 2 | 3;
  icoon?: ReactNode;
  acties?: ReactNode;
  as?: "section" | "article" | "div";
  /**
   * Inwendige afstand. `standaard` is 20px; `compact` 16px voor dichte blokken; `geen` voor een kaart
   * die alleen een rand om een tabel of lijst zet. Niet via `className` overschrijven: Tailwind
   * sorteert op utility, dus een `p-0` in `className` verliest stil van de vaste `p-5`.
   */
  padding?: "standaard" | "compact" | "geen";
  /** Een vaste regel onder de titel (periode, eigenaar of status), zodat kaarten in een raster gelijk blijven. */
  samenvatting?: ReactNode;
  /**
   * Maakt de hele kaart klikbaar met één duidelijke focusstaat. Geef `href` voor een link of
   * `onClick` voor een knop. Acties in de kop (`acties`) blijven apart bedienbaar. Zet in `children`
   * geen eigen knoppen of links: de kliklaag onderschept die, en dat verschil tussen muis en
   * toetsenbord is verwarrend.
   */
  alsLink?: boolean;
  href?: string;
  onClick?: () => void;
  /** Toegankelijke naam van de kaartlink; standaard de titel als die een tekst is. */
  linkLabel?: string;
  /** Vaste lege toestand als de kaart geen inhoud heeft; nooit een kale rand. */
  leeg?: ReactNode;
  /** De 2px accentrand bovenaan; standaard `primair`, zoals op het Stitch-referentieblad. */
  accent?: KaartAccent;
  /** Korte statustekst; verschijnt als chip, zodat de status niet alleen uit de accentkleur blijkt. */
  accentLabel?: string;
  /** Zet het icoon in een getint vierkant (standaard) of los. */
  icoonvlak?: boolean;
  /**
   * Immersieve variant (IMMERSIEF-STANDAARD-1): standaard `kaart·D1` *Hoogteniveaus* (een klikbare kaart tilt bij
   * aanwijzen of focus één niveau op en zakt bij indrukken terug). `false` laat de kaart statisch.
   */
  immersief?: ImmersiefOptie;
}

const OPVULLING: Record<NonNullable<KaartProps["padding"]>, string> = {
  standaard: "p-5",
  compact: "p-4",
  geen: "p-0",
};

const ACCENT: Record<Exclude<KaartAccent, "geen">, string> = {
  primair: "from-primary to-secondary",
  succes: "from-status-succes-tekst to-status-succes-rand",
  aandacht: "from-status-aandacht-tekst to-status-aandacht-rand",
  kritiek: "from-status-kritiek-tekst to-status-kritiek-rand",
  neutraal: "from-outline to-outline-variant",
};

/**
 * Kaart (UI-spec §4). Diepte via tint, 1px-rand en de PodiumNext-schaduw: in rust niveau 1, een klikbare kaart bij
 * aanwijzen of focus niveau 3 (KAARTSCHADUW-1, besluit operator 12-12-2026; vervangt "geen schaduw" D-8).
 */
export function Kaart({
  titel,
  niveau = 2,
  icoon,
  acties,
  as = "section",
  padding = "standaard",
  samenvatting,
  alsLink = false,
  href,
  onClick,
  linkLabel,
  leeg,
  accent = "primair",
  accentLabel,
  icoonvlak = true,
  immersief,
  className = "",
  children,
  ...rest
}: KaartProps) {
  const Element = as;
  const Kop = niveau === 2 ? "h2" : "h3";
  const klikbaar = alsLink && (href !== undefined || onClick !== undefined);
  const eigenRandkleur = /(?:^|\s)border-(?:outline|primary|secondary|tertiary|error|status-|transparent|current|inherit|black|white)/.test(
    className,
  );
  const naam = linkLabel ?? (typeof titel === "string" ? titel : "Kaart openen");
  const inhoud = children ?? leeg;
  const statusId = useId();
  const immersieVariant = useImmersieVariant("kaart", immersief);
  return (
    <Element
      data-kaart=""
      data-accent={accent}
      data-als-link={klikbaar ? "" : undefined}
      data-immersief={immersief === false ? undefined : (immersieVariant ?? "optillen")}
      data-im-rol={immersief === false ? undefined : (immersieRolVoor(immersieVariant) ?? "ondersteunend")}
      className={`group relative rounded-lg border ${OPVULLING[padding]} ${
        klikbaar
          ? "border-outline transition-[border-color,background-color,transform] duration-150 hover:-translate-y-0.5 hover:border-primary hover:bg-surface-container-low focus-within:border-primary"
          : eigenRandkleur
            ? ""
            : "border-outline-variant"
      } ${className}`}
      onClick={undefined}
      {...rest}
    >
      {accent !== "geen" ? (
        <span
          aria-hidden="true"
          data-kaart-accent=""
          className={`pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r print:hidden ${ACCENT[accent]}`}
        />
      ) : null}
      {accentLabel ? (
        <p
          id={statusId}
          data-kaart-status=""
          className="relative mb-3 inline-flex items-center gap-1.5 rounded-full border border-outline-variant bg-surface-container-low px-2 py-0.5 text-label-sm text-on-surface-variant"
        >
          {accent !== "geen" ? <span aria-hidden="true" className={`size-1.5 rounded-full bg-gradient-to-r ${ACCENT[accent]}`} /> : null}
          {accentLabel}
        </p>
      ) : null}
      {klikbaar ? (
        href !== undefined ? (
          <a
            href={href}
            aria-label={naam}
            aria-describedby={accentLabel ? statusId : undefined}
            className="absolute inset-0 z-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
            onClick={(e) => {
              if (onClick) {
                e.preventDefault();
                onClick();
              }
            }}
          />
        ) : (
          <button
            type="button"
            aria-label={naam}
            aria-describedby={accentLabel ? statusId : undefined}
            onClick={onClick}
            className="absolute inset-0 z-0 cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
          />
        )
      ) : null}
      <div className={`relative ${klikbaar ? "pointer-events-none z-10" : ""}`.trim()}>
        {titel ? (
          // `flex-wrap`: op een smal venster (640 px, 200% zoom op 1280) past de kop met zijn acties
          // niet op één regel; zonder wrap steekt de actieknop buiten de kaart (F33).
          <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
            <div className="flex min-w-0 items-start gap-3">
              {icoon ? (
                icoonvlak ? (
                  <span
                    aria-hidden="true"
                    className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-outline-variant bg-surface-container-low text-primary transition-colors duration-150 group-hover:border-primary/30 group-hover:bg-surface-container"
                  >
                    {icoon}
                  </span>
                ) : (
                  <span aria-hidden="true" className="inline-flex shrink-0 text-primary">
                    {icoon}
                  </span>
                )
              ) : null}
              <Kop className="flex min-w-0 flex-wrap items-center gap-2 pt-1.5 text-headline-sm text-on-surface">
                {titel}
                {klikbaar ? (
                  <ChevronRight
                    aria-hidden="true"
                    size={16}
                    className="text-on-surface-variant transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-primary"
                  />
                ) : null}
              </Kop>
            </div>
            {acties ? <div className={klikbaar ? "pointer-events-auto relative z-20" : undefined}>{acties}</div> : null}
          </div>
        ) : null}
        {samenvatting ? <p className="-mt-2 mb-3 text-body-sm text-on-surface-variant">{samenvatting}</p> : null}
        {inhoud}
      </div>
    </Element>
  );
}
