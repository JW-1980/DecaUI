/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/formuliervoet.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "formuliervoet",
  "naam": "FormulierVoet",
  "categorie": "Basisbediening",
  "wat": "Vaste actiebalk: links secundair, rechts primair.",
  "props": "links, rechts, className",
  "standaard": "Opslaan wordt bevestiging",
  "accent": null,
  "heeftGedrag": false
};

/**
 * FormulierVoet — Basisbediening.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Formuliervoet({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("formuliervoet", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="formuliervoet"
      {...rest}
    >
      <div className="werkvlak" style={{ width: "100%" }}>
      <div className="veld__hulp">Wijzigingen worden pas bewaard als u opslaat.</div>
      <div className="werkvlak__voet">
      <button className="knop knop--tekst">Annuleren</button>
      <button className="knop knop--secundair">Concept bewaren</button>
      <button className="knop knop--primair">Opslaan</button>
      </div>
      </div>
    </div>
  );
}

Formuliervoet.meta = meta;
