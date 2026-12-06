import type { ReactNode } from "react";

export interface SectiekopProps {
  /** De titel van de sectie. */
  titel: ReactNode;
  /** Het kopniveau voor de documentstructuur; standaard 2. */
  kopNiveau?: 2 | 3 | 4;
  /** Acties of status rechts van de titel (knoppen, een menu, een telling). Op een smal scherm lopen ze door. */
  acties?: ReactNode;
  /** Een eigen id voor de kop, bijvoorbeeld voor `aria-labelledby` van de sectie. */
  id?: string;
  className?: string;
}

const titelStijl: Record<2 | 3 | 4, string> = {
  2: "text-title-lg",
  3: "text-title-md",
  4: "text-title-sm",
};

/**
 * Kop van een sectie met de titel links en acties of status rechts. Op een smal scherm loopt het rechterdeel door
 * naar een volgende regel in plaats van de titel samen te drukken; een lange titel breekt af.
 */
export function Sectiekop({ titel, kopNiveau = 2, acties, id, className = "" }: SectiekopProps) {
  const Kop = `h${kopNiveau}` as "h2" | "h3" | "h4";
  return (
    <div className={`flex flex-wrap items-center justify-between gap-2 ${className}`.trim()}>
      <Kop id={id} className={`min-w-0 [overflow-wrap:anywhere] ${titelStijl[kopNiveau]} text-on-surface`}>
        {titel}
      </Kop>
      {acties ? <div className="flex flex-wrap items-center gap-2 text-body-sm text-on-surface-variant">{acties}</div> : null}
    </div>
  );
}
