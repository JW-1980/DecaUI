/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "meer-uitleg",
  "naam": "MeerUitleg",
  "categorie": "Basisbediening",
  "wat": "Eén korte zin met de link ‘meer…’ (Knop variant=\"link\") die de rest ter plaatse uitklapt; ‘minder’ klapt in; aria-expanded/aria-controls (CLAUDE.md §4.14; COMPONENT-STANDAARD-1, 30-11-2026). Tests: packages/ui/src/componenten/MeerUitleg.test.tsx.",
  "props": "kort, meer, meerLabel, minderLabel, grootte (klein, inleiding), standaardOpen, id, dichtInDom (§12e)",
  "standaard": "Pijltje dat meedraait",
  "accent": null,
  "heeftGedrag": true
};
  const HTML = "<div class=\"meer-uitleg\" style=\"width:100%\">\n      <button class=\"meer-uitleg__knop\" aria-expanded=\"false\" aria-controls=\"mu-inhoud\">Waarom deze boeking? <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m6 9 6 6 6-6\"/></svg></button>\n      <div id=\"mu-inhoud\" hidden>\n        De tegenrekening volgt uit de regel in de bankmutatie. DecaUI toont nooit een bedrag zonder herkomst.\n      </div>\n    </div>";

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
