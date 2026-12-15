/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "sectiekop-met-acties",
  "naam": "Sectiekop",
  "categorie": "Basisbediening",
  "wat": "Kop van een sectie binnen een pagina: titel in een echt kopniveau links, acties of status rechts; op een smal scherm lopen de acties door en breekt een lange titel af (COMPONENT-STANDAARD-1, 30-11-2026). Tests: packages/ui/src/componenten/MeerUitleg.test.tsx (samen met MeerUitleg).",
  "props": "titel, kopNiveau (2, 3, 4), acties, id",
  "standaard": "Inklapbare sectie",
  "accent": null,
  "heeftGedrag": false
};
  const HTML = "<div class=\"sectiekop\" style=\"width:100%\">\n      <div class=\"sectiekop__titel\">Recente boekingen <span class=\"statuslabel statuslabel--neutraal\">24</span></div>\n      <div class=\"sectiekop__acties\">\n        <button class=\"knop knop--tekst\" style=\"font-size:.78rem\">Alles bekijken <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 12h14M13 6l6 6-6 6\"/></svg></button>\n      </div>\n    </div>";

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
