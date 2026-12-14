/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/tijdveld.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "tijdveld",
  "naam": "Tijdveld",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "uu:mm in 24-uursnotatie met masker, normaliseren bij verlaten, min/max en stappen met pijltoetsen; hulpbron tijd-invoer.ts.",
  "props": "waarde, onWijzig, onGelezen, min, max, stap",
  "standaard": "Uitgesproken tijd",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Tijdveld — Formulier- en weergavebouwstenen.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaTijdveld extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("tijdveld", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("tijdveld", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="tijdveld">
        <div class="veld" style="width:100%;max-width:13rem">
        <label class="veld__label" for="tv-tijd">Tijd</label>
        <input class="invoer" id="tv-tijd" type="time" value="14:30">
        <div class="veld__hulp" data-gesproken>Half drie 's middags</div>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-tijdveld")) {
  customElements.define("deca-tijdveld", DecaTijdveld);
}
