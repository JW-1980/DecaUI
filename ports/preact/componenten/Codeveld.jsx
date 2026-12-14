/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/codeveld.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "codeveld",
  "naam": "Codeveld",
  "categorie": "Formulieren en invoer",
  "wat": "Invoer voor een code (tweede factor, verse code, herstelsleutel). Standaard één cijferveld met cijfertoetsenbord en one-time-code; met tekenset=\"crockford\" cijfers en letters (hoofdletterongevoelig; O telt als 0 en I en L als 1 zoals Crockford-base32 en de lezer van de herstelsleutel, U valt weg, 01-12-2026); met tekenset=\"koppelcode\" de uitnodigingscode: A–Z zonder I en O en 2–9, in groepen={{ aantal: 3, grootte: 4 }} (ONTWERP-CIJFERVELD-B); met tekenset=\"hex\" cijfers en A–F (hoofdletterongevoelig, 02-12-2026, voor de werkomgevingscode in 16 groepen van 4, vier per regel); met groepen een rooster van vakjes per groep met een controlegroep (hele code plakken verdeelt hem, een vol vakje geeft de focus door, Backspace gaat terug). De foutstand van de groepen is alleen rode rand en aria-invalid, zonder eigen tekst.",
  "props": "label, labelMeta, value, onWaarde, lengte, tekenset, groepen (aantal, grootte, controle), groepLabel, controleLabel, ongeldig, onVolledig, hulptekst, fout, ref",
  "standaard": "Controle met status",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Codeveld — Formulieren en invoer.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Codeveld({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("codeveld", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="codeveld"
      {...rest}
    >
      <div className="veld" style={{ width: "100%", maxWidth: "16rem" }}>
      <label className="veld__label" htmlFor="cv-code">Boekingscode</label>
      <input className="invoer codeveld" id="cv-code" maxLength="8" placeholder="AB12CD34" autoComplete="off" />
      <div className="veld__hulp">Acht tekens, hoofdletters en cijfers.</div>
      </div>
    </div>
  );
}

Codeveld.meta = meta;
