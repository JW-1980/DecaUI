/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/knop.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "knop",
  "naam": "Knop",
  "categorie": "Basisbediening",
  "wat": "Commandoknop met vier varianten, optioneel icoon en 44 px-minimum. De hoekafronding volgt het token --knop-radius (standaard 0.5rem; pil in het thema Loop, LOOP-PIL-1).",
  "props": "variant, icoon, breed, native knopattributen; als link: KnopLink (href, extern, §12e)",
  "standaard": "Fysieke druk",
  "accent": "Zwevende primaire actie",
  "heeftGedrag": true
};
  var HTML = "\n      <div class=\"demo demo--vol\">\n        <div class=\"demo__rij\">\n          <button class=\"knop knop--primair\" data-boek>Boeken</button>\n          <button class=\"knop knop--secundair\">Annuleren</button>\n          <button class=\"knop knop--tekst\">Meer <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m6 9 6 6 6-6\"/></svg></button>\n        </div>\n        <div class=\"demo__rij\">\n          <button class=\"knop knop--gevaar\">Verwijderen</button>\n          <button class=\"knop knop--secundair\" disabled>Uit</button>\n          <button class=\"knop knop--secundair\" aria-label=\"Download\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M12 15V3M7 10l5 5 5-5\"/></svg></button>\n        </div>\n      </div>";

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
  $.fn["decaKnop"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
