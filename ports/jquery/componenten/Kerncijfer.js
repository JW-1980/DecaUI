/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/kerncijfer.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "kerncijfer",
  "naam": "Kerncijfer / Kerncijfers",
  "categorie": "Meerstapsformulieren",
  "wat": "Eén getal dat telt, met label, verandering en een korte lijn; een rij van vier voor het dashboard en de bovenkant van lijsten. Rekent niets uit: het getal komt van de rekenkern.",
  "props": "label, icoon, waarde, context, trend (tekst, richting, beoordeling), reeks, href, formaat (tegel/hero), onder, niveau",
  "standaard": "Tegels die optillen",
  "accent": "Uitgelichte tegel",
  "heeftGedrag": false
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"kerncijfer\">\n        <span class=\"kerncijfer__label\">Omzet dit kwartaal</span>\n        <span class=\"kerncijfer__waarde\">€ 52.480,50</span>\n        <span class=\"kerncijfer__rij\"><span class=\"percentage percentage--op\">+12,4%</span> t.o.v. vorig kwartaal</span>\n      </div>\n      <div class=\"kerncijfers\" style=\"margin-top:.4rem\">\n        <div class=\"kerncijfer\"><span class=\"kerncijfer__label\">Openstaand</span><span class=\"kerncijfer__waarde\" style=\"font-size:1.2rem\">€ 8.240,00</span></div>\n        <div class=\"kerncijfer\"><span class=\"kerncijfer__label\">Mutaties</span><span class=\"kerncijfer__waarde\" style=\"font-size:1.2rem\">128</span></div>\n      </div>\n    </div>";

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
  $.fn["decaKerncijfer"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
