/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/keuzekaarten.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "keuzekaarten",
  "naam": "Keuzekaarten",
  "categorie": "Formulieren en invoer",
  "wat": "Radiogroep als kaarten, met fieldset/legend en native radio's.",
  "props": "legenda, naam, keuzes, waarde, onChange, kolommen",
  "standaard": "Vinkje dat zich tekent",
  "accent": "Gekozen kaart naar voren",
  "heeftGedrag": false
};
  var HTML = "<fieldset class=\"keuzekaarten\" style=\"width:100%\">\n      <legend class=\"veld__label\" style=\"margin-bottom:.4rem\">Soort relatie</legend>\n      <label class=\"keuzekaart\">\n        <input type=\"radio\" name=\"kk-soort\" value=\"zakelijk\" checked>\n        <span class=\"keuzerondje\"></span>\n        <span class=\"keuzekaart__tekst\"><b>Zakelijk</b><span>Met btw-nummer en KvK</span></span>\n      </label>\n      <label class=\"keuzekaart\">\n        <input type=\"radio\" name=\"kk-soort\" value=\"particulier\">\n        <span class=\"keuzerondje\"></span>\n        <span class=\"keuzekaart__tekst\"><b>Particulier</b><span>Zonder btw, wel factuur</span></span>\n      </label>\n    </fieldset>";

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
  $.fn["decaKeuzekaarten"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
