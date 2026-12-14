/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/ai-knoppen.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "ai-knoppen",
  "naam": "AiKnop",
  "categorie": "AI en begeleiding",
  "wat": "Algemene AI-knop met popover, reden en lokale terugval.",
  "props": "label, uitleg, beschikbaar, redenUit, instellenHref, bezig, lokaal",
  "standaard": "Glinsterend pictogram",
  "accent": "Voorstel klaar met teller",
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"demo__rij\">\n        <button class=\"ai-knop\" data-ai><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18\"/></svg>Vraag AI</button>\n        <button class=\"ai-knop ai-knop--tover\" data-tover><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m12 3 2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.4l6-.8Z\"/></svg>Tover</button>\n      </div>\n      <div class=\"veld__hulp\" data-uit>De AI stelt voor, u beslist. Nooit andersom.</div>\n    </div>";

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
  $.fn["decaAiKnoppen"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
