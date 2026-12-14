/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/maskerveld.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "maskerveld",
  "naam": "Maskerveld",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "Nummerveld met vaste notatie voor btw-id (NL), KvK en BSN; regels en bronnen in nummer-notatie.ts (KEUZE-1-C6 in BESLUITEN-FISCAAL.md); VIES alleen via de aanroeper.",
  "props": "soort, waarde, onWaarde, vies, onControleerVies",
  "standaard": "Spookmasker met resterende tekens",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Maskerveld — Formulier- en weergavebouwstenen.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaMaskerveld extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("maskerveld", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("maskerveld", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="maskerveld">
        <div class="demo demo--vol">
        <div class="maskerveld" data-masker>
        <input class="maskerveld__vak" maxlength="1" inputmode="text" aria-label="Teken 1"><input class="maskerveld__vak" maxlength="1" inputmode="text" aria-label="Teken 2"><input class="maskerveld__vak" maxlength="1" inputmode="text" aria-label="Teken 3"><input class="maskerveld__vak" maxlength="1" inputmode="text" aria-label="Teken 4">
        </div>
        <div class="veld__hulp" data-melding>Vier tekens van de controlecode.</div>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-maskerveld")) {
  customElements.define("deca-maskerveld", DecaMaskerveld);
}
