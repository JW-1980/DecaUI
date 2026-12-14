/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/sorteerbaar.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "sorteerbaar",
  "naam": "Sorteerbaar",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Hangt sortering en een optioneel zoekfilter aan één tabel; zonder zoek geen werkbalk.",
  "props": "rijen, kolommen, begin, zoek, zoekLabel, filters, actieveFilters, afdrukken",
  "standaard": "FLIP-sortering",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Sorteerbaar — Lijsten, tabellen en paginering.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaSorteerbaar extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("sorteerbaar", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("sorteerbaar", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="sorteerbaar">
        <div class="demo demo--vol" style="max-width:16rem">
        <div class="veld">
        <label class="veld__label" for="sr-op">Sorteren op</label>
        <select class="select" id="sr-op">
        <option value="datum">Datum, nieuwste eerst</option>
        <option value="bedrag">Bedrag, hoogste eerst</option>
        <option value="naam">Naam, A–Z</option>
        </select>
        </div>
        <ol data-lijst style="display:grid;gap:.25rem;font-size:.78rem;list-style:none"></ol>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-sorteerbaar")) {
  customElements.define("deca-sorteerbaar", DecaSorteerbaar);
}
