/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/aantal.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "aantal",
  "naam": "Aantal",
  "categorie": "Weergave van getallen",
  "wat": "Aantal in NL-notatie met duizendtallen; rondt nooit af.",
  "props": "waarde, decimalen",
  "standaard": "Plus één",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"demo__rij\" style=\"gap:1.2rem\">\n        <span class=\"aantal\" style=\"font-size:1.25rem\">12<span class=\"aantal__eenheid\">stuks</span></span>\n        <span class=\"aantal\">1.284<span class=\"aantal__eenheid\">mutaties</span></span>\n      </div>\n      <div class=\"veld__hulp\">Eenheid met vaste spatie, ook voor de schermlezer.</div>\n    </div>";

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
  $.fn["decaAantal"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
