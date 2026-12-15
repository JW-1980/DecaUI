/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/tijdlijn.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "tijdlijn",
  "naam": "Tijdlijn",
  "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
  "wat": "Gebeurtenissen in tijdsvolgorde met uitklapbare details (standaard Uitklapbare details).",
  "props": "gebeurtenissen, label, volgorde",
  "standaard": "Uitklapbare details",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Tijdlijn — Register van handelingen: revisie, ongedaan maken en terugdraaien.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Tijdlijn({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("tijdlijn", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="tijdlijn"
      {...rest}
    >
      <ul className="tijdlijn" style={{ width: "100%" }}>
      <li><span className="tijdlijn__tijd">14:05</span><span>Kostenplaats gewijzigd</span><span className="tijdlijn__dot tijdlijn__dot--nu"></span></li>
      <li><span className="tijdlijn__tijd">09:12</span><span>Factuur gekoppeld</span><span className="tijdlijn__dot"></span></li>
      <li><span className="tijdlijn__tijd">12 mrt</span><span>Bedrag gecorrigeerd</span><span className="tijdlijn__dot"></span></li>
      <li><span className="tijdlijn__tijd">08 mrt</span><span>Mutatie geïmporteerd</span><span className="tijdlijn__dot"></span></li>
      </ul>
    </div>
  );
}

Tijdlijn.meta = meta;
