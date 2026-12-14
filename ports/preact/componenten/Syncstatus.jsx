/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/syncstatus.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "syncstatus",
  "naam": "Syncstatus",
  "categorie": "Statusbalkonderdelen",
  "wat": "De stand van de sync uit SyncStatus (uit, wacht, verstuurd, geweigerd, conflict) als koppeling; alleen als component, niet in de balk van het product (C7).",
  "props": "status, href, conflictHref, laatstVerstuurd, teksten; syncstand()",
  "standaard": "Stand vloeit over",
  "accent": "Aandacht, twee keer",
  "heeftGedrag": true
};

/**
 * Syncstatus — Statusbalkonderdelen.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Syncstatus({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("syncstatus", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="syncstatus"
      {...rest}
    >
      <div className="demo demo--vol">
      <div className="statusbalk" style={{ borderRadius: "8px", width: "100%" }}>
      <span className="syncstatus" data-sync=""><span className="syncstatus__pijl"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 2l4 4-4 4" /><path d="M3 11V9a4 4 0 0 1 4-4h14" /><path d="M7 22l-4-4 4-4" /><path d="M21 13v2a4 4 0 0 1-4 4H3" /></svg></span><span data-synctekst="">Synchroniseren…</span></span>
      </div>
      <div className="veld__hulp">De pijl draait alleen zolang het synchroniseren duurt.</div>
      </div>
    </div>
  );
}

Syncstatus.meta = meta;
