/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bedrag.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "bedrag",
  "naam": "Bedrag",
  "categorie": "Weergave van getallen",
  "wat": "Exacte bedragweergave die nooit afbreekt; EUR of vreemde valuta, drie typografieën.",
  "props": "waarde, teken, variant, valuta",
  "standaard": "Oplichten bij wijziging",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Bedrag — Weergave van getallen.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaBedrag extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("bedrag", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("bedrag", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="bedrag">
        <div class="demo demo--vol">
        <div class="bedrag bedrag--groot">€ 12.480,50</div>
        <div class="demo__rij">
        <span class="bedrag">€ 84,50</span>
        <span class="bedrag bedrag--negatief">− € 1.250,00</span>
        <span class="bedrag"><span class="bedrag__valuta">EUR</span>312,40</span>
        </div>
        <div class="veld__hulp">Bedragen staan met tabelcijfers, nooit in monospace.</div>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-bedrag")) {
  customElements.define("deca-bedrag", DecaBedrag);
}
