/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "kbd",
  "naam": "Kbd",
  "categorie": "Basisbediening",
  "wat": "Toets of sneltoets als semantisch <kbd> (KBD-1, 30-11-2026); voor het commandopalet, het overzicht van sneltoetsen, de bovenbalk en het menu Bestand. Tests: packages/ui/src/componenten/Kbd.test.tsx.",
  "props": "grootte (sm, md), variant (toets, tekst), aria-hidden, className",
  "standaard": "Rustige toets",
  "accent": null,
  "heeftGedrag": false
};
  const HTML = "<div class=\"demo\">\n      <div class=\"demo__rij\"><span class=\"kbd\">⌘</span><span class=\"kbd\">K</span><span class=\"aantal\" style=\"color:var(--on-surface-variant);font-size:.75rem\">Commandopalet</span></div>\n      <div class=\"demo__rij\"><span class=\"kbd kbd--groot\">⌘</span><span class=\"kbd kbd--groot\">↵</span><span class=\"aantal\" style=\"color:var(--on-surface-variant);font-size:.75rem\">Boeken en sluiten</span></div>\n      <div class=\"demo__rij\"><span class=\"kbd\">Esc</span><span class=\"aantal\" style=\"color:var(--on-surface-variant);font-size:.75rem\">Sluiten</span></div>\n    </div>";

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
