/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bestandskiezer.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "bestandskiezer",
  "naam": "Bestandskiezer",
  "categorie": "Formulieren en invoer",
  "wat": "Een Knop die een verborgen bestandsveld opent (COMPONENT-STANDAARD-1, 30-11-2026): alleen de knop is focusbaar, het veld zit buiten de tabvolgorde en wordt na elke keuze geleegd, zodat hetzelfde bestand opnieuw gekozen kan worden. Alle Knop-props gelden. Controle op type en grootte blijft bij de aanroeper; sleepgebied en lijst met gekozen bestanden zijn nog kandidaat.",
  "props": "onKies(bestanden), accept, capture, multiple, disabled, bezig, alle Knop-props, ref (knop, open())",
  "standaard": "Voortgangsring om het bestandsicoon",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<label class=\"bestandskiezer\" style=\"width:100%\">\n      <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M12 3v12M7 8l5-5 5 5\"/></svg>\n      <span><b>Sleep een bestand hierheen</b><br>of <span style=\"color:var(--primary);text-decoration:underline\">kies een bestand</span> · PDF of JPG, max. 10 MB</span>\n      <input type=\"file\" accept=\"application/pdf,image/jpeg,image/png\">\n      <span class=\"veld__hulp\" data-bestand></span>\n    </label>";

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
  $.fn["decaBestandskiezer"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
