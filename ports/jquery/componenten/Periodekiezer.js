/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/periodekiezer.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "periodekiezer",
  "naam": "Periodekiezer",
  "categorie": "Formulieren en invoer",
  "wat": "Kiest een boekjaar, maand of btw-tijdvak uit de jaren die de aanroeper aanlevert; toont de stand van het jaar (lopend, open, afgesloten) als tekst en pictogram. Rekent geen boekjaren of tijdvakken uit.",
  "props": "soort, waarde, onWijzig, jaren, label, hulptekst, fout, uitgeschakeld, toonStatus, tijdvakSoorten",
  "standaard": "Stapper met glijdend jaartal",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div style=\"display:grid;gap:.5rem;width:100%\">\n      <div class=\"periodekiezer\" role=\"group\" aria-label=\"Periode\">\n        <button type=\"button\" aria-pressed=\"false\">Q1</button>\n        <button type=\"button\" aria-pressed=\"true\">Q2</button>\n        <button type=\"button\" aria-pressed=\"false\">Q3</button>\n        <button type=\"button\" aria-pressed=\"false\">Q4</button>\n      </div>\n      <div class=\"veld__hulp\">1 april – 30 juni 2026 · 128 mutaties</div>\n    </div>";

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
  $.fn["decaPeriodekiezer"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
