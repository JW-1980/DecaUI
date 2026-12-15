/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/tipprompt.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "tipprompt",
  "naam": "TipPromptKaart",
  "categorie": "AI en begeleiding",
  "wat": "Onopvallende tip-/partnerkaart met actie en uitklapbare uitleg.",
  "props": "id, label, titel, beschrijving, actie*, uitleg, onDismiss",
  "standaard": "Waarom zie ik dit, vloeiend",
  "accent": null,
  "heeftGedrag": true
};

/**
 * TipPromptKaart — AI en begeleiding.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Tipprompt({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("tipprompt", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="tipprompt"
      {...rest}
    >
      <div className="tipprompt" style={{ width: "100%" }} data-tip="">
      <div className="tipprompt__kop"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.4l6-.8Z" /></svg>Tip · van uw eigen gegevens</div>
      <div className="tipprompt__tekst">Vijf mutaties van deze maand lijken op vorige maand. Wilt u dezelfde regels toepassen?</div>
      <div className="demo__rij">
      <button className="knop knop--primair" style={{ minHeight: "2.2rem", fontSize: ".75rem" }} data-toe="">Toepassen</button>
      <button className="knop knop--tekst" style={{ minHeight: "2.2rem", fontSize: ".75rem" }} data-weg="">Niet meer tonen</button>
      </div>
      </div>
    </div>
  );
}

Tipprompt.meta = meta;
