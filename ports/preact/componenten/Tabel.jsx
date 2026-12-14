/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/tabel.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "tabel",
  "naam": "Tabel / TabelKop / TabelRij / TabelCel / TabelScroller / TabelSkelet",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Standaard voor handgebouwde tabellen: caption, semantische koppen, zebra, scrollgebied en skeletregels.",
  "props": "caption, bedrag, sorteer, gemarkeerd, variant, label, regels, kolommen",
  "standaard": "Rij en kolom lichten op",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Tabel / TabelKop / TabelRij / TabelCel / TabelScroller / TabelSkelet — Lijsten, tabellen en paginering.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Tabel({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("tabel", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="tabel"
      {...rest}
    >
      <div className="tabelscroller" style={{ width: "100%" }}>
      <table className="tabel" data-tabel="">
      <thead><tr>
      <th><button className="tabel__sorteer" data-sorteer="naam">Relatie <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button></th>
      <th><button className="tabel__sorteer" data-sorteer="datum">Datum <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button></th>
      <th className="num"><button className="tabel__sorteer" data-sorteer="bedrag">Bedrag <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button></th>
      </tr></thead>
      <tbody>
      <tr><td>Bakkerij De Vries</td><td>14-03-2026</td><td className="num">€ 84,50</td></tr>
      <tr><td>Studio Noord</td><td>13-03-2026</td><td className="num">€ 1.250,00</td></tr>
      <tr><td>Gemeente Groningen</td><td>12-03-2026</td><td className="num">€ 312,40</td></tr>
      <tr><td>Van Dijk Installaties</td><td>11-03-2026</td><td className="num">€ 2.180,00</td></tr>
      </tbody>
      </table>
      </div>
    </div>
  );
}

Tabel.meta = meta;
