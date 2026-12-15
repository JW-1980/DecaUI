/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/regeltabel.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "regeltabel",
  "naam": "Regeltabel / regelLabel",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Tabel waaraan de gebruiker regels toevoegt: kolomkoppen één keer bovenaan als zichtbaar label, velden zonder zichtbaar label maar met een unieke verborgen naam (Omschrijving, regel 4), regelnummer één keer in een smalle kolom #, verwijderknop met tooltip, gestippelde toevoegregel, optionele totaalregel en op een telefoon kaarten met de kop Regel 4. Een kolom met uitleg (ZES-B10) krijgt één i-icoon bij de kolomkop (op een telefoon bij de kolomnaam van de eerste regel); de naam van de kolomkop blijft de kop zelf.",
  "props": "caption, kolommen, regels, onToevoegen, onVerwijderen, kanVerwijderen, detail, totalen, minBreedte; regelLabel(kolom, n); kolom: uitleg",
  "standaard": "Nieuwe regel schuift in",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Regeltabel / regelLabel — Lijsten, tabellen en paginering.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Regeltabel({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("regeltabel", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="regeltabel"
      {...rest}
    >
      <div className="regeltabel" style={{ width: "100%", maxWidth: "20rem" }}>
      <div className="regeltabel__regel"><span className="regeltabel__label">Netto omzet</span><span className="bedrag">€ 12.480,50</span></div>
      <div className="regeltabel__regel"><span className="regeltabel__label">Btw 21%</span><span className="bedrag">€ 2.620,90</span></div>
      <div className="regeltabel__regel"><span className="regeltabel__label">Korting</span><span className="bedrag bedrag--negatief">− € 150,00</span></div>
      <div className="regeltabel__regel regeltabel__regel--totaal"><span className="regeltabel__label">Te betalen</span><span className="bedrag">€ 14.951,40</span></div>
      </div>
    </div>
  );
}

Regeltabel.meta = meta;
