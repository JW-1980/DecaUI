/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/knoppengroep.json. */
import Component from "@glimmer/component";
import { modifier } from "ember-modifier";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "knoppengroep",
  "naam": "Knoppengroep / Knoppenrij",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "Segmentknop: één keuze (role=\"radiogroup\", één tabstop, pijltoetsen, Home/End) of meerdere (aria-pressed); Knoppenrij is een benoemde groep losse knoppen.",
  "props": "label, opties, waarde, onWijzig, meervoudig, grootte, volleBreedte; uitlijning",
  "standaard": "Glijdende pil",
  "accent": null,
  "heeftGedrag": true
};

const levenscyclus = modifier((element, [id]) => {
  initialiseer(id, element);
  return () => opruimen(id, element);
});

/** Knoppengroep / Knoppenrij — Formulier- en weergavebouwstenen. */
export default class Knoppengroep extends Component {
  get className() {
    return this.args.className ?? "";
  }

  <template>
    <div
      class="port-component {{this.className}}"
      data-deca="knoppengroep"
      {{levenscyclus "knoppengroep"}}
    >
      <div class="demo demo--vol">
      <div class="knoppengroep" role="group" aria-label="Weergave">
      <button aria-pressed="true">Lijst</button>
      <button aria-pressed="false">Kaarten</button>
      <button aria-pressed="false">Raster</button>
      </div>
      <div class="veld__hulp" data-uit>Weergave: lijst</div>
      </div>
    </div>
  </template>
}
