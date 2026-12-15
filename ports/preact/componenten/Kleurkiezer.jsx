/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/kleurkiezer.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "kleurkiezer",
  "naam": "KleurKiezer",
  "categorie": "Visualisatie en indeling",
  "wat": "Kleur per reeks of segment, met contrastmeting en eerlijke waarschuwing.",
  "props": "items, kleuren, onWijzig",
  "standaard": "Contrast dat meerekent",
  "accent": null,
  "heeftGedrag": true
};

/**
 * KleurKiezer — Visualisatie en indeling.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Kleurkiezer({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("kleurkiezer", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="kleurkiezer"
      {...rest}
    >
      <div className="kleurkiezer" style={{ width: "100%" }}>
      <div className="kleurkiezer__rij"><input type="color" defaultValue="#2b3bc4" data-kleur="1" aria-label="Kleur reeks 1" /><span>Reeks 1</span><span className="kleurkiezer__contrast" data-contrast="1"></span></div>
      <div className="kleurkiezer__rij"><input type="color" defaultValue="#0f766e" data-kleur="2" aria-label="Kleur reeks 2" /><span>Reeks 2</span><span className="kleurkiezer__contrast" data-contrast="2"></span></div>
      <div className="kleurkiezer__rij"><input type="color" defaultValue="#d97706" data-kleur="3" aria-label="Kleur reeks 3" /><span>Reeks 3</span><span className="kleurkiezer__contrast" data-contrast="3"></span></div>
      <div className="grafiek__legenda" style={{ marginTop: ".2rem" }}><div><i style={{ background: "#2b3bc4" }}></i>Omzet</div><div><i style={{ background: "#0f766e" }}></i>Kosten</div><div><i style={{ background: "#d97706" }}></i>Marge</div></div>
      </div>
    </div>
  );
}

Kleurkiezer.meta = meta;
