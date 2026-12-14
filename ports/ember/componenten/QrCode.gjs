/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/qr-code.json. */
import Component from "@glimmer/component";
import { modifier } from "ember-modifier";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "qr-code",
  "naam": "QrCode",
  "categorie": "Meerstapsformulieren",
  "wat": "Een echte QR-code als SVG uit een tekst (qrcode-generator, in de browser gemaakt), altijd zwart op wit met een witte stille zone van vier modules, ook in het donkere thema. Beschrijvende naam voor een schermlezer; past de tekst niet (meer dan 2.331 bytes), dan staat er een melding. Gebouwd voor het sleutelscherm (ONTWERP-REGIE-1, 30-11-2026).",
  "props": "waarde, label, grootte, className; hulpfuncties maakQrModules, qrPad",
  "standaard": "Koppelverloop met stappen",
  "accent": null,
  "heeftGedrag": true
};

const levenscyclus = modifier((element, [id]) => {
  initialiseer(id, element);
  return () => opruimen(id, element);
});

/** QrCode — Meerstapsformulieren. */
export default class QrCode extends Component {
  get className() {
    return this.args.className ?? "";
  }

  <template>
    <div
      class="port-component {{this.className}}"
      data-deca="qr-code"
      {{levenscyclus "qr-code"}}
    >
      <div class="demo__rij" style="gap:.75rem">
      <div data-qr></div>
      <div style="display:grid;gap:.15rem">
      <span style="font-size:.78rem;font-weight:600">Scan met de app</span>
      <span class="veld__hulp">De code bevat alleen een sleutel, geen gegevens.</span>
      </div>
      </div>
    </div>
  </template>
}
