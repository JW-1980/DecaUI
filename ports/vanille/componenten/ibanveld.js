/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "ibanveld",
  "naam": "IbanVeld / IbanWeergave",
  "categorie": "Formulieren en invoer",
  "wat": "IBAN-invoer die spaties en kleine letters toestaat en bij het verlaten in groepen van vier zet; het veld toont zelf geen fout, de aanroeper geeft ibanFout(waarde) als fout (Nederlandse tekst per reden uit IBAN_FOUTTEKSTEN, of eigen teksten). Alleen een voorcontrole: de kern controleert opnieuw. IbanWeergave toont een IBAN in groepen die niet afbreken (COMPONENT-STANDAARD-1, 30-11-2026). Tests: packages/ui/src/componenten/IbanVeld.test.tsx.",
  "props": "waarde, onWaarde, alle Invoerveld-props; ibanFout(invoer, teksten?); IbanWeergave iban",
  "standaard": "Plakken en opschonen",
  "accent": "Vergelijken met de administratie",
  "heeftGedrag": false
};
  const HTML = "<div class=\"demo demo--vol\">\n      <div class=\"veld\" style=\"max-width:22rem\">\n        <label class=\"veld__label\" for=\"ib-in\">IBAN</label>\n        <input class=\"invoer\" id=\"ib-in\" style=\"font-family:var(--d-mono);letter-spacing:.06em\" value=\"NL18 RABO 0123 4567 89\">\n      </div>\n      <div class=\"iban\">\n        <span class=\"iban__waarde\">NL18 RABO 0123 4567 89</span>\n        <span class=\"iban__controle\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m8.5 12.5 2.5 2.5 4.5-5\"/></svg>Elfproef klopt</span>\n      </div>\n    </div>";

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
