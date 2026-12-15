/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/briefdocument.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "briefdocument",
  "naam": "BriefDocument",
  "categorie": "Documenten en rapporten",
  "wat": "Brief of memo met afzender, geadresseerde, datum en body.",
  "props": "afzender, geadresseerde, datum, onderwerp, logo, voet",
  "standaard": "Verzenden vraagt bevestiging",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"document\" style=\"width:100%\">\n      <div class=\"document__watermerk\">CONCEPT</div>\n      <div class=\"document__kop\">\n        <div>\n          <div class=\"document__afzender\">Studio Noord</div>\n          <div style=\"font-size:.62rem;color:#6a6c7c\">Oude Boteringestraat 42 · Groningen</div>\n        </div>\n        <div class=\"document__meta\">14-03-2026<br>2026-0412</div>\n      </div>\n      <div class=\"document__titel\">Aanmaning openstaande factuur</div>\n      <p class=\"document__alinea\">Beste heer De Vries,</p>\n      <p class=\"document__alinea\">Op 28 februari is factuur 2026-0398 vervallen. Wij verzoeken u het bedrag van € 84,50 binnen veertien dagen te voldoen.</p>\n      <p class=\"document__alinea\">Met vriendelijke groet,<br>Studio Noord</p>\n    </div>";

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
  $.fn["decaBriefdocument"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
