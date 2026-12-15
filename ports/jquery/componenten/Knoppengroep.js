/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/knoppengroep.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "knoppengroep",
  "naam": "Knoppengroep / Knoppenrij",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "Segmentknop: één keuze (role=\"radiogroup\", één tabstop, pijltoetsen, Home/End) of meerdere (aria-pressed); Knoppenrij is een benoemde groep losse knoppen.",
  "props": "label, opties, waarde, onWijzig, meervoudig, grootte, volleBreedte; uitlijning",
  "standaard": "Glijdende pil",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"knoppengroep\" role=\"group\" aria-label=\"Weergave\">\n        <button aria-pressed=\"true\">Lijst</button>\n        <button aria-pressed=\"false\">Kaarten</button>\n        <button aria-pressed=\"false\">Raster</button>\n      </div>\n      <div class=\"veld__hulp\" data-uit>Weergave: lijst</div>\n    </div>";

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
  $.fn["decaKnoppengroep"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
