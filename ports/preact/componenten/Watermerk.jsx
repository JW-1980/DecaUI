/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/watermerk.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "watermerk",
  "naam": "Watermerk",
  "categorie": "Documenten en rapporten",
  "wat": "Diagonaal watermerk over een document of scherm.",
  "props": "tekst, toon, grootte, dekking",
  "standaard": "Conceptwatermerk",
  "accent": "Van concept naar vastgesteld",
  "heeftGedrag": false
};

/**
 * Watermerk — Documenten en rapporten.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Watermerk({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("watermerk", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="watermerk"
      {...rest}
    >
      <div className="watermerk" style={{ width: "100%" }}>
      <span className="watermerk__tekst">CONCEPT</span>
      <div style={{ position: "absolute", left: ".7rem", top: ".6rem", fontFamily: "var(--d-mono)", fontSize: ".55rem", color: "var(--on-surface-variant)", textTransform: "uppercase", letterSpacing: ".06em" }}>Nog niet verstuurd</div>
      </div>
    </div>
  );
}

Watermerk.meta = meta;
