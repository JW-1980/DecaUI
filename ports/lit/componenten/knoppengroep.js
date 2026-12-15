/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/knoppengroep.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "knoppengroep",
  "naam": "Knoppengroep / Knoppenrij",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "Segmentknop: één keuze (role=\"radiogroup\", één tabstop, pijltoetsen, Home/End) of meerdere (aria-pressed); Knoppenrij is een benoemde groep losse knoppen.",
  "props": "label, opties, waarde, onWijzig, meervoudig, grootte, volleBreedte; uitlijning",
  "standaard": "Glijdende pil",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Knoppengroep / Knoppenrij — Formulier- en weergavebouwstenen.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaKnoppengroep extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("knoppengroep", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("knoppengroep", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="knoppengroep">
        <div class="demo demo--vol">
        <div class="knoppengroep" role="group" aria-label="Weergave">
        <button aria-pressed="true">Lijst</button>
        <button aria-pressed="false">Kaarten</button>
        <button aria-pressed="false">Raster</button>
        </div>
        <div class="veld__hulp" data-uit>Weergave: lijst</div>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-knoppengroep")) {
  customElements.define("deca-knoppengroep", DecaKnoppengroep);
}
