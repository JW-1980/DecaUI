/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/veldgroep.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "veldgroep",
  "naam": "Veldgroep",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "fieldset met legend, hulptekst en groepsfout (VeldFout), beide via aria-describedby; kolommen per containerbreedte.",
  "props": "legenda, verborgenLegenda, beschrijving, fout, kolommen, uitgeschakeld, variant",
  "standaard": "Inklapbare groep",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Veldgroep — Formulier- en weergavebouwstenen.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaVeldgroep extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("veldgroep", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("veldgroep", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="veldgroep">
        <fieldset class="veldgroep veldgroep--2" style="width:100%;border:0;padding:0;margin:0">
        <legend class="veld__label" style="margin-bottom:.4rem;font-size:.8125rem;font-weight:600">Periode</legend>
        <div class="veld"><label class="veld__label" for="vg-1">Van</label><input class="invoer" id="vg-1" value="01-01-2026"></div>
        <div class="veld"><label class="veld__label" for="vg-2">Tot en met</label><input class="invoer" id="vg-2" value="31-03-2026"></div>
        </fieldset>
      </div>
    `;
  }
}

if (!customElements.get("deca-veldgroep")) {
  customElements.define("deca-veldgroep", DecaVeldgroep);
}
