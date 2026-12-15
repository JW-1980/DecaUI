/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/datatabel.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "datatabel",
  "naam": "DataTabel",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Volledig geconfigureerde rapporttabel: kolomkeuze, sorteren, filters, paginering, zebra.",
  "props": "titel, kolommen, rijen, instellingen, onWijzig",
  "standaard": "Selectie met lopende som",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"tabelscroller\" style=\"width:100%\">\n      <table class=\"tabel tabel--zebra\">\n        <thead><tr><th>Mutatie</th><th>Status</th><th class=\"num\">Bedrag</th><th></th></tr></thead>\n        <tbody>\n          <tr><td>2026-0412 · Bakkerij</td><td><span class=\"statuslabel statuslabel--succes\"><span class=\"statuslabel__stip\"></span>Betaald</span></td><td class=\"num\">€ 84,50</td><td><button class=\"knop knop--tekst\" style=\"font-size:.72rem;min-height:1.8rem\">Open</button></td></tr>\n          <tr><td>2026-0413 · Studio Noord</td><td><span class=\"statuslabel statuslabel--aandacht\"><span class=\"statuslabel__stip\"></span>Open</span></td><td class=\"num\">€ 1.250,00</td><td><button class=\"knop knop--tekst\" style=\"font-size:.72rem;min-height:1.8rem\">Open</button></td></tr>\n          <tr><td>2026-0414 · Van Zant</td><td><span class=\"statuslabel statuslabel--kritiek\"><span class=\"statuslabel__stip\"></span>Achterstallig</span></td><td class=\"num\">€ 2.180,00</td><td><button class=\"knop knop--tekst\" style=\"font-size:.72rem;min-height:1.8rem\">Open</button></td></tr>\n        </tbody>\n      </table>\n    </div>";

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
  $.fn["decaDatatabel"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
