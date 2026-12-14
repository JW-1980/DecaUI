/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/sectiekop-met-acties.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "sectiekop-met-acties",
  "naam": "Sectiekop",
  "categorie": "Basisbediening",
  "wat": "Kop van een sectie binnen een pagina: titel in een echt kopniveau links, acties of status rechts; op een smal scherm lopen de acties door en breekt een lange titel af (COMPONENT-STANDAARD-1, 30-11-2026). Tests: packages/ui/src/componenten/MeerUitleg.test.tsx (samen met MeerUitleg).",
  "props": "titel, kopNiveau (2, 3, 4), acties, id",
  "standaard": "Inklapbare sectie",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Sectiekop — Basisbediening.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function SectiekopMetActies({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("sectiekop-met-acties", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="sectiekop-met-acties"
      {...rest}
    >
      <div className="sectiekop" style={{ width: "100%" }}>
      <div className="sectiekop__titel">Recente boekingen <span className="statuslabel statuslabel--neutraal">24</span></div>
      <div className="sectiekop__acties">
      <button className="knop knop--tekst" style={{ fontSize: ".78rem" }}>Alles bekijken <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
      </div>
      </div>
    </div>
  );
}

SectiekopMetActies.meta = meta;
