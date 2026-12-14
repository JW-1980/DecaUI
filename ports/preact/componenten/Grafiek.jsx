/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/grafiek.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "grafiek",
  "naam": "Grafiek",
  "categorie": "Visualisatie en indeling",
  "wat": "Staaf-, lijn-, taart- of metergrafiek met tekstalternatief.",
  "props": "soort, gegevens, titel, eenheid, kleuren, beweging, hoogte, meterMaximum, onKies, band (gevuld vlak tussen twee reeksen, LIQ90-BAND)",
  "standaard": "Groeiende staven",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Grafiek — Visualisatie en indeling.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Grafiek({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("grafiek", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="grafiek"
      {...rest}
    >
      <div className="grafiek">
      <div className="grafiek__vlak" role="img" aria-label="Omzet per maand: oktober 34, november 58, december 42, januari 71, februari 48, maart 84 duizend euro">
      <div className="grafiek__staaf grafiek__staaf--zacht" style={{ "--waarde": "40.476190476190474" }}></div><div className="grafiek__staaf grafiek__staaf--zacht" style={{ "--waarde": "69.04761904761905" }}></div><div className="grafiek__staaf grafiek__staaf--zacht" style={{ "--waarde": "50" }}></div><div className="grafiek__staaf grafiek__staaf--zacht" style={{ "--waarde": "84.52380952380952" }}></div><div className="grafiek__staaf grafiek__staaf--zacht" style={{ "--waarde": "57.14285714285714" }}></div><div className="grafiek__staaf" style={{ "--waarde": "100" }}></div>
      </div>
      <div className="grafiek__labels"><span>okt</span><span>nov</span><span>dec</span><span>jan</span><span>feb</span><span>mrt</span></div>
      <div className="veld__hulp">Omzet in duizenden euro's · maart is de lopende maand.</div>
      </div>
    </div>
  );
}

Grafiek.meta = meta;
