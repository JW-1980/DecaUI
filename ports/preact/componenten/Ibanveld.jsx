/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/ibanveld.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "ibanveld",
  "naam": "IbanVeld / IbanWeergave",
  "categorie": "Formulieren en invoer",
  "wat": "IBAN-invoer die spaties en kleine letters toestaat en bij het verlaten in groepen van vier zet; het veld toont zelf geen fout, de aanroeper geeft ibanFout(waarde) als fout (Nederlandse tekst per reden uit IBAN_FOUTTEKSTEN, of eigen teksten). Alleen een voorcontrole: de kern controleert opnieuw. IbanWeergave toont een IBAN in groepen die niet afbreken (COMPONENT-STANDAARD-1, 30-11-2026). Tests: packages/ui/src/componenten/IbanVeld.test.tsx.",
  "props": "waarde, onWaarde, alle Invoerveld-props; ibanFout(invoer, teksten?); IbanWeergave iban",
  "standaard": "Plakken en opschonen",
  "accent": "Vergelijken met de administratie",
  "heeftGedrag": false
};

/**
 * IbanVeld / IbanWeergave — Formulieren en invoer.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Ibanveld({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("ibanveld", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="ibanveld"
      {...rest}
    >
      <div className="demo demo--vol">
      <div className="veld" style={{ maxWidth: "22rem" }}>
      <label className="veld__label" htmlFor="ib-in">IBAN</label>
      <input className="invoer" id="ib-in" style={{ fontFamily: "var(--d-mono)", letterSpacing: ".06em" }} defaultValue="NL18 RABO 0123 4567 89" />
      </div>
      <div className="iban">
      <span className="iban__waarde">NL18 RABO 0123 4567 89</span>
      <span className="iban__controle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="m8.5 12.5 2.5 2.5 4.5-5" /></svg>Elfproef klopt</span>
      </div>
      </div>
    </div>
  );
}

Ibanveld.meta = meta;
