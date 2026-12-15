/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/laadindicator.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "laadindicator",
  "naam": "Laadindicator",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "Ring met role=\"status\" en label; verschijnt na 400 ms; stil bij prefers-reduced-motion en html.animaties-uit.",
  "props": "label, grootte, inline, toon, zichtbaarLabel, vertraging, blok",
  "standaard": "Zachte staart",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Laadindicator — Formulier- en weergavebouwstenen.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaLaadindicator extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("laadindicator", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("laadindicator", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="laadindicator">
        <div class="demo demo--vol">
        <div class="laadindicator"><span class="laadindicator__ring"></span>Mutaties ophalen…</div>
        <div class="laadindicator" style="font-size:.75rem"><span class="laadindicator__ring" style="width:.8rem;height:.8rem"></span>Bezig met controleren</div>
        <div class="veld__hulp">De tekst staat naast de ring, nooit alleen de ring.</div>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-laadindicator")) {
  customElements.define("deca-laadindicator", DecaLaadindicator);
}
