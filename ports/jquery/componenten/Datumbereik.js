/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/datumbereik.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "datumbereik",
  "naam": "Datumbereik",
  "categorie": "Formulieren en invoer",
  "wat": "Twee vrije datums (van en tot en met) met één controle dat de einddatum niet vóór de begindatum ligt; de fout staat bij het tweede veld. Voorinstellingen komen als volledige { van, tot }-paren van de aanroeper.",
  "props": "van, tot, onWijzig, label, vanLabel, totLabel, min, max, voorinstellingen, hulptekst, fout, uitgeschakeld",
  "standaard": "Dagenteller met periode in woorden",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div style=\"display:grid;gap:.45rem;width:100%\">\n      <div class=\"datumbereik\">\n        <input class=\"invoer\" type=\"text\" placeholder=\"01-01-2026\" value=\"01-01-2026\" aria-label=\"Vanaf\">\n        <span class=\"datumbereik__tot\">tot</span>\n        <input class=\"invoer\" type=\"text\" placeholder=\"31-03-2026\" value=\"31-03-2026\" aria-label=\"Tot en met\">\n      </div>\n      <div class=\"demo__rij\">\n        <button class=\"knop knop--tekst\" style=\"font-size:.72rem\">Deze maand</button>\n        <button class=\"knop knop--tekst\" style=\"font-size:.72rem\">Dit kwartaal</button>\n        <button class=\"knop knop--tekst\" style=\"font-size:.72rem\">Dit jaar</button>\n      </div>\n    </div>";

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
  $.fn["decaDatumbereik"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
