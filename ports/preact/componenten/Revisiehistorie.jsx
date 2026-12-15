/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/revisiehistorie.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "revisiehistorie",
  "naam": "Revisiehistorie",
  "categorie": "Revisiehistorie",
  "wat": "Bewaarde versies met wie, wanneer, diff en herstelknop; herstellen schrijft een nieuwe versie.",
  "props": "revisies, veldLabels, magHerstellen, onHerstel, onOpnieuw, fout",
  "standaard": "Tijdlijn met uitklapbare versies",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Revisiehistorie — Revisiehistorie.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Revisiehistorie({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("revisiehistorie", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="revisiehistorie"
      {...rest}
    >
      <div className="revisiehistorie" style={{ width: "100%" }}>
      <div className="revisie revisie--nu">
      <span className="revisie__stip"></span>
      <div>
      <div className="revisie__kop"><b>Vandaag 14:05</b><span>Jan Willem</span><span className="herkomstlabel"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg>handmatig</span></div>
      <div className="revisie__diff"><del>Kostenplaats: 4700</del><ins>Kostenplaats: Marketing</ins></div>
      </div>
      </div>
      <div className="revisie">
      <span className="revisie__stip"></span>
      <div>
      <div className="revisie__kop"><b>13 maart 09:12</b><span>Anna</span></div>
      <div className="revisie__diff"><ins>Factuur gekoppeld aan 2026-0412</ins></div>
      </div>
      </div>
      <div className="revisie">
      <span className="revisie__stip"></span>
      <div>
      <div className="revisie__kop"><b>12 maart 16:40</b><span>Systeem</span></div>
      <div className="revisie__diff"><del>Bedrag: € 85,00</del><ins>Bedrag: € 84,50</ins></div>
      </div>
      </div>
      <button className="knop knop--tekst" style={{ fontSize: ".72rem", justifySelf: "start" }}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9 9 0 0 0-6.4 2.6L3 8" /><path d="M3 3v5h5" /></svg>Deze versie herstellen</button>
      </div>
    </div>
  );
}

Revisiehistorie.meta = meta;
