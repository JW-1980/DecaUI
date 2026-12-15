/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/kaart.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "kaart",
  "naam": "Kaart",
  "categorie": "Basisbediening",
  "wat": "Container met kop, icoon, acties en instelbare padding; diepte via tint en rand.",
  "props": "titel, niveau, icoon, acties, as, padding",
  "standaard": "Hoogteniveaus",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"kaart\" data-klikbaar=\"ja\" style=\"width:100%\">\n      <div class=\"kaart__kop\">\n        <div>\n          <div class=\"kaart__meta\">Grootboek · 4400</div>\n          <div class=\"kaart__titel\">Crediteuren</div>\n        </div>\n        <div class=\"kaart__icoon\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z\"/><path d=\"M14 3v5h5M9 13h6M9 17h4\"/></svg></div>\n      </div>\n      <p style=\"font-size:.78rem;color:var(--on-surface-variant)\">14 openstaande posten, samen € 8.240,50.</p>\n      <div class=\"kaart__voet\"><span>Laatst geboekt 12-03</span><span class=\"bedrag\">€ 8.240,50</span></div>\n    </div>";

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
  $.fn["decaKaart"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
