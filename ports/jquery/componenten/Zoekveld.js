/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/zoekveld.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "zoekveld",
  "naam": "Zoekveld",
  "categorie": "Formulieren en invoer",
  "wat": "<input type=\"search\"> in role=\"search\", wisknop, Escape wist, optionele sneltoets, wachttijd voor onZoek, aantal in een statusregel en als pil. Variant Aantal als pil in het veld.",
  "props": "label, waarde, onWijzig, onZoek, vertraging, bezig, aantalResultaten, sneltoets, als",
  "standaard": "Aantal als pil in het veld",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"veld\" style=\"width:100%;max-width:20rem\">\n      <label class=\"veld__label\" for=\"zv-in\">Zoeken in mutaties</label>\n      <div class=\"veld__omhulsel\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-3.5-3.5\"/></svg><input class=\"invoer invoer--met-icoon\" id=\"zv-in\" type=\"search\" placeholder=\"Naam, bedrag of nummer\" style=\"padding-right:2.4rem\"><button class=\"sluitknop\" data-wis aria-label=\"Wissen\" style=\"position:absolute;right:.3rem;width:2rem;height:2rem;display:none\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M18 6 6 18M6 6l12 12\"/></svg></button></div>\n      <div class=\"veld__hulp\" data-telling>24 mutaties</div>\n    </div>";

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
  $.fn["decaZoekveld"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
