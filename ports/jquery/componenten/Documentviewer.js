/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/documentviewer.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "documentviewer",
  "naam": "Documentviewer",
  "categorie": "Documenten en rapporten",
  "wat": "Toont een afbeelding of pdf met uitzoomen, percentage, inzoomen en draaien (Knop alleenIcoon; toetsen + - 0 r in het documentvlak), laden en fout, en optioneel markeringen (VERVOLG-30-11-2). Gebruikt voor het scanbeeld in InkoopScanPagina. markeringen: { x, y, breedte, hoogte, soort: 'gevonden' | 'hulp', label }[] in relatieve coördinaten 0–1 van de pagina (oorsprong linksboven), begrensd tot de pagina, schalen mee met zoom en draaien; zonder prop niets. De posities komen van de OCR (woordposities), nooit van een taalmodel; de viewer rekent en leest niets.",
  "props": "bron (soort, url; of soort: \"html\" met srcDoc, sandbox, §12e), titel, status, laadTekst, foutTekst, markeringen, hoogte",
  "standaard": "Herkomst van de velden",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div class=\"documentviewer\" style=\"width:100%\">\n      <div class=\"documentviewer__balk\">\n        <span>Scan · 1 pagina</span>\n        <button data-uit aria-label=\"Verkleinen\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-3.5-3.5M8 11h6\"/></svg></button>\n        <button data-in aria-label=\"Vergroten\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-3.5-3.5M11 8v6M8 11h6\"/></svg></button>\n        <button data-draai aria-label=\"Draaien\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 12a9 9 0 1 1-3-6.7L21 8\"/><path d=\"M21 3v5h-5\"/></svg></button>\n      </div>\n      <div class=\"documentviewer__pagina\" data-vlak>\n        <div class=\"documentviewer__vel\" data-vel>\n          <i></i><i style=\"width:80%\"></i><i style=\"width:92%\"></i><i style=\"width:70%\"></i>\n          <i style=\"margin-top:6px\"></i><i style=\"width:88%\"></i><i style=\"width:60%\"></i>\n          <span class=\"documentviewer__markering\" style=\"left:14%;top:38%;width:56%;height:9%\"></span>\n        </div>\n      </div>\n    </div>";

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
  $.fn["decaDocumentviewer"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
