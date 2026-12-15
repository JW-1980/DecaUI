/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bewaarstatus.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "bewaarstatus",
  "naam": "Bewaarstatus",
  "categorie": "Statusbalkonderdelen",
  "wat": "Automatisch bewaren met de lade Bewaargeschiedenis; alleen een mislukte opslag is een live-regio.",
  "props": "stand, laatsteBewaard, momenten, opnieuw, onNegeer, teksten",
  "standaard": "Stand vloeit over",
  "accent": "Vinkje na opslaan",
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"statusbalk\" style=\"border-radius:8px;width:100%\">\n        <span class=\"statusitem\"><span class=\"statusitem__stip\"></span><span data-bewaard>Alles bewaard</span></span>\n      </div>\n      <button class=\"knop knop--secundair\" style=\"font-size:.72rem;min-height:2.2rem\" data-bewaar><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M17 18a4 4 0 0 0 .6-8A6 6 0 0 0 6 9a3.5 3.5 0 0 0 .5 9Z\"/></svg>Bewaren</button>\n    </div>";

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
  $.fn["decaBewaarstatus"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
