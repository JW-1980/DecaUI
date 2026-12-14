/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "bannerkaart",
  "naam": "BannerKaart",
  "categorie": "AI en begeleiding",
  "wat": "Advertentiekaart met plaatshouderbeeld, actie en uitleg.",
  "props": "id, label, titel, afbeelding, actie*, uitleg, onDismiss",
  "standaard": "Uitleg die openvouwt",
  "accent": null,
  "heeftGedrag": false
};
  const HTML = "<div class=\"bannerkaart\" style=\"width:100%\">\n      <span class=\"chip d-chip d-chip--merk\" style=\"align-self:start\">Nieuw</span>\n      <div class=\"bannerkaart__titel\">Btw-aangifte in één keer</div>\n      <div class=\"bannerkaart__tekst\">DecaUI vult de aangifte voor uit uw boekingen en laat zien waar het bedrag vandaan komt.</div>\n      <div><button class=\"knop knop--primair\" style=\"min-height:2.3rem;font-size:.76rem\">Zo werkt het</button></div>\n    </div>";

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
