import type { ReactNode } from "react";
import { useImmersieVariant, type ImmersiefOptie } from "../animaties/immersie";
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
  /**
   * Immersieve variant (IMMERSIEF-STANDAARD-1): standaard `toestanden·4` *Skelet naar inhoud* (de toestand vaagt in
   * 400 ms in op de plek van de inhoud, zonder te zweven). `false` laat haar statisch.
   */
  immersief?: ImmersiefOptie;
}

/** Lege toestand: waarom het leeg is en één duidelijke vervolgactie (UI-spec §4, §9). */
export function LegeToestand({ icoon, titel, children, actie, niveau = 3, minHoogte, immersief }: LegeToestandProps) {
  const Kop = `h${niveau}` as const;
  const immersieVariant = useImmersieVariant("toestanden", immersief);
  return (
    <div
      data-lege-toestand=""
      data-immersief={immersief === false ? undefined : (immersieVariant ?? "lege-toestand")}
      data-im-rol={immersief === false ? undefined : "functioneel"}
      className="flex flex-col items-center px-4 py-8 text-center" style={minHoogte !== undefined ? { minHeight: minHoogte } : undefined}>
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

/**
 * Laadgebied: kondigt het laden aan voor schermlezers (besluit COMPONENT-LADEN-1, 08-12-2026). Het `role="status"`-element
 * draagt alleen de aankondiging en **geen** `aria-busy`: een live-regio met `aria-busy` wordt door schermlezers
 * uitgesteld tot het laden klaar is. `aria-busy` hoort op de container die laadt (bijv. de `Kaart`, N3 van
 * ONTWERP-MOBBACK-1); `Laden` zet het zelf nergens. De `children` (meestal een skelet) staan naast de aankondiging.
 */
export function Laden({ label, children, minHoogte, immersief }: { label: string; children?: ReactNode; minHoogte?: number | string; immersief?: ImmersiefOptie }) {
  const immersieVariant = useImmersieVariant("toestanden", immersief);
  return (
    <div
      data-laden=""
      data-immersief={immersief === false ? undefined : (immersieVariant ?? "bezig")}
      data-im-rol={immersief === false ? undefined : "bezig"} style={minHoogte !== undefined ? { minHeight: minHoogte } : undefined}>
      <p role="status" aria-live="polite" className="sr-only">
        {label}
      </p>
      {children}
    </div>
  );
}
