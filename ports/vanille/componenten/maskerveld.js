/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "maskerveld",
  "naam": "Maskerveld",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "Nummerveld met vaste notatie voor btw-id (NL), KvK en BSN; regels en bronnen in nummer-notatie.ts (KEUZE-1-C6 in BESLUITEN-FISCAAL.md); VIES alleen via de aanroeper.",
  "props": "soort, waarde, onWaarde, vies, onControleerVies",
  "standaard": "Spookmasker met resterende tekens",
  "accent": null,
  "heeftGedrag": true
};
  const HTML = "<div class=\"demo demo--vol\">\n      <div class=\"maskerveld\" data-masker>\n        <input class=\"maskerveld__vak\" maxlength=\"1\" inputmode=\"text\" aria-label=\"Teken 1\"><input class=\"maskerveld__vak\" maxlength=\"1\" inputmode=\"text\" aria-label=\"Teken 2\"><input class=\"maskerveld__vak\" maxlength=\"1\" inputmode=\"text\" aria-label=\"Teken 3\"><input class=\"maskerveld__vak\" maxlength=\"1\" inputmode=\"text\" aria-label=\"Teken 4\">\n      </div>\n      <div class=\"veld__hulp\" data-melding>Vier tekens van de controlecode.</div>\n    </div>";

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
