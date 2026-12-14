/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/schakelaar.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "schakelaar",
  "naam": "Schakelaar",
  "categorie": "Formulieren en invoer",
  "wat": "<button role=\"switch\"> met aria-checked; de hele rij is de knop (44px), stand ook als tekst Aan/Uit. Variant Standtekst die meeschuift.",
  "props": "label, aan, onWijzig, uitleg, standTekst, disabled, bezig, indeling",
  "standaard": "Standtekst die meeschuift",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Schakelaar — Formulieren en invoer.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaSchakelaar extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("schakelaar", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("schakelaar", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="schakelaar">
        <div style="display:grid;gap:.2rem;width:100%">
        <label class="schakelaar">
        <input type="checkbox" checked>
        <span class="schakelaar__spoor"><span class="schakelaar__knop"></span></span>
        <span>Meldingen bij een nieuwe mutatie</span>
        <span class="schakelaar__stand" data-stand>Aan</span>
        </label>
        <label class="schakelaar">
        <input type="checkbox">
        <span class="schakelaar__spoor"><span class="schakelaar__knop"></span></span>
        <span>Automatisch boeken</span>
        <span class="schakelaar__stand" data-stand>Uit</span>
        </label>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-schakelaar")) {
  customElements.define("deca-schakelaar", DecaSchakelaar);
}
