/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/vergelijkcode.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "vergelijkcode",
  "naam": "Vergelijkcode",
  "categorie": "Meerstapsformulieren",
  "wat": "Een code die twee schermen met elkaar vergelijken, in groepen in een raster: breed drie rijen van vier, smal zes rijen van twee, gewone lettertype met tabelcijfers. Voor een schermlezer één tekst met spaties tussen de groepen; het raster zelf is verborgen. Toont alleen.",
  "props": "code, groepGrootte (5), label, className; hulpfunctie vergelijkcodeGroepen",
  "standaard": "Rustig raster",
  "accent": "Groep onder de aanwijzer",
  "heeftGedrag": false
};
  var HTML = "<div class=\"demo demo--vol\">\n      <div class=\"vergelijkcode\">\n        <span class=\"vergelijkcode__groep\">8F2A</span>\n        <span class=\"vergelijkcode__groep\">K7QX</span>\n        <span class=\"vergelijkcode__groep vergelijkcode__groep--afwijkend\">3M4D</span>\n      </div>\n      <div class=\"veld__hulp\">De derde groep wijkt af. Lees hem hardop voor aan de helpdesk.</div>\n    </div>";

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
  $.fn["decaVergelijkcode"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
