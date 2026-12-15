/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/vingerafdruk.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "vingerafdruk",
  "naam": "VingerafdrukBlok",
  "categorie": "Meerstapsformulieren",
  "wat": "De vingerafdruk van een publieke sleutel om op twee schermen te vergelijken: 64 hextekens in 16 groepen van vier, breed twee regels van acht en op een smal scherm vier regels van vier (VINGERAFDRUK-1). Toont alleen; met vingerafdrukGroepen, vingerafdrukRegels, vingerafdrukEenRegel en base64urlNaarHex. Gebruikt in het medewerkerportaal en bij Apparaten en versleuteling.",
  "props": "waarde, label, className",
  "standaard": "Rustig met focusrand",
  "accent": "Groep onder de aanwijzer",
  "heeftGedrag": false
};
  var HTML = "<div class=\"vingerafdruk\">\n      <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3a8 8 0 0 0-8 8v3\"/><path d=\"M12 7a4 4 0 0 0-4 4v5\"/><path d=\"M12 11a1 1 0 0 0-1 1v6\"/><path d=\"M16 11v3a9 9 0 0 1-1 4\"/><path d=\"M20 11a8 8 0 0 0-3-6\"/></svg>\n      <div>\n        <div class=\"vingerafdruk__code\">8F2A K7QX</div>\n        <div class=\"vingerafdruk__meta\">Vingerafdruk van deze herstelsleutel</div>\n      </div>\n    </div>";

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
  $.fn["decaVingerafdruk"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
