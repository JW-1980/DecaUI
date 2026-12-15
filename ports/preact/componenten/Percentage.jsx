/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/percentage.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "percentage",
  "naam": "Percentage",
  "categorie": "Weergave van getallen",
  "wat": "Percentage met komma, duizendtallen en procentteken; verwijdert eindnullen.",
  "props": "waarde, decimalen",
  "standaard": "Met minibalk",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Percentage — Weergave van getallen.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Percentage({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("percentage", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="percentage"
      {...rest}
    >
      <div className="demo demo--vol">
      <div className="demo__rij" style={{ gap: "1.4rem" }}>
      <span className="percentage percentage--op">+4,2%</span>
      <span className="percentage percentage--neer">−1,8%</span>
      <span className="percentage">0,0%</span>
      </div>
      <div className="veld__hulp">Kleur volgt de richting, niet de waarde: dalen is niet automatisch fout.</div>
      </div>
    </div>
  );
}

Percentage.meta = meta;
