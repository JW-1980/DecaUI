/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bronfilter.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "bronfilter",
  "naam": "Bronfilter",
  "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
  "wat": "Tabs (pil) per bron met teller, boven het register (standaard Markering glijdt naar de bron).",
  "props": "actief, onWijzig, tellers, paneelId",
  "standaard": "Markering glijdt naar de bron",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Bronfilter — Register van handelingen: revisie, ongedaan maken en terugdraaien.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Bronfilter({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("bronfilter", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="bronfilter"
      {...rest}
    >
      <div className="demo demo--vol">
      <div className="bronfilter" data-bron="">
      <button className="filterchip" aria-pressed="true">Alles</button>
      <button className="filterchip" aria-pressed="false">Bank</button>
      <button className="filterchip" aria-pressed="false">AI</button>
      <button className="filterchip" aria-pressed="false">Handmatig</button>
      </div>
      <div className="veld__hulp" data-uit="">Alle herkomsten</div>
      </div>
    </div>
  );
}

Bronfilter.meta = meta;
