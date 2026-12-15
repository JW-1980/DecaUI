/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "kleurkiezer",
  "naam": "KleurKiezer",
  "categorie": "Visualisatie en indeling",
  "wat": "Kleur per reeks of segment, met contrastmeting en eerlijke waarschuwing.",
  "props": "items, kleuren, onWijzig",
  "standaard": "Contrast dat meerekent",
  "accent": null,
  "heeftGedrag": true
};
  const HTML = "<div class=\"kleurkiezer\" style=\"width:100%\">\n      <div class=\"kleurkiezer__rij\"><input type=\"color\" value=\"#2b3bc4\" data-kleur=\"1\" aria-label=\"Kleur reeks 1\"><span>Reeks 1</span><span class=\"kleurkiezer__contrast\" data-contrast=\"1\"></span></div>\n      <div class=\"kleurkiezer__rij\"><input type=\"color\" value=\"#0f766e\" data-kleur=\"2\" aria-label=\"Kleur reeks 2\"><span>Reeks 2</span><span class=\"kleurkiezer__contrast\" data-contrast=\"2\"></span></div>\n      <div class=\"kleurkiezer__rij\"><input type=\"color\" value=\"#d97706\" data-kleur=\"3\" aria-label=\"Kleur reeks 3\"><span>Reeks 3</span><span class=\"kleurkiezer__contrast\" data-contrast=\"3\"></span></div>\n      <div class=\"grafiek__legenda\" style=\"margin-top:.2rem\"><div><i style=\"background:#2b3bc4\"></i>Omzet</div><div><i style=\"background:#0f766e\"></i>Kosten</div><div><i style=\"background:#d97706\"></i>Marge</div></div>\n    </div>";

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
