/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/wizard.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "wizard",
  "naam": "Wizard",
  "categorie": "Meerstapsformulieren",
  "wat": "Omhulsel voor een meerstapsformulier: stapper, voortgang, inhoud en voet. Opent standaard als modaal venster (WizardVenster); weergave=\"ingebed\" alleen voor een gedocumenteerde uitzondering.",
  "props": "stappen, huidig, onKies, vrijKiesbaar, afgerond, variatie, voortgang, voet, weergave, titel, ondertitel, icoon, onSluiten, breedte",
  "standaard": "Panelen schuiven met de richting",
  "accent": "Voltooien met bevestiging",
  "heeftGedrag": true
};

/**
 * Wizard — Meerstapsformulieren.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Wizard({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("wizard", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="wizard"
      {...rest}
    >
      <div className="wizard" style={{ width: "100%" }} data-wizard="">
      <ol className="stapper" data-stapper="">
      <li className="stapper__stap stapper__stap--actief"><span className="stapper__bol">1</span>Gegevens</li>
      <li className="stapper__lijn"></li>
      <li className="stapper__stap"><span className="stapper__bol">2</span>Bedrag</li>
      <li className="stapper__lijn"></li>
      <li className="stapper__stap"><span className="stapper__bol">3</span>Klaar</li>
      </ol>
      <div className="wizard__vlak" data-vlak="">Stap 1 van 3 · Wie ontvangt de factuur?</div>
      <div className="wizard__voet">
      <button className="knop knop--tekst" data-terug="" disabled><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6" /></svg>Terug</button>
      <button className="knop knop--primair" data-verder="">Volgende<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
      </div>
      </div>
    </div>
  );
}

Wizard.meta = meta;
