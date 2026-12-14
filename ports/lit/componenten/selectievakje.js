/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/selectievakje.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "selectievakje",
  "naam": "Selectievakje",
  "categorie": "Formulieren en invoer",
  "wat": "Echt <input type=\"checkbox\"> met label als 44px-klikzone, hulptekst, fout en onbepaalde stand; SelectievakjeGroep met Alles selecteren en telling. Variant Tekenend vinkje.",
  "props": "label, beschrijving, fout, onbepaald, labelZichtbaar; groep: legenda, opties, waarden, onWijzig, alles",
  "standaard": "Tekenend vinkje",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Selectievakje — Formulieren en invoer.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaSelectievakje extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("selectievakje", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("selectievakje", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="selectievakje">
        <div style="display:grid;gap:.45rem;width:100%">
        <label class="selectievakje"><input type="checkbox" data-alles checked><span class="selectievakje__tekst"><b>Alle mutaties</b><small>3 van 3 geselecteerd</small></span></label>
        <div style="display:grid;gap:.35rem;padding-left:1.6rem">
        <label class="selectievakje"><input type="checkbox" data-kind checked>2026-0412 · Bakkerij De Vries</label>
        <label class="selectievakje"><input type="checkbox" data-kind checked>2026-0413 · Studio Noord</label>
        <label class="selectievakje"><input type="checkbox" data-kind checked>2026-0414 · Kantoor van Zant</label>
        </div>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-selectievakje")) {
  customElements.define("deca-selectievakje", DecaSelectievakje);
}
