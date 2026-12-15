/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/tijdveld.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "tijdveld",
  "naam": "Tijdveld",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "uu:mm in 24-uursnotatie met masker, normaliseren bij verlaten, min/max en stappen met pijltoetsen; hulpbron tijd-invoer.ts.",
  "props": "waarde, onWijzig, onGelezen, min, max, stap",
  "standaard": "Uitgesproken tijd",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Tijdveld — Formulier- en weergavebouwstenen.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Tijdveld({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("tijdveld", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="tijdveld"
      {...rest}
    >
      <div className="veld" style={{ width: "100%", maxWidth: "13rem" }}>
      <label className="veld__label" htmlFor="tv-tijd">Tijd</label>
      <input className="invoer" id="tv-tijd" type="time" defaultValue="14:30" />
      <div className="veld__hulp" data-gesproken="">Half drie 's middags</div>
      </div>
    </div>
  );
}

Tijdveld.meta = meta;
