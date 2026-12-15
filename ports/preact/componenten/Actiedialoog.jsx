/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/actiedialoog.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "actiedialoog",
  "naam": "Actiedialoog",
  "categorie": "Vensters en context",
  "wat": "Dialoog voor één handeling (bevestigen of bewaren) op Dialoog: Annuleren en een primaire of gevaar-knop; tijdens bezig knoppen uit en niet te sluiten; fout als Melding (kritiek, of aandacht bij een weigering). Een promise uit onBevestig laat de dialoog zelf bezig en fout beheren (COMPONENT-STANDAARD-1, 30-11-2026). Tests: packages/ui/src/componenten/Actiedialoog.test.tsx.",
  "props": "open, titel, tekst, bevestigLabel, annuleerLabel, bevestigIcoon, gevaar, kanBevestigen, onBevestig, onSluit, onKlaar, bezig, fout, foutTitel, foutTekst, children",
  "standaard": "Venster uit zijn knop",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Actiedialoog — Vensters en context.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Actiedialoog({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("actiedialoog", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="actiedialoog"
      {...rest}
    >
      <div className="demo demo--vol">
      <button className="knop knop--gevaar" data-open=""><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>Mutatie verwijderen</button>
      <dialog className="dialoog" data-dlg="" aria-labelledby="ad-titel">
      <div className="dialoog__vlak actiedialoog__vlak">
      <div className="dialoog__kop">
      <div className="dialoog__titel" id="ad-titel">Mutatie 2026-0412 verwijderen?</div>
      <button className="sluitknop" data-sluit="" aria-label="Sluiten"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg></button>
      </div>
      <ul className="actiedialoog__lijst">
      <li>De boeking verdwijnt uit grootboek 4400.</li>
      <li>De koppeling met de bankmutatie wordt verbroken.</li>
      <li>U kunt dit binnen 30 dagen ongedaan maken.</li>
      </ul>
      <div className="dialoog__voet">
      <button className="knop knop--tekst" data-sluit="">Annuleren</button>
      <button className="knop knop--gevaar" data-sluit="">Verwijderen</button>
      </div>
      </div>
      </dialog>
      </div>
    </div>
  );
}

Actiedialoog.meta = meta;
