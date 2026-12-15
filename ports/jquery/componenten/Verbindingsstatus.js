/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/verbindingsstatus.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "verbindingsstatus",
  "naam": "Verbindingsstatus",
  "categorie": "Statusbalkonderdelen",
  "wat": "Online of offline (netwerkmelding van de browser) en de vier standen van de Hub-verbinding.",
  "props": "stand, tekst, live",
  "standaard": "Toestand vloeit over",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"statusbalk\" style=\"border-radius:8px;width:100%\">\n        <span class=\"statusitem\" data-verbinding><span class=\"statusitem__stip\"></span><span data-tekst>Online</span></span>\n        <button class=\"knop knop--tekst\" style=\"font-size:.68rem;min-height:1.8rem\" data-wissel>Simuleer offline</button>\n      </div>\n      <div class=\"veld__hulp\">Offline verandert de status, niet de inhoud: u kunt blijven werken.</div>\n    </div>";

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
  $.fn["decaVerbindingsstatus"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
