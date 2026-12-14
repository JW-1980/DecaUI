/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/paginakop.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "paginakop",
  "naam": "Paginakop",
  "categorie": "Basisbediening",
  "wat": "Paginakop met één titel, korte intro, acties en optionele hulp.",
  "props": "titel, intro, introMeer (§12e), acties, hulp",
  "standaard": "Kop die bij scrollen loskomt",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Paginakop — Basisbediening.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Paginakop({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("paginakop", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="paginakop"
      {...rest}
    >
      <div className="paginakop" style={{ width: "100%" }}>
      <a className="paginakop__terug" href="#"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6" /></svg>Bankmutaties</a>
      <div className="paginakop__rij">
      <div>
      <div className="paginakop__titel">Mutatie 2026-0412</div>
      <div className="paginakop__onder">ING · 14 maart 2026</div>
      </div>
      <span className="statuslabel statuslabel--aandacht"><span className="statuslabel__stip"></span>Te beoordelen</span>
      </div>
      </div>
    </div>
  );
}

Paginakop.meta = meta;
