/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "veldgroep",
  "naam": "Veldgroep",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "fieldset met legend, hulptekst en groepsfout (VeldFout), beide via aria-describedby; kolommen per containerbreedte.",
  "props": "legenda, verborgenLegenda, beschrijving, fout, kolommen, uitgeschakeld, variant",
  "standaard": "Inklapbare groep",
  "accent": null,
  "heeftGedrag": false
};
  const HTML = "<fieldset class=\"veldgroep veldgroep--2\" style=\"width:100%;border:0;padding:0;margin:0\">\n      <legend class=\"veld__label\" style=\"margin-bottom:.4rem;font-size:.8125rem;font-weight:600\">Periode</legend>\n      <div class=\"veld\"><label class=\"veld__label\" for=\"vg-1\">Van</label><input class=\"invoer\" id=\"vg-1\" value=\"01-01-2026\"></div>\n      <div class=\"veld\"><label class=\"veld__label\" for=\"vg-2\">Tot en met</label><input class=\"invoer\" id=\"vg-2\" value=\"31-03-2026\"></div>\n    </fieldset>";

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
