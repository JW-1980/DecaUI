/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/kbd.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "kbd",
  "naam": "Kbd",
  "categorie": "Basisbediening",
  "wat": "Toets of sneltoets als semantisch <kbd> (KBD-1, 30-11-2026); voor het commandopalet, het overzicht van sneltoetsen, de bovenbalk en het menu Bestand. Tests: packages/ui/src/componenten/Kbd.test.tsx.",
  "props": "grootte (sm, md), variant (toets, tekst), aria-hidden, className",
  "standaard": "Rustige toets",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"demo\">\n      <div class=\"demo__rij\"><span class=\"kbd\">⌘</span><span class=\"kbd\">K</span><span class=\"aantal\" style=\"color:var(--on-surface-variant);font-size:.75rem\">Commandopalet</span></div>\n      <div class=\"demo__rij\"><span class=\"kbd kbd--groot\">⌘</span><span class=\"kbd kbd--groot\">↵</span><span class=\"aantal\" style=\"color:var(--on-surface-variant);font-size:.75rem\">Boeken en sluiten</span></div>\n      <div class=\"demo__rij\"><span class=\"kbd\">Esc</span><span class=\"aantal\" style=\"color:var(--on-surface-variant);font-size:.75rem\">Sluiten</span></div>\n    </div>";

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
  $.fn["decaKbd"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
