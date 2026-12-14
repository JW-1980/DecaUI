/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/tabel.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "tabel",
  "naam": "Tabel / TabelKop / TabelRij / TabelCel / TabelScroller / TabelSkelet",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Standaard voor handgebouwde tabellen: caption, semantische koppen, zebra, scrollgebied en skeletregels.",
  "props": "caption, bedrag, sorteer, gemarkeerd, variant, label, regels, kolommen",
  "standaard": "Rij en kolom lichten op",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"tabelscroller\" style=\"width:100%\">\n      <table class=\"tabel\" data-tabel>\n        <thead><tr>\n          <th><button class=\"tabel__sorteer\" data-sorteer=\"naam\">Relatie <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m6 9 6 6 6-6\"/></svg></button></th>\n          <th><button class=\"tabel__sorteer\" data-sorteer=\"datum\">Datum <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m6 9 6 6 6-6\"/></svg></button></th>\n          <th class=\"num\"><button class=\"tabel__sorteer\" data-sorteer=\"bedrag\">Bedrag <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m6 9 6 6 6-6\"/></svg></button></th>\n        </tr></thead>\n        <tbody>\n          <tr><td>Bakkerij De Vries</td><td>14-03-2026</td><td class=\"num\">€ 84,50</td></tr>\n          <tr><td>Studio Noord</td><td>13-03-2026</td><td class=\"num\">€ 1.250,00</td></tr>\n          <tr><td>Gemeente Groningen</td><td>12-03-2026</td><td class=\"num\">€ 312,40</td></tr>\n          <tr><td>Van Dijk Installaties</td><td>11-03-2026</td><td class=\"num\">€ 2.180,00</td></tr>\n        </tbody>\n      </table>\n    </div>";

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
  $.fn["decaTabel"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
