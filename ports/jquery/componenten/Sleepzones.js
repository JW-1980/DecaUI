/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/sleepzones.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "sleepzones",
  "naam": "SleepZones",
  "categorie": "Visualisatie en indeling",
  "wat": "Twee sleepgebieden met maxima en een toetsenbordalternatief.",
  "props": "items, geplaatst, max, onWijzig, renderItem",
  "standaard": "Oppakken en verzinken",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"sleepzones\" style=\"width:100%\">\n      <div class=\"sleepzone\" data-zone=\"bron\">\n        <div class=\"sleepzone__kop\"><span>Niet gekoppeld</span><span data-tel>2</span></div>\n        <div class=\"sleepitem\" draggable=\"true\" data-item=\"a\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"9\" cy=\"7\" r=\"1\"/><circle cx=\"15\" cy=\"7\" r=\"1\"/><circle cx=\"9\" cy=\"12\" r=\"1\"/><circle cx=\"15\" cy=\"12\" r=\"1\"/><circle cx=\"9\" cy=\"17\" r=\"1\"/><circle cx=\"15\" cy=\"17\" r=\"1\"/></svg>Factuur 2026-0412 <button class=\"knop--tekst\" data-naar=\"doel\" aria-label=\"Naar gekoppeld\" style=\"margin-left:auto;min-height:1.6rem;padding:0 .3rem\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m9 6 6 6-6 6\"/></svg></button></div>\n        <div class=\"sleepitem\" draggable=\"true\" data-item=\"b\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"9\" cy=\"7\" r=\"1\"/><circle cx=\"15\" cy=\"7\" r=\"1\"/><circle cx=\"9\" cy=\"12\" r=\"1\"/><circle cx=\"15\" cy=\"12\" r=\"1\"/><circle cx=\"9\" cy=\"17\" r=\"1\"/><circle cx=\"15\" cy=\"17\" r=\"1\"/></svg>Bon 12 maart <button class=\"knop--tekst\" data-naar=\"doel\" aria-label=\"Naar gekoppeld\" style=\"margin-left:auto;min-height:1.6rem;padding:0 .3rem\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m9 6 6 6-6 6\"/></svg></button></div>\n      </div>\n      <div class=\"sleepzone\" data-zone=\"doel\">\n        <div class=\"sleepzone__kop\"><span>Gekoppeld</span><span data-tel>1</span></div>\n        <div class=\"sleepitem\" draggable=\"true\" data-item=\"c\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"9\" cy=\"7\" r=\"1\"/><circle cx=\"15\" cy=\"7\" r=\"1\"/><circle cx=\"9\" cy=\"12\" r=\"1\"/><circle cx=\"15\" cy=\"12\" r=\"1\"/><circle cx=\"9\" cy=\"17\" r=\"1\"/><circle cx=\"15\" cy=\"17\" r=\"1\"/></svg>Bankmutatie 0412 <button class=\"knop--tekst\" data-naar=\"bron\" aria-label=\"Terug naar niet gekoppeld\" style=\"margin-left:auto;min-height:1.6rem;padding:0 .3rem\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m15 6-6 6 6 6\"/></svg></button></div>\n      </div>\n    </div>";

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
  $.fn["decaSleepzones"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
