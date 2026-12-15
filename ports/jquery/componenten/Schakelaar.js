/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/schakelaar.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "schakelaar",
  "naam": "Schakelaar",
  "categorie": "Formulieren en invoer",
  "wat": "<button role=\"switch\"> met aria-checked; de hele rij is de knop (44px), stand ook als tekst Aan/Uit. Variant Standtekst die meeschuift.",
  "props": "label, aan, onWijzig, uitleg, standTekst, disabled, bezig, indeling",
  "standaard": "Standtekst die meeschuift",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div style=\"display:grid;gap:.2rem;width:100%\">\n      <label class=\"schakelaar\">\n        <input type=\"checkbox\" checked>\n        <span class=\"schakelaar__spoor\"><span class=\"schakelaar__knop\"></span></span>\n        <span>Meldingen bij een nieuwe mutatie</span>\n        <span class=\"schakelaar__stand\" data-stand>Aan</span>\n      </label>\n      <label class=\"schakelaar\">\n        <input type=\"checkbox\">\n        <span class=\"schakelaar__spoor\"><span class=\"schakelaar__knop\"></span></span>\n        <span>Automatisch boeken</span>\n        <span class=\"schakelaar__stand\" data-stand>Uit</span>\n      </label>\n    </div>";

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
  $.fn["decaSchakelaar"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
