/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "datumbereik",
  "naam": "Datumbereik",
  "categorie": "Formulieren en invoer",
  "wat": "Twee vrije datums (van en tot en met) met één controle dat de einddatum niet vóór de begindatum ligt; de fout staat bij het tweede veld. Voorinstellingen komen als volledige { van, tot }-paren van de aanroeper.",
  "props": "van, tot, onWijzig, label, vanLabel, totLabel, min, max, voorinstellingen, hulptekst, fout, uitgeschakeld",
  "standaard": "Dagenteller met periode in woorden",
  "accent": null,
  "heeftGedrag": false
};
  const HTML = "<div style=\"display:grid;gap:.45rem;width:100%\">\n      <div class=\"datumbereik\">\n        <input class=\"invoer\" type=\"text\" placeholder=\"01-01-2026\" value=\"01-01-2026\" aria-label=\"Vanaf\">\n        <span class=\"datumbereik__tot\">tot</span>\n        <input class=\"invoer\" type=\"text\" placeholder=\"31-03-2026\" value=\"31-03-2026\" aria-label=\"Tot en met\">\n      </div>\n      <div class=\"demo__rij\">\n        <button class=\"knop knop--tekst\" style=\"font-size:.72rem\">Deze maand</button>\n        <button class=\"knop knop--tekst\" style=\"font-size:.72rem\">Dit kwartaal</button>\n        <button class=\"knop knop--tekst\" style=\"font-size:.72rem\">Dit jaar</button>\n      </div>\n    </div>";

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
