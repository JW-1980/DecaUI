/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/schakelaar.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "schakelaar",
  "naam": "Schakelaar",
  "categorie": "Formulieren en invoer",
  "wat": "<button role=\"switch\"> met aria-checked; de hele rij is de knop (44px), stand ook als tekst Aan/Uit. Variant Standtekst die meeschuift.",
  "props": "label, aan, onWijzig, uitleg, standTekst, disabled, bezig, indeling",
  "standaard": "Standtekst die meeschuift",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Schakelaar — Formulieren en invoer.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Schakelaar({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("schakelaar", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="schakelaar"
      {...rest}
    >
      <div style={{ display: "grid", gap: ".2rem", width: "100%" }}>
      <label className="schakelaar">
      <input type="checkbox" defaultChecked />
      <span className="schakelaar__spoor"><span className="schakelaar__knop"></span></span>
      <span>Meldingen bij een nieuwe mutatie</span>
      <span className="schakelaar__stand" data-stand="">Aan</span>
      </label>
      <label className="schakelaar">
      <input type="checkbox" />
      <span className="schakelaar__spoor"><span className="schakelaar__knop"></span></span>
      <span>Automatisch boeken</span>
      <span className="schakelaar__stand" data-stand="">Uit</span>
      </label>
      </div>
    </div>
  );
}

Schakelaar.meta = meta;
