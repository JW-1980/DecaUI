import type { ReactNode } from "react";

export interface BinnenvakProps {
  /** Korte titel boven de inhoud; optioneel. */
  titel?: ReactNode;
  /** Toelichting onder de titel. */
  hulp?: ReactNode;
  children: ReactNode;
  className?: string;
}

/**
 * Een omlijnd blok binnen een kaart of formulier, voor een subgroep die niet zelf een kaart is.
 * Houdt de binnenmarge, rand en hoekradius gelijk in plaats van per scherm opnieuw gekozen.
 */
export function Binnenvak({ titel, hulp, children, className = "" }: BinnenvakProps) {
  return (
    <div className={`min-w-0 rounded-lg border border-outline-variant p-4 ${className}`}>
      {titel ? <p className="text-title-md text-on-surface">{titel}</p> : null}
      {hulp ? <p className="mt-1 text-body-sm text-on-surface-variant">{hulp}</p> : null}
      <div className={titel || hulp ? "mt-3" : ""}>{children}</div>
    </div>
  );
}
