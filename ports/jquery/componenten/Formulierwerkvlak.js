/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/formulierwerkvlak.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "formulierwerkvlak",
  "naam": "Formulierwerkvlak / FormulierSectie",
  "categorie": "Basisbediening",
  "wat": "Werkvlak van een gewoon invoerformulier (geen wizard, geen venster): wit vlak met rand, accentbalk links, getinte kopband met icoontegel, secties in twee kolommen en een vaste actiebalk. De sectie met focus krijgt een lichte tint.",
  "props": "titel, omschrijving, icoon, kopActies, onSubmit, noValidate, links, rechts, uitleg, bezig; sectie: titel, uitleg, kolommen",
  "standaard": "Sectie met focus tint zacht",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"werkvlak\" style=\"width:100%\">\n      <div class=\"werkvlak__kop\"><div class=\"werkvlak__titel\">Nieuwe relatie</div><div class=\"veld__hulp\">Twee velden zijn verplicht.</div></div>\n      <div class=\"veld\">\n        <label class=\"veld__label veld__label--verplicht\" for=\"fw-naam\">Naam</label>\n        <input class=\"invoer\" id=\"fw-naam\" placeholder=\"Bijv. Studio Noord\">\n      </div>\n      <div class=\"veld\">\n        <label class=\"veld__label\" for=\"fw-mail\">E-mail</label>\n        <input class=\"invoer\" id=\"fw-mail\" type=\"email\" placeholder=\"naam@voorbeeld.nl\">\n      </div>\n    </div>";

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
  $.fn["decaFormulierwerkvlak"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
