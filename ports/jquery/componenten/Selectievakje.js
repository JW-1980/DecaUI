/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/selectievakje.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "selectievakje",
  "naam": "Selectievakje",
  "categorie": "Formulieren en invoer",
  "wat": "Echt <input type=\"checkbox\"> met label als 44px-klikzone, hulptekst, fout en onbepaalde stand; SelectievakjeGroep met Alles selecteren en telling. Variant Tekenend vinkje.",
  "props": "label, beschrijving, fout, onbepaald, labelZichtbaar; groep: legenda, opties, waarden, onWijzig, alles",
  "standaard": "Tekenend vinkje",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div style=\"display:grid;gap:.45rem;width:100%\">\n      <label class=\"selectievakje\"><input type=\"checkbox\" data-alles checked><span class=\"selectievakje__tekst\"><b>Alle mutaties</b><small>3 van 3 geselecteerd</small></span></label>\n      <div style=\"display:grid;gap:.35rem;padding-left:1.6rem\">\n        <label class=\"selectievakje\"><input type=\"checkbox\" data-kind checked>2026-0412 · Bakkerij De Vries</label>\n        <label class=\"selectievakje\"><input type=\"checkbox\" data-kind checked>2026-0413 · Studio Noord</label>\n        <label class=\"selectievakje\"><input type=\"checkbox\" data-kind checked>2026-0414 · Kantoor van Zant</label>\n      </div>\n    </div>";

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
  $.fn["decaSelectievakje"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
