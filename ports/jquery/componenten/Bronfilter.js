/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bronfilter.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "bronfilter",
  "naam": "Bronfilter",
  "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
  "wat": "Tabs (pil) per bron met teller, boven het register (standaard Markering glijdt naar de bron).",
  "props": "actief, onWijzig, tellers, paneelId",
  "standaard": "Markering glijdt naar de bron",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"bronfilter\" data-bron>\n        <button class=\"filterchip\" aria-pressed=\"true\">Alles</button>\n        <button class=\"filterchip\" aria-pressed=\"false\">Bank</button>\n        <button class=\"filterchip\" aria-pressed=\"false\">AI</button>\n        <button class=\"filterchip\" aria-pressed=\"false\">Handmatig</button>\n      </div>\n      <div class=\"veld__hulp\" data-uit>Alle herkomsten</div>\n    </div>";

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
  $.fn["decaBronfilter"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
