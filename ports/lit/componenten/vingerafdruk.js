/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/vingerafdruk.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "vingerafdruk",
  "naam": "VingerafdrukBlok",
  "categorie": "Meerstapsformulieren",
  "wat": "De vingerafdruk van een publieke sleutel om op twee schermen te vergelijken: 64 hextekens in 16 groepen van vier, breed twee regels van acht en op een smal scherm vier regels van vier (VINGERAFDRUK-1). Toont alleen; met vingerafdrukGroepen, vingerafdrukRegels, vingerafdrukEenRegel en base64urlNaarHex. Gebruikt in het medewerkerportaal en bij Apparaten en versleuteling.",
  "props": "waarde, label, className",
  "standaard": "Rustig met focusrand",
  "accent": "Groep onder de aanwijzer",
  "heeftGedrag": false
};

/**
 * VingerafdrukBlok — Meerstapsformulieren.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaVingerafdruk extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("vingerafdruk", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("vingerafdruk", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="vingerafdruk">
        <div class="vingerafdruk">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a8 8 0 0 0-8 8v3"/><path d="M12 7a4 4 0 0 0-4 4v5"/><path d="M12 11a1 1 0 0 0-1 1v6"/><path d="M16 11v3a9 9 0 0 1-1 4"/><path d="M20 11a8 8 0 0 0-3-6"/></svg>
        <div>
        <div class="vingerafdruk__code">8F2A K7QX</div>
        <div class="vingerafdruk__meta">Vingerafdruk van deze herstelsleutel</div>
        </div>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-vingerafdruk")) {
  customElements.define("deca-vingerafdruk", DecaVingerafdruk);
}
