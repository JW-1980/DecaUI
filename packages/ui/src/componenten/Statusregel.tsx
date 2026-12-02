import type { ReactNode } from "react";

import { toonIcoon, type Toon } from "./Status";

export interface StatusregelProps {
  /** Semantische toon; bepaalt kleur en pictogram. */
  toon?: Toon;
  /** Laat de regel voorlezen als status (beleefd) of als alert (direct). */
  live?: "status" | "alert" | false;
  children: ReactNode;
  className?: string;
}

const stijl: Record<Toon, string> = {
  succes: "text-status-succes-tekst",
  aandacht: "text-status-aandacht-tekst",
  kritiek: "text-status-kritiek-tekst",
  info: "text-status-info-tekst",
  neutraal: "text-on-surface-variant",
};

/**
 * Een korte uitkomst van een handeling, direct bij de knop of het veld. De regel is geen label en
 * geen toast: zij blijft staan tot de volgende handeling en wordt alleen met `live` aangekondigd.
 */
export function Statusregel({ toon = "neutraal", live = false, children, className = "" }: StatusregelProps) {
  return (
    <p
      role={live === false ? undefined : live}
      aria-live={live === "status" ? "polite" : live === "alert" ? "assertive" : undefined}
      aria-atomic={live === false ? undefined : true}
      className={`flex items-start gap-2 text-body-sm ${stijl[toon]} ${className}`}
    >
      <span aria-hidden="true" className="mt-0.5 inline-flex shrink-0">
        {toonIcoon(toon, 16)}
      </span>
      <span className="min-w-0 [overflow-wrap:anywhere]">{children}</span>
    </p>
  );
}
