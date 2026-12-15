/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/invoerraster.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "invoerraster",
  "naam": "Invoerraster",
  "categorie": "Formulieren en invoer",
  "wat": "Bewerkbare regels in de bestaande Tabel: kolomdefinities kiezen tekst, aantal, bedrag, keuze of alleen tonen. Met toevoegen, verwijderen, fout per cel, lege toestand, laden, fout, alleen-lezen en de kaartvariant op 320 px. Rekent niets zelf; de totaalregel komt uit de rekenkern.",
  "props": "caption, kolommen, regels, onWijzig, onToevoegen, onVerwijderen, fouten, totaal, alleenLezen, uitgeschakeld, laden, fout",
  "standaard": "Focusrij en kolomlicht",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Invoerraster — Formulieren en invoer.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Invoerraster({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("invoerraster", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="invoerraster"
      {...rest}
    >
      <div className="invoerraster" style={{ width: "100%" }}>
      <div className="veld"><label className="veld__label" htmlFor="ir-1">Ordernummer</label><input className="invoer" id="ir-1" defaultValue="PO-2026-0081" /></div>
      <div className="veld"><label className="veld__label" htmlFor="ir-2">Orderdatum</label><input className="invoer" id="ir-2" defaultValue="14-03-2026" /></div>
      <div className="veld"><label className="veld__label" htmlFor="ir-3">Leverancier</label><input className="invoer" id="ir-3" defaultValue="Studio Noord" /></div>
      <div className="veld"><label className="veld__label" htmlFor="ir-4">Kostenplaats</label><input className="invoer" id="ir-4" defaultValue="Marketing" /></div>
      </div>
    </div>
  );
}

Invoerraster.meta = meta;
