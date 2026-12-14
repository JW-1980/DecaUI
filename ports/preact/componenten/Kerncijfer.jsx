/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/kerncijfer.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "kerncijfer",
  "naam": "Kerncijfer / Kerncijfers",
  "categorie": "Meerstapsformulieren",
  "wat": "Eén getal dat telt, met label, verandering en een korte lijn; een rij van vier voor het dashboard en de bovenkant van lijsten. Rekent niets uit: het getal komt van de rekenkern.",
  "props": "label, icoon, waarde, context, trend (tekst, richting, beoordeling), reeks, href, formaat (tegel/hero), onder, niveau",
  "standaard": "Tegels die optillen",
  "accent": "Uitgelichte tegel",
  "heeftGedrag": false
};

/**
 * Kerncijfer / Kerncijfers — Meerstapsformulieren.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Kerncijfer({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("kerncijfer", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="kerncijfer"
      {...rest}
    >
      <div className="demo demo--vol">
      <div className="kerncijfer">
      <span className="kerncijfer__label">Omzet dit kwartaal</span>
      <span className="kerncijfer__waarde">€ 52.480,50</span>
      <span className="kerncijfer__rij"><span className="percentage percentage--op">+12,4%</span> t.o.v. vorig kwartaal</span>
      </div>
      <div className="kerncijfers" style={{ marginTop: ".4rem" }}>
      <div className="kerncijfer"><span className="kerncijfer__label">Openstaand</span><span className="kerncijfer__waarde" style={{ fontSize: "1.2rem" }}>€ 8.240,00</span></div>
      <div className="kerncijfer"><span className="kerncijfer__label">Mutaties</span><span className="kerncijfer__waarde" style={{ fontSize: "1.2rem" }}>128</span></div>
      </div>
      </div>
    </div>
  );
}

Kerncijfer.meta = meta;
