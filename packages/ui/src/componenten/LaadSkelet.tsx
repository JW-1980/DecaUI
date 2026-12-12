import type { ImmersiefOptie } from "../animaties/immersie";
import { Laden, Skelet } from "./Toestanden";

export interface LaadSkeletProps {
  regels?: number;
  /** Voor schermlezers; standaard "Laden…". */
  label?: string;
  /** Minimale hoogte, zodat de laadtoestand niet verspringt als de inhoud arriveert. */
  minHoogte?: number | string;
  /** Immersieve variant van de toestand (standaard `toestanden·4`, *Skelet naar inhoud*); `false` is statisch. */
  immersief?: ImmersiefOptie;
}

/** Skeletregels tijdens het laden, met een live-regio; nooit een witte pagina (UI-spec §9). */
export function LaadSkelet({ regels = 6, label = "Laden…", minHoogte, immersief }: LaadSkeletProps) {
  return (
    <Laden label={label} minHoogte={minHoogte} immersief={immersief}>
      <div className="space-y-2" style={minHoogte !== undefined ? { minHeight: minHoogte } : undefined}>
        {Array.from({ length: regels }, (_, i) => (
          <Skelet key={i} className="h-10" />
        ))}
      </div>
    </Laden>
  );
}
