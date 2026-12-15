/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "uitklapper",
  "naam": "Uitklapper",
  "categorie": "Basisbediening",
  "wat": "Uitklapkop met het paneel eronder, gecontroleerd (open, onOpenChange) of ongecontroleerd (standaardOpen), optioneel als Kaart; een dicht paneel staat niet in de pagina (COMPONENT-STANDAARD-1, 30-11-2026). Tests: packages/ui/src/componenten/Uitklapper.test.tsx.",
  "props": "titel, meta, open, onOpenChange, standaardOpen, kopNiveau, alsKaart, paneelId, dichtInDom (§12e)",
  "standaard": "Zachte hoogte",
  "accent": null,
  "heeftGedrag": true
};
  const HTML = "<div style=\"display:grid;gap:.4rem;width:100%\">\n      <div class=\"uitklapper\">\n        <button class=\"uitklapper__kop\" aria-expanded=\"true\">Kenmerken <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m6 9 6 6 6-6\"/></svg></button>\n        <div class=\"uitklapper__vlak\"><div><div class=\"uitklapper__inhoud\">Project, kostendrager en btw-code zijn gezet.</div></div></div>\n      </div>\n      <div class=\"uitklapper\">\n        <button class=\"uitklapper__kop\" aria-expanded=\"false\">Bijlagen (1) <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m6 9 6 6 6-6\"/></svg></button>\n        <div class=\"uitklapper__vlak\"><div><div class=\"uitklapper__inhoud\">factuur-2026-0412.pdf · 84 kB</div></div></div>\n      </div>\n    </div>";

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
