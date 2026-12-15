/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bedrag.json. */
import Component from "@glimmer/component";
import { modifier } from "ember-modifier";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "bedrag",
  "naam": "Bedrag",
  "categorie": "Weergave van getallen",
  "wat": "Exacte bedragweergave die nooit afbreekt; EUR of vreemde valuta, drie typografieën.",
  "props": "waarde, teken, variant, valuta",
  "standaard": "Oplichten bij wijziging",
  "accent": null,
  "heeftGedrag": false
};

const levenscyclus = modifier((element, [id]) => {
  initialiseer(id, element);
  return () => opruimen(id, element);
});

/** Bedrag — Weergave van getallen. */
export default class Bedrag extends Component {
  get className() {
    return this.args.className ?? "";
  }

  <template>
    <div
      class="port-component {{this.className}}"
      data-deca="bedrag"
      {{levenscyclus "bedrag"}}
    >
      <div class="demo demo--vol">
      <div class="bedrag bedrag--groot">€ 12.480,50</div>
      <div class="demo__rij">
      <span class="bedrag">€ 84,50</span>
      <span class="bedrag bedrag--negatief">− € 1.250,00</span>
      <span class="bedrag"><span class="bedrag__valuta">EUR</span>312,40</span>
      </div>
      <div class="veld__hulp">Bedragen staan met tabelcijfers, nooit in monospace.</div>
      </div>
    </div>
  </template>
}
