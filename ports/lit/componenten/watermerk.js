/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/watermerk.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "watermerk",
  "naam": "Watermerk",
  "categorie": "Documenten en rapporten",
  "wat": "Diagonaal watermerk over een document of scherm.",
  "props": "tekst, toon, grootte, dekking",
  "standaard": "Conceptwatermerk",
  "accent": "Van concept naar vastgesteld",
  "heeftGedrag": false
};

/**
 * Watermerk — Documenten en rapporten.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaWatermerk extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("watermerk", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("watermerk", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="watermerk">
        <div class="watermerk" style="width:100%">
        <span class="watermerk__tekst">CONCEPT</span>
        <div style="position:absolute;left:.7rem;top:.6rem;font-family:var(--d-mono);font-size:.55rem;color:var(--on-surface-variant);text-transform:uppercase;letter-spacing:.06em">Nog niet verstuurd</div>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-watermerk")) {
  customElements.define("deca-watermerk", DecaWatermerk);
}
