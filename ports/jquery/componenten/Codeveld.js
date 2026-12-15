/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/codeveld.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "codeveld",
  "naam": "Codeveld",
  "categorie": "Formulieren en invoer",
  "wat": "Invoer voor een code (tweede factor, verse code, herstelsleutel). Standaard één cijferveld met cijfertoetsenbord en one-time-code; met tekenset=\"crockford\" cijfers en letters (hoofdletterongevoelig; O telt als 0 en I en L als 1 zoals Crockford-base32 en de lezer van de herstelsleutel, U valt weg, 01-12-2026); met tekenset=\"koppelcode\" de uitnodigingscode: A–Z zonder I en O en 2–9, in groepen={{ aantal: 3, grootte: 4 }} (ONTWERP-CIJFERVELD-B); met tekenset=\"hex\" cijfers en A–F (hoofdletterongevoelig, 02-12-2026, voor de werkomgevingscode in 16 groepen van 4, vier per regel); met groepen een rooster van vakjes per groep met een controlegroep (hele code plakken verdeelt hem, een vol vakje geeft de focus door, Backspace gaat terug). De foutstand van de groepen is alleen rode rand en aria-invalid, zonder eigen tekst.",
  "props": "label, labelMeta, value, onWaarde, lengte, tekenset, groepen (aantal, grootte, controle), groepLabel, controleLabel, ongeldig, onVolledig, hulptekst, fout, ref",
  "standaard": "Controle met status",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"veld\" style=\"width:100%;max-width:16rem\">\n      <label class=\"veld__label\" for=\"cv-code\">Boekingscode</label>\n      <input class=\"invoer codeveld\" id=\"cv-code\" maxlength=\"8\" placeholder=\"AB12CD34\" autocomplete=\"off\">\n      <div class=\"veld__hulp\">Acht tekens, hoofdletters en cijfers.</div>\n    </div>";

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
  $.fn["decaCodeveld"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
