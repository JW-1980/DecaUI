/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/kalender.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "kalender",
  "naam": "Kalender",
  "categorie": "Formulieren en invoer",
  "wat": "Maandraster met roosternavigatie (pijltjes, Home/End, Page Up/Down, Shift voor een jaar), één tabstop, aria-selected, aria-current=\"date\", grenzen met aria-disabled, termijnen in de toegankelijke naam. Variant Gekozen dag groeit in.",
  "props": "waarde, onKies, min, max, termijnen, weeknummers, vandaag, autoFocus",
  "standaard": "Gekozen dag groeit in",
  "accent": "Maand schuift in de bladerrichting",
  "heeftGedrag": true
};

/**
 * Kalender — Formulieren en invoer.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaKalender extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("kalender", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("kalender", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="kalender">
        <div class="kalender" data-kalender></div>
      </div>
    `;
  }
}

if (!customElements.get("deca-kalender")) {
  customElements.define("deca-kalender", DecaKalender);
}
