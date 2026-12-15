/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/dialoog.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "dialoog",
  "naam": "Dialoog",
  "categorie": "Vensters en context",
  "wat": "Modaal venster op Radix met focusval, Esc en focusherstel; variant kiest venster, zijpaneel of de lade die van onderen omhoog schuift.",
  "props": "open, onOpenChange, titel, ondertitel, voet, formaat, variant, focusOpTitel",
  "standaard": "Schalen vanuit de knop",
  "accent": "Gestapelde vensters",
  "heeftGedrag": true
};
  var HTML = "<div class=\"demo demo--vol\">\n      <button class=\"knop knop--secundair\" data-open><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M15 3h6v6M10 14 21 3M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6\"/></svg>Venster openen</button>\n      <dialog class=\"dialoog\" data-dlg aria-labelledby=\"dl-titel\">\n        <div class=\"dialoog__vlak\">\n          <div class=\"dialoog__kop\">\n            <div>\n              <div class=\"dialoog__titel\" id=\"dl-titel\">Boeking vastleggen</div>\n              <div class=\"veld__hulp\">De mutatie wordt aan grootboek 4400 gekoppeld.</div>\n            </div>\n            <button class=\"sluitknop\" data-sluit aria-label=\"Sluiten\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M18 6 6 18M6 6l12 12\"/></svg></button>\n          </div>\n          <div class=\"veld\">\n            <label class=\"veld__label\" for=\"dl-rel\">Relatie</label>\n            <input class=\"invoer\" id=\"dl-rel\" value=\"Bakkerij De Vries\">\n          </div>\n          <div class=\"dialoog__voet\">\n            <button class=\"knop knop--tekst\" data-sluit>Annuleren</button>\n            <button class=\"knop knop--primair\" data-sluit>Boeken</button>\n          </div>\n        </div>\n      </dialog>\n    </div>";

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
  $.fn["decaDialoog"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
