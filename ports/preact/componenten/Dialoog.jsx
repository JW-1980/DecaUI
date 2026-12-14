/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/dialoog.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "dialoog",
  "naam": "Dialoog",
  "categorie": "Vensters en context",
  "wat": "Modaal venster op Radix met focusval, Esc en focusherstel; variant kiest venster, zijpaneel of de lade die van onderen omhoog schuift.",
  "props": "open, onOpenChange, titel, ondertitel, voet, formaat, variant, focusOpTitel",
  "standaard": "Schalen vanuit de knop",
  "accent": "Gestapelde vensters",
  "heeftGedrag": true
};

/**
 * Dialoog — Vensters en context.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Dialoog({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("dialoog", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="dialoog"
      {...rest}
    >
      <div className="demo demo--vol">
      <button className="knop knop--secundair" data-open=""><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M10 14 21 3M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6" /></svg>Venster openen</button>
      <dialog className="dialoog" data-dlg="" aria-labelledby="dl-titel">
      <div className="dialoog__vlak">
      <div className="dialoog__kop">
      <div>
      <div className="dialoog__titel" id="dl-titel">Boeking vastleggen</div>
      <div className="veld__hulp">De mutatie wordt aan grootboek 4400 gekoppeld.</div>
      </div>
      <button className="sluitknop" data-sluit="" aria-label="Sluiten"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg></button>
      </div>
      <div className="veld">
      <label className="veld__label" htmlFor="dl-rel">Relatie</label>
      <input className="invoer" id="dl-rel" defaultValue="Bakkerij De Vries" />
      </div>
      <div className="dialoog__voet">
      <button className="knop knop--tekst" data-sluit="">Annuleren</button>
      <button className="knop knop--primair" data-sluit="">Boeken</button>
      </div>
      </div>
      </dialog>
      </div>
    </div>
  );
}

Dialoog.meta = meta;
