/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/rapportcontainer.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "rapportcontainer",
  "naam": "RapportContainer",
  "categorie": "Documenten en rapporten",
  "wat": "A4-achtige container voor rapporten en afdrukbare overzichten.",
  "props": "titel, ondertitel, voet, breed",
  "standaard": "Leesliniaal",
  "accent": null,
  "heeftGedrag": false
};

/**
 * RapportContainer — Documenten en rapporten.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Rapportcontainer({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("rapportcontainer", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="rapportcontainer"
      {...rest}
    >
      <div className="rapport" style={{ width: "100%" }}>
      <div className="rapport__kop"><span>Resultatenrekening</span><span>Q1 2026</span></div>
      <div className="rapport__vlak">
      <div className="regeltabel">
      <div className="regeltabel__regel"><span className="regeltabel__label">Omzet</span><span className="bedrag">€ 52.480,50</span></div>
      <div className="regeltabel__regel"><span className="regeltabel__label">Inkoop</span><span className="bedrag bedrag--negatief">− € 18.420,00</span></div>
      <div className="regeltabel__regel regeltabel__regel--totaal"><span className="regeltabel__label">Brutomarge</span><span className="bedrag">€ 34.060,50</span></div>
      </div>
      <div className="veld__hulp">Gegenereerd uit 128 boekingen · geen handmatige aanpassing.</div>
      </div>
      </div>
    </div>
  );
}

Rapportcontainer.meta = meta;
