/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/statuslabel.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "statuslabel",
  "naam": "Statuslabel",
  "categorie": "Status, meldingen en toestanden",
  "wat": "Label met pictogram, tekst en kleur; kleur is nooit de enige drager. Met onKlik is het hele label een knop met pijltje (aanraakdoel 44 px) die iets opent, zoals de uitleg van de vertrouwensscore (ontwerp design/ontwerp-vertrouwensscore/, besluit operator 02-12-2026); niet samen met verwijderbaar.",
  "props": "toon, icoon, afbreken, live, onKlik, klikLabel, opent",
  "standaard": "Statuswissel",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Statuslabel — Status, meldingen en toestanden.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Statuslabel({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("statuslabel", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="statuslabel"
      {...rest}
    >
      <div className="demo demo--vol">
      <div className="demo__rij">
      <span className="statuslabel statuslabel--succes"><span className="statuslabel__stip"></span>Betaald</span>
      <span className="statuslabel statuslabel--aandacht"><span className="statuslabel__stip"></span>Te beoordelen</span>
      <span className="statuslabel statuslabel--kritiek"><span className="statuslabel__stip"></span>Achterstallig</span>
      </div>
      <div className="demo__rij">
      <span className="statuslabel statuslabel--info"><span className="statuslabel__stip"></span>In behandeling<span className="statuslabel__teller">3</span></span>
      <span className="statuslabel statuslabel--neutraal"><span className="statuslabel__stip"></span>Concept</span>
      </div>
      </div>
    </div>
  );
}

Statuslabel.meta = meta;
