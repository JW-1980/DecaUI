/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "dialoog",
  "naam": "Dialoog",
  "categorie": "Vensters en context",
  "wat": "Modaal venster op Radix met focusval, Esc en focusherstel; variant kiest venster, zijpaneel of de lade die van onderen omhoog schuift.",
  "props": "open, onOpenChange, titel, ondertitel, voet, formaat, variant, focusOpTitel",
  "standaard": "Schalen vanuit de knop",
  "accent": "Gestapelde vensters",
  "heeftGedrag": true
};
  const HTML = "<div class=\"demo demo--vol\">\n      <button class=\"knop knop--secundair\" data-open><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M15 3h6v6M10 14 21 3M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6\"/></svg>Venster openen</button>\n      <dialog class=\"dialoog\" data-dlg aria-labelledby=\"dl-titel\">\n        <div class=\"dialoog__vlak\">\n          <div class=\"dialoog__kop\">\n            <div>\n              <div class=\"dialoog__titel\" id=\"dl-titel\">Boeking vastleggen</div>\n              <div class=\"veld__hulp\">De mutatie wordt aan grootboek 4400 gekoppeld.</div>\n            </div>\n            <button class=\"sluitknop\" data-sluit aria-label=\"Sluiten\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M18 6 6 18M6 6l12 12\"/></svg></button>\n          </div>\n          <div class=\"veld\">\n            <label class=\"veld__label\" for=\"dl-rel\">Relatie</label>\n            <input class=\"invoer\" id=\"dl-rel\" value=\"Bakkerij De Vries\">\n          </div>\n          <div class=\"dialoog__voet\">\n            <button class=\"knop knop--tekst\" data-sluit>Annuleren</button>\n            <button class=\"knop knop--primair\" data-sluit>Boeken</button>\n          </div>\n        </div>\n      </dialog>\n    </div>";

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
