/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bestandskiezer.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "bestandskiezer",
  "naam": "Bestandskiezer",
  "categorie": "Formulieren en invoer",
  "wat": "Een Knop die een verborgen bestandsveld opent (COMPONENT-STANDAARD-1, 30-11-2026): alleen de knop is focusbaar, het veld zit buiten de tabvolgorde en wordt na elke keuze geleegd, zodat hetzelfde bestand opnieuw gekozen kan worden. Alle Knop-props gelden. Controle op type en grootte blijft bij de aanroeper; sleepgebied en lijst met gekozen bestanden zijn nog kandidaat.",
  "props": "onKies(bestanden), accept, capture, multiple, disabled, bezig, alle Knop-props, ref (knop, open())",
  "standaard": "Voortgangsring om het bestandsicoon",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Bestandskiezer — Formulieren en invoer.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Bestandskiezer({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("bestandskiezer", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="bestandskiezer"
      {...rest}
    >
      <label className="bestandskiezer" style={{ width: "100%" }}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M12 3v12M7 8l5-5 5 5" /></svg>
      <span><b>Sleep een bestand hierheen</b><br />of <span style={{ color: "var(--primary)", textDecoration: "underline" }}>kies een bestand</span> · PDF of JPG, max. 10 MB</span>
      <input type="file" accept="application/pdf,image/jpeg,image/png" />
      <span className="veld__hulp" data-bestand=""></span>
      </label>
    </div>
  );
}

Bestandskiezer.meta = meta;
