/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/keuzelijst.json. */
import Component from "@glimmer/component";
import { modifier } from "ember-modifier";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "keuzelijst",
  "naam": "Keuzelijst",
  "categorie": "Formulieren en invoer",
  "wat": "Native select met label, hulp, fout en optgroups.",
  "props": "opties (waarde, label, uitgeschakeld, groep), native selectattributen",
  "standaard": "Draaiende pijl",
  "accent": null,
  "heeftGedrag": false
};

const levenscyclus = modifier((element, [id]) => {
  initialiseer(id, element);
  return () => opruimen(id, element);
});

/** Keuzelijst — Formulieren en invoer. */
export default class Keuzelijst extends Component {
  get className() {
    return this.args.className ?? "";
  }

  <template>
    <div
      class="port-component {{this.className}}"
      data-deca="keuzelijst"
      {{levenscyclus "keuzelijst"}}
    >
      <div class="veld" style="width:100%;max-width:20rem">
      <label class="veld__label" for="kl-gb">Grootboekrekening</label>
      <select class="select" id="kl-gb">
      <option>4400 · Crediteuren</option>
      <option>4700 · Inkopen kantoor</option>
      <option>8100 · Rente en bankkosten</option>
      </select>
      <div class="veld__hulp">De laatste keuze staat bovenaan.</div>
      </div>
    </div>
  </template>
}
