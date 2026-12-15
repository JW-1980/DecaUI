/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/hulpknop.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "hulpknop",
  "naam": "HulpKnop",
  "categorie": "Vensters en context",
  "wat": "Het standaard help-icoon met label; opent het hulppaneel en geeft de focus terug. Zonder hulpId kiest de app de uitleg van de huidige route uit de gebruikershandleiding.",
  "props": "titel, kort, uitgebreid, label, ariaLabel, compact, icoon",
  "standaard": "Vraagteken wordt sluitkruis",
  "accent": null,
  "heeftGedrag": true
};

/**
 * HulpKnop — Vensters en context.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaHulpknop extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("hulpknop", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("hulpknop", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="hulpknop">
        <div class="demo">
        <div class="demo__rij">
        <span style="font-size:.8125rem">Periode vergrendelen</span>
        <button class="hulpknop" data-hulp aria-expanded="false" aria-label="Uitleg over vergrendelen">?</button>
        </div>
        <div class="hulp" data-paneel hidden>
        <span>Een vergrendelde periode kan alleen door een beheerder worden heropend. Boek eerst alle openstaande posten.</span>
        </div>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-hulpknop")) {
  customElements.define("deca-hulpknop", DecaHulpknop);
}
