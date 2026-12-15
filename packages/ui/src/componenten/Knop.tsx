import { ArrowLeft, ArrowRight, Check, Copy, ExternalLink, Loader2, X } from "lucide-react";
import { createContext, forwardRef, useContext, useEffect, useRef, useState, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from "react";
import { SuccesVinkje } from "../animaties/hooks";
import { immersieRolVoor, useImmersieVariant, type ImmersiefOptie } from "../animaties/immersie";
import { kopieerNaarKlembord } from "../klembord";

/**
 * `link` staat inline in lopende tekst (onderstreept bij hover, mag afbreken); op een telefoon is het
 * aanraakdoel minstens 44 px hoog. `rij` is een volle breedte, links uitgelijnde knop met
 * meerregelige vrije inhoud. `kaal` levert het toegankelijke `<button>`-gedrag zonder vaste opmaakklassen.
 */
export type KnopVariant = "primair" | "secundair" | "tekst" | "gevaar" | "link" | "rij" | "tegel" | "kaal";

/**
 * Waar in een `FormulierVoet` met `formuliervoet·2` *Opslaan wordt bevestiging* (deel-b.mjs r.191–195, r.443) een knop
 * met `voltooid` staat, schuift het label weg en schuift de bevestiging op dezelfde plek in. De voet zet deze context.
 */
export const FormulierVoetBevestigingContext = createContext(false);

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
   * Inline voltooid-terugkoppeling via `SuccesVinkje`: toont het tekenende succesvinkje in de knop zelf.
   */
  voltooid?: boolean;
  /** Optionele tekst wanneer `voltooid` waar is; standaard blijft `children` staan. */
  voltooidLabel?: ReactNode;
  /**
   * Optioneel immersief accentverloop (`--immersie-accent-1` → `--immersie-accent-2`) voor prominente hoofdacties.
   */
  verloop?: boolean;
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
  /** Per-scherm of expliciete opt-in voor immersieve knopvariant (`knop·D1`, `knop·D2`). */
  immersief?: ImmersiefOptie;
}

/** Een knop met alleen een pictogram is vierkant (44 px) en vraagt altijd een toegankelijke naam. */
export type KnopProps =
  | (KnopBasisProps & { alleenIcoon?: false })
  | (KnopBasisProps & { alleenIcoon: true; icoon: ReactNode; "aria-label": string });

/**
 * Uitgeschakelde stand (PASSKEY-COMP-1, F24 punt 2): elke hoofdvariant krijgt het uitgeschakelde vlak, de
 * uitgeschakelde tekstkleur en geen rand, zodat een uitgeschakelde knop in licht en donker duidelijk anders oogt
 * dan een actieve (geen blauw, geen rand, gevuld grijs vlak) en de cursor `not-allowed` toont. Hover alleen als de
 * knop aan staat (`enabled:`).
 */
const uitgeschakeld = "disabled:border-transparent disabled:bg-disabled-vlak disabled:text-on-disabled";

const stijl: Record<KnopVariant, string> = {
  primair: `bg-primary text-on-primary enabled:hover:bg-primary-container print:border print:border-on-surface print:bg-transparent print:text-on-surface ${uitgeschakeld}`,
  secundair: `bg-surface-container-lowest text-on-surface border border-outline enabled:hover:border-primary enabled:hover:bg-surface-container-low ${uitgeschakeld}`,
  tekst: `text-primary enabled:hover:bg-surface-container-low ${uitgeschakeld}`,
  /* Rand in `error` (F24 punt 3, G27): ≥ 3:1 tegen de kaart in licht (6,41) en donker (10,26); was `status-kritiek-rand` (1,43 en 2,54). */
  gevaar: `bg-surface-container-lowest text-error border border-error enabled:hover:bg-status-kritiek-vlak ${uitgeschakeld}`,
  link: "text-primary underline-offset-2 hover:underline disabled:text-on-disabled disabled:no-underline",
  rij: "text-on-surface hover:bg-surface-container-low disabled:text-on-disabled",
  tegel:
    "border-2 border-outline bg-surface-container-lowest text-on-surface enabled:hover:border-primary enabled:hover:bg-surface-container-low disabled:bg-disabled-vlak disabled:text-on-disabled",
  kaal: "",
};

const verloopStijl =
  "bg-[linear-gradient(135deg,var(--immersie-accent-1),var(--immersie-accent-2))] text-[var(--immersie-op-accent)] shadow-[0_4px_14px_-4px_var(--immersie-gloed-sterk)] enabled:hover:brightness-105 disabled:bg-none disabled:bg-disabled-vlak disabled:text-on-disabled disabled:shadow-none forced-colors:bg-[ButtonFace] forced-colors:bg-none forced-colors:text-[ButtonText] print:border print:border-on-surface print:bg-none print:bg-transparent print:text-on-surface print:shadow-none";

/**
 * Actief-stijl van een gedrukte knop (zelfde taal als de aan/uit-chips in apps/web; catalogus `.btn-gedrukt`).
 * Uitgeschakeld én gedrukt volgt de catalogus van Knoppengroep en Chip (KNOP-D1-SCHADUW-1, F8): het vlak
 * `outline-variant` met tekst in `on-surface-variant` (tools/componenten/immersief/nieuw/knoppengroep.mjs r.71) en het
 * vinkje ervoor (knoppengroep.mjs r.68, chip.mjs r.43), zodat de gekozen stand ook uitgeschakeld te zien is en anders
 * oogt dan een gewone uitgeschakelde knop (`.btn:disabled`, PASSKEY-COMP-1). De rand valt weg zoals bij `.btn:disabled`.
 */
const gedruktStijl =
  "border border-primary bg-primary text-on-primary enabled:hover:bg-primary-container print:border-on-surface print:bg-transparent print:text-on-surface disabled:border-transparent disabled:bg-outline-variant disabled:text-on-surface-variant disabled:before:font-bold disabled:before:content-['✓']";

/** Basisvorm per soort; de bestaande vier varianten houden exact hun eerdere klassen. */
function vorm(variant: KnopVariant, alleenIcoon: boolean): string {
  if (variant === "kaal")
    return alleenIcoon
      ? "inline-flex size-11 shrink-0 items-center justify-center disabled:cursor-not-allowed"
      : "disabled:cursor-not-allowed";
  if (variant === "link")
    return "anim-druk inline rounded-sm text-left [overflow-wrap:anywhere] disabled:cursor-not-allowed max-sm:min-h-11 max-sm:min-w-11 pointer-coarse:min-h-11 pointer-coarse:min-w-11";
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
    voltooid: voltooidProp,
    voltooidLabel,
    verloop = false,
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
    immersief,
    ...rest
  },
  ref,
) {
  const immersieVariant = useImmersieVariant("knop", immersief);
  const voltooid = voltooidProp ?? false;
  // `formuliervoet·2`: alleen een knop die `voltooid` doorgeeft (ook als `false`) krijgt de twee lagen, zodat de
  // bevestiging al klaarstaat en kan inschuiven; de knop houdt de breedte van zijn label.
  const inBevestigingsvoet = useContext(FormulierVoetBevestigingContext);
  const wordtBevestiging = inBevestigingsvoet && voltooidProp !== undefined && !alleenIcoon && kopieerWaarde === undefined;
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
  const toonSucces = !wordtBevestiging && !bezig && (voltooid || (kopieerWaarde !== undefined && kopieerStand === "gelukt"));
  const vinkjeKleur = variant === "primair" || gedrukt || verloop ? "text-current" : "text-status-succes-tekst";

  const pijlIcoon =
    pijl === "vorige" ? (
      <ArrowLeft size={16} aria-hidden="true" />
    ) : pijl === "volgende" ? (
      <ArrowRight size={16} aria-hidden="true" />
    ) : null;
  const toonIcoon = bezig
    ? <Loader2 size={16} aria-hidden="true" className="animate-spin motion-reduce:animate-none" />
    : toonSucces
      ? null
      : pijl === "vorige"
        ? pijlIcoon
        : icoon;
  const naIcoon =
    kopieerWaarde !== undefined ? (
      kopieerStand === "gelukt" ? null : kopieerStand === "fout" ? (
        <X size={16} aria-hidden="true" />
      ) : (
        <Copy size={16} aria-hidden="true" />
      )
    ) : !toonSucces && pijl === "volgende" ? (
      pijlIcoon
    ) : null;
  const tekst =
    kopieerWaarde !== undefined
      ? kopieerStand === "gelukt"
        ? gekopieerdLabel
        : kopieerStand === "fout"
          ? kopieerFoutLabel
          : children
      : voltooid
        ? (voltooidLabel ?? children)
        : children;
  const naam =
    kopieerWaarde !== undefined && kopieerLabel
      ? kopieerStand === "gelukt"
        ? `${kopieerLabel}: ${gekopieerdLabel}`
        : kopieerStand === "fout"
          ? `${kopieerLabel}: ${kopieerFoutLabel}`
          : kopieerLabel
      : undefined;

  const gekozenStijl = gedrukt ? gedruktStijl : verloop ? verloopStijl : stijl[variant];

  return (
    <button
      ref={ref}
      type={type}
      aria-busy={bezig || kopieerStand === "bezig" ? true : undefined}
      aria-label={naam}
      aria-pressed={gedrukt === undefined ? undefined : gedrukt}
      data-hulpanker={hulpanker}
      data-immersief={immersief === false ? undefined : (immersieVariant ?? "aanwijzen")}
      data-im-rol={immersief === false ? undefined : immersieRolVoor(immersieVariant)}
      data-verloop={verloop ? "" : undefined}
      data-knop-variant={variant}
      data-knop-alleen-icoon={alleenIcoon ? "" : undefined}
      data-wordt-bevestiging={wordtBevestiging ? "" : undefined}
      data-voltooid={wordtBevestiging && voltooid && !bezig ? "" : undefined}
      disabled={disabled || bezig}
      className={
        variant === "kaal"
          ? `${vorm("kaal", alleenIcoon)} ${breed ? "w-full" : ""} ${toonBadge ? "relative" : ""} ${className}`.trim()
          : `${vorm(variant, alleenIcoon)} ${gekozenStijl} ${variant === "tegel" && gestippeld ? "border-dashed" : ""} ${breed ? "w-full" : ""} ${toonBadge ? "relative" : ""} ${className}`
      }
      {...rest}
      onClick={(event) => void bijKlik(event)}
    >
      {alleenIcoon ? (
        toonSucces ? (
          <SuccesVinkje className={vinkjeKleur} />
        ) : (
          <span aria-hidden="true" className="inline-flex shrink-0">
            {toonIcoon}
          </span>
        )
      ) : wordtBevestiging ? (
        <>
          {/* De toegankelijke naam volgt de zichtbare laag: bij voltooid is dat `voltooidLabel`, net als buiten de voet. */}
          <span data-knop-lbl="" aria-hidden={voltooid && !bezig ? "true" : undefined} className="inline-flex items-center gap-2">
            {toonIcoon ? (
              <span aria-hidden="true" data-knop-icoon="" className="inline-flex shrink-0">
                {toonIcoon}
              </span>
            ) : null}
            {children}
          </span>
          <span data-knop-ok="" aria-hidden={voltooid && !bezig ? undefined : "true"}>
            <Check size={16} strokeWidth={2.4} aria-hidden="true" />
            {voltooidLabel ?? children}
          </span>
        </>
      ) : toonSucces ? (
        <SuccesVinkje className={vinkjeKleur}>{tekst}</SuccesVinkje>
      ) : (
        <>
          {toonIcoon ? (
            <span aria-hidden="true" data-knop-icoon="" className="inline-flex shrink-0">
              {toonIcoon}
            </span>
          ) : null}
          {tekst}
        </>
      )}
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
      ) : voltooid ? (
        <span className="sr-only" aria-live="polite">
          {typeof (voltooidLabel ?? children) === "string" ? (voltooidLabel ?? children) : "Voltooid"}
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
  /** Optioneel immersief accentverloop (`--immersie-accent-1` → `--immersie-accent-2`). */
  verloop?: boolean;
  /**
   * Opent in een nieuw venster (`target="_blank"`, `rel="noopener noreferrer"`) met een pictogram en de spraaktekst
   * "(opent in een nieuw venster)".
   */
  extern?: boolean;
  /** Per-scherm of expliciete opt-in voor immersieve knopvariant (`knop·D1`, `knop·D2`). */
  immersief?: ImmersiefOptie;
}

/**
 * Een link die eruitziet als een `Knop` (`<a href>`): voor navigatie naar een andere pagina of een download, waar
 * een knop met `onClick` de verkeerde semantiek zou hebben. Zelfde varianten, 44 px-maat en focusring als `Knop`;
 * geen `bezig`, `gedrukt` of `kopieerWaarde` (dat zijn knopacties).
 */
export const KnopLink = forwardRef<HTMLAnchorElement, KnopLinkProps>(function KnopLink(
  { href, variant = "secundair", icoon, breed, verloop = false, extern = false, immersief, className = "", children, target, rel, ...rest },
  ref,
) {
  const immersieVariant = useImmersieVariant("knop", immersief);
  if (!href.trim()) throw new Error("KnopLink vraagt een niet-lege href.");
  return (
    <a
      ref={ref}
      href={href}
      target={extern ? "_blank" : target}
      rel={extern ? "noopener noreferrer" : rel}
      data-immersief={immersief === false ? undefined : (immersieVariant ?? "aanwijzen")}
      data-im-rol={immersief === false ? undefined : immersieRolVoor(immersieVariant)}
      data-verloop={verloop ? "" : undefined}
      data-knop-variant={variant}
      className={`${vorm(variant, false)} ${verloop ? verloopStijl : stijl[variant]} no-underline ${breed ? "w-full" : ""} ${className}`}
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
