/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/percentage.json. */
import Component from "@glimmer/component";
import { modifier } from "ember-modifier";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "percentage",
  "naam": "Percentage",
  "categorie": "Weergave van getallen",
  "wat": "Percentage met komma, duizendtallen en procentteken; verwijdert eindnullen.",
  "props": "waarde, decimalen",
  "standaard": "Met minibalk",
  "accent": null,
  "heeftGedrag": false
};

const levenscyclus = modifier((element, [id]) => {
  initialiseer(id, element);
  return () => opruimen(id, element);
});

/** Percentage — Weergave van getallen. */
export default class Percentage extends Component {
  get className() {
    return this.args.className ?? "";
  }

  <template>
    <div
      class="port-component {{this.className}}"
      data-deca="percentage"
      {{levenscyclus "percentage"}}
    >
      <div class="demo demo--vol">
      <div class="demo__rij" style="gap:1.4rem">
      <span class="percentage percentage--op">+4,2%</span>
      <span class="percentage percentage--neer">−1,8%</span>
      <span class="percentage">0,0%</span>
      </div>
      <div class="veld__hulp">Kleur volgt de richting, niet de waarde: dalen is niet automatisch fout.</div>
      </div>
    </div>
  </template>
}
