/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bannerkaart.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "bannerkaart",
  "naam": "BannerKaart",
  "categorie": "AI en begeleiding",
  "wat": "Advertentiekaart met plaatshouderbeeld, actie en uitleg.",
  "props": "id, label, titel, afbeelding, actie*, uitleg, onDismiss",
  "standaard": "Uitleg die openvouwt",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"bannerkaart\" style=\"width:100%\">\n      <span class=\"chip d-chip d-chip--merk\" style=\"align-self:start\">Nieuw</span>\n      <div class=\"bannerkaart__titel\">Btw-aangifte in één keer</div>\n      <div class=\"bannerkaart__tekst\">DecaUI vult de aangifte voor uit uw boekingen en laat zien waar het bedrag vandaan komt.</div>\n      <div><button class=\"knop knop--primair\" style=\"min-height:2.3rem;font-size:.76rem\">Zo werkt het</button></div>\n    </div>";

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
  $.fn["decaBannerkaart"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
