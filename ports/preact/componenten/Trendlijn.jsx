/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/trendlijn.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "trendlijn",
  "naam": "Trendlijn",
  "categorie": "Meerstapsformulieren",
  "wat": "Het verloop van één cijfer als zachte lijn met verloop en eindpunt, zonder assen; een tabel voor schermlezers. Rekent niets uit en toont niets bij minder dan twee geldige punten.",
  "props": "punten (label, waarde, tekst), titel, hoogte",
  "standaard": "Rustig met focusrand",
  "accent": "Lijn die zichzelf tekent",
  "heeftGedrag": false
};

/**
 * Trendlijn — Meerstapsformulieren.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Trendlijn({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("trendlijn", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="trendlijn"
      {...rest}
    >
      <div style={{ width: "100%", display: "grid", gap: ".3rem" }}>
      <svg className="trendlijn" viewBox="0 0 240 60" preserveAspectRatio="none" role="img" aria-label="Omzet stijgt van 22 naar 64 duizend euro">
      <path className="vlak" d="M0.0,56.0 L26.7,46.1 L53.3,51.0 L80.0,36.2 L106.7,41.1 L133.3,26.3 L160.0,18.9 L186.7,23.8 L213.3,11.4 L240.0,4.0 L240,60 L0,60 Z"></path>
      <path className="lijn" d="M0.0,56.0 L26.7,46.1 L53.3,51.0 L80.0,36.2 L106.7,41.1 L133.3,26.3 L160.0,18.9 L186.7,23.8 L213.3,11.4 L240.0,4.0"></path>
      <circle cx="240" cy="4" r="3"></circle>
      </svg>
      <div className="demo__rij" style={{ justifyContent: "space-between" }}><span className="veld__hulp">jan</span><span className="veld__hulp">mrt</span><span className="veld__hulp">mei</span><span className="veld__hulp">jul</span></div>
      </div>
    </div>
  );
}

Trendlijn.meta = meta;
