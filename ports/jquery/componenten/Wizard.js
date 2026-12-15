/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/wizard.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "wizard",
  "naam": "Wizard",
  "categorie": "Meerstapsformulieren",
  "wat": "Omhulsel voor een meerstapsformulier: stapper, voortgang, inhoud en voet. Opent standaard als modaal venster (WizardVenster); weergave=\"ingebed\" alleen voor een gedocumenteerde uitzondering.",
  "props": "stappen, huidig, onKies, vrijKiesbaar, afgerond, variatie, voortgang, voet, weergave, titel, ondertitel, icoon, onSluiten, breedte",
  "standaard": "Panelen schuiven met de richting",
  "accent": "Voltooien met bevestiging",
  "heeftGedrag": true
};
  var HTML = "<div class=\"wizard\" style=\"width:100%\" data-wizard>\n      <ol class=\"stapper\" data-stapper>\n        <li class=\"stapper__stap stapper__stap--actief\"><span class=\"stapper__bol\">1</span>Gegevens</li>\n        <li class=\"stapper__lijn\"></li>\n        <li class=\"stapper__stap\"><span class=\"stapper__bol\">2</span>Bedrag</li>\n        <li class=\"stapper__lijn\"></li>\n        <li class=\"stapper__stap\"><span class=\"stapper__bol\">3</span>Klaar</li>\n      </ol>\n      <div class=\"wizard__vlak\" data-vlak>Stap 1 van 3 · Wie ontvangt de factuur?</div>\n      <div class=\"wizard__voet\">\n        <button class=\"knop knop--tekst\" data-terug disabled><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M19 12H5M11 18l-6-6 6-6\"/></svg>Terug</button>\n        <button class=\"knop knop--primair\" data-verder>Volgende<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 12h14M13 6l6 6-6 6\"/></svg></button>\n      </div>\n    </div>";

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
  $.fn["decaWizard"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
