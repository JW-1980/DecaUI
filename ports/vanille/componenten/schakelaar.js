/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "schakelaar",
  "naam": "Schakelaar",
  "categorie": "Formulieren en invoer",
  "wat": "<button role=\"switch\"> met aria-checked; de hele rij is de knop (44px), stand ook als tekst Aan/Uit. Variant Standtekst die meeschuift.",
  "props": "label, aan, onWijzig, uitleg, standTekst, disabled, bezig, indeling",
  "standaard": "Standtekst die meeschuift",
  "accent": null,
  "heeftGedrag": true
};
  const HTML = "<div style=\"display:grid;gap:.2rem;width:100%\">\n      <label class=\"schakelaar\">\n        <input type=\"checkbox\" checked>\n        <span class=\"schakelaar__spoor\"><span class=\"schakelaar__knop\"></span></span>\n        <span>Meldingen bij een nieuwe mutatie</span>\n        <span class=\"schakelaar__stand\" data-stand>Aan</span>\n      </label>\n      <label class=\"schakelaar\">\n        <input type=\"checkbox\">\n        <span class=\"schakelaar__spoor\"><span class=\"schakelaar__knop\"></span></span>\n        <span>Automatisch boeken</span>\n        <span class=\"schakelaar__stand\" data-stand>Uit</span>\n      </label>\n    </div>";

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
