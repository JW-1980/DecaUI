import { AlertTriangle, Check } from "lucide-react";
import { useEffect, useRef } from "react";

export type StapperVariatie = "compact" | "cards" | "chips";

export interface StapperProps {
  /** De namen van de stappen, in volgorde. */
  stappen: readonly string[];
  /** De huidige stap, 1-based. */
  huidig: number;
  /** Toegankelijke naam van de stapnavigatie. */
  label: string;
  /**
   * Alleen als de gebruiker op een stap mag springen. Zonder deze functie is de stapper
   * informatie: de stappen zijn dan geen knoppen.
   */
  onKies?: (nummer: number) => void;
  /** Of ook een nog niet bezochte stap gekozen mag worden (bijvoorbeeld de IB-aangifte). */
  vrijKiesbaar?: boolean;
  /**
   * De stappen die echt zijn afgerond. Zonder deze lijst geldt de eenvoudige regel: elke stap
   * vóór de huidige is afgerond. Een wizard die vrij springen toestaat, geeft hier de stappen die
   * de gebruiker met *Volgende* heeft doorlopen.
   */
  afgerond?: readonly number[];
  variatie?: StapperVariatie;
  /** Laat de stapper ook buiten de chips-variant horizontaal scrollen, op elk schermformaat. */
  horizontaalScrollend?: boolean;
  /** Stappen met een fout: ze krijgen een eigen pictogram en tekst, nooit alleen een kleur. */
  fouten?: readonly number[];
  /** Toont op een smal scherm alleen `2/4` in plaats van de volledige stapnaam. */
  compacteTeller?: boolean;
  className?: string;
}

/**
 * Eén stapper voor alle meerstapsformulieren (ontwerp S-10 en de wizardreview van 06-11-2026).
 *
 * De vaste regels: de actieve stap draagt `aria-current="step"`, een afgeronde stap toont een
 * vinkje én de toestand voor een schermlezer, kleur is nooit de enige betekenisdrager en een stap
 * is alleen een knop als de aanroeper kiezen toestaat. In de `chips`-variant schuift de lijst naar
 * de actieve stap, zodat die op een smal venster niet buiten beeld staat (schermaudit 07-11).
 */
export function Stapper({
  stappen,
  huidig,
  label,
  onKies,
  vrijKiesbaar = false,
  afgerond,
  variatie = "compact",
  horizontaalScrollend = false,
  fouten,
  compacteTeller = false,
  className = "",
}: StapperProps) {
  const lijstRef = useRef<HTMLOListElement | null>(null);
  const actiefRef = useRef<HTMLLIElement | null>(null);

  useEffect(() => {
    if (variatie !== "chips" && !horizontaalScrollend) return;
    const lijst = lijstRef.current;
    const actief = actiefRef.current;
    if (!lijst || !actief) return;
    const lijstBox = lijst.getBoundingClientRect();
    const actiefBox = actief.getBoundingClientRect();
    // Alleen schuiven als de actieve stap buiten het zichtbare deel valt; nooit de pagina zelf
    // laten verspringen (dat gebeurt niet met `scrollLeft` op de lijst).
    if (actiefBox.left >= lijstBox.left && actiefBox.right <= lijstBox.right) return;
    if (typeof lijst.scrollTo !== "function") return;
    // Zowel de eigen schakelaar als systeemvoorkeur voor minder beweging zetten vloeiend scrollen uit.
    const osMinder = typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const verminderdBeweging = osMinder || (typeof document !== "undefined" && document.documentElement.classList.contains("animaties-uit"));
    lijst.scrollTo({
      left: lijst.scrollLeft + (actiefBox.left - lijstBox.left) - 8,
      behavior: verminderdBeweging ? "auto" : "smooth",
    });
  }, [huidig, variatie, horizontaalScrollend]);

  if (stappen.length === 0) return null;
  const raster =
    stappen.length >= 4 ? "sm:grid-cols-4" : stappen.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2";
  const scrollend = variatie === "chips" || horizontaalScrollend;
  const voortgang = stappen.length > 1 ? Math.min(1, Math.max(0, (huidig - 1) / (stappen.length - 1))) : 0;
  return (
    <nav aria-label={label} className={className} data-immersief="actieve-plek">
      <div className="relative">
        {variatie === "cards" && !scrollend && stappen.length > 1 ? (
          <span aria-hidden="true" className="pointer-events-none absolute left-8 right-8 top-[22px] hidden h-0.5 overflow-hidden rounded-full bg-outline-variant sm:block print:hidden">
            <span
              data-stapper-voortgang=""
              className="block h-full w-full origin-left bg-[var(--immersie-accent-2)] transition-transform duration-200 [.animaties-uit_&]:transition-none"
              style={{ transform: `scaleX(${voortgang})` }}
            />
          </span>
        ) : null}
        <ol
          ref={lijstRef}
          className={
            scrollend
              ? "relative flex gap-2 overflow-x-auto pb-1"
              : variatie === "cards"
                ? `relative grid gap-2 ${raster}`
                : "relative flex flex-wrap items-center gap-2"
          }
        >
        {stappen.map((naam, index) => {
          const nummer = index + 1;
          const actief = nummer === huidig;
          const klaar = afgerond ? afgerond.includes(nummer) : nummer < huidig;
          const fout = !actief && (fouten?.includes(nummer) ?? false);
          const toegankelijk = vrijKiesbaar || nummer <= huidig;
          // De actieve stap is nooit "afgerond", ook niet als hij in `afgerond` staat: de gebruiker
          // bewerkt hem nu. Anders zou de stapper een vinkje en "afgerond" naast `aria-current`
          // zetten, terwijl de stap nog open is.
          const toestand = actief ? "huidige stap" : fout ? "fout" : klaar ? "afgerond" : "nog niet afgerond";
          const toonVinkje = klaar && !actief && !fout;
          const inhoud = (
            <>
              <span
                aria-hidden="true"
                className={`flex size-7 shrink-0 items-center justify-center rounded-full border text-label-md ${
                  fout
                    ? "border-status-kritiek-rand bg-status-kritiek-vlak text-status-kritiek-tekst"
                    : toonVinkje
                      ? "border-status-succes-rand bg-status-succes-vlak text-status-succes-tekst"
                      : actief
                        ? "border-primary bg-primary text-on-primary"
                        : "border-outline text-on-surface-variant"
                }`}
              >
                {fout ? <AlertTriangle size={15} /> : toonVinkje ? <Check size={15} /> : nummer}
              </span>
              <span className={`min-w-0 ${scrollend ? "whitespace-nowrap" : ""} ${compacteTeller ? "hidden sm:inline" : ""}`}>{naam}</span>
              {compacteTeller ? (
                <span className="whitespace-nowrap sm:hidden">
                  {nummer}/{stappen.length}
                </span>
              ) : null}{" "}
              <span className="sr-only">({toestand})</span>
            </>
          );
          const klassen = `relative z-10 flex min-h-11 items-center gap-2 rounded-lg border px-2 text-left text-body-sm transition-colors duration-150 ${
            actief
              ? "border-primary bg-surface-container-low text-on-surface ring-1 ring-primary"
              : fout
                ? "border-status-kritiek-rand bg-status-kritiek-vlak text-status-kritiek-tekst"
                : klaar
                  ? "border-status-succes-rand bg-status-succes-vlak text-on-surface"
                  : "border-outline-variant bg-surface-container-lowest text-on-surface-variant"
          } ${variatie === "chips" ? "rounded-full" : ""}`;
          return (
            <li
              key={`${nummer}-${naam}`}
              ref={actief ? actiefRef : undefined}
              className={scrollend ? "shrink-0" : undefined}
              data-stap={nummer}
              data-stap-stand={actief ? "actief" : fout ? "fout" : klaar ? "afgerond" : "wacht"}
            >
              {onKies ? (
                <button
                  type="button"
                  onClick={() => {
                    if (toegankelijk) onKies(nummer);
                  }}
                  disabled={!toegankelijk}
                  aria-current={actief ? "step" : undefined}
                  className={`${klassen} disabled:cursor-not-allowed disabled:opacity-60`}
                >
                  {inhoud}
                </button>
              ) : (
                <span aria-current={actief ? "step" : undefined} className={klassen}>
                  {inhoud}
                </span>
              )}
            </li>
          );
        })}
        </ol>
        {(variatie !== "cards" || scrollend) && stappen.length > 1 ? (
          <div aria-hidden="true" className="mt-2 h-1 w-full overflow-hidden rounded-full bg-surface-container-high print:hidden">
            <span
              data-stapper-voortgang=""
              className="block h-full w-full origin-left bg-[var(--immersie-accent-2)] transition-transform duration-200 [.animaties-uit_&]:transition-none"
              style={{ transform: `scaleX(${voortgang})` }}
            />
          </div>
        ) : null}
      </div>
    </nav>
  );
}
