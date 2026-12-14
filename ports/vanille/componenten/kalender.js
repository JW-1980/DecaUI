/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "kalender",
  "naam": "Kalender",
  "categorie": "Formulieren en invoer",
  "wat": "Maandraster met roosternavigatie (pijltjes, Home/End, Page Up/Down, Shift voor een jaar), één tabstop, aria-selected, aria-current=\"date\", grenzen met aria-disabled, termijnen in de toegankelijke naam. Variant Gekozen dag groeit in.",
  "props": "waarde, onKies, min, max, termijnen, weeknummers, vandaag, autoFocus",
  "standaard": "Gekozen dag groeit in",
  "accent": "Maand schuift in de bladerrichting",
  "heeftGedrag": true
};
  const HTML = "<div class=\"kalender\" data-kalender></div>";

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
