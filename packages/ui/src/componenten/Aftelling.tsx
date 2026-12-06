import { Clock } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Voortgangsbalk } from "./Voortgangsbalk";

export interface AftellingProps {
  /** Het moment waarop het geldig is tot. */
  tot: Date;
  /** Wordt één keer aangeroepen als de tijd om is (ook als `tot` al voorbij is bij het tonen). Een nieuwe `tot` start opnieuw. */
  onVerlopen?: () => void;
  /** Naam van de balk voor een schermlezer (standaard "Resterende geldigheid"). */
  label?: string;
  /** De volle duur in milliseconden, voor de lengte van de balk. Standaard de tijd die er over was toen deze `tot` binnenkwam. */
  duur?: number;
  className?: string;
}

/** Resterende tijd als `mm:ss`; minuten boven de 99 blijven gewoon doortellen. */
export function formatAftelling(milliseconden: number): string {
  const seconden = Math.max(0, Math.ceil(milliseconden / 1000));
  const minuten = Math.floor(seconden / 60);
  return `${String(minuten).padStart(2, "0")}:${String(seconden % 60).padStart(2, "0")}`;
}

/**
 * Telt zelf af tot `tot`: "Nog 14:32 geldig" met een aflopende balk. Meldt zich niet elke seconde bij een schermlezer:
 * alleen als er nog één minuut over is en als de tijd om is, via een beleefde statusmelding. Rekent op de klok (`Date`),
 * niet op het aantal ticks, dus een verborgen tabblad loopt niet achter.
 */
export function Aftelling({ tot, onVerlopen, label = "Resterende geldigheid", duur, className = "" }: AftellingProps) {
  const eind = tot.getTime();
  const [nu, setNu] = useState(() => Date.now());
  // De resterende tijd toen deze `tot` binnenkwam, zodat de balk met 100% begint en leegloopt.
  const [begin, setBegin] = useState(() => ({ eind, rest: Math.max(0, eind - Date.now()) }));

  useEffect(() => {
    const synchroniseer = () => {
      const nieuw = Date.now();
      setNu(nieuw);
      setBegin((vorige) => (vorige.eind === eind ? vorige : { eind, rest: Math.max(0, eind - nieuw) }));
      return nieuw;
    };
    const eerste = setTimeout(synchroniseer, 0);
    const interval = setInterval(() => {
      if (synchroniseer() >= eind) clearInterval(interval);
    }, 1000);
    return () => {
      clearTimeout(eerste);
      clearInterval(interval);
    };
  }, [eind]);

  const resterend = Math.max(0, eind - nu);
  const verlopen = resterend <= 0;

  const gemeld = useRef<number | null>(null);
  const verlopenCallback = useRef(onVerlopen);
  useEffect(() => {
    verlopenCallback.current = onVerlopen;
  });
  useEffect(() => {
    if (!verlopen || gemeld.current === eind) return;
    gemeld.current = eind;
    verlopenCallback.current?.();
  }, [verlopen, eind]);

  const volle = duur !== undefined && duur > 0 ? duur : begin.eind === eind ? begin.rest : resterend;
  const percentage = verlopen || volle <= 0 ? 0 : Math.min(100, (resterend / volle) * 100);
  const tekst = verlopen ? "Niet meer geldig" : `Nog ${formatAftelling(resterend)} geldig`;
  // Verandert maar twee keer: bij de laatste minuut en bij verlopen. Daarom leest een schermlezer niet elke seconde voor.
  const melding = verlopen ? "Niet meer geldig." : resterend <= 60_000 ? "Nog 1 minuut geldig." : "";

  return (
    <div data-aftelling={verlopen ? "verlopen" : "actief"} className={className}>
      <p aria-hidden="true" className="mb-1.5 flex items-center gap-2 text-body-md font-medium tabular-nums text-on-surface">
        <Clock size={16} aria-hidden="true" className="shrink-0 text-on-surface-variant" />
        {tekst}
      </p>
      <Voortgangsbalk label={label} percentage={percentage} waardetekst={tekst} />
      <span role="status" aria-live="polite" className="sr-only">
        {melding}
      </span>
    </div>
  );
}
