/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/herstelsleutel.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "herstelsleutel",
  "naam": "HerstelsleutelBlok",
  "categorie": "Meerstapsformulieren",
  "wat": "De herstelsleutel van een werkomgeving op het herstelblad: acht genummerde groepen van vier tekens en een gemarkeerde controlegroep, drie per regel (VINGERAFDRUK-1j). Toont alleen; met herstelsleutelGroepen. Gebruikt in het venster Herstelblad bewaren van Apparaten en versleuteling.",
  "props": "waarde, label, groepWoord, controleWoord, className",
  "standaard": "Rustig met focusrand",
  "accent": "Groep onder de aanwijzer",
  "heeftGedrag": false
};

/**
 * HerstelsleutelBlok — Meerstapsformulieren.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaHerstelsleutel extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("herstelsleutel", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("herstelsleutel", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="herstelsleutel">
        <div class="demo demo--vol">
        <div class="herstelsleutel">
        <span>7F2A</span><span>K9QX</span><span>3M4B</span><span>R8TD</span>
        </div>
        <div class="demo__rij">
        <button class="knop knop--secundair" style="font-size:.72rem;min-height:2.2rem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>Kopiëren</button>
        <span class="veld__hulp">Bewaar deze sleutel buiten deze telefoon.</span>
        </div>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-herstelsleutel")) {
  customElements.define("deca-herstelsleutel", DecaHerstelsleutel);
}
