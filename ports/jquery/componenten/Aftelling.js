/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/aftelling.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "aftelling",
  "naam": "Aftelling",
  "categorie": "Meerstapsformulieren",
  "wat": "Telt zelf af tot een eindtijd: Nog mm:ss geldig met een aflopende balk (Voortgangsbalk). Rekent op de klok, stopt na verlopen en bij verwijderen, roept onVerlopen één keer aan en meldt zich bij een schermlezer alleen bij nog één minuut en bij verlopen (aria-live=\"polite\").",
  "props": "tot (Date), onVerlopen, label, duur, className; hulpfunctie formatAftelling",
  "standaard": "Laatste minuut in aandacht",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"aftelling\" data-aftelling>\n        <span class=\"aftelling__deel\"><span class=\"aftelling__getal\" data-deel=\"u\">00</span><span class=\"aftelling__label\">uur</span></span>\n        <span class=\"aftelling__scheiding\">:</span>\n        <span class=\"aftelling__deel\"><span class=\"aftelling__getal\" data-deel=\"m\">15</span><span class=\"aftelling__label\">min</span></span>\n        <span class=\"aftelling__scheiding\">:</span>\n        <span class=\"aftelling__deel\"><span class=\"aftelling__getal\" data-deel=\"s\">00</span><span class=\"aftelling__label\">sec</span></span>\n      </div>\n      <div class=\"demo__rij\">\n        <button class=\"knop knop--secundair\" style=\"font-size:.72rem;min-height:2.2rem\" data-start><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/></svg>Start 15 seconden</button>\n        <span class=\"veld__hulp\">Daarna stopt de beweging.</span>\n      </div>\n    </div>";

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
  $.fn["decaAftelling"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
