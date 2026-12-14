/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "codeblok",
  "naam": "Codeblok",
  "categorie": "Meerstapsformulieren",
  "wat": "Één code in vaste-breedteletter met een kopieerknop, voor een waarde die de gebruiker moet bewaren of overtikken (herstelcode). Selecteerbaar met één klik; kopieert altijd de exacte code; meldt eerlijk Gekopieerd of Kopiëren mislukt in de knop en via een statusregio. Toont en kopieert alleen.",
  "props": "code, label, weergave, compact, groot, kopieerTekst, gekopieerdTekst, kopieerFoutTekst",
  "standaard": "Rustig met focusrand",
  "accent": "Groep onder de aanwijzer",
  "heeftGedrag": false
};
  const HTML = "<div class=\"codeblok\">\n      <div class=\"codeblok__kop\"><span>voorbeeld.tsx</span><span>TypeScript</span></div>\n      <pre><span class=\"codeblok__rij\"><span class=\"codeblok__nr\">1</span><span><span class=\"tok-sleutel\">import</span> { Knop, Kaart } <span class=\"tok-sleutel\">from</span> <span class=\"tok-tekenreeks\">\"@deca/ui\"</span>;</span></span>\n<span class=\"codeblok__rij\"><span class=\"codeblok__nr\">2</span><span></span></span>\n<span class=\"codeblok__rij\"><span class=\"codeblok__nr\">3</span><span><span class=\"tok-sleutel\">export function</span> <span class=\"tok-functie\">Boeking</span>() {</span></span>\n<span class=\"codeblok__rij\"><span class=\"codeblok__nr\">4</span><span>  <span class=\"tok-sleutel\">return</span> (</span></span>\n<span class=\"codeblok__rij\"><span class=\"codeblok__nr\">5</span><span>    &lt;<span class=\"tok-functie\">Kaart</span> titel=<span class=\"tok-tekenreeks\">\"Mutatie 2026-0412\"</span>&gt;</span></span>\n<span class=\"codeblok__rij\"><span class=\"codeblok__nr\">6</span><span>      &lt;<span class=\"tok-functie\">Knop</span> variant=<span class=\"tok-tekenreeks\">\"primair\"</span>&gt;Boeken&lt;/<span class=\"tok-functie\">Knop</span>&gt;</span></span>\n<span class=\"codeblok__rij\"><span class=\"codeblok__nr\">7</span><span>    &lt;/<span class=\"tok-functie\">Kaart</span>&gt;</span></span>\n<span class=\"codeblok__rij\"><span class=\"codeblok__nr\">8</span><span>  );</span></span>\n<span class=\"codeblok__rij\"><span class=\"codeblok__nr\">9</span><span>}</span></span></pre>\n    </div>";

  /** Zet de canonieke markup in `root` en start het gedrag. */
  function maak(root) {
    if (!root) return null;
    root.innerHTML = HTML;
    const gedrag = global.DecaGedrag;
    if (gedrag) {
      gedrag.opnieuw(META.id, root);
    }
    return root;
  }

  global.DecaVanille = global.DecaVanille || {};
  global.DecaVanille[META.id] = Object.assign({}, META, { html: HTML, maak });
})(window);
