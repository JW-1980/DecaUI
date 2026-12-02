import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

/**
 * Intern bouwblok van de familie *uitklappen* (docs/IMMERSIEF-BEELDTAAL.md): hoogte en doorzichtigheid veranderen in
 * één vloeiende beweging (grid-rijen 0fr naar 1fr, 200 ms) en de pijl draait. Het paneel blijft in de DOM; dicht is het
 * `visibility: hidden`, dus onbereikbaar voor schermlezers en de tabvolgorde. Zonder beweging bij
 * `prefers-reduced-motion` en bij de schakelaar *Animaties* (`html.animaties-uit`). Niet publiek: Revisiehistorie,
 * Tijdlijn, Herkomstlabel en Handelingregel gebruiken het.
 */
export const ZONDER_BEWEGING = "motion-reduce:transition-none [.animaties-uit_&]:transition-none";

export function UitklapVlak({ id, open, children, className = "" }: { id: string; open: boolean; children: ReactNode; className?: string }) {
  return (
    <div
      id={id}
      data-open={open ? "" : undefined}
      className={`grid transition-[grid-template-rows,opacity] duration-200 ease-[cubic-bezier(0.2,0,0,1)] ${ZONDER_BEWEGING} ${
        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
      } ${className}`}
    >
      <div className={`min-h-0 overflow-hidden transition-[visibility] duration-200 ${ZONDER_BEWEGING} ${open ? "visible" : "invisible"}`}>{children}</div>
    </div>
  );
}

/** De draaiende pijl van een uitklapknop. */
export function UitklapPijl({ open, grootte = 16 }: { open: boolean; grootte?: number }) {
  return (
    <ChevronDown
      size={grootte}
      aria-hidden="true"
      data-uitklap-chevron=""
      className={`shrink-0 transition-transform duration-200 ${ZONDER_BEWEGING} ${open ? "rotate-180" : ""}`}
    />
  );
}
