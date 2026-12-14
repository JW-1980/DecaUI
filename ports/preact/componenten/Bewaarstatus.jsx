/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bewaarstatus.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "bewaarstatus",
  "naam": "Bewaarstatus",
  "categorie": "Statusbalkonderdelen",
  "wat": "Automatisch bewaren met de lade Bewaargeschiedenis; alleen een mislukte opslag is een live-regio.",
  "props": "stand, laatsteBewaard, momenten, opnieuw, onNegeer, teksten",
  "standaard": "Stand vloeit over",
  "accent": "Vinkje na opslaan",
  "heeftGedrag": true
};

/**
 * Bewaarstatus — Statusbalkonderdelen.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Bewaarstatus({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("bewaarstatus", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="bewaarstatus"
      {...rest}
    >
      <div className="demo demo--vol">
      <div className="statusbalk" style={{ borderRadius: "8px", width: "100%" }}>
      <span className="statusitem"><span className="statusitem__stip"></span><span data-bewaard="">Alles bewaard</span></span>
      </div>
      <button className="knop knop--secundair" style={{ fontSize: ".72rem", minHeight: "2.2rem" }} data-bewaar=""><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 18a4 4 0 0 0 .6-8A6 6 0 0 0 6 9a3.5 3.5 0 0 0 .5 9Z" /></svg>Bewaren</button>
      </div>
    </div>
  );
}

Bewaarstatus.meta = meta;
