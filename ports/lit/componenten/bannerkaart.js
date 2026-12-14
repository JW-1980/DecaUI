/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bannerkaart.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "bannerkaart",
  "naam": "BannerKaart",
  "categorie": "AI en begeleiding",
  "wat": "Advertentiekaart met plaatshouderbeeld, actie en uitleg.",
  "props": "id, label, titel, afbeelding, actie*, uitleg, onDismiss",
  "standaard": "Uitleg die openvouwt",
  "accent": null,
  "heeftGedrag": false
};

/**
 * BannerKaart — AI en begeleiding.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaBannerkaart extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("bannerkaart", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("bannerkaart", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="bannerkaart">
        <div class="bannerkaart" style="width:100%">
        <span class="chip d-chip d-chip--merk" style="align-self:start">Nieuw</span>
        <div class="bannerkaart__titel">Btw-aangifte in één keer</div>
        <div class="bannerkaart__tekst">DecaUI vult de aangifte voor uit uw boekingen en laat zien waar het bedrag vandaan komt.</div>
        <div><button class="knop knop--primair" style="min-height:2.3rem;font-size:.76rem">Zo werkt het</button></div>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-bannerkaart")) {
  customElements.define("deca-bannerkaart", DecaBannerkaart);
}
