/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/veldfout.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "veldfout",
  "naam": "VeldFout",
  "categorie": "Formulieren en invoer",
  "wat": "Gedeelde foutweergave: badge Ongeldige invoer, inline melding (role=\"alert\") met foutpictogram en uitleg-popover met hover, focus, klik en Escape.",
  "props": "id, fout; hulponderdedel VeldFoutBadge",
  "standaard": "Rustig controleren",
  "accent": null,
  "heeftGedrag": false
};
  var HTML = "<div class=\"veld veld--fout\" style=\"width:100%;max-width:20rem\">\n      <label class=\"veld__label\" for=\"vf-mail\">E-mailadres</label>\n      <input class=\"invoer\" id=\"vf-mail\" value=\"jan@\" aria-invalid=\"true\" aria-describedby=\"vf-fout\">\n      <div class=\"veldfout\" id=\"vf-fout\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 8v5M12 16h.01\"/></svg>Er ontbreekt een domein, bijvoorbeeld @voorbeeld.nl.</div>\n    </div>";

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
  $.fn["decaVeldfout"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
