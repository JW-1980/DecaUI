/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bedragveld.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "bedragveld",
  "naam": "Bedragveld",
  "categorie": "Formulieren en invoer",
  "wat": "Bedrag in NL-notatie met niet-bewerkbaar €; normaliseert een ondubbelzinnige punt bij blur.",
  "props": "waarde, onWijzig, onGelezen, decimalen, valuta",
  "standaard": "Duizendtallen tijdens typen",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Bedragveld — Formulieren en invoer.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Bedragveld({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("bedragveld", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="bedragveld"
      {...rest}
    >
      <div className="veld" style={{ width: "100%", maxWidth: "14rem" }}>
      <label className="veld__label" htmlFor="bv-bedrag">Bedrag</label>
      <div className="veld__omhulsel">
      <input className="invoer" id="bv-bedrag" inputMode="decimal" defaultValue="1.234,56" style={{ paddingLeft: "1.6rem", textAlign: "right", paddingRight: "2.4rem" }} />
      <span style={{ position: "absolute", left: ".65rem", pointerEvents: "none", color: "var(--on-surface-variant)", fontSize: ".85rem" }}>€</span>
      <span className="veld__eenheid">EUR</span>
      </div>
      <div className="veld__hulp" data-uitleg="">Plakken mag: € 1.234,56 of 1,234.56.</div>
      </div>
    </div>
  );
}

Bedragveld.meta = meta;
