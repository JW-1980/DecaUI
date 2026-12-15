/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/codeblok.json. */
import { onMount, splitProps } from "solid-js";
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

/** Codeblok — Meerstapsformulieren. */
export default function Codeblok(props) {
  const [lokaal, rest] = splitProps(props, ["className", "class"]);
  let root;

  onMount(() => initialiseer("codeblok", root));

  return (
    <div
      ref={root}
      class={
        "port-component" +
        (lokaal.className ? " " + lokaal.className : "") +
        (lokaal.class ? " " + lokaal.class : "")
      }
      data-deca="codeblok"
      {...rest}
    >
      <div class="codeblok">
      <div class="codeblok__kop"><span>voorbeeld.tsx</span><span>TypeScript</span></div>
      <pre><span class="codeblok__rij"><span class="codeblok__nr">1</span><span><span class="tok-sleutel">import</span> {'{'} Knop, Kaart {'}'} <span class="tok-sleutel">from</span> <span class="tok-tekenreeks">"@deca/ui"</span>;</span></span>
<span class="codeblok__rij"><span class="codeblok__nr">2</span><span></span></span>
<span class="codeblok__rij"><span class="codeblok__nr">3</span><span><span class="tok-sleutel">export function</span> <span class="tok-functie">Boeking</span>() {'{'}</span></span>
<span class="codeblok__rij"><span class="codeblok__nr">4</span><span>  <span class="tok-sleutel">return</span> (</span></span>
<span class="codeblok__rij"><span class="codeblok__nr">5</span><span>    &lt;<span class="tok-functie">Kaart</span> titel=<span class="tok-tekenreeks">"Mutatie 2026-0412"</span>&gt;</span></span>
<span class="codeblok__rij"><span class="codeblok__nr">6</span><span>      &lt;<span class="tok-functie">Knop</span> variant=<span class="tok-tekenreeks">"primair"</span>&gt;Boeken&lt;/<span class="tok-functie">Knop</span>&gt;</span></span>
<span class="codeblok__rij"><span class="codeblok__nr">7</span><span>    &lt;/<span class="tok-functie">Kaart</span>&gt;</span></span>
<span class="codeblok__rij"><span class="codeblok__nr">8</span><span>  );</span></span>
<span class="codeblok__rij"><span class="codeblok__nr">9</span><span>{'}'}</span></span></pre>
      </div>
    </div>
  );
}

Codeblok.meta = meta;
