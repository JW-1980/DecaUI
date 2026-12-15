/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/qr-code.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "qr-code",
  "naam": "QrCode",
  "categorie": "Meerstapsformulieren",
  "wat": "Een echte QR-code als SVG uit een tekst (qrcode-generator, in de browser gemaakt), altijd zwart op wit met een witte stille zone van vier modules, ook in het donkere thema. Beschrijvende naam voor een schermlezer; past de tekst niet (meer dan 2.331 bytes), dan staat er een melding. Gebouwd voor het sleutelscherm (ONTWERP-REGIE-1, 30-11-2026).",
  "props": "waarde, label, grootte, className; hulpfuncties maakQrModules, qrPad",
  "standaard": "Koppelverloop met stappen",
  "accent": null,
  "heeftGedrag": true
};

/**
 * QrCode — Meerstapsformulieren.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function QrCode({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("qr-code", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="qr-code"
      {...rest}
    >
      <div className="demo__rij" style={{ gap: ".75rem" }}>
      <div data-qr=""></div>
      <div style={{ display: "grid", gap: ".15rem" }}>
      <span style={{ fontSize: ".78rem", fontWeight: "600" }}>Scan met de app</span>
      <span className="veld__hulp">De code bevat alleen een sleutel, geen gegevens.</span>
      </div>
      </div>
    </div>
  );
}

QrCode.meta = meta;
