/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/reactiedraad.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "reactiedraad",
  "naam": "Reactiedraad",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Gesprek als boom van reacties (feature REACTIEDRAAD-1, docs/BRONNENFORUM-FO.md §5): type en status als pil met pictogram en woord, herkomstlabel, hoogstens drie niveaus inspringing en daarna plat met Antwoord op …, verwijderd door de schrijver, schrijfveld met soort bijdrage. Toestanden leeg (met Nieuw gesprek), laden, fout (Opnieuw proberen), alleen-lezen (slot met Inloggen en Account maken) en schrijven (tekst blijft staan bij een fout, alles uit tijdens het plaatsen). Haalt niets op. Varianten Antwoordveld klapt uit (standaard) en Telefoon: draad als volgend scherm (volgendScherm).",
  "props": "reacties (id, ouderId, auteur, op, tekst, type, status, label, verwijderd), laden, fout, onOpnieuw, alleenLezen, alleenLezenSlot, onPlaatsen, onBeantwoorden, onOplossen, onMelden, onMarkeerAlsAntwoord, onNieuwGesprek, volgendScherm",
  "standaard": "Antwoordveld klapt uit",
  "accent": "Telefoon: draad als volgend scherm",
  "heeftGedrag": true
};

/**
 * Reactiedraad — Lijsten, tabellen en paginering.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Reactiedraad({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("reactiedraad", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="reactiedraad"
      {...rest}
    >
      <div className="reactiedraad" style={{ width: "100%" }}>
      <div className="reactie">
      <span className="reactie__bol">AH</span>
      <div className="reactie__vlak">
      <div className="reactie__kop"><b>Anna</b><span>14:02</span></div>
      <span>De factuur van Studio Noord hoort bij project Mercurius.</span>
      </div>
      </div>
      <div className="reactie reactie--eigen">
      <span className="reactie__bol">JW</span>
      <div className="reactie__vlak">
      <div className="reactie__kop"><b>Jan Willem</b><span>14:05</span></div>
      <span>Aangepast. De kostenplaats staat nu goed.</span>
      </div>
      </div>
      <div className="reactie__invoer">
      <input className="invoer" data-invoer="" placeholder="Schrijf een reactie…" aria-label="Reactie" />
      <button className="knop knop--primair" data-stuur="" aria-label="Verstuur"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
      </div>
      <div className="veld__hulp">Enter verstuurt; de tekst blijft in de thread.</div>
      </div>
    </div>
  );
}

Reactiedraad.meta = meta;
