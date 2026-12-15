/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bedragveld.json. */
import Component from "@glimmer/component";
import { modifier } from "ember-modifier";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "bedragveld",
  "naam": "Bedragveld",
  "categorie": "Formulieren en invoer",
  "wat": "Bedrag in NL-notatie met niet-bewerkbaar €; normaliseert een ondubbelzinnige punt bij blur.",
  "props": "waarde, onWijzig, onGelezen, decimalen, valuta",
  "standaard": "Duizendtallen tijdens typen",
  "accent": null,
  "heeftGedrag": true
};

const levenscyclus = modifier((element, [id]) => {
  initialiseer(id, element);
  return () => opruimen(id, element);
});

/** Bedragveld — Formulieren en invoer. */
export default class Bedragveld extends Component {
  get className() {
    return this.args.className ?? "";
  }

  <template>
    <div
      class="port-component {{this.className}}"
      data-deca="bedragveld"
      {{levenscyclus "bedragveld"}}
    >
      <div class="veld" style="width:100%;max-width:14rem">
      <label class="veld__label" for="bv-bedrag">Bedrag</label>
      <div class="veld__omhulsel">
      <input class="invoer" id="bv-bedrag" inputmode="decimal" value="1.234,56" style="padding-left:1.6rem;text-align:right;padding-right:2.4rem">
      <span style="position:absolute;left:.65rem;pointer-events:none;color:var(--on-surface-variant);font-size:.85rem">€</span>
      <span class="veld__eenheid">EUR</span>
      </div>
      <div class="veld__hulp" data-uitleg>Plakken mag: € 1.234,56 of 1,234.56.</div>
      </div>
    </div>
  </template>
}
