/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bronfilter.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "bronfilter",
  "naam": "Bronfilter",
  "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
  "wat": "Tabs (pil) per bron met teller, boven het register (standaard Markering glijdt naar de bron).",
  "props": "actief, onWijzig, tellers, paneelId",
  "standaard": "Markering glijdt naar de bron",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Bronfilter — Register van handelingen: revisie, ongedaan maken en terugdraaien.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaBronfilter extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("bronfilter", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("bronfilter", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="bronfilter">
        <div class="demo demo--vol">
        <div class="bronfilter" data-bron>
        <button class="filterchip" aria-pressed="true">Alles</button>
        <button class="filterchip" aria-pressed="false">Bank</button>
        <button class="filterchip" aria-pressed="false">AI</button>
        <button class="filterchip" aria-pressed="false">Handmatig</button>
        </div>
        <div class="veld__hulp" data-uit>Alle herkomsten</div>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-bronfilter")) {
  customElements.define("deca-bronfilter", DecaBronfilter);
}
