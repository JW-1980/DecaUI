/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "actiedialoog",
  "naam": "Actiedialoog",
  "categorie": "Vensters en context",
  "wat": "Dialoog voor één handeling (bevestigen of bewaren) op Dialoog: Annuleren en een primaire of gevaar-knop; tijdens bezig knoppen uit en niet te sluiten; fout als Melding (kritiek, of aandacht bij een weigering). Een promise uit onBevestig laat de dialoog zelf bezig en fout beheren (COMPONENT-STANDAARD-1, 30-11-2026). Tests: packages/ui/src/componenten/Actiedialoog.test.tsx.",
  "props": "open, titel, tekst, bevestigLabel, annuleerLabel, bevestigIcoon, gevaar, kanBevestigen, onBevestig, onSluit, onKlaar, bezig, fout, foutTitel, foutTekst, children",
  "standaard": "Venster uit zijn knop",
  "accent": null,
  "heeftGedrag": true
};
  const HTML = "<div class=\"demo demo--vol\">\n      <button class=\"knop knop--gevaar\" data-open><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M18 6 6 18M6 6l12 12\"/></svg>Mutatie verwijderen</button>\n      <dialog class=\"dialoog\" data-dlg aria-labelledby=\"ad-titel\">\n        <div class=\"dialoog__vlak actiedialoog__vlak\">\n          <div class=\"dialoog__kop\">\n            <div class=\"dialoog__titel\" id=\"ad-titel\">Mutatie 2026-0412 verwijderen?</div>\n            <button class=\"sluitknop\" data-sluit aria-label=\"Sluiten\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M18 6 6 18M6 6l12 12\"/></svg></button>\n          </div>\n          <ul class=\"actiedialoog__lijst\">\n            <li>De boeking verdwijnt uit grootboek 4400.</li>\n            <li>De koppeling met de bankmutatie wordt verbroken.</li>\n            <li>U kunt dit binnen 30 dagen ongedaan maken.</li>\n          </ul>\n          <div class=\"dialoog__voet\">\n            <button class=\"knop knop--tekst\" data-sluit>Annuleren</button>\n            <button class=\"knop knop--gevaar\" data-sluit>Verwijderen</button>\n          </div>\n        </div>\n      </dialog>\n    </div>";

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
