/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/paginering.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "paginering",
  "naam": "Paginering",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Eén pagineringsbalk: Vorige, teller, Volgende, optioneel pagina-grootte.",
  "props": "pagina, aantalPaginas, onPagina, tekst, samenvatting, grootte, groottes",
  "standaard": "Verschuivende pil",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Paginering — Lijsten, tabellen en paginering.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Paginering({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("paginering", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="paginering"
      {...rest}
    >
      <div className="demo demo--vol">
      <div className="paginering" data-pager="" role="navigation" aria-label="Paginering">
      <button data-stap="-1" aria-label="Vorige pagina"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6" /></svg></button>
      <button data-pagina="1" aria-current="page">1</button><button data-pagina="2" aria-current="false">2</button><button data-pagina="3" aria-current="false">3</button><button data-pagina="4" aria-current="false">4</button><button data-pagina="5" aria-current="false">5</button>
      <button data-stap="1" aria-label="Volgende pagina"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg></button>
      </div>
      <div className="veld__hulp" data-paginakop="">Pagina 1 van 5 · 24 rijen</div>
      </div>
    </div>
  );
}

Paginering.meta = meta;
