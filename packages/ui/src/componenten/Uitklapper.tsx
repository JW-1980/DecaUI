import { useId, useState, type ReactNode } from "react";
import { useImmersieVariant, type ImmersiefOptie } from "../animaties/immersie";
import { Kaart } from "./Kaart";
import { Uitklapkop } from "./Uitklapkop";

export interface UitklapperProps {
  /** De titel in de kop; de hele kop is de knop. */
  titel: ReactNode;
  /** Extra regel naast de titel, bijvoorbeeld een telling (`meta` van `Uitklapkop`). */
  meta?: ReactNode;
  /** Gecontroleerd: of het paneel open is. Geef dan ook `onOpenChange`. */
  open?: boolean;
  /** Wordt aangeroepen met de nieuwe toestand; ook bij ongecontroleerd gebruik. */
  onOpenChange?: (open: boolean) => void;
  /** Ongecontroleerd: de begintoestand; standaard dicht. */
  standaardOpen?: boolean;
  /** Zet de kop in een `h2`–`h4` voor de documentstructuur; standaard geen kop. */
  kopNiveau?: 2 | 3 | 4;
  /** In een `Kaart` (met rand en opvulling); standaard zonder kaart. */
  alsKaart?: boolean;
  /** Een eigen id voor het paneel (`aria-controls`); standaard een gegenereerd id. */
  paneelId?: string;
  /**
   * Houd het dichte paneel in de DOM met `hidden`, zodat `aria-controls` altijd naar een bestaand element wijst. Het
   * paneel blijft dan onzichtbaar voor schermlezers en de tabvolgorde. Standaard staat een dicht paneel niet in de pagina.
   */
  dichtInDom?: boolean;
  /** Per-scherm of expliciete opt-in voor immersieve uitklappervariant (`uitklapper·1`, `uitklapper·2`). */
  immersief?: ImmersiefOptie;
  className?: string;
  children: ReactNode;
}

/**
 * Inklapbaar blok: `Uitklapkop` (volle breedte, chevron, `aria-expanded`/`aria-controls`) met het paneel eronder.
 * Werkt gecontroleerd (`open` en `onOpenChange`) of ongecontroleerd (`standaardOpen`). Een dicht paneel staat niet in
 * de pagina, zodat de inhoud niet voor schermlezers of de tabvolgorde bereikbaar is.
 */
export function Uitklapper({
  titel,
  meta,
  open: gecontroleerdOpen,
  onOpenChange,
  standaardOpen = false,
  kopNiveau,
  alsKaart = false,
  paneelId,
  dichtInDom = false,
  immersief,
  className = "",
  children,
}: UitklapperProps) {
  const immersieVariant = useImmersieVariant("uitklapper", immersief);
  const [eigenOpen, setEigenOpen] = useState(standaardOpen);
  const gecontroleerd = gecontroleerdOpen !== undefined;
  const open = gecontroleerd ? gecontroleerdOpen : eigenOpen;
  const eigenId = useId();
  const id = paneelId ?? eigenId;
  const wissel = () => {
    const volgend = !open;
    if (!gecontroleerd) setEigenOpen(volgend);
    onOpenChange?.(volgend);
  };
  const inhoud = (
    <div data-immersief={immersief === false ? undefined : (immersieVariant ?? "uitklappen")}>
      <Uitklapkop open={open} paneelId={id} meta={meta} kopNiveau={kopNiveau} immersief={immersief !== false} onClick={wissel}>
        {titel}
      </Uitklapkop>
      {open || dichtInDom ? (
        <div
          data-uitklap-inhoud=""
          className={`grid transition-[grid-template-rows,opacity] duration-200 ease-[cubic-bezier(0.2,0,0,1)] [.animaties-uit_&]:transition-none ${
            open ? "grid-rows-[1fr] opacity-100 starting:grid-rows-[0fr] starting:opacity-0" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div id={id} hidden={!open} className={`min-h-0 overflow-hidden ${alsKaart ? "mt-2 space-y-3" : "pt-1"}`}>
            {children}
          </div>
        </div>
      ) : null}
    </div>
  );
  if (alsKaart) return <Kaart className={`${open ? "border-[var(--immersie-rand)] " : ""}${className}`.trim()}>{inhoud}</Kaart>;
  return <div className={className}>{inhoud}</div>;
}
