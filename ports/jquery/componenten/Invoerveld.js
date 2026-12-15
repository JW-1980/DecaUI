/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/invoerveld.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "invoerveld",
  "naam": "Invoerveld",
  "categorie": "Formulieren en invoer",
  "wat": "Tekstveld met label, hulptekst, fout en invoergroep voor voor-/achtervoegsel.",
  "props": "label, hulptekst, fout, voorvoegsel, nasuffix",
  "standaard": "Groeiende onderlijn",
  "accent": "Verloopring bij focus",
  "heeftGedrag": false
};
  var HTML = "<div class=\"demo demo--vol\" style=\"max-width:20rem\">\n      <div class=\"veld\">\n        <label class=\"veld__label\" for=\"iv-rel\">Relatienummer</label>\n        <input class=\"invoer\" id=\"iv-rel\" value=\"REL-2026-0184\">\n        <div class=\"veld__hulp\">U vindt dit nummer op de factuur.</div>\n      </div>\n      <div class=\"veld\">\n        <label class=\"veld__label\" for=\"iv-zoek\">Zoeken</label>\n        <div class=\"veld__omhulsel\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-3.5-3.5\"/></svg><input class=\"invoer invoer--met-icoon\" id=\"iv-zoek\" placeholder=\"Naam of nummer\"></div>\n      </div>\n    </div>";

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
  $.fn["decaInvoerveld"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
