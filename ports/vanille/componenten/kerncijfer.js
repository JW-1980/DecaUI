/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "kerncijfer",
  "naam": "Kerncijfer / Kerncijfers",
  "categorie": "Meerstapsformulieren",
  "wat": "Eén getal dat telt, met label, verandering en een korte lijn; een rij van vier voor het dashboard en de bovenkant van lijsten. Rekent niets uit: het getal komt van de rekenkern.",
  "props": "label, icoon, waarde, context, trend (tekst, richting, beoordeling), reeks, href, formaat (tegel/hero), onder, niveau",
  "standaard": "Tegels die optillen",
  "accent": "Uitgelichte tegel",
  "heeftGedrag": false
};
  const HTML = "<div class=\"demo demo--vol\">\n      <div class=\"kerncijfer\">\n        <span class=\"kerncijfer__label\">Omzet dit kwartaal</span>\n        <span class=\"kerncijfer__waarde\">€ 52.480,50</span>\n        <span class=\"kerncijfer__rij\"><span class=\"percentage percentage--op\">+12,4%</span> t.o.v. vorig kwartaal</span>\n      </div>\n      <div class=\"kerncijfers\" style=\"margin-top:.4rem\">\n        <div class=\"kerncijfer\"><span class=\"kerncijfer__label\">Openstaand</span><span class=\"kerncijfer__waarde\" style=\"font-size:1.2rem\">€ 8.240,00</span></div>\n        <div class=\"kerncijfer\"><span class=\"kerncijfer__label\">Mutaties</span><span class=\"kerncijfer__waarde\" style=\"font-size:1.2rem\">128</span></div>\n      </div>\n    </div>";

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
