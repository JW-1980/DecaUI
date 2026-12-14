/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "keuzekaarten",
  "naam": "Keuzekaarten",
  "categorie": "Formulieren en invoer",
  "wat": "Radiogroep als kaarten, met fieldset/legend en native radio's.",
  "props": "legenda, naam, keuzes, waarde, onChange, kolommen",
  "standaard": "Vinkje dat zich tekent",
  "accent": "Gekozen kaart naar voren",
  "heeftGedrag": false
};
  const HTML = "<fieldset class=\"keuzekaarten\" style=\"width:100%\">\n      <legend class=\"veld__label\" style=\"margin-bottom:.4rem\">Soort relatie</legend>\n      <label class=\"keuzekaart\">\n        <input type=\"radio\" name=\"kk-soort\" value=\"zakelijk\" checked>\n        <span class=\"keuzerondje\"></span>\n        <span class=\"keuzekaart__tekst\"><b>Zakelijk</b><span>Met btw-nummer en KvK</span></span>\n      </label>\n      <label class=\"keuzekaart\">\n        <input type=\"radio\" name=\"kk-soort\" value=\"particulier\">\n        <span class=\"keuzerondje\"></span>\n        <span class=\"keuzekaart__tekst\"><b>Particulier</b><span>Zonder btw, wel factuur</span></span>\n      </label>\n    </fieldset>";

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
