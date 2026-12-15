/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "briefdocument",
  "naam": "BriefDocument",
  "categorie": "Documenten en rapporten",
  "wat": "Brief of memo met afzender, geadresseerde, datum en body.",
  "props": "afzender, geadresseerde, datum, onderwerp, logo, voet",
  "standaard": "Verzenden vraagt bevestiging",
  "accent": null,
  "heeftGedrag": false
};
  const HTML = "<div class=\"document\" style=\"width:100%\">\n      <div class=\"document__watermerk\">CONCEPT</div>\n      <div class=\"document__kop\">\n        <div>\n          <div class=\"document__afzender\">Studio Noord</div>\n          <div style=\"font-size:.62rem;color:#6a6c7c\">Oude Boteringestraat 42 · Groningen</div>\n        </div>\n        <div class=\"document__meta\">14-03-2026<br>2026-0412</div>\n      </div>\n      <div class=\"document__titel\">Aanmaning openstaande factuur</div>\n      <p class=\"document__alinea\">Beste heer De Vries,</p>\n      <p class=\"document__alinea\">Op 28 februari is factuur 2026-0398 vervallen. Wij verzoeken u het bedrag van € 84,50 binnen veertien dagen te voldoen.</p>\n      <p class=\"document__alinea\">Met vriendelijke groet,<br>Studio Noord</p>\n    </div>";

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
