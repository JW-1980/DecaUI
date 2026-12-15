/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/maskerveld.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "maskerveld",
  "naam": "Maskerveld",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "Nummerveld met vaste notatie voor btw-id (NL), KvK en BSN; regels en bronnen in nummer-notatie.ts (KEUZE-1-C6 in BESLUITEN-FISCAAL.md); VIES alleen via de aanroeper.",
  "props": "soort, waarde, onWaarde, vies, onControleerVies",
  "standaard": "Spookmasker met resterende tekens",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"maskerveld\" data-masker>\n        <input class=\"maskerveld__vak\" maxlength=\"1\" inputmode=\"text\" aria-label=\"Teken 1\"><input class=\"maskerveld__vak\" maxlength=\"1\" inputmode=\"text\" aria-label=\"Teken 2\"><input class=\"maskerveld__vak\" maxlength=\"1\" inputmode=\"text\" aria-label=\"Teken 3\"><input class=\"maskerveld__vak\" maxlength=\"1\" inputmode=\"text\" aria-label=\"Teken 4\">\n      </div>\n      <div class=\"veld__hulp\" data-melding>Vier tekens van de controlecode.</div>\n    </div>";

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
  $.fn["decaMaskerveld"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
