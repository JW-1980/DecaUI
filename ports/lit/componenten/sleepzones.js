/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/sleepzones.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "sleepzones",
  "naam": "SleepZones",
  "categorie": "Visualisatie en indeling",
  "wat": "Twee sleepgebieden met maxima en een toetsenbordalternatief.",
  "props": "items, geplaatst, max, onWijzig, renderItem",
  "standaard": "Oppakken en verzinken",
  "accent": null,
  "heeftGedrag": true
};

/**
 * SleepZones — Visualisatie en indeling.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaSleepzones extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("sleepzones", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("sleepzones", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="sleepzones">
        <div class="sleepzones" style="width:100%">
        <div class="sleepzone" data-zone="bron">
        <div class="sleepzone__kop"><span>Niet gekoppeld</span><span data-tel>2</span></div>
        <div class="sleepitem" draggable="true" data-item="a"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="7" r="1"/><circle cx="15" cy="7" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="17" r="1"/><circle cx="15" cy="17" r="1"/></svg>Factuur 2026-0412 <button class="knop--tekst" data-naar="doel" aria-label="Naar gekoppeld" style="margin-left:auto;min-height:1.6rem;padding:0 .3rem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button></div>
        <div class="sleepitem" draggable="true" data-item="b"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="7" r="1"/><circle cx="15" cy="7" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="17" r="1"/><circle cx="15" cy="17" r="1"/></svg>Bon 12 maart <button class="knop--tekst" data-naar="doel" aria-label="Naar gekoppeld" style="margin-left:auto;min-height:1.6rem;padding:0 .3rem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button></div>
        </div>
        <div class="sleepzone" data-zone="doel">
        <div class="sleepzone__kop"><span>Gekoppeld</span><span data-tel>1</span></div>
        <div class="sleepitem" draggable="true" data-item="c"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="7" r="1"/><circle cx="15" cy="7" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="17" r="1"/><circle cx="15" cy="17" r="1"/></svg>Bankmutatie 0412 <button class="knop--tekst" data-naar="bron" aria-label="Terug naar niet gekoppeld" style="margin-left:auto;min-height:1.6rem;padding:0 .3rem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg></button></div>
        </div>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-sleepzones")) {
  customElements.define("deca-sleepzones", DecaSleepzones);
}
