/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/lijstregel.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "lijstregel",
  "naam": "Lijstregel",
  "categorie": "Formulieren en invoer",
  "wat": "Eén regel in een kaartlijst: label (met optionele subtekst) links, statuslabel of getal rechts, scheidingslijn tussen regels en optioneel een voortgangsbalk. Voor de werkomgevingsdashboards (ONTWERP-CIJFERVELD-B). Rekent niets.",
  "props": "label, subtekst, getal, badge (toon, tekst), voortgang, voortgangLabel, element",
  "standaard": null,
  "accent": null,
  "heeftGedrag": false
};

/**
 * Lijstregel — Formulieren en invoer.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Lijstregel({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("lijstregel", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="lijstregel"
      {...rest}
    >
      <div style={{ width: "100%" }}>

      <button className="lijstregel">
      <span className="lijstregel__bol">BD</span>
      <span className="lijstregel__tekst"><b>Bakkerij De Vries</b><span>14 maart · 4400</span></span>
      <span className="lijstregel__waarde">− € 84,50</span>
      </button>
      <button className="lijstregel">
      <span className="lijstregel__bol">SN</span>
      <span className="lijstregel__tekst"><b>Studio Noord</b><span>13 maart · 4700</span></span>
      <span className="lijstregel__waarde">− € 1.250,00</span>
      </button>
      <button className="lijstregel">
      <span className="lijstregel__bol">GG</span>
      <span className="lijstregel__tekst"><b>Gemeente Groningen</b><span>12 maart · 8100</span></span>
      <span className="lijstregel__waarde">− € 312,40</span>
      </button>
      </div>
    </div>
  );
}

Lijstregel.meta = meta;
