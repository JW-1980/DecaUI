/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/sorteerbaar.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "sorteerbaar",
  "naam": "Sorteerbaar",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Hangt sortering en een optioneel zoekfilter aan één tabel; zonder zoek geen werkbalk.",
  "props": "rijen, kolommen, begin, zoek, zoekLabel, filters, actieveFilters, afdrukken",
  "standaard": "FLIP-sortering",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo demo--vol\" style=\"max-width:16rem\">\n      <div class=\"veld\">\n        <label class=\"veld__label\" for=\"sr-op\">Sorteren op</label>\n        <select class=\"select\" id=\"sr-op\">\n          <option value=\"datum\">Datum, nieuwste eerst</option>\n          <option value=\"bedrag\">Bedrag, hoogste eerst</option>\n          <option value=\"naam\">Naam, A–Z</option>\n        </select>\n      </div>\n      <ol data-lijst style=\"display:grid;gap:.25rem;font-size:.78rem;list-style:none\"></ol>\n    </div>";

  function maak(root, opties) {
    var $root = root && root.jquery ? root : $(root);
    var instellingen = opties || {};
    $root.each(function () {
      var $dit = $(this);
      $dit.addClass("port-component").attr("data-deca", META.id).html(HTML);
      if (instellingen.className) $dit.addClass(instellingen.className);
      if (window.DecaGedrag) {
        window.DecaGedrag.opnieuw(META.id, this);
      }
    });
    return $root;
  }

  window.DecaJQuery = window.DecaJQuery || {};
  window.DecaJQuery[META.id] = { meta: META, html: HTML, maak: maak };
  $.fn["decaSorteerbaar"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
