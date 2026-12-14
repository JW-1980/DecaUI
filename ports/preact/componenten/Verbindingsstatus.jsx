/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/verbindingsstatus.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "verbindingsstatus",
  "naam": "Verbindingsstatus",
  "categorie": "Statusbalkonderdelen",
  "wat": "Online of offline (netwerkmelding van de browser) en de vier standen van de Hub-verbinding.",
  "props": "stand, tekst, live",
  "standaard": "Toestand vloeit over",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Verbindingsstatus — Statusbalkonderdelen.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Verbindingsstatus({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("verbindingsstatus", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="verbindingsstatus"
      {...rest}
    >
      <div className="demo demo--vol">
      <div className="statusbalk" style={{ borderRadius: "8px", width: "100%" }}>
      <span className="statusitem" data-verbinding=""><span className="statusitem__stip"></span><span data-tekst="">Online</span></span>
      <button className="knop knop--tekst" style={{ fontSize: ".68rem", minHeight: "1.8rem" }} data-wissel="">Simuleer offline</button>
      </div>
      <div className="veld__hulp">Offline verandert de status, niet de inhoud: u kunt blijven werken.</div>
      </div>
    </div>
  );
}

Verbindingsstatus.meta = meta;
