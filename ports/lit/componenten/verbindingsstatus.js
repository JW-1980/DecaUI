/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/verbindingsstatus.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "verbindingsstatus",
  "naam": "Verbindingsstatus",
  "categorie": "Statusbalkonderdelen",
  "wat": "Online of offline (netwerkmelding van de browser) en de vier standen van de Hub-verbinding.",
  "props": "stand, tekst, live",
  "standaard": "Toestand vloeit over",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Verbindingsstatus — Statusbalkonderdelen.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaVerbindingsstatus extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("verbindingsstatus", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("verbindingsstatus", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="verbindingsstatus">
        <div class="demo demo--vol">
        <div class="statusbalk" style="border-radius:8px;width:100%">
        <span class="statusitem" data-verbinding><span class="statusitem__stip"></span><span data-tekst>Online</span></span>
        <button class="knop knop--tekst" style="font-size:.68rem;min-height:1.8rem" data-wissel>Simuleer offline</button>
        </div>
        <div class="veld__hulp">Offline verandert de status, niet de inhoud: u kunt blijven werken.</div>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-verbindingsstatus")) {
  customElements.define("deca-verbindingsstatus", DecaVerbindingsstatus);
}
