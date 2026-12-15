/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/lijstregel.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "lijstregel",
  "naam": "Lijstregel",
  "categorie": "Formulieren en invoer",
  "wat": "Eén regel in een kaartlijst: label (met optionele subtekst) links, statuslabel of getal rechts, scheidingslijn tussen regels en optioneel een voortgangsbalk. Voor de werkomgevingsdashboards (ONTWERP-CIJFERVELD-B). Rekent niets.",
  "props": "label, subtekst, getal, badge (toon, tekst), voortgang, voortgangLabel, element",
  "standaard": null,
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div style=\"width:100%\">\n      \n        <button class=\"lijstregel\">\n          <span class=\"lijstregel__bol\">BD</span>\n          <span class=\"lijstregel__tekst\"><b>Bakkerij De Vries</b><span>14 maart · 4400</span></span>\n          <span class=\"lijstregel__waarde\">− € 84,50</span>\n        </button>\n        <button class=\"lijstregel\">\n          <span class=\"lijstregel__bol\">SN</span>\n          <span class=\"lijstregel__tekst\"><b>Studio Noord</b><span>13 maart · 4700</span></span>\n          <span class=\"lijstregel__waarde\">− € 1.250,00</span>\n        </button>\n        <button class=\"lijstregel\">\n          <span class=\"lijstregel__bol\">GG</span>\n          <span class=\"lijstregel__tekst\"><b>Gemeente Groningen</b><span>12 maart · 8100</span></span>\n          <span class=\"lijstregel__waarde\">− € 312,40</span>\n        </button>\n    </div>";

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
  $.fn["decaLijstregel"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
