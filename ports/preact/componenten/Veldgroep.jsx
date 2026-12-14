/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/veldgroep.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "veldgroep",
  "naam": "Veldgroep",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "fieldset met legend, hulptekst en groepsfout (VeldFout), beide via aria-describedby; kolommen per containerbreedte.",
  "props": "legenda, verborgenLegenda, beschrijving, fout, kolommen, uitgeschakeld, variant",
  "standaard": "Inklapbare groep",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Veldgroep — Formulier- en weergavebouwstenen.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Veldgroep({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("veldgroep", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="veldgroep"
      {...rest}
    >
      <fieldset className="veldgroep veldgroep--2" style={{ width: "100%", border: "0", padding: "0", margin: "0" }}>
      <legend className="veld__label" style={{ marginBottom: ".4rem", fontSize: ".8125rem", fontWeight: "600" }}>Periode</legend>
      <div className="veld"><label className="veld__label" htmlFor="vg-1">Van</label><input className="invoer" id="vg-1" defaultValue="01-01-2026" /></div>
      <div className="veld"><label className="veld__label" htmlFor="vg-2">Tot en met</label><input className="invoer" id="vg-2" defaultValue="31-03-2026" /></div>
      </fieldset>
    </div>
  );
}

Veldgroep.meta = meta;
