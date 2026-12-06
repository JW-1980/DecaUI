import { useEffect, useState } from "react";

export type LaadindicatorGrootte = "klein" | "normaal" | "groot";

export interface LaadindicatorProps {
  /** Spraaktekst (en zichtbare tekst met `zichtbaarLabel`). Standaard "Bezig met laden". */
  label?: string;
  grootte?: LaadindicatorGrootte;
  /** Naast tekst in een regel in plaats van gecentreerd in een blok. */
  inline?: boolean;
  /** Kleur van de ring; `op-primair` voor in een gevulde knop. */
  toon?: "standaard" | "gedempt" | "op-primair";
  /** Toont het label naast de ring; anders alleen voor schermlezers. */
  zichtbaarLabel?: boolean;
  /**
   * Wachttijd in ms voordat de indicator verschijnt. Standaard 400: een taak die eerder klaar is,
   * toont nooit een knipperende ring. `0` toont direct.
   */
  vertraging?: number;
  /** Vult de omringende ruimte (kaart of pagina) met een minimale hoogte. */
  blok?: boolean;
  className?: string;
}

const maat: Record<LaadindicatorGrootte, number> = { klein: 14, normaal: 20, groot: 40 };
const kleur = { standaard: "text-primary", gedempt: "text-on-surface-variant", "op-primair": "text-on-primary" } as const;

/**
 * Laadindicator (catalogus `laadindicator`, familie *bezig*, standaardvariant *Zachte staart* uit
 * keuze.json): een ring met een vervagende staart en `role="status"`. De ring is decoratief; de tekst
 * draagt de betekenis. Hij draait niet bij `prefers-reduced-motion` (`motion-reduce:animate-none`)
 * en ook niet als de eigen bewegingsschakelaar uit staat (`html.animaties-uit`); de ring blijft dan
 * stil zichtbaar met de tekst.
 */
export function Laadindicator({
  label = "Bezig met laden",
  grootte = "normaal",
  inline = false,
  toon = "standaard",
  zichtbaarLabel = false,
  vertraging = 400,
  blok = false,
  className = "",
}: LaadindicatorProps) {
  const [zichtbaar, setZichtbaar] = useState(vertraging <= 0);
  useEffect(() => {
    if (vertraging <= 0) return;
    const t = setTimeout(() => setZichtbaar(true), vertraging);
    return () => clearTimeout(t);
  }, [vertraging]);

  const px = maat[grootte];
  const ring = (
    <svg
      width={px}
      height={px}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      data-laadring=""
      className={`shrink-0 animate-spin motion-reduce:animate-none ${kleur[toon]}`}
    >
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="3" />
      <path d="M12 3a9 9 0 0 1 9 9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
  const vorm = inline ? "inline-flex items-center gap-2 align-middle" : `flex items-center justify-center gap-3 ${blok ? "min-h-40 w-full" : ""}`;
  return (
    <span role="status" className={`${vorm} ${className}`} data-zichtbaar={zichtbaar ? "" : undefined}>
      {zichtbaar ? ring : null}
      <span className={zichtbaarLabel && zichtbaar ? "text-body-md text-on-surface-variant" : "sr-only"}>{label}</span>
    </span>
  );
}
