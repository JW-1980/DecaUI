/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/invoerveld.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "invoerveld",
  "naam": "Invoerveld",
  "categorie": "Formulieren en invoer",
  "wat": "Tekstveld met label, hulptekst, fout en invoergroep voor voor-/achtervoegsel.",
  "props": "label, hulptekst, fout, voorvoegsel, nasuffix",
  "standaard": "Groeiende onderlijn",
  "accent": "Verloopring bij focus",
  "heeftGedrag": false
};

/**
 * Invoerveld — Formulieren en invoer.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Invoerveld({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("invoerveld", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="invoerveld"
      {...rest}
    >
      <div className="demo demo--vol" style={{ maxWidth: "20rem" }}>
      <div className="veld">
      <label className="veld__label" htmlFor="iv-rel">Relatienummer</label>
      <input className="invoer" id="iv-rel" defaultValue="REL-2026-0184" />
      <div className="veld__hulp">U vindt dit nummer op de factuur.</div>
      </div>
      <div className="veld">
      <label className="veld__label" htmlFor="iv-zoek">Zoeken</label>
      <div className="veld__omhulsel"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg><input className="invoer invoer--met-icoon" id="iv-zoek" placeholder="Naam of nummer" /></div>
      </div>
      </div>
    </div>
  );
}

Invoerveld.meta = meta;
