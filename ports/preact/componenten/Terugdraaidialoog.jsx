/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/terugdraaidialoog.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "terugdraaidialoog",
  "naam": "Terugdraaidialoog",
  "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
  "wat": "Terugdraaien per handeling, sessie, bron of alles sinds datum, alles of niets: toont vooraf wat teruggaat en wat een grens raakt, met route; afhankelijke handelingen van anderen alleen na aanvinken en een verplichte reden (1–500 tekens), onBevestig(ids, { reden, afhankelijk }); ids in uitvoervolgorde (afhankelijke handeling vóór haar basis, verder nieuwste eerst); alleHandelingen verplicht. Termen: Terugdraaien op een handeling, Ongedaan maken alleen in de toast direct na een handeling (minstens 10 s, F6 naar de melding) (standaard Bevestiging noemt elke handeling). terugdraaiPlan rekent de blokkades (grens, onomkeerbaar, afhankelijke handeling buiten het bereik).",
  "props": "bereik, handelingen, alleHandelingen, onBevestig(ids), onRoute, onSluit",
  "standaard": "Bevestiging noemt elke handeling",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Terugdraaidialoog — Register van handelingen: revisie, ongedaan maken en terugdraaien.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Terugdraaidialoog({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("terugdraaidialoog", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="terugdraaidialoog"
      {...rest}
    >
      <div className="demo demo--vol">
      <button className="knop knop--secundair" data-open=""><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9 9 0 0 0-6.4 2.6L3 8" /><path d="M3 3v5h5" /></svg>Terugdraaien…</button>
      <dialog className="dialoog" data-dlg="" aria-labelledby="td-titel">
      <div className="dialoog__vlak">
      <div className="dialoog__kop">
      <div className="dialoog__titel" id="td-titel">Wijziging terugdraaien?</div>
      <button className="sluitknop" data-sluit="" aria-label="Sluiten"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg></button>
      </div>
      <p className="veld__hulp">U zet de kostenplaats terug van <b>Marketing</b> naar <b>4700</b>. Er blijft een nieuwe versie in de historie staan.</p>
      <div className="dialoog__voet">
      <button className="knop knop--tekst" data-sluit="">Annuleren</button>
      <button className="knop knop--primair" data-sluit="">Terugdraaien</button>
      </div>
      </div>
      </dialog>
      </div>
    </div>
  );
}

Terugdraaidialoog.meta = meta;
