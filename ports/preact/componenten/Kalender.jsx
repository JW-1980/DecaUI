/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/kalender.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "kalender",
  "naam": "Kalender",
  "categorie": "Formulieren en invoer",
  "wat": "Maandraster met roosternavigatie (pijltjes, Home/End, Page Up/Down, Shift voor een jaar), één tabstop, aria-selected, aria-current=\"date\", grenzen met aria-disabled, termijnen in de toegankelijke naam. Variant Gekozen dag groeit in.",
  "props": "waarde, onKies, min, max, termijnen, weeknummers, vandaag, autoFocus",
  "standaard": "Gekozen dag groeit in",
  "accent": "Maand schuift in de bladerrichting",
  "heeftGedrag": true
};

/**
 * Kalender — Formulieren en invoer.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Kalender({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("kalender", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="kalender"
      {...rest}
    >
      <div className="kalender" data-kalender=""></div>
    </div>
  );
}

Kalender.meta = meta;
