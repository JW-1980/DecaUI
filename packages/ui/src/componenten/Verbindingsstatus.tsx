import { AlertTriangle, Loader2, ShieldCheck, Wifi, WifiOff } from "lucide-react";
import type { ReactNode } from "react";
import { Statusitem, type StatusitemToon } from "./Statusitem";

/**
 * De standen van de verbinding. `online`/`offline` zijn de netwerkmelding van de browser (`navigator.onLine`) in
 * de boekhouding; de andere vier zijn de realtime-verbinding van de Hub (`ConnectionState` van de chatclient).
 * *Online* zegt niets over de cloud of de sync; daarvoor is er `Syncstatus`.
 */
export type Verbindingsstand = "online" | "offline" | "verbinden" | "verbonden" | "herverbinden" | "niet-beschikbaar";

const STAND: Record<Verbindingsstand, { toon: StatusitemToon; icoon: ReactNode }> = {
  online: { toon: "succes", icoon: <Wifi size={14} /> },
  offline: { toon: "aandacht", icoon: <WifiOff size={14} /> },
  verbinden: { toon: "info", icoon: <Loader2 size={14} className="animate-spin motion-reduce:animate-none" /> },
  verbonden: { toon: "succes", icoon: <ShieldCheck size={14} /> },
  herverbinden: { toon: "aandacht", icoon: <Loader2 size={14} className="animate-spin motion-reduce:animate-none" /> },
  "niet-beschikbaar": { toon: "aandacht", icoon: <AlertTriangle size={14} /> },
};

export interface VerbindingsstatusProps {
  stand: Verbindingsstand;
  /** De korte tekst van de stand (Nederlands, uit de i18n van de app): *Online*, *Verbinden…*. */
  tekst: string;
  /** `role="status"` met `aria-live="polite"`; de Hub kondigt de wisseling aan, de statusbalk van de boekhouding niet. */
  live?: boolean;
  titel?: string;
  className?: string;
}

/** Het statusitem van de verbinding: pictogram en één kort woord in de kleur van de stand, die bij een wisseling overvloeit. */
export function Verbindingsstatus({ stand, tekst, live = false, titel, className }: VerbindingsstatusProps) {
  const s = STAND[stand];
  return (
    <Statusitem icoon={s.icoon} toon={s.toon} stand={stand} live={live} titel={titel} className={className}>
      {tekst}
    </Statusitem>
  );
}
