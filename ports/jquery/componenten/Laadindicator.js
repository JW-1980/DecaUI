/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/laadindicator.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "laadindicator",
  "naam": "Laadindicator",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "Ring met role=\"status\" en label; verschijnt na 400 ms; stil bij prefers-reduced-motion en html.animaties-uit.",
  "props": "label, grootte, inline, toon, zichtbaarLabel, vertraging, blok",
  "standaard": "Zachte staart",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"laadindicator\"><span class=\"laadindicator__ring\"></span>Mutaties ophalen…</div>\n      <div class=\"laadindicator\" style=\"font-size:.75rem\"><span class=\"laadindicator__ring\" style=\"width:.8rem;height:.8rem\"></span>Bezig met controleren</div>\n      <div class=\"veld__hulp\">De tekst staat naast de ring, nooit alleen de ring.</div>\n    </div>";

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
  $.fn["decaLaadindicator"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
