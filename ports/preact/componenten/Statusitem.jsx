/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/statusitem.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "statusitem",
  "naam": "Statusitem",
  "categorie": "Statusbalkonderdelen",
  "wat": "Eén item in de statusbalk: pictogram en korte tekst in de kleur van de toon; span, knop (onClick, met aria-haspopup=\"dialog\") of koppeling (href).",
  "props": "icoon, toon (succes, aandacht, kritiek, info, neutraal), titel, live, onClick, uitgeklapt, href, label, stand",
  "standaard": "Toestand vloeit over",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Statusitem — Statusbalkonderdelen.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Statusitem({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("statusitem", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="statusitem"
      {...rest}
    >
      <div className="statusbalk" style={{ borderRadius: "8px", width: "100%" }}>
      <span className="statusitem"><span className="statusitem__stip"></span>Verbonden</span>
      <span className="statusitem">laatst bewaard 14:05</span>
      <span className="statusitem statusitem--bezig"><span className="statusitem__stip"></span>Bezig…</span>
      <span className="statusitem">v1.0.0</span>
      </div>
    </div>
  );
}

Statusitem.meta = meta;
