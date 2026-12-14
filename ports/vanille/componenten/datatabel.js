/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "datatabel",
  "naam": "DataTabel",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Volledig geconfigureerde rapporttabel: kolomkeuze, sorteren, filters, paginering, zebra.",
  "props": "titel, kolommen, rijen, instellingen, onWijzig",
  "standaard": "Selectie met lopende som",
  "accent": null,
  "heeftGedrag": false
};
  const HTML = "<div class=\"tabelscroller\" style=\"width:100%\">\n      <table class=\"tabel tabel--zebra\">\n        <thead><tr><th>Mutatie</th><th>Status</th><th class=\"num\">Bedrag</th><th></th></tr></thead>\n        <tbody>\n          <tr><td>2026-0412 · Bakkerij</td><td><span class=\"statuslabel statuslabel--succes\"><span class=\"statuslabel__stip\"></span>Betaald</span></td><td class=\"num\">€ 84,50</td><td><button class=\"knop knop--tekst\" style=\"font-size:.72rem;min-height:1.8rem\">Open</button></td></tr>\n          <tr><td>2026-0413 · Studio Noord</td><td><span class=\"statuslabel statuslabel--aandacht\"><span class=\"statuslabel__stip\"></span>Open</span></td><td class=\"num\">€ 1.250,00</td><td><button class=\"knop knop--tekst\" style=\"font-size:.72rem;min-height:1.8rem\">Open</button></td></tr>\n          <tr><td>2026-0414 · Van Zant</td><td><span class=\"statuslabel statuslabel--kritiek\"><span class=\"statuslabel__stip\"></span>Achterstallig</span></td><td class=\"num\">€ 2.180,00</td><td><button class=\"knop knop--tekst\" style=\"font-size:.72rem;min-height:1.8rem\">Open</button></td></tr>\n        </tbody>\n      </table>\n    </div>";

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
