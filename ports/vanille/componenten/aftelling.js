/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "aftelling",
  "naam": "Aftelling",
  "categorie": "Meerstapsformulieren",
  "wat": "Telt zelf af tot een eindtijd: Nog mm:ss geldig met een aflopende balk (Voortgangsbalk). Rekent op de klok, stopt na verlopen en bij verwijderen, roept onVerlopen één keer aan en meldt zich bij een schermlezer alleen bij nog één minuut en bij verlopen (aria-live=\"polite\").",
  "props": "tot (Date), onVerlopen, label, duur, className; hulpfunctie formatAftelling",
  "standaard": "Laatste minuut in aandacht",
  "accent": null,
  "heeftGedrag": true
};
  const HTML = "<div class=\"demo demo--vol\">\n      <div class=\"aftelling\" data-aftelling>\n        <span class=\"aftelling__deel\"><span class=\"aftelling__getal\" data-deel=\"u\">00</span><span class=\"aftelling__label\">uur</span></span>\n        <span class=\"aftelling__scheiding\">:</span>\n        <span class=\"aftelling__deel\"><span class=\"aftelling__getal\" data-deel=\"m\">15</span><span class=\"aftelling__label\">min</span></span>\n        <span class=\"aftelling__scheiding\">:</span>\n        <span class=\"aftelling__deel\"><span class=\"aftelling__getal\" data-deel=\"s\">00</span><span class=\"aftelling__label\">sec</span></span>\n      </div>\n      <div class=\"demo__rij\">\n        <button class=\"knop knop--secundair\" style=\"font-size:.72rem;min-height:2.2rem\" data-start><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/></svg>Start 15 seconden</button>\n        <span class=\"veld__hulp\">Daarna stopt de beweging.</span>\n      </div>\n    </div>";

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
