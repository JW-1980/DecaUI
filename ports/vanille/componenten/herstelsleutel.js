/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "herstelsleutel",
  "naam": "HerstelsleutelBlok",
  "categorie": "Meerstapsformulieren",
  "wat": "De herstelsleutel van een werkomgeving op het herstelblad: acht genummerde groepen van vier tekens en een gemarkeerde controlegroep, drie per regel (VINGERAFDRUK-1j). Toont alleen; met herstelsleutelGroepen. Gebruikt in het venster Herstelblad bewaren van Apparaten en versleuteling.",
  "props": "waarde, label, groepWoord, controleWoord, className",
  "standaard": "Rustig met focusrand",
  "accent": "Groep onder de aanwijzer",
  "heeftGedrag": false
};
  const HTML = "<div class=\"demo demo--vol\">\n      <div class=\"herstelsleutel\">\n        <span>7F2A</span><span>K9QX</span><span>3M4B</span><span>R8TD</span>\n      </div>\n      <div class=\"demo__rij\">\n        <button class=\"knop knop--secundair\" style=\"font-size:.72rem;min-height:2.2rem\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"9\" y=\"9\" width=\"12\" height=\"12\" rx=\"2\"/><path d=\"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1\"/></svg>Kopiëren</button>\n        <span class=\"veld__hulp\">Bewaar deze sleutel buiten deze telefoon.</span>\n      </div>\n    </div>";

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
