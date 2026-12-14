/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/aftelling.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "aftelling",
  "naam": "Aftelling",
  "categorie": "Meerstapsformulieren",
  "wat": "Telt zelf af tot een eindtijd: Nog mm:ss geldig met een aflopende balk (Voortgangsbalk). Rekent op de klok, stopt na verlopen en bij verwijderen, roept onVerlopen één keer aan en meldt zich bij een schermlezer alleen bij nog één minuut en bij verlopen (aria-live=\"polite\").",
  "props": "tot (Date), onVerlopen, label, duur, className; hulpfunctie formatAftelling",
  "standaard": "Laatste minuut in aandacht",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Aftelling — Meerstapsformulieren.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Aftelling({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("aftelling", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="aftelling"
      {...rest}
    >
      <div className="demo demo--vol">
      <div className="aftelling" data-aftelling="">
      <span className="aftelling__deel"><span className="aftelling__getal" data-deel="u">00</span><span className="aftelling__label">uur</span></span>
      <span className="aftelling__scheiding">:</span>
      <span className="aftelling__deel"><span className="aftelling__getal" data-deel="m">15</span><span className="aftelling__label">min</span></span>
      <span className="aftelling__scheiding">:</span>
      <span className="aftelling__deel"><span className="aftelling__getal" data-deel="s">00</span><span className="aftelling__label">sec</span></span>
      </div>
      <div className="demo__rij">
      <button className="knop knop--secundair" style={{ fontSize: ".72rem", minHeight: "2.2rem" }} data-start=""><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>Start 15 seconden</button>
      <span className="veld__hulp">Daarna stopt de beweging.</span>
      </div>
      </div>
    </div>
  );
}

Aftelling.meta = meta;
