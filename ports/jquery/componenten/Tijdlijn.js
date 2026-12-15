/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/tijdlijn.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "tijdlijn",
  "naam": "Tijdlijn",
  "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
  "wat": "Gebeurtenissen in tijdsvolgorde met uitklapbare details (standaard Uitklapbare details).",
  "props": "gebeurtenissen, label, volgorde",
  "standaard": "Uitklapbare details",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<ul class=\"tijdlijn\" style=\"width:100%\">\n      <li><span class=\"tijdlijn__tijd\">14:05</span><span>Kostenplaats gewijzigd</span><span class=\"tijdlijn__dot tijdlijn__dot--nu\"></span></li>\n      <li><span class=\"tijdlijn__tijd\">09:12</span><span>Factuur gekoppeld</span><span class=\"tijdlijn__dot\"></span></li>\n      <li><span class=\"tijdlijn__tijd\">12 mrt</span><span>Bedrag gecorrigeerd</span><span class=\"tijdlijn__dot\"></span></li>\n      <li><span class=\"tijdlijn__tijd\">08 mrt</span><span>Mutatie geïmporteerd</span><span class=\"tijdlijn__dot\"></span></li>\n    </ul>";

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
  $.fn["decaTijdlijn"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
