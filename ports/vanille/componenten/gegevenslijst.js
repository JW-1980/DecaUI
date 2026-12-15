/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "gegevenslijst",
  "naam": "Gegevenslijst",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Sleutel-waardelijst met echte dl/dt/dd; per regel optioneel een Statuslabel en een actie; lege waarde als streepje met spraaktekst (VERVOLG-30-11-2). Gebruikt in Wat de app las (web en mobiel).",
  "props": "items (sleutel, term, waarde, leeg, bedrag, status, actie als element of { label, onKlik }), variant (standaard/dicht), uitlijning, scheiding, kolommen, totaal, laden, label, legeTekst",
  "standaard": "Meer tonen",
  "accent": null,
  "heeftGedrag": false
};
  const HTML = "<div class=\"gegevenslijst\" style=\"width:100%\">\n      <div class=\"gegevenslijst__rij\"><span class=\"gegevenslijst__label\">Factuurnummer</span><span class=\"gegevenslijst__waarde\">2026-0412</span></div>\n      <div class=\"gegevenslijst__rij\"><span class=\"gegevenslijst__label\">Relatie</span><span class=\"gegevenslijst__waarde\">Bakkerij De Vries</span></div>\n      <div class=\"gegevenslijst__rij\"><span class=\"gegevenslijst__label\">Vervaldatum</span><span class=\"gegevenslijst__waarde\">31-03-2026</span></div>\n      <div class=\"gegevenslijst__rij\"><span class=\"gegevenslijst__label\">Openstaand</span><span class=\"gegevenslijst__waarde bedrag\">€ 84,50</span></div>\n    </div>";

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
