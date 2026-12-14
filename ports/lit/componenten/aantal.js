/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/aantal.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "aantal",
  "naam": "Aantal",
  "categorie": "Weergave van getallen",
  "wat": "Aantal in NL-notatie met duizendtallen; rondt nooit af.",
  "props": "waarde, decimalen",
  "standaard": "Plus één",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Aantal — Weergave van getallen.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaAantal extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("aantal", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("aantal", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="aantal">
        <div class="demo demo--vol">
        <div class="demo__rij" style="gap:1.2rem">
        <span class="aantal" style="font-size:1.25rem">12<span class="aantal__eenheid">stuks</span></span>
        <span class="aantal">1.284<span class="aantal__eenheid">mutaties</span></span>
        </div>
        <div class="veld__hulp">Eenheid met vaste spatie, ook voor de schermlezer.</div>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-aantal")) {
  customElements.define("deca-aantal", DecaAantal);
}
