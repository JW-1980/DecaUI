/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bedrag.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "bedrag",
  "naam": "Bedrag",
  "categorie": "Weergave van getallen",
  "wat": "Exacte bedragweergave die nooit afbreekt; EUR of vreemde valuta, drie typografieën.",
  "props": "waarde, teken, variant, valuta",
  "standaard": "Oplichten bij wijziging",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Bedrag — Weergave van getallen.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Bedrag({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("bedrag", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="bedrag"
      {...rest}
    >
      <div className="demo demo--vol">
      <div className="bedrag bedrag--groot">€ 12.480,50</div>
      <div className="demo__rij">
      <span className="bedrag">€ 84,50</span>
      <span className="bedrag bedrag--negatief">− € 1.250,00</span>
      <span className="bedrag"><span className="bedrag__valuta">EUR</span>312,40</span>
      </div>
      <div className="veld__hulp">Bedragen staan met tabelcijfers, nooit in monospace.</div>
      </div>
    </div>
  );
}

Bedrag.meta = meta;
