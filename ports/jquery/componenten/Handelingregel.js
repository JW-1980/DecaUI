/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/handelingregel.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "handelingregel",
  "naam": "Handelingregel",
  "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
  "wat": "Eén handeling: bron, wat, wanneer, status, terugdraaiklasse, hangt af van, Ongedaan maken/Compenseren/Opnieuw doen; op een grens geen knop maar de route; revisie-diff via Revisiehistorie (standaard Regel die openklapt, accent Compensatie schuift onder de handeling).",
  "props": "handeling, onOngedaanMaken, onOpnieuwDoen, onRoute, afhankelijkheidNamen, revisies, veldLabels, details, bezig",
  "standaard": "Regel die openklapt",
  "accent": "Compensatie schuift onder de handeling",
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"handelingregel\">\n        <span class=\"handelingregel__tekst\">Mutatie 2026-0412 verwijderd <span>· 30 dagen ongedaan te maken</span></span>\n        <button class=\"knop knop--tekst\" style=\"font-size:.72rem;min-height:2rem\" data-ongedaan><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 12a9 9 0 1 0 9-9 9 9 0 0 0-6.4 2.6L3 8\"/><path d=\"M3 3v5h5\"/></svg>Ongedaan</button>\n      </div>\n      <div class=\"veld__hulp\" data-uit>Ongedaan maken schrijft een nieuwe versie, geen verwijdering.</div>\n    </div>";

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
  $.fn["decaHandelingregel"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
