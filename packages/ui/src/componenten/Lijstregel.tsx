import type { ReactNode } from "react";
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
  /** `li` binnen een `ul`/`ol`, anders `div` (standaard). */
  element?: "li" | "div";
}

/**
 * Lijstregel (ONTWERP-CIJFERVELD-B): één regel in een kaartlijst met links een label en rechts een statuslabel of een
 * getal, met een scheidingslijn onder elke regel behalve de laatste en optioneel een voortgangsbalk. Voor werkvoorraad,
 * signalen, termijnen en dossiers op de werkomgevingsdashboards. Getallen komen van de aanroeper; het component rekent
 * niets.
 */
export function Lijstregel({ label, subtekst, getal, badge, voortgang, voortgangLabel, element = "div" }: LijstregelProps) {
  const Element = element;
  return (
    <Element className="border-b border-outline-variant py-2 text-body-md last:border-b-0" data-lijstregel="">
      <div className="flex items-baseline justify-between gap-2">
        <div className="min-w-0">
          <div className="text-on-surface">{label}</div>
          {subtekst ? <div className="text-body-sm text-on-surface-variant">{subtekst}</div> : null}
        </div>
        {badge ? (
          <Statuslabel toon={badge.toon} afbreken>
            {badge.tekst}
          </Statuslabel>
        ) : getal !== undefined && getal !== null ? (
          <span className="shrink-0 font-semibold tabular-nums text-on-surface">{getal}</span>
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
    </Element>
  );
}
