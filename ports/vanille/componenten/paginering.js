/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "paginering",
  "naam": "Paginering",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Eén pagineringsbalk: Vorige, teller, Volgende, optioneel pagina-grootte.",
  "props": "pagina, aantalPaginas, onPagina, tekst, samenvatting, grootte, groottes",
  "standaard": "Verschuivende pil",
  "accent": null,
  "heeftGedrag": true
};
  const HTML = "<div class=\"demo demo--vol\">\n      <div class=\"paginering\" data-pager role=\"navigation\" aria-label=\"Paginering\">\n        <button data-stap=\"-1\" aria-label=\"Vorige pagina\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m15 6-6 6 6 6\"/></svg></button>\n        <button data-pagina=\"1\" aria-current=\"page\">1</button><button data-pagina=\"2\" aria-current=\"false\">2</button><button data-pagina=\"3\" aria-current=\"false\">3</button><button data-pagina=\"4\" aria-current=\"false\">4</button><button data-pagina=\"5\" aria-current=\"false\">5</button>\n        <button data-stap=\"1\" aria-label=\"Volgende pagina\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m9 6 6 6-6 6\"/></svg></button>\n      </div>\n      <div class=\"veld__hulp\" data-paginakop>Pagina 1 van 5 · 24 rijen</div>\n    </div>";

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
