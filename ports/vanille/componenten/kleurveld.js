/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "kleurveld",
  "naam": "Kleurveld",
  "categorie": "Formulieren en invoer",
  "wat": "Kleurcode als tekst met de systeemkleurkiezer ervoor; alleen een geldige #rrggbb gaat naar de aanroeper (ronde 4, §12e).",
  "props": "label, waarde, onWijzig, hulptekst, fout, uitleg, disabled, required",
  "standaard": "Rustig kiezer en code",
  "accent": "Met vaste keuzes",
  "heeftGedrag": true
};
  const HTML = "<div class=\"demo demo--vol\">\n      <div class=\"kleurveld\">\n        <label class=\"kleurveld__vak\" style=\"background:#2b3bc4\">\n          <input type=\"color\" value=\"#2b3bc4\" aria-label=\"Kies een kleur\">\n        </label>\n        <span class=\"kleurveld__waarde\" data-waarde>#2B3BC4</span>\n      </div>\n      <div class=\"kleurstaal\" data-stalen>\n        <button type=\"button\" style=\"background:#2b3bc4\" aria-label=\"Kleur #2b3bc4\" aria-pressed=\"true\"></button><button type=\"button\" style=\"background:#0f766e\" aria-label=\"Kleur #0f766e\" aria-pressed=\"false\"></button><button type=\"button\" style=\"background:#b45309\" aria-label=\"Kleur #b45309\" aria-pressed=\"false\"></button><button type=\"button\" style=\"background:#b91c1c\" aria-label=\"Kleur #b91c1c\" aria-pressed=\"false\"></button><button type=\"button\" style=\"background:#6b4fc4\" aria-label=\"Kleur #6b4fc4\" aria-pressed=\"false\"></button><button type=\"button\" style=\"background:#3d4056\" aria-label=\"Kleur #3d4056\" aria-pressed=\"false\"></button>\n      </div>\n    </div>";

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
