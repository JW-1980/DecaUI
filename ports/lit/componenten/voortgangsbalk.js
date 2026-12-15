/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/voortgangsbalk.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "voortgangsbalk",
  "naam": "Voortgangsbalk",
  "categorie": "Meerstapsformulieren",
  "wat": "Voortgang met role=progressbar; onbepaald zonder totaal.",
  "props": "label, percentage, waardetekst, grootte, streepjes, toon",
  "standaard": "Aandacht bij bijna vol",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Voortgangsbalk — Meerstapsformulieren.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaVoortgangsbalk extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("voortgangsbalk", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("voortgangsbalk", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="voortgangsbalk">
        <div class="demo demo--vol" style="max-width:20rem">
        <div class="voortgang">
        <div class="voortgang__kop"><span>Bestand verwerken</span><span data-pct>40%</span></div>
        <div class="voortgang__spoor"><div class="voortgang__vulling" data-vulling style="width:40%"></div></div>
        </div>
        <div class="voortgang">
        <div class="voortgang__kop"><span>Controle</span><span>Klaar</span></div>
        <div class="voortgang__spoor"><div class="voortgang__vulling voortgang__vulling--succes" style="width:100%"></div></div>
        </div>
        <button class="knop knop--secundair" style="font-size:.72rem;min-height:2.2rem" data-verder><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>10% erbij</button>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-voortgangsbalk")) {
  customElements.define("deca-voortgangsbalk", DecaVoortgangsbalk);
}
