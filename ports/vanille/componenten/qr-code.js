/* Gegenereerd door ports/tools/bouw-vanille.mjs.
   Port van de gestandaardiseerde DecaUI-component; bron: ports/spec/componenten/<id>.json. */
(function (global) {
  'use strict';
  const META = {
  "id": "qr-code",
  "naam": "QrCode",
  "categorie": "Meerstapsformulieren",
  "wat": "Een echte QR-code als SVG uit een tekst (qrcode-generator, in de browser gemaakt), altijd zwart op wit met een witte stille zone van vier modules, ook in het donkere thema. Beschrijvende naam voor een schermlezer; past de tekst niet (meer dan 2.331 bytes), dan staat er een melding. Gebouwd voor het sleutelscherm (ONTWERP-REGIE-1, 30-11-2026).",
  "props": "waarde, label, grootte, className; hulpfuncties maakQrModules, qrPad",
  "standaard": "Koppelverloop met stappen",
  "accent": null,
  "heeftGedrag": true
};
  const HTML = "<div class=\"demo__rij\" style=\"gap:.75rem\">\n      <div data-qr></div>\n      <div style=\"display:grid;gap:.15rem\">\n        <span style=\"font-size:.78rem;font-weight:600\">Scan met de app</span>\n        <span class=\"veld__hulp\">De code bevat alleen een sleutel, geen gegevens.</span>\n      </div>\n    </div>";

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
