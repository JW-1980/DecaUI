/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/hulp.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "hulp",
  "naam": "HulpPaneel",
  "categorie": "Vensters en context",
  "wat": "Niet-modaal zijpaneel met korte uitleg en uitklapbare lange uitleg; onderaan versie en status van de tekst, hoogstens drie gerelateerde pagina's en Was deze uitleg nuttig? (HULP-8).",
  "props": "open, onOpenChange, titel, kort, uitgebreid, terugNaar, meta, gerelateerd, terugkoppeling",
  "standaard": "Paneel dat inschuift",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"hulp\" role=\"note\">\n      <strong style=\"display:flex;align-items:center;gap:.35rem\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 11v5M12 8h.01\"/></svg>Zo werkt de btw-berekening</strong>\n      <span>Het tarief komt uit de artikelregel. Ontbreekt het, dan gebruikt DecaUI het tarief van de relatie en meldt dat.</span>\n      <a href=\"#\" style=\"color:inherit;text-decoration:underline;font-weight:600\">Meer uitleg</a>\n    </div>";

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
  $.fn["decaHulp"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
