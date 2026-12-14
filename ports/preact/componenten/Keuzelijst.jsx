/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/keuzelijst.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "keuzelijst",
  "naam": "Keuzelijst",
  "categorie": "Formulieren en invoer",
  "wat": "Native select met label, hulp, fout en optgroups.",
  "props": "opties (waarde, label, uitgeschakeld, groep), native selectattributen",
  "standaard": "Draaiende pijl",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Keuzelijst — Formulieren en invoer.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Keuzelijst({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("keuzelijst", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="keuzelijst"
      {...rest}
    >
      <div className="veld" style={{ width: "100%", maxWidth: "20rem" }}>
      <label className="veld__label" htmlFor="kl-gb">Grootboekrekening</label>
      <select className="select" id="kl-gb">
      <option>4400 · Crediteuren</option>
      <option>4700 · Inkopen kantoor</option>
      <option>8100 · Rente en bankkosten</option>
      </select>
      <div className="veld__hulp">De laatste keuze staat bovenaan.</div>
      </div>
    </div>
  );
}

Keuzelijst.meta = meta;
