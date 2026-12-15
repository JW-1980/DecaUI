/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/velduitleg.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "velduitleg",
  "naam": "VeldUitleg",
  "categorie": "Vensters en context",
  "wat": "Het i-icoon naast een veldlabel (HULP-3): korte uitleg in een niet-modale popover, Meer uitleg opent het hulppaneel bij de alinea van het veld. Elk standaardveld krijgt het met de prop uitleg; de app bouwt die prop met veldUitleg(route, element) uit apps/web/src/hulp/veldhulp.ts. Ontwerp ZES-B9 (operator-opdracht, zonder Stitch): design/verkenning-premium/hulp-herkomst.html — pictogram 16 px in een rond vlak van 28 px (aanraakdoel 44 px), indigo bij aanwijzen en open, popover dekkend met dunne rand en zachte schaduw. In een Keuzerondjegroep staat het icoon buiten de legend, zodat de groepsnaam alleen het label is.",
  "props": "label, uitleg (kort, onMeer, anker, titel, meerLabel)",
  "standaard": "Rustig met focusrand",
  "accent": "Zachte opkomst",
  "heeftGedrag": true
};
  var HTML = "<div class=\"velduitleg\" style=\"width:100%;max-width:22rem\">\n      <span class=\"velduitleg__term\">Kostendrager\n        <button class=\"hulpknop\" aria-label=\"Uitleg over kostendrager\" data-tip>?</button>\n      </span>\n      <span data-uitleg hidden>De kostenplaats binnen een project. Laat leeg als de boeking niet aan een project hangt.</span>\n      <input class=\"invoer\" value=\"Marketing\" aria-label=\"Kostendrager\">\n    </div>";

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
  $.fn["decaVelduitleg"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
