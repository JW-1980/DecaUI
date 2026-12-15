/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "lijstregel",
  "naam": "Lijstregel",
  "categorie": "Formulieren en invoer",
  "wat": "Eén regel in een kaartlijst: label (met optionele subtekst) links, statuslabel of getal rechts, scheidingslijn tussen regels en optioneel een voortgangsbalk. Voor de werkomgevingsdashboards (ONTWERP-CIJFERVELD-B). Rekent niets.",
  "props": "label, subtekst, getal, badge (toon, tekst), voortgang, voortgangLabel, element",
  "standaard": null,
  "accent": null,
  "heeftGedrag": false
};
  const HTML = "<div style=\"width:100%\">\n      \n        <button class=\"lijstregel\">\n          <span class=\"lijstregel__bol\">BD</span>\n          <span class=\"lijstregel__tekst\"><b>Bakkerij De Vries</b><span>14 maart · 4400</span></span>\n          <span class=\"lijstregel__waarde\">− € 84,50</span>\n        </button>\n        <button class=\"lijstregel\">\n          <span class=\"lijstregel__bol\">SN</span>\n          <span class=\"lijstregel__tekst\"><b>Studio Noord</b><span>13 maart · 4700</span></span>\n          <span class=\"lijstregel__waarde\">− € 1.250,00</span>\n        </button>\n        <button class=\"lijstregel\">\n          <span class=\"lijstregel__bol\">GG</span>\n          <span class=\"lijstregel__tekst\"><b>Gemeente Groningen</b><span>12 maart · 8100</span></span>\n          <span class=\"lijstregel__waarde\">− € 312,40</span>\n        </button>\n    </div>";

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
