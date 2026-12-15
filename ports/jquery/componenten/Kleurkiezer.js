/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/kleurkiezer.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "kleurkiezer",
  "naam": "KleurKiezer",
  "categorie": "Visualisatie en indeling",
  "wat": "Kleur per reeks of segment, met contrastmeting en eerlijke waarschuwing.",
  "props": "items, kleuren, onWijzig",
  "standaard": "Contrast dat meerekent",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"kleurkiezer\" style=\"width:100%\">\n      <div class=\"kleurkiezer__rij\"><input type=\"color\" value=\"#2b3bc4\" data-kleur=\"1\" aria-label=\"Kleur reeks 1\"><span>Reeks 1</span><span class=\"kleurkiezer__contrast\" data-contrast=\"1\"></span></div>\n      <div class=\"kleurkiezer__rij\"><input type=\"color\" value=\"#0f766e\" data-kleur=\"2\" aria-label=\"Kleur reeks 2\"><span>Reeks 2</span><span class=\"kleurkiezer__contrast\" data-contrast=\"2\"></span></div>\n      <div class=\"kleurkiezer__rij\"><input type=\"color\" value=\"#d97706\" data-kleur=\"3\" aria-label=\"Kleur reeks 3\"><span>Reeks 3</span><span class=\"kleurkiezer__contrast\" data-contrast=\"3\"></span></div>\n      <div class=\"grafiek__legenda\" style=\"margin-top:.2rem\"><div><i style=\"background:#2b3bc4\"></i>Omzet</div><div><i style=\"background:#0f766e\"></i>Kosten</div><div><i style=\"background:#d97706\"></i>Marge</div></div>\n    </div>";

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
  $.fn["decaKleurkiezer"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
