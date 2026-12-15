/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bedragveld.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "bedragveld",
  "naam": "Bedragveld",
  "categorie": "Formulieren en invoer",
  "wat": "Bedrag in NL-notatie met niet-bewerkbaar €; normaliseert een ondubbelzinnige punt bij blur.",
  "props": "waarde, onWijzig, onGelezen, decimalen, valuta",
  "standaard": "Duizendtallen tijdens typen",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"veld\" style=\"width:100%;max-width:14rem\">\n      <label class=\"veld__label\" for=\"bv-bedrag\">Bedrag</label>\n      <div class=\"veld__omhulsel\">\n        <input class=\"invoer\" id=\"bv-bedrag\" inputmode=\"decimal\" value=\"1.234,56\" style=\"padding-left:1.6rem;text-align:right;padding-right:2.4rem\">\n        <span style=\"position:absolute;left:.65rem;pointer-events:none;color:var(--on-surface-variant);font-size:.85rem\">€</span>\n        <span class=\"veld__eenheid\">EUR</span>\n      </div>\n      <div class=\"veld__hulp\" data-uitleg>Plakken mag: € 1.234,56 of 1,234.56.</div>\n    </div>";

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
  $.fn["decaBedragveld"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
