/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/statusitem.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "statusitem",
  "naam": "Statusitem",
  "categorie": "Statusbalkonderdelen",
  "wat": "Eén item in de statusbalk: pictogram en korte tekst in de kleur van de toon; span, knop (onClick, met aria-haspopup=\"dialog\") of koppeling (href).",
  "props": "icoon, toon (succes, aandacht, kritiek, info, neutraal), titel, live, onClick, uitgeklapt, href, label, stand",
  "standaard": "Toestand vloeit over",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Statusitem — Statusbalkonderdelen.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaStatusitem extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("statusitem", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("statusitem", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="statusitem">
        <div class="statusbalk" style="border-radius:8px;width:100%">
        <span class="statusitem"><span class="statusitem__stip"></span>Verbonden</span>
        <span class="statusitem">laatst bewaard 14:05</span>
        <span class="statusitem statusitem--bezig"><span class="statusitem__stip"></span>Bezig…</span>
        <span class="statusitem">v1.0.0</span>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-statusitem")) {
  customElements.define("deca-statusitem", DecaStatusitem);
}
