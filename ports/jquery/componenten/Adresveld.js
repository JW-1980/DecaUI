/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/adresveld.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "adresveld",
  "naam": "Adresveld",
  "categorie": "Formulieren en invoer",
  "wat": "Samengestelde invoer voor een Nederlands adres: postcode, huisnummer, toevoeging, straat en plaats. Geen eigen postcodevalidatie en geen buitenlandse adreslogica; fouten per deel of voor de groep.",
  "props": "waarde, onWijzig, label, hulptekst, fout, fouten, alleenLezen, uitgeschakeld",
  "standaard": "Live envelopvoorbeeld",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"adresveld\" style=\"width:100%\">\n      <div class=\"veld adresveld__straat\">\n        <label class=\"veld__label\" for=\"av-straat\">Straat en huisnummer</label>\n        <input class=\"invoer\" id=\"av-straat\" value=\"Oude Boteringestraat 42\">\n      </div>\n      <div class=\"veld\">\n        <label class=\"veld__label\" for=\"av-postcode\">Postcode</label>\n        <input class=\"invoer\" id=\"av-postcode\" value=\"9712 GL\">\n      </div>\n      <div class=\"veld\">\n        <label class=\"veld__label\" for=\"av-plaats\">Plaats</label>\n        <input class=\"invoer\" id=\"av-plaats\" value=\"Groningen\">\n      </div>\n    </div>";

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
  $.fn["decaAdresveld"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
