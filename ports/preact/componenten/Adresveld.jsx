/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/adresveld.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "adresveld",
  "naam": "Adresveld",
  "categorie": "Formulieren en invoer",
  "wat": "Samengestelde invoer voor een Nederlands adres: postcode, huisnummer, toevoeging, straat en plaats. Geen eigen postcodevalidatie en geen buitenlandse adreslogica; fouten per deel of voor de groep.",
  "props": "waarde, onWijzig, label, hulptekst, fout, fouten, alleenLezen, uitgeschakeld",
  "standaard": "Live envelopvoorbeeld",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Adresveld — Formulieren en invoer.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Adresveld({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("adresveld", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="adresveld"
      {...rest}
    >
      <div className="adresveld" style={{ width: "100%" }}>
      <div className="veld adresveld__straat">
      <label className="veld__label" htmlFor="av-straat">Straat en huisnummer</label>
      <input className="invoer" id="av-straat" defaultValue="Oude Boteringestraat 42" />
      </div>
      <div className="veld">
      <label className="veld__label" htmlFor="av-postcode">Postcode</label>
      <input className="invoer" id="av-postcode" defaultValue="9712 GL" />
      </div>
      <div className="veld">
      <label className="veld__label" htmlFor="av-plaats">Plaats</label>
      <input className="invoer" id="av-plaats" defaultValue="Groningen" />
      </div>
      </div>
    </div>
  );
}

Adresveld.meta = meta;
