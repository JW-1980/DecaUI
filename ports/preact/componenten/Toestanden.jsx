/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/toestanden.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "toestanden",
  "naam": "LegeToestand / Skelet / Laden / LaadSkelet",
  "categorie": "Status, meldingen en toestanden",
  "wat": "De vaste schermtoestanden: leeg met actie, laden met skelet, live-regio en een kant-en-klare laadtoestand.",
  "props": "icoon, titel, actie, niveau; className; label; regels",
  "standaard": "Skelet naar inhoud",
  "accent": "Gelukt",
  "heeftGedrag": false
};

/**
 * LegeToestand / Skelet / Laden / LaadSkelet — Status, meldingen en toestanden.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Toestanden({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("toestanden", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="toestanden"
      {...rest}
    >
      <div className="demo demo--vol">
      <div className="leegte">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></svg>
      <b>Nog geen mutaties</b>
      <span>Zodra er iets binnenkomt, ziet u het hier.</span>
      </div>
      <div className="kaart" style={{ display: "grid", gap: ".45rem" }}>
      <div className="skelet skelet--titel"></div>
      <div className="skelet skelet--regel"></div>
      <div className="skelet skelet--regel skelet--stil" style={{ width: "80%" }}></div>
      <div className="skelet skelet--vlak skelet--stil"></div>
      </div>
      <div className="melding melding--kritiek">
      <span className="melding__icoon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.3 3.9 2 18a2 2 0 0 0 1.7 3h16.6A2 2 0 0 0 22 18L13.7 3.9a2 2 0 0 0-3.4 0Z" /><path d="M12 9v4M12 17h.01" /></svg></span>
      <span className="melding__tekst"><b>Kon niet laden</b>Controleer de verbinding en probeer opnieuw.</span>
      </div>
      </div>
    </div>
  );
}

Toestanden.meta = meta;
