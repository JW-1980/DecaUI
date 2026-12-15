/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/datatabel.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "datatabel",
  "naam": "DataTabel",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Volledig geconfigureerde rapporttabel: kolomkeuze, sorteren, filters, paginering, zebra.",
  "props": "titel, kolommen, rijen, instellingen, onWijzig",
  "standaard": "Selectie met lopende som",
  "accent": null,
  "heeftGedrag": false
};

/**
 * DataTabel — Lijsten, tabellen en paginering.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Datatabel({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("datatabel", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="datatabel"
      {...rest}
    >
      <div className="tabelscroller" style={{ width: "100%" }}>
      <table className="tabel tabel--zebra">
      <thead><tr><th>Mutatie</th><th>Status</th><th className="num">Bedrag</th><th></th></tr></thead>
      <tbody>
      <tr><td>2026-0412 · Bakkerij</td><td><span className="statuslabel statuslabel--succes"><span className="statuslabel__stip"></span>Betaald</span></td><td className="num">€ 84,50</td><td><button className="knop knop--tekst" style={{ fontSize: ".72rem", minHeight: "1.8rem" }}>Open</button></td></tr>
      <tr><td>2026-0413 · Studio Noord</td><td><span className="statuslabel statuslabel--aandacht"><span className="statuslabel__stip"></span>Open</span></td><td className="num">€ 1.250,00</td><td><button className="knop knop--tekst" style={{ fontSize: ".72rem", minHeight: "1.8rem" }}>Open</button></td></tr>
      <tr><td>2026-0414 · Van Zant</td><td><span className="statuslabel statuslabel--kritiek"><span className="statuslabel__stip"></span>Achterstallig</span></td><td className="num">€ 2.180,00</td><td><button className="knop knop--tekst" style={{ fontSize: ".72rem", minHeight: "1.8rem" }}>Open</button></td></tr>
      </tbody>
      </table>
      </div>
    </div>
  );
}

Datatabel.meta = meta;
