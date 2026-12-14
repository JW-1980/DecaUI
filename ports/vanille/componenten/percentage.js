/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "percentage",
  "naam": "Percentage",
  "categorie": "Weergave van getallen",
  "wat": "Percentage met komma, duizendtallen en procentteken; verwijdert eindnullen.",
  "props": "waarde, decimalen",
  "standaard": "Met minibalk",
  "accent": null,
  "heeftGedrag": false
};
  const HTML = "<div class=\"demo demo--vol\">\n      <div class=\"demo__rij\" style=\"gap:1.4rem\">\n        <span class=\"percentage percentage--op\">+4,2%</span>\n        <span class=\"percentage percentage--neer\">−1,8%</span>\n        <span class=\"percentage\">0,0%</span>\n      </div>\n      <div class=\"veld__hulp\">Kleur volgt de richting, niet de waarde: dalen is niet automatisch fout.</div>\n    </div>";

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
