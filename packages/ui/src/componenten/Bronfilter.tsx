import { BRON_KOP, bronIcoon, type HandelingBronSoort } from "./Herkomstlabel";
import type { ReactNode } from "react";
import { Tabs } from "./Tabs";

export type BronfilterWaarde = "alle" | HandelingBronSoort;

const VOLGORDE: HandelingBronSoort[] = ["gebruiker", "ai", "uitbreiding", "mcp-server", "mcp-client"];

export interface BronfilterProps {
  actief: BronfilterWaarde;
  onWijzig: (waarde: BronfilterWaarde) => void;
  /** Aantal handelingen per bron; `alle` is de som. */
  tellers: Partial<Record<HandelingBronSoort, number>>;
  /** Id van de lijst die gefilterd wordt (`aria-controls`). */
  paneelId: string;
  label?: string;
  className?: string;
}

/**
 * Filter per bron boven het register: `Tabs` als segmentkeuze (`pil`) met een teller per bron. Hergebruikt Tabs voor
 * rollen en pijltjestoetsen; de lijst zelf staat elders (`paneelId`).
 */
export function Bronfilter({ actief, onWijzig, tellers, paneelId, label = "Filter op bron", className = "" }: BronfilterProps) {
  const totaal = VOLGORDE.reduce((s, k) => s + (tellers[k] ?? 0), 0);
  const tab = (id: BronfilterWaarde, naam: string, aantal: number, icoon?: ReactNode) => ({
    id,
    paneelId,
    icoon,
    label: (
      <span className="inline-flex items-center gap-1.5">
        {naam}
        <span className="rounded-full bg-on-surface/[0.08] px-1.5 text-label-sm tabular-nums">
          <span aria-hidden="true">{aantal}</span>
          <span className="sr-only">{`, ${aantal} ${aantal === 1 ? "handeling" : "handelingen"}`}</span>
        </span>
      </span>
    ),
  });
  return (
    <Tabs
      label={label}
      variant="pil"
      alleenLijst
      className={className}
      actief={actief}
      onWijzig={(id) => onWijzig(id as BronfilterWaarde)}
      tabs={[tab("alle", "Alle", totaal), ...VOLGORDE.map((k) => tab(k, BRON_KOP[k], tellers[k] ?? 0, bronIcoon(k)))]}
    />
  );
}
