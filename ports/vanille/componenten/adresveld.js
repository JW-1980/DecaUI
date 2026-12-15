/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "adresveld",
  "naam": "Adresveld",
  "categorie": "Formulieren en invoer",
  "wat": "Samengestelde invoer voor een Nederlands adres: postcode, huisnummer, toevoeging, straat en plaats. Geen eigen postcodevalidatie en geen buitenlandse adreslogica; fouten per deel of voor de groep.",
  "props": "waarde, onWijzig, label, hulptekst, fout, fouten, alleenLezen, uitgeschakeld",
  "standaard": "Live envelopvoorbeeld",
  "accent": null,
  "heeftGedrag": false
};
  const HTML = "<div class=\"adresveld\" style=\"width:100%\">\n      <div class=\"veld adresveld__straat\">\n        <label class=\"veld__label\" for=\"av-straat\">Straat en huisnummer</label>\n        <input class=\"invoer\" id=\"av-straat\" value=\"Oude Boteringestraat 42\">\n      </div>\n      <div class=\"veld\">\n        <label class=\"veld__label\" for=\"av-postcode\">Postcode</label>\n        <input class=\"invoer\" id=\"av-postcode\" value=\"9712 GL\">\n      </div>\n      <div class=\"veld\">\n        <label class=\"veld__label\" for=\"av-plaats\">Plaats</label>\n        <input class=\"invoer\" id=\"av-plaats\" value=\"Groningen\">\n      </div>\n    </div>";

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
