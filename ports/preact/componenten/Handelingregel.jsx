/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/handelingregel.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "handelingregel",
  "naam": "Handelingregel",
  "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
  "wat": "Eén handeling: bron, wat, wanneer, status, terugdraaiklasse, hangt af van, Ongedaan maken/Compenseren/Opnieuw doen; op een grens geen knop maar de route; revisie-diff via Revisiehistorie (standaard Regel die openklapt, accent Compensatie schuift onder de handeling).",
  "props": "handeling, onOngedaanMaken, onOpnieuwDoen, onRoute, afhankelijkheidNamen, revisies, veldLabels, details, bezig",
  "standaard": "Regel die openklapt",
  "accent": "Compensatie schuift onder de handeling",
  "heeftGedrag": true
};

/**
 * Handelingregel — Register van handelingen: revisie, ongedaan maken en terugdraaien.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Handelingregel({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("handelingregel", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="handelingregel"
      {...rest}
    >
      <div className="demo demo--vol">
      <div className="handelingregel">
      <span className="handelingregel__tekst">Mutatie 2026-0412 verwijderd <span>· 30 dagen ongedaan te maken</span></span>
      <button className="knop knop--tekst" style={{ fontSize: ".72rem", minHeight: "2rem" }} data-ongedaan=""><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9 9 0 0 0-6.4 2.6L3 8" /><path d="M3 3v5h5" /></svg>Ongedaan</button>
      </div>
      <div className="veld__hulp" data-uit="">Ongedaan maken schrijft een nieuwe versie, geen verwijdering.</div>
      </div>
    </div>
  );
}

Handelingregel.meta = meta;
