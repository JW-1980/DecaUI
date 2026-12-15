import { useEffect, useState, type ReactNode } from "react";
import { useImmersieVariant, type ImmersiefOptie } from "../animaties/immersie";
import { useAnimatieVoorkeur } from "../animaties/voorkeur";
import { LaadSkelet } from "./LaadSkelet";

/** Duur van de wissel; gelijk aan `toestanden·4` *Skelet naar inhoud* (400 ms, `anim-toestand-in`). */
export const LAADWISSEL_DUUR_MS = 400;

export interface LaadwisselProps {
  /** `true` zolang de gegevens laden: het skelet staat er en de container draagt `aria-busy="true"`. */
  laden: boolean;
  /** De geladen inhoud; wordt pas getoond (en voorgelezen) als `laden` onwaar is. */
  children?: ReactNode;
  /** Eigen skelet in de maat van de inhoud; standaard een `LaadSkelet` met `regels` regels. */
  skelet?: ReactNode;
  /** Aantal regels van het standaardskelet (standaard 4). */
  regels?: number;
  /** Aankondiging voor schermlezers tijdens het laden; standaard "Laden…". */
  label?: string;
  /** Minimale hoogte van het geheel, zodat ook een kortere inhoud niet verspringt. */
  minHoogte?: number | string;
  /** Immersieve variant (standaard `toestanden·4` *Skelet naar inhoud*); `false` wisselt zonder beweging. */
  immersief?: ImmersiefOptie;
  className?: string;
}

function animatiesUitOpHtml(): boolean {
  return typeof document !== "undefined" && document.documentElement.classList.contains("animaties-uit");
}

/**
 * Laadwissel (SKELET-OVERGANG-1, besluit operator 12-12-2026): wisselt tussen laden (skelet) en geladen (inhoud) met de
 * immersieve standaard `toestanden·4` *Skelet naar inhoud*. Skelet en inhoud liggen tijdens de wissel in dezelfde
 * rastercel op elkaar (catalogus `extra/toestanden.mjs`, `.im-x-toestanden-wissel`), zodat de lay-out niet springt:
 * het skelet vaagt in 400 ms weg terwijl de inhoud op zijn plek invaagt; daarna verdwijnt het skelet uit de boom.
 * `aria-busy` staat op de container die laadt (COMPONENT-LADEN-1); de live-regio van `Laden` draagt alleen de
 * aankondiging. Met animaties uit (schakelaar of systeemvoorkeur) of `immersief={false}` staat direct de eindtoestand.
 */
export function Laadwissel({ laden, children, skelet, regels = 4, label = "Laden…", minHoogte, immersief, className = "" }: LaadwisselProps) {
  const immersieVariant = useImmersieVariant("toestanden", immersief);
  const animatiesAan = useAnimatieVoorkeur();
  const beweegt = immersief !== false && animatiesAan && !animatiesUitOpHtml();
  // `vervagend`: het skelet blijft na het laden nog één wisselduur in de cel staan om weg te vagen.
  const [vervagend, setVervagend] = useState(false);
  const [vorigLaden, setVorigLaden] = useState(laden);
  if (vorigLaden !== laden) {
    setVorigLaden(laden);
    setVervagend(!laden && beweegt);
  }
  useEffect(() => {
    if (!vervagend) return;
    const t = window.setTimeout(() => setVervagend(false), LAADWISSEL_DUUR_MS);
    return () => window.clearTimeout(t);
  }, [vervagend]);

  const toonSkelet = laden || vervagend;
  const variant = immersief === false ? undefined : (immersieVariant ?? "toestanden·4");
  return (
    <div
      data-laadwissel=""
      data-laadwissel-stand={laden ? "laden" : vervagend ? "wissel" : "geladen"}
      aria-busy={laden ? true : undefined}
      className={`grid ${className}`.trim()}
      style={minHoogte !== undefined ? { minHeight: minHoogte } : undefined}
    >
      {toonSkelet ? (
        <div
          data-laadwissel-skelet=""
          aria-hidden={laden ? undefined : true}
          className="[grid-area:1/1] transition-opacity duration-400 ease-out motion-reduce:transition-none [.animaties-uit_&]:transition-none"
          style={{ opacity: laden ? 1 : 0 }}
        >
          {skelet ?? <LaadSkelet regels={regels} label={label} immersief={false} />}
          {skelet ? (
            <p role="status" aria-live="polite" className="sr-only">
              {laden ? label : ""}
            </p>
          ) : null}
        </div>
      ) : null}
      {!laden ? (
        <div
          data-laadwissel-inhoud=""
          data-immersief={beweegt && vervagend ? variant : undefined}
          data-im-rol={beweegt && vervagend && variant ? "functioneel" : undefined}
          className="min-w-0 [grid-area:1/1]"
        >
          {children}
        </div>
      ) : null}
    </div>
  );
}
