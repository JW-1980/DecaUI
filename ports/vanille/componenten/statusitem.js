/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "statusitem",
  "naam": "Statusitem",
  "categorie": "Statusbalkonderdelen",
  "wat": "Eén item in de statusbalk: pictogram en korte tekst in de kleur van de toon; span, knop (onClick, met aria-haspopup=\"dialog\") of koppeling (href).",
  "props": "icoon, toon (succes, aandacht, kritiek, info, neutraal), titel, live, onClick, uitgeklapt, href, label, stand",
  "standaard": "Toestand vloeit over",
  "accent": null,
  "heeftGedrag": false
};
  const HTML = "<div class=\"statusbalk\" style=\"border-radius:8px;width:100%\">\n      <span class=\"statusitem\"><span class=\"statusitem__stip\"></span>Verbonden</span>\n      <span class=\"statusitem\">laatst bewaard 14:05</span>\n      <span class=\"statusitem statusitem--bezig\"><span class=\"statusitem__stip\"></span>Bezig…</span>\n      <span class=\"statusitem\">v1.0.0</span>\n    </div>";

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
