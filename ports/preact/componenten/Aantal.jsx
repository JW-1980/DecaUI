/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/aantal.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "aantal",
  "naam": "Aantal",
  "categorie": "Weergave van getallen",
  "wat": "Aantal in NL-notatie met duizendtallen; rondt nooit af.",
  "props": "waarde, decimalen",
  "standaard": "Plus één",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Aantal — Weergave van getallen.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Aantal({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("aantal", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="aantal"
      {...rest}
    >
      <div className="demo demo--vol">
      <div className="demo__rij" style={{ gap: "1.2rem" }}>
      <span className="aantal" style={{ fontSize: "1.25rem" }}>12<span className="aantal__eenheid">stuks</span></span>
      <span className="aantal">1.284<span className="aantal__eenheid">mutaties</span></span>
      </div>
      <div className="veld__hulp">Eenheid met vaste spatie, ook voor de schermlezer.</div>
      </div>
    </div>
  );
}

Aantal.meta = meta;
