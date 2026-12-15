/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/documentviewer.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "documentviewer",
  "naam": "Documentviewer",
  "categorie": "Documenten en rapporten",
  "wat": "Toont een afbeelding of pdf met uitzoomen, percentage, inzoomen en draaien (Knop alleenIcoon; toetsen + - 0 r in het documentvlak), laden en fout, en optioneel markeringen (VERVOLG-30-11-2). Gebruikt voor het scanbeeld in InkoopScanPagina. markeringen: { x, y, breedte, hoogte, soort: 'gevonden' | 'hulp', label }[] in relatieve coördinaten 0–1 van de pagina (oorsprong linksboven), begrensd tot de pagina, schalen mee met zoom en draaien; zonder prop niets. De posities komen van de OCR (woordposities), nooit van een taalmodel; de viewer rekent en leest niets.",
  "props": "bron (soort, url; of soort: \"html\" met srcDoc, sandbox, §12e), titel, status, laadTekst, foutTekst, markeringen, hoogte",
  "standaard": "Herkomst van de velden",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Documentviewer — Documenten en rapporten.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Documentviewer({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("documentviewer", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="documentviewer"
      {...rest}
    >
      <div className="documentviewer" style={{ width: "100%" }}>
      <div className="documentviewer__balk">
      <span>Scan · 1 pagina</span>
      <button data-uit="" aria-label="Verkleinen"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5M8 11h6" /></svg></button>
      <button data-in="" aria-label="Vergroten"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5M11 8v6M8 11h6" /></svg></button>
      <button data-draai="" aria-label="Draaien"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7L21 8" /><path d="M21 3v5h-5" /></svg></button>
      </div>
      <div className="documentviewer__pagina" data-vlak="">
      <div className="documentviewer__vel" data-vel="">
      <i></i><i style={{ width: "80%" }}></i><i style={{ width: "92%" }}></i><i style={{ width: "70%" }}></i>
      <i style={{ marginTop: "6px" }}></i><i style={{ width: "88%" }}></i><i style={{ width: "60%" }}></i>
      <span className="documentviewer__markering" style={{ left: "14%", top: "38%", width: "56%", height: "9%" }}></span>
      </div>
      </div>
      </div>
    </div>
  );
}

Documentviewer.meta = meta;
