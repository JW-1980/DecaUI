/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "invoerraster",
  "naam": "Invoerraster",
  "categorie": "Formulieren en invoer",
  "wat": "Bewerkbare regels in de bestaande Tabel: kolomdefinities kiezen tekst, aantal, bedrag, keuze of alleen tonen. Met toevoegen, verwijderen, fout per cel, lege toestand, laden, fout, alleen-lezen en de kaartvariant op 320 px. Rekent niets zelf; de totaalregel komt uit de rekenkern.",
  "props": "caption, kolommen, regels, onWijzig, onToevoegen, onVerwijderen, fouten, totaal, alleenLezen, uitgeschakeld, laden, fout",
  "standaard": "Focusrij en kolomlicht",
  "accent": null,
  "heeftGedrag": false
};
  const HTML = "<div class=\"invoerraster\" style=\"width:100%\">\n      <div class=\"veld\"><label class=\"veld__label\" for=\"ir-1\">Ordernummer</label><input class=\"invoer\" id=\"ir-1\" value=\"PO-2026-0081\"></div>\n      <div class=\"veld\"><label class=\"veld__label\" for=\"ir-2\">Orderdatum</label><input class=\"invoer\" id=\"ir-2\" value=\"14-03-2026\"></div>\n      <div class=\"veld\"><label class=\"veld__label\" for=\"ir-3\">Leverancier</label><input class=\"invoer\" id=\"ir-3\" value=\"Studio Noord\"></div>\n      <div class=\"veld\"><label class=\"veld__label\" for=\"ir-4\">Kostenplaats</label><input class=\"invoer\" id=\"ir-4\" value=\"Marketing\"></div>\n    </div>";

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
