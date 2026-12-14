/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "grafiek",
  "naam": "Grafiek",
  "categorie": "Visualisatie en indeling",
  "wat": "Staaf-, lijn-, taart- of metergrafiek met tekstalternatief.",
  "props": "soort, gegevens, titel, eenheid, kleuren, beweging, hoogte, meterMaximum, onKies, band (gevuld vlak tussen twee reeksen, LIQ90-BAND)",
  "standaard": "Groeiende staven",
  "accent": null,
  "heeftGedrag": false
};
  const HTML = "<div class=\"grafiek\">\n        <div class=\"grafiek__vlak\" role=\"img\" aria-label=\"Omzet per maand: oktober 34, november 58, december 42, januari 71, februari 48, maart 84 duizend euro\">\n          <div class=\"grafiek__staaf grafiek__staaf--zacht\" style=\"--waarde:40.476190476190474\"></div><div class=\"grafiek__staaf grafiek__staaf--zacht\" style=\"--waarde:69.04761904761905\"></div><div class=\"grafiek__staaf grafiek__staaf--zacht\" style=\"--waarde:50\"></div><div class=\"grafiek__staaf grafiek__staaf--zacht\" style=\"--waarde:84.52380952380952\"></div><div class=\"grafiek__staaf grafiek__staaf--zacht\" style=\"--waarde:57.14285714285714\"></div><div class=\"grafiek__staaf\" style=\"--waarde:100\"></div>\n        </div>\n        <div class=\"grafiek__labels\"><span>okt</span><span>nov</span><span>dec</span><span>jan</span><span>feb</span><span>mrt</span></div>\n        <div class=\"veld__hulp\">Omzet in duizenden euro's · maart is de lopende maand.</div>\n      </div>";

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
