/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/codeblok.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "codeblok",
  "naam": "Codeblok",
  "categorie": "Meerstapsformulieren",
  "wat": "Één code in vaste-breedteletter met een kopieerknop, voor een waarde die de gebruiker moet bewaren of overtikken (herstelcode). Selecteerbaar met één klik; kopieert altijd de exacte code; meldt eerlijk Gekopieerd of Kopiëren mislukt in de knop en via een statusregio. Toont en kopieert alleen.",
  "props": "code, label, weergave, compact, groot, kopieerTekst, gekopieerdTekst, kopieerFoutTekst",
  "standaard": "Rustig met focusrand",
  "accent": "Groep onder de aanwijzer",
  "heeftGedrag": false
};

/**
 * Codeblok — Meerstapsformulieren.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Codeblok({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("codeblok", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="codeblok"
      {...rest}
    >
      <div className="codeblok">
      <div className="codeblok__kop"><span>voorbeeld.tsx</span><span>TypeScript</span></div>
      <pre><span className="codeblok__rij"><span className="codeblok__nr">1</span><span><span className="tok-sleutel">import</span> {'{'} Knop, Kaart {'}'} <span className="tok-sleutel">from</span> <span className="tok-tekenreeks">"@deca/ui"</span>;</span></span>
      <span className="codeblok__rij"><span className="codeblok__nr">2</span><span></span></span>
      <span className="codeblok__rij"><span className="codeblok__nr">3</span><span><span className="tok-sleutel">export function</span> <span className="tok-functie">Boeking</span>() {'{'}</span></span>
      <span className="codeblok__rij"><span className="codeblok__nr">4</span><span>  <span className="tok-sleutel">return</span> (</span></span>
      <span className="codeblok__rij"><span className="codeblok__nr">5</span><span>    &lt;<span className="tok-functie">Kaart</span> titel=<span className="tok-tekenreeks">"Mutatie 2026-0412"</span>&gt;</span></span>
      <span className="codeblok__rij"><span className="codeblok__nr">6</span><span>      &lt;<span className="tok-functie">Knop</span> variant=<span className="tok-tekenreeks">"primair"</span>&gt;Boeken&lt;/<span className="tok-functie">Knop</span>&gt;</span></span>
      <span className="codeblok__rij"><span className="codeblok__nr">7</span><span>    &lt;/<span className="tok-functie">Kaart</span>&gt;</span></span>
      <span className="codeblok__rij"><span className="codeblok__nr">8</span><span>  );</span></span>
      <span className="codeblok__rij"><span className="codeblok__nr">9</span><span>{'}'}</span></span></pre>
      </div>
    </div>
  );
}

Codeblok.meta = meta;
