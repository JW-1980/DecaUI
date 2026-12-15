/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/paginakop.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "paginakop",
  "naam": "Paginakop",
  "categorie": "Basisbediening",
  "wat": "Paginakop met één titel, korte intro, acties en optionele hulp.",
  "props": "titel, intro, introMeer (§12e), acties, hulp",
  "standaard": "Kop die bij scrollen loskomt",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"paginakop\" style=\"width:100%\">\n      <a class=\"paginakop__terug\" href=\"#\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M19 12H5M11 18l-6-6 6-6\"/></svg>Bankmutaties</a>\n      <div class=\"paginakop__rij\">\n        <div>\n          <div class=\"paginakop__titel\">Mutatie 2026-0412</div>\n          <div class=\"paginakop__onder\">ING · 14 maart 2026</div>\n        </div>\n        <span class=\"statuslabel statuslabel--aandacht\"><span class=\"statuslabel__stip\"></span>Te beoordelen</span>\n      </div>\n    </div>";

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
  $.fn["decaPaginakop"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
