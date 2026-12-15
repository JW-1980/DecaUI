/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "tabelhulp",
  "naam": "SorteerKop / TabelWerkbalk / TabelGeenResultaat",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Sorteerbare kop met aria-sort, filterpaneel en afdrukken, lege filtertoestand.",
  "props": "richting, onSorteer, filters, actieveFilters, afdrukken, acties",
  "standaard": "Sorteerkop in drie standen",
  "accent": null,
  "heeftGedrag": true
};
  const HTML = "<div class=\"demo demo--vol\">\n      <div class=\"tabelhulp\">\n        <div class=\"tabelhulp__filters\">\n          <button class=\"filterchip\" aria-pressed=\"true\" data-filter>Alles</button>\n          <button class=\"filterchip\" aria-pressed=\"false\" data-filter>Openstaand</button>\n          <button class=\"filterchip\" aria-pressed=\"false\" data-filter>Betaald</button>\n        </div>\n        <span data-telling>24 rijen</span>\n      </div>\n      <div class=\"demo__rij\">\n        <button class=\"knop knop--secundair\" style=\"min-height:2.2rem;font-size:.75rem\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M12 15V3M7 10l5 5 5-5\"/></svg>Exporteren</button>\n        <button class=\"knop knop--tekst\" style=\"font-size:.75rem\">Kolommen</button>\n      </div>\n    </div>";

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
