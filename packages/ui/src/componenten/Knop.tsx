import { ArrowLeft, ArrowRight, Check, Copy, ExternalLink, Loader2, X } from "lucide-react";
import { forwardRef, useEffect, useRef, useState, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from "react";
import { kopieerNaarKlembord } from "../klembord";

/**
 * `link` staat inline in lopende tekst (onderstreept bij hover, mag afbreken); op een telefoon is het
 * aanraakdoel minstens 44 px hoog. `rij` is een volle breedte, links uitgelijnde knop met
 * meerregelige vrije inhoud.
 */
export type KnopVariant = "primair" | "secundair" | "tekst" | "gevaar" | "link" | "rij" | "tegel";

/** Vaste plaats voor een navigatiepictogram in een wizardvoet. */
export type KnopPijl = "vorige" | "volgende";

export interface KnopBasisProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: KnopVariant;
  /** Pictogram vóór de tekst; decoratief (de tekst is het label). */
  icoon?: ReactNode;
  breed?: boolean;
  /**
   * Laadtoestand: de knop zet zelf een spinner, `aria-busy` en `disabled`, zodat een pagina dat niet
   * opnieuw hoeft te doen. De tekst blijft staan, zodat de knop niet van breedte verspringt.
   */
  bezig?: boolean;
  /**
   * Vaste plaats voor een pijl: `vorige` vóór de tekst, `volgende` erna. Een wizardvoet hoeft dan
   * geen eigen pictogram te kiezen of te vergeten `aria-hidden` te zetten.
   */
  pijl?: KnopPijl;
  /**
   * Maakt van de knop een kopieerknop. De knop kopieert deze exacte waarde (niet de weergave) en
   * toont het resultaat in de knop zelf. Zonder deze prop gedraagt de knop zich gewoon.
   */
  kopieerWaarde?: string;
  /** Tekst tijdens en na het kopiëren; standaard "Gekopieerd" en "Kopiëren mislukt". */
  gekopieerdLabel?: string;
  kopieerFoutLabel?: string;
  /** Toegankelijke naam van de kopieerknop; standaard de zichtbare tekst. */
  kopieerLabel?: string;
  /**
   * Aan/uit-knop, chip of segmentkeuze: zet `aria-pressed` en een zichtbare actief-stijl. Zonder deze
   * prop krijgt de knop geen `aria-pressed`.
   */
  gedrukt?: boolean;
  /**
   * Telstip rechtsboven op de knop (de gangbare plek van een notificatiestip), bijvoorbeeld het aantal
   * klaargezette concepten. Een getal boven 99 wordt "99+"; `0`, `null` en `undefined` tonen niets.
   * De stip is decoratief (`aria-hidden`): zet het aantal in de `aria-label` van de knop.
   */
  badge?: number | string | null;
  /** Kleur van de telstip; standaard `aandacht`. */
  badgeToon?: "primair" | "aandacht" | "kritiek";
  /**
   * Stabiel hulpanker van deze knop (ZES-B10), bijvoorbeeld `boekhouding/boeken.boeken`. Komt in
   * `data-hulpanker`; F1 op de knop opent de hulp bij de uitleg van deze knop, en de dekkingstest telt
   * de knop als gedekt. De app bouwt het anker met `knopAnker(route, element)`, dat alleen bestaande
   * ankers toestaat.
   */
  hulpanker?: string;
  /** Alleen bij `variant="tegel"`: gestippelde rand, bijvoorbeeld voor een uploadtegel. */
  gestippeld?: boolean;
}

/** Een knop met alleen een pictogram is vierkant (44 px) en vraagt altijd een toegankelijke naam. */
export type KnopProps =
  | (KnopBasisProps & { alleenIcoon?: false })
  | (KnopBasisProps & { alleenIcoon: true; icoon: ReactNode; "aria-label": string });

const stijl: Record<KnopVariant, string> = {
  primair:
    "bg-primary text-on-primary hover:bg-primary-container disabled:bg-disabled-vlak disabled:text-on-disabled",
  secundair:
    "bg-surface-container-lowest text-on-surface border border-outline-variant enabled:hover:border-outline enabled:hover:bg-surface-container-low disabled:text-on-disabled",
  tekst: "text-primary hover:bg-surface-container-low disabled:text-on-disabled",
  gevaar:
    "bg-surface-container-lowest text-error border border-status-kritiek-rand hover:bg-status-kritiek-vlak disabled:text-on-disabled",
  link: "text-primary underline-offset-2 hover:underline disabled:text-on-disabled disabled:no-underline",
  rij: "text-on-surface hover:bg-surface-container-low disabled:text-on-disabled",
  tegel:
    "border-2 border-outline-variant bg-surface-container-lowest text-on-surface enabled:hover:border-primary enabled:hover:bg-surface-container-low disabled:bg-disabled-vlak disabled:text-on-disabled",
};

/** Actief-stijl van een gedrukte knop (zelfde taal als de aan/uit-chips in apps/web). */
const gedruktStijl = "border border-primary bg-primary text-on-primary hover:bg-primary-container";

/** Basisvorm per soort; de bestaande vier varianten houden exact hun eerdere klassen. */
function vorm(variant: KnopVariant, alleenIcoon: boolean): string {
  if (variant === "link")
    return "anim-druk inline rounded-sm text-left [overflow-wrap:anywhere] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary disabled:cursor-not-allowed max-sm:min-h-11 max-sm:min-w-11 pointer-coarse:min-h-11 pointer-coarse:min-w-11";
  if (variant === "tegel")
    return "anim-druk flex min-h-24 min-w-24 flex-col items-center justify-center gap-2 rounded-lg px-3 py-3 text-center text-title-sm [overflow-wrap:anywhere] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary disabled:cursor-not-allowed [&>[data-knop-icoon]]:text-primary";
  if (variant === "rij")
    return "anim-druk flex min-h-11 w-full items-start justify-start gap-2 rounded-md px-3 py-2 text-left text-body-md [overflow-wrap:anywhere] disabled:cursor-not-allowed";
  if (alleenIcoon)
    return "anim-druk inline-flex size-11 shrink-0 items-center justify-center rounded-[var(--knop-radius,0.5rem)] text-title-md disabled:cursor-not-allowed";
  return "anim-druk inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-[var(--knop-radius,0.5rem)] px-4 text-title-md disabled:cursor-not-allowed";
}

/**
 * Commandoknop (UI-spec §4, `docs/TOEGANKELIJKHEID.md` §2.2). Minimaal 44 px hoog: dat is het eigen
 * minimum van dit product, op aanwijzer én aanraakscherm. De knop groeit mee met de tekst.
 */
export const Knop = forwardRef<HTMLButtonElement, KnopProps>(function Knop(
  {
    variant = "primair",
    icoon,
    breed,
    className = "",
    type = "button",
    children,
    bezig = false,
    pijl,
    kopieerWaarde,
    gekopieerdLabel = "Gekopieerd",
    kopieerFoutLabel = "Kopiëren mislukt",
    kopieerLabel,
    onClick,
    disabled,
    gedrukt,
    badge,
    badgeToon = "aandacht",
    alleenIcoon = false,
    hulpanker,
    gestippeld = false,
    ...rest
  },
  ref,
) {
  if (alleenIcoon && !rest["aria-label"]?.trim()) {
    throw new Error("Knop met alleenIcoon vraagt een niet-lege aria-label.");
  }
  const [kopieerStand, setKopieerStand] = useState<"rust" | "bezig" | "gelukt" | "fout">("rust");
  const terug = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (terug.current !== null) window.clearTimeout(terug.current);
    },
    [],
  );

  async function bijKlik(event: React.MouseEvent<HTMLButtonElement>) {
    onClick?.(event);
    if (event.defaultPrevented || kopieerWaarde === undefined) return;
    setKopieerStand("bezig");
    const gelukt = await kopieerNaarKlembord(kopieerWaarde);
    setKopieerStand(gelukt ? "gelukt" : "fout");
    if (terug.current !== null) window.clearTimeout(terug.current);
    terug.current = window.setTimeout(() => setKopieerStand("rust"), 2000);
  }

  const toonBadge = badge !== undefined && badge !== null && badge !== 0 && badge !== "";
  const badgeTekst = typeof badge === "number" && badge > 99 ? "99+" : String(badge);

  const pijlIcoon =
    pijl === "vorige" ? (
      <ArrowLeft size={16} aria-hidden="true" />
    ) : pijl === "volgende" ? (
      <ArrowRight size={16} aria-hidden="true" />
    ) : null;
  const toonIcoon = bezig ? <Loader2 size={16} aria-hidden="true" className="animate-spin" /> : pijl === "vorige" ? pijlIcoon : icoon;
  const naIcoon =
    kopieerWaarde !== undefined ? (
      kopieerStand === "gelukt" ? (
        <Check size={16} aria-hidden="true" />
      ) : kopieerStand === "fout" ? (
        <X size={16} aria-hidden="true" />
      ) : (
        <Copy size={16} aria-hidden="true" />
      )
    ) : pijl === "volgende" ? (
      pijlIcoon
    ) : null;
  const tekst =
    kopieerWaarde !== undefined
      ? kopieerStand === "gelukt"
        ? gekopieerdLabel
        : kopieerStand === "fout"
          ? kopieerFoutLabel
          : children
      : children;
  const naam =
    kopieerWaarde !== undefined && kopieerLabel
      ? kopieerStand === "gelukt"
        ? `${kopieerLabel}: ${gekopieerdLabel}`
        : kopieerStand === "fout"
          ? `${kopieerLabel}: ${kopieerFoutLabel}`
          : kopieerLabel
      : undefined;

  return (
    <button
      ref={ref}
      type={type}
      aria-busy={bezig || kopieerStand === "bezig" ? true : undefined}
      aria-label={naam}
      aria-pressed={gedrukt === undefined ? undefined : gedrukt}
      data-hulpanker={hulpanker}
      disabled={disabled || bezig}
      className={`${vorm(variant, alleenIcoon)} ${gedrukt ? gedruktStijl : stijl[variant]} ${variant === "tegel" && gestippeld ? "border-dashed" : ""} ${breed ? "w-full" : ""} ${toonBadge ? "relative" : ""} ${className}`}
      {...rest}
      onClick={(event) => void bijKlik(event)}
    >
      {alleenIcoon ? (
        <span aria-hidden="true" className="inline-flex shrink-0">
          {toonIcoon}
        </span>
      ) : toonIcoon ? (
        <span aria-hidden="true" data-knop-icoon="" className="inline-flex shrink-0">
          {toonIcoon}
        </span>
      ) : null}
      {alleenIcoon ? null : tekst}
      {!alleenIcoon && naIcoon ? (
        <span aria-hidden="true" className="inline-flex shrink-0">
          {naIcoon}
        </span>
      ) : null}
      {toonBadge ? (
        <span
          aria-hidden="true"
          data-knop-badge=""
          className={`pointer-events-none absolute right-1 top-1 inline-flex min-w-5 items-center justify-center rounded-full px-1 text-label-sm text-on-primary ${
            badgeToon === "kritiek" ? "bg-status-kritiek-tekst" : badgeToon === "primair" ? "bg-primary" : "bg-status-aandacht-tekst"
          }`}
        >
          {badgeTekst}
        </span>
      ) : null}
      {kopieerWaarde !== undefined ? (
        <span className="sr-only" aria-live="polite">
          {kopieerStand === "gelukt" ? gekopieerdLabel : kopieerStand === "fout" ? kopieerFoutLabel : ""}
        </span>
      ) : null}
    </button>
  );
});

export interface KnopLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  /** Het doel van de link; verplicht (een anker zonder `href` is geen link). */
  href: string;
  /** Dezelfde varianten als `Knop`; standaard `secundair`. */
  variant?: KnopVariant;
  /** Pictogram vóór de tekst; decoratief. */
  icoon?: ReactNode;
  breed?: boolean;
  /**
   * Opent in een nieuw venster (`target="_blank"`, `rel="noopener noreferrer"`) met een pictogram en de spraaktekst
   * "(opent in een nieuw venster)".
   */
  extern?: boolean;
}

/**
 * Een link die eruitziet als een `Knop` (`<a href>`): voor navigatie naar een andere pagina of een download, waar
 * een knop met `onClick` de verkeerde semantiek zou hebben. Zelfde varianten, 44 px-maat en focusring als `Knop`;
 * geen `bezig`, `gedrukt` of `kopieerWaarde` (dat zijn knopacties).
 */
export const KnopLink = forwardRef<HTMLAnchorElement, KnopLinkProps>(function KnopLink(
  { href, variant = "secundair", icoon, breed, extern = false, className = "", children, target, rel, ...rest },
  ref,
) {
  if (!href.trim()) throw new Error("KnopLink vraagt een niet-lege href.");
  return (
    <a
      ref={ref}
      href={href}
      target={extern ? "_blank" : target}
      rel={extern ? "noopener noreferrer" : rel}
      className={`${vorm(variant, false)} ${stijl[variant]} no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary ${breed ? "w-full" : ""} ${className}`}
      {...rest}
    >
      {icoon ? (
        <span aria-hidden="true" className="inline-flex shrink-0">
          {icoon}
        </span>
      ) : null}
      {children}
      {extern ? (
        <>
          <ExternalLink size={14} aria-hidden="true" />
          <span className="sr-only"> (opent in een nieuw venster)</span>
        </>
      ) : null}
    </a>
  );
});
