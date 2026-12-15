/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/kbd.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "kbd",
  "naam": "Kbd",
  "categorie": "Basisbediening",
  "wat": "Toets of sneltoets als semantisch <kbd> (KBD-1, 30-11-2026); voor het commandopalet, het overzicht van sneltoetsen, de bovenbalk en het menu Bestand. Tests: packages/ui/src/componenten/Kbd.test.tsx.",
  "props": "grootte (sm, md), variant (toets, tekst), aria-hidden, className",
  "standaard": "Rustige toets",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Kbd — Basisbediening.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Kbd({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("kbd", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="kbd"
      {...rest}
    >
      <div className="demo">
      <div className="demo__rij"><span className="kbd">⌘</span><span className="kbd">K</span><span className="aantal" style={{ color: "var(--on-surface-variant)", fontSize: ".75rem" }}>Commandopalet</span></div>
      <div className="demo__rij"><span className="kbd kbd--groot">⌘</span><span className="kbd kbd--groot">↵</span><span className="aantal" style={{ color: "var(--on-surface-variant)", fontSize: ".75rem" }}>Boeken en sluiten</span></div>
      <div className="demo__rij"><span className="kbd">Esc</span><span className="aantal" style={{ color: "var(--on-surface-variant)", fontSize: ".75rem" }}>Sluiten</span></div>
      </div>
    </div>
  );
}

Kbd.meta = meta;
