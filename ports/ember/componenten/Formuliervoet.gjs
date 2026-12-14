/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/formuliervoet.json. */
import Component from "@glimmer/component";
import { modifier } from "ember-modifier";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "formuliervoet",
  "naam": "FormulierVoet",
  "categorie": "Basisbediening",
  "wat": "Vaste actiebalk: links secundair, rechts primair.",
  "props": "links, rechts, className",
  "standaard": "Opslaan wordt bevestiging",
  "accent": null,
  "heeftGedrag": false
};

const levenscyclus = modifier((element, [id]) => {
  initialiseer(id, element);
  return () => opruimen(id, element);
});

/** FormulierVoet — Basisbediening. */
export default class Formuliervoet extends Component {
  get className() {
    return this.args.className ?? "";
  }

  <template>
    <div
      class="port-component {{this.className}}"
      data-deca="formuliervoet"
      {{levenscyclus "formuliervoet"}}
    >
      <div class="werkvlak" style="width:100%">
      <div class="veld__hulp">Wijzigingen worden pas bewaard als u opslaat.</div>
      <div class="werkvlak__voet">
      <button class="knop knop--tekst">Annuleren</button>
      <button class="knop knop--secundair">Concept bewaren</button>
      <button class="knop knop--primair">Opslaan</button>
      </div>
      </div>
    </div>
  </template>
}
