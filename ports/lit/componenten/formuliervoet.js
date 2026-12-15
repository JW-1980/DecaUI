/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/formuliervoet.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "formuliervoet",
  "naam": "FormulierVoet",
  "categorie": "Basisbediening",
  "wat": "Vaste actiebalk: links secundair, rechts primair.",
  "props": "links, rechts, className",
  "standaard": "Opslaan wordt bevestiging",
  "accent": null,
  "heeftGedrag": false
};

/**
 * FormulierVoet — Basisbediening.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaFormuliervoet extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("formuliervoet", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("formuliervoet", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="formuliervoet">
        <div class="werkvlak" style="width:100%">
        <div class="veld__hulp">Wijzigingen worden pas bewaard als u opslaat.</div>
        <div class="werkvlak__voet">
        <button class="knop knop--tekst">Annuleren</button>
        <button class="knop knop--secundair">Concept bewaren</button>
        <button class="knop knop--primair">Opslaan</button>
        </div>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-formuliervoet")) {
  customElements.define("deca-formuliervoet", DecaFormuliervoet);
}
