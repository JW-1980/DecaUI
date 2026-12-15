/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/stapper.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "stapper",
  "naam": "Stapper",
  "categorie": "Meerstapsformulieren",
  "wat": "Stapnavigatie met aria-current, vinkjes en drie varianten.",
  "props": "stappen, huidig, label, onKies, vrijKiesbaar, afgerond, variatie",
  "standaard": "Vloeiende verbindingslijn",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Stapper — Meerstapsformulieren.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaStapper extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("stapper", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("stapper", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="stapper">
        <div class="demo demo--vol">
        <ol class="stapper">
        <li class="stapper__stap stapper__stap--klaar"><span class="stapper__bol"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>Relatie</li>
        <li class="stapper__lijn"></li>
        <li class="stapper__stap stapper__stap--actief"><span class="stapper__bol">2</span>Bedrag</li>
        <li class="stapper__lijn"></li>
        <li class="stapper__stap"><span class="stapper__bol">3</span>Boeken</li>
        </ol>
        <div class="veld__hulp">Stap 2 van 3 · u kunt altijd terug.</div>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-stapper")) {
  customElements.define("deca-stapper", DecaStapper);
}
