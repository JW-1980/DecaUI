/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "formulierwerkvlak",
  "naam": "Formulierwerkvlak / FormulierSectie",
  "categorie": "Basisbediening",
  "wat": "Werkvlak van een gewoon invoerformulier (geen wizard, geen venster): wit vlak met rand, accentbalk links, getinte kopband met icoontegel, secties in twee kolommen en een vaste actiebalk. De sectie met focus krijgt een lichte tint.",
  "props": "titel, omschrijving, icoon, kopActies, onSubmit, noValidate, links, rechts, uitleg, bezig; sectie: titel, uitleg, kolommen",
  "standaard": "Sectie met focus tint zacht",
  "accent": null,
  "heeftGedrag": false
};
  const HTML = "<div class=\"werkvlak\" style=\"width:100%\">\n      <div class=\"werkvlak__kop\"><div class=\"werkvlak__titel\">Nieuwe relatie</div><div class=\"veld__hulp\">Twee velden zijn verplicht.</div></div>\n      <div class=\"veld\">\n        <label class=\"veld__label veld__label--verplicht\" for=\"fw-naam\">Naam</label>\n        <input class=\"invoer\" id=\"fw-naam\" placeholder=\"Bijv. Studio Noord\">\n      </div>\n      <div class=\"veld\">\n        <label class=\"veld__label\" for=\"fw-mail\">E-mail</label>\n        <input class=\"invoer\" id=\"fw-mail\" type=\"email\" placeholder=\"naam@voorbeeld.nl\">\n      </div>\n    </div>";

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
