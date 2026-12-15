/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/tabelhulp.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "tabelhulp",
  "naam": "SorteerKop / TabelWerkbalk / TabelGeenResultaat",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Sorteerbare kop met aria-sort, filterpaneel en afdrukken, lege filtertoestand.",
  "props": "richting, onSorteer, filters, actieveFilters, afdrukken, acties",
  "standaard": "Sorteerkop in drie standen",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"tabelhulp\">\n        <div class=\"tabelhulp__filters\">\n          <button class=\"filterchip\" aria-pressed=\"true\" data-filter>Alles</button>\n          <button class=\"filterchip\" aria-pressed=\"false\" data-filter>Openstaand</button>\n          <button class=\"filterchip\" aria-pressed=\"false\" data-filter>Betaald</button>\n        </div>\n        <span data-telling>24 rijen</span>\n      </div>\n      <div class=\"demo__rij\">\n        <button class=\"knop knop--secundair\" style=\"min-height:2.2rem;font-size:.75rem\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M12 15V3M7 10l5 5 5-5\"/></svg>Exporteren</button>\n        <button class=\"knop knop--tekst\" style=\"font-size:.75rem\">Kolommen</button>\n      </div>\n    </div>";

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
  $.fn["decaTabelhulp"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
