/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "stapper",
  "naam": "Stapper",
  "categorie": "Meerstapsformulieren",
  "wat": "Stapnavigatie met aria-current, vinkjes en drie varianten.",
  "props": "stappen, huidig, label, onKies, vrijKiesbaar, afgerond, variatie",
  "standaard": "Vloeiende verbindingslijn",
  "accent": null,
  "heeftGedrag": false
};
  const HTML = "<div class=\"demo demo--vol\">\n      <ol class=\"stapper\">\n        <li class=\"stapper__stap stapper__stap--klaar\"><span class=\"stapper__bol\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M20 6 9 17l-5-5\"/></svg></span>Relatie</li>\n        <li class=\"stapper__lijn\"></li>\n        <li class=\"stapper__stap stapper__stap--actief\"><span class=\"stapper__bol\">2</span>Bedrag</li>\n        <li class=\"stapper__lijn\"></li>\n        <li class=\"stapper__stap\"><span class=\"stapper__bol\">3</span>Boeken</li>\n      </ol>\n      <div class=\"veld__hulp\">Stap 2 van 3 · u kunt altijd terug.</div>\n    </div>";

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
