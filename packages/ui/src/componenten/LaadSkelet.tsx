import { Laden, Skelet } from "./Toestanden";

export interface LaadSkeletProps {
  regels?: number;
  /** Voor schermlezers; standaard "Laden…". */
  label?: string;
  /** Minimale hoogte, zodat de laadtoestand niet verspringt als de inhoud arriveert. */
  minHoogte?: number | string;
}

/** Skeletregels tijdens het laden, met een live-regio; nooit een witte pagina (UI-spec §9). */
export function LaadSkelet({ regels = 6, label = "Laden…", minHoogte }: LaadSkeletProps) {
  return (
    <Laden label={label} minHoogte={minHoogte}>
      <div className="space-y-2" style={minHoogte !== undefined ? { minHeight: minHoogte } : undefined}>
        {Array.from({ length: regels }, (_, i) => (
          <Skelet key={i} className="h-10" />
        ))}
      </div>
    </Laden>
  );
}
