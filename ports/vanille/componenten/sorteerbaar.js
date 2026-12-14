/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "sorteerbaar",
  "naam": "Sorteerbaar",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Hangt sortering en een optioneel zoekfilter aan één tabel; zonder zoek geen werkbalk.",
  "props": "rijen, kolommen, begin, zoek, zoekLabel, filters, actieveFilters, afdrukken",
  "standaard": "FLIP-sortering",
  "accent": null,
  "heeftGedrag": true
};
  const HTML = "<div class=\"demo demo--vol\" style=\"max-width:16rem\">\n      <div class=\"veld\">\n        <label class=\"veld__label\" for=\"sr-op\">Sorteren op</label>\n        <select class=\"select\" id=\"sr-op\">\n          <option value=\"datum\">Datum, nieuwste eerst</option>\n          <option value=\"bedrag\">Bedrag, hoogste eerst</option>\n          <option value=\"naam\">Naam, A–Z</option>\n        </select>\n      </div>\n      <ol data-lijst style=\"display:grid;gap:.25rem;font-size:.78rem;list-style:none\"></ol>\n    </div>";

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
