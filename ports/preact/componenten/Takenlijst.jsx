/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/takenlijst.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "takenlijst",
  "naam": "Takenlijst / Taak",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "To-do of checklist met selectievakje, titel, status, uitleg en actie.",
  "props": "taken, label, leegTekst, voet; per taak afgevinkt, onWissel, status, extra, actie",
  "standaard": "Afvinken met getekend vinkje",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Takenlijst / Taak — Lijsten, tabellen en paginering.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Takenlijst({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("takenlijst", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="takenlijst"
      {...rest}
    >
      <div className="demo demo--vol">
      <ul className="takenlijst" data-taken="">
      <li className="taak" data-klaar="nee">
      <span className="taak__greep"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="7" r="1" /><circle cx="15" cy="7" r="1" /><circle cx="9" cy="12" r="1" /><circle cx="15" cy="12" r="1" /><circle cx="9" cy="17" r="1" /><circle cx="15" cy="17" r="1" /></svg></span>
      <span className="taak__tekst">
      <span className="taak__titel">Btw-aangifte Q1 controleren</span>
      <span className="taak__meta"><span className="taak__prioriteit taak__prioriteit--hoog">Hoog</span> · vandaag</span>
      </span>
      <label className="selectievakje"><input type="checkbox" aria-label="Btw-aangifte Q1 controleren" /><span className="alleen-lezer">Klaar</span></label>
      </li>
      <li className="taak" data-klaar="nee">
      <span className="taak__greep"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="7" r="1" /><circle cx="15" cy="7" r="1" /><circle cx="9" cy="12" r="1" /><circle cx="15" cy="12" r="1" /><circle cx="9" cy="17" r="1" /><circle cx="15" cy="17" r="1" /></svg></span>
      <span className="taak__tekst">
      <span className="taak__titel">Bankmutaties van maart afletteren</span>
      <span className="taak__meta"><span className="taak__prioriteit">Normaal</span> · deze week</span>
      </span>
      <label className="selectievakje"><input type="checkbox" aria-label="Bankmutaties afletteren" /></label>
      </li>
      <li className="taak taak--klaar" data-klaar="ja">
      <span className="taak__greep"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="7" r="1" /><circle cx="15" cy="7" r="1" /><circle cx="9" cy="12" r="1" /><circle cx="15" cy="12" r="1" /><circle cx="9" cy="17" r="1" /><circle cx="15" cy="17" r="1" /></svg></span>
      <span className="taak__tekst">
      <span className="taak__titel">Jaarrekening 2025 vastgesteld</span>
      <span className="taak__meta"><span className="taak__prioriteit">Normaal</span> · klaar</span>
      </span>
      <label className="selectievakje"><input type="checkbox" defaultChecked aria-label="Jaarrekening 2025" /></label>
      </li>
      </ul>
      <div className="veld__hulp" data-taaktelling="">1 van 3 klaar</div>
      </div>
    </div>
  );
}

Takenlijst.meta = meta;
