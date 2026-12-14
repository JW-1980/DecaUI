/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/zoekveld.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "zoekveld",
  "naam": "Zoekveld",
  "categorie": "Formulieren en invoer",
  "wat": "<input type=\"search\"> in role=\"search\", wisknop, Escape wist, optionele sneltoets, wachttijd voor onZoek, aantal in een statusregel en als pil. Variant Aantal als pil in het veld.",
  "props": "label, waarde, onWijzig, onZoek, vertraging, bezig, aantalResultaten, sneltoets, als",
  "standaard": "Aantal als pil in het veld",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Zoekveld — Formulieren en invoer.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaZoekveld extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("zoekveld", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("zoekveld", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="zoekveld">
        <div class="veld" style="width:100%;max-width:20rem">
        <label class="veld__label" for="zv-in">Zoeken in mutaties</label>
        <div class="veld__omhulsel"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input class="invoer invoer--met-icoon" id="zv-in" type="search" placeholder="Naam, bedrag of nummer" style="padding-right:2.4rem"><button class="sluitknop" data-wis aria-label="Wissen" style="position:absolute;right:.3rem;width:2rem;height:2rem;display:none"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div>
        <div class="veld__hulp" data-telling>24 mutaties</div>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-zoekveld")) {
  customElements.define("deca-zoekveld", DecaZoekveld);
}
