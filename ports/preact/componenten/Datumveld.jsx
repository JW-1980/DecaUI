/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/datumveld.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "datumveld",
  "naam": "Datumveld",
  "categorie": "Formulieren en invoer",
  "wat": "Datum in dd-mm-jjjj met masker, controle bij verlaten en (besluit KEUZE-1-C8) een kalenderknop die een datumkiezer-dialoog opent; Escape en Annuleren sluiten zonder wijziging.",
  "props": "waarde, onWijzig, onGelezen of ISO-modus iso, onIso (§12e), min, max, kalender (standaard aan)",
  "standaard": "Lezing in gewone taal",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Datumveld — Formulieren en invoer.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Datumveld({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("datumveld", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="datumveld"
      {...rest}
    >
      <div className="veld" style={{ width: "100%", maxWidth: "13rem" }}>
      <label className="veld__label" htmlFor="dv-datum">Factuurdatum</label>
      <input className="invoer invoer--datum" id="dv-datum" inputMode="numeric" placeholder="dd-mm-jjjj" defaultValue="14-03-2026" aria-describedby="dv-hulp" />
      <div className="veld__hulp" id="dv-hulp">Vorm: 14-03-2026.</div>
      </div>
    </div>
  );
}

Datumveld.meta = meta;
