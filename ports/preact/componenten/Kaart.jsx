/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/kaart.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "kaart",
  "naam": "Kaart",
  "categorie": "Basisbediening",
  "wat": "Container met kop, icoon, acties en instelbare padding; diepte via tint en rand.",
  "props": "titel, niveau, icoon, acties, as, padding",
  "standaard": "Hoogteniveaus",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Kaart — Basisbediening.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Kaart({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("kaart", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="kaart"
      {...rest}
    >
      <div className="kaart" data-klikbaar="ja" style={{ width: "100%" }}>
      <div className="kaart__kop">
      <div>
      <div className="kaart__meta">Grootboek · 4400</div>
      <div className="kaart__titel">Crediteuren</div>
      </div>
      <div className="kaart__icoon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></svg></div>
      </div>
      <p style={{ fontSize: ".78rem", color: "var(--on-surface-variant)" }}>14 openstaande posten, samen € 8.240,50.</p>
      <div className="kaart__voet"><span>Laatst geboekt 12-03</span><span className="bedrag">€ 8.240,50</span></div>
      </div>
    </div>
  );
}

Kaart.meta = meta;
