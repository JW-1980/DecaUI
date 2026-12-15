/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/veldfout.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "veldfout",
  "naam": "VeldFout",
  "categorie": "Formulieren en invoer",
  "wat": "Gedeelde foutweergave: badge Ongeldige invoer, inline melding (role=\"alert\") met foutpictogram en uitleg-popover met hover, focus, klik en Escape.",
  "props": "id, fout; hulponderdedel VeldFoutBadge",
  "standaard": "Rustig controleren",
  "accent": null,
  "heeftGedrag": false
};

/**
 * VeldFout — Formulieren en invoer.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Veldfout({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("veldfout", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="veldfout"
      {...rest}
    >
      <div className="veld veld--fout" style={{ width: "100%", maxWidth: "20rem" }}>
      <label className="veld__label" htmlFor="vf-mail">E-mailadres</label>
      <input className="invoer" id="vf-mail" defaultValue="jan@" aria-invalid="true" aria-describedby="vf-fout" />
      <div className="veldfout" id="vf-fout"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 8v5M12 16h.01" /></svg>Er ontbreekt een domein, bijvoorbeeld @voorbeeld.nl.</div>
      </div>
    </div>
  );
}

Veldfout.meta = meta;
