/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "selectievakje",
  "naam": "Selectievakje",
  "categorie": "Formulieren en invoer",
  "wat": "Echt <input type=\"checkbox\"> met label als 44px-klikzone, hulptekst, fout en onbepaalde stand; SelectievakjeGroep met Alles selecteren en telling. Variant Tekenend vinkje.",
  "props": "label, beschrijving, fout, onbepaald, labelZichtbaar; groep: legenda, opties, waarden, onWijzig, alles",
  "standaard": "Tekenend vinkje",
  "accent": null,
  "heeftGedrag": true
};
  const HTML = "<div style=\"display:grid;gap:.45rem;width:100%\">\n      <label class=\"selectievakje\"><input type=\"checkbox\" data-alles checked><span class=\"selectievakje__tekst\"><b>Alle mutaties</b><small>3 van 3 geselecteerd</small></span></label>\n      <div style=\"display:grid;gap:.35rem;padding-left:1.6rem\">\n        <label class=\"selectievakje\"><input type=\"checkbox\" data-kind checked>2026-0412 · Bakkerij De Vries</label>\n        <label class=\"selectievakje\"><input type=\"checkbox\" data-kind checked>2026-0413 · Studio Noord</label>\n        <label class=\"selectievakje\"><input type=\"checkbox\" data-kind checked>2026-0414 · Kantoor van Zant</label>\n      </div>\n    </div>";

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
