/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/voortgangsbalk.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "voortgangsbalk",
  "naam": "Voortgangsbalk",
  "categorie": "Meerstapsformulieren",
  "wat": "Voortgang met role=progressbar; onbepaald zonder totaal.",
  "props": "label, percentage, waardetekst, grootte, streepjes, toon",
  "standaard": "Aandacht bij bijna vol",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo demo--vol\" style=\"max-width:20rem\">\n      <div class=\"voortgang\">\n        <div class=\"voortgang__kop\"><span>Bestand verwerken</span><span data-pct>40%</span></div>\n        <div class=\"voortgang__spoor\"><div class=\"voortgang__vulling\" data-vulling style=\"width:40%\"></div></div>\n      </div>\n      <div class=\"voortgang\">\n        <div class=\"voortgang__kop\"><span>Controle</span><span>Klaar</span></div>\n        <div class=\"voortgang__spoor\"><div class=\"voortgang__vulling voortgang__vulling--succes\" style=\"width:100%\"></div></div>\n      </div>\n      <button class=\"knop knop--secundair\" style=\"font-size:.72rem;min-height:2.2rem\" data-verder><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 5v14M5 12h14\"/></svg>10% erbij</button>\n    </div>";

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
  $.fn["decaVoortgangsbalk"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
