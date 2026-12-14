/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/qr-code.json. */
import { LitElement, html } from "lit";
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

/**
 * QrCode — Meerstapsformulieren.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaQrCode extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("qr-code", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("qr-code", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="qr-code">
        <div class="demo__rij" style="gap:.75rem">
        <div data-qr></div>
        <div style="display:grid;gap:.15rem">
        <span style="font-size:.78rem;font-weight:600">Scan met de app</span>
        <span class="veld__hulp">De code bevat alleen een sleutel, geen gegevens.</span>
        </div>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-qr-code")) {
  customElements.define("deca-qr-code", DecaQrCode);
}
