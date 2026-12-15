/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/zoekkeuze.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "zoekkeuze",
  "naam": "Zoekkeuze",
  "categorie": "Formulieren en invoer",
  "wat": "Combobox met zoeken: typen filtert, pijltjes kiezen, Enter bevestigt, Esc sluit.",
  "props": "label, opties, waarde, onChange, geenResultaat, max, onGetypt (vrije tekst naast suggesties; optie met vrij)",
  "standaard": "Zwevende lijst met contactschaduw",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"veld zoekkeuze\" style=\"width:100%;max-width:18rem\">\n      <label class=\"veld__label\" for=\"zk-in\">Relatie</label>\n      <input class=\"invoer\" id=\"zk-in\" role=\"combobox\" aria-expanded=\"false\" aria-controls=\"zk-lijst\" aria-autocomplete=\"list\" placeholder=\"Typ een naam…\" autocomplete=\"off\">\n      <ul class=\"zoekkeuze__lijst\" id=\"zk-lijst\" role=\"listbox\" hidden></ul>\n    </div>";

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
  $.fn["decaZoekkeuze"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
