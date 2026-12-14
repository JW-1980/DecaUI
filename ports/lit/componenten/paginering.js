/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/paginering.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "paginering",
  "naam": "Paginering",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Eén pagineringsbalk: Vorige, teller, Volgende, optioneel pagina-grootte.",
  "props": "pagina, aantalPaginas, onPagina, tekst, samenvatting, grootte, groottes",
  "standaard": "Verschuivende pil",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Paginering — Lijsten, tabellen en paginering.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaPaginering extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("paginering", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("paginering", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="paginering">
        <div class="demo demo--vol">
        <div class="paginering" data-pager role="navigation" aria-label="Paginering">
        <button data-stap="-1" aria-label="Vorige pagina"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg></button>
        <button data-pagina="1" aria-current="page">1</button><button data-pagina="2" aria-current="false">2</button><button data-pagina="3" aria-current="false">3</button><button data-pagina="4" aria-current="false">4</button><button data-pagina="5" aria-current="false">5</button>
        <button data-stap="1" aria-label="Volgende pagina"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button>
        </div>
        <div class="veld__hulp" data-paginakop>Pagina 1 van 5 · 24 rijen</div>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-paginering")) {
  customElements.define("deca-paginering", DecaPaginering);
}
