/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/kerncijfer.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "kerncijfer",
  "naam": "Kerncijfer / Kerncijfers",
  "categorie": "Meerstapsformulieren",
  "wat": "Eén getal dat telt, met label, verandering en een korte lijn; een rij van vier voor het dashboard en de bovenkant van lijsten. Rekent niets uit: het getal komt van de rekenkern.",
  "props": "label, icoon, waarde, context, trend (tekst, richting, beoordeling), reeks, href, formaat (tegel/hero), onder, niveau",
  "standaard": "Tegels die optillen",
  "accent": "Uitgelichte tegel",
  "heeftGedrag": false
};

/**
 * Kerncijfer / Kerncijfers — Meerstapsformulieren.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaKerncijfer extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("kerncijfer", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("kerncijfer", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="kerncijfer">
        <div class="demo demo--vol">
        <div class="kerncijfer">
        <span class="kerncijfer__label">Omzet dit kwartaal</span>
        <span class="kerncijfer__waarde">€ 52.480,50</span>
        <span class="kerncijfer__rij"><span class="percentage percentage--op">+12,4%</span> t.o.v. vorig kwartaal</span>
        </div>
        <div class="kerncijfers" style="margin-top:.4rem">
        <div class="kerncijfer"><span class="kerncijfer__label">Openstaand</span><span class="kerncijfer__waarde" style="font-size:1.2rem">€ 8.240,00</span></div>
        <div class="kerncijfer"><span class="kerncijfer__label">Mutaties</span><span class="kerncijfer__waarde" style="font-size:1.2rem">128</span></div>
        </div>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-kerncijfer")) {
  customElements.define("deca-kerncijfer", DecaKerncijfer);
}
