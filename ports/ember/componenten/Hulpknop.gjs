/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/hulpknop.json. */
import Component from "@glimmer/component";
import { modifier } from "ember-modifier";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "hulpknop",
  "naam": "HulpKnop",
  "categorie": "Vensters en context",
  "wat": "Het standaard help-icoon met label; opent het hulppaneel en geeft de focus terug. Zonder hulpId kiest de app de uitleg van de huidige route uit de gebruikershandleiding.",
  "props": "titel, kort, uitgebreid, label, ariaLabel, compact, icoon",
  "standaard": "Vraagteken wordt sluitkruis",
  "accent": null,
  "heeftGedrag": true
};

const levenscyclus = modifier((element, [id]) => {
  initialiseer(id, element);
  return () => opruimen(id, element);
});

/** HulpKnop — Vensters en context. */
export default class Hulpknop extends Component {
  get className() {
    return this.args.className ?? "";
  }

  <template>
    <div
      class="port-component {{this.className}}"
      data-deca="hulpknop"
      {{levenscyclus "hulpknop"}}
    >
      <div class="demo">
      <div class="demo__rij">
      <span style="font-size:.8125rem">Periode vergrendelen</span>
      <button class="hulpknop" data-hulp aria-expanded="false" aria-label="Uitleg over vergrendelen">?</button>
      </div>
      <div class="hulp" data-paneel hidden>
      <span>Een vergrendelde periode kan alleen door een beheerder worden heropend. Boek eerst alle openstaande posten.</span>
      </div>
      </div>
    </div>
  </template>
}
