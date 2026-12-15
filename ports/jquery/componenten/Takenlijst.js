/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/takenlijst.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "takenlijst",
  "naam": "Takenlijst / Taak",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "To-do of checklist met selectievakje, titel, status, uitleg en actie.",
  "props": "taken, label, leegTekst, voet; per taak afgevinkt, onWissel, status, extra, actie",
  "standaard": "Afvinken met getekend vinkje",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo demo--vol\">\n      <ul class=\"takenlijst\" data-taken>\n        <li class=\"taak\" data-klaar=\"nee\">\n          <span class=\"taak__greep\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"9\" cy=\"7\" r=\"1\"/><circle cx=\"15\" cy=\"7\" r=\"1\"/><circle cx=\"9\" cy=\"12\" r=\"1\"/><circle cx=\"15\" cy=\"12\" r=\"1\"/><circle cx=\"9\" cy=\"17\" r=\"1\"/><circle cx=\"15\" cy=\"17\" r=\"1\"/></svg></span>\n          <span class=\"taak__tekst\">\n            <span class=\"taak__titel\">Btw-aangifte Q1 controleren</span>\n            <span class=\"taak__meta\"><span class=\"taak__prioriteit taak__prioriteit--hoog\">Hoog</span> · vandaag</span>\n          </span>\n          <label class=\"selectievakje\"><input type=\"checkbox\" aria-label=\"Btw-aangifte Q1 controleren\"><span class=\"alleen-lezer\">Klaar</span></label>\n        </li>\n        <li class=\"taak\" data-klaar=\"nee\">\n          <span class=\"taak__greep\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"9\" cy=\"7\" r=\"1\"/><circle cx=\"15\" cy=\"7\" r=\"1\"/><circle cx=\"9\" cy=\"12\" r=\"1\"/><circle cx=\"15\" cy=\"12\" r=\"1\"/><circle cx=\"9\" cy=\"17\" r=\"1\"/><circle cx=\"15\" cy=\"17\" r=\"1\"/></svg></span>\n          <span class=\"taak__tekst\">\n            <span class=\"taak__titel\">Bankmutaties van maart afletteren</span>\n            <span class=\"taak__meta\"><span class=\"taak__prioriteit\">Normaal</span> · deze week</span>\n          </span>\n          <label class=\"selectievakje\"><input type=\"checkbox\" aria-label=\"Bankmutaties afletteren\"></label>\n        </li>\n        <li class=\"taak taak--klaar\" data-klaar=\"ja\">\n          <span class=\"taak__greep\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"9\" cy=\"7\" r=\"1\"/><circle cx=\"15\" cy=\"7\" r=\"1\"/><circle cx=\"9\" cy=\"12\" r=\"1\"/><circle cx=\"15\" cy=\"12\" r=\"1\"/><circle cx=\"9\" cy=\"17\" r=\"1\"/><circle cx=\"15\" cy=\"17\" r=\"1\"/></svg></span>\n          <span class=\"taak__tekst\">\n            <span class=\"taak__titel\">Jaarrekening 2025 vastgesteld</span>\n            <span class=\"taak__meta\"><span class=\"taak__prioriteit\">Normaal</span> · klaar</span>\n          </span>\n          <label class=\"selectievakje\"><input type=\"checkbox\" checked aria-label=\"Jaarrekening 2025\"></label>\n        </li>\n      </ul>\n      <div class=\"veld__hulp\" data-taaktelling>1 van 3 klaar</div>\n    </div>";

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
  $.fn["decaTakenlijst"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
