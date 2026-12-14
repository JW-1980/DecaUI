/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/keuzelijst.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "keuzelijst",
  "naam": "Keuzelijst",
  "categorie": "Formulieren en invoer",
  "wat": "Native select met label, hulp, fout en optgroups.",
  "props": "opties (waarde, label, uitgeschakeld, groep), native selectattributen",
  "standaard": "Draaiende pijl",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Keuzelijst — Formulieren en invoer.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaKeuzelijst extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("keuzelijst", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("keuzelijst", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="keuzelijst">
        <div class="veld" style="width:100%;max-width:20rem">
        <label class="veld__label" for="kl-gb">Grootboekrekening</label>
        <select class="select" id="kl-gb">
        <option>4400 · Crediteuren</option>
        <option>4700 · Inkopen kantoor</option>
        <option>8100 · Rente en bankkosten</option>
        </select>
        <div class="veld__hulp">De laatste keuze staat bovenaan.</div>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-keuzelijst")) {
  customElements.define("deca-keuzelijst", DecaKeuzelijst);
}
