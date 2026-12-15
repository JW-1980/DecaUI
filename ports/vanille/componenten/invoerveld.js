/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "invoerveld",
  "naam": "Invoerveld",
  "categorie": "Formulieren en invoer",
  "wat": "Tekstveld met label, hulptekst, fout en invoergroep voor voor-/achtervoegsel.",
  "props": "label, hulptekst, fout, voorvoegsel, nasuffix",
  "standaard": "Groeiende onderlijn",
  "accent": "Verloopring bij focus",
  "heeftGedrag": false
};
  const HTML = "<div class=\"demo demo--vol\" style=\"max-width:20rem\">\n      <div class=\"veld\">\n        <label class=\"veld__label\" for=\"iv-rel\">Relatienummer</label>\n        <input class=\"invoer\" id=\"iv-rel\" value=\"REL-2026-0184\">\n        <div class=\"veld__hulp\">U vindt dit nummer op de factuur.</div>\n      </div>\n      <div class=\"veld\">\n        <label class=\"veld__label\" for=\"iv-zoek\">Zoeken</label>\n        <div class=\"veld__omhulsel\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-3.5-3.5\"/></svg><input class=\"invoer invoer--met-icoon\" id=\"iv-zoek\" placeholder=\"Naam of nummer\"></div>\n      </div>\n    </div>";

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
