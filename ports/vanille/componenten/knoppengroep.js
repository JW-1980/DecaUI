/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "knoppengroep",
  "naam": "Knoppengroep / Knoppenrij",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "Segmentknop: één keuze (role=\"radiogroup\", één tabstop, pijltoetsen, Home/End) of meerdere (aria-pressed); Knoppenrij is een benoemde groep losse knoppen.",
  "props": "label, opties, waarde, onWijzig, meervoudig, grootte, volleBreedte; uitlijning",
  "standaard": "Glijdende pil",
  "accent": null,
  "heeftGedrag": true
};
  const HTML = "<div class=\"demo demo--vol\">\n      <div class=\"knoppengroep\" role=\"group\" aria-label=\"Weergave\">\n        <button aria-pressed=\"true\">Lijst</button>\n        <button aria-pressed=\"false\">Kaarten</button>\n        <button aria-pressed=\"false\">Raster</button>\n      </div>\n      <div class=\"veld__hulp\" data-uit>Weergave: lijst</div>\n    </div>";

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
