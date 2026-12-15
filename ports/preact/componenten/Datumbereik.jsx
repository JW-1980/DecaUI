/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/datumbereik.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "datumbereik",
  "naam": "Datumbereik",
  "categorie": "Formulieren en invoer",
  "wat": "Twee vrije datums (van en tot en met) met één controle dat de einddatum niet vóór de begindatum ligt; de fout staat bij het tweede veld. Voorinstellingen komen als volledige { van, tot }-paren van de aanroeper.",
  "props": "van, tot, onWijzig, label, vanLabel, totLabel, min, max, voorinstellingen, hulptekst, fout, uitgeschakeld",
  "standaard": "Dagenteller met periode in woorden",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Datumbereik — Formulieren en invoer.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Datumbereik({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("datumbereik", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="datumbereik"
      {...rest}
    >
      <div style={{ display: "grid", gap: ".45rem", width: "100%" }}>
      <div className="datumbereik">
      <input className="invoer" type="text" placeholder="01-01-2026" defaultValue="01-01-2026" aria-label="Vanaf" />
      <span className="datumbereik__tot">tot</span>
      <input className="invoer" type="text" placeholder="31-03-2026" defaultValue="31-03-2026" aria-label="Tot en met" />
      </div>
      <div className="demo__rij">
      <button className="knop knop--tekst" style={{ fontSize: ".72rem" }}>Deze maand</button>
      <button className="knop knop--tekst" style={{ fontSize: ".72rem" }}>Dit kwartaal</button>
      <button className="knop knop--tekst" style={{ fontSize: ".72rem" }}>Dit jaar</button>
      </div>
      </div>
    </div>
  );
}

Datumbereik.meta = meta;
