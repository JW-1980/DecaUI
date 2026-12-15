/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/vergelijkcode.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "vergelijkcode",
  "naam": "Vergelijkcode",
  "categorie": "Meerstapsformulieren",
  "wat": "Een code die twee schermen met elkaar vergelijken, in groepen in een raster: breed drie rijen van vier, smal zes rijen van twee, gewone lettertype met tabelcijfers. Voor een schermlezer één tekst met spaties tussen de groepen; het raster zelf is verborgen. Toont alleen.",
  "props": "code, groepGrootte (5), label, className; hulpfunctie vergelijkcodeGroepen",
  "standaard": "Rustig raster",
  "accent": "Groep onder de aanwijzer",
  "heeftGedrag": false
};

/**
 * Vergelijkcode — Meerstapsformulieren.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Vergelijkcode({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("vergelijkcode", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="vergelijkcode"
      {...rest}
    >
      <div className="demo demo--vol">
      <div className="vergelijkcode">
      <span className="vergelijkcode__groep">8F2A</span>
      <span className="vergelijkcode__groep">K7QX</span>
      <span className="vergelijkcode__groep vergelijkcode__groep--afwijkend">3M4D</span>
      </div>
      <div className="veld__hulp">De derde groep wijkt af. Lees hem hardop voor aan de helpdesk.</div>
      </div>
    </div>
  );
}

Vergelijkcode.meta = meta;
