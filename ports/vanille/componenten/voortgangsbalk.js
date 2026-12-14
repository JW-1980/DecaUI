/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "voortgangsbalk",
  "naam": "Voortgangsbalk",
  "categorie": "Meerstapsformulieren",
  "wat": "Voortgang met role=progressbar; onbepaald zonder totaal.",
  "props": "label, percentage, waardetekst, grootte, streepjes, toon",
  "standaard": "Aandacht bij bijna vol",
  "accent": null,
  "heeftGedrag": true
};
  const HTML = "<div class=\"demo demo--vol\" style=\"max-width:20rem\">\n      <div class=\"voortgang\">\n        <div class=\"voortgang__kop\"><span>Bestand verwerken</span><span data-pct>40%</span></div>\n        <div class=\"voortgang__spoor\"><div class=\"voortgang__vulling\" data-vulling style=\"width:40%\"></div></div>\n      </div>\n      <div class=\"voortgang\">\n        <div class=\"voortgang__kop\"><span>Controle</span><span>Klaar</span></div>\n        <div class=\"voortgang__spoor\"><div class=\"voortgang__vulling voortgang__vulling--succes\" style=\"width:100%\"></div></div>\n      </div>\n      <button class=\"knop knop--secundair\" style=\"font-size:.72rem;min-height:2.2rem\" data-verder><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 5v14M5 12h14\"/></svg>10% erbij</button>\n    </div>";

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
