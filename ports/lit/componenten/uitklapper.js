/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/uitklapper.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "uitklapper",
  "naam": "Uitklapper",
  "categorie": "Basisbediening",
  "wat": "Uitklapkop met het paneel eronder, gecontroleerd (open, onOpenChange) of ongecontroleerd (standaardOpen), optioneel als Kaart; een dicht paneel staat niet in de pagina (COMPONENT-STANDAARD-1, 30-11-2026). Tests: packages/ui/src/componenten/Uitklapper.test.tsx.",
  "props": "titel, meta, open, onOpenChange, standaardOpen, kopNiveau, alsKaart, paneelId, dichtInDom (§12e)",
  "standaard": "Zachte hoogte",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Uitklapper — Basisbediening.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaUitklapper extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("uitklapper", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("uitklapper", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="uitklapper">
        <div style="display:grid;gap:.4rem;width:100%">
        <div class="uitklapper">
        <button class="uitklapper__kop" aria-expanded="true">Kenmerken <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
        <div class="uitklapper__vlak"><div><div class="uitklapper__inhoud">Project, kostendrager en btw-code zijn gezet.</div></div></div>
        </div>
        <div class="uitklapper">
        <button class="uitklapper__kop" aria-expanded="false">Bijlagen (1) <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
        <div class="uitklapper__vlak"><div><div class="uitklapper__inhoud">factuur-2026-0412.pdf · 84 kB</div></div></div>
        </div>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-uitklapper")) {
  customElements.define("deca-uitklapper", DecaUitklapper);
}
