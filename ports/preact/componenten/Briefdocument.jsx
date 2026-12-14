/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/briefdocument.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "briefdocument",
  "naam": "BriefDocument",
  "categorie": "Documenten en rapporten",
  "wat": "Brief of memo met afzender, geadresseerde, datum en body.",
  "props": "afzender, geadresseerde, datum, onderwerp, logo, voet",
  "standaard": "Verzenden vraagt bevestiging",
  "accent": null,
  "heeftGedrag": false
};

/**
 * BriefDocument — Documenten en rapporten.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Briefdocument({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("briefdocument", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="briefdocument"
      {...rest}
    >
      <div className="document" style={{ width: "100%" }}>
      <div className="document__watermerk">CONCEPT</div>
      <div className="document__kop">
      <div>
      <div className="document__afzender">Studio Noord</div>
      <div style={{ fontSize: ".62rem", color: "#6a6c7c" }}>Oude Boteringestraat 42 · Groningen</div>
      </div>
      <div className="document__meta">14-03-2026<br />2026-0412</div>
      </div>
      <div className="document__titel">Aanmaning openstaande factuur</div>
      <p className="document__alinea">Beste heer De Vries,</p>
      <p className="document__alinea">Op 28 februari is factuur 2026-0398 vervallen. Wij verzoeken u het bedrag van € 84,50 binnen veertien dagen te voldoen.</p>
      <p className="document__alinea">Met vriendelijke groet,<br />Studio Noord</p>
      </div>
    </div>
  );
}

Briefdocument.meta = meta;
