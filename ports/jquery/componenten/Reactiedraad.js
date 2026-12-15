/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/reactiedraad.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "reactiedraad",
  "naam": "Reactiedraad",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Gesprek als boom van reacties (feature REACTIEDRAAD-1, docs/BRONNENFORUM-FO.md §5): type en status als pil met pictogram en woord, herkomstlabel, hoogstens drie niveaus inspringing en daarna plat met Antwoord op …, verwijderd door de schrijver, schrijfveld met soort bijdrage. Toestanden leeg (met Nieuw gesprek), laden, fout (Opnieuw proberen), alleen-lezen (slot met Inloggen en Account maken) en schrijven (tekst blijft staan bij een fout, alles uit tijdens het plaatsen). Haalt niets op. Varianten Antwoordveld klapt uit (standaard) en Telefoon: draad als volgend scherm (volgendScherm).",
  "props": "reacties (id, ouderId, auteur, op, tekst, type, status, label, verwijderd), laden, fout, onOpnieuw, alleenLezen, alleenLezenSlot, onPlaatsen, onBeantwoorden, onOplossen, onMelden, onMarkeerAlsAntwoord, onNieuwGesprek, volgendScherm",
  "standaard": "Antwoordveld klapt uit",
  "accent": "Telefoon: draad als volgend scherm",
  "heeftGedrag": true
};
  var HTML = "<div class=\"reactiedraad\" style=\"width:100%\">\n      <div class=\"reactie\">\n        <span class=\"reactie__bol\">AH</span>\n        <div class=\"reactie__vlak\">\n          <div class=\"reactie__kop\"><b>Anna</b><span>14:02</span></div>\n          <span>De factuur van Studio Noord hoort bij project Mercurius.</span>\n        </div>\n      </div>\n      <div class=\"reactie reactie--eigen\">\n        <span class=\"reactie__bol\">JW</span>\n        <div class=\"reactie__vlak\">\n          <div class=\"reactie__kop\"><b>Jan Willem</b><span>14:05</span></div>\n          <span>Aangepast. De kostenplaats staat nu goed.</span>\n        </div>\n      </div>\n      <div class=\"reactie__invoer\">\n        <input class=\"invoer\" data-invoer placeholder=\"Schrijf een reactie…\" aria-label=\"Reactie\">\n        <button class=\"knop knop--primair\" data-stuur aria-label=\"Verstuur\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 12h14M13 6l6 6-6 6\"/></svg></button>\n      </div>\n      <div class=\"veld__hulp\">Enter verstuurt; de tekst blijft in de thread.</div>\n    </div>";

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
  $.fn["decaReactiedraad"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
