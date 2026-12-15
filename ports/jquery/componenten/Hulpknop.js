/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/hulpknop.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "hulpknop",
  "naam": "HulpKnop",
  "categorie": "Vensters en context",
  "wat": "Het standaard help-icoon met label; opent het hulppaneel en geeft de focus terug. Zonder hulpId kiest de app de uitleg van de huidige route uit de gebruikershandleiding.",
  "props": "titel, kort, uitgebreid, label, ariaLabel, compact, icoon",
  "standaard": "Vraagteken wordt sluitkruis",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo\">\n      <div class=\"demo__rij\">\n        <span style=\"font-size:.8125rem\">Periode vergrendelen</span>\n        <button class=\"hulpknop\" data-hulp aria-expanded=\"false\" aria-label=\"Uitleg over vergrendelen\">?</button>\n      </div>\n      <div class=\"hulp\" data-paneel hidden>\n        <span>Een vergrendelde periode kan alleen door een beheerder worden heropend. Boek eerst alle openstaande posten.</span>\n      </div>\n    </div>";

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
  $.fn["decaHulpknop"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
