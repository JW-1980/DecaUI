/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "revisiehistorie",
  "naam": "Revisiehistorie",
  "categorie": "Revisiehistorie",
  "wat": "Bewaarde versies met wie, wanneer, diff en herstelknop; herstellen schrijft een nieuwe versie.",
  "props": "revisies, veldLabels, magHerstellen, onHerstel, onOpnieuw, fout",
  "standaard": "Tijdlijn met uitklapbare versies",
  "accent": null,
  "heeftGedrag": false
};
  const HTML = "<div class=\"revisiehistorie\" style=\"width:100%\">\n      <div class=\"revisie revisie--nu\">\n        <span class=\"revisie__stip\"></span>\n        <div>\n          <div class=\"revisie__kop\"><b>Vandaag 14:05</b><span>Jan Willem</span><span class=\"herkomstlabel\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21a8 8 0 0 1 16 0\"/></svg>handmatig</span></div>\n          <div class=\"revisie__diff\"><del>Kostenplaats: 4700</del><ins>Kostenplaats: Marketing</ins></div>\n        </div>\n      </div>\n      <div class=\"revisie\">\n        <span class=\"revisie__stip\"></span>\n        <div>\n          <div class=\"revisie__kop\"><b>13 maart 09:12</b><span>Anna</span></div>\n          <div class=\"revisie__diff\"><ins>Factuur gekoppeld aan 2026-0412</ins></div>\n        </div>\n      </div>\n      <div class=\"revisie\">\n        <span class=\"revisie__stip\"></span>\n        <div>\n          <div class=\"revisie__kop\"><b>12 maart 16:40</b><span>Systeem</span></div>\n          <div class=\"revisie__diff\"><del>Bedrag: € 85,00</del><ins>Bedrag: € 84,50</ins></div>\n        </div>\n      </div>\n      <button class=\"knop knop--tekst\" style=\"font-size:.72rem;justify-self:start\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 12a9 9 0 1 0 9-9 9 9 0 0 0-6.4 2.6L3 8\"/><path d=\"M3 3v5h5\"/></svg>Deze versie herstellen</button>\n    </div>";

  /** Zet de canonieke markup in `root` en start het gedrag. */
  function maak(root) {
    if (!root) return null;
    root.innerHTML = HTML;
    const gedrag = global.DecaGedrag;
    if (gedrag) {
      gedrag.opnieuw(META.id, root);
    }
    return root;
  }

  global.DecaVanille = global.DecaVanille || {};
  global.DecaVanille[META.id] = Object.assign({}, META, { html: HTML, maak });
})(window);
