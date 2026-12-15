/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/herstelsleutel.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "herstelsleutel",
  "naam": "HerstelsleutelBlok",
  "categorie": "Meerstapsformulieren",
  "wat": "De herstelsleutel van een werkomgeving op het herstelblad: acht genummerde groepen van vier tekens en een gemarkeerde controlegroep, drie per regel (VINGERAFDRUK-1j). Toont alleen; met herstelsleutelGroepen. Gebruikt in het venster Herstelblad bewaren van Apparaten en versleuteling.",
  "props": "waarde, label, groepWoord, controleWoord, className",
  "standaard": "Rustig met focusrand",
  "accent": "Groep onder de aanwijzer",
  "heeftGedrag": false
};

/**
 * HerstelsleutelBlok — Meerstapsformulieren.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Herstelsleutel({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("herstelsleutel", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="herstelsleutel"
      {...rest}
    >
      <div className="demo demo--vol">
      <div className="herstelsleutel">
      <span>7F2A</span><span>K9QX</span><span>3M4B</span><span>R8TD</span>
      </div>
      <div className="demo__rij">
      <button className="knop knop--secundair" style={{ fontSize: ".72rem", minHeight: "2.2rem" }}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>Kopiëren</button>
      <span className="veld__hulp">Bewaar deze sleutel buiten deze telefoon.</span>
      </div>
      </div>
    </div>
  );
}

Herstelsleutel.meta = meta;
