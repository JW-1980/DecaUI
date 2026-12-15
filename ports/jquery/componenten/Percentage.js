/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/percentage.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "percentage",
  "naam": "Percentage",
  "categorie": "Weergave van getallen",
  "wat": "Percentage met komma, duizendtallen en procentteken; verwijdert eindnullen.",
  "props": "waarde, decimalen",
  "standaard": "Met minibalk",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"demo__rij\" style=\"gap:1.4rem\">\n        <span class=\"percentage percentage--op\">+4,2%</span>\n        <span class=\"percentage percentage--neer\">−1,8%</span>\n        <span class=\"percentage\">0,0%</span>\n      </div>\n      <div class=\"veld__hulp\">Kleur volgt de richting, niet de waarde: dalen is niet automatisch fout.</div>\n    </div>";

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
  $.fn["decaPercentage"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
