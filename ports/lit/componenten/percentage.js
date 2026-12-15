/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/percentage.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "percentage",
  "naam": "Percentage",
  "categorie": "Weergave van getallen",
  "wat": "Percentage met komma, duizendtallen en procentteken; verwijdert eindnullen.",
  "props": "waarde, decimalen",
  "standaard": "Met minibalk",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Percentage — Weergave van getallen.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaPercentage extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("percentage", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("percentage", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="percentage">
        <div class="demo demo--vol">
        <div class="demo__rij" style="gap:1.4rem">
        <span class="percentage percentage--op">+4,2%</span>
        <span class="percentage percentage--neer">−1,8%</span>
        <span class="percentage">0,0%</span>
        </div>
        <div class="veld__hulp">Kleur volgt de richting, niet de waarde: dalen is niet automatisch fout.</div>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-percentage")) {
  customElements.define("deca-percentage", DecaPercentage);
}
