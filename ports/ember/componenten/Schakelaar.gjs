/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/schakelaar.json. */
import Component from "@glimmer/component";
import { modifier } from "ember-modifier";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "schakelaar",
  "naam": "Schakelaar",
  "categorie": "Formulieren en invoer",
  "wat": "<button role=\"switch\"> met aria-checked; de hele rij is de knop (44px), stand ook als tekst Aan/Uit. Variant Standtekst die meeschuift.",
  "props": "label, aan, onWijzig, uitleg, standTekst, disabled, bezig, indeling",
  "standaard": "Standtekst die meeschuift",
  "accent": null,
  "heeftGedrag": true
};

const levenscyclus = modifier((element, [id]) => {
  initialiseer(id, element);
  return () => opruimen(id, element);
});

/** Schakelaar — Formulieren en invoer. */
export default class Schakelaar extends Component {
  get className() {
    return this.args.className ?? "";
  }

  <template>
    <div
      class="port-component {{this.className}}"
      data-deca="schakelaar"
      {{levenscyclus "schakelaar"}}
    >
      <div style="display:grid;gap:.2rem;width:100%">
      <label class="schakelaar">
      <input type="checkbox" checked>
      <span class="schakelaar__spoor"><span class="schakelaar__knop"></span></span>
      <span>Meldingen bij een nieuwe mutatie</span>
      <span class="schakelaar__stand" data-stand>Aan</span>
      </label>
      <label class="schakelaar">
      <input type="checkbox">
      <span class="schakelaar__spoor"><span class="schakelaar__knop"></span></span>
      <span>Automatisch boeken</span>
      <span class="schakelaar__stand" data-stand>Uit</span>
      </label>
      </div>
    </div>
  </template>
}
