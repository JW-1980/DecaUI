/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/periodekiezer.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "periodekiezer",
  "naam": "Periodekiezer",
  "categorie": "Formulieren en invoer",
  "wat": "Kiest een boekjaar, maand of btw-tijdvak uit de jaren die de aanroeper aanlevert; toont de stand van het jaar (lopend, open, afgesloten) als tekst en pictogram. Rekent geen boekjaren of tijdvakken uit.",
  "props": "soort, waarde, onWijzig, jaren, label, hulptekst, fout, uitgeschakeld, toonStatus, tijdvakSoorten",
  "standaard": "Stapper met glijdend jaartal",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Periodekiezer — Formulieren en invoer.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Periodekiezer({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("periodekiezer", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="periodekiezer"
      {...rest}
    >
      <div style={{ display: "grid", gap: ".5rem", width: "100%" }}>
      <div className="periodekiezer" role="group" aria-label="Periode">
      <button type="button" aria-pressed="false">Q1</button>
      <button type="button" aria-pressed="true">Q2</button>
      <button type="button" aria-pressed="false">Q3</button>
      <button type="button" aria-pressed="false">Q4</button>
      </div>
      <div className="veld__hulp">1 april – 30 juni 2026 · 128 mutaties</div>
      </div>
    </div>
  );
}

Periodekiezer.meta = meta;
