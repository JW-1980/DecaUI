/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/knoppengroep.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "knoppengroep",
  "naam": "Knoppengroep / Knoppenrij",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "Segmentknop: één keuze (role=\"radiogroup\", één tabstop, pijltoetsen, Home/End) of meerdere (aria-pressed); Knoppenrij is een benoemde groep losse knoppen.",
  "props": "label, opties, waarde, onWijzig, meervoudig, grootte, volleBreedte; uitlijning",
  "standaard": "Glijdende pil",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Knoppengroep / Knoppenrij — Formulier- en weergavebouwstenen.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Knoppengroep({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("knoppengroep", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="knoppengroep"
      {...rest}
    >
      <div className="demo demo--vol">
      <div className="knoppengroep" role="group" aria-label="Weergave">
      <button aria-pressed="true">Lijst</button>
      <button aria-pressed="false">Kaarten</button>
      <button aria-pressed="false">Raster</button>
      </div>
      <div className="veld__hulp" data-uit="">Weergave: lijst</div>
      </div>
    </div>
  );
}

Knoppengroep.meta = meta;
