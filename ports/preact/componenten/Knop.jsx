/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/knop.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "knop",
  "naam": "Knop",
  "categorie": "Basisbediening",
  "wat": "Commandoknop met vier varianten, optioneel icoon en 44 px-minimum. De hoekafronding volgt het token --knop-radius (standaard 0.5rem; pil in het thema Loop, LOOP-PIL-1).",
  "props": "variant, icoon, breed, native knopattributen; als link: KnopLink (href, extern, §12e)",
  "standaard": "Fysieke druk",
  "accent": "Zwevende primaire actie",
  "heeftGedrag": true
};

/**
 * Knop — Basisbediening.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Knop({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("knop", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="knop"
      {...rest}
    >

      <div className="demo demo--vol">
      <div className="demo__rij">
      <button className="knop knop--primair" data-boek="">Boeken</button>
      <button className="knop knop--secundair">Annuleren</button>
      <button className="knop knop--tekst">Meer <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
      </div>
      <div className="demo__rij">
      <button className="knop knop--gevaar">Verwijderen</button>
      <button className="knop knop--secundair" disabled>Uit</button>
      <button className="knop knop--secundair" aria-label="Download"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M12 15V3M7 10l5 5 5-5" /></svg></button>
      </div>
      </div>
    </div>
  );
}

Knop.meta = meta;
