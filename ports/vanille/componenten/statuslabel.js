/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "statuslabel",
  "naam": "Statuslabel",
  "categorie": "Status, meldingen en toestanden",
  "wat": "Label met pictogram, tekst en kleur; kleur is nooit de enige drager. Met onKlik is het hele label een knop met pijltje (aanraakdoel 44 px) die iets opent, zoals de uitleg van de vertrouwensscore (ontwerp design/ontwerp-vertrouwensscore/, besluit operator 02-12-2026); niet samen met verwijderbaar.",
  "props": "toon, icoon, afbreken, live, onKlik, klikLabel, opent",
  "standaard": "Statuswissel",
  "accent": null,
  "heeftGedrag": false
};
  const HTML = "<div class=\"demo demo--vol\">\n      <div class=\"demo__rij\">\n        <span class=\"statuslabel statuslabel--succes\"><span class=\"statuslabel__stip\"></span>Betaald</span>\n        <span class=\"statuslabel statuslabel--aandacht\"><span class=\"statuslabel__stip\"></span>Te beoordelen</span>\n        <span class=\"statuslabel statuslabel--kritiek\"><span class=\"statuslabel__stip\"></span>Achterstallig</span>\n      </div>\n      <div class=\"demo__rij\">\n        <span class=\"statuslabel statuslabel--info\"><span class=\"statuslabel__stip\"></span>In behandeling<span class=\"statuslabel__teller\">3</span></span>\n        <span class=\"statuslabel statuslabel--neutraal\"><span class=\"statuslabel__stip\"></span>Concept</span>\n      </div>\n    </div>";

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
