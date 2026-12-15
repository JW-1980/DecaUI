/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/getalveld.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "getalveld",
  "naam": "Getalveld",
  "categorie": "Formulieren en invoer",
  "wat": "Getal zonder valuta, met dezelfde normalisatie; voor percentages, aantallen, uren en koersen.",
  "props": "waarde, onWijzig, decimalen, voorvoegsel, nasuffix",
  "standaard": "Pijltoetsen met tik",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Getalveld — Formulieren en invoer.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Getalveld({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("getalveld", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="getalveld"
      {...rest}
    >
      <div className="veld" style={{ width: "100%", maxWidth: "13rem" }}>
      <label className="veld__label" htmlFor="gv-aantal">Aantal</label>
      <div style={{ display: "flex", gap: ".3rem" }}>
      <button className="knop knop--secundair" data-min="" aria-label="Eén minder" style={{ width: "2.75rem", padding: "0" }}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14" /></svg></button>
      <input className="invoer" id="gv-aantal" type="text" inputMode="numeric" defaultValue="12" style={{ textAlign: "center", flex: "1" }} />
      <button className="knop knop--secundair" data-plus="" aria-label="Eén meer" style={{ width: "2.75rem", padding: "0" }}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg></button>
      </div>
      <div className="veld__hulp">Stap 1, minstens 1.</div>
      </div>
    </div>
  );
}

Getalveld.meta = meta;
