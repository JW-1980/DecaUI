import { autoUpdate, flip, offset, shift, size, useFloating, type Middleware, type Placement } from "@floating-ui/react-dom";
import { useEffect, useLayoutEffect, useRef, type KeyboardEvent as ReactKeyboardEvent, type ReactNode, type RefObject } from "react";
import { createPortal } from "react-dom";
import { verplaatsFocusVanafAnker, zichtbaarFocusbaar } from "../useFocusTrap";
import { immersieRolVoor, useImmersieVariant, type ImmersiefOptie } from "../animaties/immersie";

/**
 * Waarom de flyout sluit. Bij `escape` zet de flyout de focus terug op de opener; bij `tab` zet hij haar op het
 * element na de opener (WCAG 2.4.3); bij `buiten` en `focus-weg` blijft de focus waar de gebruiker haar zette.
 */
export type FlyoutSluitreden = "escape" | "buiten" | "focus-weg" | "tab";

/** Waar de focus heen gaat als de flyout opent: het actieve item, het eerste item, of nergens (`false`). */
export type FlyoutFocusBijOpenen = "eerste" | "actief" | false;

const ACTIEF_ITEM = '[aria-current]:not([aria-current="false"]), [aria-selected="true"], [aria-checked="true"], [data-actief]';

export interface FlyoutProps {
  /** Toont de flyout. Een gesloten flyout staat niet in de boom. */
  open: boolean;
  /** Wordt aangeroepen bij Escape, een klik buiten flyout en opener, of focus die flyout en opener verlaat. */
  onSluit: (reden: FlyoutSluitreden) => void;
  /** De knop die de flyout opent; geef hem `aria-expanded={open}` en `aria-controls={id}` (zie `flyoutOpenerProps`). */
  ankerRef: RefObject<HTMLElement | null>;
  /** Id van de flyout; hetzelfde als `aria-controls` van de opener. */
  id: string;
  /** Toegankelijke naam van de groep (`role="group"`). Of geef `labelledBy`. */
  label?: string;
  labelledBy?: string;
  /** Plaats ten opzichte van de opener (Floating UI); standaard `right-start` (naast een railknop). */
  plaatsing?: Placement;
  /** Afstand tot de opener in px (standaard 8). */
  afstand?: number;
  /** Ruimte die onderaan vrij blijft (bijv. een statusbalk); standaard 12 px. */
  ondermarge?: number;
  /** Ruimte die bovenaan vrij blijft (bijv. de hoogte van de bovenbalk); de flyout schuift daar nooit overheen. Standaard 12 px. */
  bovenmarge?: number;
  /** Kleinste hoogte vóór de flyout omhoog schuift in plaats van verder te krimpen; standaard 200 px. */
  minHoogte?: number;
  /**
   * Focus bij openen: `"actief"` (standaard) zet de focus op het actieve item (`aria-current`, `aria-selected`,
   * `data-actief`) en anders op het eerste; `"eerste"` op het eerste focusbare element; `false` laat de focus op de opener.
   */
  focusBijOpenen?: FlyoutFocusBijOpenen;
  /** Sluit ook als de focus flyout en opener verlaat (standaard aan; nodig voor een niet-modale flyout). */
  sluitBijFocusWeg?: boolean;
  /** Toetsen binnen de flyout (bijv. pijlnavigatie); Escape handelt de flyout zelf af. */
  onKeyDown?: (event: ReactKeyboardEvent<HTMLDivElement>) => void;
  /**
   * Immersieve variant; standaard `flyout·1` *Ontvouwen vanuit de knop*. `"flyout·3"` is het accent *Rand aan de kant
   * van de opener*: een primaire rand ter hoogte (of breedte) van de opener, die naar de knop wijst (een opener in een
   * rij gelijke knoppen). `false` is statisch.
   */
  immersief?: ImmersiefOptie;
  className?: string;
  "data-testid"?: string;
  children: ReactNode;
}

/**
 * Alleen uiterlijk (FLYOUT-CATALOGUS-1, accent `flyout·3`): zet op de flyout waar de opener ligt, langs de kant van de
 * opener, als `--flyout-anker-start` (afstand vanaf de boven- of linkerrand van de flyout) en `--flyout-anker-maat`
 * (hoogte of breedte van de opener), zodat de rand van het accent naar de knop wijst. De rand blijft buiten de afgeronde
 * hoeken van de flyout (de hoekstraal uit de berekende stijl), zodat zijn begin recht en volledig zichtbaar is; wat van
 * de opener in een hoek valt, wordt ingekort. `--flyout-anker-start` telt vanaf de binnenkant van de rand van de flyout,
 * zoals `top`/`left` van `::before`. Staat als laatste middleware, dus na `shift`, met de definitieve positie.
 * Verandert de plaatsing niet.
 */
const ankerPlek: Middleware = {
  name: "ankerPlek",
  fn({ x, y, rects, elements, placement }) {
    const zijkant = placement.startsWith("left") || placement.startsWith("right");
    const grootte = zijkant ? rects.floating.height : rects.floating.width;
    const opener = zijkant ? rects.reference.height : rects.reference.width;
    const start = zijkant ? rects.reference.y - y : rects.reference.x - x;
    const straal = Math.min(grootte / 2, parseFloat(getComputedStyle(elements.floating).borderTopLeftRadius) || 0);
    const binnen = (w: number) => Math.min(grootte - straal, Math.max(straal, w));
    let begin = binnen(start);
    let eind = binnen(start + opener);
    // Valt de opener (bijna) helemaal in een hoek of naast de flyout, dan staat de rand zo dicht mogelijk bij hem.
    const vol = Math.max(0, Math.min(opener, grootte - 2 * straal));
    if (eind - begin < Math.min(12, vol)) {
      begin = Math.min(grootte - straal - vol, Math.max(straal, start));
      eind = begin + vol;
    }
    // `begin` telt vanaf de buitenrand (border-box), `top`/`left` van ::before vanaf de binnenkant van de rand.
    const rand = zijkant ? elements.floating.clientTop : elements.floating.clientLeft;
    elements.floating.style.setProperty("--flyout-anker-start", `${Math.round(begin - rand)}px`);
    elements.floating.style.setProperty("--flyout-anker-maat", `${Math.round(eind - begin)}px`);
    return {};
  },
};

/** Props voor de opener van een `Flyout` (disclosure-patroon): geen `aria-haspopup`, want de flyout is geen menu of dialoog. */
export function flyoutOpenerProps(open: boolean, id: string): { "aria-expanded": boolean; "aria-controls": string | undefined } {
  return { "aria-expanded": open, "aria-controls": open ? id : undefined };
}

/**
 * Flyout (FLYOUT-1, besluit operator 12-12-2026): een niet-modaal, aan zijn opener verankerd uitklapvenster, bijvoorbeeld
 * de groepen van de ingeklapte hoofdnavigatie. Geen `role="dialog"`: de flyout vangt de focus niet en de rest van de
 * pagina blijft bedienbaar; hij is een benoemde groep (`role="group"`) die de opener met `aria-expanded` en
 * `aria-controls` bestuurt. Plaatsing met Floating UI (`flip`, `shift`, `size` voor de maximale hoogte), via een portal.
 * Escape sluit en zet de focus terug op de opener; een klik buiten of focus die weggaat (ook vanaf de opener) sluit
 * zonder focus te verplaatsen. Bij openen gaat de focus naar het actieve of eerste item (`focusBijOpenen`). De
 * tabvolgorde is opener → items → element na de opener: Tab op de opener gaat de flyout in, Shift+Tab op het eerste
 * item terug naar de opener, Tab op het laatste item sluit en gaat verder na de opener (WCAG 2.4.3).
 * Beweging: de immersieve standaard *Ontvouwen vanuit de knop* (`flyout·1`, afgeleid van `menu·1`; catalogus
 * `tools/componenten/immersief/extra/flyout.mjs`): 200 ms schaal en doorzichtigheid vanuit de kant van de opener,
 * schaduw van niveau 3. Accent `flyout·3`: daarnaast een primaire rand aan de kant van de opener. Met animaties uit
 * direct de eindtoestand.
 */
export function Flyout({
  open,
  onSluit,
  ankerRef,
  id,
  label,
  labelledBy,
  plaatsing = "right-start",
  afstand = 8,
  ondermarge = 12,
  bovenmarge = 12,
  minHoogte = 200,
  focusBijOpenen = "actief",
  sluitBijFocusWeg = true,
  onKeyDown,
  immersief,
  className = "",
  "data-testid": testId,
  children,
}: FlyoutProps) {
  const immersieVariant = useImmersieVariant("flyout", immersief);
  const flyoutRef = useRef<HTMLDivElement | null>(null);
  const onSluitRef = useRef(onSluit);
  useLayoutEffect(() => {
    onSluitRef.current = onSluit;
  });
  // Eén sluitmelding per keer openen (Tab op het laatste item verplaatst de focus ook naar buiten).
  const geslotenRef = useRef(false);
  useLayoutEffect(() => {
    if (open) geslotenRef.current = false;
  }, [open]);
  const sluitRef = useRef((reden: FlyoutSluitreden) => {
    if (geslotenRef.current) return;
    geslotenRef.current = true;
    onSluitRef.current(reden);
  });
  const { refs, floatingStyles, placement } = useFloating({
    open,
    placement: plaatsing,
    strategy: "fixed",
    // top/left in plaats van transform: de ontvouwbeweging (`flyout·1`) animeert transform zelf.
    transform: false,
    whileElementsMounted: autoUpdate,
    // Volgorde: eerst de hoogte begrenzen op de ruimte vanaf de opener (de bovenkant blijft bij de opener), en pas
    // daarna omhoog schuiven als er minder dan `minHoogte` overblijft; nooit boven `bovenmarge` (de bovenbalk).
    // `flip` kijkt alleen naar de hoofdas, zodat een lange flyout niet naar `*-end` omklapt.
    middleware: [
      offset(afstand),
      flip({ padding: 8, crossAxis: false }),
      size({
        padding: { top: bovenmarge, bottom: ondermarge },
        apply({ availableHeight, elements }) {
          elements.floating.style.maxHeight = `${Math.max(minHoogte, Math.floor(availableHeight))}px`;
        },
      }),
      shift({ padding: { top: bovenmarge, left: 8, right: 8, bottom: ondermarge } }),
      ankerPlek,
    ],
  });

  useLayoutEffect(() => {
    if (open) refs.setReference(ankerRef.current);
  }, [open, ankerRef, refs]);

  // Focus bij openen (FLYOUT-1, ontwerpreview 12-12-2026): op het actieve of het eerste item.
  useLayoutEffect(() => {
    if (!open || focusBijOpenen === false) return;
    const flyout = flyoutRef.current;
    if (!flyout) return;
    const items = zichtbaarFocusbaar(flyout);
    const actief = focusBijOpenen === "actief" ? items.find((el) => el.matches(ACTIEF_ITEM)) : undefined;
    (actief ?? items[0])?.focus({ preventScroll: true });
  }, [open, focusBijOpenen]);

  // De opener: Tab gaat de flyout in (de flyout staat via een portal elders in de DOM; zo blijft de volgorde
  // opener → flyout → volgend element, WCAG 2.4.3). Focus die van de opener naar buiten gaat, sluit de flyout.
  useEffect(() => {
    const anker = ankerRef.current;
    if (!open || !anker) return;
    const bijToets = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || e.shiftKey || e.defaultPrevented) return;
      const eerste = flyoutRef.current ? zichtbaarFocusbaar(flyoutRef.current)[0] : undefined;
      if (!eerste) return;
      e.preventDefault();
      eerste.focus();
    };
    const bijBlur = (e: FocusEvent) => {
      if (!sluitBijFocusWeg) return;
      const volgend = e.relatedTarget;
      if (volgend instanceof Node && !flyoutRef.current?.contains(volgend) && !anker.contains(volgend)) {
        sluitRef.current("focus-weg");
      }
    };
    anker.addEventListener("keydown", bijToets);
    anker.addEventListener("focusout", bijBlur);
    return () => {
      anker.removeEventListener("keydown", bijToets);
      anker.removeEventListener("focusout", bijBlur);
    };
  }, [open, ankerRef, sluitBijFocusWeg]);

  useEffect(() => {
    if (!open) return;
    const bijKlikBuiten = (e: PointerEvent) => {
      const doel = e.target as Node | null;
      if (!doel || flyoutRef.current?.contains(doel) || ankerRef.current?.contains(doel)) return;
      sluitRef.current("buiten");
    };
    const bijToets = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.preventDefault();
      e.stopPropagation();
      sluitRef.current("escape");
      ankerRef.current?.focus();
    };
    document.addEventListener("pointerdown", bijKlikBuiten);
    document.addEventListener("keydown", bijToets, true);
    return () => {
      document.removeEventListener("pointerdown", bijKlikBuiten);
      document.removeEventListener("keydown", bijToets, true);
    };
  }, [open, ankerRef]);

  if (!open || typeof document === "undefined") return null;
  const kant = placement.split("-")[0];
  const eind = placement.endsWith("-end");
  const oorsprongX = kant === "right" ? "left" : kant === "left" ? "right" : eind ? "right" : "left";
  const oorsprongY = kant === "bottom" ? "top" : kant === "top" ? "bottom" : eind ? "bottom" : "top";
  const variant = immersief === false ? undefined : immersieVariant;
  return createPortal(
    <div
      ref={(el) => {
        flyoutRef.current = el;
        refs.setFloating(el);
      }}
      id={id}
      role="group"
      aria-label={labelledBy ? undefined : label}
      aria-labelledby={labelledBy}
      data-flyout=""
      data-plaatsing={placement}
      data-immersief={variant}
      data-im-rol={variant ? (immersieRolVoor(variant) ?? "ondersteunend") : undefined}
      data-testid={testId}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (e.defaultPrevented || e.key !== "Tab" || !flyoutRef.current) return;
        // Tab aan de randen van de flyout: Shift+Tab op het eerste item terug naar de opener (flyout blijft open),
        // Tab op het laatste item sluit en gaat naar het element na de opener.
        const items = zichtbaarFocusbaar(flyoutRef.current);
        const huidig = document.activeElement;
        if (e.shiftKey && huidig === items[0]) {
          e.preventDefault();
          ankerRef.current?.focus();
        } else if (!e.shiftKey && huidig === items[items.length - 1]) {
          e.preventDefault();
          const flyout = flyoutRef.current;
          sluitRef.current("tab");
          verplaatsFocusVanafAnker(ankerRef.current, "volgende", flyout);
        }
      }}
      onBlur={(e) => {
        if (!sluitBijFocusWeg) return;
        const volgend = e.relatedTarget;
        if (volgend instanceof Node && !flyoutRef.current?.contains(volgend) && !ankerRef.current?.contains(volgend)) {
          sluitRef.current("focus-weg");
        }
      }}
      style={{ ...floatingStyles, transformOrigin: `${oorsprongX} ${oorsprongY}` }}
      className={`z-50 flex flex-col overflow-hidden rounded-2xl border border-outline-variant bg-surface-container-lowest shadow-lg print:hidden ${className}`.trim()}
    >
      {children}
    </div>,
    document.body,
  );
}
