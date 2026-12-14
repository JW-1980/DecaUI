/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/formulierwerkvlak.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "formulierwerkvlak",
  "naam": "Formulierwerkvlak / FormulierSectie",
  "categorie": "Basisbediening",
  "wat": "Werkvlak van een gewoon invoerformulier (geen wizard, geen venster): wit vlak met rand, accentbalk links, getinte kopband met icoontegel, secties in twee kolommen en een vaste actiebalk. De sectie met focus krijgt een lichte tint.",
  "props": "titel, omschrijving, icoon, kopActies, onSubmit, noValidate, links, rechts, uitleg, bezig; sectie: titel, uitleg, kolommen",
  "standaard": "Sectie met focus tint zacht",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Formulierwerkvlak / FormulierSectie — Basisbediening.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Formulierwerkvlak({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("formulierwerkvlak", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="formulierwerkvlak"
      {...rest}
    >
      <div className="werkvlak" style={{ width: "100%" }}>
      <div className="werkvlak__kop"><div className="werkvlak__titel">Nieuwe relatie</div><div className="veld__hulp">Twee velden zijn verplicht.</div></div>
      <div className="veld">
      <label className="veld__label veld__label--verplicht" htmlFor="fw-naam">Naam</label>
      <input className="invoer" id="fw-naam" placeholder="Bijv. Studio Noord" />
      </div>
      <div className="veld">
      <label className="veld__label" htmlFor="fw-mail">E-mail</label>
      <input className="invoer" id="fw-mail" type="email" placeholder="naam@voorbeeld.nl" />
      </div>
      </div>
    </div>
  );
}

Formulierwerkvlak.meta = meta;
