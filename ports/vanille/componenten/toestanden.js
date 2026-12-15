/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "toestanden",
  "naam": "LegeToestand / Skelet / Laden / LaadSkelet",
  "categorie": "Status, meldingen en toestanden",
  "wat": "De vaste schermtoestanden: leeg met actie, laden met skelet, live-regio en een kant-en-klare laadtoestand.",
  "props": "icoon, titel, actie, niveau; className; label; regels",
  "standaard": "Skelet naar inhoud",
  "accent": "Gelukt",
  "heeftGedrag": false
};
  const HTML = "<div class=\"demo demo--vol\">\n      <div class=\"leegte\">\n        <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z\"/><path d=\"M14 3v5h5M9 13h6M9 17h4\"/></svg>\n        <b>Nog geen mutaties</b>\n        <span>Zodra er iets binnenkomt, ziet u het hier.</span>\n      </div>\n      <div class=\"kaart\" style=\"display:grid;gap:.45rem\">\n        <div class=\"skelet skelet--titel\"></div>\n        <div class=\"skelet skelet--regel\"></div>\n        <div class=\"skelet skelet--regel skelet--stil\" style=\"width:80%\"></div>\n        <div class=\"skelet skelet--vlak skelet--stil\"></div>\n      </div>\n      <div class=\"melding melding--kritiek\">\n        <span class=\"melding__icoon\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M10.3 3.9 2 18a2 2 0 0 0 1.7 3h16.6A2 2 0 0 0 22 18L13.7 3.9a2 2 0 0 0-3.4 0Z\"/><path d=\"M12 9v4M12 17h.01\"/></svg></span>\n        <span class=\"melding__tekst\"><b>Kon niet laden</b>Controleer de verbinding en probeer opnieuw.</span>\n      </div>\n    </div>";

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
