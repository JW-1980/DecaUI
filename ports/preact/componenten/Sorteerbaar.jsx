/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/sorteerbaar.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "sorteerbaar",
  "naam": "Sorteerbaar",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Hangt sortering en een optioneel zoekfilter aan één tabel; zonder zoek geen werkbalk.",
  "props": "rijen, kolommen, begin, zoek, zoekLabel, filters, actieveFilters, afdrukken",
  "standaard": "FLIP-sortering",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Sorteerbaar — Lijsten, tabellen en paginering.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Sorteerbaar({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("sorteerbaar", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="sorteerbaar"
      {...rest}
    >
      <div className="demo demo--vol" style={{ maxWidth: "16rem" }}>
      <div className="veld">
      <label className="veld__label" htmlFor="sr-op">Sorteren op</label>
      <select className="select" id="sr-op">
      <option value="datum">Datum, nieuwste eerst</option>
      <option value="bedrag">Bedrag, hoogste eerst</option>
      <option value="naam">Naam, A–Z</option>
      </select>
      </div>
      <ol data-lijst="" style={{ display: "grid", gap: ".25rem", fontSize: ".78rem", listStyle: "none" }}></ol>
      </div>
    </div>
  );
}

Sorteerbaar.meta = meta;
