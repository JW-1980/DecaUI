import { PRODUCT } from "../contracten";
import { Menu as MenuIcoon, Landmark, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { Knop } from "./Knop";
import { Tip, focusZonderTip } from "../animaties/premium";
import { useSchaalMedia } from "../schaalMedia";
import { useFocusTrap } from "../useFocusTrap";

/**
 * Klassen van de overslaanlink *Naar de inhoud*: onzichtbaar en buiten de rasterflow (`sr-only` is
 * `position: absolute`) tot de link focus krijgt; dan een primaire Podiumknop linksboven, boven de balk.
 * Zonder `sr-only` werd de link een eigen rasterrij en kreeg de balk de `1fr`-rij (een leeg vlak van
 * honderden pixels op telefoonbreedte, PR #2908).
 */
export const SKIP_LINK_KLASSE =
  "skip-link sr-only z-50 rounded-md bg-primary px-4 py-2 text-label-lg font-semibold text-on-primary focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:min-h-11 focus:inline-flex focus:items-center focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-surface";

export interface PodiumMenuStand {
  navOpen: boolean;
  open: () => void;
  sluit: () => void;
  gekozen: () => void;
  menuKnopRef: RefObject<HTMLButtonElement | null>;
}

/**
 * Stand en focusbeheer van het uitschuifmenu op een smal venster (onder `48rem` geschaalde breedte).
 * Gekoppeld aan `sleutel` (route of scherm): een ander scherm sluit het menu zonder effect of extra render.
 */
// PODIUMNEXT-ONDERBALK-1 (review ON-N8): bewust 48rem; deze schil heeft geen onderbalk, dus de zijbalk is hier vanaf 768 px de enige navigatie. Het breekpunt 64rem geldt alleen voor de appschil met onderbalk (besluit nog open bij de operator).
export function usePodiumMenu(sleutel = "__vast__", hoofdId = "hoofdinhoud"): PodiumMenuStand {
  const vanaf48Rem = useSchaalMedia(48);
  const [openOp, setOpenOp] = useState<string | null>(null);
  const [vorigVanaf48Rem, setVorigVanaf48Rem] = useState(vanaf48Rem);
  if (vanaf48Rem !== vorigVanaf48Rem) {
    setVorigVanaf48Rem(vanaf48Rem);
    if (vanaf48Rem && openOp !== null) {
      setOpenOp(null);
    }
  }
  const navOpen = !vanaf48Rem && openOp === sleutel;
  const menuKnopRef = useRef<HTMLButtonElement>(null);
  const terugNaarMenu = useRef(false);
  const naarInhoud = useRef(false);
  const wasOpen = useRef(false);

  const open = useCallback(() => setOpenOp(sleutel), [sleutel]);

  const sluit = useCallback(() => {
    terugNaarMenu.current = true;
    setOpenOp(null);
  }, []);

  const gekozen = useCallback(() => {
    if (navOpen) naarInhoud.current = true;
    setOpenOp(null);
  }, [navOpen]);

  useEffect(() => {
    if (navOpen) {
      wasOpen.current = true;
      return;
    }
    if (naarInhoud.current || (wasOpen.current && vanaf48Rem)) {
      wasOpen.current = false;
      naarInhoud.current = false;
      terugNaarMenu.current = false;
      document.getElementById(hoofdId)?.focus();
    } else if (terugNaarMenu.current) {
      wasOpen.current = false;
      terugNaarMenu.current = false;
      menuKnopRef.current?.focus();
    } else {
      wasOpen.current = false;
    }
  }, [navOpen, vanaf48Rem, hoofdId]);

  useEffect(() => {
    if (!navOpen) return;
    function bijToets(e: globalThis.KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        sluit();
      }
    }
    window.addEventListener("keydown", bijToets);
    return () => window.removeEventListener("keydown", bijToets);
  }, [navOpen, sluit]);

  return { navOpen, open, sluit, gekozen, menuKnopRef };
}

export interface PodiumSchilProps {
  /** Hoofdinhoud van het scherm op het podium. */
  children: ReactNode;
  /**
   * Eigen bovenbalk (bijv. `<KopBalk>` of `<Bovenbalk>`). Zonder `balk` rendert `PodiumSchil` zelf een
   * zwevende `data-weergave="balk"`. Gebruik `usePodiumMenu` en geef `navOpen` + `onSluitMenu` mee als
   * de eigen balk een menuknop bevat.
   */
  balk?: ReactNode;
  /** Externe `navOpen`-stand uit `usePodiumMenu` wanneer de eigen `balk` de menuknop beheert. */
  navOpen?: boolean;
  /** Externe `sluit`-functie uit `usePodiumMenu` voor het sluiten via sluitknop of doek. */
  onSluitMenu?: () => void;
  /** Extra balk of melding boven de bovenbalk (bijv. `LaterVerderMelding`), binnen de eerste rasterrij. */
  bovenBalk?: ReactNode;
  /** Ondertitel onder de productnaam in de standaard bovenbalk. */
  ondertitel?: string;
  /** Extra elementen links na het merk in de standaard bovenbalk (bijv. kruimelpad of statuschip). */
  balkLinks?: ReactNode;
  /** Actieknoppen rechts in de standaard bovenbalk. */
  balkActies?: ReactNode;
  /**
   * Inhoud van de linkerzijbalk (`data-weergave="zijbalk"`). Vanaf `lg` (1024 px) vast naast het podium;
   * daaronder een uitschuiflade met deklaag en sluitknop.
   */
  zijbalk?: ReactNode;
  /** Toegankelijke naam van de linkerzijbalk (`<nav aria-label=...>`). */
  zijbalkLabel?: string;
  /** Onderdeel helemaal bovenaan de linkerzijbalk, vóór de mobiele sluitknop (bijv. administratiekiezer). */
  zijbalkBoven?: ReactNode;
  /** Onderdeel onderaan de linkerzijbalk (bijv. profiel- of rechtenblok). */
  zijbalkOnder?: ReactNode;
  /** Is de linkerzijbalk vanaf `lg` ingeklapt tot alleen pictogrammen? */
  zijbalkIngeklapt?: boolean;
  /** Sleutel (zoals de actieve route of kanaal-id) waarbij een open mobiele lade vanzelf sluit. */
  actieveSleutel?: string;
  /** Optioneel rechter detailpaneel (`<aside data-weergave="zijbalk">`) binnen het podium. */
  detailPaneel?: ReactNode;
  /** Toegankelijke naam van het detailpaneel. */
  detailLabel?: string;
  /** Extra strook boven `<main>` binnen het podium (bijv. een sessiebalk). */
  bovenHoofdinhoud?: ReactNode;
  /** Extra knoppen of lagen onder `<main>` binnen het podium. */
  onderHoofdinhoud?: ReactNode;
  /**
   * Maximale breedte van de binnenste container in `<main>`. Standaard `"max-w-[1280px]"`; geef `null`
   * voor volledige breedte (bijv. een chat- of gespreksweergave).
   */
  inhoudMaxBreedte?: string | null;
  /** Aanvullende klassen op `<main>`. */
  hoofdinhoudKlasse?: string;
  /** Eigen statusbalk (bijv. `<Statusbalk>`); anders rendert `PodiumSchil` een `data-weergave="statusbalk"`. */
  statusbalk?: ReactNode;
  /** Linkerinhoud van de standaard statusbalk. */
  statusLinks?: ReactNode;
  /** Rechterinhoud van de standaard statusbalk. */
  statusRechts?: ReactNode;
  /** Toegankelijke naam van de standaard statusbalk. */
  statusLabel?: string;
  /** Anker-id voor de skip-link en `<main>`; standaard `"hoofdinhoud"`. */
  hoofdId?: string;
  /** Tekst van de skip-link; standaard `"Direct naar hoofdinhoud"`. */
  skipTekst?: string;
  /** Label voor de menuknop op smalle schermen; standaard `"Menu openen"`. */
  openMenuLabel?: string;
  /** Label voor de sluitknop van de lade op smalle schermen; standaard `"Menu sluiten"`. */
  sluitMenuLabel?: string;
  /** Id van het `<nav>`-element; standaard `"hoofdnavigatie"`. */
  navId?: string;
}

/**
 * Gedeelde Podium-schil voor schermen met een zwevende bovenbalk, een (optionele) responsieve zijbalk-lade,
 * het afgeronde `data-weergave="podium"`-werkvlak met optioneel detailpaneel en een transparante statusbalk
 * (`DESIGN-PODIUM-1`). Volgt exact het raster en de ARIA-/focusregels van `apps/web/src/app/Frame.tsx`.
 */
export function PodiumSchil({
  children,
  balk,
  navOpen: gecontroleerdNavOpen,
  onSluitMenu,
  bovenBalk = null,
  ondertitel = PRODUCT.ondertitel,
  balkLinks = null,
  balkActies = null,
  zijbalk,
  zijbalkLabel = "Hoofdmenu",
  zijbalkBoven = null,
  zijbalkOnder = null,
  zijbalkIngeklapt = false,
  actieveSleutel,
  detailPaneel = null,
  detailLabel = "Details",
  bovenHoofdinhoud = null,
  onderHoofdinhoud = null,
  inhoudMaxBreedte = "max-w-[1280px]",
  hoofdinhoudKlasse,
  statusbalk,
  statusLinks = null,
  statusRechts = null,
  statusLabel = "Statusbalk",
  hoofdId = "hoofdinhoud",
  skipTekst = "Direct naar hoofdinhoud",
  openMenuLabel = "Menu openen",
  sluitMenuLabel = "Menu sluiten",
  navId = "hoofdnavigatie",
}: PodiumSchilProps) {
  const {
    navOpen: eigenNavOpen,
    open: eigenOpen,
    sluit: eigenSluit,
    menuKnopRef: eigenMenuKnopRef,
  } = usePodiumMenu(actieveSleutel ?? "__vast__", hoofdId);
  const vanaf40Rem = useSchaalMedia(40);
  const vanaf48Rem = useSchaalMedia(48);
  const vanaf64Rem = useSchaalMedia(64);
  const schaalBreedte = !vanaf40Rem ? "smal" : !vanaf64Rem ? "middel" : "breed";
  const navRef = useRef<HTMLElement>(null);
  const sluitKnopRef = useRef<HTMLButtonElement>(null);
  const heeftZijbalk = zijbalk !== undefined && zijbalk !== null && zijbalk !== false;
  const navOpen = heeftZijbalk && !vanaf48Rem ? (gecontroleerdNavOpen ?? eigenNavOpen) : false;
  const sluitMenu = onSluitMenu ?? eigenSluit;
  const bijNavToets = useFocusTrap(navRef, navOpen);

  useEffect(() => {
    if (!navOpen || !heeftZijbalk) return;
    focusZonderTip(sluitKnopRef.current);
  }, [navOpen, heeftZijbalk]);

  const gerenderdeBalk =
    balk !== undefined ? (
      balk
    ) : (
      <header
        data-weergave="balk"
        inert={navOpen ? true : undefined}
        className="flex min-h-[var(--spacing-bovenbalk)] flex-wrap items-center gap-x-3 gap-y-2 border-b border-outline-variant bg-surface-container-lowest px-3 py-2 sm:px-4 print:hidden"
      >
        {heeftZijbalk ? (
          <Tip tekst={openMenuLabel} className={vanaf48Rem ? "hidden" : "inline-flex"}>
            <Knop
              ref={eigenMenuKnopRef}
              alleenIcoon
              variant="tekst"
              icoon={<MenuIcoon size={20} aria-hidden="true" />}
              onClick={eigenOpen}
              aria-label={openMenuLabel}
              aria-expanded={navOpen}
              aria-controls={navId}
              className={`enabled:text-on-surface-variant ${vanaf48Rem ? "hidden" : ""}`}
            />
          </Tip>
        ) : null}
        <div
          className={`flex min-w-0 items-center gap-3 ${
            heeftZijbalk && vanaf48Rem
              ? zijbalkIngeklapt
                ? "w-[calc(var(--spacing-zijbalk-inklap)-1rem)]"
                : "w-[calc(var(--spacing-zijbalk)-1rem)]"
              : ""
          }`}
        >
          {PRODUCT.logo ? (
            <img src={PRODUCT.logo} alt="" aria-hidden="true" data-weergave="logo" className="size-9 shrink-0 rounded-md object-contain" />
          ) : (
            <span aria-hidden="true" data-weergave="logo" className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary-container text-on-primary">
              <Landmark size={20} />
            </span>
          )}
          <span className={zijbalkIngeklapt ? "sr-only" : "sr-only min-w-0 leading-tight sm:not-sr-only"}>
            <span className="block truncate text-headline-sm text-on-surface">{PRODUCT.naam}</span>
            {ondertitel ? (
              <span className="block truncate text-label-sm uppercase tracking-wider text-on-surface-variant">{ondertitel}</span>
            ) : null}
          </span>
        </div>
        {balkLinks ? <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">{balkLinks}</div> : null}
        {balkActies ? <div className="ml-auto flex flex-wrap items-center justify-end gap-2">{balkActies}</div> : null}
      </header>
    );

  const gerenderdeStatusbalk =
    statusbalk !== undefined ? (
      statusbalk
    ) : (
      <footer
        aria-label={statusLabel}
        data-weergave="statusbalk"
        inert={navOpen ? true : undefined}
        className="flex min-h-[var(--spacing-statusbalk)] flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-1 text-label-md text-on-surface-variant print:hidden"
      >
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">{statusLinks}</div>
        {statusRechts ? <div className="flex flex-wrap items-center gap-x-4 gap-y-1">{statusRechts}</div> : null}
      </footer>
    );

  const standHoofdKlasse =
    hoofdinhoudKlasse ?? "min-w-0 flex-1 overflow-y-auto px-4 py-6 outline-none sm:px-6 lg:px-8 print:overflow-visible print:p-0";

  return (
    <div
      data-weergave="pagina"
      data-schaal-breedte={schaalBreedte}
      className="grid h-dvh grid-cols-[minmax(0,1fr)] grid-rows-[auto_1fr_auto] bg-surface text-on-surface print:h-auto print:block print:p-0 print:overflow-visible"
    >
      <a href={`#${hoofdId}`} inert={navOpen ? true : undefined} className={SKIP_LINK_KLASSE}>
        {skipTekst}
      </a>
      <div inert={navOpen ? true : undefined}>
        {bovenBalk}
        {gerenderdeBalk}
      </div>

      <div data-weergave="werkrij" className="relative flex min-h-0 overflow-hidden print:block print:overflow-visible">
        {heeftZijbalk ? (
          <>
            {navOpen && !vanaf48Rem ? (
              <div
                className="fixed inset-0 z-30 bg-overlay/50 print:hidden"
                onClick={sluitMenu}
                aria-hidden="true"
                data-testid="menu-doek"
              />
            ) : null}
            <nav
              ref={navRef}
              id={navId}
              aria-label={zijbalkLabel}
              data-weergave="zijbalk"
              data-stand={zijbalkIngeklapt ? "pictogrammen" : "volledig"}
              onKeyDown={bijNavToets}
              className={`anim-nav flex shrink-0 flex-col overflow-y-auto py-4 print:hidden ${
                vanaf48Rem
                  ? `static z-auto visible translate-x-0 border-r-0 bg-transparent transition-none ${
                      zijbalkIngeklapt ? "w-[var(--spacing-zijbalk-inklap)]" : "w-[var(--spacing-zijbalk)]"
                    }`
                  : `${navOpen ? "visible translate-x-0" : "invisible -translate-x-full"} fixed inset-y-0 left-0 z-40 w-[min(var(--spacing-zijbalk),85vw)] border-r border-outline-variant bg-surface-container-lowest transition-transform duration-200 motion-reduce:transition-none`
              }`}
            >
              {zijbalkBoven}
              <div className={vanaf48Rem ? "hidden" : "mb-2 flex items-center justify-between gap-2 px-4"}>
                <span className="min-w-0 truncate text-headline-sm text-on-surface">{PRODUCT.naam}</span>
                <Tip tekst={sluitMenuLabel} laatEscapeBijFocusDoor>
                  <Knop
                    ref={sluitKnopRef}
                    alleenIcoon
                    variant="tekst"
                    icoon={<X size={20} aria-hidden="true" />}
                    onClick={sluitMenu}
                    aria-label={sluitMenuLabel}
                    className="enabled:text-on-surface-variant"
                  />
                </Tip>
              </div>
              <div className="flex min-h-0 flex-1 flex-col">{zijbalk}</div>
              {zijbalkOnder ? <div className="mt-auto pt-3">{zijbalkOnder}</div> : null}
            </nav>
          </>
        ) : null}

        <div
          data-weergave="podium"
          data-zonder-zijbalk={heeftZijbalk ? undefined : ""}
          className="flex min-h-0 min-w-0 flex-1 flex-col xl:flex-row print:h-auto print:block"
        >
          <div
            inert={navOpen ? true : undefined}
            className="relative flex min-h-0 min-w-0 flex-1 flex-col print:block"
          >
            {bovenHoofdinhoud}
            <main id={hoofdId} tabIndex={-1} className={standHoofdKlasse}>
              {inhoudMaxBreedte ? <div className={`mx-auto ${inhoudMaxBreedte}`}>{children}</div> : children}
            </main>
            {onderHoofdinhoud}
          </div>
          {detailPaneel ? (
            <aside
              data-weergave="zijbalk"
              aria-label={detailLabel}
              inert={navOpen ? true : undefined}
              className="w-full shrink-0 overflow-y-auto border-t border-outline-variant/25 px-5 py-6 xl:w-96 xl:border-t-0 xl:border-l print:hidden"
            >
              {detailPaneel}
            </aside>
          ) : null}
        </div>
      </div>

      {gerenderdeStatusbalk}
    </div>
  );
}
