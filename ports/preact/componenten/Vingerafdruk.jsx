/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/vingerafdruk.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "vingerafdruk",
  "naam": "VingerafdrukBlok",
  "categorie": "Meerstapsformulieren",
  "wat": "De vingerafdruk van een publieke sleutel om op twee schermen te vergelijken: 64 hextekens in 16 groepen van vier, breed twee regels van acht en op een smal scherm vier regels van vier (VINGERAFDRUK-1). Toont alleen; met vingerafdrukGroepen, vingerafdrukRegels, vingerafdrukEenRegel en base64urlNaarHex. Gebruikt in het medewerkerportaal en bij Apparaten en versleuteling.",
  "props": "waarde, label, className",
  "standaard": "Rustig met focusrand",
  "accent": "Groep onder de aanwijzer",
  "heeftGedrag": false
};

/**
 * VingerafdrukBlok — Meerstapsformulieren.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Vingerafdruk({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("vingerafdruk", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="vingerafdruk"
      {...rest}
    >
      <div className="vingerafdruk">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a8 8 0 0 0-8 8v3" /><path d="M12 7a4 4 0 0 0-4 4v5" /><path d="M12 11a1 1 0 0 0-1 1v6" /><path d="M16 11v3a9 9 0 0 1-1 4" /><path d="M20 11a8 8 0 0 0-3-6" /></svg>
      <div>
      <div className="vingerafdruk__code">8F2A K7QX</div>
      <div className="vingerafdruk__meta">Vingerafdruk van deze herstelsleutel</div>
      </div>
      </div>
    </div>
  );
}

Vingerafdruk.meta = meta;
