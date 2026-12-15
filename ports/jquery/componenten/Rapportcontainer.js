/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/rapportcontainer.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "rapportcontainer",
  "naam": "RapportContainer",
  "categorie": "Documenten en rapporten",
  "wat": "A4-achtige container voor rapporten en afdrukbare overzichten.",
  "props": "titel, ondertitel, voet, breed",
  "standaard": "Leesliniaal",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"rapport\" style=\"width:100%\">\n      <div class=\"rapport__kop\"><span>Resultatenrekening</span><span>Q1 2026</span></div>\n      <div class=\"rapport__vlak\">\n        <div class=\"regeltabel\">\n          <div class=\"regeltabel__regel\"><span class=\"regeltabel__label\">Omzet</span><span class=\"bedrag\">€ 52.480,50</span></div>\n          <div class=\"regeltabel__regel\"><span class=\"regeltabel__label\">Inkoop</span><span class=\"bedrag bedrag--negatief\">− € 18.420,00</span></div>\n          <div class=\"regeltabel__regel regeltabel__regel--totaal\"><span class=\"regeltabel__label\">Brutomarge</span><span class=\"bedrag\">€ 34.060,50</span></div>\n        </div>\n        <div class=\"veld__hulp\">Gegenereerd uit 128 boekingen · geen handmatige aanpassing.</div>\n      </div>\n    </div>";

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
  $.fn["decaRapportcontainer"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
