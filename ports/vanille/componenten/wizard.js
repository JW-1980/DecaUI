/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "wizard",
  "naam": "Wizard",
  "categorie": "Meerstapsformulieren",
  "wat": "Omhulsel voor een meerstapsformulier: stapper, voortgang, inhoud en voet. Opent standaard als modaal venster (WizardVenster); weergave=\"ingebed\" alleen voor een gedocumenteerde uitzondering.",
  "props": "stappen, huidig, onKies, vrijKiesbaar, afgerond, variatie, voortgang, voet, weergave, titel, ondertitel, icoon, onSluiten, breedte",
  "standaard": "Panelen schuiven met de richting",
  "accent": "Voltooien met bevestiging",
  "heeftGedrag": true
};
  const HTML = "<div class=\"wizard\" style=\"width:100%\" data-wizard>\n      <ol class=\"stapper\" data-stapper>\n        <li class=\"stapper__stap stapper__stap--actief\"><span class=\"stapper__bol\">1</span>Gegevens</li>\n        <li class=\"stapper__lijn\"></li>\n        <li class=\"stapper__stap\"><span class=\"stapper__bol\">2</span>Bedrag</li>\n        <li class=\"stapper__lijn\"></li>\n        <li class=\"stapper__stap\"><span class=\"stapper__bol\">3</span>Klaar</li>\n      </ol>\n      <div class=\"wizard__vlak\" data-vlak>Stap 1 van 3 · Wie ontvangt de factuur?</div>\n      <div class=\"wizard__voet\">\n        <button class=\"knop knop--tekst\" data-terug disabled><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M19 12H5M11 18l-6-6 6-6\"/></svg>Terug</button>\n        <button class=\"knop knop--primair\" data-verder>Volgende<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 12h14M13 6l6 6-6 6\"/></svg></button>\n      </div>\n    </div>";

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
