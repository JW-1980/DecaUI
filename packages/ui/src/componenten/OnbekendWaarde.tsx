import type { ReactNode } from "react";

export interface OnbekendWaardeProps {
  /** Spraaktekst; standaard "onbekend". */
  tekst?: string;
  /** Een eigen zichtbare inhoud in plaats van het streepje. */
  children?: ReactNode;
  className?: string;
}

/**
 * De vaste weergave van een ontbrekende waarde: een streepje voor het oog en "onbekend" voor de
 * schermlezer. Nooit een lege cel of een verzonnen nul.
 */
export function OnbekendWaarde({ tekst = "onbekend", children, className = "" }: OnbekendWaardeProps) {
  return (
    <span className={`text-on-surface-variant ${className}`}>
      {children ?? <span aria-hidden="true">—</span>}
      <span className="sr-only">{tekst}</span>
    </span>
  );
}
