/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/datatabel.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "datatabel",
  "naam": "DataTabel",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Volledig geconfigureerde rapporttabel: kolomkeuze, sorteren, filters, paginering, zebra.",
  "props": "titel, kolommen, rijen, instellingen, onWijzig",
  "standaard": "Selectie met lopende som",
  "accent": null,
  "heeftGedrag": false
};

/**
 * DataTabel — Lijsten, tabellen en paginering.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaDatatabel extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("datatabel", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("datatabel", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="datatabel">
        <div class="tabelscroller" style="width:100%">
        <table class="tabel tabel--zebra">
        <thead><tr><th>Mutatie</th><th>Status</th><th class="num">Bedrag</th><th></th></tr></thead>
        <tbody>
        <tr><td>2026-0412 · Bakkerij</td><td><span class="statuslabel statuslabel--succes"><span class="statuslabel__stip"></span>Betaald</span></td><td class="num">€ 84,50</td><td><button class="knop knop--tekst" style="font-size:.72rem;min-height:1.8rem">Open</button></td></tr>
        <tr><td>2026-0413 · Studio Noord</td><td><span class="statuslabel statuslabel--aandacht"><span class="statuslabel__stip"></span>Open</span></td><td class="num">€ 1.250,00</td><td><button class="knop knop--tekst" style="font-size:.72rem;min-height:1.8rem">Open</button></td></tr>
        <tr><td>2026-0414 · Van Zant</td><td><span class="statuslabel statuslabel--kritiek"><span class="statuslabel__stip"></span>Achterstallig</span></td><td class="num">€ 2.180,00</td><td><button class="knop knop--tekst" style="font-size:.72rem;min-height:1.8rem">Open</button></td></tr>
        </tbody>
        </table>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-datatabel")) {
  customElements.define("deca-datatabel", DecaDatatabel);
}
