/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/dialoog.json. */
import { LitElement, html } from "lit";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "dialoog",
  "naam": "Dialoog",
  "categorie": "Vensters en context",
  "wat": "Modaal venster op Radix met focusval, Esc en focusherstel; variant kiest venster, zijpaneel of de lade die van onderen omhoog schuift.",
  "props": "open, onOpenChange, titel, ondertitel, voet, formaat, variant, focusOpTitel",
  "standaard": "Schalen vanuit de knop",
  "accent": "Gestapelde vensters",
  "heeftGedrag": true
};

/**
 * Dialoog — Vensters en context.
 * Licht DOM (createRenderRoot) zodat de gedeelde DecaUI-stylesheet blijft werken.
 */
export class DecaDialoog extends LitElement {
  static properties = {
    extraClass: { type: String },
  };

  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    initialiseer("dialoog", this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    opruimen("dialoog", this);
  }

  render() {
    return html`
      <div class="port-component ${this.extraClass ?? ""}" data-deca="dialoog">
        <div class="demo demo--vol">
        <button class="knop knop--secundair" data-open><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M10 14 21 3M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6"/></svg>Venster openen</button>
        <dialog class="dialoog" data-dlg aria-labelledby="dl-titel">
        <div class="dialoog__vlak">
        <div class="dialoog__kop">
        <div>
        <div class="dialoog__titel" id="dl-titel">Boeking vastleggen</div>
        <div class="veld__hulp">De mutatie wordt aan grootboek 4400 gekoppeld.</div>
        </div>
        <button class="sluitknop" data-sluit aria-label="Sluiten"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
        </div>
        <div class="veld">
        <label class="veld__label" for="dl-rel">Relatie</label>
        <input class="invoer" id="dl-rel" value="Bakkerij De Vries">
        </div>
        <div class="dialoog__voet">
        <button class="knop knop--tekst" data-sluit>Annuleren</button>
        <button class="knop knop--primair" data-sluit>Boeken</button>
        </div>
        </div>
        </dialog>
        </div>
      </div>
    `;
  }
}

if (!customElements.get("deca-dialoog")) {
  customElements.define("deca-dialoog", DecaDialoog);
}
