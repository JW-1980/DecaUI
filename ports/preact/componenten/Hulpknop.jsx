/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/hulpknop.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "hulpknop",
  "naam": "HulpKnop",
  "categorie": "Vensters en context",
  "wat": "Het standaard help-icoon met label; opent het hulppaneel en geeft de focus terug. Zonder hulpId kiest de app de uitleg van de huidige route uit de gebruikershandleiding.",
  "props": "titel, kort, uitgebreid, label, ariaLabel, compact, icoon",
  "standaard": "Vraagteken wordt sluitkruis",
  "accent": null,
  "heeftGedrag": true
};

/**
 * HulpKnop — Vensters en context.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Hulpknop({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("hulpknop", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="hulpknop"
      {...rest}
    >
      <div className="demo">
      <div className="demo__rij">
      <span style={{ fontSize: ".8125rem" }}>Periode vergrendelen</span>
      <button className="hulpknop" data-hulp="" aria-expanded="false" aria-label="Uitleg over vergrendelen">?</button>
      </div>
      <div className="hulp" data-paneel="" hidden>
      <span>Een vergrendelde periode kan alleen door een beheerder worden heropend. Boek eerst alle openstaande posten.</span>
      </div>
      </div>
    </div>
  );
}

Hulpknop.meta = meta;
