/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/maskerveld.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "maskerveld",
  "naam": "Maskerveld",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "Nummerveld met vaste notatie voor btw-id (NL), KvK en BSN; regels en bronnen in nummer-notatie.ts (KEUZE-1-C6 in BESLUITEN-FISCAAL.md); VIES alleen via de aanroeper.",
  "props": "soort, waarde, onWaarde, vies, onControleerVies",
  "standaard": "Spookmasker met resterende tekens",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Maskerveld — Formulier- en weergavebouwstenen.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Maskerveld({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("maskerveld", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="maskerveld"
      {...rest}
    >
      <div className="demo demo--vol">
      <div className="maskerveld" data-masker="">
      <input className="maskerveld__vak" maxLength="1" inputMode="text" aria-label="Teken 1" /><input className="maskerveld__vak" maxLength="1" inputMode="text" aria-label="Teken 2" /><input className="maskerveld__vak" maxLength="1" inputMode="text" aria-label="Teken 3" /><input className="maskerveld__vak" maxLength="1" inputMode="text" aria-label="Teken 4" />
      </div>
      <div className="veld__hulp" data-melding="">Vier tekens van de controlecode.</div>
      </div>
    </div>
  );
}

Maskerveld.meta = meta;
