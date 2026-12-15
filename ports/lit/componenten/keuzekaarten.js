/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/keuzekaarten.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "keuzekaarten",
  "naam": "Keuzekaarten",
  "categorie": "Formulieren en invoer",
  "wat": "Radiogroep als kaarten, met fieldset/legend en native radio's.",
  "props": "legenda, naam, keuzes, waarde, onChange, kolommen",
  "standaard": "Vinkje dat zich tekent",
  "accent": "Gekozen kaart naar voren",
  "heeftGedrag": false
};

/**
 * Keuzekaarten — Formulieren en invoer.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaKeuzekaarten extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("keuzekaarten", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("keuzekaarten", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="keuzekaarten">
        <fieldset class="keuzekaarten" style="width:100%">
        <legend class="veld__label" style="margin-bottom:.4rem">Soort relatie</legend>
        <label class="keuzekaart">
        <input type="radio" name="kk-soort" value="zakelijk" checked>
        <span class="keuzerondje"></span>
        <span class="keuzekaart__tekst"><b>Zakelijk</b><span>Met btw-nummer en KvK</span></span>
        </label>
        <label class="keuzekaart">
        <input type="radio" name="kk-soort" value="particulier">
        <span class="keuzerondje"></span>
        <span class="keuzekaart__tekst"><b>Particulier</b><span>Zonder btw, wel factuur</span></span>
        </label>
        </fieldset>
      </div>
    `;
  }
}

if (!customElements.get("deca-keuzekaarten")) {
  customElements.define("deca-keuzekaarten", DecaKeuzekaarten);
}
