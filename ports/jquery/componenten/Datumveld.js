/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/datumveld.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "datumveld",
  "naam": "Datumveld",
  "categorie": "Formulieren en invoer",
  "wat": "Datum in dd-mm-jjjj met masker, controle bij verlaten en (besluit KEUZE-1-C8) een kalenderknop die een datumkiezer-dialoog opent; Escape en Annuleren sluiten zonder wijziging.",
  "props": "waarde, onWijzig, onGelezen of ISO-modus iso, onIso (§12e), min, max, kalender (standaard aan)",
  "standaard": "Lezing in gewone taal",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"veld\" style=\"width:100%;max-width:13rem\">\n      <label class=\"veld__label\" for=\"dv-datum\">Factuurdatum</label>\n      <input class=\"invoer invoer--datum\" id=\"dv-datum\" inputmode=\"numeric\" placeholder=\"dd-mm-jjjj\" value=\"14-03-2026\" aria-describedby=\"dv-hulp\">\n      <div class=\"veld__hulp\" id=\"dv-hulp\">Vorm: 14-03-2026.</div>\n    </div>";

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
  $.fn["decaDatumveld"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
