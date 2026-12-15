/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "bedragveld",
  "naam": "Bedragveld",
  "categorie": "Formulieren en invoer",
  "wat": "Bedrag in NL-notatie met niet-bewerkbaar €; normaliseert een ondubbelzinnige punt bij blur.",
  "props": "waarde, onWijzig, onGelezen, decimalen, valuta",
  "standaard": "Duizendtallen tijdens typen",
  "accent": null,
  "heeftGedrag": true
};
  const HTML = "<div class=\"veld\" style=\"width:100%;max-width:14rem\">\n      <label class=\"veld__label\" for=\"bv-bedrag\">Bedrag</label>\n      <div class=\"veld__omhulsel\">\n        <input class=\"invoer\" id=\"bv-bedrag\" inputmode=\"decimal\" value=\"1.234,56\" style=\"padding-left:1.6rem;text-align:right;padding-right:2.4rem\">\n        <span style=\"position:absolute;left:.65rem;pointer-events:none;color:var(--on-surface-variant);font-size:.85rem\">€</span>\n        <span class=\"veld__eenheid\">EUR</span>\n      </div>\n      <div class=\"veld__hulp\" data-uitleg>Plakken mag: € 1.234,56 of 1,234.56.</div>\n    </div>";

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
