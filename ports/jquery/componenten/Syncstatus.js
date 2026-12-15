/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/syncstatus.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "syncstatus",
  "naam": "Syncstatus",
  "categorie": "Statusbalkonderdelen",
  "wat": "De stand van de sync uit SyncStatus (uit, wacht, verstuurd, geweigerd, conflict) als koppeling; alleen als component, niet in de balk van het product (C7).",
  "props": "status, href, conflictHref, laatstVerstuurd, teksten; syncstand()",
  "standaard": "Stand vloeit over",
  "accent": "Aandacht, twee keer",
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"statusbalk\" style=\"border-radius:8px;width:100%\">\n        <span class=\"syncstatus\" data-sync><span class=\"syncstatus__pijl\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M17 2l4 4-4 4\"/><path d=\"M3 11V9a4 4 0 0 1 4-4h14\"/><path d=\"M7 22l-4-4 4-4\"/><path d=\"M21 13v2a4 4 0 0 1-4 4H3\"/></svg></span><span data-synctekst>Synchroniseren…</span></span>\n      </div>\n      <div class=\"veld__hulp\">De pijl draait alleen zolang het synchroniseren duurt.</div>\n    </div>";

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
  $.fn["decaSyncstatus"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
