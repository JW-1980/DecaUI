/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/datumbereik.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "datumbereik",
  "naam": "Datumbereik",
  "categorie": "Formulieren en invoer",
  "wat": "Twee vrije datums (van en tot en met) met één controle dat de einddatum niet vóór de begindatum ligt; de fout staat bij het tweede veld. Voorinstellingen komen als volledige { van, tot }-paren van de aanroeper.",
  "props": "van, tot, onWijzig, label, vanLabel, totLabel, min, max, voorinstellingen, hulptekst, fout, uitgeschakeld",
  "standaard": "Dagenteller met periode in woorden",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Datumbereik — Formulieren en invoer.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaDatumbereik extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("datumbereik", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("datumbereik", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="datumbereik">
        <div style="display:grid;gap:.45rem;width:100%">
        <div class="datumbereik">
        <input class="invoer" type="text" placeholder="01-01-2026" value="01-01-2026" aria-label="Vanaf">
        <span class="datumbereik__tot">tot</span>
        <input class="invoer" type="text" placeholder="31-03-2026" value="31-03-2026" aria-label="Tot en met">
        </div>
        <div class="demo__rij">
        <button class="knop knop--tekst" style="font-size:.72rem">Deze maand</button>
        <button class="knop knop--tekst" style="font-size:.72rem">Dit kwartaal</button>
        <button class="knop knop--tekst" style="font-size:.72rem">Dit jaar</button>
        </div>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-datumbereik")) {
  customElements.define("deca-datumbereik", DecaDatumbereik);
}
