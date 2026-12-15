import { useLayoutEffect, useRef } from "react";
import { speelWisselAnimatie } from "./hooks";
import { useAnimatieVoorkeur } from "./voorkeur";

interface VorigePlek {
  top: number;
  left: number;
  height: number;
}

const vorigePerGroep = new Map<string, VorigePlek>();

export interface GlijdendeMarkeringProps {
  /** Gedeelde groepssleutel waarbinnen de markering van het vorige naar het nieuwe actieve item glijdt. */
  groep: string;
  /** Unieke sleutel van het actieve item (bijv. route of optie-id), zodat ook hergebruikte DOM-knopen meebewegen. */
  actiefSleutel?: string;
  className?: string;
}

const OVERGANG: KeyframeAnimationOptions = {
  duration: 180,
  easing: "cubic-bezier(0.22, 1, 0.36, 1)",
};

/**
 * Gedeelde glijdende markering (`keuze.json` §Glijdende markering) voor navigatielijsten en het
 * commandopalet. De markering staat in rust gewoon in het actieve element en animeert bij een wissel
 * uitsluitend met GPU-`transform` (`translate` + `scaleY`) vanuit de vorige positie. Met `html.animaties-uit`
 * springt zij direct zonder animatie.
 */
export function GlijdendeMarkering({
  groep,
  actiefSleutel,
  className = "left-0 top-1.5 bottom-1.5 w-[3px] rounded-full bg-primary",
}: GlijdendeMarkeringProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const animatieAan = useAnimatieVoorkeur();

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const vorige = vorigePerGroep.get(groep);
    if (rect.height > 0) {
      vorigePerGroep.set(groep, { top: rect.top, left: rect.left, height: rect.height });
    }
    if (animatieAan && vorige && rect.height > 0 && vorige.height > 0) {
      const dx = vorige.left - rect.left;
      const dy = vorige.top - rect.top;
      const sy = vorige.height / rect.height;
      if (Math.abs(dx) > 1 || Math.abs(dy) > 1 || Math.abs(sy - 1) > 0.05) {
        el.style.transformOrigin = "top left";
        speelWisselAnimatie(
          el,
          [
            { transform: `translate(${dx}px, ${dy}px) scaleY(${sy})` },
            { transform: "translate(0px, 0px) scaleY(1)" },
          ],
          OVERGANG,
        );
      }
    }
    return () => {
      const laatste = el.getBoundingClientRect();
      if (laatste.height > 0) {
        vorigePerGroep.set(groep, { top: laatste.top, left: laatste.left, height: laatste.height });
      }
    };
  }, [groep, actiefSleutel, animatieAan]);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-glijdende-markering={groep}
      className={`pointer-events-none absolute ${className}`}
    />
  );
}
