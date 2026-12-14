/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/stapper.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "stapper",
  "naam": "Stapper",
  "categorie": "Meerstapsformulieren",
  "wat": "Stapnavigatie met aria-current, vinkjes en drie varianten.",
  "props": "stappen, huidig, label, onKies, vrijKiesbaar, afgerond, variatie",
  "standaard": "Vloeiende verbindingslijn",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Stapper — Meerstapsformulieren.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Stapper({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("stapper", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="stapper"
      {...rest}
    >
      <div className="demo demo--vol">
      <ol className="stapper">
      <li className="stapper__stap stapper__stap--klaar"><span className="stapper__bol"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></span>Relatie</li>
      <li className="stapper__lijn"></li>
      <li className="stapper__stap stapper__stap--actief"><span className="stapper__bol">2</span>Bedrag</li>
      <li className="stapper__lijn"></li>
      <li className="stapper__stap"><span className="stapper__bol">3</span>Boeken</li>
      </ol>
      <div className="veld__hulp">Stap 2 van 3 · u kunt altijd terug.</div>
      </div>
    </div>
  );
}

Stapper.meta = meta;
