/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/statuslabel.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "statuslabel",
  "naam": "Statuslabel",
  "categorie": "Status, meldingen en toestanden",
  "wat": "Label met pictogram, tekst en kleur; kleur is nooit de enige drager. Met onKlik is het hele label een knop met pijltje (aanraakdoel 44 px) die iets opent, zoals de uitleg van de vertrouwensscore (ontwerp design/ontwerp-vertrouwensscore/, besluit operator 02-12-2026); niet samen met verwijderbaar.",
  "props": "toon, icoon, afbreken, live, onKlik, klikLabel, opent",
  "standaard": "Statuswissel",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Statuslabel — Status, meldingen en toestanden.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaStatuslabel extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("statuslabel", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("statuslabel", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="statuslabel">
        <div class="demo demo--vol">
        <div class="demo__rij">
        <span class="statuslabel statuslabel--succes"><span class="statuslabel__stip"></span>Betaald</span>
        <span class="statuslabel statuslabel--aandacht"><span class="statuslabel__stip"></span>Te beoordelen</span>
        <span class="statuslabel statuslabel--kritiek"><span class="statuslabel__stip"></span>Achterstallig</span>
        </div>
        <div class="demo__rij">
        <span class="statuslabel statuslabel--info"><span class="statuslabel__stip"></span>In behandeling<span class="statuslabel__teller">3</span></span>
        <span class="statuslabel statuslabel--neutraal"><span class="statuslabel__stip"></span>Concept</span>
        </div>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-statuslabel")) {
  customElements.define("deca-statuslabel", DecaStatuslabel);
}
