/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/uitklapper.json. */
(function ($) {
  "use strict";

  var META = {
  "id": "uitklapper",
  "naam": "Uitklapper",
  "categorie": "Basisbediening",
  "wat": "Uitklapkop met het paneel eronder, gecontroleerd (open, onOpenChange) of ongecontroleerd (standaardOpen), optioneel als Kaart; een dicht paneel staat niet in de pagina (COMPONENT-STANDAARD-1, 30-11-2026). Tests: packages/ui/src/componenten/Uitklapper.test.tsx.",
  "props": "titel, meta, open, onOpenChange, standaardOpen, kopNiveau, alsKaart, paneelId, dichtInDom (§12e)",
  "standaard": "Zachte hoogte",
  "accent": null,
  "heeftGedrag": true
};
  var HTML = "<div style=\"display:grid;gap:.4rem;width:100%\">\n      <div class=\"uitklapper\">\n        <button class=\"uitklapper__kop\" aria-expanded=\"true\">Kenmerken <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m6 9 6 6 6-6\"/></svg></button>\n        <div class=\"uitklapper__vlak\"><div><div class=\"uitklapper__inhoud\">Project, kostendrager en btw-code zijn gezet.</div></div></div>\n      </div>\n      <div class=\"uitklapper\">\n        <button class=\"uitklapper__kop\" aria-expanded=\"false\">Bijlagen (1) <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m6 9 6 6 6-6\"/></svg></button>\n        <div class=\"uitklapper__vlak\"><div><div class=\"uitklapper__inhoud\">factuur-2026-0412.pdf · 84 kB</div></div></div>\n      </div>\n    </div>";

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
  $.fn["decaUitklapper"] = function (opties) {
    return this.each(function () {
      maak($(this), opties);
    });
  };
})(jQuery);
