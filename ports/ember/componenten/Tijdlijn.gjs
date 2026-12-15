/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/tijdlijn.json. */
import Component from "@glimmer/component";
import { modifier } from "ember-modifier";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "tijdlijn",
  "naam": "Tijdlijn",
  "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
  "wat": "Gebeurtenissen in tijdsvolgorde met uitklapbare details (standaard Uitklapbare details).",
  "props": "gebeurtenissen, label, volgorde",
  "standaard": "Uitklapbare details",
  "accent": null,
  "heeftGedrag": false
};

const levenscyclus = modifier((element, [id]) => {
  initialiseer(id, element);
  return () => opruimen(id, element);
});

/** Tijdlijn — Register van handelingen: revisie, ongedaan maken en terugdraaien. */
export default class Tijdlijn extends Component {
  get className() {
    return this.args.className ?? "";
  }

  <template>
    <div
      class="port-component {{this.className}}"
      data-deca="tijdlijn"
      {{levenscyclus "tijdlijn"}}
    >
      <ul class="tijdlijn" style="width:100%">
      <li><span class="tijdlijn__tijd">14:05</span><span>Kostenplaats gewijzigd</span><span class="tijdlijn__dot tijdlijn__dot--nu"></span></li>
      <li><span class="tijdlijn__tijd">09:12</span><span>Factuur gekoppeld</span><span class="tijdlijn__dot"></span></li>
      <li><span class="tijdlijn__tijd">12 mrt</span><span>Bedrag gecorrigeerd</span><span class="tijdlijn__dot"></span></li>
      <li><span class="tijdlijn__tijd">08 mrt</span><span>Mutatie geïmporteerd</span><span class="tijdlijn__dot"></span></li>
      </ul>
    </div>
  </template>
}
