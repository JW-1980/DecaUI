/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/kleurkiezer.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "kleurkiezer",
  "naam": "KleurKiezer",
  "categorie": "Visualisatie en indeling",
  "wat": "Kleur per reeks of segment, met contrastmeting en eerlijke waarschuwing.",
  "props": "items, kleuren, onWijzig",
  "standaard": "Contrast dat meerekent",
  "accent": null,
  "heeftGedrag": true
};

/**
 * KleurKiezer — Visualisatie en indeling.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaKleurkiezer extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("kleurkiezer", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("kleurkiezer", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="kleurkiezer">
        <div class="kleurkiezer" style="width:100%">
        <div class="kleurkiezer__rij"><input type="color" value="#2b3bc4" data-kleur="1" aria-label="Kleur reeks 1"><span>Reeks 1</span><span class="kleurkiezer__contrast" data-contrast="1"></span></div>
        <div class="kleurkiezer__rij"><input type="color" value="#0f766e" data-kleur="2" aria-label="Kleur reeks 2"><span>Reeks 2</span><span class="kleurkiezer__contrast" data-contrast="2"></span></div>
        <div class="kleurkiezer__rij"><input type="color" value="#d97706" data-kleur="3" aria-label="Kleur reeks 3"><span>Reeks 3</span><span class="kleurkiezer__contrast" data-contrast="3"></span></div>
        <div class="grafiek__legenda" style="margin-top:.2rem"><div><i style="background:#2b3bc4"></i>Omzet</div><div><i style="background:#0f766e"></i>Kosten</div><div><i style="background:#d97706"></i>Marge</div></div>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-kleurkiezer")) {
  customElements.define("deca-kleurkiezer", DecaKleurkiezer);
}
