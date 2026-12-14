/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/kleurveld.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "kleurveld",
  "naam": "Kleurveld",
  "categorie": "Formulieren en invoer",
  "wat": "Kleurcode als tekst met de systeemkleurkiezer ervoor; alleen een geldige #rrggbb gaat naar de aanroeper (ronde 4, §12e).",
  "props": "label, waarde, onWijzig, hulptekst, fout, uitleg, disabled, required",
  "standaard": "Rustig kiezer en code",
  "accent": "Met vaste keuzes",
  "heeftGedrag": true
};

/**
 * Kleurveld — Formulieren en invoer.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Kleurveld({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("kleurveld", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="kleurveld"
      {...rest}
    >
      <div className="demo demo--vol">
      <div className="kleurveld">
      <label className="kleurveld__vak" style={{ background: "#2b3bc4" }}>
      <input type="color" defaultValue="#2b3bc4" aria-label="Kies een kleur" />
      </label>
      <span className="kleurveld__waarde" data-waarde="">#2B3BC4</span>
      </div>
      <div className="kleurstaal" data-stalen="">
      <button type="button" style={{ background: "#2b3bc4" }} aria-label="Kleur #2b3bc4" aria-pressed="true"></button><button type="button" style={{ background: "#0f766e" }} aria-label="Kleur #0f766e" aria-pressed="false"></button><button type="button" style={{ background: "#b45309" }} aria-label="Kleur #b45309" aria-pressed="false"></button><button type="button" style={{ background: "#b91c1c" }} aria-label="Kleur #b91c1c" aria-pressed="false"></button><button type="button" style={{ background: "#6b4fc4" }} aria-label="Kleur #6b4fc4" aria-pressed="false"></button><button type="button" style={{ background: "#3d4056" }} aria-label="Kleur #3d4056" aria-pressed="false"></button>
      </div>
      </div>
    </div>
  );
}

Kleurveld.meta = meta;
