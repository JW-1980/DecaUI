import type { ReactNode } from "react";
import { Knop } from "./Knop";
import { Melding } from "./Status";

export interface LegeToestandProps {
  icoon: ReactNode;
  titel: string;
  children?: ReactNode;
  actie?: ReactNode;
  /** Kopniveau van de titel (standaard 3: binnen een kaart met een h2). */
  niveau?: 1 | 2 | 3;
  /** Minimale hoogte, zodat een lege en een gevulde toestand niet verspringen. */
  minHoogte?: number | string;
}

/** Lege toestand: waarom het leeg is en één duidelijke vervolgactie (UI-spec §4, §9). */
export function LegeToestand({ icoon, titel, children, actie, niveau = 3, minHoogte }: LegeToestandProps) {
  const Kop = `h${niveau}` as const;
  return (
    <div className="flex flex-col items-center px-4 py-8 text-center" style={minHoogte !== undefined ? { minHeight: minHoogte } : undefined}>
      <div
        aria-hidden="true"
        className="mb-3 flex size-12 items-center justify-center rounded-lg border border-outline-variant bg-surface-container-low text-on-surface-variant"
      >
        {icoon}
      </div>
      <Kop className="text-headline-sm text-on-surface">{titel}</Kop>
      {children ? <div className="mt-1 max-w-md text-body-md text-on-surface-variant">{children}</div> : null}
      {actie ? <div className="mt-4">{actie}</div> : null}
    </div>
  );
}

export interface TabelLeegProps {
  /** Aantal kolommen dat de rij overspant. */
  kolommen: number;
  children?: ReactNode;
  /** Eén duidelijke vervolgactie, bijvoorbeeld "Factuur maken". */
  actie?: ReactNode;
}

/**
 * Een lege rij in een tabel, met dezelfde uitleg en actie als `LegeToestand`. Zo krijgt een lege
 * tabel nooit een kale, betekenisloze regel.
 */
export function TabelLeeg({ kolommen, children = "Nog geen gegevens.", actie }: TabelLeegProps) {
  return (
    <tr role="row" data-tabel-leeg="">
      <td role="cell" colSpan={Math.max(1, kolommen)} className="px-3 py-6 text-center text-body-md text-on-surface-variant">
        <p>{children}</p>
        {actie ? <div className="mt-3 flex justify-center">{actie}</div> : null}
      </td>
    </tr>
  );
}

export interface FoutToestandProps {
  titel: string;
  children?: ReactNode;
  /** Technische code voor support, los van de begrijpelijke uitleg. */
  foutcode?: string;
  onOpnieuw?: () => void;
  opnieuwLabel?: string;
  minHoogte?: number | string;
}

/** Een fout die zowel de uitleg (`Melding`) als de lege toestand (`LegeToestand`) combineert. */
export function FoutToestand({ titel, children, foutcode, onOpnieuw, opnieuwLabel = "Opnieuw proberen", minHoogte }: FoutToestandProps) {
  return (
    <div style={minHoogte !== undefined ? { minHeight: minHoogte } : undefined}>
      <Melding
        toon="kritiek"
        titel={titel}
        foutcode={foutcode}
        acties={
          onOpnieuw ? (
            <Knop variant="secundair" onClick={onOpnieuw}>
              {opnieuwLabel}
            </Knop>
          ) : undefined
        }
      >
        {children}
      </Melding>
    </div>
  );
}

/** Skelet tijdens het laden; nooit een witte pagina (UI-spec §9). */
export function Skelet({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`anim-skelet rounded-md bg-surface-container-high ${className}`} />;
}

/** Laadgebied: kondigt het laden aan voor schermlezers. */
export function Laden({ label, children, minHoogte }: { label: string; children: ReactNode; minHoogte?: number | string }) {
  return (
    <div role="status" aria-live="polite" aria-busy="true" style={minHoogte !== undefined ? { minHeight: minHoogte } : undefined}>
      <span className="sr-only">{label}</span>
      {children}
    </div>
  );
}
