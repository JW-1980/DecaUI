/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "aantal",
  "naam": "Aantal",
  "categorie": "Weergave van getallen",
  "wat": "Aantal in NL-notatie met duizendtallen; rondt nooit af.",
  "props": "waarde, decimalen",
  "standaard": "Plus één",
  "accent": null,
  "heeftGedrag": false
};
  const HTML = "<div class=\"demo demo--vol\">\n      <div class=\"demo__rij\" style=\"gap:1.2rem\">\n        <span class=\"aantal\" style=\"font-size:1.25rem\">12<span class=\"aantal__eenheid\">stuks</span></span>\n        <span class=\"aantal\">1.284<span class=\"aantal__eenheid\">mutaties</span></span>\n      </div>\n      <div class=\"veld__hulp\">Eenheid met vaste spatie, ook voor de schermlezer.</div>\n    </div>";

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
