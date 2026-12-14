/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/briefdocument.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "briefdocument",
  "naam": "BriefDocument",
  "categorie": "Documenten en rapporten",
  "wat": "Brief of memo met afzender, geadresseerde, datum en body.",
  "props": "afzender, geadresseerde, datum, onderwerp, logo, voet",
  "standaard": "Verzenden vraagt bevestiging",
  "accent": null,
  "heeftGedrag": false
};

/**
 * BriefDocument — Documenten en rapporten.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaBriefdocument extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("briefdocument", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("briefdocument", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="briefdocument">
        <div class="document" style="width:100%">
        <div class="document__watermerk">CONCEPT</div>
        <div class="document__kop">
        <div>
        <div class="document__afzender">Studio Noord</div>
        <div style="font-size:.62rem;color:#6a6c7c">Oude Boteringestraat 42 · Groningen</div>
        </div>
        <div class="document__meta">14-03-2026<br>2026-0412</div>
        </div>
        <div class="document__titel">Aanmaning openstaande factuur</div>
        <p class="document__alinea">Beste heer De Vries,</p>
        <p class="document__alinea">Op 28 februari is factuur 2026-0398 vervallen. Wij verzoeken u het bedrag van € 84,50 binnen veertien dagen te voldoen.</p>
        <p class="document__alinea">Met vriendelijke groet,<br>Studio Noord</p>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-briefdocument")) {
  customElements.define("deca-briefdocument", DecaBriefdocument);
}
