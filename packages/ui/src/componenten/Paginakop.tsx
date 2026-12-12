import { ArrowLeft } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { immersieRolVoor, useImmersieVariant, type ImmersiefOptie } from "../animaties/immersie";
import { Knop } from "./Knop";
import { MeerUitleg } from "./MeerUitleg";

export interface PaginakopTerug {
  /** Zichtbaar label; standaard "Terug". */
  label?: string;
  href?: string;
  onKlik?: () => void;
}

export interface PaginakopProps {
  titel: string;
  /**
   * Korte intro onder de titel: één zin (CLAUDE.md §4.14). Tekst staat in een `<p>`; een element (bijvoorbeeld met
   * een eigen `<p>`) staat in een `<div>`, zodat er nooit een geneste `<p>` ontstaat.
   */
  intro?: ReactNode;
  /** De rest van de intro, achter een "meer…"-link die ter plaatse uitklapt (`MeerUitleg`, dicht paneel in de DOM). */
  introMeer?: ReactNode;
  acties?: ReactNode;
  /** Extra uitleg naast de titel, bijvoorbeeld een begrip-knop van de app. */
  hulp?: ReactNode;
  /** Een terug-link op een vaste plaats boven de titel. */
  terug?: PaginakopTerug;
  /** Een badge of statuslabel naast de titel. */
  status?: ReactNode;
  /** Compacte variant voor instellingenschermen: kleinere titel en minder ruimte. */
  compact?: boolean;
  /** Per-scherm of expliciete opt-in voor immersieve paginakopvariant (`paginakop·D1`, `paginakop·2`). */
  immersief?: ImmersiefOptie;
  /**
   * `altijd` (standaard): de kop blijft bovenaan staan. `vanaf-sm`: pas vanaf 640px; op een telefoon schuift de kop mee
   * met de pagina, zodat een kop met titel, intro en actie niet de helft van het scherm inneemt (§4.14).
   */
  plakkend?: "altijd" | "vanaf-sm";
}

/** De dichtstbijzijnde scrollende ouder (of `#hoofdinhoud`); ook gebruikt door `FormulierVoet`. */
export function vindScrollOuder(el: HTMLElement): HTMLElement | null {
  let huidig = el.parentElement;
  while (huidig && huidig !== document.body && huidig !== document.documentElement) {
    if (huidig.id === "hoofdinhoud") return huidig;
    const { overflowY } = window.getComputedStyle(huidig);
    if (overflowY === "auto" || overflowY === "scroll" || overflowY === "overlay") {
      return huidig;
    }
    huidig = huidig.parentElement;
  }
  return null;
}

/** Kop van een pagina: één titel, een korte intro en de acties; op afdruk verdwijnen de acties. */
export function Paginakop({ titel, intro, introMeer, acties, hulp, terug, status, compact = false, immersief, plakkend = "altijd" }: PaginakopProps) {
  const immersieVariant = useImmersieVariant("paginakop", immersief);
  const wachterRef = useRef<HTMLDivElement>(null);
  const kopRef = useRef<HTMLDivElement>(null);
  const [verhoogd, setVerhoogd] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const wachter = wachterRef.current;
    const scrollOuder = wachter ? vindScrollOuder(wachter) : null;

    // De wachter is `absolute`: hij schuift alleen mee als zijn containing block (`offsetParent`) binnen de
    // scroll-ouder ligt (of die zelf is). Ligt het erbuiten (bijvoorbeeld `body` omdat geen voorouder in de
    // scroller gepositioneerd is), dan blijft de wachter staan en zou de kop nooit verhoogd worden; dan geldt de
    // scrollpositie als terugval (review F7).
    const houder = wachter?.offsetParent ?? null;
    const wachterSchuiftMee =
      scrollOuder === null || houder === null || houder === scrollOuder || scrollOuder.contains(houder);

    if (typeof IntersectionObserver !== "undefined" && wachter && wachterSchuiftMee) {
      const waarnemer = new IntersectionObserver(
        (entries) => {
          const entry = entries[entries.length - 1];
          if (!entry) return;
          const bovenUitBeeld =
            !entry.isIntersecting &&
            (entry.rootBounds === null || entry.boundingClientRect.top <= entry.rootBounds.top);
          setVerhoogd(bovenUitBeeld);
        },
        {
          root: scrollOuder,
          rootMargin: "8px 0px 0px 0px",
          threshold: 0,
        },
      );
      waarnemer.observe(wachter);
      return () => waarnemer.disconnect();
    }

    const doel: HTMLElement | Window = scrollOuder ?? window;
    const controleerScroll = () => {
      const y = scrollOuder ? scrollOuder.scrollTop : window.scrollY;
      setVerhoogd(y > 8);
    };
    controleerScroll();
    doel.addEventListener("scroll", controleerScroll, { passive: true });
    return () => doel.removeEventListener("scroll", controleerScroll);
  }, []);

  // Scroll-padding gelijk aan de hoogte van de plakkende kop, zodat een element dat in beeld wordt gescrold
  // (focus, ankers, scrollIntoView) niet onder de kop verdwijnt.
  useEffect(() => {
    const kop = kopRef.current;
    if (typeof window === "undefined" || !kop) return;
    const ouder = vindScrollOuder(kop) ?? document.documentElement;
    const zet = () => {
      const plakt = getComputedStyle(kop).position === "sticky";
      ouder.style.scrollPaddingTop = plakt ? `${Math.ceil(kop.getBoundingClientRect().height)}px` : "";
    };
    zet();
    if (typeof ResizeObserver === "undefined") return () => (ouder.style.scrollPaddingTop = "");
    const waarnemer = new ResizeObserver(zet);
    waarnemer.observe(kop);
    return () => {
      waarnemer.disconnect();
      ouder.style.scrollPaddingTop = "";
    };
  }, [plakkend]);

  // Verhoogd op een smal scherm: de kop klapt in tot één compacte regel met alleen de titel (§4.14).
  const smalIn = verhoogd ? "max-sm:hidden" : "";

  const terugInhoud = (
    <>
      <ArrowLeft size={16} aria-hidden="true" />
      {terug?.label ?? "Terug"}
    </>
  );
  return (
    <>
      <div
        ref={wachterRef}
        aria-hidden="true"
        // Buiten de flow (absolute, nul groot): geen extra `gap` in een flex- of grid-ouder (review #3310).
        data-paginakop-wachter=""
        className="pointer-events-none absolute m-0! h-0 w-0 print:hidden"
      />
      <div
        ref={kopRef}
        data-paginakop=""
        data-immersief={immersief === false ? undefined : (immersieVariant ?? "optillen")}
        data-im-rol={immersief === false ? undefined : immersieRolVoor(immersieVariant)}
        data-verhoogd={verhoogd ? "" : undefined}
        className={`@container ${plakkend === "vanaf-sm" ? "static sm:sticky sm:top-0" : "sticky top-0"} z-20 border-b transition-[background-color,box-shadow,border-color] duration-150 [.animaties-uit_&]:transition-none print:static print:bg-transparent print:shadow-none ${
          compact ? "pb-3" : "pb-4"
        } ${
          // Pas als er inhoud onder de kop schuift, wordt zij dekkend: het paneelvlak van het podium (gelijk aan
          // het paneel eronder) met de standaard scheidingslijn. Niet verhoogd blijft het podiumglas zichtbaar.
          verhoogd
            ? // F-D (PODIUMNEXT-1): een duidelijke onderrand en een kopie van de podiumhoek, zodat inhoud die onder de kop
              // schuift zichtbaar wordt afgesneden en niet half lijkt te ontbreken.
              "border-outline bg-[var(--podium-van,var(--color-surface-container-lowest))] pt-2 shadow-[0_10px_18px_-10px_var(--immersie-schaduw)] max-sm:pb-2"
            : "border-outline-variant"
        }`}
      >
        {terug ? (
          <div className={`mb-2 print:hidden ${smalIn}`}>
            {terug.href ? (
              <a
                href={terug.href}
                onClick={(e) => {
                  if (terug.onKlik) {
                    e.preventDefault();
                    terug.onKlik();
                  }
                }}
                className="inline-flex min-h-11 items-center gap-1 text-body-md text-primary underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-secondary"
              >
                {terugInhoud}
              </a>
            ) : (
              <Knop variant="link" onClick={terug.onKlik} className="inline-flex min-h-11 items-center gap-1 text-body-md">
                {terugInhoud}
              </Knop>
            )}
          </div>
        ) : null}
        {/* Titel en acties delen een regel zolang de titel minstens 20rem houdt; anders gaan de acties eronder. Een
            raster met `max-content` voor de acties drukte de titel bij veel filtervelden tot één woord per regel. */}
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="min-w-0 flex-[1_1_20rem]">
            {hulp || status ? (
              <div className="flex flex-wrap items-center gap-2">
                {/* Titel en hulpknop blijven op één regel; alleen de statusbadge mag eronder afbreken (grafische review 08-12-2026). */}
                <div className="flex min-w-0 items-center gap-2">
                  <h1 data-werkplekkop={compact ? undefined : ""} className={`${compact ? "text-headline-md" : "text-headline-lg"} text-on-surface ${verhoogd ? "max-sm:text-title-md [overflow-wrap:anywhere]" : ""}`}>{titel}</h1>
                  {hulp ? <span className="shrink-0">{hulp}</span> : null}
                </div>
                {status}
              </div>
            ) : (
              <h1 data-werkplekkop={compact ? undefined : ""} className={`${compact ? "text-headline-md" : "text-headline-lg"} text-on-surface ${verhoogd ? "max-sm:text-title-md [overflow-wrap:anywhere]" : ""}`}>{titel}</h1>
            )}
            <div className={smalIn}>
            {intro && introMeer ? (
              <MeerUitleg kort={intro} meer={introMeer} grootte="inleiding" dichtInDom className="max-w-3xl" />
            ) : intro ? (
              typeof intro === "string" || typeof intro === "number" ? (
                <p className={`mt-1 max-w-3xl text-on-surface-variant ${compact ? "text-body-md" : "text-body-lg"}`}>{intro}</p>
              ) : (
                <div className={`mt-1 max-w-3xl text-on-surface-variant ${compact ? "text-body-md" : "text-body-lg"}`}>{intro}</div>
              )
            ) : null}
            </div>
          </div>
          {acties ? <div className={`${smalIn} flex min-w-0 max-w-full flex-wrap items-center gap-2 print:hidden`}>{acties}</div> : null}
        </div>
      </div>
    </>
  );
}
