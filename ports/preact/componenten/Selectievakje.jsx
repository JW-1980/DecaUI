/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/selectievakje.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "selectievakje",
  "naam": "Selectievakje",
  "categorie": "Formulieren en invoer",
  "wat": "Echt <input type=\"checkbox\"> met label als 44px-klikzone, hulptekst, fout en onbepaalde stand; SelectievakjeGroep met Alles selecteren en telling. Variant Tekenend vinkje.",
  "props": "label, beschrijving, fout, onbepaald, labelZichtbaar; groep: legenda, opties, waarden, onWijzig, alles",
  "standaard": "Tekenend vinkje",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Selectievakje — Formulieren en invoer.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Selectievakje({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("selectievakje", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="selectievakje"
      {...rest}
    >
      <div style={{ display: "grid", gap: ".45rem", width: "100%" }}>
      <label className="selectievakje"><input type="checkbox" data-alles="" defaultChecked /><span className="selectievakje__tekst"><b>Alle mutaties</b><small>3 van 3 geselecteerd</small></span></label>
      <div style={{ display: "grid", gap: ".35rem", paddingLeft: "1.6rem" }}>
      <label className="selectievakje"><input type="checkbox" data-kind="" defaultChecked />2026-0412 · Bakkerij De Vries</label>
      <label className="selectievakje"><input type="checkbox" data-kind="" defaultChecked />2026-0413 · Studio Noord</label>
      <label className="selectievakje"><input type="checkbox" data-kind="" defaultChecked />2026-0414 · Kantoor van Zant</label>
      </div>
      </div>
    </div>
  );
}

Selectievakje.meta = meta;
