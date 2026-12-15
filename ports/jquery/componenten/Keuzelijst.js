/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/keuzelijst.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "keuzelijst",
  "naam": "Keuzelijst",
  "categorie": "Formulieren en invoer",
  "wat": "Native select met label, hulp, fout en optgroups.",
  "props": "opties (waarde, label, uitgeschakeld, groep), native selectattributen",
  "standaard": "Draaiende pijl",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"veld\" style=\"width:100%;max-width:20rem\">\n      <label class=\"veld__label\" for=\"kl-gb\">Grootboekrekening</label>\n      <select class=\"select\" id=\"kl-gb\">\n        <option>4400 · Crediteuren</option>\n        <option>4700 · Inkopen kantoor</option>\n        <option>8100 · Rente en bankkosten</option>\n      </select>\n      <div class=\"veld__hulp\">De laatste keuze staat bovenaan.</div>\n    </div>";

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
  $.fn["decaKeuzelijst"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
