/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/tijdveld.json. */
import Component from "@glimmer/component";
import { modifier } from "ember-modifier";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "tijdveld",
  "naam": "Tijdveld",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "uu:mm in 24-uursnotatie met masker, normaliseren bij verlaten, min/max en stappen met pijltoetsen; hulpbron tijd-invoer.ts.",
  "props": "waarde, onWijzig, onGelezen, min, max, stap",
  "standaard": "Uitgesproken tijd",
  "accent": null,
  "heeftGedrag": true
};

const levenscyclus = modifier((element, [id]) => {
  initialiseer(id, element);
  return () => opruimen(id, element);
});

/** Tijdveld — Formulier- en weergavebouwstenen. */
export default class Tijdveld extends Component {
  get className() {
    return this.args.className ?? "";
  }

  <template>
    <div
      class="port-component {{this.className}}"
      data-deca="tijdveld"
      {{levenscyclus "tijdveld"}}
    >
      <div class="veld" style="width:100%;max-width:13rem">
      <label class="veld__label" for="tv-tijd">Tijd</label>
      <input class="invoer" id="tv-tijd" type="time" value="14:30">
      <div class="veld__hulp" data-gesproken>Half drie 's middags</div>
      </div>
    </div>
  </template>
}
