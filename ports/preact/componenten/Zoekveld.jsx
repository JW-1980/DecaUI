/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/zoekveld.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "zoekveld",
  "naam": "Zoekveld",
  "categorie": "Formulieren en invoer",
  "wat": "<input type=\"search\"> in role=\"search\", wisknop, Escape wist, optionele sneltoets, wachttijd voor onZoek, aantal in een statusregel en als pil. Variant Aantal als pil in het veld.",
  "props": "label, waarde, onWijzig, onZoek, vertraging, bezig, aantalResultaten, sneltoets, als",
  "standaard": "Aantal als pil in het veld",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Zoekveld — Formulieren en invoer.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Zoekveld({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("zoekveld", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="zoekveld"
      {...rest}
    >
      <div className="veld" style={{ width: "100%", maxWidth: "20rem" }}>
      <label className="veld__label" htmlFor="zv-in">Zoeken in mutaties</label>
      <div className="veld__omhulsel"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg><input className="invoer invoer--met-icoon" id="zv-in" type="search" placeholder="Naam, bedrag of nummer" style={{ paddingRight: "2.4rem" }} /><button className="sluitknop" data-wis="" aria-label="Wissen" style={{ position: "absolute", right: ".3rem", width: "2rem", height: "2rem", display: "none" }}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg></button></div>
      <div className="veld__hulp" data-telling="">24 mutaties</div>
      </div>
    </div>
  );
}

Zoekveld.meta = meta;
