/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "rapportcontainer",
  "naam": "RapportContainer",
  "categorie": "Documenten en rapporten",
  "wat": "A4-achtige container voor rapporten en afdrukbare overzichten.",
  "props": "titel, ondertitel, voet, breed",
  "standaard": "Leesliniaal",
  "accent": null,
  "heeftGedrag": false
};
  const HTML = "<div class=\"rapport\" style=\"width:100%\">\n      <div class=\"rapport__kop\"><span>Resultatenrekening</span><span>Q1 2026</span></div>\n      <div class=\"rapport__vlak\">\n        <div class=\"regeltabel\">\n          <div class=\"regeltabel__regel\"><span class=\"regeltabel__label\">Omzet</span><span class=\"bedrag\">€ 52.480,50</span></div>\n          <div class=\"regeltabel__regel\"><span class=\"regeltabel__label\">Inkoop</span><span class=\"bedrag bedrag--negatief\">− € 18.420,00</span></div>\n          <div class=\"regeltabel__regel regeltabel__regel--totaal\"><span class=\"regeltabel__label\">Brutomarge</span><span class=\"bedrag\">€ 34.060,50</span></div>\n        </div>\n        <div class=\"veld__hulp\">Gegenereerd uit 128 boekingen · geen handmatige aanpassing.</div>\n      </div>\n    </div>";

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
