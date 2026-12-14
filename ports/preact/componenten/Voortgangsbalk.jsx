/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/voortgangsbalk.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "voortgangsbalk",
  "naam": "Voortgangsbalk",
  "categorie": "Meerstapsformulieren",
  "wat": "Voortgang met role=progressbar; onbepaald zonder totaal.",
  "props": "label, percentage, waardetekst, grootte, streepjes, toon",
  "standaard": "Aandacht bij bijna vol",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Voortgangsbalk — Meerstapsformulieren.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Voortgangsbalk({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("voortgangsbalk", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="voortgangsbalk"
      {...rest}
    >
      <div className="demo demo--vol" style={{ maxWidth: "20rem" }}>
      <div className="voortgang">
      <div className="voortgang__kop"><span>Bestand verwerken</span><span data-pct="">40%</span></div>
      <div className="voortgang__spoor"><div className="voortgang__vulling" data-vulling="" style={{ width: "40%" }}></div></div>
      </div>
      <div className="voortgang">
      <div className="voortgang__kop"><span>Controle</span><span>Klaar</span></div>
      <div className="voortgang__spoor"><div className="voortgang__vulling voortgang__vulling--succes" style={{ width: "100%" }}></div></div>
      </div>
      <button className="knop knop--secundair" style={{ fontSize: ".72rem", minHeight: "2.2rem" }} data-verder=""><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>10% erbij</button>
      </div>
    </div>
  );
}

Voortgangsbalk.meta = meta;
