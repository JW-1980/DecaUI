/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/afbeelding.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "afbeelding",
  "naam": "Afbeelding",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "Vast kader met verhouding en object-fit; verplichte alt of expliciet decoratief; terugval met Opnieuw proberen; met bijschrift een figure.",
  "props": "src, alt/decoratief, verhouding, pasIn, terugval, bijschrift",
  "standaard": "Terugval met herstel",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Afbeelding — Formulier- en weergavebouwstenen.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Afbeelding({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("afbeelding", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="afbeelding"
      {...rest}
    >
      <figure className="afbeelding" style={{ width: "100%", margin: "0" }}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="2" /><path d="m21 16-5-5-9 9" /></svg>
      <figcaption>Bijlage · scan van de factuur</figcaption>
      </figure>
    </div>
  );
}

Afbeelding.meta = meta;
