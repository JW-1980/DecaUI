/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/kleurveld.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "kleurveld",
  "naam": "Kleurveld",
  "categorie": "Formulieren en invoer",
  "wat": "Kleurcode als tekst met de systeemkleurkiezer ervoor; alleen een geldige #rrggbb gaat naar de aanroeper (ronde 4, §12e).",
  "props": "label, waarde, onWijzig, hulptekst, fout, uitleg, disabled, required",
  "standaard": "Rustig kiezer en code",
  "accent": "Met vaste keuzes",
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"kleurveld\">\n        <label class=\"kleurveld__vak\" style=\"background:#2b3bc4\">\n          <input type=\"color\" value=\"#2b3bc4\" aria-label=\"Kies een kleur\">\n        </label>\n        <span class=\"kleurveld__waarde\" data-waarde>#2B3BC4</span>\n      </div>\n      <div class=\"kleurstaal\" data-stalen>\n        <button type=\"button\" style=\"background:#2b3bc4\" aria-label=\"Kleur #2b3bc4\" aria-pressed=\"true\"></button><button type=\"button\" style=\"background:#0f766e\" aria-label=\"Kleur #0f766e\" aria-pressed=\"false\"></button><button type=\"button\" style=\"background:#b45309\" aria-label=\"Kleur #b45309\" aria-pressed=\"false\"></button><button type=\"button\" style=\"background:#b91c1c\" aria-label=\"Kleur #b91c1c\" aria-pressed=\"false\"></button><button type=\"button\" style=\"background:#6b4fc4\" aria-label=\"Kleur #6b4fc4\" aria-pressed=\"false\"></button><button type=\"button\" style=\"background:#3d4056\" aria-label=\"Kleur #3d4056\" aria-pressed=\"false\"></button>\n      </div>\n    </div>";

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
  $.fn["decaKleurveld"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
