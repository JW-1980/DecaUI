/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/zoekkeuze.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "zoekkeuze",
  "naam": "Zoekkeuze",
  "categorie": "Formulieren en invoer",
  "wat": "Combobox met zoeken: typen filtert, pijltjes kiezen, Enter bevestigt, Esc sluit.",
  "props": "label, opties, waarde, onChange, geenResultaat, max, onGetypt (vrije tekst naast suggesties; optie met vrij)",
  "standaard": "Zwevende lijst met contactschaduw",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Zoekkeuze — Formulieren en invoer.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Zoekkeuze({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("zoekkeuze", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="zoekkeuze"
      {...rest}
    >
      <div className="veld zoekkeuze" style={{ width: "100%", maxWidth: "18rem" }}>
      <label className="veld__label" htmlFor="zk-in">Relatie</label>
      <input className="invoer" id="zk-in" role="combobox" aria-expanded="false" aria-controls="zk-lijst" aria-autocomplete="list" placeholder="Typ een naam…" autoComplete="off" />
      <ul className="zoekkeuze__lijst" id="zk-lijst" role="listbox" hidden></ul>
      </div>
    </div>
  );
}

Zoekkeuze.meta = meta;
