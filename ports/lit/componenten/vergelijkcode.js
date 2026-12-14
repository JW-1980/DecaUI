/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/vergelijkcode.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "vergelijkcode",
  "naam": "Vergelijkcode",
  "categorie": "Meerstapsformulieren",
  "wat": "Een code die twee schermen met elkaar vergelijken, in groepen in een raster: breed drie rijen van vier, smal zes rijen van twee, gewone lettertype met tabelcijfers. Voor een schermlezer één tekst met spaties tussen de groepen; het raster zelf is verborgen. Toont alleen.",
  "props": "code, groepGrootte (5), label, className; hulpfunctie vergelijkcodeGroepen",
  "standaard": "Rustig raster",
  "accent": "Groep onder de aanwijzer",
  "heeftGedrag": false
};

/**
 * Vergelijkcode — Meerstapsformulieren.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaVergelijkcode extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("vergelijkcode", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("vergelijkcode", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="vergelijkcode">
        <div class="demo demo--vol">
        <div class="vergelijkcode">
        <span class="vergelijkcode__groep">8F2A</span>
        <span class="vergelijkcode__groep">K7QX</span>
        <span class="vergelijkcode__groep vergelijkcode__groep--afwijkend">3M4D</span>
        </div>
        <div class="veld__hulp">De derde groep wijkt af. Lees hem hardop voor aan de helpdesk.</div>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-vergelijkcode")) {
  customElements.define("deca-vergelijkcode", DecaVergelijkcode);
}
