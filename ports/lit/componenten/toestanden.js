/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/toestanden.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "toestanden",
  "naam": "LegeToestand / Skelet / Laden / LaadSkelet",
  "categorie": "Status, meldingen en toestanden",
  "wat": "De vaste schermtoestanden: leeg met actie, laden met skelet, live-regio en een kant-en-klare laadtoestand.",
  "props": "icoon, titel, actie, niveau; className; label; regels",
  "standaard": "Skelet naar inhoud",
  "accent": "Gelukt",
  "heeftGedrag": false
};

/**
 * LegeToestand / Skelet / Laden / LaadSkelet — Status, meldingen en toestanden.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaToestanden extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("toestanden", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("toestanden", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="toestanden">
        <div class="demo demo--vol">
        <div class="leegte">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>
        <b>Nog geen mutaties</b>
        <span>Zodra er iets binnenkomt, ziet u het hier.</span>
        </div>
        <div class="kaart" style="display:grid;gap:.45rem">
        <div class="skelet skelet--titel"></div>
        <div class="skelet skelet--regel"></div>
        <div class="skelet skelet--regel skelet--stil" style="width:80%"></div>
        <div class="skelet skelet--vlak skelet--stil"></div>
        </div>
        <div class="melding melding--kritiek">
        <span class="melding__icoon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.3 3.9 2 18a2 2 0 0 0 1.7 3h16.6A2 2 0 0 0 22 18L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/></svg></span>
        <span class="melding__tekst"><b>Kon niet laden</b>Controleer de verbinding en probeer opnieuw.</span>
        </div>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-toestanden")) {
  customElements.define("deca-toestanden", DecaToestanden);
}
