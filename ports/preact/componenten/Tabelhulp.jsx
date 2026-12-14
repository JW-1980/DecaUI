/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/tabelhulp.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "tabelhulp",
  "naam": "SorteerKop / TabelWerkbalk / TabelGeenResultaat",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Sorteerbare kop met aria-sort, filterpaneel en afdrukken, lege filtertoestand.",
  "props": "richting, onSorteer, filters, actieveFilters, afdrukken, acties",
  "standaard": "Sorteerkop in drie standen",
  "accent": null,
  "heeftGedrag": true
};

/**
 * SorteerKop / TabelWerkbalk / TabelGeenResultaat — Lijsten, tabellen en paginering.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Tabelhulp({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("tabelhulp", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="tabelhulp"
      {...rest}
    >
      <div className="demo demo--vol">
      <div className="tabelhulp">
      <div className="tabelhulp__filters">
      <button className="filterchip" aria-pressed="true" data-filter="">Alles</button>
      <button className="filterchip" aria-pressed="false" data-filter="">Openstaand</button>
      <button className="filterchip" aria-pressed="false" data-filter="">Betaald</button>
      </div>
      <span data-telling="">24 rijen</span>
      </div>
      <div className="demo__rij">
      <button className="knop knop--secundair" style={{ minHeight: "2.2rem", fontSize: ".75rem" }}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M12 15V3M7 10l5 5 5-5" /></svg>Exporteren</button>
      <button className="knop knop--tekst" style={{ fontSize: ".75rem" }}>Kolommen</button>
      </div>
      </div>
    </div>
  );
}

Tabelhulp.meta = meta;
