/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/aantal.json. */
import Component from "@glimmer/component";
import { modifier } from "ember-modifier";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "aantal",
  "naam": "Aantal",
  "categorie": "Weergave van getallen",
  "wat": "Aantal in NL-notatie met duizendtallen; rondt nooit af.",
  "props": "waarde, decimalen",
  "standaard": "Plus één",
  "accent": null,
  "heeftGedrag": false
};

const levenscyclus = modifier((element, [id]) => {
  initialiseer(id, element);
  return () => opruimen(id, element);
});

/** Aantal — Weergave van getallen. */
export default class Aantal extends Component {
  get className() {
    return this.args.className ?? "";
  }

  <template>
    <div
      class="port-component {{this.className}}"
      data-deca="aantal"
      {{levenscyclus "aantal"}}
    >
      <div class="demo demo--vol">
      <div class="demo__rij" style="gap:1.2rem">
      <span class="aantal" style="font-size:1.25rem">12<span class="aantal__eenheid">stuks</span></span>
      <span class="aantal">1.284<span class="aantal__eenheid">mutaties</span></span>
      </div>
      <div class="veld__hulp">Eenheid met vaste spatie, ook voor de schermlezer.</div>
      </div>
    </div>
  </template>
}
