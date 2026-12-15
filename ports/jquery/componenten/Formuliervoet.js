/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/formuliervoet.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "formuliervoet",
  "naam": "FormulierVoet",
  "categorie": "Basisbediening",
  "wat": "Vaste actiebalk: links secundair, rechts primair.",
  "props": "links, rechts, className",
  "standaard": "Opslaan wordt bevestiging",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"werkvlak\" style=\"width:100%\">\n      <div class=\"veld__hulp\">Wijzigingen worden pas bewaard als u opslaat.</div>\n      <div class=\"werkvlak__voet\">\n        <button class=\"knop knop--tekst\">Annuleren</button>\n        <button class=\"knop knop--secundair\">Concept bewaren</button>\n        <button class=\"knop knop--primair\">Opslaan</button>\n      </div>\n    </div>";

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
  $.fn["decaFormuliervoet"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
