/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/gegevenslijst.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "gegevenslijst",
  "naam": "Gegevenslijst",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Sleutel-waardelijst met echte dl/dt/dd; per regel optioneel een Statuslabel en een actie; lege waarde als streepje met spraaktekst (VERVOLG-30-11-2). Gebruikt in Wat de app las (web en mobiel).",
  "props": "items (sleutel, term, waarde, leeg, bedrag, status, actie als element of { label, onKlik }), variant (standaard/dicht), uitlijning, scheiding, kolommen, totaal, laden, label, legeTekst",
  "standaard": "Meer tonen",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"gegevenslijst\" style=\"width:100%\">\n      <div class=\"gegevenslijst__rij\"><span class=\"gegevenslijst__label\">Factuurnummer</span><span class=\"gegevenslijst__waarde\">2026-0412</span></div>\n      <div class=\"gegevenslijst__rij\"><span class=\"gegevenslijst__label\">Relatie</span><span class=\"gegevenslijst__waarde\">Bakkerij De Vries</span></div>\n      <div class=\"gegevenslijst__rij\"><span class=\"gegevenslijst__label\">Vervaldatum</span><span class=\"gegevenslijst__waarde\">31-03-2026</span></div>\n      <div class=\"gegevenslijst__rij\"><span class=\"gegevenslijst__label\">Openstaand</span><span class=\"gegevenslijst__waarde bedrag\">€ 84,50</span></div>\n    </div>";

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
  $.fn["decaGegevenslijst"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
