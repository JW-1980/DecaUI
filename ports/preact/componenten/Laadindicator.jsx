/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/laadindicator.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "laadindicator",
  "naam": "Laadindicator",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "Ring met role=\"status\" en label; verschijnt na 400 ms; stil bij prefers-reduced-motion en html.animaties-uit.",
  "props": "label, grootte, inline, toon, zichtbaarLabel, vertraging, blok",
  "standaard": "Zachte staart",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Laadindicator — Formulier- en weergavebouwstenen.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Laadindicator({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("laadindicator", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="laadindicator"
      {...rest}
    >
      <div className="demo demo--vol">
      <div className="laadindicator"><span className="laadindicator__ring"></span>Mutaties ophalen…</div>
      <div className="laadindicator" style={{ fontSize: ".75rem" }}><span className="laadindicator__ring" style={{ width: ".8rem", height: ".8rem" }}></span>Bezig met controleren</div>
      <div className="veld__hulp">De tekst staat naast de ring, nooit alleen de ring.</div>
      </div>
    </div>
  );
}

Laadindicator.meta = meta;
