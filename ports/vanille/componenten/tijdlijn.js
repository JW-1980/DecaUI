/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "tijdlijn",
  "naam": "Tijdlijn",
  "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
  "wat": "Gebeurtenissen in tijdsvolgorde met uitklapbare details (standaard Uitklapbare details).",
  "props": "gebeurtenissen, label, volgorde",
  "standaard": "Uitklapbare details",
  "accent": null,
  "heeftGedrag": false
};
  const HTML = "<ul class=\"tijdlijn\" style=\"width:100%\">\n      <li><span class=\"tijdlijn__tijd\">14:05</span><span>Kostenplaats gewijzigd</span><span class=\"tijdlijn__dot tijdlijn__dot--nu\"></span></li>\n      <li><span class=\"tijdlijn__tijd\">09:12</span><span>Factuur gekoppeld</span><span class=\"tijdlijn__dot\"></span></li>\n      <li><span class=\"tijdlijn__tijd\">12 mrt</span><span>Bedrag gecorrigeerd</span><span class=\"tijdlijn__dot\"></span></li>\n      <li><span class=\"tijdlijn__tijd\">08 mrt</span><span>Mutatie geïmporteerd</span><span class=\"tijdlijn__dot\"></span></li>\n    </ul>";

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
