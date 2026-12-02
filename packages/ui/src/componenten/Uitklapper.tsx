import { useId, useState, type ReactNode } from "react";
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
  className = "",
  children,
}: UitklapperProps) {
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
    <>
      <Uitklapkop open={open} paneelId={id} meta={meta} kopNiveau={kopNiveau} onClick={wissel}>
        {titel}
      </Uitklapkop>
      {open || dichtInDom ? (
        <div id={id} hidden={!open} className={alsKaart ? "anim-uitklap mt-2 space-y-3" : "anim-uitklap pt-1"}>
          {children}
        </div>
      ) : null}
    </>
  );
  if (alsKaart) return <Kaart className={className}>{inhoud}</Kaart>;
  return <div className={className}>{inhoud}</div>;
}
