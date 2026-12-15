/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/herkomstlabel.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "herkomstlabel",
  "naam": "Herkomstlabel",
  "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
  "wat": "De bron van een handeling met vast pictogram; AI, MCP-server en MCP-client met gestippelde paarse rand; klapt de herkomst uit (standaard Herkomst die uitklapt).",
  "props": "bron, details, uitklapbaar, kort",
  "standaard": "Herkomst die uitklapt",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"demo__rij\">\n        <span class=\"herkomstlabel\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21a8 8 0 0 1 16 0\"/></svg>handmatig</span>\n        <span class=\"herkomstlabel\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M17 18a4 4 0 0 0 .6-8A6 6 0 0 0 6 9a3.5 3.5 0 0 0 .5 9Z\"/></svg>bankimport</span>\n        <span class=\"herkomstlabel\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18\"/></svg>AI-voorstel</span>\n      </div>\n      <div class=\"veld__hulp\">Herkomst staat bij de waarde, niet in een legenda.</div>\n    </div>";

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
  $.fn["decaHerkomstlabel"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
