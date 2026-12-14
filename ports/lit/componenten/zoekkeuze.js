/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/zoekkeuze.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "zoekkeuze",
  "naam": "Zoekkeuze",
  "categorie": "Formulieren en invoer",
  "wat": "Combobox met zoeken: typen filtert, pijltjes kiezen, Enter bevestigt, Esc sluit.",
  "props": "label, opties, waarde, onChange, geenResultaat, max, onGetypt (vrije tekst naast suggesties; optie met vrij)",
  "standaard": "Zwevende lijst met contactschaduw",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Zoekkeuze — Formulieren en invoer.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaZoekkeuze extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("zoekkeuze", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("zoekkeuze", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="zoekkeuze">
        <div class="veld zoekkeuze" style="width:100%;max-width:18rem">
        <label class="veld__label" for="zk-in">Relatie</label>
        <input class="invoer" id="zk-in" role="combobox" aria-expanded="false" aria-controls="zk-lijst" aria-autocomplete="list" placeholder="Typ een naam…" autocomplete="off">
        <ul class="zoekkeuze__lijst" id="zk-lijst" role="listbox" hidden></ul>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-zoekkeuze")) {
  customElements.define("deca-zoekkeuze", DecaZoekkeuze);
}
