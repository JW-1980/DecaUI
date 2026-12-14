/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/gegevenslijst.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "gegevenslijst",
  "naam": "Gegevenslijst",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Sleutel-waardelijst met echte dl/dt/dd; per regel optioneel een Statuslabel en een actie; lege waarde als streepje met spraaktekst (VERVOLG-30-11-2). Gebruikt in Wat de app las (web en mobiel).",
  "props": "items (sleutel, term, waarde, leeg, bedrag, status, actie als element of { label, onKlik }), variant (standaard/dicht), uitlijning, scheiding, kolommen, totaal, laden, label, legeTekst",
  "standaard": "Meer tonen",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Gegevenslijst — Lijsten, tabellen en paginering.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Gegevenslijst({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("gegevenslijst", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="gegevenslijst"
      {...rest}
    >
      <div className="gegevenslijst" style={{ width: "100%" }}>
      <div className="gegevenslijst__rij"><span className="gegevenslijst__label">Factuurnummer</span><span className="gegevenslijst__waarde">2026-0412</span></div>
      <div className="gegevenslijst__rij"><span className="gegevenslijst__label">Relatie</span><span className="gegevenslijst__waarde">Bakkerij De Vries</span></div>
      <div className="gegevenslijst__rij"><span className="gegevenslijst__label">Vervaldatum</span><span className="gegevenslijst__waarde">31-03-2026</span></div>
      <div className="gegevenslijst__rij"><span className="gegevenslijst__label">Openstaand</span><span className="gegevenslijst__waarde bedrag">€ 84,50</span></div>
      </div>
    </div>
  );
}

Gegevenslijst.meta = meta;
