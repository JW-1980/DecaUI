/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bronfilter.json. */
import Component from "@glimmer/component";
import { modifier } from "ember-modifier";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "bronfilter",
  "naam": "Bronfilter",
  "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
  "wat": "Tabs (pil) per bron met teller, boven het register (standaard Markering glijdt naar de bron).",
  "props": "actief, onWijzig, tellers, paneelId",
  "standaard": "Markering glijdt naar de bron",
  "accent": null,
  "heeftGedrag": true
};

const levenscyclus = modifier((element, [id]) => {
  initialiseer(id, element);
  return () => opruimen(id, element);
});

/** Bronfilter — Register van handelingen: revisie, ongedaan maken en terugdraaien. */
export default class Bronfilter extends Component {
  get className() {
    return this.args.className ?? "";
  }

  <template>
    <div
      class="port-component {{this.className}}"
      data-deca="bronfilter"
      {{levenscyclus "bronfilter"}}
    >
      <div class="demo demo--vol">
      <div class="bronfilter" data-bron>
      <button class="filterchip" aria-pressed="true">Alles</button>
      <button class="filterchip" aria-pressed="false">Bank</button>
      <button class="filterchip" aria-pressed="false">AI</button>
      <button class="filterchip" aria-pressed="false">Handmatig</button>
      </div>
      <div class="veld__hulp" data-uit>Alle herkomsten</div>
      </div>
    </div>
  </template>
}
