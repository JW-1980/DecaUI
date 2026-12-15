/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/melding.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "melding",
  "naam": "Melding",
  "categorie": "Status, meldingen en toestanden",
  "wat": "Banner voor succes, aandacht, kritiek of info, met uitleg en acties.",
  "props": "toon, titel, label, acties, stil",
  "standaard": "Stil bijwerkend",
  "accent": "Succes met vonkjes",
  "heeftGedrag": true
};

/**
 * Melding — Status, meldingen en toestanden.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Melding({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("melding", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="melding"
      {...rest}
    >
      <div className="demo demo--vol">
      <div className="melding melding--succes" role="status">
      <span className="melding__icoon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="m8.5 12.5 2.5 2.5 4.5-5" /></svg></span>
      <span className="melding__tekst"><b>Boeking opgeslagen</b>De mutatie staat in grootboek 4400.</span>
      <button className="melding__sluit" aria-label="Sluiten" data-sluit=""><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg></button>
      </div>
      <div className="melding melding--aandacht">
      <span className="melding__icoon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.3 3.9 2 18a2 2 0 0 0 1.7 3h16.6A2 2 0 0 0 22 18L13.7 3.9a2 2 0 0 0-3.4 0Z" /><path d="M12 9v4M12 17h.01" /></svg></span>
      <span className="melding__tekst"><b>Losse regel</b>Deze regel hoort nog bij geen enkele factuur.</span>
      </div>
      <div className="melding melding--kritiek">
      <span className="melding__icoon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 8v5M12 16h.01" /></svg></span>
      <span className="melding__tekst"><b>Boeken mislukt (E-104)</b>De periode is vergrendeld.</span>
      </div>
      <div className="melding melding--info">
      <span className="melding__icoon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></svg></span>
      <span className="melding__tekst">De btw wordt automatisch berekend.</span>
      </div>
      </div>
    </div>
  );
}

Melding.meta = meta;
