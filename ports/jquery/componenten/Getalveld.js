/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/getalveld.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "getalveld",
  "naam": "Getalveld",
  "categorie": "Formulieren en invoer",
  "wat": "Getal zonder valuta, met dezelfde normalisatie; voor percentages, aantallen, uren en koersen.",
  "props": "waarde, onWijzig, decimalen, voorvoegsel, nasuffix",
  "standaard": "Pijltoetsen met tik",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"veld\" style=\"width:100%;max-width:13rem\">\n      <label class=\"veld__label\" for=\"gv-aantal\">Aantal</label>\n      <div style=\"display:flex;gap:.3rem\">\n        <button class=\"knop knop--secundair\" data-min aria-label=\"Eén minder\" style=\"width:2.75rem;padding:0\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 12h14\"/></svg></button>\n        <input class=\"invoer\" id=\"gv-aantal\" type=\"text\" inputmode=\"numeric\" value=\"12\" style=\"text-align:center;flex:1\">\n        <button class=\"knop knop--secundair\" data-plus aria-label=\"Eén meer\" style=\"width:2.75rem;padding:0\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 5v14M5 12h14\"/></svg></button>\n      </div>\n      <div class=\"veld__hulp\">Stap 1, minstens 1.</div>\n    </div>";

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
  $.fn["decaGetalveld"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
