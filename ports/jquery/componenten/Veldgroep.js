/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/veldgroep.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "veldgroep",
  "naam": "Veldgroep",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "fieldset met legend, hulptekst en groepsfout (VeldFout), beide via aria-describedby; kolommen per containerbreedte.",
  "props": "legenda, verborgenLegenda, beschrijving, fout, kolommen, uitgeschakeld, variant",
  "standaard": "Inklapbare groep",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<fieldset class=\"veldgroep veldgroep--2\" style=\"width:100%;border:0;padding:0;margin:0\">\n      <legend class=\"veld__label\" style=\"margin-bottom:.4rem;font-size:.8125rem;font-weight:600\">Periode</legend>\n      <div class=\"veld\"><label class=\"veld__label\" for=\"vg-1\">Van</label><input class=\"invoer\" id=\"vg-1\" value=\"01-01-2026\"></div>\n      <div class=\"veld\"><label class=\"veld__label\" for=\"vg-2\">Tot en met</label><input class=\"invoer\" id=\"vg-2\" value=\"31-03-2026\"></div>\n    </fieldset>";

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
  $.fn["decaVeldgroep"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
