import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { Statuslabel, type Toon } from "./Status";
import { Voortgangsbalk } from "./Voortgangsbalk";

export interface LijstregelProps {
  /** De tekst links, bijvoorbeeld "Ongeboekte bankmutaties". */
  label: ReactNode;
  /** Een kleinere regel onder het label, bijvoorbeeld "2025 · Beoordeling". */
  subtekst?: ReactNode;
  /** Een getal rechts, in tabelcijfers. Wordt niet getoond als er een `badge` is. */
  getal?: ReactNode;
  /** Een statuslabel rechts (pictogram + tekst + kleur, D-4). Gaat vóór `getal`. */
  badge?: { toon: Toon; tekst: string };
  /** Een voortgangsbalk onder de regel (0–100). */
  voortgang?: number;
  /** Toegankelijke naam van de balk en de tekst ernaast, bijvoorbeeld "72% gereed". */
  voortgangLabel?: string;
  /** Optionele koppeling voor doorklikken naar het onderliggende dossier of scherm (§11.2, §11.3). */
  href?: string;
  /** Optionele klikactie wanneer geen `href` wordt gebruikt. */
  onClick?: () => void;
  /** `li` binnen een `ul`/`ol`, anders `div` (standaard). */
  element?: "li" | "div";
  /**
   * Optioneel pictogramvlak links (PodiumNext-werklijst, STIJLGIDS §7): decoratief, de tekst draagt de betekenis.
   * `ai` paars en gestippeld, `kritiek` (te laat) rood, `aandacht` (hulp nodig) amber, `gewoon` licht primair.
   */
  pictogram?: ReactNode;
  pictogramToon?: LijstregelPictogramToon;
  /**
   * Toon een pijl rechts als zichtbaar teken dat de regel doorklikt (STIJLGIDS §7). Alleen met `href` of `onClick`.
   * Met een `pictogram` staat het statuslabel op een smal scherm onder de titel in plaats van ernaast.
   */
  pijl?: boolean;
}

export type LijstregelPictogramToon = "gewoon" | "ai" | "kritiek" | "aandacht";

const PICTOGRAMVLAK: Record<LijstregelPictogramToon, string> = {
  gewoon: "bg-surface-container-high text-primary",
  ai: "border border-dashed border-[var(--pn-ai-rand,currentColor)] bg-[var(--pn-ai-vlak,transparent)] text-[var(--pn-ai,currentColor)]",
  kritiek: "bg-status-kritiek-vlak text-status-kritiek-tekst",
  aandacht: "bg-status-aandacht-vlak text-status-aandacht-tekst",
};

/**
 * Lijstregel (ONTWERP-CIJFERVELD-B): één regel in een kaartlijst met links een label en rechts een statuslabel of een
 * getal, met een scheidingslijn onder elke regel behalve de laatste en optioneel een voortgangsbalk. Voor werkvoorraad,
 * signalen, termijnen en dossiers op de werkomgevingsdashboards. Getallen komen van de aanroeper; het component rekent
 * niets.
 */
export function Lijstregel({ label, subtekst, getal, badge, voortgang, voortgangLabel, href, onClick, element = "div", pictogram, pictogramToon = "gewoon", pijl = false }: LijstregelProps) {
  const Element = element;
  const inhoud = (
    <>
      <div className={`flex justify-between gap-2 ${pictogram ? "items-center" : "items-baseline"}`}>
        {pictogram ? (
          <span
            aria-hidden="true"
            data-pictogramvlak={pictogramToon}
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md ${PICTOGRAMVLAK[pictogramToon]}`}
          >
            {pictogram}
          </span>
        ) : null}
        <div className="min-w-0 flex-1">
          <div className="text-on-surface">{label}</div>
          {subtekst ? <div className="text-body-sm text-on-surface-variant">{subtekst}</div> : null}
          {badge && pictogram ? (
            <div className="mt-1 sm:hidden" data-badge-onder="">
              <Statuslabel toon={badge.toon} afbreken>
                {badge.tekst}
              </Statuslabel>
            </div>
          ) : null}
        </div>
        {badge ? (
          <span className={pictogram ? "hidden shrink-0 sm:inline-flex" : "contents"}>
            <Statuslabel toon={badge.toon} afbreken>
              {badge.tekst}
            </Statuslabel>
          </span>
        ) : getal !== undefined && getal !== null ? (
          <span className="shrink-0 font-semibold tabular-nums text-on-surface">{getal}</span>
        ) : null}
        {pijl && (href || onClick) ? (
          <ChevronRight aria-hidden="true" data-lijstregel-pijl="" size={18} className="shrink-0 text-on-surface-variant" />
        ) : null}
      </div>
      {voortgang !== undefined ? (
        <div className="mt-1 flex items-center gap-2">
          <div className="min-w-0 flex-1">
            <Voortgangsbalk label={voortgangLabel ?? `${Math.round(voortgang)}%`} percentage={voortgang} />
          </div>
          {voortgangLabel ? <span className="shrink-0 text-body-sm text-on-surface-variant">{voortgangLabel}</span> : null}
        </div>
      ) : null}
    </>
  );
  const interactiefKlasse =
    "-mx-2 block rounded-md px-2 py-1 transition-colors hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary";
  return (
    <Element className="border-b border-outline-variant py-2 text-body-md last:border-b-0" data-lijstregel="">
      {href ? (
        <a href={href} onClick={onClick} className={interactiefKlasse}>
          {inhoud}
        </a>
      ) : onClick ? (
        <button type="button" onClick={onClick} className={`${interactiefKlasse} w-full text-left`}>
          {inhoud}
        </button>
      ) : (
        inhoud
      )}
    </Element>
  );
}
